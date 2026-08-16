import { ScrollView, StyleSheet, Text, View } from "react-native";

import { AppScreen } from "../../src/components/ui/app-screen";
import { GlassCard } from "../../src/components/ui/glass-card";
import { SectionHeader } from "../../src/components/ui/section-header";
import { useMarketData } from "../../src/features/market/hooks/use-market-data";
import { colors } from "../../src/theme/colors";
import { formatCurrency } from "../../src/utils/format";

export default function MarketScreen() {
  const { movers, alerts } = useMarketData();

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SectionHeader
          title="Mercado"
          subtitle="Espaco para watchlists, sinais de preco e rankings ao vivo."
        />

        <View style={styles.stack}>
          {movers.map((item) => (
            <GlassCard key={item.id}>
              <View style={styles.row}>
                <View style={styles.copy}>
                  <Text style={styles.title}>{item.name}</Text>
                  <Text style={styles.meta}>{item.reason}</Text>
                </View>
                <View style={styles.priceColumn}>
                  <Text style={styles.price}>{formatCurrency(item.price)}</Text>
                  <Text style={[styles.delta, item.trend > 0 ? styles.up : styles.down]}>
                    {item.trend > 0 ? "+" : ""}
                    {item.trend.toFixed(1)}%
                  </Text>
                </View>
              </View>
            </GlassCard>
          ))}
        </View>

        <SectionHeader
          title="Alertas planejados"
          subtitle="Exemplos do que vamos ligar quando entrarem push e realtime."
        />
        <View style={styles.stack}>
          {alerts.map((item) => (
            <GlassCard key={item.id}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.meta}>{item.description}</Text>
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
  stack: {
    gap: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  copy: {
    flex: 1,
    gap: 5,
    paddingRight: 12,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  meta: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
  },
  priceColumn: {
    alignItems: "flex-end",
    gap: 4,
  },
  price: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  delta: {
    fontSize: 13,
    fontWeight: "700",
  },
  up: {
    color: colors.success,
  },
  down: {
    color: colors.danger,
  },
});
