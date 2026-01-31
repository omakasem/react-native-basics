import { View, Text, StyleSheet, Switch, TextInput } from "react-native";

import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { useAppContext } from "../context/AppContext";

/**
 * SettingsScreen - 설정 화면
 *
 * 학습 포인트:
 * 1. Context API로 전역 상태 읽기/쓰기
 * 2. Switch 컴포넌트 사용법
 * 3. TextInput으로 사용자 입력 받기
 * 4. 커스텀 Button 컴포넌트 활용
 */

export function SettingsScreen() {
  const {
    isDarkMode,
    toggleTheme,
    userName,
    setUserName,
    progress,
    incrementProgress,
  } = useAppContext();

  const containerStyle = [styles.container, isDarkMode && styles.containerDark];

  return (
    <View style={containerStyle}>
      {/* 테마 설정 */}
      <Card title="🎨 테마 설정">
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={[styles.settingLabel, isDarkMode && styles.textDark]}>
              다크 모드
            </Text>
            <Text
              style={[
                styles.settingDescription,
                isDarkMode && styles.textMuted,
              ]}
            >
              앱 전체에 어두운 테마를 적용합니다
            </Text>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleTheme}
            trackColor={{ false: "#E5E5EA", true: "#34C759" }}
            thumbColor="#fff"
          />
        </View>
      </Card>

      {/* 사용자 설정 */}
      <Card title="👤 사용자 설정">
        <Text style={[styles.inputLabel, isDarkMode && styles.textDark]}>
          이름
        </Text>
        <TextInput
          style={[styles.textInput, isDarkMode && styles.textInputDark]}
          value={userName}
          onChangeText={setUserName}
          placeholder="이름을 입력하세요"
          placeholderTextColor={isDarkMode ? "#8E8E93" : "#999"}
        />
      </Card>

      {/* 학습 진행률 */}
      <Card title="📊 학습 진행률">
        <View style={styles.progressSection}>
          <Text style={[styles.progressValue, isDarkMode && styles.textDark]}>
            {progress}%
          </Text>
          <Text style={[styles.progressLabel, isDarkMode && styles.textMuted]}>
            완료됨
          </Text>
        </View>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="진행률 +10%"
            onPress={incrementProgress}
            disabled={progress >= 100}
          />
        </View>
      </Card>

      {/* 앱 정보 */}
      <Card title="ℹ️ 앱 정보">
        <View style={styles.infoRow}>
          <Text style={[styles.infoLabel, isDarkMode && styles.textMuted]}>
            버전
          </Text>
          <Text style={[styles.infoValue, isDarkMode && styles.textDark]}>
            1.0.0
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={[styles.infoLabel, isDarkMode && styles.textMuted]}>
            프레임워크
          </Text>
          <Text style={[styles.infoValue, isDarkMode && styles.textDark]}>
            React Native + Expo
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={[styles.infoLabel, isDarkMode && styles.textMuted]}>
            제작
          </Text>
          <Text style={[styles.infoValue, isDarkMode && styles.textDark]}>
            오마카쌤
          </Text>
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
    padding: 16,
  },
  containerDark: {
    backgroundColor: "#000",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: "#666",
  },
  textDark: {
    color: "#fff",
  },
  textMuted: {
    color: "#8E8E93",
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: "#F2F2F7",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  textInputDark: {
    backgroundColor: "#2C2C2E",
    borderColor: "#38383A",
    color: "#fff",
  },
  progressSection: {
    alignItems: "center",
    marginBottom: 16,
  },
  progressValue: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#007AFF",
  },
  progressLabel: {
    fontSize: 14,
    color: "#666",
  },
  progressBar: {
    height: 8,
    backgroundColor: "#E5E5EA",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 16,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#34C759",
    borderRadius: 4,
  },
  buttonContainer: {
    alignItems: "center",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  infoLabel: {
    fontSize: 14,
    color: "#666",
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "500",
    color: "#000",
  },
});
