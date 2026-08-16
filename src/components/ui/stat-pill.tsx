import { StyleSheet, Text, View } from "react-native";

import { colors } from "../../theme/colors";

export function StatPill({
  label,
  tone = "default",
}: {
  label: string;
  tone?: "default" | "accent";
}) {
  return (
    <View style={[styles.pill, tone === "accent" ? styles.accent : null]}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    backgroundColor: colors.surfaceMuted,
    borderColor: colors.border,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  accent: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accentBorder,
  },
  label: {
    color: colors.text,
    fontSize: 12,
    fontWeight: "700",
  },
});
