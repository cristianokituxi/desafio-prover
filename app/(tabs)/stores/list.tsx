import { useMemo, useState } from "react";
import { ScrollView } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import {
  Box,
  Button,
  ButtonText,
  HStack,
  Pressable,
  Spinner,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { useRouter } from "expo-router";

import { DecorativeHero } from "@/src/components/ui/DecorativeHero";
import { MetricCard } from "@/src/components/ui/MetricCard";
import { SearchBar } from "@/src/components/ui/SearchBar";
import { StoreCard } from "@/src/components/StoreCard";
import { useFilterStore } from "@/src/state/useFilterStore";
import { useInventoryStore } from "@/src/state/useInventoryStore";

type QuickFilter = "all" | "with-products" | "without-products";

export default function StoresListPage() {
  const router = useRouter();
  const goToCreateStore = () => router.push("/stores/create");

  const stores = useInventoryStore((state) => state.stores);
  const isLoading = useInventoryStore((state) => state.isLoading);
  const errorMessage = useInventoryStore((state) => state.errorMessage);
  const clearError = useInventoryStore((state) => state.clearError);

  const query = useFilterStore((state) => state.storesQuery);
  const setStoresQuery = useFilterStore((state) => state.setStoresQuery);
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("all");

  const totalProducts = useMemo(() => {
    return stores.reduce((accumulator, store) => accumulator + store.productCount, 0);
  }, [stores]);

  const filteredStores = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return stores.filter((store) => {
      const matchesQuery =
        !normalized ||
        store.name.toLowerCase().includes(normalized) ||
        store.address.toLowerCase().includes(normalized);

      if (!matchesQuery) {
        return false;
      }

      if (quickFilter === "with-products") {
        return store.productCount > 0;
      }

      if (quickFilter === "without-products") {
        return store.productCount === 0;
      }

      return true;
    });
  }, [query, quickFilter, stores]);

  const storesWithProducts = useMemo(() => {
    return stores.filter((store) => store.productCount > 0).length;
  }, [stores]);

  const withoutProducts = Math.max(stores.length - storesWithProducts, 0);

  return (
    <Box flex={1} bg="$coolGray50">
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 96 }}>
        <VStack space="lg">
          <DecorativeHero>
            <VStack space="xs">
              <Text size="2xl" bold color="$white">
                Suas lojas
              </Text>
              <Text size="sm" color="$blue100">
                Gerencie produtos, acompanhe status e abra detalhes com um toque.
              </Text>
            </VStack>
          </DecorativeHero>

          <HStack space="sm">
            <MetricCard
              iconName="storefront-outline"
              iconColor="#1d4ed8"
              badgeText={`+${stores.length > 0 ? 1 : 0} esta semana`}
              badgeTextColor="$blue700"
              label="Lojas"
              value={stores.length}
            />

            <MetricCard
              iconName="cube-outline"
              iconColor="#047857"
              badgeText={`${storesWithProducts} com produtos`}
              badgeTextColor="$emerald700"
              label="Produtos"
              value={totalProducts}
            />
          </HStack>

          {errorMessage ? (
            <Box bg="$red100" p="$3" borderRadius="$md">
              <Text>{errorMessage}</Text>
              <Button mt="$2" variant="outline" action="secondary" onPress={clearError}>
                <ButtonText>Fechar</ButtonText>
              </Button>
            </Box>
          ) : null}

          <VStack space="sm">
            <SearchBar
              value={query}
              onChangeText={setStoresQuery}
              onClear={() => setStoresQuery("")}
              placeholder="Buscar por nome ou endereco"
            />

            <HStack space="xs" flexWrap="wrap">
              <Pressable onPress={() => setQuickFilter("all")}>
                <Box
                  px="$3"
                  py="$2"
                  borderRadius="$full"
                  bg={quickFilter === "all" ? "$blue600" : "$white"}
                  borderWidth={1}
                  borderColor={quickFilter === "all" ? "$blue600" : "$coolGray300"}
                >
                  <Text size="xs" color={quickFilter === "all" ? "$white" : "$coolGray700"}>
                    Todas
                  </Text>
                </Box>
              </Pressable>

              <Pressable onPress={() => setQuickFilter("with-products")}>
                <Box
                  px="$3"
                  py="$2"
                  borderRadius="$full"
                  bg={quickFilter === "with-products" ? "$emerald600" : "$white"}
                  borderWidth={1}
                  borderColor={quickFilter === "with-products" ? "$emerald600" : "$coolGray300"}
                >
                  <Text
                    size="xs"
                    color={quickFilter === "with-products" ? "$white" : "$coolGray700"}
                  >
                    Com produtos ({storesWithProducts})
                  </Text>
                </Box>
              </Pressable>

              <Pressable onPress={() => setQuickFilter("without-products")}>
                <Box
                  px="$3"
                  py="$2"
                  borderRadius="$full"
                  bg={quickFilter === "without-products" ? "$amber600" : "$white"}
                  borderWidth={1}
                  borderColor={quickFilter === "without-products" ? "$amber600" : "$coolGray300"}
                >
                  <Text
                    size="xs"
                    color={quickFilter === "without-products" ? "$white" : "$coolGray700"}
                  >
                    Sem produtos ({withoutProducts})
                  </Text>
                </Box>
              </Pressable>
            </HStack>
          </VStack>

          <Text size="xs" color="$coolGray600">
            {filteredStores.length} resultado(s)
          </Text>

          {isLoading ? (
            <VStack space="sm">
              <Spinner size="large" />
              <Box h={120} borderRadius="$lg" bg="$coolGray200" opacity={0.5} />
              <Box h={120} borderRadius="$lg" bg="$coolGray200" opacity={0.4} />
            </VStack>
          ) : null}

          {!isLoading && filteredStores.length === 0 ? (
            <Box bg="$white" p="$6" borderRadius="$2xl" borderWidth={1} borderColor="$coolGray200">
              <VStack alignItems="center" space="sm">
                <Box
                  w="$12"
                  h="$12"
                  borderRadius="$full"
                  bg="$coolGray100"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Ionicons name="storefront-outline" size={22} color="#334155" />
                </Box>
                <Text size="lg" bold textAlign="center">
                  Nenhuma loja encontrada
                </Text>
                <Text size="sm" color="$coolGray600" textAlign="center">
                  Ajuste sua busca ou cadastre uma nova loja para comecar.
                </Text>
                <Button mt="$2" onPress={goToCreateStore}>
                  <ButtonText>Cadastrar loja</ButtonText>
                </Button>
              </VStack>
            </Box>
          ) : null}

          {!isLoading && filteredStores.length > 0 ? (
            <VStack space="sm">
              {filteredStores.map((store) => (
                <StoreCard
                  key={store.id}
                  store={store}
                  onPress={() => router.push(`/(tabs)/stores/${store.id}/products`)}
                />
              ))}
            </VStack>
          ) : null}

        </VStack>
      </ScrollView>

    </Box>
  );
}
