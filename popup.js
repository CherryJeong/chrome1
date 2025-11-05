// Official Email - Popup Script
// 팝업 UI 관리 및 이메일 목록 CRUD

let verifiedEmails = [];

// DOM 요소
const emailInput = document.getElementById('emailInput');
const addBtn = document.getElementById('addBtn');
const emailListContainer = document.getElementById('emailListContainer');
const messageDiv = document.getElementById('message');

// 메시지 표시
function showMessage(text, type = 'success') {
  messageDiv.textContent = text;
  messageDiv.className = `message ${type}`;
  setTimeout(() => {
    messageDiv.className = 'message';
  }, 3000);
}

// 이메일 유효성 검사
function isValidEmail(email) {
  const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+$/;
  return regex.test(email);
}

// 이메일 목록 렌더링
function renderEmailList() {
  if (verifiedEmails.length === 0) {
    emailListContainer.innerHTML = `
      <div class="empty-state">등록된 이메일이 없습니다</div>
    `;
    return;
  }

  emailListContainer.innerHTML = verifiedEmails.map(email => `
    <div class="email-item" data-email="${email}">
      <div class="email-text">
        <svg class="badge-icon" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="8" cy="8" r="7" fill="#1DA1F2"/>
          <path d="M6.5 8.5L7.5 9.5L9.5 6.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>${email}</span>
      </div>
      <button class="remove-btn" data-email="${email}">삭제</button>
    </div>
  `).join('');

  // 삭제 버튼 이벤트 리스너 추가
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', handleRemoveEmail);
  });
}

// 이메일 목록 로드
async function loadEmails() {
  try {
    const result = await chrome.storage.sync.get(['verifiedEmails']);
    verifiedEmails = result.verifiedEmails || [];
    renderEmailList();
  } catch (error) {
    console.error('Error loading emails:', error);
    showMessage('이메일 목록을 불러오는데 실패했습니다', 'error');
  }
}

// 이메일 추가
async function handleAddEmail() {
  const email = emailInput.value.trim().toLowerCase();

  if (!email) {
    showMessage('이메일을 입력해주세요', 'error');
    return;
  }

  if (!isValidEmail(email)) {
    showMessage('올바른 이메일 형식이 아닙니다', 'error');
    return;
  }

  if (verifiedEmails.includes(email)) {
    showMessage('이미 등록된 이메일입니다', 'error');
    return;
  }

  try {
    verifiedEmails.push(email);
    await chrome.storage.sync.set({ verifiedEmails });
    emailInput.value = '';
    renderEmailList();
    showMessage(`${email}이(가) 추가되었습니다`, 'success');
  } catch (error) {
    console.error('Error adding email:', error);
    showMessage('이메일 추가에 실패했습니다', 'error');
    verifiedEmails.pop(); // 실패시 롤백
  }
}

// 이메일 삭제
async function handleRemoveEmail(event) {
  const email = event.target.getAttribute('data-email');

  if (!confirm(`${email}을(를) 삭제하시겠습니까?`)) {
    return;
  }

  try {
    verifiedEmails = verifiedEmails.filter(e => e !== email);
    await chrome.storage.sync.set({ verifiedEmails });
    renderEmailList();
    showMessage(`${email}이(가) 삭제되었습니다`, 'success');
  } catch (error) {
    console.error('Error removing email:', error);
    showMessage('이메일 삭제에 실패했습니다', 'error');
    await loadEmails(); // 실패시 다시 로드
  }
}

// 이벤트 리스너
addBtn.addEventListener('click', handleAddEmail);

emailInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    handleAddEmail();
  }
});

// Storage 변경 리스너
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (changes.verifiedEmails) {
    verifiedEmails = changes.verifiedEmails.newValue || [];
    renderEmailList();
  }
});

// 초기화
loadEmails();
