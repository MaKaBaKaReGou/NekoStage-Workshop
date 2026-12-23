# NekoStage Workshop · 创意工坊开源仓库

> 由 **ともこ ([MaKaBaKaReGou](https://github.com/MaKaBaKaReGou))** 维护的 NekoStage 社区资源仓库。  
> 开发者 QQ：`3170586513` ｜ 用户交流 QQ 群：`790619623`

本仓库为 **NekoStage 创意工坊 · 社区广场** 的默认公开数据源，采用纯静态 GitHub 仓库分发，客户端内置国内多镜像自动容灾：

1. `jsDelivr CDN`：`https://cdn.jsdelivr.net/gh/MaKaBaKaReGou/NekoStage-Workshop@main/index.json`
2. `GHFast 国内镜像`：`https://ghfast.top/https://raw.githubusercontent.com/MaKaBaKaReGou/NekoStage-Workshop/main/index.json`
3. `GitHub Raw`：`https://raw.githubusercontent.com/MaKaBaKaReGou/NekoStage-Workshop/main/index.json`

---

## 一、如何一键上线你的官方仓库

1. 在 GitHub 上新建一个公开仓库，命名为 `NekoStage-Workshop`（分支名保持 `main`）。
2. 将本目录（`workshop_repo_template`）里的全部文件与文件夹推送到仓库根目录：
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "chore: initialize NekoStage Workshop repository"
   git remote add origin https://github.com/MaKaBaKaReGou/NekoStage-Workshop.git
   git push -u origin main
   ```
3. 打开 NekoStage → 进入 **创意工坊 · 社区广场** → 点击「刷新广场」，即可看到全部作品并支持一键下载导入。

---

## 二、支持的作品分类与目录结构

| 分类 `type` | 推荐目录 | 支持格式 | 客户端导入行为 |
| :--- | :--- | :--- | :--- |
| `character` | `items/characters/` | SillyTavern V2/V3 JSON、角色卡 PNG | 自动调用角色卡导入器加入角色库 |
| `worldbook` | `items/worldbooks/` | SillyTavern 世界书 JSON / 含书 PNG | 自动导入酒馆世界书引擎并立即可用 |
| `jailbreak` | `items/jailbreaks/` | NekoStage JSON / SillyTavern JSON / TXT | 自动加入破甲预设并可一键启用 |
| `background` | `items/backgrounds/` | PNG / JPG / WebP / SVG | 自动收入图片鉴赏并套用配套动态特效 `fx` |
| `plugin` | `items/plugins/<id>/` | `plugin.json` + `index.js` | 自动安全安装至 `data/plugins/<id>/` 并热加载 |

---

## 三、如何投稿给社区

- **方式 1（推荐）**：直接在本仓库提交 [Issue 投稿](https://github.com/MaKaBaKaReGou/NekoStage-Workshop/issues/new/choose) 或 Fork 后发起 Pull Request，在 `index.json` 的 `items` 中补充你的条目。
- **方式 2**：加入 NekoStage 用户交流 QQ 群 **`790619623`**，将打包好的作品与简介发给群主/管理员收录。

### `index.json` 条目字段说明

```json
{
  "id": "unique-ascii-id",
  "type": "character | worldbook | jailbreak | background | plugin",
  "title": "作品标题",
  "author": "你的署名",
  "version": "1.0.0",
  "updatedAt": "2026-12-14",
  "description": "一句话或两句话介绍作品亮点",
  "tags": ["标签1", "标签2"],
  "preview": "items/previews/xxx.png（可选）",
  "file": "items/characters/xxx.json（单文件类型必填）",
  "files": {
    "plugin.json": "items/plugins/xxx/plugin.json",
    "index.js": "items/plugins/xxx/index.js"
  },
  "fx": "auto | sunbeam | sunset | rain | moonlight | sakura | snow | firefly | none"
}
```
