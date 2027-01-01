import { useEffect, useState } from 'react';
import { Container } from 'react-bootstrap';
import { BsSearch } from 'react-icons/bs';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { EmptyState } from '../../components/common/EmptyState';
import { SearchBar } from '../../components/filters/SearchBar';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { ProductGrid } from '../../components/product/ProductGrid';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { Product } from '../../interfaces/ProductInterface';
import { productService } from '../../services/productService';
import './search.css';

export const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useDocumentTitle(initialQuery ? `Search: ${initialQuery}` : 'Search');

  useEffect(() => {
    setQuery(initialQuery);
    let active = true;
    const run = async () => {
      setLoading(true);
      const res = await productService.searchProducts(initialQuery);
      if (active) {
        setResults(res.data);
        setLoading(false);
      }
    };
    void run();
    return () => {
      active = false;
    };
  }, [initialQuery]);

  const handleSubmit = (val: string) => {
    const trimmed = val.trim();
    setSearchParams(trimmed ? { q: trimmed } : {});
  };

  return (
    <PageWrapper>
      <div className="noire-search-page">
        <Container fluid="xl" className="pt-4 pb-5">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Search' }]} />

          <div className="noire-search-page__head">
            <h1 className="section-heading mb-3">Search NOIRE</h1>
            <SearchBar value={query} onChange={setQuery} onSubmit={handleSubmit} />
            <p className="font-mono-meta text-muted-noire mt-3">
              {initialQuery
                ? `${results.length} results for "${initialQuery}"`
                : `Showing all ${results.length} pieces`}
            </p>
          </div>

          {!loading && results.length === 0 ? (
            <EmptyState
              icon={<BsSearch />}
              title="No matching pieces found"
              description={`We couldn't find anything matching "${initialQuery}". Try searching for coat, hoodie, blazer, trousers, or bag.`}
              actionLabel="Browse All"
              actionTo="/shop"
            />
          ) : (
            <ProductGrid products={results} loading={loading} />
          )}
        </Container>
      </div>
    </PageWrapper>
  );
};
