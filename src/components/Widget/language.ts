const LANG_TYPE_TO_LANGUAGE_MAP = new Map<string, string>([
    ["ar", "ar"], // 阿拉伯語 (Arabic)
    ["pt-BR", "br"], // 巴西葡萄牙語 (Brazilian)
    ["bg", "bg"], // 保加利亞語 (Bulgarian)
    ["zh-CN", "zh"], // 簡體中文 (Chinese)
    ["zh-TW", "zh"], // 繁體中文 (Chinese)
    ["zh-HK", "zh"], // 繁體中文（香港） (Chinese)
    ["hr", "hr"], // 克羅埃西亞語 (Croatian)
    ["da", "da"], // 丹麥語 (Danish)
    ["nl", "nl"], // 荷蘭語 (Dutch)
    ["en", "en"], // 英語 (English)
    ["et", "et"], // 愛沙尼亞語 (Estonian)
    ["fi", "fi"], // 芬蘭語 (Finnish)
    ["fr", "fr"], // 法語 (French)
    ["ka", "ka"], // 喬治亞語 (Georgian)
    ["de", "de"], // 德語 (German)
    ["el", "el"], // 希臘語 (Greek)
    ["he", "he"], // 希伯來語 (Hebrew)
    ["hi", "hi"], // 印地語 (Hindi)
    ["hu", "hu"], // 匈牙利語 (Hungarian)
    ["it", "it"], // 義大利語 (Italian)
    ["id", "id"], // 印尼語 (Indonesian)
    ["ja", "jp"], // 日語 (Japanese)
    ["ko", "ko"], // 韓語 (Korean)
    ["lv", "lv"], // 拉脫維亞語 (Latvian)
    ["mk", "mk"], // 馬其頓語 (Macedonian)
    ["no", "no"], // 挪威語 (Norwegian)
    ["pl", "pl"], // 波蘭語 (Polish)
    ["pt-PT", "pt"], // 葡萄牙語 (Portuguese)
    ["ro", "ro"], // 羅馬尼亞語 (Romanian)
    ["ru", "ru"], // 俄語 (Russian)
    ["sk", "sk"], // 斯洛伐克語 (Slovak)
    ["es", "es"], // 西班牙語 (Spanish)
    ["sv", "sv"], // 瑞典語 (Swedish)
    ["th", "th"], // 泰語 (Thai)
    ["tr", "tr"], // 土耳其語 (Turkish)
    ["uk", "uk"], // 烏克蘭語 (Ukrainian)
    ["vi", "vi"], // 越南語 (Vietnamese)
])

/**
 * 將系統的 LangType 字串轉換為 Statscore Widget 支援的語言代碼。
 * 若找不到對應的語言代碼，預設回傳 "en"。
 */
export function langTypeToLanguage(langType: string): string {
    return LANG_TYPE_TO_LANGUAGE_MAP.get(langType) ?? "en"
}
