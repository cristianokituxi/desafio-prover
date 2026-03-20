import { useState } from "react";

import {
  Box,
  Button,
  ButtonText,
  Heading,
  Input,
  InputField,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { router } from "expo-router";

import { useAuthStore } from "@/src/state/useAuthStore";

export default function LoginPage() {
  const login = useAuthStore((state) => state.login);

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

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
      <VStack space="lg" bg="$white" p="$6" borderRadius="$2xl" borderWidth={1} borderColor="$coolGray200">
        <VStack space="xs">
          <Heading size="2xl">Login</Heading>
          <Text size="sm">Entre para gerenciar lojas e produtos.</Text>
        </VStack>

        <Input>
          <InputField
            value={userName}
            onChangeText={setUserName}
            placeholder="Usuario"
            autoCapitalize="none"
          />
        </Input>

        <Input>
          <InputField
            value={password}
            onChangeText={setPassword}
            placeholder="Senha"
            secureTextEntry
          />
        </Input>

        {error ? <Text color="$red600">{error}</Text> : null}

        <Button onPress={handleLogin}>
          <ButtonText>Entrar</ButtonText>
        </Button>
      </VStack>
    </Box>
  );
}
