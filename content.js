// 日付フォーマット関数
// 日本のタイムゾーンを使用
const TIME_ZONE = "Asia/Tokyo";

// パフォーマンス最適化: Formatterインスタンスをキャッシュ
const FORMATTERS = {
  date: new Intl.DateTimeFormat("ja-JP", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }),
  dateTime: new Intl.DateTimeFormat("ja-JP", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }),
};

/**
 * formatToPartsの結果をオブジェクトに変換するヘルパー関数
 * @param {Intl.DateTimeFormatPart[]} parts - formatToPartsの結果
 * @returns {Object.<string, string>} タイプ別の値のマップ
 */
function partsToMap(parts) {
  const map = {};
  parts.forEach((part) => {
    map[part.type] = part.value;
  });
  return map;
}

/**
 * 日付をYYYY/MM/DD形式でフォーマット
 * @returns {string} YYYY/MM/DD形式の日付文字列
 * @example
 * formatDate() // "2024/03/15"
 */
function formatDate() {
  return FORMATTERS.date.format(new Date());
}

/**
 * 日時をYYYY/MM/DD HH:mm形式でフォーマット
 * @returns {string} YYYY/MM/DD HH:mm形式の日時文字列
 * @example
 * formatDateTime() // "2024/03/15 14:30"
 */
function formatDateTime() {
  return FORMATTERS.dateTime.format(new Date());
}

/**
 * 日付をYYYYMMDD形式でフォーマット
 * @returns {string} YYYYMMDD形式の日付文字列
 * @example
 * formatDateCompact() // "20240315"
 */
function formatDateCompact() {
  const date = new Date();
  const parts = FORMATTERS.date.formatToParts(date);
  const partsMap = partsToMap(parts);
  return `${partsMap.year}${partsMap.month}${partsMap.day}`;
}

/**
 * 日時をYYYYMMDDHHmm形式でフォーマット
 * @returns {string} YYYYMMDDHHmm形式の日時文字列
 * @example
 * formatDateTimeCompact() // "202403151430"
 */
function formatDateTimeCompact() {
  const date = new Date();
  const parts = FORMATTERS.dateTime.formatToParts(date);
  const partsMap = partsToMap(parts);
  return `${partsMap.year}${partsMap.month}${partsMap.day}${partsMap.hour}${partsMap.minute}`;
}

/**
 * 要素が日付入力可能かどうかを判定
 * @param {HTMLElement|null} element - 判定対象の要素
 * @returns {boolean} 入力可能な場合true
 * @example
 * isInputableElement(document.querySelector('input[type="text"]')) // true
 * isInputableElement(document.querySelector('input[disabled]')) // false
 */
function isInputableElement(element) {
  if (!element || element.disabled || element.readOnly) {
    return false;
  }

  if (element.tagName === "INPUT") {
    const allowedTypes = [
      "text",
      "email",
      "url",
      "tel",
      "number",
      "search"
    ];
    // password は除外
    return allowedTypes.includes(element.type) && element.type !== "password";
  }

  if (element.tagName === "TEXTAREA") {
    return true;
  }

  if (element.contentEditable === "true") {
    return true;
  }

  return false;
}

/**
 * 日付をカーソル位置に挿入
 * @param {HTMLInputElement|HTMLTextAreaElement|HTMLElement} element - 挿入対象の要素
 * @param {string} dateText - 挿入する日付テキスト
 * @throws {Error} 日付挿入に失敗した場合
 * @example
 * insertDateAtCursor(document.querySelector('input'), '2024/03/15')
 */
function insertDateAtCursor(element, dateText) {
  if (!isInputableElement(element)) {
    console.warn("Element is not suitable for date insertion:", element);
    return;
  }

  if (!dateText || typeof dateText !== "string") {
    throw new Error("Invalid dateText parameter");
  }

  try {
    if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
      const start = element.selectionStart ?? 0;
      const end = element.selectionEnd ?? 0;
      const value = element.value || "";

      element.value =
        value.substring(0, start) + dateText + value.substring(end);

      // カーソルを挿入したテキストの後に移動
      const newPosition = start + dateText.length;
      element.setSelectionRange(newPosition, newPosition);

      // 入力イベントを発火（フレームワークのデータバインディング対応）
      element.dispatchEvent(new Event("input", { bubbles: true }));
      element.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (element.contentEditable === "true") {
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        range.deleteContents();
        const textNode = document.createTextNode(dateText);
        range.insertNode(textNode);

        // カーソルを挿入したテキストの後に移動
        range.setStartAfter(textNode);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);

        // 入力イベントを発火
        element.dispatchEvent(new Event("input", { bubbles: true }));
        element.dispatchEvent(new Event("change", { bubbles: true }));
      } else {
        throw new Error(
          "No text selection available for contentEditable element"
        );
      }
    }
  } catch (error) {
    console.error("Failed to insert date:", error);
    throw error;
  }
}

if (typeof module !== "undefined" && module?.exports) {
  module.exports = {
    formatDate,
    formatDateCompact,
    formatDateTime,
    formatDateTimeCompact,
    insertDateAtCursor,
    isInputableElement,
    partsToMap,
  };
} else {
  chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
    try {
      if (request.action === "insertDate") {
        const activeElement = document.activeElement;

        if (!activeElement) {
          console.warn("No active element found");
          sendResponse({ success: false, error: "No active element" });
          return;
        }

        let dateText;

        switch (request.type) {
          case "date-compact":
            dateText = formatDateCompact();
            break;
          case "date":
            dateText = formatDate();
            break;
          case "datetime-compact":
            dateText = formatDateTimeCompact();
            break;
          case "datetime":
            dateText = formatDateTime();
            break;
          default:
            console.warn("Unknown date type:", request.type);
            sendResponse({
              success: false,
              error: `Unknown date type: ${request.type}`,
            });
            return;
        }

        insertDateAtCursor(activeElement, dateText);
        sendResponse({ success: true });
      } else {
        console.warn("Unknown action:", request.action);
        sendResponse({
          success: false,
          error: `Unknown action: ${request.action}`,
        });
      }
    } catch (error) {
      console.error("Date insertion failed:", error);
      sendResponse({ success: false, error: error.message });
    }
  });
}
