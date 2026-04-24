type ProductCardProps = {
  product: {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
  };
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group text-left">
      <div className="relative mx-auto mb-4 flex justify-center">
        <img
          src={`/products/${product.image}`}
          alt={product.name}
          className="h-44 w-44 rounded-full object-cover shadow-md transition duration-300 group-hover:scale-105"
        />
        <span className="absolute right-6 top-2 rounded-full bg-rose-500 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow">
          new
        </span>
      </div>

      <div className="space-y-2">
        <h2 className="text-[26px] font-extrabold leading-7 text-[#3f3d56]">
          {product.name}
        </h2>

        <p className="max-w-[240px] text-sm leading-5 text-zinc-500">
          {product.description}
        </p>

        <div className="flex items-center gap-4 pt-1">
          <span className="text-2xl font-extrabold text-[#3f3d56]">
            от {product.price.toLocaleString("ru-RU")} ₽
          </span>

          <button className="rounded-xl bg-[#e5b23c] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#d6a52e]">
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}