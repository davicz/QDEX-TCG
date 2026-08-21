import { ScrollView, StyleSheet, Text, View } from "react-native";

import { CardPlaceholder } from "../../src/components/qdex/card-placeholder";
import { QdexScreen } from "../../src/components/qdex/qdex-screen";
import { cards } from "../../src/features/qdex/mock";
import { qdex, qdexFont } from "../../src/theme/qdex";
import { formatCurrency } from "../../src/utils/format";

const movers = [...cards].filter((card) => card.change !== undefined).sort((a, b) => Math.abs(b.change ?? 0) - Math.abs(a.change ?? 0)).slice(0, 4);
const totalValue = cards.reduce((total, card) => total + (card.price ?? 0) * card.quantity, 0);
const pricedCards = cards.reduce((total, card) => total + card.quantity, 0);

export default function HomeScreen() {
  return (
    <QdexScreen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <Text style={styles.kicker}>QDEX COLLECTION</Text>
          <View style={styles.live}><View style={styles.liveDot} /><Text style={styles.liveText}>Ao vivo</Text></View>
        </View>
        <Text style={styles.title}>Sua coleção, em perspectiva.</Text>
        <View style={styles.valueCard}>
          <Text style={styles.valueLabel}>Valor acompanhado</Text>
          <Text style={styles.value}>{formatCurrency(totalValue)}</Text>
          <View style={styles.valueFooter}>
            <Text style={styles.valueMeta}>{pricedCards} cartas precificadas</Text>
            <Text style={styles.positivePill}>▲ 2,3%</Text>
          </View>
        </View>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Em movimento</Text>
          <Text style={styles.sectionSubtitle}>Maiores variações do catálogo</Text>
        </View>
        <View>
          {movers.map((card) => {
            const positive = (card.change ?? 0) >= 0;
            return (
              <View key={card.id} style={styles.cardRow}>
                <CardPlaceholder initials={card.name.slice(0, 2).toUpperCase()} />
                <View style={styles.cardCopy}>
                  <Text numberOfLines={1} style={styles.cardName}>{card.name}</Text>
                  <Text numberOfLines={1} style={styles.cardMeta}>{card.set}{card.number ? ` · ${card.number}` : ""}</Text>
                </View>
                <View style={styles.priceColumn}>
                  <Text style={styles.price}>{formatCurrency(card.price ?? 0)}</Text>
                  <Text style={[styles.change, { color: positive ? qdex.green : qdex.red }]}>{positive ? "▲" : "▼"} {Math.abs(card.change ?? 0).toFixed(1).replace(".", ",")}%</Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </QdexScreen>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 24 }, topRow: { alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  kicker: { color: qdex.muted, fontFamily: qdexFont.bold, fontSize: 11, letterSpacing: 1, textTransform: "uppercase" },
  live: { alignItems: "center", flexDirection: "row", gap: 6 }, liveDot: { backgroundColor: qdex.green, borderRadius: 999, height: 6, width: 6 }, liveText: { color: qdex.muted, fontFamily: qdexFont.regular, fontSize: 12 },
  title: { color: qdex.text, fontFamily: qdexFont.extraBold, fontSize: 32, lineHeight: 36.8, marginTop: 14, maxWidth: 270 },
  valueCard: { backgroundColor: qdex.surface, borderColor: qdex.border, borderRadius: 18, borderWidth: 1, marginTop: 22, padding: 20 },
  valueLabel: { color: qdex.muted, fontFamily: qdexFont.semiBold, fontSize: 13, letterSpacing: 0.3 }, value: { color: qdex.text, fontFamily: qdexFont.extraBold, fontSize: 34, marginTop: 8 },
  valueFooter: { alignItems: "center", flexDirection: "row", justifyContent: "space-between", marginTop: 12 }, valueMeta: { color: qdex.muted, fontFamily: qdexFont.regular, fontSize: 13 },
  positivePill: { backgroundColor: "rgba(99,199,157,0.15)", borderRadius: 999, color: qdex.green, fontFamily: qdexFont.bold, fontSize: 12, paddingHorizontal: 10, paddingVertical: 4 },
  sectionHeader: { marginTop: 28 }, sectionTitle: { color: qdex.text, fontFamily: qdexFont.extraBold, fontSize: 20 }, sectionSubtitle: { color: qdex.muted, fontFamily: qdexFont.regular, fontSize: 13, marginTop: 2 },
  cardRow: { alignItems: "center", borderBottomColor: qdex.border, borderBottomWidth: 1, flexDirection: "row", gap: 12, paddingVertical: 12 }, cardCopy: { flex: 1, minWidth: 0 },
  cardName: { color: qdex.text, fontFamily: qdexFont.bold, fontSize: 14 }, cardMeta: { color: qdex.muted, fontFamily: qdexFont.regular, fontSize: 12, marginTop: 2 },
  priceColumn: { alignItems: "flex-end" }, price: { color: qdex.text, fontFamily: qdexFont.bold, fontSize: 14 }, change: { fontFamily: qdexFont.bold, fontSize: 12, marginTop: 2 },
});
