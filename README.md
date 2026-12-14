# 慢游中国

暖白与深蓝的旅行地图，和妈妈一起慢慢看中国。

网站：https://yuan2quan.github.io/slow-travel-china/

## 本地运行

需要 Node.js 22。

```sh
npm ci
npm run dev
```

`npm run build` 生成 dist，推送 main 后由 GitHub Actions 自动部署至 GitHub Pages。

## 文件

- src/：React 源码、样式、旅行目的地及景点数据
- public/china.json：地图轮廓数据，来源 DataV（页面附来源链接）
- 慢游中国.html：独立 HTML 版本
- DESIGN.md：设计说明
- package.json、package-lock.json：依赖与构建配置

旅行偏好、收藏和行程保存在当前浏览器，可在网站中导出和导入备份，不会自动同步至仓库。
