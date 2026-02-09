# 개발 가이드

## 🚀 빠른 시작

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 실행
npm start
```

## 📖 주요 작업 플로우

### 1. 새 페이지 섹션 추가

```typescript
// 1단계: 타입 정의 (types/index.ts)
export type Tab = 'home' | 'playbook' | 'playday' | 'activity' | 'newSection';

// 2단계: 섹션 컴포넌트 생성 (components/sections/NewSection.tsx)
export default function NewSection() {
  return (
    <div>
      <SectionHeader title="새 섹션" subtitle="설명" />
      {/* 내용 */}
    </div>
  );
}

// 3단계: 메인 페이지에 통합 (app/playground/page.tsx)
import NewSection from '@/components/sections/NewSection';

// 탭 메뉴에 추가
<TabButton active={activeTab === 'newSection'} onClick={() => setActiveTab('newSection')}>
  새 섹션
</TabButton>

// 컨텐츠 영역에 추가
{activeTab === 'newSection' && <NewSection />}
```

### 2. 새 공통 컴포넌트 추가

```typescript
// components/common/NewButton.tsx
interface NewButtonProps {
  onClick: () => void;
  label: string;
  variant?: 'primary' | 'secondary';
}

export default function NewButton({ onClick, label, variant = 'primary' }: NewButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg transition-colors ${
        variant === 'primary' 
          ? 'bg-[#87CEEB] text-white hover:bg-[#77BED5]'
          : 'bg-white border border-gray-300 hover:bg-gray-50'
      }`}
    >
      {label}
    </button>
  );
}
```

### 3. 데이터 추가

```typescript
// data/mockData.ts에 추가
export const newData: GalleryItem[] = [
  {
    title: '제목',
    description: '설명',
    author: '작성자',
    date: '2024-02-09',
    category: '카테고리',
    tags: ['태그1', '태그2'],
  },
];
```

### 4. 운영자 기능 추가

```typescript
// app/admin/page.tsx
// 1. 새 탭 타입 추가
type AdminTab = 'dashboard' | 'permissions' | 'newFeature';

// 2. 탭 컴포넌트 생성
function NewFeatureTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">새 기능</h2>
      {/* 기능 구현 */}
    </div>
  );
}

// 3. 탭 메뉴 및 라우팅에 추가
```

## 🎨 스타일링 가이드

### Tailwind 클래스 사용

```typescript
// ✅ 좋은 예: 일관된 색상 사용
className="bg-[#87CEEB] text-white hover:bg-[#77BED5]"

// ❌ 나쁜 예: 하드코딩된 색상
className="bg-blue-400 text-white"

// ✅ 좋은 예: 반응형 디자인
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// ✅ 좋은 예: 조건부 스타일
className={`px-4 py-2 ${active ? 'bg-[#87CEEB]' : 'bg-white'}`}
```

### 공통 스타일 패턴

```typescript
// 버튼
"px-4 py-2 rounded-lg transition-colors"

// 카드
"bg-white rounded-lg border border-gray-200 p-6"

// 입력 필드
"w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#87CEEB]"

// 뱃지
"px-3 py-1 bg-[#E8F6F8] text-[#4A90A4] rounded-full text-sm font-medium"
```

## 🔍 디버깅 팁

### 1. React DevTools 활용
```bash
# 크롬 확장 프로그램 설치
# Components 탭에서 props/state 확인
```

### 2. 콘솔 로깅
```typescript
// 개발 환경에서만 로그 출력
if (process.env.NODE_ENV === 'development') {
  console.log('Debug:', data);
}
```

### 3. 타입 에러 해결
```typescript
// 타입 명시로 에러 방지
const items: GalleryItem[] = mockData;

// 타입 가드 사용
if (typeof value === 'string') {
  // string 처리
}
```

## 🧪 테스트 가이드

### 컴포넌트 테스트 (향후)
```typescript
// __tests__/TabButton.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import TabButton from '@/components/common/TabButton';

test('클릭 시 active 상태 변경', () => {
  const handleClick = jest.fn();
  render(<TabButton active={false} onClick={handleClick}>테스트</TabButton>);
  
  const button = screen.getByText('테스트');
  fireEvent.click(button);
  
  expect(handleClick).toHaveBeenCalled();
});
```

## 📦 배포 가이드

### Vercel 배포 (권장)
```bash
# 1. Vercel CLI 설치
npm i -g vercel

# 2. 배포
vercel

# 3. 프로덕션 배포
vercel --prod
```

### 환경 변수 설정
```bash
# .env.local 생성
NEXT_PUBLIC_API_URL=https://api.example.com
```

## 🔧 트러블슈팅

### 문제: npm run dev가 실패함
```bash
# 해결: node_modules 재설치
rm -rf node_modules package-lock.json
npm install
```

### 문제: 타입 에러
```bash
# 해결: TypeScript 재시작
# VSCode: Ctrl+Shift+P > TypeScript: Restart TS Server
```

### 문제: 스타일이 적용 안 됨
```bash
# 해결: Tailwind 설정 확인
# tailwind.config.ts에서 content 경로 확인
```

## 📚 참고 자료

- [Next.js 문서](https://nextjs.org/docs)
- [React 문서](https://react.dev)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [TypeScript 문서](https://www.typescriptlang.org/docs)

## 🤝 협업 가이드

### Git 커밋 메시지
```bash
# 형식: <타입>: <제목>

feat: PlayDay 새 회차 생성 기능 추가
fix: GalleryModal 스와이프 버그 수정
refactor: TabButton 컴포넌트 분리
style: 색상 테마 일관성 개선
docs: README 업데이트
```

### 코드 리뷰 체크리스트
- [ ] 타입 정의가 명확한가?
- [ ] 컴포넌트 크기가 적절한가? (< 200줄)
- [ ] DRY 원칙을 따랐는가?
- [ ] 불필요한 코드가 없는가?
- [ ] 일관된 네이밍을 사용했는가?

## 💡 팁 & 트릭

### 1. 빠른 컴포넌트 생성
```bash
# 스니펫 활용 (VSCode)
rafce  # React Arrow Function Component Export
```

### 2. 자동 import 정리
```bash
# VSCode: Alt+Shift+O (Windows)
# 또는 저장 시 자동 정리 설정
```

### 3. Tailwind IntelliSense
```bash
# VSCode 확장 프로그램 설치
# "Tailwind CSS IntelliSense"
```

## 🎯 다음 스텝

1. **인증 시스템 구현** (REQ0.1)
   - SSO 로그인
   - 권한 기반 라우팅

2. **백엔드 API 연동**
   - REST API 또는 GraphQL
   - 데이터 fetching hooks

3. **실시간 기능**
   - WebSocket 연동
   - 알림 시스템 (REQ0.13)

4. **테스트 작성**
   - Unit tests
   - Integration tests
   - E2E tests

5. **성능 최적화**
   - Image optimization
   - Code splitting
   - Lazy loading
