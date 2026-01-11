import Header from '../../components/Header';
import './HomePage.css';
import ProductCard from '../../features/products/components/ProductCard';
import { Product } from '../../types/Product';
import { useProducts } from '../../features/products/hooks/useProducts';

export default function HomePage() {
  const { data, isLoading, isError } = useProducts();
  if (isLoading) return <div>Loading...</div>;
  if (isError || !data) return <div>Error loading products.</div>;

  return (
    <>
      <Header />
      <div className="home-page">
        <div className="products-grid">
          {data.map((product: Product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </>
  );
}
