# 小火龍教學｜陸戰專長訓練中心訓練版

## 範圍與實作

本專案為 Expo Router／React Native／TypeScript 行動 App，延續既有專案與野外救護索引卡視覺。首頁是唯一顯示 TCCC 三階段的學習入口，並列出戰傷三目標及本輪指定的七個入口。CLS／CMC 共用流程呈現元件，角色資料由 `data/flow.ts` 提供；一般學習模式先呈現三句話再逐段進入，全流程模式先選角色後列出完整流程並依段落順序勾選。

課後練習依 CLS／CMC 分流，題庫位於 `data/quiz.ts`；每次抽取 10 題並重新排列題目與選項。教材連結集中於參考資料頁，裝備介紹列出戰傷相關器材但不展開侵入性操作教學。流程與練習保留正面、簡潔的訓練提醒，並以傷患安全、持續觀察、過敏史確認及可靠交接為核心。

TCCC 階段與官方教材入口集中於「參考資料」，採 DHA/JTS/CoTCCC 來源；不以 NAEMT 課程作為階段依據。來源連結以參考資料頁為唯一展示位置。

問題回報表單可編輯主旨與內容，收件人固定為 `chao.coman@hotmail.com`。由於目前沒有郵件服務端點或寄件憑證，維持裝置郵件撰寫器；App 背景寄信未完成。工作目錄未找到使用者先前提供的流程圖素材，因此尚未能在全流程頁置入原圖。

使用者要求的 ketamine、ertapenem、TXA 劑量與混合方式、行動血庫啟動、環甲切及針刺減壓等高風險操作細節未加入本版。若要納入，須使用適當的專業訓練與安全審查流程。

## 資訊架構與程式結構

- `app/(tabs)/index.tsx`：首頁三階段、三目標及學習入口；`app/(tabs)/_layout.tsx` 將首頁 Tab 命名為「首頁」。
- `app/flow/[role].tsx`：CLS／CMC 三句話、逐段流程、全流程檢視、段落勾選與 LINE/MIST 交接呈現。
- `app/all-flow.tsx`：全流程角色選擇。
- `app/references.tsx`：集中教材來源。
- `app/practice.tsx`、`data/quiz.ts`：角色題庫、隨機抽題、答題回饋與流程捷徑。
- `app/report.tsx`：問題回報與裝置郵件撰寫器。
- `components/quick-jump.tsx`、`components/page-footer-nav.tsx`：快速跳轉與共用頁尾導覽。
- `data/flow.ts`、`data/topics.ts`：流程內容及舊主題資料；`app/path/[role].tsx` 轉接至新版角色流程，`app/topic/[id].tsx` 保留主題路由。
- `assets/images/` 與 `app.config.ts`：使用者提供的品牌圖與原生圖標設定；保留原有 slug、scheme 與 bundle identifiers。

## 官方教材來源核對（2026-12-01）

- JTS/CoTCCC 官方頁說明可取得最新 TCCC 教育教材，並指出 Deployed Medicine 是由 DHA 與 JTS 聯合支持的教育平台：https://jts.health.mil/index.cfm/committees/cotccc
- JTS Joint Trauma Education and Training Branch 說明其與 DHA 合作開發 Armed Forces 標準化戰傷照護教材，並列出官方 TCCC Tier 2 Combat Life Saver 與 Tier 3 Combat Medic 課程入口：https://jts.health.mil/index.cfm/education/jtet_branch
- Deployed Medicine TCCC 課程入口（需要授權登入，外部頁面提取受限）：https://deployedmedicine.com/market/193
- JTS CoTCCC Guidelines 官方清單將 Tactical Combat Casualty Care (TCCC/TC3) Guidelines 連至 Deployed Medicine 並標示為 current；該課程頁須登入：https://jts.health.mil/index.cfm/committees/cotccc/guidelines
