import { Link, type Href } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const LABS: { number: string; title: string; icon: string; href: Href }[] = [
  { number: '01', title: 'I Am Rich', icon: '💎', href: '/lab01' },
  { number: '02', title: 'Business Card', icon: '👤', href: '/lab02' },
  { number: '03', title: 'Dice', icon: '🎲', href: '/lab03' },
  { number: '04', title: 'Ask Me Anything', icon: '🎱', href: '/lab04' },
  { number: '05', title: 'Xylophone', icon: '🎹', href: '/lab05' },
  { number: '06', title: 'Quiz', icon: '🧠', href: '/lab06' },
  { number: '07', title: 'Story', icon: '📖', href: '/lab07' },
  { number: '08', title: 'BMI Calculator', icon: '⚖️', href: '/lab08' },
  { number: '09', title: 'Weather', icon: '🌤️', href: '/lab09' },
];

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <View style={styles.intro}>
        <Text style={styles.eyebrow}>THỰC HÀNH REACT NATIVE</Text>
        <Text style={styles.heading}>Chọn một Lab</Text>
        <Text style={styles.description}>Chạm vào bài thực hành bạn muốn mở.</Text>
      </View>

      <View style={styles.grid}>
        {LABS.map((lab) => (
          <Link key={lab.number} href={lab.href} asChild>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Mở Lab ${lab.number}: ${lab.title}`}
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
              <View style={styles.cardTop}>
                <Text style={styles.icon}>{lab.icon}</Text>
                <Text style={styles.number}>LAB {lab.number}</Text>
              </View>
              <Text style={styles.title}>{lab.title}</Text>
              <Text style={styles.openLabel}>Mở bài tập  ›</Text>
            </Pressable>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F7FA',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
  },
  intro: {
    marginBottom: 22,
  },
  eyebrow: {
    color: '#D97706',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  heading: {
    color: '#202124',
    fontSize: 27,
    fontWeight: '700',
  },
  description: {
    color: '#666872',
    fontSize: 15,
    marginTop: 6,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    width: '48%',
    minHeight: 142,
    flexGrow: 1,
    flexBasis: 145,
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECECF1',
    elevation: 2,
    shadowColor: '#202124',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  cardPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  icon: {
    fontSize: 27,
  },
  number: {
    color: '#A2A3AA',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  title: {
    color: '#24252A',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 16,
  },
  openLabel: {
    color: '#D97706',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
  },
});
