# Ant Colony Sim

螞蟻殖民地模擬遊戲（費洛蒙路徑、工蟻覓食、巢穴資源）。

## 如何執行

```bash
npm install
npm run dev
```

瀏覽器開啟終端顯示的網址（通常 `http://localhost:5173`）。

## 全自動化部署與可造訪網址

- **一次設定**：將專案推到 GitHub，在倉庫 **Settings → Pages** 將 Source 選為 **GitHub Actions**。
- **之後全自動**：每次 **push 到 main** 會自動建置並部署，可造訪網址為 **`https://<帳號>.github.io/<倉庫名稱>/`**。
- 可選：設定 Vercel 的 Token 與專案 ID 後，每次 push 會同時部署到 GitHub Pages 與 Vercel（兩個網址）。
- 詳見 [docs/DEPLOY.md](docs/DEPLOY.md)。

## 手冊位置（與程式分離）

所有設計與開發手冊放在 **`docs/`** 資料夾：

| 文件 | 說明 |
|------|------|
| [docs/README.md](docs/README.md) | 手冊目錄 |
| [docs/GDD.md](docs/GDD.md) | 遊戲設計文件（機制、階級、關卡） |
| [docs/PROGRESS.md](docs/PROGRESS.md) | 進度追蹤（Phase 0~3 任務與完成度） |
| [docs/DEV_GUIDE.md](docs/DEV_GUIDE.md) | 開發指南（技術選型、專案結構、Step 0~8） |

開發時請依 **DEV_GUIDE** 的步驟進行，並在 **PROGRESS** 更新勾選。

## 技術

- TypeScript + Vite
- Canvas 2D
- 無額外遊戲引擎

## 目前進度

- Phase 0：文件完成
- Phase 1：MVP 完成（地圖、費洛蒙、工蟻、巢穴、食物、速度與 HUD）
- Phase 2 / 3：兵蟻、階級、天敵、多巢、關卡、畫筆 — 待開發
