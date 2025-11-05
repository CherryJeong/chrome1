// Official Email - Background Script
// 확장 프로그램 초기화 및 데이터 관리

// 확장 프로그램 설치 시 초기 데이터 설정
chrome.runtime.onInstalled.addListener(async (details) => {
  console.log('Official Email: Extension installed/updated');

  // 기본 인증된 이메일 목록 설정
  const defaultEmails = ['noreply@flutterflow.io'];

  try {
    const result = await chrome.storage.sync.get(['verifiedEmails']);

    if (!result.verifiedEmails || result.verifiedEmails.length === 0) {
      await chrome.storage.sync.set({ verifiedEmails: defaultEmails });
      console.log('Official Email: Default verified emails set', defaultEmails);
    }
  } catch (error) {
    console.error('Official Email: Error setting default emails', error);
  }
});

// 메시지 리스너 (필요시 확장)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getVerifiedEmails') {
    chrome.storage.sync.get(['verifiedEmails'], (result) => {
      sendResponse({ emails: result.verifiedEmails || [] });
    });
    return true; // 비동기 응답을 위해 true 반환
  }

  if (request.action === 'addVerifiedEmail') {
    chrome.storage.sync.get(['verifiedEmails'], (result) => {
      const emails = result.verifiedEmails || [];
      if (!emails.includes(request.email)) {
        emails.push(request.email);
        chrome.storage.sync.set({ verifiedEmails: emails }, () => {
          sendResponse({ success: true, emails });
        });
      } else {
        sendResponse({ success: false, error: 'Email already exists' });
      }
    });
    return true;
  }

  if (request.action === 'removeVerifiedEmail') {
    chrome.storage.sync.get(['verifiedEmails'], (result) => {
      const emails = result.verifiedEmails || [];
      const filteredEmails = emails.filter(email => email !== request.email);
      chrome.storage.sync.set({ verifiedEmails: filteredEmails }, () => {
        sendResponse({ success: true, emails: filteredEmails });
      });
    });
    return true;
  }
});

console.log('Official Email: Background script loaded');
