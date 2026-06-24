import { useTheme } from "@/hooks/use-theme";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MOOD_COLORS = {
  urgent: "#FF6B6B",
  normal: "#FFD93D",
  chill: "#6BCB77",
};

const MOCK_NOTES = [
  {
    id: "1",
    title: "Buy groceries",
    body: "Milk, eggs, bread, and some vegetables for the week",
    mood: "normal" as const,
    createdAt: "2026-06-20T10:00:00Z",
  },
  {
    id: "2",
    title: "Fix critical bug",
    body: "The auth flow is broken on iOS, users cannot log in",
    mood: "urgent" as const,
    createdAt: "2026-06-22T14:30:00Z",
  },
  {
    id: "3",
    title: "Weekend plans",
    body: "Coffee with Sarah, hiking in the morning, movie night",
    mood: "chill" as const,
    createdAt: "2026-06-19T08:15:00Z",
  },
];

function NoteCard({ title, body, mood, createdAt }) {
  const theme = useTheme();
  const moodLabel = mood.charAt(0).toUpperCase() + mood.slice(1);
  const date = new Date(createdAt).toLocaleDateString();

  return (
    <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
      <View style={styles.cardHeader}>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        <View
          style={[styles.moodBadge, { backgroundColor: MOOD_COLORS[mood] }]}
        >
          <Text style={styles.moodLabel}>{moodLabel}</Text>
        </View>
      </View>

      <Text
        style={[styles.body, { color: theme.textSecondary }]}
        numberOfLines={2}
      >
        {body}
      </Text>

      <Text style={[styles.date, { color: theme.textSecondary }]}>{date}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const theme = useTheme();
  return (
    <SafeAreaView style={[]}>
      <View>
        <Text>My notes</Text>
      </View>
      <FlatList
        data={MOCK_NOTES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NoteCard {...item} />}
        contentContainerStyle={StyleSheet.listContent}
        scrollEnabled={true}
      />
    </SafeAreaView>
  );
}
