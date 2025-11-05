// Official Email - Content Script
// Gmail에서 등록된 이메일을 감지하고 인증 배지를 표시합니다.

let verifiedEmails = [];

// Storage에서 등록된 이메일 목록을 불러옵니다
async function loadVerifiedEmails() {
  try {
    const result = await chrome.storage.sync.get(['verifiedEmails']);
    verifiedEmails = result.verifiedEmails || ['noreply@flutterflow.io'];
    console.log('Official Email: Loaded verified emails', verifiedEmails);
  } catch (error) {
    console.error('Official Email: Error loading verified emails', error);
    verifiedEmails = ['noreply@flutterflow.io'];
  }
}

// 이메일 주소가 등록된 이메일인지 확인합니다
function isVerifiedEmail(email) {
  if (!email) return false;

  // 이메일 주소 추출 (예: "Name <email@example.com>" -> "email@example.com")
  const emailMatch = email.match(/<?([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)>?/);
  const cleanEmail = emailMatch ? emailMatch[1].toLowerCase() : email.toLowerCase();

  return verifiedEmails.some(verified => cleanEmail.includes(verified.toLowerCase()));
}

// 인증 배지를 생성합니다
function createVerificationBadge() {
  const badge = document.createElement('span');
  badge.className = 'official-email-badge';
  badge.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="8" r="7" fill="#1DA1F2"/>
      <path d="M6.5 8.5L7.5 9.5L9.5 6.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span class="official-email-tooltip">인증된 공식 이메일</span>
  `;
  badge.title = '인증된 공식 이메일';
  return badge;
}

// Gmail 이메일 리스트에서 발신자 처리
function processEmailList() {
  // Gmail 이메일 목록의 발신자 요소들을 찾습니다
  const senderElements = document.querySelectorAll('span[email]:not(.official-email-processed)');

  senderElements.forEach(element => {
    element.classList.add('official-email-processed');
    const email = element.getAttribute('email');

    if (isVerifiedEmail(email)) {
      // 이미 배지가 있는지 확인
      const parent = element.closest('td') || element.parentElement;
      if (parent && !parent.querySelector('.official-email-badge')) {
        const badge = createVerificationBadge();
        element.parentElement.appendChild(badge);
      }
    }
  });
}

// Gmail 이메일 상세보기에서 발신자 처리
function processEmailDetail() {
  // 이메일 상세보기의 발신자 정보를 찾습니다
  const headerElements = document.querySelectorAll('span[email]:not(.official-email-processed), .gD:not(.official-email-processed)');

  headerElements.forEach(element => {
    element.classList.add('official-email-processed');
    let email = element.getAttribute('email') || element.getAttribute('data-hovercard-id') || element.textContent;

    if (isVerifiedEmail(email)) {
      // 이미 배지가 있는지 확인
      const container = element.closest('.gE') || element.parentElement;
      if (container && !container.querySelector('.official-email-badge')) {
        const badge = createVerificationBadge();
        badge.style.marginLeft = '4px';
        badge.style.display = 'inline-flex';
        element.parentElement.insertBefore(badge, element.nextSibling);
      }
    }
  });

  // 추가: h3 헤더의 발신자 정보 처리
  const h3Elements = document.querySelectorAll('h3.iw:not(.official-email-processed)');
  h3Elements.forEach(element => {
    element.classList.add('official-email-processed');
    const emailSpan = element.querySelector('span[email]');
    if (emailSpan) {
      const email = emailSpan.getAttribute('email');
      if (isVerifiedEmail(email)) {
        const container = emailSpan.parentElement;
        if (container && !container.querySelector('.official-email-badge')) {
          const badge = createVerificationBadge();
          badge.style.marginLeft = '4px';
          badge.style.display = 'inline-flex';
          emailSpan.after(badge);
        }
      }
    }
  });
}

// URL 변경을 감지하여 페이지 전환을 처리합니다
let lastUrl = location.href;
function checkUrlChange() {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    console.log('Official Email: URL changed, reprocessing...');
    setTimeout(() => {
      processEmailList();
      processEmailDetail();
    }, 1000);
  }
}

// MutationObserver로 DOM 변경을 감지합니다
function observeDOMChanges() {
  const observer = new MutationObserver((mutations) => {
    let shouldProcess = false;

    for (const mutation of mutations) {
      if (mutation.addedNodes.length > 0) {
        shouldProcess = true;
        break;
      }
    }

    if (shouldProcess) {
      processEmailList();
      processEmailDetail();
    }
  });

  // Gmail 메인 컨테이너 관찰
  const targetNode = document.querySelector('body');
  if (targetNode) {
    observer.observe(targetNode, {
      childList: true,
      subtree: true
    });
  }
}

// Storage 변경 리스너
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (changes.verifiedEmails) {
    console.log('Official Email: Verified emails updated');
    loadVerifiedEmails().then(() => {
      // 모든 처리 마커 제거 후 재처리
      document.querySelectorAll('.official-email-processed').forEach(el => {
        el.classList.remove('official-email-processed');
      });
      document.querySelectorAll('.official-email-badge').forEach(el => {
        el.remove();
      });
      processEmailList();
      processEmailDetail();
    });
  }
});

// 초기화
async function initialize() {
  console.log('Official Email: Initializing...');
  await loadVerifiedEmails();

  // 초기 처리
  processEmailList();
  processEmailDetail();

  // DOM 변경 감지
  observeDOMChanges();

  // URL 변경 감지 (Gmail은 SPA이므로)
  setInterval(checkUrlChange, 1000);

  console.log('Official Email: Initialized successfully');
}

// Gmail이 로드될 때까지 대기 후 초기화
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialize);
} else {
  initialize();
}
