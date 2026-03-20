import { useMemo, useState } from "react";
import { Alert, Image, ScrollView } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import {
  Box,
  Button,
  ButtonText,
  HStack,
  Input,
  InputField,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { Tabs, useLocalSearchParams, useRouter } from "expo-router";

import { useInventoryStore } from "@/src/state/useInventoryStore";

const STORE_BANNER_URI =
  "https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function CreateProductPage() {
  const { storeId } = useLocalSearchParams<{ storeId: string }>();
  const router = useRouter();

  const createProduct = useInventoryStore((state) => state.createProduct);
  const isLoading = useInventoryStore((state) => state.isLoading);
  const stores = useInventoryStore((state) => state.stores);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  const selectedStore = stores.find((store) => store.id === storeId);

  const previewName = useMemo(() => {
    return name.trim() || "Nome do produto";
  }, [name]);

  const previewCategory = useMemo(() => {
    return category.trim() || "Categoria principal";
  }, [category]);

  const previewPrice = useMemo(() => {
    const parsedPrice = Number(price.replace(",", "."));
    return Number.isFinite(parsedPrice) && parsedPrice > 0 ? parsedPrice.toFixed(2) : "0.00";
  }, [price]);

  const isFormValid =
    name.trim().length > 0 &&
    category.trim().length > 0 &&
    Number.isFinite(Number(price.replace(",", "."))) &&
    Number(price.replace(",", ".")) > 0;

  const handleCreate = async () => {
    const parsedName = name.trim();
    const parsedCategory = category.trim();
    const parsedPrice = Number(price.replace(",", "."));

    if (!parsedName || !parsedCategory || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      Alert.alert("Validacao", "Preencha nome, categoria e preco valido.");
      return;
    }

    try {
      await createProduct(storeId, {
        name: parsedName,
        category: parsedCategory,
        price: parsedPrice,
      });

      setName("");
      setCategory("");
      setPrice("");

      Alert.alert("Sucesso", "Produto cadastrado com sucesso.");
      router.replace(`/(tabs)/stores/${storeId}/products`);
    } catch {
      // Error is already exposed in global state.
    }
  };

  return (
    <Box flex={1} bg="$coolGray50">
      <Tabs.Screen
        options={{
          headerTitle: "",
        }}
      />

      <Box borderBottomWidth={1} borderColor="$coolGray200">
        <Image
          source={{ uri: STORE_BANNER_URI }}
          style={{ width: "100%", height: 148 }}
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
            <Box flex={1} bg="$white" p="$4" borderRadius="$xl" borderWidth={1} borderColor="$coolGray200">
              <HStack justifyContent="space-between" alignItems="center">
                <Ionicons name="cube-outline" size={18} color="#1d4ed8" />
                <Text size="xs" color="$blue700" bold>
                  Nome
                </Text>
              </HStack>
              <Text size="sm" bold mt="$3">
                Identidade do item
              </Text>
              <Text size="xs" color="$coolGray600" mt="$1">
                Escolha um nome objetivo para facilitar busca e edicao.
              </Text>
            </Box>

            <Box flex={1} bg="$white" p="$4" borderRadius="$xl" borderWidth={1} borderColor="$coolGray200">
              <HStack justifyContent="space-between" alignItems="center">
                <Ionicons name="cash-outline" size={18} color="#047857" />
                <Text size="xs" color="$emerald700" bold>
                  Preco
                </Text>
              </HStack>
              <Text size="sm" bold mt="$3">
                Valor de referencia
              </Text>
              <Text size="xs" color="$coolGray600" mt="$1">
                Informe um valor valido para manter o catalogo consistente.
              </Text>
            </Box>
          </HStack>

          <Box bg="$white" p="$5" borderRadius="$2xl" borderWidth={1} borderColor="$coolGray200">
            <VStack space="md">
              <Text size="sm" color="$coolGray600">
                Preencha os campos para criar um novo produto.
              </Text>

              <VStack space="xs">
                <Text size="sm" bold color="$coolGray800">
                  Nome do produto
                </Text>
                <HStack
                  alignItems="center"
                  space="sm"
                  bg="$coolGray50"
                  borderWidth={1}
                  borderColor="$coolGray200"
                  borderRadius="$xl"
                  px="$3"
                >
                  <Ionicons name="pricetag-outline" size={18} color="#475569" />
                  <Input flex={1} borderWidth={0} bg="transparent">
                    <InputField
                      value={name}
                      onChangeText={setName}
                      placeholder="Ex: Cafe especial"
                      autoCapitalize="words"
                    />
                  </Input>
                </HStack>
              </VStack>

              <VStack space="xs">
                <Text size="sm" bold color="$coolGray800">
                  Categoria
                </Text>
                <HStack
                  alignItems="center"
                  space="sm"
                  bg="$coolGray50"
                  borderWidth={1}
                  borderColor="$coolGray200"
                  borderRadius="$xl"
                  px="$3"
                >
                  <Ionicons name="layers-outline" size={18} color="#475569" />
                  <Input flex={1} borderWidth={0} bg="transparent">
                    <InputField
                      value={category}
                      onChangeText={setCategory}
                      placeholder="Ex: Bebidas"
                      autoCapitalize="words"
                    />
                  </Input>
                </HStack>
              </VStack>

              <VStack space="xs">
                <Text size="sm" bold color="$coolGray800">
                  Preco
                </Text>
                <HStack
                  alignItems="center"
                  space="sm"
                  bg="$coolGray50"
                  borderWidth={1}
                  borderColor="$coolGray200"
                  borderRadius="$xl"
                  px="$3"
                >
                  <Ionicons name="cash-outline" size={18} color="#475569" />
                  <Input flex={1} borderWidth={0} bg="transparent">
                    <InputField
                      value={price}
                      onChangeText={setPrice}
                      placeholder="Preco (ex: 99.90)"
                      keyboardType="decimal-pad"
                    />
                  </Input>
                </HStack>
              </VStack>

              <Box bg="$coolGray50" p="$4" borderRadius="$xl" borderWidth={1} borderColor="$coolGray200">
                <VStack space="xs">
                  <HStack justifyContent="space-between" alignItems="center">
                    <Text size="sm" bold>
                      Pre-visualizacao
                    </Text>
                    <Box px="$2" py="$1" borderRadius="$full" bg="$blue100">
                      <Text size="xs" color="$blue700">
                        Novo produto
                      </Text>
                    </Box>
                  </HStack>
                  <Text size="lg" bold color="$coolGray900">
                    {previewName}
                  </Text>
                  <Text size="sm" color="$coolGray600">
                    Categoria: {previewCategory}
                  </Text>
                  <Text size="sm" bold color="$emerald700">
                    R$ {previewPrice}
                  </Text>
                </VStack>
              </Box>

              <Button onPress={handleCreate} isDisabled={!isFormValid || isLoading} bg="$blue600">
                <HStack alignItems="center" space="xs">
                  <Ionicons name="add-circle-outline" size={18} color="#ffffff" />
                  <ButtonText>{isLoading ? "Salvando..." : "Cadastrar produto"}</ButtonText>
                </HStack>
              </Button>
            </VStack>
          </Box>
        </VStack>
      </ScrollView>
    </Box>
  );
}
