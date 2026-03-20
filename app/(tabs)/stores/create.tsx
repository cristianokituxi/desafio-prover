import { useState } from "react";
import { Alert, ScrollView } from "react-native";

import {
  Box,
  Button,
  ButtonText,
  Heading,
  HStack,
  Input,
  InputField,
  Pressable,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { useInventoryStore } from "@/src/state/useInventoryStore";

export default function CreateStorePage() {
  const createStore = useInventoryStore((state) => state.createStore);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = async () => {
    const parsedName = name.trim();
    const parsedAddress = address.trim();

    if (!parsedName || !parsedAddress) {
      Alert.alert("Validacao", "Nome e endereco sao obrigatorios.");
      return;
    }

    try {
      await createStore({
        name: parsedName,
        address: parsedAddress,
      });

      setName("");
      setAddress("");
      Alert.alert("Sucesso", "Loja cadastrada com sucesso.");
      router.replace("/(tabs)/stores/list");
    } catch {
      // Error is already exposed in global state.
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <VStack space="lg">
        <VStack space="sm">
          <HStack space="sm" alignItems="center">
            <Pressable onPress={() => router.replace("/(tabs)/stores/list")}>
              <Ionicons name="arrow-back" size={22} color="#0f172a" />
            </Pressable>
            <Heading size="xl">Cadastrar Loja</Heading>
          </HStack>
          <Text size="sm">Preencha os dados para incluir uma nova unidade.</Text>
        </VStack>

        <Box bg="$coolGray100" p="$4" borderRadius="$lg">
          <VStack space="sm">
            <Input>
              <InputField
                value={name}
                onChangeText={setName}
                placeholder="Nome da loja"
                autoCapitalize="words"
              />
            </Input>

            <Input>
              <InputField
                value={address}
                onChangeText={setAddress}
                placeholder="Endereco"
                autoCapitalize="words"
              />
            </Input>

            <Button onPress={handleSubmit}>
              <ButtonText>Cadastrar loja</ButtonText>
            </Button>
          </VStack>
        </Box>
      </VStack>
    </ScrollView>
  );
}
