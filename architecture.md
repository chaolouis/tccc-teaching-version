# TCCC教學版｜網站架構與設計

## 架構

本專案延續 Expo Router／React Native／TypeScript 應用，透過 Expo Web 輸出瀏覽器版，Express 提供健康檢查、Manus OAuth、tRPC 與訪問統計 API，Drizzle ORM 使用 managed MySQL 保存使用者與去重訪問資料。公開網站採靜態前端加 API 容器的混合部署：`/api/*` 送往伺服器，其餘頁面由 Expo Web 靜態輸出並使用 SPA fallback。

## 設計

### Design Movement

訓練場紙本教範（field manual）與低彩度軍用資訊圖表。

### Core Principles

- 先讀取情境，再進入分段流程。
- 大標題、明確編號、低干擾導覽。
- 以橄欖綠、紙張米白與警示紅建立訓練層級。
- 所有內容都明確標示正式教官與教材優先。

### Color Philosophy

米白像紙本教範，橄欖綠承擔導覽與訓練信任感，警示紅只用於安全界線，避免把警告和一般內容混在一起。

### Layout Paradigm

以縱向教學章節和逐頁學習卡為主，不使用儀表板式密集網格；每一頁只突出一個學習任務。

### Signature Elements

編號章節、紙張卡片、首頁大字安全警示。

### Interaction Philosophy

互動應像教官帶讀：先看重點，再按下一頁；外部教材以明確的官方入口開啟，不在本站複製不完整的操作細節。

### Animation

只保留必要的頁面切換與進度更新，不使用會分散注意力的持續動畫。

### Typography System

沿用現有 AppText 層級；頁面標題使用粗體大字，正文使用高對比行距，警示框使用更大的白字粗體。

### Brand Essence

給戰傷救護訓練使用的繁體中文流程索引，讓學員快速找到正式課程的複習入口。個性：清楚、克制、可靠。

### Brand Voice

- 「依序閱讀，實作以上課教官示範為準。」
- 「此網站僅供訓練參考用，一切以上課教官教學方式為主。」

### Wordmark & Logo

沿用現有 TCCC 圖章與 MARCH PAWS 素材，搭配 `TCCC教學版` 文字標示。

### Signature Brand Color

`#48533A` 橄欖綠。
