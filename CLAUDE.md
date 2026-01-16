# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 專案說明

台灣郵遞區號查詢工具，使用 zip5.5432.tw API 查詢地址對應的 6 碼郵遞區號。包含 CLI 工具與 Web 版本。

## 外部 API 資訊

- Endpoint: `https://zip5.5432.tw/zip5json.py?adrs=<地址>`
- 回傳 JSON 中 `zipcode6` 欄位為 6 碼郵遞區號，`zipcode` 為 5 碼

## CLI 工具 (Python)

**環境**: 使用 uv 管理，Python 3.10+ (使用 `str | None` 型別語法)

```bash
python3 postal_helper.py <地址>
# 範例: python3 postal_helper.py 台北市杭州南路一段23號
```

## Web 版本 (postal-helper-web/)

Monorepo 架構，使用 npm workspaces 管理前後端。

### 開發指令

```bash
cd postal-helper-web
npm install

# 啟動後端 (NestJS, port 3000)
npm run dev:backend

# 啟動前端 (Vue + Vite, port 5173)
npm run dev:frontend

# 建置
npm run build:backend
npm run build:frontend
```

### 架構

- **後端 (NestJS)**: `packages/backend/`
  - API endpoint: `GET /api/postal/zipcode?address=<地址>`
  - PostalService 封裝外部 API 呼叫
- **前端 (Vue 3 + Vite)**: `packages/frontend/`
  - 使用 TypeScript
