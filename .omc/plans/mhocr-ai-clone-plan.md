# MHOCR AI 프로젝트 클론 작업 계획

**작성일**: 2026-02-10
**프로젝트**: MHOCR AI Frontend Clone
**목표**: Stitch 프로젝트의 UI/UX를 100% 재현한 Next.js 프론트엔드 구축

---

## 📋 1. 프로젝트 개요

### 1.1 배경
- **소스**: Stitch 프로젝트 "MHOCR AI" (ID: 2681636757829849509)
- **총 스크린 수**: 200개 이상
- **구현 범위**: 주요 플로우 20~30개 스크린
- **핵심 가치**: AI OCR 및 LLM 추출 서비스의 UI/UX 완벽 재현

### 1.2 핵심 원칙
1. **픽셀 퍼펙트**: Stitch UI/UX를 100% 그대로 재현
2. **스타일 보존**: 생성된 HTML/CSS를 최대한 그대로 유지
3. **최소 변환**: React 컴포넌트화는 하되, 스타일은 절대 수정하지 않음
4. **디자인 일관성**: 모든 페이지에서 디자인 토큰 유지

---

## 🎯 2. 목표 및 요구사항

### 2.1 기능적 요구사항
- [ ] 20~30개 주요 스크린 구현
- [ ] 페이지 간 라우팅 및 내비게이션
- [ ] 반응형 레이아웃 (2560px 기준, 모바일/태블릿 대응)
- [ ] 다크모드 지원 (기본 설정)
- [ ] 인터랙티브 요소 (버튼, 폼, 모달 등)

### 2.2 비기능적 요구사항
- [ ] Lighthouse 성능 점수 90+
- [ ] 접근성(A11y) 표준 준수
- [ ] SEO 최적화
- [ ] 빠른 초기 로딩 (<3초)
- [ ] TypeScript 타입 안정성

### 2.3 디자인 요구사항
- **Primary Color**: `#137fec` (파란색)
- **Color Mode**: Dark
- **Typography**: Inter 폰트
- **Border Radius**: 8px
- **Saturation**: 높음 (Level 2)

---

## 🛠 3. 기술 스택

### 3.1 Core Framework
```
Next.js 15.x (App Router)
React 19.x
TypeScript 5.x
```

### 3.2 Styling
```
Stitch 생성 CSS (인라인 + 외부)
CSS Variables for Design Tokens
PostCSS
```

### 3.3 Development Tools
```
ESLint
Prettier
Husky (Git Hooks)
```

### 3.4 Deployment
```
Vercel (권장)
- 자동 CI/CD
- Edge Network
- Preview Deployments
```

---

## 📁 4. 프로젝트 구조

```
mhocr-ai-frontend/
├── .next/                 # Next.js 빌드 출력
├── public/               # 정적 파일
│   ├── images/          # 스크린샷 이미지
│   └── assets/          # 아이콘, 로고 등
├── src/
│   ├── app/             # Next.js App Router
│   │   ├── layout.tsx   # 루트 레이아웃
│   │   ├── page.tsx     # 홈페이지 (Landing)
│   │   ├── file-management/
│   │   │   └── page.tsx
│   │   └── ocr-trigger/
│   │       └── page.tsx
│   ├── components/       # React 컴포넌트
│   │   ├── screens/     # Stitch 스크린 컴포넌트
│   │   ├── ui/          # 재사용 UI 컴포넌트
│   │   └── layout/      # 헤더, 푸터 등
│   ├── styles/          # 글로벌 스타일
│   │   ├── globals.css
│   │   ├── design-tokens.css  # 디자인 토큰
│   │   └── stitch/      # Stitch 원본 CSS
│   ├── lib/             # 유틸리티 함수
│   └── types/           # TypeScript 타입
├── scripts/             # 자동화 스크립트
│   ├── fetch-screens.ts    # Stitch API 연동
│   └── convert-to-react.ts # HTML → React 변환
├── .env.local           # 환경 변수
├── next.config.js       # Next.js 설정
├── tsconfig.json        # TypeScript 설정
└── package.json
```

---

## 🚀 5. 단계별 구현 계획

### Phase 1: 프로젝트 분석 및 설정 (1일)

#### Task 1.1: Stitch 프로젝트 분석
```bash
# 목표: 모든 스크린 목록 및 주요 플로우 파악
```

**작업 내용**:
1. 전체 스크린 목록 조회 (`list_screens`)
2. 레이블이 있는 주요 스크린 식별:
   - Landing Page
   - File Management
   - OCR Trigger
   - 기타 핵심 플로우
3. 스크린 간 연결 관계 및 사용자 여정 매핑
4. 우선순위 20~30개 스크린 선정

**산출물**:
- `docs/screen-inventory.md`: 전체 스크린 목록
- `docs/user-flow.md`: 사용자 플로우 다이어그램
- `docs/priority-screens.md`: 구현 우선순위 목록

---

#### Task 1.2: Next.js 프로젝트 초기화
```bash
npx create-next-app@latest mhocr-ai-frontend \
  --typescript \
  --app \
  --use-npm \
  --import-alias "@/*"
```

**설정 파일 구성**:
1. `tsconfig.json`: Strict 모드 활성화
2. `next.config.js`: 이미지 최적화, 외부 도메인 허용
3. `.eslintrc.json`: Airbnb 스타일 가이드
4. `.prettierrc`: 일관된 코드 포맷팅

**의존성 설치**:
```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^19",
    "typescript": "^5",
    "eslint": "^8",
    "prettier": "^3"
  }
}
```

---

#### Task 1.3: 디자인 토큰 설정
**파일**: `src/styles/design-tokens.css`

```css
:root {
  /* Colors - Dark Mode */
  --color-primary: #137fec;
  --color-primary-hover: #0e6cd0;
  --color-background: #0a0a0a;
  --color-surface: #1a1a1a;
  --color-text-primary: #ffffff;
  --color-text-secondary: #b0b0b0;

  /* Typography */
  --font-family-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-size-base: 16px;

  /* Spacing */
  --border-radius: 8px;
  --spacing-unit: 8px;

  /* Saturation */
  --saturation-level: 2;
}
```

---

### Phase 2: 스크린 추출 및 변환 (3~4일)

#### Task 2.1: Stitch 스크린 데이터 수집 스크립트
**파일**: `scripts/fetch-screens.ts`

```typescript
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';

interface Screen {
  id: string;
  title: string;
  htmlUrl: string;
  screenshotUrl: string;
  width: number;
  height: number;
}

async function fetchScreen(projectId: string, screenId: string): Promise<Screen> {
  // Stitch MCP를 통해 스크린 정보 조회
  const screen = await getStitchScreen(projectId, screenId);

  return {
    id: screenId,
    title: screen.title,
    htmlUrl: screen.htmlCode.downloadUrl,
    screenshotUrl: screen.screenshot.downloadUrl,
    width: parseInt(screen.width),
    height: parseInt(screen.height)
  };
}

async function downloadFile(url: string, outputPath: string): Promise<void> {
  const response = await fetch(url);
  const buffer = await response.arrayBuffer();
  await writeFile(outputPath, Buffer.from(buffer));
}

async function main() {
  const projectId = '2681636757829849509';
  const priorityScreenIds = [
    '459d1d41550044a39d3074468a099e32', // Landing Page
    '7fae5772bbc64847844dd0bd73443ea5', // File Management
    '8dd6e52e2f7e46a1b7949d95c865f533', // OCR Trigger
    // ... 20~30개 추가
  ];

  for (const screenId of priorityScreenIds) {
    console.log(`Fetching screen: ${screenId}`);
    const screen = await fetchScreen(projectId, screenId);

    // HTML 다운로드
    const htmlPath = join('public', 'stitch-html', `${screenId}.html`);
    await mkdir(join('public', 'stitch-html'), { recursive: true });
    await downloadFile(screen.htmlUrl, htmlPath);

    // 스크린샷 다운로드
    const imgPath = join('public', 'images', 'screens', `${screenId}.png`);
    await mkdir(join('public', 'images', 'screens'), { recursive: true });
    await downloadFile(screen.screenshotUrl, imgPath);

    // 메타데이터 저장
    const metaPath = join('public', 'stitch-html', `${screenId}.json`);
    await writeFile(metaPath, JSON.stringify(screen, null, 2));

    console.log(`✓ Downloaded: ${screen.title}`);
  }
}

main();
```

**실행**:
```bash
npm run fetch-screens
```

---

#### Task 2.2: HTML → React 변환 스크립트
**파일**: `scripts/convert-to-react.ts`

**전략**:
- **최소 변환 원칙**: HTML 구조와 스타일을 최대한 보존
- **변환 방법**:
  1. `class` → `className`
  2. 인라인 스타일 객체화 (선택적)
  3. 자체 닫는 태그 수정 (`<img>` → `<img />`)
  4. 이벤트 핸들러는 추후 추가

```typescript
import { readFile, writeFile } from 'fs/promises';
import { parse } from 'node-html-parser';

async function convertHtmlToReact(htmlPath: string, outputPath: string) {
  const html = await readFile(htmlPath, 'utf-8');
  const root = parse(html);

  // 1. class를 className으로 변경
  let reactCode = html.replace(/class=/g, 'className=');

  // 2. 자체 닫는 태그 수정
  reactCode = reactCode.replace(/<img([^>]*)>/g, '<img$1 />');
  reactCode = reactCode.replace(/<input([^>]*)>/g, '<input$1 />');

  // 3. React 컴포넌트 템플릿
  const componentName = outputPath.split('/').pop()?.replace('.tsx', '') || 'Screen';

  const component = `
import React from 'react';

export default function ${componentName}() {
  return (
    <div className="stitch-screen">
      ${reactCode}
    </div>
  );
}
`.trim();

  await writeFile(outputPath, component);
}

async function main() {
  const screens = [
    { id: '459d1d41550044a39d3074468a099e32', name: 'LandingPage' },
    { id: '7fae5772bbc64847844dd0bd73443ea5', name: 'FileManagement' },
    // ... 추가
  ];

  for (const screen of screens) {
    const htmlPath = `public/stitch-html/${screen.id}.html`;
    const outputPath = `src/components/screens/${screen.name}.tsx`;
    await convertHtmlToReact(htmlPath, outputPath);
    console.log(`✓ Converted: ${screen.name}`);
  }
}

main();
```

---

#### Task 2.3: CSS 추출 및 정리
1. Stitch HTML에서 `<style>` 태그 추출
2. 공통 스타일 → `globals.css`
3. 스크린별 스타일 → 개별 CSS 모듈
4. 중복 제거 및 최적화

**파일 구조**:
```
src/styles/
├── globals.css          # 글로벌 스타일
├── design-tokens.css    # 디자인 토큰
└── screens/            # 스크린별 CSS
    ├── landing-page.module.css
    ├── file-management.module.css
    └── ...
```

---

### Phase 3: Next.js 통합 (2일)

#### Task 3.1: 루트 레이아웃 설정
**파일**: `src/app/layout.tsx`

```typescript
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import '@/styles/design-tokens.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'MHOCR AI - OCR & LLM Extraction',
  description: 'AI-powered OCR and LLM data extraction service',
  themeColor: '#137fec',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={inter.variable}>
      <body className="dark">
        {children}
      </body>
    </html>
  );
}
```

---

#### Task 3.2: 페이지 라우팅 구성
**파일 구조**:
```
src/app/
├── layout.tsx           # 루트 레이아웃
├── page.tsx            # 홈 (Landing Page)
├── file-management/
│   └── page.tsx
├── ocr-trigger/
│   └── page.tsx
├── results/
│   └── page.tsx
└── settings/
    └── page.tsx
```

**예시**: `src/app/page.tsx`
```typescript
import LandingPage from '@/components/screens/LandingPage';

export default function Home() {
  return <LandingPage />;
}
```

---

#### Task 3.3: 내비게이션 컴포넌트
**파일**: `src/components/layout/Navigation.tsx`

```typescript
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/file-management', label: 'File Management' },
    { href: '/ocr-trigger', label: 'OCR Trigger' },
    { href: '/results', label: 'Results' },
  ];

  return (
    <nav className="navigation">
      {links.map(link => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname === link.href ? 'active' : ''}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
```

---

### Phase 4: 스타일링 및 테마 (2일)

#### Task 4.1: 다크모드 완벽 구현
1. CSS 변수 기반 테마 시스템
2. Stitch 다크모드 색상 정확히 매칭
3. 모든 컴포넌트에서 일관된 색상 사용

#### Task 4.2: 반응형 레이아웃
**브레이크포인트**:
```css
/* Mobile: < 768px */
/* Tablet: 768px ~ 1024px */
/* Desktop: 1024px ~ 2560px */
/* Large Desktop: > 2560px (기준 디자인) */
```

**전략**:
- Desktop-first 접근 (2560px 기준)
- `max-width` 미디어 쿼리 사용
- Flexbox/Grid 레이아웃 유지

#### Task 4.3: 인터랙티브 요소
1. 버튼 hover/active 상태
2. 폼 입력 포커스 스타일
3. 모달/드롭다운 애니메이션
4. 로딩 상태 표시

---

### Phase 5: 품질 보증 (2일)

#### Task 5.1: 픽셀 퍼펙트 검증
**도구**:
- Percy (Visual Regression Testing)
- Storybook (컴포넌트 갤러리)

**프로세스**:
1. 각 스크린의 스크린샷과 실제 렌더링 비교
2. 색상, 간격, 폰트 크기 측정
3. 차이점 문서화 및 수정

#### Task 5.2: 접근성 테스트
```bash
npm install --save-dev @axe-core/react
```

**체크리스트**:
- [ ] ARIA 레이블 추가
- [ ] 키보드 내비게이션 지원
- [ ] 색상 대비 4.5:1 이상
- [ ] 스크린 리더 호환성

#### Task 5.3: 성능 최적화
1. 이미지 최적화 (Next.js Image 컴포넌트)
2. 코드 스플리팅 (Dynamic Import)
3. CSS 최소화
4. 불필요한 JavaScript 제거

---

### Phase 6: 배포 (1일)

#### Task 6.1: Vercel 배포 설정
```bash
npm install -g vercel
vercel login
vercel
```

**환경 변수**:
```env
NEXT_PUBLIC_SITE_URL=https://mhocr-ai.vercel.app
```

#### Task 6.2: CI/CD 파이프라인
**파일**: `.github/workflows/deploy.yml`

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## ⚠️ 6. 리스크 및 완화 전략

### 리스크 1: Stitch HTML이 React와 호환되지 않을 수 있음
**완화 전략**:
- 변환 스크립트에서 알려진 문제 패턴 자동 수정
- 수동 조정이 필요한 부분 문서화
- 최악의 경우 `dangerouslySetInnerHTML` 사용

### 리스크 2: 스타일 충돌
**완화 전략**:
- CSS 모듈 사용으로 스코프 격리
- Stitch CSS를 글로벌 스타일보다 높은 우선순위로 설정
- `!important` 사용 최소화

### 리스크 3: 성능 저하 (200개 스크린)
**완화 전략**:
- 우선순위에 따라 단계적 구현 (20~30개만)
- Lazy Loading 및 Code Splitting
- 이미지 최적화 (WebP, AVIF)

### 리스크 4: 반응형 레이아웃 깨짐
**완화 전략**:
- Desktop-first 접근으로 기준 디자인 먼저 완성
- 점진적 향상 (Progressive Enhancement)
- 각 브레이크포인트에서 철저한 테스트

---

## ✅ 7. 성공 기준

### 7.1 기능적 성공 기준
- [ ] 20~30개 주요 스크린 완벽 구현
- [ ] 모든 페이지 간 라우팅 정상 동작
- [ ] 반응형 레이아웃 3개 브레이크포인트 지원
- [ ] 다크모드 100% 적용

### 7.2 품질 성공 기준
- [ ] Lighthouse 성능 점수 90+
- [ ] Lighthouse 접근성 점수 95+
- [ ] 0개의 TypeScript 에러
- [ ] 0개의 ESLint 경고

### 7.3 디자인 성공 기준
- [ ] Stitch 스크린샷과 95% 이상 일치
- [ ] 모든 색상 정확히 매칭 (#137fec)
- [ ] Inter 폰트 정확히 적용
- [ ] 8px border-radius 일관성 유지

### 7.4 배포 성공 기준
- [ ] Vercel 프로덕션 배포 완료
- [ ] 커스텀 도메인 연결 (선택)
- [ ] HTTPS 인증서 설정
- [ ] Analytics 연동 (선택)

---

## 📅 8. 타임라인

| Phase | 작업 내용 | 예상 소요 시간 |
|-------|----------|--------------|
| Phase 1 | 프로젝트 분석 및 설정 | 1일 |
| Phase 2 | 스크린 추출 및 변환 | 3~4일 |
| Phase 3 | Next.js 통합 | 2일 |
| Phase 4 | 스타일링 및 테마 | 2일 |
| Phase 5 | 품질 보증 | 2일 |
| Phase 6 | 배포 | 1일 |
| **합계** | | **11~12일** |

---

## 📌 9. 다음 단계

### 즉시 실행 가능한 작업:
1. ✅ 이 계획 검토 및 승인
2. ⬜ Phase 1.1 시작: 전체 스크린 목록 조회
3. ⬜ Phase 1.2 시작: Next.js 프로젝트 생성

### 의사결정 필요:
- [ ] 배포 플랫폼 최종 확정 (Vercel 권장)
- [ ] 커스텀 도메인 필요 여부
- [ ] Analytics/Monitoring 도구 선택

---

## 📝 10. 참고 자료

### Stitch 프로젝트 정보
- **Project ID**: 2681636757829849509
- **Device Type**: Desktop (2560px)
- **Design Theme**: Dark, #137fec, Inter, 8px radius, Saturation 2

### 기술 문서
- [Next.js 15 Documentation](https://nextjs.org/docs)
- [React 19 Documentation](https://react.dev)
- [Vercel Deployment Guide](https://vercel.com/docs)

---

**계획 작성자**: Claude Sonnet 4.5
**최종 수정일**: 2026-02-10
