# 知乎去广告 · Loon

在 Loon 的插件列表中添加以下订阅地址。需要开启脚本、重写及 HTTPS 解密，并信任自己的 Loon 证书。

```text
https://raw.githubusercontent.com/chenyekun1/zhihu-adblock-loon/main/ZhihuAdBlock.plugin
```

订阅成功后，请停用独立的 Zheye 插件和同名本地脚本，避免重复匹配。刷新知乎推荐页后再打开新回答。

## 功能

- **回答底部**　仅处理 `www.zhihu.com/api/v4/answers/{id}/recommendations`，移除 `ad`、`km_card_ad` 和 `feed_advert` 卡片，保留其他条目、长整数 ID 和分页信息。无法解析时原样放行。
- **知乎 HTTPDNS**　从 `182.61.194.7/v2/resolv` 的响应中移除知乎 api、www、page-info 和 web-render 的直连记录，保留图片等其他域名。接口或地址变更时可能需要更新。
- **Zheye**　整合开屏、推荐流、评论和搜索等规则。也会影响通知计数、首页标签等界面元素。规则由上游 Quantumult X 配置转换，省略了 Loon 不接受的旧 IPv6 匹配项。无需 Script Hub。

## 来源与维护

规则改编自 [blackmatrix7 的 Zheye](https://github.com/blackmatrix7/ios_rule_script/blob/master/script/zheye/zheye.snippet)，遵循 [GPL v2](LICENSE)。本仓库新增回答底部过滤与 HTTPDNS 脚本。Zheye 的 [JavaScript](https://gist.github.com/blackmatrix7/f5f780d0f56b319b6ad9848fd080bb18) 由 Loon 直接从上游加载，内容可能随上游更新。订阅只应从可信来源安装。

如需回退，停用本插件并重新启用原有规则。
