import { View, Text, StyleSheet, ViewStyle } from "react-native";
import { ReactNode } from "react";

import { useAppContext } from "../context/AppContext";

/**
 * Card - 재사용 가능한 카드 컴포넌트
 *
 * 학습 포인트:
 * 1. Props 타입 정의 (TypeScript)
 * 2. children prop으로 내부 콘텐츠 받기
 * 3. 조건부 스타일 적용 (다크모드)
 * 4. StyleSheet.compose로 스타일 합성
 */

interface CardProps {
  title?: string;
  children: ReactNode;
  style?: ViewStyle;
}

export function Card({ title, children, style }: CardProps) {
  const { isDarkMode } = useAppContext();

  return (
    <View style={[styles.container, isDarkMode && styles.containerDark, style]}>
      {title && (
        <Text style={[styles.title, isDarkMode && styles.titleDark]}>
          {title}
        </Text>
      )}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    // iOS 그림자
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Android 그림자
    elevation: 3,
  },
  containerDark: {
    backgroundColor: "#1C1C1E",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 12,
  },
  titleDark: {
    color: "#fff",
  },
  content: {
    // 내부 콘텐츠 영역
  },
});
