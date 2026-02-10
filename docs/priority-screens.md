# MHOCR AI 구현 우선순위 스크린

**생성일**: 2026-02-10
**목표**: Phase 2에서 구현할 20개 스크린 우선순위

---

## 🎯 우선순위 기준

1. **사용자 플로우 핵심도**: 주요 사용자 여정에 필수적인 스크린
2. **비즈니스 가치**: 서비스의 핵심 가치를 전달하는 스크린
3. **사용 빈도**: 사용자가 자주 접근하는 스크린
4. **의존성**: 다른 스크린의 기반이 되는 스크린

---

## 📊 Tier 1: 핵심 스크린 (필수, 6개)

### 1. Landing Page
**Screen ID**: `b06652ab2c01485598f1a8de0928282f`
**제목**: AI OCR & LLM Extraction Landing Page
**크기**: 2560 x 3016
**우선순위**: ⭐⭐⭐⭐⭐

**이유**:
- 서비스의 첫인상
- 주요 가치 제안 전달
- 모든 플로우의 시작점

**구현 포인트**:
- Hero Section
- 주요 기능 소개
- CTA 버튼
- 반응형 레이아웃

---

### 2. File Management (메인)
**Screen ID**: `7b846fd5212d42549c5d91a68e8cf47f`
**제목**: File Management & OCR Trigger
**크기**: 2560 x 2708
**우선순위**: ⭐⭐⭐⭐⭐

**이유**:
- 핵심 기능의 시작점
- 파일 업로드 UI
- OCR 트리거 포인트

**구현 포인트**:
- 파일 업로드 (드래그 앤 드롭)
- 파일 리스트
- OCR 시작 버튼
- 진행 상태 표시

---

### 3. File Management (리스트)
**Screen ID**: `6e592506c00249a6acd18d5ed3976bd2`
**제목**: File Management & OCR Trigger
**크기**: 2560 x 2180
**우선순위**: ⭐⭐⭐⭐⭐

**이유**:
- 파일 관리 리스트 뷰
- 파일 선택 및 필터링

**구현 포인트**:
- 테이블 레이아웃
- 정렬/필터 기능
- 선택 체크박스

---

### 4. OCR Results Viewer
**Screen ID**: `b6947a37abd94be8a433922abc949811`
**제목**: OCR Detailed Result Viewer
**크기**: 2560 x 2048
**우선순위**: ⭐⭐⭐⭐⭐

**이유**:
- OCR 처리 결과 확인
- 추출된 데이터 표시
- 다운로드 기능

**구현 포인트**:
- 결과 데이터 표시
- 신뢰도 점수
- 다운로드 버튼
- 데이터 편집 옵션

---

### 5. Analytics Dashboard
**Screen ID**: `2d17b9ccedd94624812aeeca2b7f77e5`
**제목**: Analytics Dashboard Overview
**크기**: 2560 x 2328
**우선순위**: ⭐⭐⭐⭐

**이유**:
- 전체 시스템 현황 파악
- 주요 지표 시각화

**구현 포인트**:
- 차트 및 그래프
- 통계 카드
- 실시간 업데이트

---

### 6. Settings & Management
**Screen ID**: `7f6588e18db340a886c77856e61881e7`
**제목**: Settings & Data Management
**크기**: 2560 x 3796
**우선순위**: ⭐⭐⭐⭐

**이유**:
- 시스템 설정 관리
- 사용자 환경 설정

**구현 포인트**:
- 설정 폼
- 저장/취소 버튼
- 탭 내비게이션

---

## 📊 Tier 2: 중요 스크린 (권장, 7개)

### 7. File Management (상세)
**Screen ID**: `519ec7b393be4cbd9b8531a2a250afae`
**우선순위**: ⭐⭐⭐⭐

### 8. File Management (다른 뷰)
**Screen ID**: `8d565495cbef4496918656bd3fb1e45b`
**우선순위**: ⭐⭐⭐⭐

### 9. OCR Results (대체 뷰)
**Screen ID**: `fccf2512de804a83af49b986755dfbc3`
**우선순위**: ⭐⭐⭐⭐

### 10. Analytics Dashboard (차트)
**Screen ID**: `d5b6ae474ae446cfb615f22dd3ef4f27`
**우선순위**: ⭐⭐⭐⭐

### 11. Edit File Metadata
**Screen ID**: `f1deb1e3e71c46e6844171de12c80c20`
**우선순위**: ⭐⭐⭐⭐

### 12. Settings & Management (상세)
**Screen ID**: `1886d78a116149df8bf20956f9f80a12`
**우선순위**: ⭐⭐⭐

### 13. System Logs
**Screen ID**: `11da68291e4a4154af0ad0b7d7e8dddd`
**우선순위**: ⭐⭐⭐

---

## 📊 Tier 3: 보조 스크린 (선택, 7개)

### 14-20. 추가 Analytics, File Management 뷰
**Screen IDs**:
- `7deb746654294178bfc15bd7403cb97c`
- `2e451a67b7084b9fa8693c03205d7c96`
- `226a997068bb49efb3ecfbe0ace594c5`
- `fea90a4ef830457da34b2c968d2fd684`
- `a43190bd71054ee98f0167032f40e425`
- `500b7bd0c3a646eaaedd1cfaca6848d7`
- `d1a23ca287e2462da698943d7ba907db` (토스트 메시지)

**우선순위**: ⭐⭐

---

## 🚀 구현 순서 (Phase 2)

### Week 1: 핵심 플로우 (Tier 1)
```
Day 1: Landing Page
Day 2: File Management (메인)
Day 3: File Management (리스트)
Day 4: OCR Results Viewer
```

### Week 2: 주요 기능 (Tier 1 + 2)
```
Day 5: Analytics Dashboard
Day 6: Settings & Management
Day 7: Edit File Metadata
Day 8: System Logs
```

### Week 3~4: 완성도 향상 (Tier 2 + 3)
```
Day 9-10: 추가 File Management 뷰
Day 11-12: 추가 Analytics 뷰
Day 13-14: UI 컴포넌트 및 보조 스크린
```

---

## 📋 스크린별 구현 체크리스트

### Landing Page
- [ ] Hero Section HTML/CSS 변환
- [ ] 기능 소개 섹션
- [ ] CTA 버튼 라우팅
- [ ] 반응형 레이아웃
- [ ] 스크롤 애니메이션

### File Management
- [ ] 파일 업로드 UI
- [ ] 드래그 앤 드롭 기능
- [ ] 파일 리스트 테이블
- [ ] 정렬/필터 기능
- [ ] OCR 트리거 버튼

### OCR Results
- [ ] 결과 데이터 표시
- [ ] JSON 뷰어
- [ ] 신뢰도 점수 표시
- [ ] 다운로드 기능
- [ ] 편집 모드

### Analytics Dashboard
- [ ] 차트 라이브러리 통합
- [ ] 실시간 데이터 업데이트
- [ ] 통계 카드
- [ ] 필터/날짜 선택

### Settings
- [ ] 설정 폼 구현
- [ ] 탭 내비게이션
- [ ] 저장/취소 로직
- [ ] 유효성 검사

---

## 🎨 공통 컴포넌트 추출

모든 스크린에서 재사용할 공통 컴포넌트:

1. **Navigation Bar** (모든 스크린)
2. **Sidebar** (대부분의 스크린)
3. **Button Components** (Primary, Secondary, etc.)
4. **Card Component** (Analytics, File List)
5. **Modal Component** (설정, 확인)
6. **Toast Messages** (`d1a23ca287e2462da698943d7ba907db`)
7. **Table Component** (File List, Logs)
8. **Form Components** (Input, Select, etc.)

---

## 📈 성공 지표

각 Tier별 완성도 목표:

- **Tier 1 (핵심)**: 100% 픽셀 퍼펙트 구현
- **Tier 2 (중요)**: 95% 정확도
- **Tier 3 (보조)**: 90% 정확도, 기능적 완성도 우선

---

## 🔄 반복 개선 계획

1. **First Pass**: 모든 HTML/CSS 변환 (80% 완성도)
2. **Second Pass**: 인터랙티브 요소 추가 (90% 완성도)
3. **Third Pass**: 픽셀 퍼펙트 조정 (95-100% 완성도)
4. **Final Pass**: 성능 최적화 및 접근성
