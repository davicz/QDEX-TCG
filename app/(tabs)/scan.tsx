import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { AppScreen } from "../../src/components/ui/app-screen";
import { GlassCard } from "../../src/components/ui/glass-card";
import { SectionHeader } from "../../src/components/ui/section-header";
import { useScanData } from "../../src/features/scan/hooks/use-scan-data";
import { colors } from "../../src/theme/colors";

export default function ScanScreen() {
  const { guidance, candidate } = useScanData();

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SectionHeader
          title="QDEX Scan"
          subtitle="Tela inicial para camera, validacao de captura e reconhecimento da carta."
        />

        <View style={styles.scanStage}>
          <View style={styles.frame}>
            <View style={styles.cornerTopLeft} />
            <View style={styles.cornerTopRight} />
            <View style={styles.cornerBottomLeft} />
            <View style={styles.cornerBottomRight} />
            <Text style={styles.frameGlyph}>SCAN</Text>
          </View>
          <Text style={styles.scanTitle}>Captura orientada para carta inteira</Text>
          <Text style={styles.scanText}>
            O fluxo aqui vai evoluir para camera real, quality gate e envio da imagem para a API.
          </Text>
          <Pressable style={styles.scanButton}>
            <Text style={styles.scanButtonLabel}>Abrir camera</Text>
          </Pressable>
        </View>

        <SectionHeader title="Checklist" subtitle="Regras de captura para reduzir erro no scan." />
        <View style={styles.stack}>
          {guidance.map((item) => (
            <GlassCard key={item.title}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemText}>{item.text}</Text>
            </GlassCard>
          ))}
        </View>

        <SectionHeader
          title="Preview do resultado"
          subtitle="Modelo de retorno esperado quando o reconhecimento estiver conectado."
        />
        <GlassCard>
          <Text style={styles.itemTitle}>{candidate.name}</Text>
          <Text style={styles.itemText}>
            {candidate.setName} · #{candidate.number} · {candidate.language}
          </Text>
          <View style={styles.resultRow}>
            <Text style={styles.confidence}>Confianca {candidate.confidence}%</Text>
            <Text style={styles.status}>{candidate.status}</Text>
          </View>
        </GlassCard>
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 18,
    paddingBottom: 28,
  },
  scanStage: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 28,
    borderWidth: 1,
    padding: 22,
  },
  frame: {
    alignItems: "center",
    borderColor: colors.borderStrong,
    borderRadius: 28,
    borderWidth: 1,
    height: 320,
    justifyContent: "center",
    marginBottom: 20,
    position: "relative",
    width: "100%",
  },
  cornerTopLeft: {
    borderColor: colors.accent,
    borderLeftWidth: 3,
    borderTopWidth: 3,
    borderTopLeftRadius: 18,
    height: 40,
    left: 20,
    position: "absolute",
    top: 20,
    width: 40,
  },
  cornerTopRight: {
    borderColor: colors.accent,
    borderRightWidth: 3,
    borderTopWidth: 3,
    borderTopRightRadius: 18,
    height: 40,
    position: "absolute",
    right: 20,
    top: 20,
    width: 40,
  },
  cornerBottomLeft: {
    borderBottomLeftRadius: 18,
    borderBottomWidth: 3,
    borderColor: colors.accent,
    borderLeftWidth: 3,
    bottom: 20,
    height: 40,
    left: 20,
    position: "absolute",
    width: 40,
  },
  cornerBottomRight: {
    borderBottomRightRadius: 18,
    borderBottomWidth: 3,
    borderColor: colors.accent,
    borderRightWidth: 3,
    bottom: 20,
    height: 40,
    position: "absolute",
    right: 20,
    width: 40,
  },
  scanTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
    textAlign: "center",
  },
  scanText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    textAlign: "center",
  },
  scanButton: {
    backgroundColor: colors.accent,
    borderRadius: 18,
    marginTop: 18,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  scanButtonLabel: {
    color: colors.background,
    fontSize: 15,
    fontWeight: "800",
  },
  frameGlyph: {
    color: colors.accent,
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: 3,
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
  resultRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },
  confidence: {
    color: colors.success,
    fontSize: 13,
    fontWeight: "700",
  },
  status: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: "700",
  },
});
