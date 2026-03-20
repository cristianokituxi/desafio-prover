import { Ionicons } from "@expo/vector-icons";
import { Tabs, usePathname, useRouter } from "expo-router";
import { Pressable } from "react-native";

export default function TabsLayout() {
  const router = useRouter();
  const pathname = usePathname();

  const currentStoreId = pathname.match(/\/stores\/([^/]+)\//)?.[1] ?? null;

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          height: 80,
        },
        headerTitleStyle: {
          fontWeight: "600",
          fontSize: 20,
        },
        headerTitleAlign: "left",
        headerLeftContainerStyle: {
          paddingLeft: 8,
        },
        headerRightContainerStyle: {
          paddingRight: 8,
        },
        tabBarActiveTintColor: "#2563eb",
        tabBarInactiveTintColor: "#64748b",
      }}
    >
      <Tabs.Screen
        name="stores/list"
        options={{
          title: "Lojas",
          tabBarLabel: "Lojas",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="storefront-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="stores/create"
        options={{
          title: "Nova Loja",
          tabBarLabel: "Cadastrar",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Conta",
          tabBarLabel: "Conta",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-circle-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="stores/[storeId]/products"
        options={{
          href: null,
          title: "",
          headerTitle: "",
          headerLeft: () => (
            <Pressable
              onPress={() => router.replace("/(tabs)/stores/list")}
              hitSlop={12}
            >
              <Ionicons name="arrow-back" size={26} color="#0f172a" />
            </Pressable>
          ),
        }}
      />
      <Tabs.Screen
        name="stores/[storeId]/products-create"
        options={{
          href: null,
          title: "",
          headerTitle: "",
          headerLeft: () => (
            <Pressable
              onPress={() => {
                if (currentStoreId) {
                  router.replace(`/(tabs)/stores/${currentStoreId}/products`);
                  return;
                }

                router.replace("/(tabs)/stores/list");
              }}
              hitSlop={12}
            >
              <Ionicons name="arrow-back" size={26} color="#0f172a" />
            </Pressable>
          ),
        }}
      />
    </Tabs>
  );
}
