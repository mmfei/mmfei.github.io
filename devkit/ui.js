(function () {
  var app = document.getElementById("devkit-app");
  if (!app || !window.Devkit) return;
  var tool = app.getAttribute("data-tool");
  var D = window.Devkit;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      var value = attrs[key];
      if (key === "class") node.className = value;
      else if (key.slice(0, 2) === "on" && typeof value === "function") node.addEventListener(key.slice(2), value);
      else if (value != null && value !== false) node.setAttribute(key, value);
    });
    (children || []).forEach(function (child) {
      node.append(child && child.nodeType ? child : document.createTextNode(child == null ? "" : String(child)));
    });
    return node;
  }
  function labeled(text, control) {
    return el("label", { class: "devkit-field" }, [text, control]);
  }
  function say(node, text) { node.textContent = text || ""; }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var area = el("textarea", { readonly: "readonly" });
    area.value = text;
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
    area.remove();
    return ok;
  }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = el("a", { href: url, download: name });
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }
  function readLocal(file, limit) {
    return new Promise(function (resolve, reject) {
      if (!file) { reject(new Error("没有选择文件")); return; }
      if (file.size > limit) { reject(new Error("文件超过限制，已停止")); return; }
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || "")); };
      reader.onerror = function () { reject(new Error("读不了这个本机文件")); };
      reader.readAsText(file);
    });
  }
  function trap(status, action) {
    try { return action(); }
    catch (error) { say(status, error.message || String(error)); return null; }
  }

  var pages = {
    json: renderJson,
    encode: renderEncode,
    time: renderTime,
    uuid: renderUuid,
    radix: renderRadix,
    regex: renderRegex,
    qrcode: renderQr,
    color: renderColor
  };
  if (pages[tool]) pages[tool]();

  function renderJson() {
    var input = el("textarea", { rows: "10", maxlength: "200000" });
    var file = el("input", { type: "file", accept: ".json,.txt,application/json,text/plain" });
    var output = el("pre", { class: "devkit-out", tabindex: "0" });
    var right = el("textarea", { rows: "8", maxlength: "200000" });
    var diff = el("pre", { class: "devkit-out", tabindex: "0" });
    var status = el("p", { class: "devkit-status", role: "status" });
    function run(options) {
      var result = trap(status, function () { return D.formatJson(input.value, options); });
      if (!result) return;
      output.textContent = result.text;
      say(status, result.duplicateKeys ? "重复的键保留最后一次。共 " + result.duplicateKeys + " 处。" : "已在本机处理。");
    }
    file.addEventListener("change", function () {
      readLocal(file.files[0], 200000).then(function (text) {
        input.value = text;
        say(status, "已读入本机文件，没有上传。");
      }).catch(function (error) { say(status, error.message); });
    });
    app.append(
      el("p", { class: "devkit-note" }, ["只处理粘贴的文本，或你在这台设备上选择的文件。不会检测、抓取其他网页。"]),
      labeled("JSON", input),
      labeled("本机文件", file),
      el("div", { class: "devkit-actions" }, [
        el("button", { type: "button", onclick: function () { run({ minify: false }); } }, ["格式化"]),
        el("button", { type: "button", onclick: function () { run({ minify: true }); } }, ["压缩"]),
        el("button", { type: "button", onclick: function () { run({ sort: true }); } }, ["按键名排序"]),
        el("button", { type: "button", onclick: function () {
          if (!output.textContent) { say(status, "还没有结果"); return; }
          copyText(output.textContent).then(function (ok) { say(status, ok ? "已复制" : "请在结果里手动选择复制"); });
        } }, ["复制结果"]),
        el("button", { type: "button", onclick: function () {
          if (!output.textContent) { say(status, "还没有结果"); return; }
          download("result.json", output.textContent, "application/json");
          say(status, "已开始下载");
        } }, ["下载 JSON"]),
        el("button", { type: "button", onclick: function () {
          input.value = ""; right.value = ""; output.textContent = ""; diff.textContent = ""; file.value = ""; say(status, "已清空");
        } }, ["清空"])
      ]),
      output,
      el("p", { class: "devkit-label" }, ["比对"]),
      labeled("另一段 JSON", right),
      el("div", { class: "devkit-actions" }, [
        el("button", { type: "button", onclick: function () {
          var result = trap(status, function () { return D.diffJson(input.value, right.value); });
          if (!result) return;
          if (!result.changes.length) { diff.textContent = "没有差异"; say(status, "比对完成"); return; }
          diff.textContent = result.changes.map(function (row) {
            return row.op + " " + row.path + "\n  左 " + row.before + "\n  右 " + row.after;
          }).join("\n") + (result.truncated ? "\n其余差异已截断" : "");
          say(status, "比对完成");
        } }, ["比对这两段"])
      ]),
      diff,
      status
    );
  }

  function renderEncode() {
    var input = el("textarea", { rows: "8", maxlength: "100000" });
    var output = el("pre", { class: "devkit-out", tabindex: "0" });
    var status = el("p", { class: "devkit-status", role: "status" });
    function go(kind, direction) {
      var result = trap(status, function () {
        if (kind === "url") return direction === "encode" ? D.encodeUrl(input.value) : D.decodeUrl(input.value);
        return direction === "encode" ? D.encodeBase64(input.value) : D.decodeBase64(input.value);
      });
      if (result == null) return;
      output.textContent = result;
      say(status, "已在本机转换。URL 编码和 Base64 都不是加密。");
    }
    app.append(
      el("p", { class: "devkit-note" }, ["文本留在这台设备上。这里没有图片链接、SVG 地址或其它需要联网的导入。"]),
      labeled("文本", input),
      el("div", { class: "devkit-actions" }, [
        el("button", { type: "button", onclick: function () { go("url", "encode"); } }, ["URL 编码"]),
        el("button", { type: "button", onclick: function () { go("url", "decode"); } }, ["URL 解码"]),
        el("button", { type: "button", onclick: function () { go("b64", "encode"); } }, ["Base64 编码"]),
        el("button", { type: "button", onclick: function () { go("b64", "decode"); } }, ["Base64 解码"]),
        el("button", { type: "button", onclick: function () {
          if (!output.textContent) { say(status, "还没有结果"); return; }
          copyText(output.textContent).then(function (ok) { say(status, ok ? "已复制" : "请在结果里手动选择复制"); });
        } }, ["复制结果"]),
        el("button", { type: "button", onclick: function () { input.value = ""; output.textContent = ""; say(status, "已清空"); } }, ["清空"])
      ]),
      output,
      status
    );
  }

  function renderTime() {
    var input = el("input", { type: "text", inputmode: "numeric" });
    var unit = el("select");
    [["auto", "自动判断秒或毫秒"], ["s", "秒"], ["ms", "毫秒"]].forEach(function (item) {
      unit.append(el("option", { value: item[0] }, [item[1]]));
    });
    var zone = el("select");
    ["UTC", "Asia/Bangkok", "Asia/Shanghai", "Asia/Tokyo", "Europe/London", "America/New_York", "America/Los_Angeles"].forEach(function (name) {
      zone.append(el("option", { value: name }, [name]));
    });
    var wall = el("input", { type: "datetime-local" });
    var output = el("pre", { class: "devkit-out", tabindex: "0" });
    var status = el("p", { class: "devkit-status", role: "status" });
    function show(result, extra) {
      output.textContent = extra + "UTC " + result.utc + "\n" + zone.value + " " + (result.zoned || "") + "\n秒 " + result.seconds + "\n毫秒 " + result.milliseconds;
    }
    app.append(
      el("p", { class: "devkit-note" }, ["自动判断：绝对值小于 100000000000 视为秒，否则视为毫秒，并在结果里写明。不是全部时区，也没有 Windows FILETIME。"]),
      labeled("时间戳", input),
      labeled("单位", unit),
      labeled("时区", zone),
      el("div", { class: "devkit-actions" }, [
        el("button", { type: "button", onclick: function () {
          var result = trap(status, function () { return D.convertTimestamp(input.value, unit.value, zone.value); });
          if (!result) return;
          show(result, "这次按" + (result.unit === "s" ? "秒" : "毫秒") + "解释\n");
          say(status, "已转换");
        } }, ["转换时间戳"]),
        el("button", { type: "button", onclick: function () {
          if (!output.textContent) { say(status, "还没有结果"); return; }
          copyText(output.textContent).then(function (ok) { say(status, ok ? "已复制" : "请在结果里手动选择复制"); });
        } }, ["复制结果"]),
        el("button", { type: "button", onclick: function () { input.value = ""; wall.value = ""; output.textContent = ""; say(status, "已清空"); } }, ["清空"])
      ]),
      labeled("钟面时间，按上面的时区理解", wall),
      el("div", { class: "devkit-actions" }, [
        el("button", { type: "button", onclick: function () {
          var result = trap(status, function () {
            if (!wall.value) throw new Error("请选择钟面时间");
            var parts = wall.value.split(/[-T:]/);
            return D.timestampFromWall({
              year: Number(parts[0]), month: Number(parts[1]), day: Number(parts[2]),
              hour: Number(parts[3]), minute: Number(parts[4]), second: Number(parts[5] || 0)
            }, zone.value);
          });
          if (!result) return;
          show(result, "钟面时间已换成时间戳\n");
          say(status, "已转换");
        } }, ["用钟面时间生成时间戳"])
      ]),
      output,
      status
    );
  }

  function renderUuid() {
    var count = el("input", { type: "number", min: "1", max: "20", value: "1" });
    var output = el("pre", { class: "devkit-out", tabindex: "0" });
    var status = el("p", { class: "devkit-status", role: "status" });
    app.append(
      el("p", { class: "devkit-note" }, ["只生成 UUID 第 4 版。不保存，也不生成雪花 ID。"]),
      labeled("数量，最多 20", count),
      el("div", { class: "devkit-actions" }, [
        el("button", { type: "button", onclick: function () {
          var n = Number(count.value);
          if (!Number.isInteger(n) || n < 1 || n > 20) { say(status, "数量须是 1 到 20"); return; }
          var ids = [];
          for (var i = 0; i < n; i += 1) ids.push(D.uuidV4());
          output.textContent = ids.join("\n");
          say(status, "已生成");
        } }, ["生成"]),
        el("button", { type: "button", onclick: function () {
          if (!output.textContent) { say(status, "还没有结果"); return; }
          copyText(output.textContent).then(function (ok) { say(status, ok ? "已复制" : "请在结果里手动选择复制"); });
        } }, ["复制"]),
        el("button", { type: "button", onclick: function () { output.textContent = ""; say(status, "已清空"); } }, ["清空"])
      ]),
      output,
      status
    );
  }

  function renderRadix() {
    var input = el("input", { type: "text", maxlength: "500" });
    var from = el("input", { type: "number", min: "2", max: "36", value: "16" });
    var to = el("input", { type: "number", min: "2", max: "36", value: "10" });
    var output = el("pre", { class: "devkit-out", tabindex: "0" });
    var status = el("p", { class: "devkit-status", role: "status" });
    app.append(
      el("p", { class: "devkit-note" }, ["用整数精确转换，不经过浮点。超长数字会停止。"]),
      labeled("数字", input),
      labeled("从几进制", from),
      labeled("到几进制", to),
      el("div", { class: "devkit-actions" }, [
        el("button", { type: "button", onclick: function () {
          var result = trap(status, function () { return D.convertBase(input.value, from.value, to.value); });
          if (result == null) return;
          output.textContent = result;
          say(status, "已转换");
        } }, ["转换"]),
        el("button", { type: "button", onclick: function () {
          if (!output.textContent) { say(status, "还没有结果"); return; }
          copyText(output.textContent).then(function (ok) { say(status, ok ? "已复制" : "请在结果里手动选择复制"); });
        } }, ["复制"]),
        el("button", { type: "button", onclick: function () { input.value = ""; output.textContent = ""; say(status, "已清空"); } }, ["清空"])
      ]),
      output,
      status
    );
  }

  function renderRegex() {
    var pattern = el("input", { type: "text", maxlength: "200" });
    var text = el("textarea", { rows: "8", maxlength: "20000" });
    var replacement = el("input", { type: "text", maxlength: "500" });
    var flags = { g: el("input", { type: "checkbox" }), i: el("input", { type: "checkbox" }), m: el("input", { type: "checkbox" }) };
    var output = el("pre", { class: "devkit-out", tabindex: "0" });
    var status = el("p", { class: "devkit-status", role: "status" });
    var worker = null;
    app.append(
      el("p", { class: "devkit-note" }, ["点按钮才运行。正则或文本过长会拒绝；运行超过时限会中止，避免卡住页面。替换只用普通文本，不执行函数。"]),
      labeled("正则", pattern),
      el("div", { class: "devkit-actions" }, [
        labeled("全局 g", flags.g), labeled("忽略大小写 i", flags.i), labeled("多行 m", flags.m)
      ]),
      labeled("文本", text),
      labeled("替换成，可留空", replacement),
      el("div", { class: "devkit-actions" }, [
        el("button", { type: "button", onclick: run }, ["测试"]),
        el("button", { type: "button", onclick: function () {
          if (worker) worker.terminate();
          pattern.value = ""; text.value = ""; replacement.value = ""; output.textContent = "";
          flags.g.checked = flags.i.checked = flags.m.checked = false;
          say(status, "已清空");
        } }, ["清空"])
      ]),
      output,
      status
    );
    function run() {
      if (worker) worker.terminate();
      var flagText = (flags.g.checked ? "g" : "") + (flags.i.checked ? "i" : "") + (flags.m.checked ? "m" : "");
      try { D.runRegex({ pattern: pattern.value, flags: flagText, text: "", replacement: null }); }
      catch (error) {
        if (error.message.indexOf("请输入") === 0 || error.message.indexOf("正则") === 0) { say(status, error.message); return; }
      }
      worker = new Worker("/devkit/regex-worker.js");
      var timer = setTimeout(function () {
        worker.terminate();
        worker = null;
        say(status, "已中止。这个正则在时限内没有结束，页面没有继续等它。");
      }, 400);
      worker.onmessage = function (event) {
        clearTimeout(timer);
        worker = null;
        var data = event.data || {};
        if (!data.ok) { say(status, data.error || "正则失败"); return; }
        var lines = data.result.matches.map(function (item) { return item.index + ": " + item.text; });
        if (!lines.length) lines = ["没有匹配"];
        if (data.result.truncated) lines.push("匹配数量已截断");
        if (data.result.replaced != null) lines.push("替换结果:\n" + data.result.replaced);
        output.textContent = lines.join("\n");
        say(status, "测试完成");
      };
      worker.postMessage({
        pattern: pattern.value,
        flags: flagText,
        text: text.value,
        replacement: replacement.value ? replacement.value : null
      });
    }
  }

  function renderQr() {
    var input = el("textarea", { rows: "4", maxlength: "500" });
    var canvas = el("canvas", { width: "240", height: "240" });
    var status = el("p", { class: "devkit-status", role: "status" });
    if (!window.qrcodegen) { say(status, "二维码库没有载入"); app.append(status); return; }
    app.append(
      el("p", { class: "devkit-note" }, ["在本机生成。没有徽标、没有摄像头解码，也不从网址读取图片。"]),
      labeled("内容", input),
      el("div", { class: "devkit-actions" }, [
        el("button", { type: "button", onclick: draw }, ["生成"]),
        el("button", { type: "button", onclick: function () {
          if (!input.value.trim()) { say(status, "没有内容"); return; }
          copyText(input.value).then(function (ok) { say(status, ok ? "已复制文本" : "请手动选择文本"); });
        } }, ["复制文本"]),
        el("button", { type: "button", onclick: function () {
          canvas.toBlob(function (blob) {
            if (!blob) { say(status, "还没有二维码"); return; }
            var url = URL.createObjectURL(blob);
            var link = el("a", { href: url, download: "qrcode.png" });
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
            say(status, "已开始下载 PNG");
          });
        } }, ["下载 PNG"]),
        el("button", { type: "button", onclick: function () {
          input.value = "";
          canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
          say(status, "已清空");
        } }, ["清空"])
      ]),
      canvas,
      status
    );
    function draw() {
      var text = input.value;
      if (!text) { say(status, "请输入内容"); return; }
      if (text.length > 500) { say(status, "超过 500 个字符，已停止"); return; }
      try {
        var Q = window.qrcodegen.QrCode;
        var qr = Q.encodeText(text, Q.Ecc.MEDIUM);
        var scale = Math.max(2, Math.floor(240 / qr.size));
        var size = qr.size * scale;
        canvas.width = size;
        canvas.height = size;
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = "#000000";
        for (var y = 0; y < qr.size; y += 1) {
          for (var x = 0; x < qr.size; x += 1) {
            if (qr.getModule(x, y)) ctx.fillRect(x * scale, y * scale, scale, scale);
          }
        }
        say(status, "已生成，纠错等级 M");
      } catch (error) {
        say(status, error.message || "生成失败");
      }
    }
  }

  function renderColor() {
    var status = el("p", { class: "devkit-status", role: "status" });
    say(status, "正在读取色值");
    app.append(status);
    Promise.all([
      fetch("/devkit/data/schemes.json").then(function (r) { if (!r.ok) throw new Error("方案数据没有读到"); return r.json(); }),
      fetch("/devkit/data/open-color.json").then(function (r) { if (!r.ok) throw new Error("Open Color 没有读到"); return r.json(); })
    ]).then(function (data) { mountColor(data[0], data[1], status); }).catch(function (error) { say(status, error.message); });
  }

  function mountColor(schemes, openColor, status) {
    var swatches = [];
    var source = { kind: "none", id: "", name: "未选择", note: "", snapshot: "", official: false, palette: null, license: "" };
    var fontPx = el("input", { type: "number", min: "12", max: "48", value: "16" });
    var weight = el("select");
    weight.append(el("option", { value: "400" }, ["字重 400"]));
    weight.append(el("option", { value: "700" }, ["字重 700"]));
    var activeId = "";
    var customFg = el("select");
    var customBg = el("select");
    var board = el("div", { class: "devkit-swatches" });
    var schemeBox = el("div", { class: "devkit-actions" });
    var siteBox = el("div", { class: "devkit-actions" });
    var official = el("div", { class: "devkit-chips" });
    var baseColors = el("div", { class: "devkit-chips" });
    var preview = el("div", { class: "devkit-preview" });
    var results = el("div");
    var formats = el("pre", { class: "devkit-out", tabindex: "0" });
    var cssOut = el("pre", { class: "devkit-out", tabindex: "0" });
    var banner = el("p");
    var family = el("input", { type: "text", placeholder: "按色族筛选，例如 blue" });

    function roleHex(role) {
      var found = swatches.filter(function (item) { return item.role === role; })[0];
      return found ? found.hex : "";
    }
    function snapshot() {
      return ["bg", "surface", "text", "muted", "primary", "accent"].map(function (role) {
        return role + "=" + roleHex(role);
      }).join(";");
    }
    function markIfEdited() {
      if (!source.snapshot) return;
      source.official = snapshot() === source.snapshot;
    }
    function setSwatches(list, next) {
      swatches = list;
      source = next;
      source.snapshot = snapshot();
      source.official = true;
      if (!swatches.some(function (item) { return item.id === activeId; })) activeId = swatches[0] ? swatches[0].id : "";
      draw();
    }
    function applySite(preset) {
      setSwatches([
        { id: "bg", role: "bg", name: "背景", hex: preset.background, locked: false },
        { id: "text", role: "text", name: "正文", hex: preset.text, locked: false },
        { id: "primary", role: "primary", name: "主色", hex: preset.primary, locked: false },
        { id: "accent", role: "accent", name: "强调", hex: preset.accent, locked: false }
      ], {
        kind: "site", id: preset.id, name: preset.name,
        note: "本站自配示例，不是经典方案，也不是品牌官方方案。",
        palette: null, license: ""
      });
    }
    function applyClassic(entry) {
      var roles = entry.preview_roles;
      setSwatches([
        { id: "bg", role: "bg", name: "背景", hex: roles.background, locked: false },
        { id: "surface", role: "surface", name: "表面", hex: roles.surface, locked: false },
        { id: "text", role: "text", name: "正文", hex: roles.text, locked: false },
        { id: "muted", role: "muted", name: "次要文字", hex: roles.muted, locked: false },
        { id: "accent", role: "accent", name: "强调", hex: roles.accent, locked: false }
      ], {
        kind: "classic", id: entry.id, name: entry.name, note: entry.application_note,
        palette: entry.palette, license: entry.license_source, author: entry.author, page: entry.source
      });
    }

    schemes.classic.forEach(function (entry) {
      schemeBox.append(el("button", { type: "button", onclick: function () { applyClassic(entry); } }, [entry.name]));
    });
    schemes.sitePresets.forEach(function (preset) {
      siteBox.append(el("button", { type: "button", onclick: function () { applySite(preset); } }, [preset.name]));
    });

    function paintBase() {
      baseColors.textContent = "";
      var query = family.value.trim().toLowerCase();
      Object.keys(openColor.colors).forEach(function (name) {
        if (query && name.indexOf(query) < 0) return;
        openColor.colors[name].forEach(function (hex, index) {
          baseColors.append(el("button", {
            type: "button", style: "background:" + hex + ";color:" + (index > 5 ? "#fff" : "#111"),
            onclick: function () { paintHex(hex); }
          }, [name + " " + index]));
        });
      });
    }
    family.addEventListener("input", paintBase);
    paintBase();

    function paintHex(hex) {
      var item = swatches.filter(function (swatch) { return swatch.id === activeId; })[0];
      if (!item) { say(status, "先选中色板里的一格"); return; }
      if (item.locked) { say(status, "这一格已锁定"); return; }
      item.hex = D.parseColor(hex);
      markIfEdited();
      draw();
    }

    function draw() {
      board.textContent = "";
      swatches.forEach(function (item) {
        var picker = el("input", { type: "color", value: item.hex });
        var text = el("input", { type: "text", value: item.hex });
        var lock = el("input", { type: "checkbox" });
        lock.checked = item.locked;
        picker.addEventListener("input", function () {
          if (item.locked) { picker.value = item.hex; return; }
          item.hex = picker.value;
          markIfEdited();
          draw();
        });
        text.addEventListener("change", function () {
          try {
            if (item.locked) throw new Error("这一格已锁定");
            item.hex = D.parseColor(text.value);
            markIfEdited();
            draw();
          } catch (error) { say(status, error.message); text.value = item.hex; }
        });
        lock.addEventListener("change", function () { item.locked = lock.checked; });
        var card = el("div", { class: "devkit-swatch" }, [
          el("button", { type: "button", onclick: function () { activeId = item.id; draw(); } }, [item.name + (item.id === activeId ? "（当前）" : "")]),
          picker, text, labeled("锁定", lock)
        ]);
        if (swatches.length > 2) {
          card.append(el("button", { type: "button", onclick: function () {
            swatches = swatches.filter(function (swatch) { return swatch !== item; });
            markIfEdited();
            draw();
          } }, ["删除"]));
        }
        board.append(card);
      });
      fillSelect(customFg);
      fillSelect(customBg);
      official.textContent = "";
      if (source.palette) {
        Object.keys(source.palette).forEach(function (name) {
          var hex = source.palette[name];
          official.append(el("button", { type: "button", onclick: function () { paintHex(hex); } }, [name + " " + hex]));
        });
      }
      var px = Number(fontPx.value);
      var wt = Number(weight.value);
      preview.textContent = "";
      var bg = roleHex("bg") || "#ffffff";
      var surface = roleHex("surface") || bg;
      var text = roleHex("text") || "#111111";
      var muted = roleHex("muted") || text;
      var accent = roleHex("accent") || text;
      var primary = roleHex("primary") || accent;
      preview.style.background = bg;
      preview.style.color = text;
      preview.style.fontSize = px + "px";
      preview.style.fontWeight = String(wt);
      var card = el("div", { class: "devkit-card" });
      card.style.background = surface;
      card.style.color = text;
      card.append(el("p", null, ["正文"]));
      var minor = el("p", null, ["次要文字"]);
      minor.style.color = muted;
      card.append(minor);
      var button = el("button", { type: "button" }, ["按钮"]);
      button.style.background = primary;
      button.style.color = bg;
      button.style.fontSize = px + "px";
      button.style.fontWeight = String(wt);
      card.append(button);
      var accentText = el("p", null, ["强调色当作文字"]);
      accentText.style.color = accent;
      card.append(accentText);
      preview.append(card);

      results.textContent = "";
      results.append(el("p", null, ["没有整套方案的通过标记。每一行只判断这一对前景和背景，并使用上面的字号、字重。判断用完整比值，不用四舍五入后的展示值。对比度通过也不等于整页无障碍通过。"]));
      contrastRows(px, wt).forEach(function (row) { results.append(contrastBlock(row, px, wt)); });
      var fg = swatches.filter(function (item) { return item.id === customFg.value; })[0];
      var back = swatches.filter(function (item) { return item.id === customBg.value; })[0];
      if (fg && back) results.append(contrastBlock({ label: "自选一对", fg: fg.hex, bg: back.hex }, px, wt));

      var current = swatches.filter(function (item) { return item.id === activeId; })[0];
      formats.textContent = current ? JSON.stringify(D.formatsOf(current.hex), null, 2) : "";
      cssOut.textContent = cssText();
      banner.textContent = bannerText();
      say(status, source.kind === "boundary" ? "这是阈值样例，不是配色方案。" : source.official ? "这一组还是刚载入的色值。" : "颜色已改，当前是本站变体。");
    }
    function fillSelect(select) {
      var previous = select.value;
      select.textContent = "";
      swatches.forEach(function (item) {
        select.append(el("option", { value: item.id }, [item.name + " " + item.hex]));
      });
      if (swatches.some(function (item) { return item.id === previous; })) select.value = previous;
    }
    function contrastRows() {
      var rows = [];
      function add(label, fg, bg) { if (fg && bg) rows.push({ label: label, fg: fg, bg: bg }); }
      add("正文 / 背景", roleHex("text"), roleHex("bg"));
      add("主色作字 / 背景", roleHex("primary"), roleHex("bg"));
      add("强调作字 / 背景", roleHex("accent"), roleHex("bg"));
      add("正文 / 表面", roleHex("text"), roleHex("surface"));
      add("次要文字 / 表面", roleHex("muted"), roleHex("surface"));
      add("次要文字 / 背景", roleHex("muted"), roleHex("bg"));
      add("按钮文字（背景色）/ 主色底", roleHex("bg"), roleHex("primary"));
      add("按钮文字（背景色）/ 强调底", roleHex("bg"), roleHex("accent"));
      return rows;
    }
    function contrastBlock(row, px, wt) {
      var judged = D.judgeContrast(D.contrast(row.fg, row.bg), px, wt);
      var box = el("div", { class: "devkit-row" });
      box.append(el("p", null, [row.label + "：" + row.fg + " 对 " + row.bg]));
      box.append(el("p", null, ["展示 " + judged.shown + ":1。字号 " + px + "px，字重 " + wt + "，按" + (judged.large ? "大字号" : "普通文字") + "。"]));
      box.append(verdict("AA", judged.aaLimit, judged.aaPass, judged.aaDisplayDisagrees, judged));
      box.append(verdict("AAA", judged.aaaLimit, judged.aaaPass, judged.aaaDisplayDisagrees, judged));
      return box;
    }
    function verdict(name, limit, pass, disagrees, judged) {
      var node = el("p", { class: pass ? "" : "devkit-fail" }, [
        name + " 阈值 " + limit + ":1，" + (pass ? "达到" : "未达到") + "。"
      ]);
      if (disagrees) node.append(" 展示值是 " + judged.shown + "，但完整比值小于 " + limit + "，所以不能按展示值算通过。完整比值是 " + judged.ratio + "。");
      return node;
    }
    function bannerText() {
      if (source.kind === "classic") {
        return (source.official ? "正在使用未修改的 " + source.name + " 色值。" : "本站变体：颜色已改，不再标成未修改的 " + source.name + "。") +
          " 预览角色是本站适配，不是 " + (source.author || "原作者") + " 公布的官方界面角色。" + (source.note || "");
      }
      if (source.kind === "site") {
        return (source.official ? source.name + " 是本站自配示例。" : "本站变体：已改过这个自配示例。") + " 它不是经典或品牌方案。正文通过不能代表主色、强调色拿来当文字也通过。";
      }
      if (source.kind === "wheel") return "这组由色相环推算，不是经典方案。";
      if (source.kind === "boundary") return "这是阈值样例，不是配色方案。通过与否按完整比值，不按四舍五入后的展示值。";
      return "还没有载入方案。";
    }
    function cssText() {
      var lines = ["/* " + bannerText() + " */", ":root {"];
      swatches.forEach(function (item) {
        lines.push("  --" + (item.role || item.name) + ": " + item.hex + ";");
      });
      lines.push("}");
      return lines.join("\n");
    }

    fontPx.addEventListener("input", draw);
    weight.addEventListener("change", draw);
    customFg.addEventListener("change", draw);
    customBg.addEventListener("change", draw);
    app.append(
      el("p", { class: "devkit-label" }, ["有来源的方案"]),
      el("p", null, ["Solarized 与 Dracula 的色值按上游原文保留。选中后先用未修改的色值做预览。"]),
      schemeBox,
      el("p", { class: "devkit-label" }, ["本站自配示例"]),
      el("p", null, [schemes.siteNote]),
      siteBox,
      banner,
      el("p", { class: "devkit-label" }, ["当前色板"]),
      board,
      el("div", { class: "devkit-actions" }, [
        el("button", { type: "button", onclick: function () {
          if (swatches.length >= 12) { say(status, "色板最多 12 格"); return; }
          swatches.push({ id: "x" + Date.now(), role: "", name: "追加", hex: "#888888", locked: false });
          markIfEdited();
          draw();
        } }, ["加一格"]),
        el("button", { type: "button", onclick: function () {
          var base = swatches.filter(function (item) { return item.role === "accent" && !item.locked; })[0] || swatches.filter(function (item) { return !item.locked; })[0];
          if (!base) { say(status, "没有可改的颜色"); return; }
          var hsl = D.rgbToHsl(D.hexToRgb(base.hex));
          var turns = [0, 30, -30, 180, 120];
          var index = 0;
          swatches.forEach(function (item) {
            if (item.locked) return;
            var rgb = D.hslToRgb(hsl.h + turns[index % turns.length], hsl.s, hsl.l);
            item.hex = D.rgbToHex(rgb);
            index += 1;
          });
          source = { kind: "wheel", id: "wheel", name: "色相环", note: "色相环推算，不是经典方案。", snapshot: "", official: false, palette: null, license: "" };
          draw();
        } }, ["用色相环填未锁定的格子"]),
        el("button", { type: "button", onclick: function () {
          copyText(cssOut.textContent).then(function (ok) { say(status, ok ? "已复制 CSS" : "请在 CSS 里手动选择"); });
        } }, ["复制 CSS"]),
        el("button", { type: "button", onclick: function () {
          download("palette.json", JSON.stringify({ source: bannerText(), colors: swatches }, null, 2), "application/json");
          say(status, "已开始下载");
        } }, ["下载 JSON"])
      ]),
      el("p", { class: "devkit-label" }, ["字号和字重"]),
      labeled("字号 px。24 及以上，或 18.7 及以上且字重 700，按大字号阈值", fontPx),
      labeled("字重", weight),
      el("p", { class: "devkit-label" }, ["预览"]),
      preview,
      el("p", { class: "devkit-label" }, ["这一对的对比度"]),
      labeled("自选前景", customFg),
      labeled("自选背景", customBg),
      results,
      el("p", { class: "devkit-label" }, ["当前格子的格式"]),
      formats,
      el("div", { class: "devkit-actions" }, [
        el("button", { type: "button", onclick: function () {
          var current = swatches.filter(function (item) { return item.id === activeId; })[0];
          if (!current) return;
          copyText(D.formatsOf(current.hex).hex).then(function (ok) { say(status, ok ? "已复制 HEX" : "请手动复制"); });
        } }, ["复制 HEX"]),
        el("button", { type: "button", onclick: function () {
          var current = swatches.filter(function (item) { return item.id === activeId; })[0];
          if (!current) return;
          copyText(D.formatsOf(current.hex).rgb).then(function (ok) { say(status, ok ? "已复制 RGB" : "请手动复制"); });
        } }, ["复制 RGB"]),
        el("button", { type: "button", onclick: function () {
          var current = swatches.filter(function (item) { return item.id === activeId; })[0];
          if (!current) return;
          copyText(D.formatsOf(current.hex).hsl).then(function (ok) { say(status, ok ? "已复制 HSL" : "请手动复制"); });
        } }, ["复制 HSL"])
      ]),
      el("p", { class: "devkit-label" }, ["官方色名，只读"]),
      el("p", null, ["点官方色名会写入当前格子。官方列表本身不改。写入后如果和原方案不同，就标成本站变体。"]),
      official,
      el("p", { class: "devkit-label" }, ["Open Color 基础色"]),
      el("p", null, [openColor.note + " 来源 " + openColor.source + "，" + openColor.copyright + "，MIT。"]),
      labeled("筛选色族", family),
      baseColors,
      el("p", { class: "devkit-label" }, ["阈值展示边界"]),
      el("p", null, ["下面几对会把展示值四舍五入到阈值，但通过与否仍按完整比值。它们不是配色方案。"]),
      boundaryButtons(),
      el("p", { class: "devkit-label" }, ["CSS"]),
      cssOut,
      status
    );
    applySite(schemes.sitePresets[0]);

    function boundaryButtons() {
      var samples = [
        ["展示 3.00 但未达到", "#1faa66", "#ffffff", "24"],
        ["展示 3.00 且达到", "#e969a1", "#ffffff", "24"],
        ["展示 4.50 但未达到", "#297eab", "#ffffff", "16"],
        ["展示 4.50 且达到", "#7c7290", "#ffffff", "16"],
        ["展示 7.00 但未达到", "#236626", "#ffffff", "16"],
        ["展示 7.00 且达到", "#33642c", "#ffffff", "16"]
      ];
      var box = el("div", { class: "devkit-actions" });
      samples.forEach(function (sample) {
        box.append(el("button", { type: "button", onclick: function () {
          swatches = [
            { id: "fg", role: "text", name: "前景", hex: sample[1], locked: false },
            { id: "bg", role: "bg", name: "背景", hex: sample[2], locked: false }
          ];
          activeId = "fg";
          fontPx.value = sample[3];
          weight.value = "400";
          source = { kind: "boundary", id: sample[0], name: sample[0], note: "阈值样例，不是配色方案。", snapshot: "", official: true, palette: null, license: "" };
          source.snapshot = snapshot();
          draw();
          customFg.value = "fg";
          customBg.value = "bg";
          draw();
        } }, [sample[0]]));
      });
      return box;
    }
  }
})();
