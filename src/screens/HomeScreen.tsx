import { View, Text, StyleSheet, ScrollView } from "react-native";

import { Card } from "../components/Card";
import { useAppContext } from "../context/AppContext";

/**
 * HomeScreen - 홈 화면
 *
 * 학습 포인트:
 * 1. View와 Text 기본 컴포넌트 사용
 * 2. StyleSheet으로 스타일 정의
 * 3. ScrollView로 스크롤 가능한 콘텐츠 구현
 * 4. Context에서 전역 상태 가져오기
 */

export function HomeScreen() {
  const { userName, progress, isDarkMode } = useAppContext();

  const containerStyle = [styles.container, isDarkMode && styles.containerDark];

  const textStyle = [styles.title, isDarkMode && styles.textDark];

  return (
    <ScrollView style={containerStyle}>
      {/* 환영 메시지 */}
      <View style={styles.header}>
        <Text style={textStyle}>안녕하세요, {userName}님! 👋</Text>
        <Text style={[styles.subtitle, isDarkMode && styles.textDark]}>
          React Native 학습을 시작해봐요
        </Text>
      </View>

      {/* 학습 진행률 */}
      <Card title="학습 진행률">
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{progress}% 완료</Text>
        </View>
      </Card>

      {/* 커리큘럼 카드들 */}
      <Card title="📱 Epic 0: 개발 환경 구축">
        <Text style={styles.cardText}>• Node.js와 Watchman 설치</Text>
        <Text style={styles.cardText}>• Xcode/Android Studio 설정</Text>
        <Text style={styles.cardText}>• Expo CLI 시작하기</Text>
      </Card>

      <Card title="🧩 Epic 1: 핵심 컴포넌트">
        <Text style={styles.cardText}>• View와 레이아웃 시스템</Text>
        <Text style={styles.cardText}>• StyleSheet 스타일링</Text>
        <Text style={styles.cardText}>• FlatList 리스트 렌더링</Text>
      </Card>

      <Card title="🚀 Epic 2: 네비게이션과 상태관리">
        <Text style={styles.cardText}>• Stack Navigation</Text>
        <Text style={styles.cardText}>• Tab Navigation</Text>
        <Text style={styles.cardText}>• Context API</Text>
      </Card>

      {/* 하단 여백 */}
      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  containerDark: {
    backgroundColor: "#000",
  },
  header: {
    padding: 20,
    paddingTop: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
  },
  textDark: {
    color: "#fff",
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 12,
    backgroundColor: "#E5E5EA",
    borderRadius: 6,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#34C759",
    borderRadius: 6,
  },
  progressText: {
    marginTop: 8,
    fontSize: 14,
    color: "#666",
    textAlign: "right",
  },
  cardText: {
    fontSize: 14,
    color: "#333",
    marginVertical: 4,
    lineHeight: 20,
  },
  bottomSpacer: {
    height: 30,
  },
});
