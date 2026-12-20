import { useCallback, useEffect, useRef, useState } from "react";
import { getProducts } from "../services/product.service";
import { load } from "../shared/loadable";
import { ProductCard } from "./product-card";
import "./product-list.css";
import type BaseProduct from "../models/base-product";
import { ProductType } from "../models/product.type";

export function ProductList() {
  const [products, setProducts] = useState<BaseProduct[]>([]);
  const [filteredType, setFilteredType] = useState<ProductType | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const page = useRef(0);

  const loadProducts = useCallback(
    (newList: BaseProduct[]) => {
      page.current += 1;
      return setProducts((oldList) => oldList.concat(newList));
    },
    [setProducts],
  );
  const { isLoading, error, execute } = load(() => getProducts(page.current), loadProducts);

  useEffect(() => observeIntersection(execute, sentinelRef), [execute, products.length]);

  return (
    <>
      <CategoryList onSelect={setFilteredType} selected={filteredType}></CategoryList>
      <div className="card-list">
        {products
          .filter((x) => filteredType === null || filteredType === x.category)
          .map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>
      <div ref={sentinelRef} />
      {isLoading && <p>Loading...</p>}
      {error && <p>Something went wrong</p>}
    </>
  );
}

function CategoryList({ onSelect: setFilteredType, selected }: CategoryListProps) {
  return (
    <div className="d-flex categories">
      <CategoryButton onSelect={setFilteredType} selected={selected} name="All" value={null}></CategoryButton>
      {Object.entries(ProductType).map(([category, value]) => (
        <CategoryButton key={category} onSelect={setFilteredType} selected={selected} name={category} value={value}></CategoryButton>
      ))}
    </div>
  );
}

function CategoryButton({ onSelect: setFilteredType, selected, name, value }: CategoryButtonProps) {
  const className = "category pointer" + (selected === value ? " selected" : "");
  return (
    <div className={className} onClick={() => setFilteredType(value)}>
      {name}
    </div>
  );
}

interface CategoryButtonProps extends CategoryListProps {
  name: string;
  value: ProductType | null;
}

interface CategoryListProps {
  selected: ProductType | null;
  onSelect: React.Dispatch<React.SetStateAction<ProductType | null>>;
}

const observeIntersection = (request: () => Promise<void>, sentinelRef: React.RefObject<HTMLDivElement | null>) => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) request();
    },
    { root: null, rootMargin: "200px", threshold: 0 },
  );

  const sentinel = sentinelRef.current;
  if (sentinel) observer.observe(sentinel);
  return () => observer.disconnect();
};
