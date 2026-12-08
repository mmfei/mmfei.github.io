/*
 * 本站开发工具的本地计算。代码是为本站编写的，不是 FeHelper 扩展源码。
 * 功能名称的出处见 /devkit/licenses/fehelper.txt。
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Devkit = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var MAX_JSON = 200000;
  var MAX_DEPTH = 32;
  var MAX_NUMBER = 500;
  var MAX_TEXT = 100000;
  var MAX_BASE_DIGITS = 500;
  var MAX_REGEX_PATTERN = 200;
  var MAX_REGEX_TEXT = 20000;
  var MAX_REGEX_REPLACEMENT = 500;
  var MAX_MATCHES = 100;
  var LARGE_PX = 24;
  var BOLD_LARGE_PX = 14 * (4 / 3);

  function fail(message) {
    var error = new Error(message);
    error.devkit = true;
    throw error;
  }

  function parseJson(input) {
    if (typeof input !== "string") fail("输入须是文本");
    if (input.charCodeAt(0) === 0xfeff) input = input.slice(1);
    if (input.length > MAX_JSON) fail("输入超过 " + MAX_JSON + " 个字符，已停止");
    var i = 0;
    var s = input;
    var dups = 0;

    function skip() {
      while (i < s.length) {
        var c = s.charCodeAt(i);
        if (c !== 32 && c !== 9 && c !== 10 && c !== 13) break;
        i += 1;
      }
    }
    function err(message) {
      fail(message + "（位置 " + (i + 1) + "）");
    }
    function literal(word) {
      if (s.slice(i, i + word.length) !== word) err("无法识别");
      i += word.length;
    }
    function parseString() {
      i += 1;
      var out = "";
      while (i < s.length) {
        var c = s[i];
        i += 1;
        if (c === '"') return out;
        if (c === "\\") {
          if (i >= s.length) err("字符串没有结束");
          var e = s[i];
          i += 1;
          if (e === '"' || e === "\\" || e === "/") out += e;
          else if (e === "b") out += "\b";
          else if (e === "f") out += "\f";
          else if (e === "n") out += "\n";
          else if (e === "r") out += "\r";
          else if (e === "t") out += "\t";
          else if (e === "u") {
            if (i + 4 > s.length) err("Unicode 转义不完整");
            var hex = s.slice(i, i + 4);
            if (!/^[0-9a-fA-F]{4}$/.test(hex)) err("Unicode 转义无效");
            i += 4;
            var code = parseInt(hex, 16);
            if (code >= 0xd800 && code <= 0xdbff && s.slice(i, i + 2) === "\\u") {
              var hex2 = s.slice(i + 2, i + 6);
              if (/^[0-9a-fA-F]{4}$/.test(hex2)) {
                var low = parseInt(hex2, 16);
                if (low >= 0xdc00 && low <= 0xdfff) {
                  i += 6;
                  code = 0x10000 + ((code - 0xd800) << 10) + (low - 0xdc00);
                }
              }
            }
            out += String.fromCodePoint(code);
          } else err("非法转义");
        } else if (c < " ") {
          err("字符串里有未转义的控制字符");
        } else out += c;
      }
      err("字符串没有结束");
    }
    function parseNumber() {
      var start = i;
      if (s[i] === "-") i += 1;
      if (s[i] === "0") i += 1;
      else if (s[i] >= "1" && s[i] <= "9") {
        while (s[i] >= "0" && s[i] <= "9") i += 1;
      } else err("数字无效");
      if (s[i] === ".") {
        i += 1;
        if (!(s[i] >= "0" && s[i] <= "9")) err("小数无效");
        while (s[i] >= "0" && s[i] <= "9") i += 1;
      }
      if (s[i] === "e" || s[i] === "E") {
        i += 1;
        if (s[i] === "+" || s[i] === "-") i += 1;
        if (!(s[i] >= "0" && s[i] <= "9")) err("指数无效");
        while (s[i] >= "0" && s[i] <= "9") i += 1;
      }
      var raw = s.slice(start, i);
      if (raw.length > MAX_NUMBER) err("单个数字超过 " + MAX_NUMBER + " 个字符");
      if (/^-?(0|[1-9]\d*)$/.test(raw)) {
        var bi = BigInt(raw);
        if (bi >= -9007199254740991n && bi <= 9007199254740991n) {
          return { t: "num", raw: raw, kind: "safe", num: Number(bi) };
        }
        return { t: "num", raw: raw, kind: "int", bi: bi };
      }
      var num = Number(raw);
      if (!Number.isFinite(num)) err("数字超出范围");
      return { t: "num", raw: raw, kind: "raw", num: num };
    }
    function parseValue(depth) {
      if (depth > MAX_DEPTH) err("嵌套超过 " + MAX_DEPTH + " 层");
      skip();
      if (i >= s.length) err("意外结束");
      var c = s[i];
      if (c === "{") return parseObject(depth);
      if (c === "[") return parseArray(depth);
      if (c === '"') return { t: "str", v: parseString() };
      if (c === "t") { literal("true"); return { t: "bool", v: true }; }
      if (c === "f") { literal("false"); return { t: "bool", v: false }; }
      if (c === "n") { literal("null"); return { t: "null", v: null }; }
      if (c === "-" || (c >= "0" && c <= "9")) return parseNumber();
      err("无法识别");
    }
    function parseObject(depth) {
      i += 1;
      var keys = [];
      var map = Object.create(null);
      var localDups = 0;
      skip();
      if (s[i] === "}") { i += 1; return { t: "obj", keys: keys, v: map, dups: localDups }; }
      while (i < s.length) {
        skip();
        if (s[i] !== '"') err("对象键须是字符串");
        var key = parseString();
        skip();
        if (s[i] !== ":") err("对象缺少冒号");
        i += 1;
        var value = parseValue(depth + 1);
        if (Object.prototype.hasOwnProperty.call(map, key)) {
          localDups += 1;
          dups += 1;
          keys = keys.filter(function (item) { return item !== key; });
        }
        keys.push(key);
        map[key] = value;
        skip();
        if (s[i] === "}") { i += 1; return { t: "obj", keys: keys, v: map, dups: localDups }; }
        if (s[i] !== ",") err("对象缺少逗号");
        i += 1;
      }
      err("对象没有结束");
    }
    function parseArray(depth) {
      i += 1;
      var list = [];
      skip();
      if (s[i] === "]") { i += 1; return { t: "arr", v: list }; }
      while (i < s.length) {
        list.push(parseValue(depth + 1));
        skip();
        if (s[i] === "]") { i += 1; return { t: "arr", v: list }; }
        if (s[i] !== ",") err("数组缺少逗号");
        i += 1;
      }
      err("数组没有结束");
    }

    if (!s.trim()) fail("请输入 JSON");
    var value = parseValue(0);
    skip();
    if (i < s.length) err("结尾还有多余内容");
    value.duplicateKeys = dups;
    return value;
  }

  function printJson(node, pretty, level) {
    var pad = function (n) { return pretty ? "\n" + "  ".repeat(n) : ""; };
    if (node.t === "str") return JSON.stringify(node.v);
    if (node.t === "num") return node.raw;
    if (node.t === "bool") return node.v ? "true" : "false";
    if (node.t === "null") return "null";
    if (node.t === "arr") {
      if (!node.v.length) return "[]";
      if (!pretty) return "[" + node.v.map(function (item) { return printJson(item, false, 0); }).join(",") + "]";
      return "[" + node.v.map(function (item) { return pad(level + 1) + printJson(item, true, level + 1); }).join(",") + pad(level) + "]";
    }
    var keys = node.keys.slice();
    if (!keys.length) return "{}";
    var parts = keys.map(function (key) {
      return (pretty ? pad(level + 1) : "") + JSON.stringify(key) + (pretty ? ": " : ":") + printJson(node.v[key], pretty, level + 1);
    });
    if (!pretty) return "{" + parts.join(",") + "}";
    return "{" + parts.join(",") + pad(level) + "}";
  }

  function sortNode(node) {
    if (node.t === "obj") {
      node.keys.sort();
      node.keys.forEach(function (key) { sortNode(node.v[key]); });
    } else if (node.t === "arr") node.v.forEach(sortNode);
    return node;
  }

  function formatJson(input, options) {
    var node = parseJson(input);
    if (options && options.sort) sortNode(node);
    return { text: printJson(node, !(options && options.minify), 0), duplicateKeys: node.duplicateKeys || 0 };
  }

  function sameLeaf(a, b) {
    if (a.t !== b.t) return false;
    if (a.t === "num") {
      if (a.kind === "int" && b.kind === "int") return a.bi === b.bi;
      if (a.kind === "safe" && b.kind === "safe") return a.num === b.num;
      return a.raw === b.raw;
    }
    if (a.t === "str" || a.t === "bool") return a.v === b.v;
    return a.t === "null";
  }

  function showLeaf(node) {
    if (!node) return "";
    if (node.t === "str") return JSON.stringify(node.v);
    if (node.t === "num") return node.raw;
    if (node.t === "bool") return node.v ? "true" : "false";
    if (node.t === "null") return "null";
    return node.t === "arr" ? "[…]" : "{…}";
  }

  function diffJson(leftText, rightText) {
    var left = parseJson(leftText);
    var right = parseJson(rightText);
    var changes = [];
    var truncated = false;
    function push(row) {
      if (changes.length >= 200) { truncated = true; return; }
      changes.push(row);
    }
    function walk(a, b, path) {
      if (truncated) return;
      var aCont = a && (a.t === "obj" || a.t === "arr");
      var bCont = b && (b.t === "obj" || b.t === "arr");
      if (!aCont || !bCont || a.t !== b.t) {
        if (!a || !b || !sameLeaf(a, b)) {
          push({ op: !a ? "add" : !b ? "remove" : "change", path: path, before: showLeaf(a), after: showLeaf(b) });
        }
        return;
      }
      if (a.t === "arr") {
        var n = Math.max(a.v.length, b.v.length);
        for (var i = 0; i < n; i += 1) walk(a.v[i], b.v[i], path + "[" + i + "]");
        return;
      }
      var seen = Object.create(null);
      a.keys.concat(b.keys).forEach(function (key) {
        if (seen[key]) return;
        seen[key] = true;
        var child = /^[A-Za-z_][A-Za-z0-9_]*$/.test(key) ? "." + key : "[" + JSON.stringify(key) + "]";
        walk(a.v[key], b.v[key], path + child);
      });
    }
    walk(left, right, "$");
    return { changes: changes, truncated: truncated };
  }

  function bytesToBase64(bytes) {
    var table = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    var out = "";
    for (var i = 0; i < bytes.length; i += 3) {
      var a = bytes[i];
      var b = i + 1 < bytes.length ? bytes[i + 1] : 0;
      var c = i + 2 < bytes.length ? bytes[i + 2] : 0;
      var n = (a << 16) | (b << 8) | c;
      out += table[(n >> 18) & 63] + table[(n >> 12) & 63];
      out += i + 1 < bytes.length ? table[(n >> 6) & 63] : "=";
      out += i + 2 < bytes.length ? table[n & 63] : "=";
    }
    return out;
  }

  function base64ToBytes(text) {
    var clean = text.replace(/\s+/g, "");
    if (clean.length > MAX_TEXT) fail("输入超过 " + MAX_TEXT + " 个字符，已停止");
    if (!clean) fail("请输入 Base64");
    if (clean.length % 4 !== 0 || /[^A-Za-z0-9+/=]/.test(clean)) fail("Base64 无效");
    var pad = clean.endsWith("==") ? 2 : clean.endsWith("=") ? 1 : 0;
    if (pad && /=[^=]/.test(clean)) fail("Base64 填充无效");
    var table = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    var out = [];
    for (var i = 0; i < clean.length; i += 4) {
      var n = [0, 1, 2, 3].map(function (k) {
        var ch = clean[i + k];
        if (ch === "=") return 0;
        var v = table.indexOf(ch);
        if (v < 0) fail("Base64 无效");
        return v;
      }).reduce(function (acc, v, idx) { return acc | (v << (18 - 6 * idx)); }, 0);
      out.push((n >> 16) & 255);
      if (clean[i + 2] !== "=") out.push((n >> 8) & 255);
      if (clean[i + 3] !== "=") out.push(n & 255);
    }
    return new Uint8Array(out);
  }

  function encodeBase64(text) {
    if (typeof text !== "string") fail("输入须是文本");
    if (text.length > MAX_TEXT) fail("输入超过 " + MAX_TEXT + " 个字符，已停止");
    return bytesToBase64(new TextEncoder().encode(text));
  }

  function decodeBase64(text) {
    var bytes = base64ToBytes(text);
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch (error) {
      fail("这不是 UTF-8 文本");
    }
  }

  function encodeUrl(text) {
    if (typeof text !== "string") fail("输入须是文本");
    if (text.length > MAX_TEXT) fail("输入超过 " + MAX_TEXT + " 个字符，已停止");
    return encodeURIComponent(text);
  }

  function decodeUrl(text) {
    if (typeof text !== "string") fail("输入须是文本");
    if (text.length > MAX_TEXT) fail("输入超过 " + MAX_TEXT + " 个字符，已停止");
    try {
      return decodeURIComponent(text);
    } catch (error) {
      fail("URL 编码无效");
    }
  }

  function zoneOffset(ms, timeZone) {
    if (timeZone === "UTC") return 0;
    var dtf = new Intl.DateTimeFormat("en-US", {
      timeZone: timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    var map = {};
    dtf.formatToParts(new Date(ms)).forEach(function (part) { map[part.type] = part.value; });
    var hour = Number(map.hour);
    var day = Number(map.day);
    if (hour === 24) { hour = 0; day += 1; }
    var asUtc = Date.UTC(Number(map.year), Number(map.month) - 1, day, hour, Number(map.minute), Number(map.second));
    return asUtc - ms;
  }

  function wallToUtc(parts, timeZone) {
    var utc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
    var ms = utc - zoneOffset(utc, timeZone);
    return utc - zoneOffset(ms, timeZone);
  }

  function formatZone(ms, timeZone) {
    var dtf = new Intl.DateTimeFormat("en-CA", {
      timeZone: timeZone === "UTC" ? "UTC" : timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "shortOffset"
    });
    return dtf.format(new Date(ms));
  }

  function convertTimestamp(input, unit, timeZone) {
    var text = String(input == null ? "" : input).trim();
    if (!text) fail("请输入时间戳");
    if (text.length > 40) fail("输入过长");
    if (!/^-?\d+$/.test(text)) fail("时间戳只能是整数");
    var bi = BigInt(text);
    var use = unit;
    if (use === "auto") {
      var abs = bi < 0n ? -bi : bi;
      use = abs < 100000000000n ? "s" : "ms";
    }
    if (use !== "s" && use !== "ms") fail("单位无效");
    var msBi = use === "s" ? bi * 1000n : bi;
    if (msBi > 8640000000000000n || msBi < -8640000000000000n) fail("超出可表示的时间范围");
    var ms = Number(msBi);
    return {
      unit: use,
      milliseconds: String(msBi),
      seconds: String(use === "s" ? bi : msBi / 1000n),
      utc: new Date(ms).toISOString(),
      zoned: formatZone(ms, timeZone || "UTC")
    };
  }

  function timestampFromWall(parts, timeZone) {
    ["year", "month", "day", "hour", "minute", "second"].forEach(function (key) {
      if (!Number.isInteger(parts[key])) fail("日期不完整");
    });
    var ms = wallToUtc(parts, timeZone || "UTC");
    if (!Number.isFinite(ms)) fail("日期无效");
    return { milliseconds: String(Math.trunc(ms)), seconds: String(Math.trunc(ms / 1000)), utc: new Date(ms).toISOString() };
  }

  function uuidV4() {
    var bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    var hex = Array.prototype.map.call(bytes, function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    return hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
  }

  function convertBase(text, from, to) {
    var raw = String(text == null ? "" : text).trim();
    if (!raw) fail("请输入数字");
    if (raw.length > MAX_BASE_DIGITS) fail("超过 " + MAX_BASE_DIGITS + " 个字符，已停止");
    var fromBase = Number(from);
    var toBase = Number(to);
    if (!Number.isInteger(fromBase) || fromBase < 2 || fromBase > 36) fail("源进制须在 2 到 36");
    if (!Number.isInteger(toBase) || toBase < 2 || toBase > 36) fail("目标进制须在 2 到 36");
    if (!/^[+-]?[0-9a-zA-Z]+$/.test(raw)) fail("含有这个进制不接受的字符");
    var neg = raw[0] === "-";
    var body = raw.replace(/^[+-]/, "");
    if (!body) fail("没有数字");
    var value = 0n;
    for (var i = 0; i < body.length; i += 1) {
      var digit = parseInt(body[i], 36);
      if (digit >= fromBase) fail("字符 " + body[i] + " 不属于 " + fromBase + " 进制");
      value = value * BigInt(fromBase) + BigInt(digit);
    }
    if (neg) value = -value;
    return value.toString(toBase);
  }

  function runRegex(options) {
    var pattern = String(options.pattern == null ? "" : options.pattern);
    var flags = String(options.flags == null ? "" : options.flags);
    var text = String(options.text == null ? "" : options.text);
    var replacement = options.replacement == null ? null : String(options.replacement);
    if (!pattern) fail("请输入正则");
    if (pattern.length > MAX_REGEX_PATTERN) fail("正则超过 " + MAX_REGEX_PATTERN + " 个字符，已停止");
    if (text.length > MAX_REGEX_TEXT) fail("文本超过 " + MAX_REGEX_TEXT + " 个字符，已停止");
    if (!/^[gim]*$/.test(flags)) fail("只允许 g、i、m");
    if (replacement != null && replacement.length > MAX_REGEX_REPLACEMENT) fail("替换文本过长");
    var re;
    try { re = new RegExp(pattern, flags); }
    catch (error) { fail("正则无效：" + error.message); }
    var matches = [];
    var guard = 0;
    if (flags.indexOf("g") >= 0) {
      var found;
      while ((found = re.exec(text))) {
        matches.push({ index: found.index, text: found[0] });
        if (found[0] === "") re.lastIndex += 1;
        guard += 1;
        if (guard >= MAX_MATCHES) break;
        if (re.lastIndex > text.length) break;
      }
    } else {
      var one = re.exec(text);
      if (one) matches.push({ index: one.index, text: one[0] });
    }
    var replaced = null;
    if (replacement != null) {
      var again = new RegExp(pattern, flags);
      replaced = text.replace(again, replacement);
    }
    return { matches: matches, truncated: guard >= MAX_MATCHES, replaced: replaced };
  }

  function channel(c) {
    var s = c / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  }

  function hexToRgb(hex) {
    var h = String(hex || "").trim().replace(/^#/, "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    if (!/^[0-9a-fA-F]{6}$/.test(h)) fail("颜色须是 #RRGGBB");
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
  }

  function rgbToHex(rgb) {
    function byte(n) {
      var v = Math.max(0, Math.min(255, Math.round(n)));
      return v.toString(16).padStart(2, "0");
    }
    return "#" + byte(rgb.r) + byte(rgb.g) + byte(rgb.b);
  }

  function contrast(foreground, background) {
    var a = hexToRgb(foreground);
    var b = hexToRgb(background);
    var l1 = 0.2126 * channel(a.r) + 0.7152 * channel(a.g) + 0.0722 * channel(a.b);
    var l2 = 0.2126 * channel(b.r) + 0.7152 * channel(b.g) + 0.0722 * channel(b.b);
    var lighter = Math.max(l1, l2);
    var darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function isLargeText(fontPx, weight) {
    return fontPx >= LARGE_PX || (fontPx >= BOLD_LARGE_PX && weight >= 700);
  }

  function judgeContrast(ratio, fontPx, weight) {
    if (!Number.isFinite(ratio) || ratio <= 0) fail("对比度无效");
    var large = isLargeText(Number(fontPx), Number(weight));
    var aaLimit = large ? 3 : 4.5;
    var aaaLimit = large ? 4.5 : 7;
    var shown = ratio.toFixed(2);
    var shownNumber = Number(shown);
    return {
      ratio: ratio,
      shown: shown,
      large: large,
      aaLimit: aaLimit,
      aaaLimit: aaaLimit,
      aaPass: ratio >= aaLimit,
      aaaPass: ratio >= aaaLimit,
      aaDisplayDisagrees: shownNumber >= aaLimit && ratio < aaLimit,
      aaaDisplayDisagrees: shownNumber >= aaaLimit && ratio < aaaLimit
    };
  }

  function rgbToHsl(rgb) {
    var r = rgb.r / 255;
    var g = rgb.g / 255;
    var b = rgb.b / 255;
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var l = (max + min) / 2;
    var h = 0;
    var s = 0;
    if (max !== min) {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
  }

  function hslToRgb(h, s, l) {
    var hue = ((h % 360) + 360) % 360;
    var sat = Math.max(0, Math.min(100, s)) / 100;
    var lig = Math.max(0, Math.min(100, l)) / 100;
    if (sat === 0) {
      var gray = lig * 255;
      return { r: gray, g: gray, b: gray };
    }
    function hue2rgb(p, q, t) {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    var q = lig < 0.5 ? lig * (1 + sat) : lig + sat - lig * sat;
    var p = 2 * lig - q;
    var hk = hue / 360;
    return {
      r: hue2rgb(p, q, hk + 1 / 3) * 255,
      g: hue2rgb(p, q, hk) * 255,
      b: hue2rgb(p, q, hk - 1 / 3) * 255
    };
  }

  function formatsOf(hex) {
    var rgb = hexToRgb(hex);
    var hsl = rgbToHsl(rgb);
    return {
      hex: rgbToHex(rgb),
      rgb: "rgb(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ")",
      hsl: "hsl(" + Math.round(hsl.h) + ", " + Math.round(hsl.s) + "%, " + Math.round(hsl.l) + "%)"
    };
  }

  function parseColor(text) {
    var raw = String(text || "").trim();
    var hex = raw.match(/^#?([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/);
    if (hex) return rgbToHex(hexToRgb("#" + hex[1]));
    var rgb = raw.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i);
    if (rgb) return rgbToHex({ r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]) });
    var hsl = raw.match(/^hsla?\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)%\s*,\s*(\d+(?:\.\d+)?)%/i);
    if (hsl) return rgbToHex(hslToRgb(Number(hsl[1]), Number(hsl[2]), Number(hsl[3])));
    fail("不能识别这个颜色。可以用 #RRGGBB、rgb() 或 hsl()");
  }

  return {
    parseJson: parseJson,
    formatJson: formatJson,
    diffJson: diffJson,
    encodeBase64: encodeBase64,
    decodeBase64: decodeBase64,
    encodeUrl: encodeUrl,
    decodeUrl: decodeUrl,
    convertTimestamp: convertTimestamp,
    timestampFromWall: timestampFromWall,
    uuidV4: uuidV4,
    convertBase: convertBase,
    runRegex: runRegex,
    contrast: contrast,
    isLargeText: isLargeText,
    judgeContrast: judgeContrast,
    formatsOf: formatsOf,
    parseColor: parseColor,
    rgbToHsl: rgbToHsl,
    hslToRgb: hslToRgb,
    rgbToHex: rgbToHex,
    hexToRgb: hexToRgb
  };
});
