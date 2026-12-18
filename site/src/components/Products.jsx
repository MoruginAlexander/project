import { asset } from '../lib/asset';
import { products } from '../data/content';
import { useOpenContactModal } from '../hooks/useOpenContactModal';

export default function Products() {
  const openContactModal = useOpenContactModal();

  return (
    <section className="products" id="collection">
      <div className="container">
        <div className="section-head">
          <div className="section-head__left">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Свежая обжарка
            </p>
            <h2 className="section-title">
              Что забрать<br />
              с собой сегодня
            </h2>
          </div>
          <p className="section-head__lead">
            В меню всегда есть эспрессо-смесь, два фильтр-лота, декаф и что-нибудь холодное.
            Нажмите «Заказать» — поможем выбрать помол и оформим доставку.
          </p>
        </div>

        <div className="products__grid">
          {products.map((product) => (
            <article
              key={product.id}
              className={`product product--${product.id}${product.featured ? ' product--featured' : ''}`}
            >
              <div className="product__media">
                <img
                  src={asset(`media/${product.image}`)}
                  alt={`${product.name} — ${product.kind}`}
                  width="640"
                  height="520"
                />
              </div>
              <div className="product__body">
                <div className="product__top">
                  <span className="product__kind">{product.kind}</span>
                  <span className="product__roast">{product.roast}</span>
                </div>
                <h3 className="product__name">{product.name}</h3>
                <p className="product__desc">{product.description}</p>
                <ul className="product__notes" aria-label="Вкусовые ноты">
                  {product.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
                <div className="product__bottom">
                  <div className="product__price">
                    <strong>{product.price}</strong>
                    <span>{product.weight}</span>
                  </div>
                  <button type="button" className="product__btn" onClick={openContactModal}>
                    Заказать
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
