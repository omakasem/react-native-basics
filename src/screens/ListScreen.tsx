import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";

import { useAppContext } from "../context/AppContext";

/**
 * ListScreen - FlatList 예제 화면
 *
 * 학습 포인트:
 * 1. FlatList 컴포넌트로 효율적인 리스트 렌더링
 * 2. keyExtractor로 고유 키 지정
 * 3. renderItem으로 각 아이템 렌더링
 * 4. useState로 로컬 상태 관리
 * 5. TouchableOpacity로 터치 이벤트 처리
 */

// 학습 항목 타입 정의
interface LearningItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  emoji: string;
}

// 초기 학습 항목 데이터
const initialItems: LearningItem[] = [
  {
    id: "1",
    title: "View 컴포넌트",
    description: "레이아웃의 기본 빌딩 블록",
    completed: false,
    emoji: "📦",
  },
  {
    id: "2",
    title: "Text 컴포넌트",
    description: "텍스트 표시를 위한 컴포넌트",
    completed: false,
    emoji: "📝",
  },
  {
    id: "3",
    title: "StyleSheet",
    description: "스타일을 효율적으로 관리",
    completed: false,
    emoji: "🎨",
  },
  {
    id: "4",
    title: "Flexbox",
    description: "유연한 레이아웃 시스템",
    completed: false,
    emoji: "📐",
  },
  {
    id: "5",
    title: "FlatList",
    description: "효율적인 리스트 렌더링",
    completed: false,
    emoji: "📋",
  },
  {
    id: "6",
    title: "TouchableOpacity",
    description: "터치 이벤트 처리",
    completed: false,
    emoji: "👆",
  },
  {
    id: "7",
    title: "useState",
    description: "컴포넌트 로컬 상태 관리",
    completed: false,
    emoji: "🔄",
  },
  {
    id: "8",
    title: "useContext",
    description: "전역 상태 접근하기",
    completed: false,
    emoji: "🌐",
  },
];

export function ListScreen() {
  const { isDarkMode, incrementProgress } = useAppContext();
  const [items, setItems] = useState<LearningItem[]>(initialItems);
  const [searchText, setSearchText] = useState("");

  // 아이템 완료 토글
  const toggleItem = (id: string) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id) {
          // 완료되지 않은 항목을 완료로 변경할 때 진행률 증가
          if (!item.completed) {
            incrementProgress();
          }
          return { ...item, completed: !item.completed };
        }
        return item;
      }),
    );
  };

  // 검색 필터링
  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchText.toLowerCase()) ||
      item.description.toLowerCase().includes(searchText.toLowerCase()),
  );

  // 완료된 항목 수
  const completedCount = items.filter((item) => item.completed).length;

  // 개별 아이템 렌더링 함수
  const renderItem = ({ item }: { item: LearningItem }) => (
    <TouchableOpacity
      style={[
        styles.itemContainer,
        item.completed && styles.itemCompleted,
        isDarkMode && styles.itemDark,
      ]}
      onPress={() => toggleItem(item.id)}
      activeOpacity={0.7}
    >
      <Text style={styles.itemEmoji}>{item.emoji}</Text>
      <View style={styles.itemContent}>
        <Text
          style={[
            styles.itemTitle,
            item.completed && styles.itemTitleCompleted,
            isDarkMode && styles.textDark,
          ]}
        >
          {item.title}
        </Text>
        <Text
          style={[styles.itemDescription, isDarkMode && styles.textMutedDark]}
        >
          {item.description}
        </Text>
      </View>
      <Text style={styles.checkmark}>{item.completed ? "✅" : "⬜"}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, isDarkMode && styles.containerDark]}>
      {/* 검색 입력 */}
      <View style={styles.searchContainer}>
        <TextInput
          style={[styles.searchInput, isDarkMode && styles.searchInputDark]}
          placeholder="학습 항목 검색..."
          placeholderTextColor={isDarkMode ? "#8E8E93" : "#999"}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* 진행 상태 */}
      <View style={styles.statusContainer}>
        <Text style={[styles.statusText, isDarkMode && styles.textDark]}>
          완료: {completedCount} / {items.length}
        </Text>
      </View>

      {/* FlatList - 핵심 컴포넌트 */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        // 빈 목록 표시
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>검색 결과가 없습니다 🔍</Text>
          </View>
        }
        // 리스트 헤더
        ListHeaderComponent={
          <Text style={[styles.listHeader, isDarkMode && styles.textMutedDark]}>
            항목을 탭하여 완료 표시하세요
          </Text>
        }
      />
    </View>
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
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  searchInput: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  searchInputDark: {
    backgroundColor: "#1C1C1E",
    borderColor: "#38383A",
    color: "#fff",
  },
  statusContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  statusText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  listHeader: {
    fontSize: 13,
    color: "#8E8E93",
    marginBottom: 12,
    textAlign: "center",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemDark: {
    backgroundColor: "#1C1C1E",
  },
  itemCompleted: {
    opacity: 0.7,
  },
  itemEmoji: {
    fontSize: 28,
    marginRight: 12,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    marginBottom: 4,
  },
  itemTitleCompleted: {
    textDecorationLine: "line-through",
    color: "#8E8E93",
  },
  itemDescription: {
    fontSize: 13,
    color: "#666",
  },
  textDark: {
    color: "#fff",
  },
  textMutedDark: {
    color: "#8E8E93",
  },
  checkmark: {
    fontSize: 24,
    marginLeft: 8,
  },
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#8E8E93",
  },
});
