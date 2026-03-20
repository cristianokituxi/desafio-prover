import { useState } from "react";
import { Alert, Image, ScrollView } from "react-native";

import {
  Box,
  Button,
  ButtonText,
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
  const stores = useInventoryStore((state) => state.stores);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  const selectedStore = stores.find((store) => store.id === storeId);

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
    <Box flex={1} bg="$white">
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

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <VStack space="lg">
          <VStack space="sm">
            <Text size="sm">Preencha os campos para criar um novo produto.</Text>
          </VStack>

        <Box bg="$coolGray100" p="$4" borderRadius="$lg">
          <VStack space="sm">
            <Input>
              <InputField
                value={name}
                onChangeText={setName}
                placeholder="Nome do produto"
                autoCapitalize="words"
              />
            </Input>

            <Input>
              <InputField
                value={category}
                onChangeText={setCategory}
                placeholder="Categoria"
                autoCapitalize="words"
              />
            </Input>

            <Input>
              <InputField
                value={price}
                onChangeText={setPrice}
                placeholder="Preco (ex: 99.90)"
                keyboardType="decimal-pad"
              />
            </Input>

            <Button onPress={handleCreate}>
              <ButtonText>Cadastrar produto</ButtonText>
            </Button>
          </VStack>
        </Box>
        </VStack>
      </ScrollView>
    </Box>
  );
}
