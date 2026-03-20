import { ProductInput } from "@/src/types/entities";

export const PRODUCT_FORM_ERROR_MESSAGE = "Preencha nome, categoria e preco valido.";

type ProductFormFields = {
  name: string;
  category: string;
  priceText: string;
};

type ParseSuccess = {
  ok: true;
  value: ProductInput;
};

type ParseError = {
  ok: false;
  error: string;
};

function parsePrice(priceText: string): number {
  return Number(priceText.replace(",", "."));
}

export function parseProductForm(fields: ProductFormFields): ParseSuccess | ParseError {
  const parsedName = fields.name.trim();
  const parsedCategory = fields.category.trim();
  const parsedPrice = parsePrice(fields.priceText);

  if (!parsedName || !parsedCategory || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
    return {
      ok: false,
      error: PRODUCT_FORM_ERROR_MESSAGE,
    };
  }

  return {
    ok: true,
    value: {
      name: parsedName,
      category: parsedCategory,
      price: parsedPrice,
    },
  };
}

export function isProductFormValid(fields: ProductFormFields): boolean {
  return parseProductForm(fields).ok;
}

export function getProductPreviewPrice(priceText: string): string {
  const parsedPrice = parsePrice(priceText);
  return Number.isFinite(parsedPrice) && parsedPrice > 0 ? parsedPrice.toFixed(2) : "0.00";
}
