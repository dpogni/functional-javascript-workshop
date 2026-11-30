// Responsive with Tailwind breakpoints (reference solution). Mobile first:
// unprefixed classes are the phone layout; sm:/md:/lg:/xl: add from that width up.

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
    <div data-testid="page" className="mx-auto max-w-6xl px-4 lg:px-8">
      <header className="flex items-center justify-between py-4">
        <strong>Acme</strong>
        <nav aria-label="Main" className="hidden gap-6 md:flex">
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button type="button" className="md:hidden">
          Menu
        </button>
      </header>

      <h1 className="text-2xl font-bold md:text-3xl">New arrivals</h1>

      <ul
        aria-label="Products"
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4"
      >
        {products.map((p) => (
          <li key={p.id}>
            <div data-testid="image" aria-hidden="true" className="aspect-square rounded-lg bg-slate-200" />
            <h2 className="mt-2 font-medium">{p.name}</h2>
            <p className="text-slate-600">{p.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
