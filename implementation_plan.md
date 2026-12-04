# 實作計畫書 (implementation_plan.md) — 「今天穿什麼」日系穿搭決策官網

- **計畫版本**：v1.0（架構規劃定案版）
- **對應規格**：`PRD.md` v1.0
- **架構原則**：100% 純原生多頁靜態架構（零前端框架、零編譯工具、單層根目錄部署）

---

## 1. 專案多頁檔案目錄結構樹

本專案所有網頁、共用樣式表與共用腳本皆平鋪於**同一層專案根目錄**，所有手繪插畫與 UI 圖片統一集中於 `img/` 子資料夾（已依本次規劃規範統一資料夾名稱為 `img/`）。

```text
what-to-wear-jp/
├── index.html          # 分頁一：首頁（品牌主視覺、三步驟引導、今日靈感隨機抽卡機）
├── team.html           # 分頁二：你衣櫃有什麼（常駐髮型設定、5 大分類篩選、手繪單品勾選網格）
├── services.html       # 分頁三：想要什麼風格（7 大日系風格圖鑑與一鍵套用跳轉）
├── contact.html        # 分頁四：幫你穿搭（氣溫/風格/髮型生成器、衣櫃缺件自動補齊、結果卡）
├── style.css           # 全站共用樣式表（:root 變數、貼紙粗框系統、Flexbox/Grid、RWD 斷點）
├── script.js           # 全站共用原生 JavaScript（導覽列選單控制、localStorage 狀態、配對引擎）
└── img/                # 全站專屬手繪插畫與圖片素材目錄（共 27 張素材，詳見第 4 章）
    ├── logo-mark.png
    ├── hero-illustration.png
    ├── style-ojousama.png
    ├── style-minimalist.png
    ├── style-gyaru.png
    ├── style-vintage.png
    ├── style-jirai.png
    ├── style-sporty.png
    ├── style-date.png
    ├── item-top-ribbon-blouse.png
    ├── item-top-knit-sweater.png
    ├── item-top-cropped-tee.png
    ├── item-top-vintage-sweatshirt.png
    ├── item-top-lace-blouse.png
    ├── item-btm-pleated-mini.png
    ├── item-btm-wide-trousers.png
    ├── item-btm-suspender-skirt.png
    ├── item-btm-cargo-joggers.png
    ├── item-btm-floral-mermaid.png
    ├── item-out-tweed-jacket.png
    ├── item-out-trench-coat.png
    ├── item-out-zip-hoodie.png
    ├── item-out-knit-cardigan.png
    ├── item-acc-platform-maryjane.png
    ├── item-acc-canvas-tote.png
    ├── item-acc-platform-boots.png
    └── item-acc-beret-bag.png