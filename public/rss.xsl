<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform" xmlns:atom="http://www.w3.org/2005/Atom">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title><xsl:value-of select="/rss/channel/title"/> · RSS Feed</title>
        <style>
          :root {
            color-scheme: dark;
          }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            padding: 2.5rem 1.25rem 4rem;
            background: #15141f;
            color: #dcd5e3;
            font-family: "LXGW WenKai Screen", "PingFang SC", system-ui, sans-serif;
            line-height: 1.72;
          }
          .wrap {
            max-width: 780px;
            margin: 0 auto;
          }
          .banner {
            padding: 1.6rem 1.8rem;
            border-radius: 14px;
            border: 1px solid #3a3949;
            background: #1b1a26;
            margin-bottom: 2rem;
          }
          .kicker {
            margin: 0 0 0.4rem;
            font-family: ui-monospace, Menlo, Consolas, monospace;
            font-size: 0.78rem;
            letter-spacing: 0.12em;
            color: #cba6f7;
          }
          h1 {
            margin: 0 0 0.5rem;
            font-size: 1.8rem;
            font-weight: 500;
            color: #f5c2e7;
          }
          .desc {
            margin: 0 0 1rem;
            color: #a6adc8;
            font-size: 0.95rem;
          }
          .note {
            margin: 0;
            padding: 0.65rem 0.9rem;
            border-radius: 8px;
            background: rgba(245, 194, 231, 0.08);
            border: 1px solid rgba(245, 194, 231, 0.22);
            color: #dcd5e3;
            font-size: 0.85rem;
          }
          a { color: #f5c2e7; text-decoration: none; }
          a:hover { text-decoration: underline; }
          .list {
            list-style: none;
            margin: 0;
            padding: 0;
            border-top: 1px solid rgba(166, 173, 200, 0.16);
          }
          .item {
            padding: 1.25rem 0.2rem;
            border-bottom: 1px solid rgba(166, 173, 200, 0.16);
          }
          .item-title {
            margin: 0 0 0.35rem;
            font-size: 1.15rem;
            font-weight: 500;
          }
          .item-meta {
            margin: 0 0 0.4rem;
            font-family: ui-monospace, Menlo, Consolas, monospace;
            font-size: 0.76rem;
            color: #8b91ad;
          }
          .item-desc {
            margin: 0;
            color: #a6adc8;
            font-size: 0.92rem;
          }
        </style>
      </head>
      <body>
        <main class="wrap">
          <header class="banner">
            <p class="kicker">RSS 2.0 · FULL-TEXT FEED</p>
            <h1><xsl:value-of select="/rss/channel/title"/></h1>
            <p class="desc"><xsl:value-of select="/rss/channel/description"/></p>
            <p class="note">
              这是一个 RSS 订阅源。复制当前地址栏链接到你的 RSS 阅读器（如 NetNewsWire、Miniflux、FreshRSS）即可订阅更新。
              <a href="{/rss/channel/link}">返回站点首页 →</a>
            </p>
          </header>
          <ul class="list">
            <xsl:for-each select="/rss/channel/item">
              <li class="item">
                <h2 class="item-title">
                  <a href="{link}"><xsl:value-of select="title"/></a>
                </h2>
                <p class="item-meta">
                  <xsl:value-of select="pubDate"/>
                </p>
                <p class="item-desc">
                  <xsl:value-of select="description"/>
                </p>
              </li>
            </xsl:for-each>
          </ul>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
