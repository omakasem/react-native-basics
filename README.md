# React Native Basics - 오마카쌤 커리큘럼

React Native와 Expo를 활용한 모바일 앱 개발 기초를 학습하는 예제 프로젝트입니다.

## 📚 커리큘럼 개요

### Epic 0: 개발 환경 구축

- Node.js와 Watchman 설치
- Xcode 설정 (iOS 개발용)
- Android Studio 설정 (Android 개발용)
- Expo CLI 설치 및 프로젝트 생성

### Epic 1: 핵심 컴포넌트

- View와 레이아웃 시스템 (Flexbox)
- StyleSheet을 활용한 스타일링
- FlatList를 이용한 리스트 렌더링
- 재사용 가능한 컴포넌트 설계

### Epic 2: 네비게이션과 상태관리

- Stack Navigation (화면 전환)
- Tab Navigation (탭 기반 네비게이션)
- Context API를 활용한 전역 상태관리

---

## 🚀 시작하기

### 1. 필수 요구사항

```bash
# Node.js 18 이상 설치 확인
node --version

# npm 또는 bun 설치 확인
npm --version  # 또는
bun --version
```

### 2. 프로젝트 클론 및 의존성 설치

```bash
# 저장소 클론
git clone https://github.com/omakasem/react-native-basics.git
cd react-native-basics

# 의존성 설치 (npm 사용시)
npm install

# 또는 bun 사용시
bun install
```

### 3. 앱 실행하기

```bash
# 개발 서버 시작
npm start
# 또는
bun start
```

실행 후:

- **iOS 시뮬레이터**: `i` 키 입력
- **Android 에뮬레이터**: `a` 키 입력
- **웹 브라우저**: `w` 키 입력
- **Expo Go 앱**: QR 코드 스캔 (실제 기기에서 테스트)

---

## 📁 프로젝트 구조

```
react-native-basics/
├── App.tsx                    # 앱 진입점 (Navigation 설정)
├── src/
│   ├── components/            # 재사용 컴포넌트
│   │   ├── Card.tsx          # 카드 컴포넌트 예제
│   │   └── Button.tsx        # 버튼 컴포넌트 예제
│   ├── screens/               # 화면 컴포넌트
│   │   ├── HomeScreen.tsx    # 홈 화면
│   │   ├── ListScreen.tsx    # FlatList 예제 화면
│   │   └── SettingsScreen.tsx # 설정 화면
│   ├── context/               # Context API
│   │   └── AppContext.tsx    # 전역 상태 관리
│   └── navigation/            # 네비게이션 설정
│       └── TabNavigator.tsx  # 탭 네비게이터
├── package.json
└── tsconfig.json
```

---

## 🎯 학습 포인트

### 컴포넌트 스타일링

```tsx
// StyleSheet 사용 예제
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
});
```

### FlatList 사용법

```tsx
// 효율적인 리스트 렌더링
<FlatList
  data={items}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <ItemCard item={item} />}
/>
```

### Context API 패턴

```tsx
// 전역 상태 사용
const { theme, toggleTheme } = useAppContext();
```

---

## 📱 실행 화면 미리보기

| 홈 화면        | 리스트 화면   | 설정 화면 |
| -------------- | ------------- | --------- |
| 핵심 개념 소개 | FlatList 예제 | 테마 설정 |

---

## 🔗 참고 자료

- [Expo 공식 문서](https://docs.expo.dev/)
- [React Native 공식 문서](https://reactnative.dev/)
- [React Navigation 문서](https://reactnavigation.org/)

---

## 📝 라이센스

MIT License - 교육 목적으로 자유롭게 사용하세요.

---

**오마카쌤** - AI 기반 맞춤형 개발자 교육 플랫폼
