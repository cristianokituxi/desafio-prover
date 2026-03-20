import { Box, Button, ButtonText, Heading, Text, VStack } from "@gluestack-ui/themed";
import { router } from "expo-router";

import { useAuthStore } from "@/src/state/useAuthStore";

export default function ProfilePage() {
  const userName = useAuthStore((state) => state.userName);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    router.replace("/(auth)/login");
  };

  return (
    <Box flex={1} p="$6" bg="$coolGray50">
      <VStack space="lg" bg="$white" p="$6" borderRadius="$2xl" borderWidth={1} borderColor="$coolGray200">
        <Heading size="xl">Conta</Heading>
        <Text>Usuario logado: {userName || "-"}</Text>

        <Button action="negative" onPress={handleLogout}>
          <ButtonText>Sair</ButtonText>
        </Button>
      </VStack>
    </Box>
  );
}
