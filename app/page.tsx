import { BannerSlider } from "@/components/ui/banner-slider";
import { DeliverySection } from "@/components/ui/delivery-section";
import { Pagination } from "@/components/ui/pagination";
import { ProductCard } from "@/components/ui/product-card";
import { PromotionsSection } from "@/components/ui/promotions-section";
import { SiteFooter } from "@/components/ui/site-footer";
import { getProducts } from "@/db/queries";

type HomePageProps = {
  searchParams: Promise<{ page?: string }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const currentPage = Math.max(1, Number(params.page) || 1);

  const { items, totalPages } = await getProducts(currentPage, 4);
  const featuredItems = items.slice(0, 5);
  const navItems = [
    "Пицца",
    "Паста",
    "Супы",
    "Салаты",
    "Напитки",
    "Десерты",
    "Бакалея",
    "Антипасти",
    "Акции",
    "Комбо",
    "Контакты",
    "Войти",
  ];

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 lg:px-8">
        <section className="mb-8">
          <div className="mb-4 rounded-[30px] border border-zinc-200 bg-white px-5 py-4 shadow-sm sm:px-6">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
                    <img
                      src="/iconos/logosaita.png"
                      alt="Fibo pasta bar"
                      className="h-auto w-[44px]"
                    />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[16px] font-semibold leading-none sm:text-[18px]">
                      <span>Доставка пасты</span>
                      <span className="text-amber-400">Москва</span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-zinc-700">
                      <span className="flex items-center gap-1">
                        <span className="text-amber-400">@</span>
                        Яндекс еда
                      </span>
                      <span>• 4.8 ★</span>
                      <span>Время доставки</span>
                      <span className="text-zinc-900">• от 31 мин</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 lg:justify-end">
                  <button className="rounded-full bg-zinc-100 px-7 py-3 text-sm font-semibold text-zinc-500 transition hover:bg-zinc-200">
                    Заказать звонок
                  </button>
                  <span className="text-[22px] font-extrabold tracking-[0.01em] text-amber-400">
                    8 499 391-84-49
                  </span>
                </div>
              </div>

              <nav className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-zinc-100 pt-4 text-[16px] font-medium text-zinc-900">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className={`transition hover:text-amber-400 ${
                      item === "Войти" ? "text-zinc-500" : ""
                    }`}
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <BannerSlider />
        </section>

        <section className="mb-10">
          <h2 className="mb-5 text-2xl font-bold">Новинки</h2>

          <div className="flex gap-6 overflow-x-auto pb-2">
            {featuredItems.map((product) => (
              <div key={product.id} className="min-w-[140px] text-center">
                <img
                  src={`/products/${product.image}`}
                  alt={product.name}
                  className="mx-auto h-20 w-20 rounded-full object-cover shadow-sm"
                />
                <h3 className="mt-3 text-sm font-semibold">{product.name}</h3>
                <p className="mt-1 text-xs font-medium text-amber-500">
                  от {product.price} ₽
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-3xl font-bold text-amber-500">Пицца</h2>

          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} />
        </section>

        <PromotionsSection />
        <DeliverySection />
        <SiteFooter />
      </div>
    </main>
  );
}
