import { ScrollView } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { Box, Button, ButtonText, HStack, Text, VStack } from "@gluestack-ui/themed";
import { router } from "expo-router";

import { useAuthStore } from "@/src/state/useAuthStore";
import { useInventoryStore } from "@/src/state/useInventoryStore";

export default function ProfilePage() {
  const userName = useAuthStore((state) => state.userName);
  const logout = useAuthStore((state) => state.logout);
  const stores = useInventoryStore((state) => state.stores);

  const totalProducts = stores.reduce((accumulator, store) => {
    return accumulator + store.productCount;
  }, 0);

  const handleLogout = () => {
    logout();
    router.replace("/(auth)/login");
  };

  return (
    <Box flex={1} bg="$coolGray50">
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
        <VStack space="md">
          <Box borderBottomWidth={1} borderColor="$coolGray200" pb="$4">
            <HStack alignItems="center" justifyContent="center">
              <Ionicons name="person-circle-outline" size={56} color="#2563eb" />
            </HStack>
          </Box>

          <Box borderBottomWidth={1} borderColor="$coolGray200" pb="$4">
            <HStack justifyContent="space-between" alignItems="center">
              <Text size="sm" color="$coolGray600">
                Usuario
              </Text>
              <Text size="sm" bold color="$coolGray900">
                {userName || "-"}
              </Text>
            </HStack>
          </Box>

          <Box borderBottomWidth={1} borderColor="$coolGray200" pb="$4">
            <HStack justifyContent="space-between" alignItems="center">
              <Text size="sm" color="$coolGray600">
                Status da sessao
              </Text>
              <HStack alignItems="center" space="xs">
                <Ionicons name="ellipse" size={10} color="#16a34a" />
                <Text size="sm" bold color="$coolGray900">
                  Online
                </Text>
              </HStack>
            </HStack>
          </Box>

          <Box borderBottomWidth={1} borderColor="$coolGray200" pb="$4">
            <HStack justifyContent="space-between" alignItems="center">
              <Text size="sm" color="$coolGray600">
                Lojas cadastradas
              </Text>
              <Text size="sm" bold color="$coolGray900">
                {stores.length}
              </Text>
            </HStack>
          </Box>

          <Box borderBottomWidth={1} borderColor="$coolGray200" pb="$4">
            <HStack justifyContent="space-between" alignItems="center">
              <Text size="sm" color="$coolGray600">
                Produtos totais
              </Text>
              <Text size="sm" bold color="$coolGray900">
                {totalProducts}
              </Text>
            </HStack>
          </Box>

          <Box borderBottomWidth={1} borderColor="$coolGray200" pb="$4">
            <VStack space="sm">
              <Text size="sm" color="$coolGray600">
                Observacoes
              </Text>
              <HStack alignItems="center" space="sm">
                <Ionicons name="shield-checkmark-outline" size={18} color="#1d4ed8" />
                <Text size="sm" color="$coolGray700">
                  Seu acesso permanece salvo localmente neste dispositivo.
                </Text>
              </HStack>
              <HStack alignItems="center" space="sm">
                <Ionicons name="storefront-outline" size={18} color="#475569" />
                <Text size="sm" color="$coolGray700">
                  Continue na aba de lojas para gerenciar unidades e produtos.
                </Text>
              </HStack>
            </VStack>
          </Box>

          <Button action="negative" mt="$2" onPress={handleLogout}>
            <HStack alignItems="center" space="xs">
              <Ionicons name="log-out-outline" size={18} color="#ffffff" />
              <ButtonText>Sair da conta</ButtonText>
            </HStack>
          </Button>
        </VStack>
      </ScrollView>
    </Box>
  );
}
