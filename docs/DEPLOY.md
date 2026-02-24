# 部署指南 (Deploy)

本專案已設定**全自動化部署**：**一次設定後，之後每次 push 到 main 都會自動建置並發布，並提供可造訪網址。**

---

## 全自動化流程（建議）

### 一次性設定（約 2 分鐘）

1. **推送到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
   在 GitHub 建立新倉庫（例如 `ant-colony-sim`），然後：
   ```bash
   git remote add origin https://github.com/<你的帳號>/<倉庫名稱>.git
   git branch -M main
   git push -u origin main
   ```

2. **啟用 GitHub Pages**  
   倉庫 **Settings → Pages** → **Source** 選 **GitHub Actions**。

### 之後完全自動

- 每次 **push 到 main**（或合併到 main）會自動：
  - 建置專案
  - 部署到 **GitHub Pages**
- **可造訪網址**（約 1～2 分鐘後生效）：  
  **`https://<你的帳號>.github.io/<倉庫名稱>/`**  
  例如：`https://myuser.github.io/ant-colony-sim/`

不需再手動執行任何部署指令。

---

## 可選：同時自動部署到 Vercel（多一個網址）

若希望每次 push 也自動部署到 **Vercel**（得到一組 `https://xxx.vercel.app` 網址），請**一次性**完成下列設定：

1. **取得 Vercel 專案 ID**  
   本機在專案目錄執行：
   ```bash
   npx vercel link
   ```
   依提示選擇或建立專案，完成後會產生 `.vercel/project.json`。  
   開啟該檔案，記下 `orgId` 與 `projectId`。

2. **建立 Vercel Token**  
   前往 [Vercel → Account → Tokens](https://vercel.com/account/tokens) 建立一個 Token。

3. **在 GitHub 倉庫設定**
   - **Settings → Secrets and variables → Actions**：
     - 新增 **Secrets**：`VERCEL_TOKEN`、`VERCEL_ORG_ID`、`VERCEL_PROJECT_ID`（值為上面取得的 token、orgId、projectId）。
     - 新增 **Variables**：名稱 `VERCEL_DEPLOY`，值 `true`。

完成後，每次 push 到 main 會**同時**部署到 GitHub Pages 與 Vercel，兩個網址皆可造訪。

---

## 其他方式

### 本機一鍵部署（手動取得網址）

```bash
npm install
npm run deploy
```

第一次會提示登入 [Vercel](https://vercel.com)，完成後終端會印出 Production 網址（例如 `https://xxx.vercel.app`）。之後每次執行 `npm run deploy` 會更新同一個網址。

---

## 一、GitHub Pages（自動部署）詳情

### 1. 啟用 GitHub Pages

1. 將專案推送到 GitHub 倉庫。
2. 倉庫 **Settings → Pages**：
   - **Source** 選 **GitHub Actions**。
3. 之後每次 **push 到 `main`** 會自動執行 `.github/workflows/deploy.yml`：
   - 安裝依賴 → 建置 → 上傳 artifact → 部署到 GitHub Pages。

### 2. 網址

- 專案站點：`https://<你的帳號>.github.io/<倉庫名稱>/`
- 建置時會自動設定 `BASE_PATH=/<倉庫名稱>/`，靜態資源路徑會正確。

### 3. 手動觸發

在倉庫 **Actions** 頁選擇 **Deploy (GitHub Pages + Vercel)**，點 **Run workflow** 可手動觸發一次部署。

---

## 二、其他平台（選用）

### Netlify

1. 在 [Netlify](https://netlify.com) 匯入此倉庫。
2. 建置指令：`npm run build`，輸出目錄：`dist`。
3. 若網址為根網域（例如 `https://xxx.netlify.app`），不需改 `BASE_PATH`；本專案預設 `base: './'` 即可。

### Vercel

1. 在 [Vercel](https://vercel.com) 匯入此倉庫。
2. Framework 選 Vite，建置與輸出會自動偵測。
3. 同樣使用根路徑即可，無需設定 base。

### 本機建置後手動上傳

```bash
npm run build
```

將 `dist/` 內所有檔案上傳到任一靜態主機（例如自己的虛擬主機、S3、Cloudflare Pages 等）即可。

---

## 三、建置指令說明

| 指令 | 說明 |
|------|------|
| `npm run build` | 型別檢查 + Vite 建置，產出在 `dist/` |
| `BASE_PATH=/子路徑/ npm run build` | 指定 base（如 GitHub 專案站點） |
| `npm run preview` | 本地預覽 `dist/` 內容 |

自動化部署時，GitHub Actions 會帶入對應的 `BASE_PATH`，無需手動設定。
