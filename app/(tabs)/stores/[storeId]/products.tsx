import { useEffect, useMemo, useState } from "react";
import { Alert, Image, Pressable, ScrollView } from "react-native";

import {
  Box,
  Button,
  ButtonText,
  Heading,
  HStack,
  Input,
  InputField,
  Spinner,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { Ionicons } from "@expo/vector-icons";
import { Tabs, useLocalSearchParams, useRouter } from "expo-router";

import { ProductCard } from "@/src/components/ProductCard";
import { MetricCard } from "@/src/components/ui/MetricCard";
import { SearchBar } from "@/src/components/ui/SearchBar";
import { useFilterStore } from "@/src/state/useFilterStore";
import { useInventoryStore } from "@/src/state/useInventoryStore";
import { Product } from "@/src/types/entities";

const STORE_BANNER_URI =
  "https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function StoreProductsPage() {
  const { storeId } = useLocalSearchParams<{ storeId: string }>();
  const router = useRouter();

  const stores = useInventoryStore((state) => state.stores);
  const productsByStore = useInventoryStore((state) => state.productsByStore);
  const isLoading = useInventoryStore((state) => state.isLoading);
  const errorMessage = useInventoryStore((state) => state.errorMessage);
  const clearError = useInventoryStore((state) => state.clearError);
  const refreshProducts = useInventoryStore((state) => state.refreshProducts);
  const updateProduct = useInventoryStore((state) => state.updateProduct);
  const deleteProduct = useInventoryStore((state) => state.deleteProduct);

  const query = useFilterStore((state) => state.productQueries[storeId] ?? "");
  const setProductQuery = useFilterStore((state) => state.setProductQuery);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const selectedStore = stores.find((store) => store.id === storeId);
  const products = productsByStore[storeId] ?? [];

  const totalInventoryValue = useMemo(() => {
    return products.reduce((accumulator, product) => accumulator + product.price, 0);
  }, [products]);

  const categoriesCount = useMemo(() => {
    return new Set(products.map((product) => product.category.toLowerCase())).size;
  }, [products]);

  useEffect(() => {
    if (!storeId) {
      return;
    }

    refreshProducts(storeId).catch(() => {
      // Error is already exposed in global state.
    });
  }, [refreshProducts, storeId]);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return products;
    }

    return products.filter((product) => {
      return (
        product.name.toLowerCase().includes(normalized) ||
        product.category.toLowerCase().includes(normalized)
      );
    });
  }, [products, query]);

  const resetEdit = () => {
    setName("");
    setCategory("");
    setPrice("");
    setEditingProduct(null);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setCategory(product.category);
    setPrice(product.price.toString());
  };

  const handleUpdate = async () => {
    if (!editingProduct) {
      return;
    }

    const parsedName = name.trim();
    const parsedCategory = category.trim();
    const parsedPrice = Number(price.replace(",", "."));

    if (!parsedName || !parsedCategory || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      Alert.alert("Validacao", "Preencha nome, categoria e preco valido.");
      return;
    }

    try {
      await updateProduct(storeId, editingProduct.id, {
        name: parsedName,
        category: parsedCategory,
        price: parsedPrice,
      });
      resetEdit();
    } catch {
      // Error is already exposed in global state.
    }
  };

  const handleDelete = (product: Product) => {
    Alert.alert("Excluir produto", `Deseja remover o produto ${product.name}?`, [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => {
          deleteProduct(storeId, product.id).catch(() => {
            // Error is already exposed in global state.
          });
        },
      },
    ]);
  };

  return (
    <Box flex={1} bg="$coolGray50">
      <Tabs.Screen
        options={{
          headerTitle: "",
          headerRight: () => (
            <Pressable
              onPress={() => router.push(`/(tabs)/stores/${storeId}/products-create`)}
              hitSlop={12}
            >
              <Ionicons name="add-circle-outline" size={28} color="#2563eb" />
            </Pressable>
          ),
        }}
      />

      <Box borderBottomWidth={1} borderColor="$coolGray200">
        <Image
          source={{ uri: STORE_BANNER_URI }}
          style={{ width: "100%", height: 168 }}
          resizeMode="cover"
        />
        <Box p="$3" bg="$coolGray100">
          <Text bold>{selectedStore?.name ?? "Loja"}</Text>
          <Text size="sm" color="$coolGray600">
            {selectedStore?.address ?? "Endereco nao informado"}
          </Text>
        </Box>
      </Box>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
        <VStack space="lg">
        <HStack space="sm">
          <MetricCard
            iconName="cube-outline"
            iconColor="#1d4ed8"
            badgeText="Itens ativos"
            badgeTextColor="$blue700"
            label="Produtos cadastrados"
            value={products.length}
          />

          <MetricCard
            iconName="pricetags-outline"
            iconColor="#047857"
            badgeText="Categorias"
            badgeTextColor="$emerald700"
            label="Diversidade de produtos"
            value={categoriesCount}
          />
        </HStack>

        <Box bg="$white" p="$4" borderRadius="$2xl" borderWidth={1} borderColor="$coolGray200">
          <HStack justifyContent="space-between" alignItems="center">
            <VStack space="xs">
              <Text size="sm" color="$coolGray600">
                Valor total estimado
              </Text>
              <Text size="2xl" bold color="$coolGray900">
                R$ {totalInventoryValue.toFixed(2)}
              </Text>
            </VStack>
            <Box px="$3" py="$2" borderRadius="$full" bg="$blue100">
              <Text size="xs" color="$blue700">
                Loja em operacao
              </Text>
            </Box>
          </HStack>
        </Box>

        {errorMessage ? (
          <Box bg="$red100" p="$3" borderRadius="$md">
            <Text>{errorMessage}</Text>
            <Button mt="$2" variant="outline" action="secondary" onPress={clearError}>
              <ButtonText>Fechar</ButtonText>
            </Button>
          </Box>
        ) : null}

        {editingProduct ? (
          <Box bg="$white" p="$5" borderRadius="$2xl" borderWidth={1} borderColor="$coolGray200">
            <VStack space="md">
              <HStack justifyContent="space-between" alignItems="center">
                <Heading size="md">Editar produto</Heading>
                <Box px="$2" py="$1" borderRadius="$full" bg="$amber100">
                  <Text size="xs" color="$amber700">
                    Edicao ativa
                  </Text>
                </Box>
              </HStack>

              <VStack space="xs">
                <Text size="sm" bold color="$coolGray800">
                  Nome do produto
                </Text>
                <Input bg="$coolGray50" borderColor="$coolGray200">
                  <InputField value={name} onChangeText={setName} placeholder="Nome do produto" />
                </Input>
              </VStack>

              <VStack space="xs">
                <Text size="sm" bold color="$coolGray800">
                  Categoria
                </Text>
                <Input bg="$coolGray50" borderColor="$coolGray200">
                  <InputField value={category} onChangeText={setCategory} placeholder="Categoria" />
                </Input>
              </VStack>

              <VStack space="xs">
                <Text size="sm" bold color="$coolGray800">
                  Preco
                </Text>
                <Input bg="$coolGray50" borderColor="$coolGray200">
                  <InputField
                    value={price}
                    onChangeText={setPrice}
                    placeholder="Preco (ex: 99.90)"
                    keyboardType="decimal-pad"
                  />
                </Input>
              </VStack>

              <Button onPress={handleUpdate} bg="$blue600">
                <ButtonText>Salvar alteracoes</ButtonText>
              </Button>
              <Button variant="outline" action="secondary" onPress={resetEdit}>
                <ButtonText>Cancelar edicao</ButtonText>
              </Button>
            </VStack>
          </Box>
        ) : null}

        <VStack space="sm">
          <HStack justifyContent="space-between" alignItems="center">
            <Heading size="md">Produtos</Heading>
            <Text size="xs" color="$coolGray600">
              {filteredProducts.length} resultado(s)
            </Text>
          </HStack>

          <SearchBar
            value={query}
            onChangeText={(value) => setProductQuery(storeId, value)}
            onClear={() => setProductQuery(storeId, "")}
            placeholder="Buscar por nome ou categoria"
          />
        </VStack>

        {isLoading ? (
          <VStack space="sm">
            <Spinner size="large" />
            <Box h={116} borderRadius="$xl" bg="$coolGray200" opacity={0.5} />
            <Box h={116} borderRadius="$xl" bg="$coolGray200" opacity={0.4} />
          </VStack>
        ) : null}

        {!isLoading && filteredProducts.length === 0 ? (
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
                <Ionicons name="cube-outline" size={22} color="#334155" />
              </Box>
              <Text size="lg" bold textAlign="center">
                Nenhum produto encontrado
              </Text>
              <Text size="sm" color="$coolGray600" textAlign="center">
                Ajuste a busca ou use o atalho no cabecalho para cadastrar um novo produto.
              </Text>
            </VStack>
          </Box>
        ) : null}

        {!isLoading && filteredProducts.length > 0 ? (
          <VStack space="sm">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            ))}
          </VStack>
        ) : null}
        </VStack>
      </ScrollView>
    </Box>
  );
}
