export default interface BaseProduct {
  id: string;
  sellerId: string;
  title: string;
  rating: number;
  price: number;
  sold: number;
  desctiption: string;
  sale: number;
  vat: number;
  saleEnds: string;
  category: number;
  tags: string[];
  origin: string;
}
