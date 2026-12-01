---
name: git-commit
description: 分析專案中的 git diff 並根據 Conventional Commits 規範自動生成標準的 Git Commit Message，僅供預覽，不自動提交。
---

# Git Commit 訊息生成規範與分析工具

此 Skill 的目的是透過分析目前工作目錄下的 Git 變更（包含已暫存與未暫存的變更），自動生成符合 **Conventional Commits** 規範的標準 Git Commit 訊息。

> [!IMPORTANT]
> **本 Skill 嚴禁自動執行 `git commit` 提交指令！**
> 你的任務是**分析差異並生成推薦的 Commit 訊息**，以 Code Block 的形式輸出給使用者，讓使用者確認無誤後自行複製並手動執行。

## 執行流程 (SOP)

當使用者請求使用此 Skill 時，請按照以下步驟執行：

### 1. 檢查 Git 狀態與取得 Diff
使用 `run_command` 執行以下指令以取得變更資訊：
- `git status`：確認目前有哪些檔案被修改、新增或刪除，以及是否已被暫存 (staged)。
- `git diff --cached`：查看已暫存（staged）的程式碼變更。
- `git diff`：如果沒有 staged 的變更，則查看未暫存的程式碼變更。

### 2. 分析變更內容
詳細閱讀程式碼的 Diff，並分析以下幾點：
- **變更範圍 (Scope)**：依據本專案（React + TypeScript + Vite 套件）架構，判斷修改了哪個模組或區域：
  - `widget`：`src/components/Widget/` 相關元件與邏輯（如 `Widget.tsx`, `language.ts`, `Widget.test.tsx`）
  - `loader` / `services`：`src/services/` 下的外部腳本載入服務（如 `statscore-loader.ts`）
  - `example`：`example/` 目錄下的各版本 Vite / React 範例專案（如 `vite5-react18`, `vite6-react19`, `vite7-react19`）
  - `entry` / `app`：`src/index.ts` 套件匯出點，或 `src/App.tsx`、`src/main.tsx` 等本地開發頁面
  - `config` / `deps`：`package.json`、`yarn.lock`、`vite.config.ts`、`tsconfig*.json`、`eslint.config.js` 等設定與依賴
  - `docs`：`README.md` 等說明文件
- **變更類型 (Type)**：
  - `feat`: 新增功能 (Feature)
  - `fix`: 修正 Bug (Bug Fix)
  - `docs`: 僅修改文件 (Documentation)
  - `style`: 不影響程式碼含義的修改（格式化、縮排、ESLint 風格調整等）
  - `refactor`: 重構（既非新增功能也非修正 Bug 的代碼變更）
  - `perf`: 提升效能的變更
  - `test`: 新增或修改測試案例（如 Vitest / Testing Library 測試）
  - `build`: 影響建置系統、套件打包或外部依賴的變更（如 `package.json`, `yarn.lock`, `vite.config.ts`, `tsconfig*.json`）
  - `ci`: 變更 CI 設定檔或腳本
  - `chore`: 其他不修改原始碼或測試檔的變動（如 `.gitignore`, `.env.example`, `.agents/` 輔助工具等）
  - `revert`: 撤銷先前的 commit

### 3. 生成 Commit Message 規範
根據分析結果，生成符合 Conventional Commits 格式的訊息。
- **格式規範**：
  ```
  <type>(<scope>): <主旨 (繁體中文)>

  [選填的正文描述 (繁體中文)，說明修改原因、影響範圍或實作細節]

  [選填的 BREAKING CHANGE 或 Issue 關聯]
  ```
- **語言限制**：依據全域規則，主旨與正文描述必須使用**繁體中文（台灣）**撰寫，語氣需專業且精確。

### 4. 輸出結果與互動方式
請勿直接執行 commit。請向使用者呈現以下內容：
1. **變更摘要**：用條列式簡述你分析出的主要變更點。
2. **推薦的 Commit Message 預覽**：提供清晰的格式化文字。
3. **可直接複製的 Git 指令**：
   ```bash
   git commit -m "<type>(<scope>): <主旨>" -m "<詳細描述第一行>" -m "<詳細描述第二行>"
   ```
   *（如果變更較為複雜，可以提供一到兩個不同詳細程度的候選版本供使用者選擇。）*

---

## 範例輸出格式

當你完成分析後，請依以下結構回覆給使用者：

### 🔍 變更分析摘要
- **修改模組**：`src/components/Widget` (Widget 元件)
- **主要變動**：
  - 在 `language.ts` 中新增 `langTypeToLanguage` 轉換函式，將系統語系代碼對應至 Statscore 支援的語言代碼。
  - 更新 `Widget.tsx` 使用轉換後的語言代碼初始化 Statscore Widget。
  - 補齊 `Widget.test.tsx` 的單元測試案例。

### 💾 推薦的 Commit Message
```text
feat(widget): 新增語系代碼轉換工具並套用至 Widget 元件

- 於 language.ts 實作 langTypeToLanguage，支援多國語系對應與預設 fallback ("en")
- 更新 Widget 元件傳入轉換後的 language 參數
- 補充語系轉換與元件渲染的 Vitest 單元測試
```

### 📋 可直接複製的執行指令
若您確認無誤，請先將需要提交的檔案加入暫存 (`git add .` 或 `git add <file>`)，然後複製並執行以下指令：

```bash
git commit -m "feat(widget): 新增語系代碼轉換工具並套用至 Widget 元件" \
-m "- 於 language.ts 實作 langTypeToLanguage，支援多國語系對應與預設 fallback (\"en\")" \
-m "- 更新 Widget 元件傳入轉換後的 language 參數" \
-m "- 補充語系轉換與元件渲染的 Vitest 單元測試"
```
