# 滑动变祖 · 马圣 · DeepSeek Harness 皮肤

一个独立安装的 DSH Web 皮肤插件。它沿用滑动变阻器的交互框架，把 0–30 推理强度映射为“滑动变祖 · 马圣”的五个中文阶段，并将最终阶段切换为火星红主题。

## 预览

![Musk skin preview](assets/readme-preview.png)

![Musk skin demo](docs/musk-skin-demo.gif)

## 五个阶段

| 强度区间 | 昵称 | 视觉阶段 |
| --- | --- | --- |
| 0–5 | 埃隆酱 | 钢铁侠客串时期的落魄粉丝 |
| 6–11 | 马一龙 | 过渡阶段 |
| 12–20 | 硅谷钢铁侠 | 正常、意气风发的创始人 |
| 21–29 | 马圣 | 手握火箭与 Grok 的科幻阶段 |
| 30 | 马祖 | 火星、黑洞与神环的最终形态 |

滑块仍然读取当前模型的 `reasoning.efforts`，只在用户松开、完成键盘操作或失焦时提交模型档位；视觉预览保持连续，模型档位数量不写死。

## 安装

本地开发时，在本仓库根目录执行：

```sh
npm install
npm test
npm run build
dsh plugin --profile web add .
```

然后重启 DSH Web。插件包名和 loader id 是独立的：

```text
dsh-client-musk-intensity-skin
```

因此它可以和 `dsh-client-liang-intensity-skin` 同时存在，互不覆盖，也不会产生重复 loader entry。

卸载：

```sh
dsh plugin --profile web remove dsh-client-musk-intensity-skin
```

## 外观

插件入口位于 `设置 → 通用设置 → 外观皮肤`，中文显示为“滑动变祖 · 马圣”。关闭后恢复 DSH 原生外观；选择保存在当前浏览器本地，不修改模型配置。

浅色阶段保留 DSH 原生浅色 UI；最终暗色阶段使用低温火星红作为主题强调色，不改动 DSH 的基础蓝色体系。

## 开发检查

```sh
npm test
npm run build
npm pack --dry-run
```

`lib/client.js` 与 source map 是发布包的一部分，修改 `src/` 后请一并重新构建。

## 素材

运行时图片已包含在插件中，安装后不需要额外下载。`assets/portrait-source-v2/` 保存五个主阶段和过渡阶段的本地素材；当前运行时使用 17 个直接图片锚点，其中包含 3 个新增的服装过渡中点。`package.json` 只打包实际运行所需的马斯克图片，不会把梁氏旧素材带入安装包。

远程仓库和正式市场条目将在本地验证通过后再绑定；当前目录用于本地开发与测试。
