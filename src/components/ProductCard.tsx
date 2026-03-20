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
    <Box borderWidth={1} borderColor="$coolGray300" borderRadius="$lg" p="$4" bg="$white">
      <VStack space="sm">
        <Text size="lg" bold>
          {product.name}
        </Text>
        <Text size="sm">Categoria: {product.category}</Text>
        <Text size="sm">Preco: R$ {product.price.toFixed(2)}</Text>

        <HStack space="sm" mt="$2">
          <Button
            variant="outline"
            size="sm"
            onPress={() => onEdit(product)}
            accessibilityLabel="Editar produto"
          >
            <Ionicons name="pencil-outline" size={18} color="#0f172a" />
          </Button>
          <Button
            variant="outline"
            action="negative"
            size="sm"
            onPress={() => onDelete(product)}
            accessibilityLabel="Excluir produto"
          >
            <Ionicons name="trash-outline" size={18} color="#dc2626" />
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
}
