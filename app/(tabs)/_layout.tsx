import { ComponentProps } from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ColorValue, StyleSheet, View } from "react-native";

import { qdex, qdexFont } from "../../src/theme/qdex";

type IconName = ComponentProps<typeof Ionicons>["name"];

function TabIcon({ name, color, focused }: { name: IconName; color: ColorValue; focused: boolean }) {
  return (
    <View style={[styles.iconPill, focused && styles.iconPillActive]}>
      <Ionicons color={color} name={name} size={21} />
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: qdex.gold,
        tabBarInactiveTintColor: qdex.muted,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabBarItem,
        tabBarLabelStyle: styles.tabBarLabel,
        sceneStyle: { backgroundColor: qdex.background },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} name="home-outline" />,
        }}
      />
      <Tabs.Screen
        name="market"
        options={{
          title: "Busca",
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} name="search-outline" />,
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: "Scan",
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} name="scan-outline" />,
        }}
      />
      <Tabs.Screen
        name="social"
        options={{
          title: "Social",
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} name="people-outline" />,
        }}
      />
      <Tabs.Screen
        name="collection"
        options={{
          title: "Carteira",
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} name="wallet-outline" />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} name="person-outline" />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: { backgroundColor: qdex.surface, borderTopColor: qdex.border, height: 90, paddingBottom: 12, paddingTop: 10 },
  tabBarItem: { minHeight: 44 },
  tabBarLabel: { fontFamily: qdexFont.semiBold, fontSize: 10.5, marginTop: 3 },
  iconPill: { alignItems: "center", borderRadius: 14, height: 28, justifyContent: "center", width: 50 },
  iconPillActive: { backgroundColor: "rgba(216,175,82,0.15)" },
});
