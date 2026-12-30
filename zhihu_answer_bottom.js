// Loon: remove explicit ad cards from Zhihu answer recommendations only.
// Keep the original JSON representation of normal items, including 64-bit IDs.
function withoutAds(raw) {
  const obj = JSON.parse(raw);
  if (!obj || !Array.isArray(obj.data)) return raw;
  const isAd = item => item && (item.type === "ad" || item.type === "km_card_ad" || item.type === "feed_advert");
  if (!obj.data.some(isAd)) return raw;
  const tokens = /"(?:[^"\\]|\\.)*"|[{}\[\],:]/g;
  let match, depth = 0, start = -1, from = -1, index = 0;
  const keep = [];
  while ((match = tokens.exec(raw))) {
    const token = match[0];
    if (depth === 1 && token === '"data"' && /^\s*:\s*\[/.test(raw.slice(tokens.lastIndex, tokens.lastIndex + 64))) {
      start = from = raw.indexOf("[", tokens.lastIndex) + 1;
      tokens.lastIndex = start;
      depth++;
      continue;
    }
    if (start >= 0 && depth === 2 && (token === "," || token === "]")) {
      if (!isAd(obj.data[index++])) keep.push(raw.slice(from, match.index));
      from = tokens.lastIndex;
      if (token === "]") {
        if (index !== obj.data.length) return raw;
        return raw.slice(0, start) + keep.join(",") + raw.slice(match.index);
      }
    }
    if (token === "{" || token === "[") depth++;
    if (token === "}" || token === "]") depth--;
  }
  return raw;
}
let result = {};
try {
  const body = withoutAds($response.body);
  if (body !== $response.body) result.body = body;
} catch (_) {}
$done(result);
