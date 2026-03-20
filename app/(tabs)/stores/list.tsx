import { useMemo } from "react";
import { ScrollView } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import {
  Box,
  Button,
  ButtonText,
  HStack,
  Input,
  InputField,
  Spinner,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { useRouter } from "expo-router";

import { StoreCard } from "@/src/components/StoreCard";
import { useFilterStore } from "@/src/state/useFilterStore";
import { useInventoryStore } from "@/src/state/useInventoryStore";

export default function StoresListPage() {
  const router = useRouter();

  const stores = useInventoryStore((state) => state.stores);
  const isLoading = useInventoryStore((state) => state.isLoading);
  const errorMessage = useInventoryStore((state) => state.errorMessage);
  const clearError = useInventoryStore((state) => state.clearError);

  const query = useFilterStore((state) => state.storesQuery);
  const setStoresQuery = useFilterStore((state) => state.setStoresQuery);

  const totalProducts = useMemo(() => {
    return stores.reduce((accumulator, store) => accumulator + store.productCount, 0);
  }, [stores]);

  const filteredStores = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return stores;
    }

    return stores.filter((store) => {
      return (
        store.name.toLowerCase().includes(normalized) ||
        store.address.toLowerCase().includes(normalized)
      );
    });
  }, [query, stores]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <VStack space="lg">
        <HStack space="sm">
          <Box flex={1} bg="$blue100" p="$4" borderRadius="$xl">
            <Ionicons name="storefront-outline" size={20} color="#1d4ed8" />
            <Text size="xs" color="$blue700" bold>
              Lojas
            </Text>
            <Text size="3xl" bold color="$blue900">
              {stores.length}
            </Text>
          </Box>
          <Box flex={1} bg="$emerald100" p="$4" borderRadius="$xl">
            <Ionicons name="cube-outline" size={20} color="#047857" />
            <Text size="xs" color="$emerald700" bold>
              Produtos
            </Text>
            <Text size="3xl" bold color="$emerald900">
              {totalProducts}
            </Text>
          </Box>
        </HStack>

        {errorMessage ? (
          <Box bg="$red100" p="$3" borderRadius="$md">
            <Text>{errorMessage}</Text>
            <Button mt="$2" variant="outline" action="secondary" onPress={clearError}>
              <ButtonText>Fechar</ButtonText>
            </Button>
          </Box>
        ) : null}

        <Input>
          <InputField
            value={query}
            onChangeText={setStoresQuery}
            placeholder="Buscar por nome ou endereco"
          />
        </Input>

        <Text size="xs" color="$coolGray600">
          {filteredStores.length} resultado(s)
        </Text>

        {isLoading ? <Spinner size="large" /> : null}

        {filteredStores.length === 0 ? (
          <Box bg="$coolGray100" p="$4" borderRadius="$lg">
            <Text>Nenhuma loja encontrada.</Text>
          </Box>
        ) : (
          <VStack space="sm">
            {filteredStores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                onPress={() => router.push(`/(tabs)/stores/${store.id}/products`)}
              />
            ))}
          </VStack>
        )}
      </VStack>
    </ScrollView>
  );
}
