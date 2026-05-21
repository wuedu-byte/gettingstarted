export interface LearningCard {
  id: string;
  title: string;
  category: string;
  icon: string;
  summary: string;
  description: string;
  analogy: string;
  educationalTips: string;
  difficulty: '초급' | '중급';
}

export interface RoadmapStep {
  id: number;
  title: string;
  badge: string;
  description: string;
  command?: string;
  code?: string;
  filename?: string;
  explanation: string;
}

export interface ChecklistItem {
  id: string;
  category: string;
  title: string;
  description: string;
}

export const learningCards: LearningCard[] = [
  {
    id: 'web-app',
    title: '웹 앱 (Web App) 이란?',
    category: '기초 웹 기술',
    icon: 'web',
    summary: '웹 브라우저를 통해 실행되는 동적인 소프트웨어 애플리케이션입니다.',
    description: '과거의 웹사이트가 단순히 글과 사진을 보여주는 "종이 신문"이었다면, 현대의 웹 앱은 사용자의 입력에 따라 화면이 바뀌고 데이터를 처리하는 "상호작용 프로그램"입니다. 예: Gmail, YouTube, Google 문서 등.',
    analogy: '🏫 **교실 비유**: 단순히 공지사항이 적혀있는 "교실 게시판"은 전통적인 웹사이트이고, 학생들이 직접 성적을 입력하고 피드백을 받는 "디지털 학급 일지 시스템"은 웹 앱입니다.',
    educationalTips: '💡 **교육 활용**: 학교 현장에서 활용하는 스마트 단말기(크롬북, 태블릿)의 교수학습용 도구들은 대부분 웹 앱 형태입니다. 브라우저만 있으면 별도 설치 없이 실행할 수 있어 교육 격차 해소에 아주 좋습니다.',
    difficulty: '초급'
  },
  {
    id: 'react',
    title: 'React - 컴포넌트 중심 개발',
    category: '프론트엔드 프레임워크',
    icon: 'react',
    summary: '사용자 인터페이스(UI)를 독립된 조각(컴포넌트)으로 쪼개서 조립하는 라이브러리입니다.',
    description: 'React를 사용하면 복잡한 화면을 재사용 가능한 "컴포넌트" 단위로 나누어 개발할 수 있습니다. 버튼 하나, 헤더 영역 하나를 만들어 두고 필요할 때 레고 블록처럼 가져다 씁니다. 상태(State)와 데이터(Props)를 통해 화면을 자동으로 갱신해 줍니다.',
    analogy: '📋 **교실 비유**: "수업 활동지 양식(템플릿)"은 컴포넌트입니다. 활동지 틀은 하나만 만들어 두고(컴포넌트), 각 학생들의 이름과 점수(Props)만 바꿔서 프린트하여 나누어 주는 방식과 같습니다.',
    educationalTips: '💡 **교육 활용**: 성적 조회 화면, 학생 명부, 퀴즈 출제기 등을 만들 때 각각의 카드 UI나 입력 폼을 컴포넌트로 만들면, 다른 학급용 앱을 만들 때도 그대로 재사용할 수 있습니다.',
    difficulty: '초급'
  },
  {
    id: 'typescript',
    title: 'TypeScript - 안전 장치 추가하기',
    category: '프로그래밍 언어',
    icon: 'ts',
    summary: 'JavaScript에 "타입(Type)"을 지정하여 코드의 오류를 개발 단계에서 바로잡아주는 언어입니다.',
    description: 'JavaScript는 유연하지만 "이름 입력 칸에 숫자가 들어가는" 실수를 실행 전까지 알려주지 않습니다. TypeScript는 변수에 정확한 데이터 타입(문자열, 숫자 등)을 지정하게 하여, 코드를 적는 도중에 에러를 빨간 줄로 알려주는 든든한 조력자입니다.',
    analogy: '🔒 **교실 비유**: 학생들이 수행평가 제출 시 무조건 "이름, 학번, 제출일자" 형식을 채우도록 규정해 놓은 "체크리스트 양식"과 같습니다. 빈칸으로 내거나 엉뚱한 내용을 적으면 제출 전에 미리 걸러내는 안전망입니다.',
    educationalTips: '💡 **교육 활용**: 학생들의 성적이나 출결 상태 데이터를 다룰 때 숫자가 와야 할 자리에 엉뚱한 텍스트가 들어가 시스템이 멈추는 불상사를 예방합니다. 특히 데이터 다루기가 낯선 교사 개발자에게 최고의 안전장치가 됩니다.',
    difficulty: '중급'
  },
  {
    id: 'github',
    title: 'GitHub - 버전 관리와 클라우드 저장소',
    category: '협업 및 버전 관리',
    icon: 'git',
    summary: '코드의 변경 이력을 관리(Git)하고, 이를 인터넷 공간에 백업 및 공유(GitHub)하는 플랫폼입니다.',
    description: '작업 중인 코드를 컴퓨터에만 두면 잃어버릴 위험이 있고 버전 관리도 힘듭니다. GitHub을 사용하면 코드의 역사(커밋)를 모두 보존할 수 있고, 전 세계 누구나 접속할 수 있는 나만의 포트폴리오 저장소(Repository)가 됩니다.',
    analogy: '📚 **교실 비유**: 매주 작성하는 "학급 일지 파일"을 복사해서 "학급일지_최종.docx", "학급일지_진짜최종.docx"로 만드는 대신, 하나의 일지에 날짜별 작성 이력이 자동으로 기록되고 누구나 와서 읽을 수 있는 "클라우드 공유 문서"와 같습니다.',
    educationalTips: '💡 **교육 활용**: 동료 교사들과 공동 수업안이나 학교 웹사이트를 협업해서 만들 때, 코드가 꼬이지 않고 서로의 변경 사항을 병합할 수 있는 필수 협업 인프라입니다.',
    difficulty: '초급'
  },
  {
    id: 'vercel',
    title: 'Vercel - 3초 만에 웹사이트 배포하기',
    category: '배포 및 호스팅',
    icon: 'vercel',
    summary: '나의 코드 저장소를 실제 전 세계 사용자가 접속 가능한 URL로 변환해 주는 클라우드 서비스입니다.',
    description: '내 컴퓨터에서만 돌아가던 개발 서버(`localhost`)는 남들이 들어올 수 없습니다. Vercel은 GitHub 저장소를 연결해 두면, 코드가 변경(Push)될 때마다 자동으로 최신 코드를 다운받아 빌드하고, 실제 접속 가능한 인터넷 주소(예: `myapp.vercel.app`)를 즉시 만들어 줍니다.',
    analogy: '📢 **교실 비유**: 컴퓨터 바탕화면에 숨겨두었던 "가정통신문 파일"을 학교 홈페이지의 "공개 게시판"에 업로드하여 학부모와 학생들이 링크 하나로 언제든 볼 수 있게 공유하는 것과 같습니다.',
    educationalTips: '💡 **교육 활용**: 학생들이 학급 퀴즈 앱이나 교육용 게임에 각자 스마트폰으로 즉시 접속해 참여하게 하려면 Vercel 배포가 필수입니다. 무료 플랜으로도 평생 웹 앱을 배포하고 운영할 수 있습니다.',
    difficulty: '초급'
  }
];

export const roadmapSteps: RoadmapStep[] = [
  {
    id: 1,
    title: '개발 환경 준비 & Vite 앱 시작하기',
    badge: '1단계: 생성',
    description: 'Node.js 설치 후 터미널에서 초고속 빌드 도구인 Vite를 이용해 React + TypeScript 앱의 뼈대를 만듭니다.',
    command: 'npx create-vite@latest gettingstarted --template react-ts\ncd gettingstarted\nnpm install',
    code: `// package.json의 주요 설정
{
  "name": "gettingstarted",
  "dependencies": {
    "react": "^19.2.6",
    "react-dom": "^19.2.6"
  },
  "devDependencies": {
    "typescript": "~6.0.2",
    "vite": "^8.0.12"
  }
}`,
    filename: 'package.json',
    explanation: 'Vite는 기존의 무거운 CRA(Create React App) 도구 대비 10배 이상 빠르고 가볍게 React와 TypeScript 프로젝트를 실행할 수 있게 인프라를 조성해 줍니다.'
  },
  {
    id: 2,
    title: '나만의 React 컴포넌트 설계 및 코드 수정',
    badge: '2단계: 코딩',
    description: 'Vite가 제공하는 빠른 핫 리로딩(HMR)을 체감하며, `src/App.tsx`를 고쳐 나만의 교육용 웹 앱 화면을 만듭니다.',
    code: `import { useState } from 'react';

function AttendanceApp() {
  const [presentCount, setPresentCount] = useState(0);

  return (
    <div className="classroom-card">
      <h2>🏫 오늘의 출석 현황</h2>
      <p>등교한 학생 수: <strong>{presentCount}</strong>명</p>
      <button onClick={() => setPresentCount(presentCount + 1)}>
        ➕ 학생 등교 등록
      </button>
    </div>
  );
}`,
    filename: 'src/App.tsx',
    explanation: '`useState` 훅을 사용해 동적인 화면 데이터를 관리합니다. 학생 등교 등록 버튼을 누르면 상태가 변화하며 UI가 깜빡임 없이 즉각 새로고침됩니다.'
  },
  {
    id: 3,
    title: '로컬에서 확인 및 프로덕션 빌드',
    badge: '3단계: 테스트',
    description: '로컬 개발 서버를 켜서 모바일과 PC 크기로 레이아웃을 확인하고, 실 배포를 위한 고도로 최적화된 HTML/JS/CSS 결과물로 변환합니다.',
    command: 'npm run dev\n# 로컬 테스트가 끝나면 아래 명령어로 빌드 테스트\nnpm run build',
    explanation: '`npm run dev`는 `http://localhost:5173` 주소로 교사의 컴퓨터에서 바로 확인할 수 있는 가상 서버를 띄워 줍니다. `npm run build`는 코드를 극도로 압축하고 최적화하여 Vercel 같은 클라우드 컴퓨터가 가볍게 돌릴 수 있는 정적 파일 세트(`dist/` 폴더)를 완성합니다.'
  },
  {
    id: 4,
    title: 'Git 로컬 저장소 생성 및 코드 커밋(기록)',
    badge: '4단계: 저장',
    description: '코드를 변경할 때마다 "스냅샷"을 찍듯이 로컬 Git 저장소에 작업 내역을 박제하고 이름을 붙여줍니다.',
    command: 'git init\ngit add .\ngit commit -m "feat: 교육 대학원 학습 웹 앱 개발 완료"',
    explanation: '`git init`은 이 프로젝트 폴더를 Git이 감시하는 공간으로 지정합니다. `git commit`을 통해 타임머신의 세이브포인트를 만들 듯이 언제든 돌아갈 수 있는 버전을 기록해 둡니다.'
  },
  {
    id: 5,
    title: 'GitHub 원격 저장소에 Push(업로드)',
    badge: '5단계: 업로드',
    description: '내 컴퓨터에 기록된 Git 커밋 역사를 클라우드 저장소인 GitHub으로 쏘아 올려 동료들과 공유하고 안전하게 백업합니다.',
    command: 'git remote add origin https://github.com/사용자이름/gettingstarted.git\ngit branch -M main\ngit push -u origin main',
    explanation: '`git push`를 통해 마침내 로컬 컴퓨터의 코드가 인터넷 클라우드 세계(GitHub)로 업로드됩니다. 이 주소만 있으면 다른 팀원들과 함께 프로젝트를 키워나갈 수 있습니다.'
  },
  {
    id: 6,
    title: 'Vercel에 연동하여 평생 무료 자동 배포',
    badge: '6단계: 배포',
    description: 'Vercel 웹사이트에 가입하고 클릭 몇 번으로 GitHub 저장소를 연동하면, 앞으로는 `git push`만 해도 자동으로 10초 만에 배포가 갱신됩니다.',
    explanation: 'GitHub에 코드가 올라갈 때마다 Vercel은 "어! 코드가 새로 들어왔네?" 하고 스스로 감지하여 빌드 스크립트를 수행하고, 전 세계 누구나 들어올 수 있는 주소(`https://project-name.vercel.app`)를 할당해 줍니다. 이를 지속적 배포(CI/CD)라고 부릅니다.'
  }
];

export const checklistItems: ChecklistItem[] = [
  {
    id: 'ch-env',
    category: '1. 준비 및 기본 환경 설정',
    title: 'Node.js 설치 및 버전을 터미널에서 확인했다.',
    description: '`node -v` 명령어를 쳐서 버전 숫자가 출력되는지 확인해 보세요.'
  },
  {
    id: 'ch-vite',
    category: '1. 준비 및 기본 환경 설정',
    title: 'Vite로 React + TypeScript 프로젝트 구조를 이해했다.',
    description: '`package.json`, `src/App.tsx`, `index.html`이 각각 어떤 역할을 하는지 훑어봅니다.'
  },
  {
    id: 'ch-devserver',
    category: '2. 로컬 개발 및 UI 커스텀',
    title: '`npm run dev` 명령어로 로컬 개발 서버를 켜고 접속해 보았다.',
    description: '브라우저 주소창에 `http://localhost:5173`을 입력하여 첫 기본 템플릿이 잘 뜨는지 확인합니다.'
  },
  {
    id: 'ch-component',
    category: '2. 로컬 개발 및 UI 커스텀',
    title: 'React 컴포넌트(`App.tsx`)의 코드를 직접 수정해 보았다.',
    description: '글자를 바꾸고 저장했을 때 브라우저가 새로고침 없이 즉각 바뀌는(HMR) 신기함을 경험해 봅니다.'
  },
  {
    id: 'ch-build',
    category: '2. 로컬 개발 및 UI 커스텀',
    title: '`npm run build`를 실행하여 컴파일 오류 없이 `dist/` 폴더를 생성했다.',
    description: '오류 메시지 없이 터미널에 빌드 리포트가 뜨고, `dist/index.html` 등이 생겼는지 체크합니다.'
  },
  {
    id: 'ch-git-init',
    category: '3. 버전 관리 (Git/GitHub)',
    title: '`git init`과 `git commit`으로 로컬 저장소에 첫 버전을 저장했다.',
    description: '`git status`와 `git log` 명령어를 쳐서 나의 커밋 메시지가 찍히는지 확인해 봅니다.'
  },
  {
    id: 'ch-github-push',
    category: '3. 버전 관리 (Git/GitHub)',
    title: 'GitHub에 새로운 Repository를 만들어 내 코드를 `git push` 했다.',
    description: '나의 GitHub 웹 페이지에 코드가 알맞게 올라갔고 다른 컴퓨터에서도 볼 수 있는지 점검합니다.'
  },
  {
    id: 'ch-vercel',
    category: '4. 클라우드 배포',
    title: 'Vercel에 가입하고 나의 GitHub 저장소를 성공적으로 연결했다.',
    description: 'Vercel Dashboard에서 "Add New -> Project"를 눌러 해당 저장소를 찾습니다.'
  },
  {
    id: 'ch-live',
    category: '4. 클라우드 배포',
    title: '실제 모바일/데스크톱에서 다 접속할 수 있는 퍼블릭 URL을 확인했다.',
    description: 'Vercel이 발급해 준 주소(예: `gettingstarted-xyz.vercel.app`)를 내 스마트폰으로 접속해 봅니다.'
  }
];
