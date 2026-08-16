import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { AppScreen } from "../../src/components/ui/app-screen";
import { GlassCard } from "../../src/components/ui/glass-card";
import { SectionHeader } from "../../src/components/ui/section-header";
import { StatPill } from "../../src/components/ui/stat-pill";
import { useDashboardData } from "../../src/features/dashboard/hooks/use-dashboard-data";
import { colors } from "../../src/theme/colors";
import { formatCurrency } from "../../src/utils/format";

export default function HomeScreen() {
  const { snapshot, quickActions, highlights } = useDashboardData();

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.heroCopy}>
            <Text style={styles.eyebrow}>QDEX LIVE MARKET</Text>
            <Text style={styles.title}>Acompanhe o valor da sua colecao em tempo real.</Text>
            <Text style={styles.subtitle}>
              Base mobile pronta para scans, watchlists, alertas e monitoramento continuo de
              multiplas cartas.
            </Text>
          </View>
          <GlassCard>
            <Text style={styles.cardLabel}>Valor estimado</Text>
            <Text style={styles.cardValue}>{formatCurrency(snapshot.marketValue)}</Text>
            <View style={styles.pillRow}>
              <StatPill label={`${snapshot.pricedCards} cartas com preco`} />
              <StatPill label={`${snapshot.watchers} alertas ativos`} tone="accent" />
            </View>
          </GlassCard>
        </View>

        <SectionHeader
          title="Atalhos"
          subtitle="Fluxos principais do app desde o primeiro dia."
        />
        <View style={styles.quickGrid}>
          {quickActions.map((action) => (
            <Pressable key={action.id} style={styles.quickCard}>
              <View style={styles.quickIcon}>
                <Text style={styles.quickIconText}>{action.shortLabel}</Text>
              </View>
              <Text style={styles.quickTitle}>{action.title}</Text>
              <Text style={styles.quickText}>{action.description}</Text>
            </Pressable>
          ))}
        </View>

        <SectionHeader
          title="Agora no mercado"
          subtitle="Cartas monitoradas com sinais de movimento recente."
        />
        <View style={styles.stack}>
          {highlights.map((item) => (
            <GlassCard key={item.id}>
              <View style={styles.rowBetween}>
                <View style={styles.itemCopy}>
                  <Text style={styles.itemTitle}>{item.name}</Text>
                  <Text style={styles.itemMeta}>
                    {item.setName} · #{item.number}
                  </Text>
                </View>
                <View style={styles.itemPrice}>
                  <Text style={styles.itemPriceValue}>{formatCurrency(item.price)}</Text>
                  <Text style={[styles.delta, item.delta >= 0 ? styles.positive : styles.negative]}>
                    {item.delta >= 0 ? "+" : ""}
                    {item.delta.toFixed(1)}%
                  </Text>
                </View>
              </View>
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
    paddingBottom: 32,
  },
  hero: {
    gap: 16,
  },
  heroCopy: {
    gap: 8,
  },
  eyebrow: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: "800",
    lineHeight: 38,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  cardLabel: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "600",
  },
  cardValue: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "800",
    marginTop: 10,
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 16,
  },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  quickCard: {
    backgroundColor: colors.surfaceMuted,
    borderColor: colors.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: 10,
    minHeight: 154,
    padding: 18,
    width: "47%",
  },
  quickIcon: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 999,
    height: 42,
    justifyContent: "center",
    width: 42,
  },
  quickIconText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "800",
  },
  quickTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  quickText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  stack: {
    gap: 12,
  },
  rowBetween: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  itemCopy: {
    flex: 1,
    gap: 4,
    paddingRight: 12,
  },
  itemTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  itemMeta: {
    color: colors.muted,
    fontSize: 13,
  },
  itemPrice: {
    alignItems: "flex-end",
    gap: 4,
  },
  itemPriceValue: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "700",
  },
  delta: {
    fontSize: 13,
    fontWeight: "700",
  },
  positive: {
    color: colors.success,
  },
  negative: {
    color: colors.danger,
  },
});
