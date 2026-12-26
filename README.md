# 张熙｜AI 应用与资源学

这是张熙的中文个人作品集网站，围绕 AI 应用、资源连接和项目协作展示工作经历、项目职责、交付内容与阶段状态。它适合希望了解项目背景、寻求合作或查看公开作品的人。

**线上网站：** <https://michalflowers245-alt.github.io/>

**当前状态：** GitHub Pages 静态网站，已部署；仓库名是账户固定 Pages 地址，维护时不要更名。

[近期作品](https://michalflowers245-alt.github.io/work/#recent-projects) · [工作与项目经历](https://michalflowers245-alt.github.io/resume/) · [案例库](https://michalflowers245-alt.github.io/work/#case-index)

## 网站内容与交互

- 作品集首页：项目与交付、工作经历、能力介绍和联系入口。
- 项目展示页：从首页卡片进入对应的项目说明或案例页面。
- 主题切换：明暗主题选择保存在当前浏览器的 `localStorage`。
- 动效控制：动效偏好保存在当前浏览器会话的 `sessionStorage`；页面也会遵循系统的减少动态效果偏好。
- 响应式页面和 3D 视觉内容：浏览器需支持页面使用的 WebGL 功能；不支持时仍可阅读主要文字内容。

本仓库提供的是静态作品集，不包含登录、账号系统或后端业务服务。作品集中的个人经历、项目案例、图片和品牌标识不因代码许可证而自动获得再发布许可，具体范围见 [LICENSE-SCOPE.md](LICENSE-SCOPE.md)。

## 本机预览

无需安装依赖或执行构建。需要 Python 3，在仓库根目录运行：

```bash
python3 -m http.server 8000
```

然后打开 <http://127.0.0.1:8000/>。从仓库根目录启动，确保 `/assets/...` 等绝对路径能正确读取。结束预览时在终端按 `Ctrl+C`。

## 目录说明

- `index.html`：作品集首页和主要页面入口。
- `assets/`：样式、脚本、字体、图片和页面使用的运行资源。
- `about/`、`work/`、`notes/`、`resume/`：相关内容页面。
- `404.html`、`_redirects`、`_headers`、`sitemap.xml`、`robots.txt`：站点路由、响应头与索引文件。
- `LICENSE`、`LICENSE-SCOPE.md`、`THIRD-PARTY-NOTICES.md`：代码许可范围和第三方许可说明。

本仓库是静态文件，没有需要用户填写的运行配置。部署来源为 `main` 分支的仓库根目录；推送到 `main` 后由 GitHub Pages 发布到固定网址。只增加根目录 Markdown 维护文档不会改动首页 HTML 或其视觉样式。

## 数据与隐私

- 页面主题选择写入浏览器本地键 `zhangxi-theme-reference`。
- 动效播放/暂停选择写入当前浏览器会话键 `zhangxi-3d-motion-session-v1`；关闭浏览器会话后该偏好不保证保留。
- 这两项设置不存入本仓库数据库；仓库没有应用登录或服务端用户资料存储。
- 浏览器会加载网站自身的 HTML、CSS、JavaScript、图片、字体及 3D 资源。不要把令牌、账号凭据、私人材料、客户或学生资料加入公开仓库。
- 网站上已公开展示的个人履历、项目证据、第三方材料和品牌均按 `LICENSE-SCOPE.md` 中的范围处理，不得因为仓库公开而扩大授权。

## 常见问题

**本机打开后图片或样式缺失？** 请从仓库根目录启动上述 HTTP 服务，不要直接双击 `index.html`；检查文件名大小写和 `assets/` 目录是否完整。

**3D 场景没有显示或运行较慢？** 检查浏览器是否允许 WebGL，更新浏览器或降低系统负载；可以使用页面的动效控制并优先阅读项目文字内容。实际体验受设备和浏览器性能影响。

**提交后线上页面没有马上变化？** GitHub Pages 发布和 CDN 缓存可能需要时间。先确认改动已进入 `main`，再访问固定网址并强制刷新；检查仓库 Pages 设置仍指向 `main` 的根目录。

**如何反馈问题？** 请在 [GitHub Issues](https://github.com/michalflowers245-alt/michalflowers245-alt.github.io/issues) 提交问题，并说明页面、浏览器、设备和复现步骤。不要在 Issue 中贴密码、私人文件或他人个人信息。

## 许可

原创网站代码采用 MIT，适用范围以 [LICENSE-SCOPE.md](LICENSE-SCOPE.md) 为准。Three.js 与字体保留各自上游许可，详见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) 及 `assets/fonts/` 内的 OFL 文件。作品集中的个人照片、履历细节、项目证据、案例描述、第三方素材和品牌标识不自动纳入 MIT 许可。

## 维护

- 更新页面后，先在桌面和窄屏浏览器预览，再检查导航、项目链接、主题与动效控制。
- 变更及维护记录见 [CHANGELOG.md](CHANGELOG.md)；协作约定见 [CONTRIBUTING.md](CONTRIBUTING.md)。
- 不要仅凭源码提交声称线上已更新；每次发布后检查固定网址和 GitHub Pages 部署状态。

## 当前公开图像与案例复核（2026-12-08）

网站和公开仓库仍包含个人肖像、活动合照、项目截图、案例证明图及品牌标识。它们不受仓库 MIT 代码许可覆盖。此次只核对了已登记的 Three.js 与字体许可，没有逐张确认人物同意、客户/团队材料公开权限或第三方图像授权；因此不能把本次 GitHub 元数据/代码检查视为所有页面素材都已完成权利审查。网站保持现有公开状态，若某项授权不清，应在确认后从后续网站发布中移除或替换对应素材。
