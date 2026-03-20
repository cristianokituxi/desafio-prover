import { useMemo, useState } from "react";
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

import { DecorativeHero } from "@/src/components/ui/DecorativeHero";
import { useInventoryStore } from "@/src/state/useInventoryStore";

export default function CreateStorePage() {
  const createStore = useInventoryStore((state) => state.createStore);
  const isLoading = useInventoryStore((state) => state.isLoading);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const previewName = useMemo(() => {
    return name.trim() || "Nome da nova loja";
  }, [name]);

  const previewAddress = useMemo(() => {
    return address.trim() || "Rua, avenida ou bairro principal";
  }, [address]);

  const isFormValid = name.trim().length > 0 && address.trim().length > 0;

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
    <Box flex={1} bg="$coolGray50">
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
        <VStack space="lg">
          <DecorativeHero>
            <VStack space="md">
              <HStack space="sm" alignItems="center">
                <Pressable onPress={() => router.replace("/(tabs)/stores/list")}>
                  <Box
                    w="$10"
                    h="$10"
                    borderRadius="$full"
                    bg="$blue600"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Ionicons name="arrow-back" size={18} color="#ffffff" />
                  </Box>
                </Pressable>
                <VStack flex={1}>
                  <Heading size="xl" color="$white">
                    Nova loja
                  </Heading>
                  <Text size="sm" color="$blue100">
                    Cadastre uma unidade com uma apresentacao mais profissional.
                  </Text>
                </VStack>
              </HStack>

              <HStack space="sm" flexWrap="wrap">
                <Box px="$3" py="$2" borderRadius="$full" bg="$blue600">
                  <Text size="xs" color="$white">
                    Nome obrigatorio
                  </Text>
                </Box>
                <Box px="$3" py="$2" borderRadius="$full" bg="$blue600">
                  <Text size="xs" color="$white">
                    Endereco completo
                  </Text>
                </Box>
              </HStack>
            </VStack>
          </DecorativeHero>

          <HStack space="sm">
            <Box flex={1} bg="$white" p="$4" borderRadius="$xl" borderWidth={1} borderColor="$coolGray200">
              <HStack justifyContent="space-between" alignItems="center">
                <Ionicons name="business-outline" size={18} color="#1d4ed8" />
                <Text size="xs" color="$blue700" bold>
                  Etapa 1
                </Text>
              </HStack>
              <Text size="sm" bold mt="$3">
                Identidade da loja
              </Text>
              <Text size="xs" color="$coolGray600" mt="$1">
                Defina um nome claro para facilitar busca e gestao.
              </Text>
            </Box>

            <Box flex={1} bg="$white" p="$4" borderRadius="$xl" borderWidth={1} borderColor="$coolGray200">
              <HStack justifyContent="space-between" alignItems="center">
                <Ionicons name="location-outline" size={18} color="#047857" />
                <Text size="xs" color="$emerald700" bold>
                  Etapa 2
                </Text>
              </HStack>
              <Text size="sm" bold mt="$3">
                Localizacao
              </Text>
              <Text size="xs" color="$coolGray600" mt="$1">
                Informe um endereco objetivo para identificar a unidade.
              </Text>
            </Box>
          </HStack>

          <Box bg="$white" p="$5" borderRadius="$2xl" borderWidth={1} borderColor="$coolGray200">
            <VStack space="md">
              <VStack space="xs">
                <Text size="sm" bold color="$coolGray800">
                  Nome da loja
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
                  <Ionicons name="storefront-outline" size={18} color="#475569" />
                  <Input flex={1} borderWidth={0} bg="transparent">
                    <InputField
                      value={name}
                      onChangeText={setName}
                      placeholder="Ex: Mercado Central"
                      autoCapitalize="words"
                    />
                  </Input>
                </HStack>
              </VStack>

              <VStack space="xs">
                <Text size="sm" bold color="$coolGray800">
                  Endereco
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
                  <Ionicons name="location-outline" size={18} color="#475569" />
                  <Input flex={1} borderWidth={0} bg="transparent">
                    <InputField
                      value={address}
                      onChangeText={setAddress}
                      placeholder="Ex: Av. Principal, 120 - Centro"
                      autoCapitalize="words"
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
                        Nova unidade
                      </Text>
                    </Box>
                  </HStack>
                  <Text size="lg" bold color="$coolGray900">
                    {previewName}
                  </Text>
                  <Text size="sm" color="$coolGray600">
                    {previewAddress}
                  </Text>
                </VStack>
              </Box>

              <Button onPress={handleSubmit} isDisabled={!isFormValid || isLoading} bg="$blue600">
                <HStack alignItems="center" space="xs">
                  <Ionicons name="add-circle-outline" size={18} color="#ffffff" />
                  <ButtonText>{isLoading ? "Salvando..." : "Cadastrar loja"}</ButtonText>
                </HStack>
              </Button>
            </VStack>
          </Box>
        </VStack>
      </ScrollView>
    </Box>
  );
}
