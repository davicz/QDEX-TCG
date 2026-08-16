import { Tabs } from "expo-router";
import { Text } from "react-native";

import { colors } from "../../src/theme/colors";

function TabIcon({
  symbol,
  color,
  focused,
}: {
  symbol: string;
  color: unknown;
  focused: boolean;
}) {
  return (
    <Text style={{ color: String(color), fontSize: focused ? 18 : 16, fontWeight: "800" }}>
      {symbol}
    </Text>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 76,
          paddingTop: 10,
          paddingBottom: 12,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
        },
        sceneStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon symbol="H" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="collection"
        options={{
          title: "Colecao",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon symbol="C" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: "Scan",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon symbol="S" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="market"
        options={{
          title: "Mercado",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon symbol="M" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon symbol="P" color={color} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
