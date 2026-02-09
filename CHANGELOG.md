# Changelog

프로젝트의 주요 변경사항을 기록합니다.

## [3.5.0] - 2024-02-09

### 🎉 Major Changes

#### 프로젝트 구조 대폭 개선
- **리팩토링**: `app/playground/page.tsx` 1315줄 → 116줄 (91% 감소)
- **모듈화**: 섹션별 컴포넌트 분리 (`components/sections/`)
- **공통 컴포넌트**: 재사용 가능한 UI 컴포넌트 추출 (`components/common/`)
- **데이터 중앙화**: 모든 목업 데이터를 `data/mockData.ts`로 통합
- **타입 체계**: 공통 타입을 `types/index.ts`로 통합

#### 운영자 콘솔 완전 개편
- **기존**: Mermaid + REQ 텍스트만 표시
- **신규**: 실제 동작하는 7개 관리 탭 구현
  - 📊 대시보드 (REQ6.7)
  - 👥 권한 관리 (REQ6.3)
  - 📝 콘텐츠 관리 (REQ6.2)
  - 🎯 회차 운영 (REQ6.4)
  - 📋 로그 조회 (REQ6.5)
  - 🏷️ 태그 관리 (REQ6.6)
  - 📄 요구사항 (REQ 전체 조회)

### ✨ Added

#### 새 파일
- `types/index.ts`: 공통 타입 정의 (GalleryItem, UserRole 등)
- `lib/constants.ts`: 앱 전역 상수 (색상, 우선순위 매핑 등)
- `config/requirements.ts`: REQ v3.5 데이터 정의
- `PROJECT_STRUCTURE.md`: 프로젝트 구조 상세 문서
- `DEVELOPMENT_GUIDE.md`: 개발자를 위한 실전 가이드
- `CHANGELOG.md`: 변경사항 기록

#### 새 컴포넌트 (components/common/)
- `TabButton.tsx`: 재사용 가능한 탭 버튼
- `FilterButton.tsx`: 카테고리 필터 버튼
- `WriteButton.tsx`: 글쓰기 버튼
- `SectionHeader.tsx`: 섹션 헤더

#### 새 섹션 컴포넌트 (components/sections/)
- `HomeSection.tsx`: 홈 미리보기 (PlayBook + PlayDay)
- `PlayBookSection.tsx`: PlayBook 탭 전체
- `PlayDaySection.tsx`: PlayDay 탭 전체
- `ACECommunitySection.tsx`: ACE 커뮤니티 탭 전체

### 🔧 Changed

#### 코드 품질 개선
- DRY 원칙 적용으로 중복 코드 대폭 감소
- 단일 책임 원칙: 각 컴포넌트가 하나의 명확한 역할
- 관심사 분리: 데이터/타입/UI 완전 분리

#### `.cursorrules` 업데이트
- 프로젝트 구조 규칙 추가
- 컴포넌트 네이밍 컨벤션 명시
- 색상 사용 규칙 추가
- REQ 구현 가이드라인 추가
- 코드 리뷰 체크리스트 추가

#### 문서화 강화
- `README.md`: 프로젝트 개요 업데이트
- 구조, 개발 가이드 분리로 가독성 향상
- 실전 예제 코드 추가

### 🎨 Design System

#### 색상 시스템 확립
```typescript
COLORS = {
  primary: '#87CEEB',      // Sky Blue
  primaryLight: '#B0E0E6',
  primaryDark: '#77BED5',
  accent: '#4A90A4',
  accentDark: '#2C5F6F',
}
```

#### 일관된 UI 패턴
- 버튼: `px-4 py-2 rounded-lg transition-colors`
- 카드: `bg-white rounded-lg border border-gray-200 p-6`
- 뱃지: `px-3 py-1 rounded-full text-sm font-medium`

### 📊 성능 개선

- 컴포넌트 분리로 자동 코드 스플리팅 최적화
- `useMemo`로 필터링 로직 최적화
- 파일 크기 제한 (< 300줄)으로 빌드 효율성 향상

### 🔐 보안 강화

- 권한 체계 명확화 (R1/R2/R3)
- 다운로드 로그 추적 시스템 (REQ0.15)
- 감사 로그 인터페이스 구현 (REQ6.5)

---

## [3.4.0] - 2024-02-08

### Added
- 게시글 작성 시 해시태그 입력 기능
- 게시글 상세 모달에 해시태그 표시
- 전체 색상 통일 (Light Sky Blue)

### Changed
- PLAYGROUND 헤더 클릭 시 홈으로 이동
- 도와줘요 ACE! 모달에 "신청 목록" 버튼 추가
- ACE 커뮤니티 제목 위치 조정

---

## [3.3.0] - 2024-02-07

### Added
- 운영자 페이지 (`/admin`)
- 도움 요청 목록 페이지 (`/help-requests`)
- 도와줘요 ACE! 답변 기능 (이메일 자동 발송 안내)

### Changed
- 상단 메뉴에서 "Home" 탭 제거
- PLAYGROUND 서브텍스트 변경: "Connect ai to your work"
- 게시글 모달 이미지 영역 배경 흰색 처리

---

## [3.2.0] - 2024-02-06

### Added
- PlayDay 회차 필터 (최신/이전 내역)
- 글쓰기 기능 (영상/사진/첨부파일 업로드)
- 첨부파일 다운로드 버튼

### Changed
- PlayDay Gallery → PlayDay
- ACE 활동공간 → ACE 커뮤니티
- PlayBook 활용사례 → 활용사례 (use case)

### Removed
- PlayDay 카테고리 필터 제거

---

## [3.1.0] - 2024-02-05

### Added
- 갤러리 모달 (스와이프 지원)
- PlayDay 및 ACE 활동공간에 카테고리 탭 추가
- 도와줘요 ACE! 플로팅 버튼 및 모달

### Changed
- 게시물 표시 형식 (siteinspire.com 스타일)
- 전체 색상 테마 Sky Blue로 통일

---

## [3.0.0] - 2024-02-04

### Added
- Notices 탭 추가
- PlayBook, PlayDay, ACE 활동공간 구조 확립
- 내부 뉴스 배너 (캐러셀)

### Changed
- 최상단 메뉴바 제거
- 랜딩 페이지 Aurora 배경 적용
- 타이핑 효과 추가

---

## [2.0.0] - 2024-02-03

### Added
- Next.js 14 App Router 기반 프로젝트 구조
- Tailwind CSS 스타일링
- 기본 페이지 구성 (Home, Awards, About)

---

## [1.0.0] - 2024-02-01

### Added
- 프로젝트 초기 설정
- Next.js + TypeScript 환경 구축
- 기본 레이아웃 컴포넌트

---

**형식**:
- `[버전]`: Semantic Versioning (MAJOR.MINOR.PATCH)
- **Added**: 새로운 기능
- **Changed**: 기존 기능 변경
- **Deprecated**: 곧 제거될 기능
- **Removed**: 제거된 기능
- **Fixed**: 버그 수정
- **Security**: 보안 관련 변경
