# TERESA — AI Medical Kiosk Robot Landing Page

의료진 영업 대상의 전문 랜딩페이지입니다. TIXE의 AI 메디컬 키오스크 로봇 테레사(TERESA)를 소개하고, 도입 상담을 유도하는 고성능 웹사이트입니다.

## 🚀 Features

✅ **반응형 디자인** — 데스크톱, 태블릿, 모바일 최적화  
✅ **고성능 애니메이션** — 스크롤 트리거 Reveal 애니메이션  
✅ **전문 톤** — 의료진 대상의 신뢰감 있는 디자인  
✅ **완전 모듈화** — 외부 CSS/JS로 분리된 구조  
✅ **SEO 최적화** — 메타 태그 및 의미론적 HTML  
✅ **GitHub Pages 호환** — 바로 배포 가능

## 📁 Project Structure

```
teresa-github/
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # 전체 스타일시트
├── js/
│   └── main.js         # 자바스크립트 (헤더, 애니메이션, 폼)
├── images/
│   └── teresa.webp     # 제품 로봇 이미지
└── README.md           # 이 파일
```

## 🔧 Installation & Setup

### 1. 깃허브에 리포지토리 생성

```bash
# GitHub에서 새 리포지토리 생성 (예: teresa-landing)
# https://github.com/new
```

### 2. 로컬에서 클론 및 파일 추가

```bash
git clone https://github.com/YOUR_USERNAME/teresa-landing.git
cd teresa-landing

# 위의 파일 구조를 복사해서 붙여넣기
```

### 3. 커밋 및 푸시

```bash
git add .
git commit -m "Initial commit: Add TERESA landing page"
git push origin main
```

## 🌐 GitHub Pages 배포

### 방법 1: 자동 배포 (권장)

1. GitHub 리포지토리 → **Settings** 이동
2. **Pages** 메뉴에서:
   - Source: `Deploy from a branch` 선택
   - Branch: `main` 선택
   - 저장

3. 몇 분 후 `https://YOUR_USERNAME.github.io/teresa-landing/` 에서 접속 가능

### 방법 2: 커스텀 도메인 설정

1. **Settings** → **Pages** → **Custom domain**
2. 도메인 입력 (예: `teresa.yourcompany.com`)
3. DNS 레코드 설정:
   ```
   A record: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   CNAME: YOUR_USERNAME.github.io
   ```

## 📋 Configuration

### 폼 제출 설정

폼 데이터를 수집하려면 `js/main.js`의 `formSubmit` 부분을 수정하세요:

```javascript
// TODO: 섹션을 다음으로 교체
fetch('YOUR_SUBMISSION_URL', { 
  method: 'POST', 
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData) 
})
.then(response => response.json())
.then(data => {
  console.log('Success:', data);
  // 성공 화면 표시 (이미 구현됨)
})
.catch(error => console.error('Error:', error));
```

### 지원하는 백엔드 예시

- **Google Forms**: 폼 데이터를 Google Sheets로 자동 저장
- **Formspree**: `https://formspree.io/f/YOUR_FORM_ID`
- **Netlify Forms**: 호스팅을 Netlify로 변경하면 자동 지원
- **Custom API**: 자체 서버로 POST 요청

## 📱 Mobile Optimization

- **뷰포트 메타 태그**: `viewport="width=device-width, initial-scale=1.0"`
- **터치 친화적**: 버튼 크기 48px 이상
- **빠른 로딩**: WebP 이미지 사용으로 용량 최소화
- **모바일 메뉴**: 980px 이하에서 자동 활성화

## 🎨 Customization

### 색상 변경

`css/style.css`의 `:root` 섹션에서 색상 변수 수정:

```css
:root {
  --teal: #16b5c4;
  --navy: #0a2540;
  --teal-bright: #22d3e0;
  /* ... */
}
```

### 텍스트 수정

`index.html`에서 직접 텍스트 편집 (모든 섹션이 명확하게 주석 처리됨)

### 로봇 이미지 변경

새 이미지를 WebP 형식으로 변환 후 `images/teresa.webp` 교체

## 📊 Analytics 추가

Google Analytics를 추가하려면 `</head>` 앞에 추가:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔒 SSL/HTTPS

GitHub Pages는 자동으로 HTTPS를 지원합니다. 커스텀 도메인 사용 시:

1. **Settings** → **Pages**
2. **Enforce HTTPS** 체크박스 활성화

## 📈 Performance Tips

- **이미지 최적화**: WebP 형식으로 용량 감소 (현재 96KB)
- **Lazy Loading**: 이미지에 `loading="lazy"` 속성 추가 가능
- **Minify CSS/JS**: 프로덕션 배포 시 `csso` 또는 `terser` 사용
- **CDN 활용**: 폰트는 jsDelivr CDN 사용 중

## 🐛 Troubleshooting

### 페이지가 로드되지 않음
- GitHub Pages 활성화 확인
- 리포지토리가 public인지 확인
- 15분 정도 기다린 후 재시도 (GitHub Pages 갱신 시간)

### 이미지가 표시되지 않음
- 이미지 경로 확인: `images/teresa.webp`
- 파일명 대소문자 확인 (리눅스 서버는 대소문자 구분)

### 스타일이 적용되지 않음
- 개발자 도구(F12)에서 CSS 로드 확인
- `css/style.css` 파일이 리포지토리에 있는지 확인

## 📝 License

MIT License - 자유롭게 수정 및 배포 가능

## 📞 Support

문제가 발생하면:
1. GitHub Issues에 문제 등록
2. 에러 메시지와 환경 정보 포함
3. 스크린샷이 있으면 첨부

## 🎯 Next Steps

1. ✅ GitHub 리포지토리 생성
2. ✅ GitHub Pages 활성화
3. ✅ 폼 제출 URL 연결
4. ✅ 커스텀 도메인 설정 (선택사항)
5. ✅ Google Analytics 추가 (선택사항)

---

**Made by TIXE** | The warmth of care, the power of technology
