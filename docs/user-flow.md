# MHOCR AI 사용자 플로우

**생성일**: 2026-02-10
**목적**: 주요 사용자 여정 매핑

---

## 🗺️ 주요 사용자 플로우

```
┌─────────────────────────────────────────────────────────────────┐
│                        MHOCR AI 사용자 여정                      │
└─────────────────────────────────────────────────────────────────┘

1️⃣ Landing Page
   ↓
   • 서비스 소개
   • 주요 기능 소개
   • 시작하기 버튼
   ↓

2️⃣ File Management
   ↓
   • 파일 업로드
   • 파일 목록 확인
   • 파일 선택
   ↓

3️⃣ OCR Trigger
   ↓
   • OCR 설정
   • 처리 시작
   • 진행 상태 확인
   ↓

4️⃣ OCR Results
   ↓
   • 추출된 데이터 확인
   • 결과 다운로드
   • 결과 편집
   ↓

5️⃣ Analytics Dashboard
   ↓
   • 처리 통계 확인
   • 성능 지표 모니터링
   • 사용 현황 분석
   ↓

6️⃣ Settings & Management
   ↓
   • 시스템 설정
   • 데이터 관리
   • 사용자 설정
```

---

## 📊 플로우별 상세 설명

### Flow 1: 온보딩 & 시작
**목표**: 신규 사용자가 서비스를 이해하고 시작하도록 유도

```
Landing Page → File Management
```

**주요 액션**:
- 서비스 가치 제안 확인
- 주요 기능 미리보기
- "시작하기" CTA 클릭

**관련 스크린**:
- `b06652ab2c01485598f1a8de0928282f`: Landing Page

---

### Flow 2: 파일 업로드 & 관리
**목표**: 사용자가 OCR 처리할 파일을 업로드하고 관리

```
File Management → OCR Trigger → OCR Results
```

**주요 액션**:
1. 파일 업로드 (드래그 앤 드롭 또는 선택)
2. 파일 목록에서 파일 확인
3. 파일 선택하여 OCR 트리거
4. 처리 완료 후 결과 확인

**관련 스크린**:
- `7b846fd5212d42549c5d91a68e8cf47f`: File Management (메인)
- `6e592506c00249a6acd18d5ed3976bd2`: File Management (리스트)
- `519ec7b393be4cbd9b8531a2a250afae`: File Management (상세)
- `b6947a37abd94be8a433922abc949811`: OCR Results (상세)

---

### Flow 3: 결과 분석 & 활용
**목표**: OCR 결과를 확인하고 필요한 데이터 추출

```
OCR Results → Edit Metadata → Download/Export
```

**주요 액션**:
1. 추출된 텍스트 확인
2. 신뢰도 점수 확인
3. 필요시 메타데이터 편집
4. 결과 다운로드 (JSON, CSV 등)

**관련 스크린**:
- `fccf2512de804a83af49b986755dfbc3`: OCR Results (뷰어)
- `f1deb1e3e71c46e6844171de12c80c20`: Edit Metadata
- `500b7bd0c3a646eaaedd1cfaca6848d7`: Edit Metadata (다른 뷰)

---

### Flow 4: 분석 & 모니터링
**목표**: 시스템 사용 현황 및 성능 지표 확인

```
Analytics Dashboard → System Logs → Settings
```

**주요 액션**:
1. 대시보드에서 전체 통계 확인
2. 처리 건수, 성공률 등 지표 확인
3. 상세 로그 조회
4. 필요시 설정 조정

**관련 스크린**:
- `2d17b9ccedd94624812aeeca2b7f77e5`: Analytics Dashboard
- `d5b6ae474ae446cfb615f22dd3ef4f27`: Analytics Dashboard (차트)
- `11da68291e4a4154af0ad0b7d7e8dddd`: System Logs
- `7f6588e18db340a886c77856e61881e7`: Settings & Management

---

### Flow 5: 설정 & 관리
**목표**: 시스템 설정 및 데이터 관리

```
Settings → Data Management → System Configuration
```

**주요 액션**:
1. 사용자 설정 변경
2. API 키 관리
3. 데이터 보존 정책 설정
4. 시스템 환경 설정

**관련 스크린**:
- `1886d78a116149df8bf20956f9f80a12`: Settings & Management (전체)
- `7f6588e18db340a886c77856e61881e7`: Settings & Management (데이터)

---

## 🔄 순환 플로우

대부분의 사용자는 다음과 같은 순환 플로우를 경험합니다:

```
File Upload → OCR Process → View Results → Download
     ↑                                          ↓
     └──────────────────────────────────────────┘
              (반복: 새 파일 처리)
```

---

## 🎯 주요 진입점 (Entry Points)

1. **메인 진입**: Landing Page → File Management
2. **직접 진입**: File Management (북마크/직접 URL)
3. **알림 진입**: Email/Push → OCR Results
4. **대시보드 진입**: Analytics Dashboard → Details

---

## 💡 사용자 시나리오 예시

### 시나리오 1: 신규 사용자
1. Landing Page에서 서비스 소개 확인
2. "시작하기" 클릭 → File Management
3. 첫 파일 업로드
4. OCR 처리 대기
5. 결과 확인 및 다운로드

### 시나리오 2: 기존 사용자 (일상 업무)
1. 직접 File Management 접속
2. 여러 파일 일괄 업로드
3. OCR 배치 처리
4. Analytics Dashboard에서 진행 상황 모니터링
5. 처리 완료 후 결과 일괄 다운로드

### 시나리오 3: 관리자
1. Analytics Dashboard 접속
2. 전체 시스템 성능 확인
3. System Logs로 상세 로그 확인
4. Settings에서 필요한 설정 조정
5. Data Management로 데이터 정리

---

## 📱 인터랙션 패턴

### 공통 UI 패턴
- **네비게이션 바**: 모든 페이지 상단
- **사이드바**: 주요 섹션 빠른 접근
- **Breadcrumb**: 현재 위치 표시
- **Toast Messages**: 작업 피드백

### 주요 CTA (Call-to-Action)
- "파일 업로드"
- "OCR 시작"
- "결과 다운로드"
- "설정 저장"

---

## 🔍 개선 기회

1. **온보딩 플로우 강화**: 첫 사용자를 위한 튜토리얼
2. **빠른 작업**: File Management에서 바로 OCR 트리거
3. **일괄 작업**: 여러 파일 동시 처리
4. **실시간 알림**: OCR 완료 시 즉시 알림
