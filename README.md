# 郵遞區號小幫手

台灣郵遞區號查詢工具，透過 [zip5.5432.tw](https://zip5.5432.tw) API 查詢地址對應的 6 碼郵遞區號。

## 功能

- 輸入台灣地址，查詢對應的 6 碼郵遞區號
- 提供 CLI 命令列工具
- 提供 Web 網頁介面

## CLI 使用方式

### 環境需求

- Python 3.10+
- 使用 [uv](https://github.com/astral-sh/uv) 管理環境

### 執行

```bash
python3 postal_helper.py <地址>
```

範例：

```bash
python3 postal_helper.py 台北市杭州南路一段23號
# 輸出: 100009
```

## Web 版本

Web 版本採用 monorepo 架構，包含前後端：

- **Frontend**: Vue 3 + Vite
- **Backend**: NestJS

### 啟動開發伺服器

```bash
cd postal-helper-web

# 安裝依賴
npm install

# 啟動後端 (預設 port 3000)
npm run dev:backend

# 啟動前端 (預設 port 5173)
npm run dev:frontend
```

### 建置

```bash
npm run build:backend
npm run build:frontend
```

## API 資訊

- **Endpoint**: `https://zip5.5432.tw/zip5json.py?adrs=<地址>`
- **回傳格式**: JSON
  - `zipcode6`: 6 碼郵遞區號
  - `zipcode`: 5 碼郵遞區號

## 授權

MIT License
