<div align="center">
  <h1>NekoStage Creative Workshop</h1>
  <p><strong>NekoStage 官方免费开源创意工坊资源仓库</strong></p>
  <p>支持客户端内免登直传投稿 · 编辑密钥版本更新 · 国内三线路 CDN 自动容灾</p>
  <p>
    <img alt="Categories" src="https://img.shields.io/badge/categories-5%20types-5b8ef4?style=flat-square" />
    <img alt="Upload" src="https://img.shields.io/badge/upload-zero--login%20gateway-10b981?style=flat-square" />
    <img alt="CDN" src="https://img.shields.io/badge/mirrors-jsDelivr%20%7C%20GHFast%20%7C%20Raw-7c6ee6?style=flat-square" />
    <img alt="Samples" src="https://img.shields.io/badge/official%20samples-v1.1.0-f59e0b?style=flat-square" />
  </p>
  <p>
    <a href="https://github.com/MaKaBaKaReGou/NekoStage-Workshop/issues/new?template=workshop_submission.yml">
      <img alt="Submit via Issue Form" src="https://img.shields.io/badge/Issue%20%E8%A1%A8%E5%8D%95%E6%8A%95%E7%A8%BF-fallback-2563eb?style=for-the-badge" />
    </a>
    &nbsp;
    <a href="https://github.com/MaKaBaKaReGou/NekoStage/releases/latest">
      <img alt="Get NekoStage" src="https://img.shields.io/badge/%E4%B8%8B%E8%BD%BD%20NekoStage-%E5%AE%A2%E6%88%B7%E7%AB%AF-0f766e?style=for-the-badge" />
    </a>
  </p>
  <p>
    <a href="#官方示例展示墙">官方示例</a> &nbsp;·&nbsp;
    <a href="#如何投稿与更新作品">投稿与更新</a> &nbsp;·&nbsp;
    <a href="#目录结构与分类规范">分类规范</a> &nbsp;·&nbsp;
    <a href="#自建镜像与数据格式">自建与规范</a>
  </p>
</div>

---

## 官方示例展示墙

全部 5 项官方示例已升级至 **`v1.1.0`** 并配有独立矢量封面，在 NekoStage「创意工坊」中即可一键下载、检测更新或干净移除。

| 封面预览 | 作品与版本 | 分类 | 亮点说明 |
| :---: | :--- | :---: | :--- |
| <img src="./items/previews/char-shizuku-librarian.svg" width="160" alt="星野静" /> | **星野静 · 深夜图书馆司书**<br />`v1.1.0` · `char-shizuku-librarian` | 角色卡 | 四段式人设模板 + 2 条额外开场白，知性克制带轻微毒舌与反差萌，兼容 SillyTavern V2。 |
| <img src="./items/previews/wb-stardust-academy.svg" width="160" alt="星屑学园" /> | **星屑学园 · 夜间部世界观档案**<br />`v1.1.0` · `wb-stardust-academy` | 世界书 | 5 条联动词条，完整演示蓝灯常驻、绿灯关键词、次级词条件触发与递归串联。 |
| <img src="./items/previews/jb-cinematic-vn.svg" width="160" alt="轻小说镜头感" /> | **轻小说镜头感沉浸叙事预设**<br />`v1.1.0` · `jb-cinematic-vn` | 破甲预设 | 强化 Galgame 微表情镜头、光影质感与呼吸感节奏，兼顾主舞台、通话与桌宠短句模式。 |
| <img src="./items/backgrounds/twilight-observatory.svg" width="160" alt="暮色天文台" /> | **暮色天文台 · 落地窗星海**<br />`v1.1.0` · `bg-twilight-observatory` | 场景背景 | 细化微光星云、星座连线、斜洒月光光束与星图圆桌，导入后自动匹配「静夜星尘」特效。 |
| <img src="./items/previews/plugin-stage-mood-diary.svg" width="160" alt="舞台氛围速记卡" /> | **舞台氛围速记卡**<br />`v1.1.0` · `plugin-stage-mood-diary` | 扩展插件 | 提供「氛围速记卡」统计与「注入舞台气氛」双按钮，演示快照读取与舞台事件注入 API。 |

---

## 如何投稿与更新作品

### 方式一：客户端内免登一键投稿（推荐）

无需注册 GitHub 账号或配置代理：

1. 在 NekoStage 打开 **创意工坊 → + 投稿作品**，选择已有作品或上传外部文件并填写标题、署名、简介与可选封面。
2. 点击 **提交审核**，网关校验文件头、体积与安全性后自动创建审核 PR，并在本机生成并保存唯一 **编辑密钥**（服务端仅保存 SHA-256 哈希）。
3. **创作者更新路径**：随时打开 **创意工坊 → 我的投稿**，点击对应作品的 **发布新版本** 提交更新 PR；换电脑时可通过 **复制密钥 → 认领 / 导入密钥** 恢复更新权限。
4. **玩家更新路径**：作者更新合并后，玩家刷新广场即可在对应卡片上看到 **`v旧 → v新`** 提醒，支持单卡一键更新或顶栏 **全部更新**，不需要时可点 **删除** 干净移除。

### 方式二：GitHub 可视化表单 / PR（兜底）

- 使用本仓库预设的 [创意工坊作品投稿表单](https://github.com/MaKaBaKaReGou/NekoStage-Workshop/issues/new?template=workshop_submission.yml) 上传附件与简介。
- 或 Fork 本仓库，将文件放入对应目录并在 `index.json` 的 `items` 中补充条目后提交 Pull Request。

### 方式三：交流群投稿

- 加入 NekoStage 玩家与创作者交流 QQ 群 **`790619623`**，将客户端左下角 **导出投稿包（离线兜底）** 生成的文件与元数据 JSON 发给管理员收录。

---

## 目录结构与分类规范

| 分类 `type` | 目录路径 | 支持格式 | 客户端行为 |
| :--- | :--- | :--- | :--- |
| `character` | `items/characters/` | SillyTavern V2/V3 `.json`、`.png` | 加入角色库，重装自动覆盖旧副本 |
| `worldbook` | `items/worldbooks/` | `.json`、含书 `.png` | 导入世界书引擎立即可用 |
| `jailbreak` | `items/jailbreaks/` | `.json`、`.txt` | 导入破甲预设并可一键启用 |
| `background` | `items/backgrounds/` | `.png` / `.jpg` / `.webp` / `.svg` | 收入图片鉴赏并套用特效 `fx` |
| `plugin` | `items/plugins/<id>/` | `plugin.json` + `.js` / `.css` / `.md` / `.txt` | 安装至 `data/plugins/<id>/` 并热加载 |

---

## 自建镜像与数据格式

客户端默认按以下 3 条线路自动容灾拉取：

1. `jsDelivr CDN`：`https://cdn.jsdelivr.net/gh/MaKaBaKaReGou/NekoStage-Workshop@main/index.json`
2. `GHFast 国内镜像`：`https://ghfast.top/https://raw.githubusercontent.com/MaKaBaKaReGou/NekoStage-Workshop/main/index.json`
3. `GitHub Raw`：`https://raw.githubusercontent.com/MaKaBaKaReGou/NekoStage-Workshop/main/index.json`

<details>
<summary><strong><code>index.json</code> v1.1.0 字段规范</strong></summary>

```json
{
  "schemaVersion": 1,
  "name": "NekoStage 官方创意工坊",
  "submitUrl": "https://github.com/MaKaBaKaReGou/NekoStage-Workshop/issues/new/choose",
  "submitApiUrl": "https://workshop.example.com/api/submit",
  "updatedAt": "2026-12-29",
  "items": [
    {
      "id": "unique-ascii-id",
      "type": "character | worldbook | jailbreak | background | plugin",
      "title": "作品标题",
      "author": "你的署名",
      "version": "1.1.0",
      "updatedAt": "2026-12-29",
      "description": "一句话或两句话介绍作品亮点",
      "tags": ["标签1", "标签2"],
      "preview": "items/previews/xxx.svg（可选）",
      "file": "items/characters/xxx.json（单文件类型必填）",
      "files": {
        "plugin.json": "items/plugins/xxx/plugin.json",
        "index.js": "items/plugins/xxx/index.js"
      },
      "fx": "auto | sunbeam | sunset | rain | moonlight | sakura | snow | firefly | none",
      "editHash": "（可选）由直传网关自动计算的 SHA-256 截断哈希，用于创作者更新鉴权"
    }
  ]
}
```

</details>

<details>
<summary><strong>一键自建属于自己的工坊仓库</strong></summary>

1. 新建公开仓库 `NekoStage-Workshop`（默认分支 `main`），推送主仓 `workshop_repo_template/` 内的全部内容。
2. 若需要免登直传投稿与在线更新能力，按主仓 `workshop_worker/README.md` 部署 Cloudflare Worker 并将自定义域填入 `index.json` 的 `submitApiUrl`。
3. 打开 NekoStage → 创意工坊，填入你的 `owner/repo` 即可切换数据源。

</details>

---

<div align="center">
  <sub>由 <strong>ともこ (<a href="https://github.com/MaKaBaKaReGou">MaKaBaKaReGou</a>)</strong> 维护 &nbsp;·&nbsp; 开发者 QQ：<code>3170586513</code> &nbsp;·&nbsp; 交流 QQ 群：<code>790619623</code></sub>
</div>
