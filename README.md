# Official Email - Chrome Extension

등록된 이메일로 온 메일에 인증 표시를 보여주는 Chrome 확장 프로그램입니다.

## 기능

- ✅ Gmail에서 등록된 이메일 발신자를 자동으로 감지
- ✅ 인증된 이메일에 파란색 체크마크 배지 표시
- ✅ 이메일 목록과 상세보기 모두 지원
- ✅ 간편한 팝업 UI로 이메일 추가/삭제 관리
- ✅ 기본적으로 `noreply@flutterflow.io` 이메일이 등록됨

## 설치 방법

### 1. Chrome 확장 프로그램 개발자 모드 활성화

1. Chrome 브라우저에서 `chrome://extensions/` 페이지로 이동
2. 우측 상단의 **개발자 모드** 토글을 활성화

### 2. 확장 프로그램 로드

1. **압축해제된 확장 프로그램을 로드합니다** 버튼 클릭
2. 이 프로젝트 폴더(`/home/user/chrome1`)를 선택
3. 확장 프로그램이 로드되면 완료!

## 사용 방법

### Gmail에서 사용

1. Gmail(https://mail.google.com)에 접속
2. 등록된 이메일(`noreply@flutterflow.io`)로 온 메일을 확인
3. 발신자 옆에 파란색 체크마크 배지가 표시됩니다

### 이메일 관리

1. Chrome 툴바에서 **Official Email** 아이콘 클릭
2. 팝업에서 새로운 이메일을 추가하거나 기존 이메일을 삭제할 수 있습니다

#### 이메일 추가
- 입력 필드에 이메일 주소 입력
- **추가** 버튼 클릭 또는 Enter 키 입력

#### 이메일 삭제
- 등록된 이메일 목록에서 **삭제** 버튼 클릭
- 확인 메시지에서 승인

## 파일 구조

```
chrome1/
├── manifest.json           # 확장 프로그램 설정
├── content.js             # Gmail 페이지에서 실행되는 스크립트
├── background.js          # 백그라운드 서비스 워커
├── popup.html            # 팝업 UI HTML
├── popup.js              # 팝업 UI 로직
├── styles.css            # Gmail 페이지 스타일
├── icons/                # 확장 프로그램 아이콘
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md             # 이 파일
```

## 기술 스택

- Chrome Extension Manifest V3
- Vanilla JavaScript (ES6+)
- Chrome Storage API
- MutationObserver for DOM monitoring
- CSS3 for styling

## 주의사항

- Gmail에서만 작동합니다
- Chrome/Edge 브라우저에서 사용 가능
- 인터넷 연결이 필요합니다 (Gmail 접속을 위해)

## 개발자 정보

- Extension Name: Official Email
- Version: 1.0.0
- Manifest Version: 3

## 라이센스

이 프로젝트는 교육 및 개인 사용 목적으로 제공됩니다.
