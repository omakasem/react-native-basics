import { createContext, useContext, useState, ReactNode } from "react";

/**
 * AppContext - 전역 상태 관리 예제
 *
 * 학습 포인트:
 * 1. createContext로 Context 생성
 * 2. Provider 컴포넌트로 상태 제공
 * 3. useContext 훅으로 상태 사용
 */

// 1. Context 타입 정의
interface AppContextType {
  // 테마 상태
  isDarkMode: boolean;
  toggleTheme: () => void;

  // 사용자 이름
  userName: string;
  setUserName: (name: string) => void;

  // 학습 진행률
  progress: number;
  incrementProgress: () => void;
}

// 2. Context 생성 (기본값은 undefined)
const AppContext = createContext<AppContextType | undefined>(undefined);

// 3. Provider 컴포넌트
interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  // 상태 정의
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [userName, setUserName] = useState("학습자");
  const [progress, setProgress] = useState(0);

  // 액션 함수들
  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const incrementProgress = () => {
    setProgress((prev) => Math.min(prev + 10, 100));
  };

  // Context 값 객체
  const value: AppContextType = {
    isDarkMode,
    toggleTheme,
    userName,
    setUserName,
    progress,
    incrementProgress,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// 4. Custom Hook - Context 사용을 위한 편의 함수
export function useAppContext() {
  const context = useContext(AppContext);

  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }

  return context;
}
