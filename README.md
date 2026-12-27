# Aizome 藍染

給 Obsidian 用的 theme。米白和紙底、藍染色系、黑體字，H1–H6 每一級一個顏色，支援子彈筆記符號和6分鐘日記。

> 目前是 v0.1.0，只做好亮色。暗色版之後補，暗色模式下先沿用 Obsidian 預設樣式。

## 安裝（自己用）

1. 把這個 repo 的 `manifest.json` 和 `theme.css` 複製到 vault 的 `.obsidian/themes/Aizome/` 資料夾（資料夾名稱要和 manifest 裡的 `name` 一樣）。
2. 打開 Obsidian › 設定 › 外觀 › 佈景主題，選 Aizome。
3. 想用 /tip、/morning 這些插入指令，另外裝 [aizome-callouts](https://github.com/chialin/aizome-callouts) 外掛。

## 顏色

| 用途 | 顏色 |
| --- | --- |
| H1 深靛藍 | `#1F3A68` |
| H2 和紙藍 | `#2F5E9E` |
| H3 青竹 | `#276E6F` |
| H4 藤紫 | `#6A4C9C` |
| H5 赤土 | `#A0522D` |
| H6 灰藍 | `#5C6B7A` |
| 強調色、內部連結 | `#3E5C8A` |
| 外部連結 | `#2F5E9E` |
| 正文 | `#2B2A28` |
| 背景 | `#F7F3EC` |

## 介面字體

側欄、選單和設定頁的字比 Obsidian 預設大一號（12→14、13→15、15→17、20→22px）。想再調整，改 `theme.css` 第 2 段的 `--font-ui-*` 四個數字。筆記內文大小仍由「設定 › 外觀 › 字型大小」決定。

## 子彈筆記

把待辦方括號裡的空格換成下面的字：

| 寫法 | 意思 |
| --- | --- |
| `- [ ]` | 任務 |
| `- [x]` | 完成 |
| `- [/]` | 進行中 |
| `- [>]` | 移到明天 |
| `- [<]` | 排到之後 |
| `- [-]` | 取消 |
| `- [!]` | 重要 |
| `- [?]` | 待確認 |
| `- [*]` | 星號 |
| `- [i]` | 資訊 |
| `- [o]` | 事件 |

## 提示框

內建的 note、tip、success、question、warning、danger、example、quote 都有各自的顏色，另外加了兩種：

- `> [!morning]`：6分鐘日記早上，琥珀色膠囊標題＋時間軸線
- `> [!evening]`：6分鐘日記晚上，和紙藍膠囊標題＋時間軸線

## PARA

最上層資料夾用 0–4 開頭命名（`0 Inbox`、`1 Projects`、`2 Areas`、`3 Resources`、`4 Archive`）時，資料夾名稱會加粗上色。

## 上架前待辦

- [ ] 暗色版
- [ ] 512×288 截圖 `screenshot.png`
- [ ] repo 改公開、建 GitHub release（tag 要和 `version` 一樣，附上 manifest.json 和 theme.css）
