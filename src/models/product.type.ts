export const ProductType = {
  Toys: 0,
  Auto: 1,
  Clothes: 2,
  Bags: 3,
  Books: 4,
  Furniture: 5,
  Phones: 6,
  Jewelry: 7,
  Shoes: 8,
  Electronics: 9,
  Sports: 11,
  Grocery: 12,
} as const;

export type ProductType = (typeof ProductType)[keyof typeof ProductType];

export const ProductIcon = (type: number) => {
  switch (type) {
    case ProductType.Toys:
      return "fa-solid fa-dice";
    case ProductType.Auto:
      return "fa-solid fa-car-side";
    case ProductType.Clothes:
      return "fa-solid fa-shirt";
    case ProductType.Furniture:
      return "fa-solid fa-couch";
    case ProductType.Phones:
      return "fa-solid fa-mobile-screen";
    case ProductType.Jewelry:
      return "fa-solid fa-gem";
    case ProductType.Shoes:
      return "fa-solid fa-shoe-prints";
    case ProductType.Electronics:
      return "fa-solid fa-microchip";
    case ProductType.Sports:
      return "fa-solid fa-volleyball";
    case ProductType.Grocery:
      return "fa-solid fa-burger";
    case ProductType.Bags:
      return "fa-solid fa-suitcase-rolling";
    case ProductType.Books:
      return "fa-solid fa-book";
    default:
      throw new Error("Invalid product type");
  }
};
