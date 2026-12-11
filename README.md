# ribeye.cc

莊淳傑（Chun-Jie Zhuang）的中英雙語個人學術網站。原生 HTML/CSS，使用 Node.js 內建功能產生靜態頁面，**零 npm 套件依賴**。

Repository：[cjzrv/homepage](https://github.com/cjzrv/homepage)，發布分支為 `main`。

**本人於 2026-11-22 要求恢復公開。** 推送 `main` 後，GitHub Actions 會檢查、建置並部署網站至 [ribeye.cc](https://ribeye.cc/)。PR 僅做檢查。

```sh
cd ribeye-cc
npm run verify
npm run preview
```

開啟 http://127.0.0.1:4321/，預設繁體中文；英文首頁為 `/en/`，既有 `/zh-tw/` 中文入口仍可使用。不需要 `npm install`。

- [開發與內容編輯說明](ribeye-cc/README.md)
- [驗證紀錄](ribeye-cc/docs/VALIDATION.md)
- [GitHub Pages 發布步驟](ribeye-cc/docs/NEXT_STEPS.md)
- [linecover：C++／raylib／WebAssembly 演算法與視覺化](linecover/README.md)

Git 儲存庫根目錄為本資料夾；`.github/workflows/pages.yml` 會建置 `ribeye-cc/` 並只部署 `ribeye-cc/dist/`。`academic-home/` 是保留在本機的舊草稿，已由 `.gitignore` 排除。

## 切換音聲作品的顯示狀態

在儲存庫根目錄執行 `./ribeye-visibility hide` 可隱藏本機網站上的 ribeye0 帳號、四項音聲作品與 onsei.cc 連結。`./ribeye-visibility show` 可還原。設定保存在 `ribeye-cc/portfolio-visibility.json`，後續建置會沿用。

若要同步正式站，執行 `./ribeye-visibility hide --publish` 或 `./ribeye-visibility show --publish`。腳本會驗證網站、只提交顯示設定，並推送本機 main 至 origin，包含 main 上既有的待推送提交。發布狀態可在 GitHub Pages 部署紀錄查看。

開關控制網站產生的頁面，包含履歷列印版。網站位址仍為 ribeye.cc；公開儲存庫、Git 歷史及搜尋引擎先前保存的內容仍可查閱。
