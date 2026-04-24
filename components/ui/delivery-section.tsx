const deliveryItems = [
  {
    icon: "/iconos/magazin.png",
    title: "Самовывоз из ресторана",
    description: "Заберите заказ самостоятельно в удобное для вас время.",
  },
  {
    icon: "/iconos/gruzovikbez.png",
    title: "Быстрое оформление",
    description: "Подтверждаем заказ и передаем его на кухню без лишних ожиданий.",
  },
  {
    icon: "/iconos/comp.png",
    title: "Удобный заказ онлайн",
    description: "Оформляйте доставку на сайте за пару минут с любого устройства.",
  },
  {
    icon: "/iconos/gruzovik.png",
    title: "Доставка по городу",
    description: "Курьер привезет заказ горячим и точно к указанному времени.",
  },
];

export function DeliverySection() {
  return (
    <section className="rounded-[36px] bg-[#dfeaf6] px-5 py-12 sm:px-8 lg:px-12">
      <h2 className="mb-12 text-center text-3xl font-bold text-amber-400 sm:text-4xl">
        Оплата и доставка
      </h2>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {deliveryItems.map((item) => (
          <article
            key={item.title}
            className="relative rounded-[26px] bg-white px-6 pb-6 pt-10 text-center shadow-sm"
          >
            <div className="absolute left-1/2 top-0 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-sm">
              <img
                src={item.icon}
                alt={item.title}
                className="h-9 w-9 object-contain"
              />
            </div>

            <h3 className="mb-3 text-lg font-bold text-zinc-800">{item.title}</h3>
            <p className="text-sm leading-6 text-zinc-600">{item.description}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 overflow-hidden rounded-[28px] border border-white/60 bg-white/60 p-2 shadow-sm">
        <iframe
          title="Карта Москвы"
          src="https://maps.google.com/maps?q=Moscow%20city%20center&t=&z=11&ie=UTF8&iwloc=&output=embed"
          className="h-[320px] w-full rounded-[22px] border-0 md:h-[420px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
