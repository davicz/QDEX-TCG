import { ScrollView, StyleSheet, Text, View } from "react-native";

import { AppScreen } from "../../src/components/ui/app-screen";
import { GlassCard } from "../../src/components/ui/glass-card";
import { SectionHeader } from "../../src/components/ui/section-header";
import { useCollectionData } from "../../src/features/collection/hooks/use-collection-data";
import { colors } from "../../src/theme/colors";
import { formatCurrency } from "../../src/utils/format";

export default function CollectionScreen() {
  const { summary, items } = useCollectionData();

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SectionHeader
          title="Minha colecao"
          subtitle="Base pronta para listar inventario, quantidade, custo e valor atual."
        />

        <GlassCard>
          <View style={styles.summaryGrid}>
            <View>
              <Text style={styles.summaryLabel}>Posicoes</Text>
              <Text style={styles.summaryValue}>{summary.positions}</Text>
            </View>
            <View>
              <Text style={styles.summaryLabel}>Cartas</Text>
              <Text style={styles.summaryValue}>{summary.cards}</Text>
            </View>
            <View>
              <Text style={styles.summaryLabel}>Valor</Text>
              <Text style={styles.summaryValue}>{formatCurrency(summary.marketValue)}</Text>
            </View>
          </View>
        </GlassCard>

        <View style={styles.stack}>
          {items.map((item) => (
            <GlassCard key={item.id}>
              <View style={styles.itemTop}>
                <View style={styles.itemCopy}>
                  <Text style={styles.itemTitle}>{item.name}</Text>
                  <Text style={styles.itemMeta}>
                    {item.setName} · #{item.number} · {item.condition}
                  </Text>
                </View>
                <Text style={styles.itemQty}>{item.quantity}x</Text>
              </View>

              <View style={styles.itemBottom}>
                <View>
                  <Text style={styles.bottomLabel}>Preco medio</Text>
                  <Text style={styles.bottomValue}>{formatCurrency(item.marketPrice)}</Text>
                </View>
                <View>
                  <Text style={styles.bottomLabel}>Total</Text>
                  <Text style={styles.bottomValue}>{formatCurrency(item.totalValue)}</Text>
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
    paddingBottom: 28,
  },
  summaryGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 14,
  },
  summaryLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "600",
  },
  summaryValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "800",
    marginTop: 8,
  },
  stack: {
    gap: 12,
  },
  itemTop: {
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
  itemQty: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: "800",
  },
  itemBottom: {
    flexDirection: "row",
    gap: 20,
    justifyContent: "space-between",
    marginTop: 18,
  },
  bottomLabel: {
    color: colors.muted,
    fontSize: 12,
  },
  bottomValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 6,
  },
});
