import { ScrollView, StyleSheet, Text, View } from "react-native";

import { AppScreen } from "../../src/components/ui/app-screen";
import { GlassCard } from "../../src/components/ui/glass-card";
import { SectionHeader } from "../../src/components/ui/section-header";
import { useProfileSummary } from "../../src/store/app-store";
import { colors } from "../../src/theme/colors";

export default function ProfileScreen() {
  const profile = useProfileSummary();

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SectionHeader
          title="Perfil"
          subtitle="Tela provisoria para preferencias, integracoes e conta do usuario."
        />

        <GlassCard>
          <Text style={styles.name}>{profile.displayName}</Text>
          <Text style={styles.email}>{profile.email}</Text>
          <View style={styles.badges}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{profile.plan}</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{profile.region}</Text>
            </View>
          </View>
        </GlassCard>

        <View style={styles.stack}>
          {profile.items.map((item) => (
            <GlassCard key={item.title}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemText}>{item.description}</Text>
            </GlassCard>
          ))}
        </View>
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 18,
    paddingBottom: 28,
  },
  name: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "800",
  },
  email: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 6,
  },
  badges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 18,
  },
  badge: {
    backgroundColor: colors.surfaceMuted,
    borderColor: colors.border,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  badgeText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: "700",
  },
  stack: {
    gap: 12,
  },
  itemTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  itemText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },
});
