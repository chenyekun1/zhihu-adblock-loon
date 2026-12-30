let result = {};
try {
  const data = JSON.parse($response.body);
  const hosts = new Set(["api.zhihu.com","www.zhihu.com","page-info.zhihu.com","web-render.zhihu.com"]);
  if (Array.isArray(data.dns)) {
    const filtered = data.dns.filter(row => !hosts.has(row && row.host));
    if (filtered.length !== data.dns.length) {
      data.dns = filtered;
      result.body = JSON.stringify(data);
    }
  }
} catch (_) {}
$done(result);
