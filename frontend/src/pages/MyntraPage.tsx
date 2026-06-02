import { useMemo } from 'react';
import {
  filterMyntraProducts,
  MYNTRA_FILTERS,
  MYNTRA_PRODUCTS,
} from '../data/myntraProducts';
import { formatInr } from '../utils/formatInr';
import { AdjustmentsIcon, SearchIcon } from '../components/icons/SearchIcons';
import { useAlterEgo } from '../context/AlterEgoContext';
import type { MyntraCategory } from '../data/myntraProducts';

export function MyntraPage() {
  const { activeFilter, setActiveFilter } = useAlterEgo();

  const visibleProducts = useMemo(
    () =>
      filterMyntraProducts(
        MYNTRA_PRODUCTS,
        activeFilter as MyntraCategory,
      ),
    [activeFilter],
  );

  return (
    <div className="screen active">
      <div className="m-header">
        <div className="m-logo">Myntra</div>
        <div className="m-tagline">India&apos;s Fashion Expert</div>
        <div className="m-search">
          <SearchIcon />
          <input type="text" placeholder="Search for brands, products..." readOnly />
          <AdjustmentsIcon />
        </div>
      </div>
      <div className="m-filters">
        {MYNTRA_FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`m-filter-chip${activeFilter === filter ? ' active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="m-grid">
        {visibleProducts.length === 0 ? (
          <p className="m-empty-filter">No products in this category</p>
        ) : (
          visibleProducts.map((product) => (
            <div key={product.name} className="m-card">
              <div className="m-card-img" style={{ background: product.bg }}>
                {product.emoji}
              </div>
              <div className="m-card-brand">{product.brand}</div>
              <div className="m-card-name">{product.name}</div>
              <div className="m-card-price">{formatInr(product.price)}</div>
              <div className="m-card-off">{product.off}</div>
            </div>
          ))
        )}
      </div>
      <div className="m-fatigue">
        <div className="m-fatigue-emoji">😵</div>
        <div className="m-fatigue-text">
          <strong>Decision fatigue in progress.</strong>
          <br />
          18 products opened · Cart abandoned · Session ending.
        </div>
      </div>
    </div>
  );
}
