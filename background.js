// コンテキストメニューを作成
chrome.runtime.onInstalled.addListener(() => {
  // 今日の日付を入力(YYYYMMDD)
  chrome.contextMenus.create({
    id: 'insert-date-compact',
    title: '今日の日付を入力(YYYYMMDD)',
    contexts: ['editable']
  });

  // 今日の日付を入力(YYYY/MM/DD)
  chrome.contextMenus.create({
    id: 'insert-date',
    title: '今日の日付を入力(YYYY/MM/DD)',
    contexts: ['editable']
  });

  // 今日の日時を入力(YYYYMMDDHHmm)
  chrome.contextMenus.create({
    id: 'insert-datetime-compact',
    title: '今日の日時を入力(YYYYMMDDHHmm)',
    contexts: ['editable']
  });

  // 今日の日時を入力(YYYY/MM/DD HH:mm)
  chrome.contextMenus.create({
    id: 'insert-datetime',
    title: '今日の日時を入力(YYYY/MM/DD HH:mm)',
    contexts: ['editable']
  });
});

// コンテキストメニューがクリックされた時の処理
chrome.contextMenus.onClicked.addListener((info, tab) => {
  let type;

  switch (info.menuItemId) {
    case 'insert-date-compact':
      type = 'date-compact';
      break;
    case 'insert-date':
      type = 'date';
      break;
    case 'insert-datetime-compact':
      type = 'datetime-compact';
      break;
    case 'insert-datetime':
      type = 'datetime';
      break;
    default:
      return;
  }

  // コンテンツスクリプトにメッセージを送信
  chrome.tabs.sendMessage(
    tab.id,
    {
      action: 'insertDate',
      type: type
    },
    (response) => {
      // レスポンスがない場合（コンテンツスクリプトが読み込まれていない等）
      if (chrome.runtime.lastError) {
        console.warn('Failed to send message to content script:', chrome.runtime.lastError.message);
      } else if (response && !response.success) {
        console.error('Date insertion failed:', response.error);
      }
    }
  );
});
