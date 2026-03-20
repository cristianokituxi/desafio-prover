import { Box, HStack, Pressable, Text, VStack } from "@gluestack-ui/themed";

import { Store } from "@/src/types/entities";

type StoreCardProps = {
  store: Store;
  onPress: (store: Store) => void;
};

export function StoreCard({ store, onPress }: StoreCardProps) {
  return (
    <Pressable
      onPress={() => onPress(store)}
      sx={{
        _pressed: {
          opacity: 0.85,
          transform: [{ scale: 0.985 }],
        },
      }}
    >
      <Box
        borderWidth={1}
        borderColor="$coolGray300"
        borderRadius="$lg"
        p="$4"
        bg="$white"
        minHeight={96}
      >
        <VStack space="sm">
          <HStack justifyContent="space-between" alignItems="center">
            <Text size="lg" bold>
              {store.name}
            </Text>
            <Box px="$2" py="$1" borderRadius="$full" bg="$coolGray100">
              <Text size="xs" color="$coolGray700">
                {store.productCount} itens
              </Text>
            </Box>
          </HStack>
          <Text size="sm">{store.address}</Text>
          <HStack justifyContent="space-between" alignItems="center">
            <Text size="sm" color="$coolGray600">Toque para abrir</Text>
            <Text size="sm" color="$blue600" bold>
              Ver produtos {">"}
            </Text>
          </HStack>
        </VStack>
      </Box>
    </Pressable>
  );
}
