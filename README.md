# Aizome 藍染

English | [繁體中文](#繁體中文)

![Aizome in light mode and dark mode](screenshot.png)

An Obsidian theme with backgrounds inspired by dip-dyed indigo cloth (aizome) and a sans-serif font. On desktop, the window deepens from top to bottom, as if dipped in the vat. Each heading level H1–H6 has its own color, and it supports bullet journal symbols and the six-minute journal.

> Light and dark modes are both included. Dark mode uses a nando (teal-leaning deep blue) gradient and switches automatically when Obsidian is in dark mode.

## Highlights

- **Traditional Japanese colors:** indigo, bamboo, wisteria and terracotta on pale indigo by day, nando blue by night. Each heading level H1–H6 has its own color.
- **Made for a daily journal:** 11 bullet journal symbols, plus morning and evening callouts for the six-minute journal.
- **PARA folders:** top-level folders are cards, colored by their number from 0 to 4.
- **Two companion plugins:** insert blocks by typing `/`, and color tags by your own rules. Both are optional.
- **Chinese and English:** the font list includes Traditional Chinese fonts, and this page is in both languages.
- **Small and offline:** one plain CSS file that loads nothing from the internet.

## Install

1. Copy `manifest.json` and `theme.css` from this repo into your vault's `.obsidian/themes/Aizome/` folder (the folder name must match `name` in the manifest).
2. Open Obsidian › Settings › Appearance › Themes and choose Aizome.
3. If you like, add the two [companion plugins](#companion-plugins).

## Colors

![H1 to H6 heading colors in light and dark mode](docs/images/heading-colors.png)

| Use                    | Light                 | Dark                   |
| ---------------------- | --------------------- | ---------------------- |
| H1                     | deep indigo `#1F3A68` | golden brown `#E3B868` |
| H2                     | washi blue `#2F5E9E`  | washi blue `#6C9CF0`   |
| H3                     | bamboo `#276E6F`      | bamboo `#74BDB9`       |
| H4                     | wisteria `#6A4C9C`    | wisteria `#B9A2E0`     |
| H5                     | terracotta `#A0522D`  | terracotta `#E0A07C`   |
| H6                     | gray blue `#5C6B7A`   | gray blue `#A3B0BE`    |
| Accent, internal links | `#2A4F84`             | `#93ADD8`              |
| External links         | `#2F5E9E`             | `#6C9CF0`              |
| Body text              | `#1F2B38`             | `#DEDAD1`              |
| Note background        | `#F8FBFB`             | `#162A33`              |

## Settings

Install the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) community plugin to adjust Aizome without editing any files. Your changes stay when the theme updates. Without the plugin, the theme uses the defaults below.

| Setting                 | What it does                                                                           | Default           |
| ----------------------- | -------------------------------------------------------------------------------------- | ----------------- |
| Heading 1–6             | Heading colors, separate for light and dark mode. Heading 1 also colors the note title | [Colors](#colors) |
| Interface font size     | Text in the sidebar, menus and settings on desktop, 12–20px                            | 15px              |
| Note line height        | Space between lines in notes, 1.3–2.2                                                  | 1.75              |
| Plain top-level folders | Turns off the folder cards and their colors                                            | Off               |
| Square window           | Turns off the rounded panels on desktop                                                | Off               |
| Plain background        | Turns off the dip-dyed gradient in the window and the sidebars                         | Off               |

The theme's own colors have a text contrast of at least 4.5:1. Colors you pick yourself are not checked.

The default interface text is one size larger than Obsidian's own. On phones and tablets, and for the text in your notes, set the size in Settings › Appearance › Font size.

## Tags

Rounded tags with a light background, all in washi blue; tags in Properties are plain text. To color tags by name, add the [Aizome Tags](#companion-plugins) plugin.

## Bullet journal

![Bullet journal symbols in light and dark mode](docs/images/bullet-journal.png)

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

![The eight callout types in light and dark mode](docs/images/callouts.png)

The built-in note, tip, success, question, warning, danger, example and quote callouts each have their own color, plus two more:

- `> [!morning]`: six-minute journal, morning, with an amber pill heading and a timeline line
- `> [!evening]`: six-minute journal, evening, with a washi blue pill heading and a timeline line

![Morning and evening callouts in light and dark mode](docs/images/six-minute-journal.png)

## File explorer and PARA

Each top-level folder is a card with a tinted title and a colored line on top. The folder name stays in view while you scroll through its files.

When top-level folders start with 0–4 (`0 Inbox`, `1 Projects`, `2 Areas`, `3 Resources`, `4 Archive`), each gets its own color. Other folders are blue-gray.

On desktop, the sidebars and the note are rounded panels on a dip-dyed gradient. On phones and tablets, the slide-out sidebars have the gradient.

## Companion plugins

Both work without the theme too. Install them from their GitHub release pages.

### Aizome Callouts

[Aizome Callouts](https://github.com/chialin/aizome-callouts) adds commands to Obsidian's `/` menu. Turn on Slash commands in Settings › Core plugins first.

| Command                                                                        | Inserts                                              |
| ------------------------------------------------------------------------------ | ---------------------------------------------------- |
| `/note` `/tip` `/success` `/question` `/warning` `/danger` `/example` `/quote` | A callout                                            |
| `/bujo`                                                                        | A Quick Log heading and a to-do line                 |
| `/morning` `/evening`                                                          | The six-minute journal, with its questions filled in |
| `/bold` `/italic` `/strike` `/highlight` `/inline-code` `/kbd`                 | A pair of style markers                              |

Obsidian has commands with some of the same names and lists them first, so pick the entry that starts with "Aizome Callouts". To wrap text, select it before you type `/` (version 0.2.0 or later). The menu opens only at the start of a line or after a space; anywhere else, use a hotkey or the command palette.

Its repo also has daily note templates in English and Chinese.

### Aizome Tags

![Tags colored by rules in light and dark mode](docs/images/tags.png)

[Aizome Tags](https://github.com/chialin/aizome-tags) colors tags by rules you set, such as "starts with `project`" or "contains `idea`". The colors apply in notes, in the editor and in Properties. Pick from eight swatches or use any color; dark mode shades are worked out for you.

## License

[MIT](LICENSE). Made with help from [Claude](https://claude.com).

---

## 繁體中文

[English](#aizome-藍染) | 繁體中文

![Aizome 的亮色與暗色模式](screenshot.png)

給 Obsidian 用的 theme。背景取自浸染的藍布，配黑體字，桌面版的視窗由上到下越染越深。H1–H6 每一級一個顏色，支援子彈筆記符號和6分鐘日記。

> 亮色和暗色都有。暗色用納戸（偏青綠的深藍）漸層，Obsidian 切到深色模式時自動換。

### 特色

- **日本傳統色：** 白天是淺藍底配靛藍、青竹、藤紫、赤土，晚上是納戸藍。H1–H6 每一級一個顏色。
- **為每天的日記設計：** 11 個子彈筆記符號，加上6分鐘日記的早上和晚上提示框。
- **PARA 資料夾：** 最上層資料夾是卡片，照開頭數字 0–4 分顏色。
- **兩個搭配的外掛：** 打 `/` 插入內容、照自己的規則幫標籤上色。不裝也能用 theme。
- **中英文都顧到：** 字型清單包含繁體中文字型，說明也有中英兩種。
- **輕巧、可離線：** 只有一個純 CSS 檔，不從網路載入任何東西。

### 安裝

1. 把這個 repo 的 `manifest.json` 和 `theme.css` 複製到 vault 的 `.obsidian/themes/Aizome/` 資料夾（資料夾名稱要和 manifest 裡的 `name` 一樣）。
2. 打開 Obsidian › 設定 › 外觀 › 佈景主題，選 Aizome。
3. 需要的話，再裝兩個[搭配的外掛](#搭配的外掛)。

### 顏色

![H1 到 H6 標題在亮色與暗色模式的顏色](docs/images/heading-colors.png)

| 用途             | 亮色             | 暗色             |
| ---------------- | ---------------- | ---------------- |
| H1               | 深靛藍 `#1F3A68` | 金茶 `#E3B868`   |
| H2               | 和紙藍 `#2F5E9E` | 和紙藍 `#6C9CF0` |
| H3               | 青竹 `#276E6F`   | 青竹 `#74BDB9`   |
| H4               | 藤紫 `#6A4C9C`   | 藤紫 `#B9A2E0`   |
| H5               | 赤土 `#A0522D`   | 赤土 `#E0A07C`   |
| H6               | 灰藍 `#5C6B7A`   | 灰藍 `#A3B0BE`   |
| 強調色、內部連結 | `#2A4F84`        | `#93ADD8`        |
| 外部連結         | `#2F5E9E`        | `#6C9CF0`        |
| 正文             | `#1F2B38`        | `#DEDAD1`        |
| 筆記背景         | `#F8FBFB`        | `#162A33`        |

### 外觀設定

安裝社群外掛 [Style Settings](https://github.com/mgmeyers/obsidian-style-settings)，不用改檔案就能調整 Aizome，theme 更新後設定也會保留。沒裝外掛時，就是下表的預設值。

| 設定                 | 作用                                                        | 預設          |
| -------------------- | ----------------------------------------------------------- | ------------- |
| 標題 1–6             | 標題顏色，亮色和暗色分開設定。標題 1 也會改變筆記標題的顏色 | [顏色](#顏色) |
| 介面字體大小         | 桌面版側欄、選單和設定頁的字，12–20px                       | 15px          |
| 筆記行高             | 筆記的行距，1.3–2.2                                         | 1.75          |
| 最上層資料夾不用卡片 | 關掉資料夾卡片和它們的顏色                                  | 關            |
| 方正視窗             | 關掉桌面版的圓角面板                                        | 關            |
| 純色背景             | 關掉視窗和側欄的藍染漸層                                    | 關            |

theme 內建顏色的文字對比至少 4.5:1，自己挑的顏色不會檢查。

介面的字預設比 Obsidian 大一號。手機和平板的介面，以及筆記內文的大小，都由「設定 › 外觀 › 字型大小」決定。

### 標籤

淡底圓角標籤，統一用和紙藍；屬性裡的標籤是純文字。想照標籤名稱分顏色，加裝 [Aizome Tags](#搭配的外掛) 外掛。

### 子彈筆記

![子彈筆記符號在亮色與暗色模式的樣子](docs/images/bullet-journal.png)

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

![八種提示框在亮色與暗色模式的樣子](docs/images/callouts.png)

內建的 note、tip、success、question、warning、danger、example、quote 都有各自的顏色，另外加了兩種：

- `> [!morning]`：6分鐘日記早上，琥珀色膠囊標題＋時間軸線
- `> [!evening]`：6分鐘日記晚上，和紙藍膠囊標題＋時間軸線

![早上和晚上的提示框在亮色與暗色模式的樣子](docs/images/six-minute-journal.png)

### 檔案列表與 PARA

每個最上層資料夾是一張卡片，標題有淡彩底色，頂端有一條色線。捲動時，資料夾名稱會固定在頂端。

最上層資料夾用 0–4 開頭命名（`0 Inbox`、`1 Projects`、`2 Areas`、`3 Resources`、`4 Archive`）時，各有自己的顏色，其他資料夾是灰藍色。

桌面版的左右側欄和筆記區是圓角面板，底下是藍染漸層。手機和平板的漸層在滑出的側欄。

### 搭配的外掛

兩個外掛不搭配這個 theme 也能用，到各自的 GitHub Releases 頁面下載安裝。

#### Aizome Callouts

[Aizome Callouts](https://github.com/chialin/aizome-callouts) 在 Obsidian 的 `/` 選單加入指令。要先到「設定 › 核心外掛」開啟「斜線指令」。

| 指令                                                                           | 插入                     |
| ------------------------------------------------------------------------------ | ------------------------ |
| `/note` `/tip` `/success` `/question` `/warning` `/danger` `/example` `/quote` | 提示框                   |
| `/bujo`                                                                        | Quick Log 標題加一行待辦 |
| `/morning` `/evening`                                                          | 6分鐘日記，問題都先填好  |
| `/bold` `/italic` `/strike` `/highlight` `/inline-code` `/kbd`                 | 一對文字樣式的符號       |

有些指令和 Obsidian 內建的同名，而且內建的排在前面，請選「Aizome Callouts」開頭的那一個。想把文字包起來，先選好再打 `/`（外掛 0.2.0 版起）。選單只在行首或空格後面才會跳出來，其他位置請用快捷鍵或命令面板。

它的 repo 裡另外有中文和英文的每日筆記範本。

#### Aizome Tags

![照規則上色的標籤在亮色與暗色模式的樣子](docs/images/tags.png)

[Aizome Tags](https://github.com/chialin/aizome-tags) 照自己定的規則幫標籤上色，例如「開頭是 `project`」或「名稱包含 `idea`」。內文、編輯模式和屬性裡的標籤都會換色。可以從 8 個色票挑，也可以用任何顏色，暗色模式的顏色會自動算好。

### 授權

[MIT](LICENSE)。用 [Claude](https://claude.com) 協助製作。
