import { useEffect, useMemo, useState } from "react";
import { Alert, Image, Pressable, ScrollView } from "react-native";

import {
  Box,
  Button,
  ButtonText,
  Heading,
  Input,
  InputField,
  Spinner,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { Ionicons } from "@expo/vector-icons";
import { Tabs, useLocalSearchParams, useRouter } from "expo-router";

import { ProductCard } from "@/src/components/ProductCard";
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
    <Box flex={1} bg="$white">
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

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <VStack space="lg">

        {errorMessage ? (
          <Box bg="$red100" p="$3" borderRadius="$md">
            <Text>{errorMessage}</Text>
            <Button mt="$2" variant="outline" action="secondary" onPress={clearError}>
              <ButtonText>Fechar</ButtonText>
            </Button>
          </Box>
        ) : null}

        {editingProduct ? (
          <VStack space="sm" bg="$coolGray100" p="$4" borderRadius="$lg">
            <Heading size="md">Editar produto</Heading>
            <Input>
              <InputField value={name} onChangeText={setName} placeholder="Nome do produto" />
            </Input>
            <Input>
              <InputField value={category} onChangeText={setCategory} placeholder="Categoria" />
            </Input>
            <Input>
              <InputField
                value={price}
                onChangeText={setPrice}
                placeholder="Preco (ex: 99.90)"
                keyboardType="decimal-pad"
              />
            </Input>
            <Button onPress={handleUpdate}>
              <ButtonText>Salvar alteracoes</ButtonText>
            </Button>
            <Button variant="outline" action="secondary" onPress={resetEdit}>
              <ButtonText>Cancelar edicao</ButtonText>
            </Button>
          </VStack>
        ) : null}

        <VStack space="sm">
          <Heading size="md">Produtos</Heading>
          <Input>
            <InputField
              value={query}
              onChangeText={(value) => setProductQuery(storeId, value)}
              placeholder="Buscar por nome ou categoria"
            />
          </Input>
        </VStack>

        {isLoading ? <Spinner size="large" /> : null}

        {filteredProducts.length === 0 ? (
          <Box bg="$coolGray100" p="$4" borderRadius="$lg">
            <Text>Nenhum produto encontrado.</Text>
          </Box>
        ) : (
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
        )}
        </VStack>
      </ScrollView>
    </Box>
  );
}
