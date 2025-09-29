/**
 * QuickInput Date 統合テスト
 * Chrome拡張機能の主要機能をテスト
 */

// content.jsから関数を直接import
const {
  formatDate,
  formatDateCompact,
  formatDateTime,
  formatDateTimeCompact,
  insertDateAtCursor,
  isInputableElement
} = require('../content.js');

describe('QuickInput Date 統合テスト', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    jest.clearAllMocks();
  });

  describe('日付フォーマット機能', () => {
    it('formatDate は YYYY/MM/DD 形式で日付を返す', () => {
      const mockDate = new Date('2024-03-15T10:30:00');
      jest.useFakeTimers();
      jest.setSystemTime(mockDate);

      const result = formatDate();
      expect(result).toBe('2024/03/15');

      jest.useRealTimers();
    });

    it('formatDateCompact は YYYYMMDD 形式で日付を返す', () => {
      const mockDate = new Date('2024-03-15T10:30:00');
      jest.useFakeTimers();
      jest.setSystemTime(mockDate);

      const result = formatDateCompact();
      expect(result).toBe('20240315');

      jest.useRealTimers();
    });

    it('formatDateTime は YYYY/MM/DD HH:mm 形式で日時を返す', () => {
      const mockDate = new Date('2024-03-15T10:30:00');
      jest.useFakeTimers();
      jest.setSystemTime(mockDate);

      const result = formatDateTime();
      expect(result).toBe('2024/03/15 10:30');

      jest.useRealTimers();
    });

    it('formatDateTimeCompact は YYYYMMDDHHmm 形式で日時を返す', () => {
      const mockDate = new Date('2024-03-15T10:30:00');
      jest.useFakeTimers();
      jest.setSystemTime(mockDate);

      const result = formatDateTimeCompact();
      expect(result).toBe('202403151030');

      jest.useRealTimers();
    });
  });

  describe('DOM要素への日付挿入', () => {
    it('input要素に日付を挿入できる', () => {
      document.body.innerHTML = '<input type="text" id="test-input" value="existing text">';
      const input = document.getElementById('test-input');
      input.focus();
      input.setSelectionRange(8, 8);

      insertDateAtCursor(input, '2024/03/15');

      expect(input.value).toBe('existing2024/03/15 text');
    });

    it('textarea要素に日付を挿入できる', () => {
      document.body.innerHTML = '<textarea id="test-textarea">Line 1\nLine 2</textarea>';
      const textarea = document.getElementById('test-textarea');
      textarea.focus();
      textarea.setSelectionRange(6, 6);

      insertDateAtCursor(textarea, '2024/03/15');

      expect(textarea.value).toBe('Line 12024/03/15\nLine 2');
    });

    it('無効化された要素には挿入しない', () => {
      document.body.innerHTML = '<input type="text" id="test-input" value="text" disabled>';
      const input = document.getElementById('test-input');

      insertDateAtCursor(input, '2024/03/15');

      expect(input.value).toBe('text');
    });

    it('読み取り専用要素には挿入しない', () => {
      document.body.innerHTML = '<input type="text" id="test-input" value="text" readonly>';
      const input = document.getElementById('test-input');

      insertDateAtCursor(input, '2024/03/15');

      expect(input.value).toBe('text');
    });
  });

  describe('メッセージハンドリング', () => {
    it('関数が正しくexportされている', () => {
      expect(formatDate).toBeDefined();
      expect(formatDateCompact).toBeDefined();
      expect(formatDateTime).toBeDefined();
      expect(formatDateTimeCompact).toBeDefined();
      expect(insertDateAtCursor).toBeDefined();
      expect(isInputableElement).toBeDefined();
    });

    it('直接関数を呼び出して日付挿入をテストできる', () => {
      document.body.innerHTML = '<input type="text" id="test-input">';
      const input = document.getElementById('test-input');
      input.focus();

      // 日付フォーマット関数を直接テスト
      const formattedDate = formatDate();
      insertDateAtCursor(input, formattedDate);

      expect(input.value).toMatch(/^\d{4}\/\d{2}\/\d{2}$/);
    });

    it('全ての日付フォーマット関数が正しく動作する', () => {
      document.body.innerHTML = '<input type="text" id="test-input">';
      const input = document.getElementById('test-input');

      const formatTests = [
        { fn: formatDate, pattern: /^\d{4}\/\d{2}\/\d{2}$/ },
        { fn: formatDateCompact, pattern: /^\d{8}$/ },
        { fn: formatDateTime, pattern: /^\d{4}\/\d{2}\/\d{2} \d{2}:\d{2}$/ },
        { fn: formatDateTimeCompact, pattern: /^\d{12}$/ }
      ];

      formatTests.forEach(({ fn, pattern }) => {
        input.value = '';
        input.focus();

        const dateText = fn();
        insertDateAtCursor(input, dateText);

        expect(input.value).toMatch(pattern);
      });
    });

    it('入力可能要素の判定が正しく動作する', () => {
      document.body.innerHTML = `
        <input type="text" id="text-input">
        <input type="text" id="disabled-input" disabled>
        <input type="text" id="readonly-input" readonly>
        <textarea id="textarea"></textarea>
        <div id="non-editable"></div>
      `;

      // contentEditableはプログラマティックに設定
      const contentEditableElement = document.createElement('div');
      contentEditableElement.id = 'contenteditable';
      contentEditableElement.contentEditable = 'true';
      document.body.appendChild(contentEditableElement);

      expect(isInputableElement(document.getElementById('text-input'))).toBe(true);
      expect(isInputableElement(document.getElementById('disabled-input'))).toBe(false);
      expect(isInputableElement(document.getElementById('readonly-input'))).toBe(false);
      expect(isInputableElement(document.getElementById('textarea'))).toBe(true);
      expect(isInputableElement(contentEditableElement)).toBe(true);
      expect(isInputableElement(document.getElementById('non-editable'))).toBe(false);
    });
  });
});
