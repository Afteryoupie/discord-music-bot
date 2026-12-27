# 🎵 TARS Discord 音樂機器人｜Lightweight Discord Music Bot

[![Release](https://img.shields.io/github/v/release/Afteryoupie/discord-music-bot?style=flat-square&color=5865F2)](https://github.com/Afteryoupie/discord-music-bot/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)
[![Node.js 20+](https://img.shields.io/badge/Node.js-20.18.3%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](package.json)
[![discord.js v14](https://img.shields.io/badge/discord.js-v14-5865F2?style=flat-square&logo=discord&logoColor=white)](package.json)

一個輕量、高效且功能完善的 **Discord 音樂機器人**，基於 Node.js 20+ 開發。直接將 YouTube 音訊以高音質原生 Ogg Opus 串流到語音頻道，具備互動式控制按鈕面板、智慧電台模式與 SQLite 播放歷史管理。

> **English Summary (for Search & AI Agents):**
> Lightweight, self-hosted **Discord Music Bot** built on Node.js 20+, `discord.js` v14, `@discordjs/voice`, `yt-dlp`, `ffmpeg` (native Ogg Opus), and SQLite (`better-sqlite3`). Supports YouTube URLs, search, full playlists, interactive button controls, smart auto-radio (`/radio`), persistent play history (`/history`), auto-disconnect on idle, and a macOS double-click launcher.

## 📦 快速下載（打包版）

不想使用 `git clone`？可直接到 **[Releases 最新版本](https://github.com/Afteryoupie/discord-music-bot/releases/latest)** 下載打包好的 **`discord-music-bot-v2.0.0.zip`**，解壓縮後執行 `npm install` 並填入 `.env` 即可啟動。

---

## ✨ 功能特色

- 🔗 **多種來源播放**：支援 YouTube 單曲網址、關鍵字搜尋，以及一鍵匯入完整 YouTube 播放清單（Playlist）。
- 🎛️ **置底互動控制卡片**：播放時自動在頻道發送控制面板（暫停/繼續、跳過、隨機洗牌、智慧電台、查看清單），點擊按鈕即可操作，無需反覆打字。
- 📻 **智慧電台模式 (`/radio`)**：當佇列歌曲播放完畢時，自動從該伺服器的歷史記錄中隨機挑選曲目續播，派對音樂不中斷。
- 📜 **播放歷史紀錄 (`/history`)**：透過本地 SQLite 記錄各伺服器播放過的歌曲與點歌者，離線重啟資料不遺失。
- ⚡ **原生音訊串流管線**：使用 `yt-dlp` 搭配 `ffmpeg (libopus)` 直接編碼為 Discord 原生 Ogg Opus 格式，延遲極低且無二次編碼耗損。
- 🍃 **極致輕量與精簡架構**：採用 Node.js 20+ 內建 `--env-file` 與標準函式庫，移除所有冗餘依賴與背景阻塞行程。
- ⏰ **自動省電防呆離線**：清單播畢閒置 3 分鐘，或語音頻道內無任何真人（全為機器人或已全數離開）達 3 分鐘，自動斷線離開釋放資源。
- 🖱️ **macOS 雙擊啟動腳本**：提供 `start-bot.command`，在 Finder 雙擊即可一鍵開關機器人，自動適配本機環境。

---

## 🛠️ 技術棧

| 組件 | 版本需求 | 用途 |
|------|---------|------|
| **Node.js** | 20.18.3+ | 主運行環境（支援原生 `--env-file`） |
| **discord.js** | 14.x | Discord API 與 Slash Commands 交互 |
| **@discordjs/voice** | 0.19.x | Discord 語音通訊協定核心 |
| **better-sqlite3** | 12.x | 本地伺服器播放歷史持久化儲存 |
| **yt-dlp** | 最新版 | YouTube 音訊流提取與歌單解析 |
| **ffmpeg** | 最新版 (支援 libopus) | 即時音訊轉碼處理 |
| **yt-search** | 2.x | YouTube 關鍵字快速搜尋 |

---

## 📋 環境需求

在執行機器人之前，請確認系統已具備以下環境：

1. **Node.js** v20.18.3 或更高版本
2. **yt-dlp**：
   - macOS: `brew install yt-dlp`
   - Linux: 參考官方安裝指令
3. **ffmpeg**：
   - macOS: `brew install ffmpeg`
   - Linux: `sudo apt-get install ffmpeg`
4. 一組 **Discord Bot Token** 與 **Application Client ID**（至 [Discord Developer Portal](https://discord.com/developers/applications) 建立與取得）

---

## 🚀 安裝與設定

### 1. 下載專案

```bash
git clone https://github.com/Afteryoupie/discord-music-bot.git
cd discord-music-bot
```

### 2. 安裝依賴套件

```bash
npm install
```

### 3. 設定環境變數

複製範例設定檔並填入設定：

```bash
cp .env.example .env
```

編輯 `.env`：

```env
DISCORD_TOKEN=你的機器人Token
CLIENT_ID=你的應用程式ID

# 選填設定：
# PLAYLIST_LIMIT=50           # 單次匯入歌單的最大曲目數量（預設 50）
# FFMPEG_PATH=ffmpeg          # 自訂 ffmpeg 路徑（若未加入 PATH）
# YTDLP_PATH=yt-dlp           # 自訂 yt-dlp 路徑（若未加入 PATH）
```

| 變數 | 說明與取得方式 |
|------|----------------|
| `DISCORD_TOKEN` | [Discord 開發者平台](https://discord.com/developers/applications) → 選擇應用程式 → Bot → Token |
| `CLIENT_ID` | 開發者平台 → 選擇應用程式 → General Information → Application ID |
| `PLAYLIST_LIMIT` | 單次匯入 YouTube 播放清單的上限，避免伺服器記憶體過度負載 |

### 4. 註冊 Slash Commands

初次使用或指令有更新時，執行此指令向 Discord 註冊全域斜線指令：

```bash
npm run deploy
```

> 提示：全域 Slash Commands 最多可能需要等待約 1 小時在 Discord 所有伺服器生效。

---

## 🎮 啟動機器人

### 方式 A：一般命令列（支援 macOS / Linux / Windows）

- **正式啟動**：
  ```bash
  npm run start
  ```
- **開發偵錯模式（檔案變更自動重啟）**：
  ```bash
  npm run dev
  ```

### 方式 B：macOS 雙擊啟動腳本

在 Finder 中直接雙擊專案目錄下的 **`start-bot.command`**：
- 再次雙擊或關閉視窗即可安全停止 Bot。
- 啟動時會自動檢查 `yt-dlp` 更新與安全模組狀態。

### 方式 C：生產伺服器 24/7 背景運作 (PM2)

```bash
# 啟動並命名進程
pm2 start npm --name "music-bot" -- run start

# 設定開機自啟動
pm2 startup
pm2 save
```

---

## 🕹️ 指令一覽

機器人共支援 10 個核心 Slash Commands：

| 指令 | 說明 | 使用範例 |
|------|------|----------|
| `/play <song>` | 播放音樂（支援 YouTube 單曲網址、播放清單網址或關鍵字搜尋） | `/play song: 告白氣球` 或貼上 YouTube 連結 |
| `/pause` | 暫停目前播放的歌曲 | `/pause` |
| `/resume` | 恢復播放已暫停的歌曲 | `/resume` |
| `/skip` | 跳過目前播放的歌曲，自動播下一首 | `/skip` |
| `/queue` | 查看當前佇列所有待播歌曲 | `/queue` |
| `/nowplaying` | 顯示正在播放的歌曲資訊，並在頻道底部產生控制卡片 | `/nowplaying` |
| `/shuffle` | 將目前佇列內的待播歌曲隨機洗牌打亂順序 | `/shuffle` |
| `/radio` | 切換「智慧電台」模式（清單空了自動從本台播放歷史續播） | `/radio` |
| `/history` | 查看本伺服器最近 15 筆播放歷史紀錄 | `/history` |
| `/leave` | 讓機器人離開語音頻道並清空目前清單 | `/leave` |

---

## 📁 專案結構

```text
discord-music-bot/
├── src/
│   ├── index.js              # 主程式入口 (Client 登入、事件監聽、自動離線計時)
│   ├── commands/             # 10 個斜線指令實現
│   │   ├── history.js        # /history
│   │   ├── leave.js          # /leave
│   │   ├── nowplaying.js     # /nowplaying
│   │   ├── pause.js          # /pause
│   │   ├── play.js           # /play (單曲/歌單/搜尋)
│   │   ├── queue.js          # /queue
│   │   ├── radio.js          # /radio
│   │   ├── resume.js         # /resume
│   │   ├── shuffle.js        # /shuffle
│   │   └── skip.js           # /skip
│   ├── database/
│   │   └── DbManager.js      # SQLite 播放歷史記錄持久化管理
│   ├── handlers/
│   │   ├── buttonHandler.js  # 播放面板按鈕點擊事件處理
│   │   └── commandHandler.js # 指令動態掃描與掛載
│   ├── music/
│   │   ├── audioPipeline.js  # yt-dlp + ffmpeg 音訊串流管線與 Metadata 獲取
│   │   ├── GuildPlayer.js    # 伺服器播放狀態機、佇列與空頻道定時器
│   │   └── playlistHelper.js # YouTube 歌單解析工具
│   └── utils/
│       └── embedGenerator.js # Discord Embed 與互動按鈕組件生成
├── scripts/
│   └── deploy-commands.js    # 全域 Slash Commands 註冊腳本
├── data/
│   └── database.sqlite       # 本地 SQLite 資料庫檔案
├── start-bot.command         # macOS 雙擊啟動腳本
├── .env.example              # 環境變數範本
├── package.json              # 專案套件配置
└── README.md                 # 繁體中文說明文件
```

---

## 🤖 邀請機器人至伺服器

請先替換連結中的 `你的CLIENT_ID` 為你的 Application ID，貼入瀏覽器開啟：

```text
https://discord.com/oauth2/authorize?client_id=你的CLIENT_ID&permissions=36768768&scope=bot+applications.commands
```

> **重要權限檢查**：請確保機器人在你要加入的語音頻道中具有 **連接 (Connect)** 與 **說話 (Speak)** 的權限。

---

## 📄 授權條款

本專案採用 [MIT License](LICENSE) 授權。
