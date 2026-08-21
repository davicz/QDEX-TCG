import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";

import { qdex, qdexFont } from "../../theme/qdex";

export function CardPlaceholder({ initials, style }: { initials: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.card, style]}>
      <Text style={styles.initials}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    backgroundColor: qdex.cardPlaceholder,
    borderRadius: 8,
    height: 60,
    justifyContent: "center",
    width: 44,
  },
  initials: { color: "rgba(216,175,82,0.45)", fontFamily: qdexFont.extraBold, fontSize: 15 },
});
