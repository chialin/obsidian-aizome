# Aizome 藍染

English | [繁體中文](#繁體中文)

An Obsidian theme with an off-white washi paper background, indigo-dyed (aizome) colors and a sans-serif font. Each heading level H1–H6 has its own color, and it supports bullet journal symbols and the six-minute journal.

> Light and dark modes are both included. Dark mode uses a nando (teal-leaning deep blue) background and switches automatically when Obsidian is in dark mode.

## Install

1. Copy `manifest.json` and `theme.css` from this repo into your vault's `.obsidian/themes/Aizome/` folder (the folder name must match `name` in the manifest).
2. Open Obsidian › Settings › Appearance › Themes and choose Aizome.
3. For insert commands like /tip and /morning, also install the [aizome-callouts](https://github.com/chialin/aizome-callouts) plugin.

## Colors

| Use                    | Color     |
| ---------------------- | --------- |
| H1 deep indigo         | `#1F3A68` |
| H2 washi blue          | `#2F5E9E` |
| H3 bamboo              | `#276E6F` |
| H4 wisteria            | `#6A4C9C` |
| H5 terracotta          | `#A0522D` |
| H6 gray blue           | `#5C6B7A` |
| Accent, internal links | `#3E5C8A` |
| External links         | `#2F5E9E` |
| Body text              | `#2B2A28` |
| Background             | `#F7F3EC` |

## Interface font size

The sidebar, menus and settings use text one size larger than Obsidian's default (12→14, 13→15, 15→17, 20→22px). To adjust it, change the four `--font-ui-*` values in section 2 of `theme.css`. The note text size is still set in Settings › Appearance › Font size.

## Tags

Rounded tags with a light background, all in washi blue; tags in Properties are plain text. To color tags by name, install the [Aizome Tags](https://github.com/chialin/aizome-tags) plugin and set your own rules in its settings.

## Bullet journal

Replace the space inside a task's brackets with one of these:

| Syntax  | Meaning             |
| ------- | ------------------- |
| `- [ ]` | Task                |
| `- [x]` | Done                |
| `- [/]` | In progress         |
| `- [>]` | Moved to tomorrow   |
| `- [<]` | Scheduled for later |
| `- [-]` | Cancelled           |
| `- [!]` | Important           |
| `- [?]` | To confirm          |
| `- [*]` | Star                |
| `- [i]` | Info                |
| `- [o]` | Event               |

## Callouts

The built-in note, tip, success, question, warning, danger, example and quote callouts each have their own color, plus two more:

- `> [!morning]`: six-minute journal, morning, with an amber pill heading and a timeline line
- `> [!evening]`: six-minute journal, evening, with a washi blue pill heading and a timeline line

## File explorer and PARA

Each top-level folder is a card with a tinted title and a colored line on top. The folder name stays in view while you scroll through its files.

When top-level folders start with 0–4 (`0 Inbox`, `1 Projects`, `2 Areas`, `3 Resources`, `4 Archive`), each gets its own color. Other folders are blue-gray.

On desktop, the sidebars and the note are rounded panels.

## Before submitting to the community list

- [x] Dark mode
- [ ] 512×288 screenshot `screenshot.png`
- [x] Make the repo public and create a GitHub release (the tag must match `version`, with manifest.json and theme.css attached)

---

## 繁體中文

[English](#aizome-藍染) | 繁體中文

給 Obsidian 用的 theme。米白和紙底、藍染色系、黑體字，H1–H6 每一級一個顏色，支援子彈筆記符號和6分鐘日記。

> 亮色和暗色都有。暗色用納戸（偏青綠的深藍）底，Obsidian 切到深色模式時自動換。

### 安裝（自己用）

1. 把這個 repo 的 `manifest.json` 和 `theme.css` 複製到 vault 的 `.obsidian/themes/Aizome/` 資料夾（資料夾名稱要和 manifest 裡的 `name` 一樣）。
2. 打開 Obsidian › 設定 › 外觀 › 佈景主題，選 Aizome。
3. 想用 /tip、/morning 這些插入指令，另外裝 [aizome-callouts](https://github.com/chialin/aizome-callouts) 外掛。

### 顏色

| 用途             | 顏色      |
| ---------------- | --------- |
| H1 深靛藍        | `#1F3A68` |
| H2 和紙藍        | `#2F5E9E` |
| H3 青竹          | `#276E6F` |
| H4 藤紫          | `#6A4C9C` |
| H5 赤土          | `#A0522D` |
| H6 灰藍          | `#5C6B7A` |
| 強調色、內部連結 | `#3E5C8A` |
| 外部連結         | `#2F5E9E` |
| 正文             | `#2B2A28` |
| 背景             | `#F7F3EC` |

### 介面字體

側欄、選單和設定頁的字比 Obsidian 預設大一號（12→14、13→15、15→17、20→22px）。想再調整，改 `theme.css` 第 2 段的 `--font-ui-*` 四個數字。筆記內文大小仍由「設定 › 外觀 › 字型大小」決定。

### 標籤

淡底圓角標籤，統一用和紙藍；屬性裡的標籤是純文字。想照標籤名稱分顏色，裝 [Aizome Tags](https://github.com/chialin/aizome-tags) 外掛，在它的設定頁自己定規則。

### 子彈筆記

把待辦方括號裡的空格換成下面的字：

| 寫法    | 意思     |
| ------- | -------- |
| `- [ ]` | 任務     |
| `- [x]` | 完成     |
| `- [/]` | 進行中   |
| `- [>]` | 移到明天 |
| `- [<]` | 排到之後 |
| `- [-]` | 取消     |
| `- [!]` | 重要     |
| `- [?]` | 待確認   |
| `- [*]` | 星號     |
| `- [i]` | 資訊     |
| `- [o]` | 事件     |

### 提示框

內建的 note、tip、success、question、warning、danger、example、quote 都有各自的顏色，另外加了兩種：

- `> [!morning]`：6分鐘日記早上，琥珀色膠囊標題＋時間軸線
- `> [!evening]`：6分鐘日記晚上，和紙藍膠囊標題＋時間軸線

### 檔案列表與 PARA

每個最上層資料夾是一張卡片，標題有淡彩底色，頂端有一條色線。捲動時，資料夾名稱會固定在頂端。

最上層資料夾用 0–4 開頭命名（`0 Inbox`、`1 Projects`、`2 Areas`、`3 Resources`、`4 Archive`）時，各有自己的顏色，其他資料夾是灰藍色。

桌面版的左右側欄和筆記區是圓角面板。

### 上架前待辦

- [x] 暗色版
- [ ] 512×288 截圖 `screenshot.png`
- [x] repo 改公開、建 GitHub release（tag 要和 `version` 一樣，附上 manifest.json 和 theme.css）
