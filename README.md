# Footprint｜我的旅行足迹

一个移动端优先的旅行记录 Web 应用。支持探索已开放地区、记录到访日期与笔记、添加一张照片，并在地图上查看足迹。

## 本地运行

需要 Node.js 24 和 pnpm 11：

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm test
pnpm build
```

手机与电脑连接同一 Wi-Fi 时，可运行 `pnpm dev:lan`，使用终端显示的局域网地址访问。

## 数据与隐私

到访记录和照片保存在当前浏览器的 LocalStorage，不会自动同步。清除站点数据或更换设备可能丢失记录。示例覆盖 20 座城市，广西包含 6 个示例景点。

## 部署

仓库在 main 分支更新时通过 GitHub Actions 构建并发布至 GitHub Pages。请在仓库 Settings → Pages 中将 Source 设为 GitHub Actions。工作流自动按仓库名设置 Vite base，HashRouter 支持子页面刷新。

地图来自阿里云 DataV，来源及授权待核实事项见 [地图说明](public/maps/README.md)。公开部署前须核对地图使用授权、完整性和合规要求。
