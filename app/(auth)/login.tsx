import { useState } from "react";

import { Ionicons } from "@expo/vector-icons";
import {
  Box,
  Button,
  ButtonText,
  Heading,
  HStack,
  Input,
  InputField,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { router } from "expo-router";

import { DecorativeHero } from "@/src/components/ui/DecorativeHero";
import { useAuthStore } from "@/src/state/useAuthStore";

export default function LoginPage() {
  const login = useAuthStore((state) => state.login);

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const isFormValid = userName.trim().length > 0 && password.trim().length > 0;

  const handleLogin = () => {
    const success = login(userName, password);

    if (!success) {
      setError("Informe usuario e senha para entrar.");
      return;
    }

    setError("");
    router.replace("/(tabs)/stores/list");
  };

  return (
    <Box flex={1} justifyContent="center" px="$6" bg="$coolGray50">
      <VStack space="lg">
        <DecorativeHero>
          <VStack space="sm">
            <HStack alignItems="center" space="sm">
              <Ionicons name="lock-closed-outline" size={20} color="#ffffff" />
              <Heading size="2xl" color="$white">
                Acesso
              </Heading>
            </HStack>
            <Text size="sm" color="$blue100">
              Entre para gerenciar lojas e produtos com rapidez.
            </Text>
          </VStack>
        </DecorativeHero>

        <Box bg="$white" p="$6" borderRadius="$2xl" borderWidth={1} borderColor="$coolGray200">
          <VStack space="md">
            <VStack space="xs">
              <Text size="sm" bold color="$coolGray800">
                Usuario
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
                <Ionicons name="person-outline" size={18} color="#475569" />
                <Input flex={1} borderWidth={0} bg="transparent">
                  <InputField
                    value={userName}
                    onChangeText={setUserName}
                    placeholder="Usuario"
                    autoCapitalize="none"
                  />
                </Input>
              </HStack>
            </VStack>

            <VStack space="xs">
              <Text size="sm" bold color="$coolGray800">
                Senha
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
                <Ionicons name="key-outline" size={18} color="#475569" />
                <Input flex={1} borderWidth={0} bg="transparent">
                  <InputField
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Senha"
                    secureTextEntry
                  />
                </Input>
              </HStack>
            </VStack>

            {error ? <Text color="$red600">{error}</Text> : null}

            <Button onPress={handleLogin} isDisabled={!isFormValid} bg="$blue600">
              <HStack alignItems="center" space="xs">
                <Ionicons name="log-in-outline" size={18} color="#ffffff" />
                <ButtonText>Entrar</ButtonText>
              </HStack>
            </Button>

            <Text size="xs" color="$coolGray500" textAlign="center">
              Use qualquer usuario e senha para acessar o ambiente local.
            </Text>
          </VStack>
        </Box>
      </VStack>
    </Box>
  );
}
