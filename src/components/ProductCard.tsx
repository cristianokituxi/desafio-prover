import { Ionicons } from "@expo/vector-icons";
import { Box, Button, HStack, Text, VStack } from "@gluestack-ui/themed";

import { Product } from "@/src/types/entities";

type ProductCardProps = {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
};

export function ProductCard({ product, onDelete, onEdit }: ProductCardProps) {
  return (
    <Box borderWidth={1} borderColor="$coolGray300" borderRadius="$xl" p="$4" bg="$white">
      <VStack space="md">
        <HStack justifyContent="space-between" alignItems="flex-start" space="sm">
          <VStack flex={1} space="xs">
            <Text size="lg" bold>
              {product.name}
            </Text>
            <Box alignSelf="flex-start" px="$2" py="$1" borderRadius="$full" bg="$blue100">
              <Text size="xs" color="$blue700">
                {product.category}
              </Text>
            </Box>
          </VStack>

          <Box px="$3" py="$2" borderRadius="$lg" bg="$emerald50">
            <Text size="sm" bold color="$emerald700">
              R$ {product.price.toFixed(2)}
            </Text>
          </Box>
        </HStack>

        <HStack justifyContent="space-between" alignItems="center" space="md">
          <Text size="sm" color="$coolGray600">
            Produto disponivel para consulta
          </Text>

          <HStack space="xs">
          <Button
            variant="outline"
            size="xs"
            onPress={() => onEdit(product)}
            accessibilityLabel="Editar produto"
            px="$2"
            minWidth="$0"
          >
            <Ionicons name="pencil-outline" size={16} color="#0f172a" />
          </Button>
          <Button
            variant="outline"
            action="negative"
            size="xs"
            onPress={() => onDelete(product)}
            accessibilityLabel="Excluir produto"
            px="$2"
            minWidth="$0"
          >
            <Ionicons name="trash-outline" size={16} color="#dc2626" />
          </Button>
          </HStack>
        </HStack>
      </VStack>
    </Box>
  );
}
