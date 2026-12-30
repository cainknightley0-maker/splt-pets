# 桌宠

一个轻量的 Windows 桌面悬浮宠物。运行应用或双击安装时创建的桌面快捷方式即可召唤宠物；鱿鱼和章鱼会连续交替进行上下压缩和左右压缩，右键菜单可切换宠物、喂食并看到爱心反馈。

## 开发运行

需要 Node.js 20 或更高版本。

```sh
npm install
npm start
```

## 构建 Windows 安装包

```sh
npm run build
```

安装程序会在桌面创建“桌宠”快捷方式。生成的安装包位于 `dist/`。

## 在线预览

浏览器预览可测试宠物连续压缩、右键喂食和爱心动画；桌面置顶、系统快捷方式等功能仍需运行 Windows 应用测试。

公开预览地址：https://cainknightley0-maker.github.io/splt-pets/

推送代码到 `main` 后，GitHub Actions 会自动更新在线预览。

## 替换素材

`pic1` 是鱿鱼、`pic2` 是章鱼；右键菜单可在二者间切换。将 `assets/pic1.svg` 和 `assets/pic2.svg` 替换为对应宠物图片，并将 `assets/pic3.svg`、`assets/pic4.svg` 替换为食物图片。宠物 SVG 根元素需要设置 `preserveAspectRatio="none"`，这样动作才能按单一方向拉伸；使用 PNG 时保持透明背景即可。如果素材扩展名改为 PNG，请同时更新 `src/index.html` 和 `src/renderer.js` 中对应的路径。
