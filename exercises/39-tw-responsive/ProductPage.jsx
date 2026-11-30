// TODO: make this page responsive with Tailwind breakpoints (see README.md).

const PRODUCTS = [
  { id: 1, name: 'Linen shirt', price: '$58' },
  { id: 2, name: 'Canvas tote', price: '$24' },
  { id: 3, name: 'Wool beanie', price: '$32' },
  { id: 4, name: 'Field jacket', price: '$140' },
  { id: 5, name: 'Chino shorts', price: '$46' },
  { id: 6, name: 'Merino socks', price: '$18' },
];

export default function ProductPage({ products = PRODUCTS }) {
  return (
    <div data-testid="page">
      <header>
        <strong>Acme</strong>
        <nav aria-label="Main">
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button type="button">Menu</button>
      </header>

      <h1>New arrivals</h1>

      <ul aria-label="Products">
        {products.map((p) => (
          <li key={p.id}>
            <div data-testid="image" aria-hidden="true" />
            <h2>{p.name}</h2>
            <p>{p.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
