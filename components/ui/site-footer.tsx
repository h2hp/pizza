export function SiteFooter() {
  return (
    <footer className="mt-12 overflow-hidden bg-white px-8 py-10 sm:px-12 lg:px-24 lg:py-12">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-8 lg:grid-cols-[120px_1fr] lg:items-start">
          <div>
            <img
              src="/iconos/logosaita.png"
              alt="Fibo pasta bar"
              className="h-auto w-[86px]"
            />
          </div>

          <div className="grid gap-8 sm:grid-cols-[1fr_1fr_1fr]">
            <div className="space-y-5">
              <h3 className="text-[15px] font-semibold text-zinc-900">
                Калорийность и состав
              </h3>

              <div className="space-y-3 text-[15px] text-zinc-700">
                <p className="font-medium text-zinc-900">Мы в соцсетях</p>
                <p>ВКонтакте</p>
              </div>
            </div>

            <div className="space-y-5">
              <h3 className="text-[15px] font-semibold text-zinc-900">
                Правовая информация
              </h3>

              <p className="text-[15px] text-zinc-700">Max</p>
            </div>

            <div className="space-y-3 pt-10 text-[15px] text-zinc-700 lg:pt-[38px]">
              <p>Москва ул. Проспект</p>
              <p>Вернадского 86В</p>
            </div>
          </div>

          <p className="text-[14px] text-zinc-700 lg:col-span-2">
            Все права защищены © 2026
          </p>
        </div>

        <div className="relative min-h-[248px]">
          <div className="max-w-[390px]">
            <p className="mb-5 text-[13px] font-bold uppercase tracking-[0.02em] text-zinc-900">
              Остались вопросы? А мы всегда на связи:
            </p>

            <div className="grid grid-cols-[66px_1fr_66px] gap-3">
              <a
                href="#"
                className="flex h-12 items-center justify-center rounded-[12px] border border-zinc-200 bg-white"
              >
                <img src="/iconos/vk.png" alt="VK" className="h-7 w-7" />
              </a>
              <a
                href="#"
                className="flex h-12 items-center justify-center rounded-[12px] border border-zinc-200 bg-white"
              >
                <img src="/iconos/@.png" alt="Email" className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-12 items-center justify-center rounded-[12px] border border-zinc-200 bg-white"
              >
                <img src="/iconos/max.png" alt="Max" className="h-7 w-7" />
              </a>
            </div>

            <button className="mt-3 flex h-12 w-full items-center justify-center rounded-[12px] border border-zinc-200 bg-white text-[14px] font-medium text-zinc-700">
              Написать нам
            </button>

            <p className="mt-8 text-[21px] font-extrabold tracking-[0.01em] text-amber-400 sm:text-[24px]">
              8 499 391-84-49
            </p>

            <button className="mt-3 rounded-full bg-zinc-100 px-8 py-3 text-[13px] font-semibold text-zinc-500">
              Заказать звонок
            </button>
          </div>

          <img
            src="/iconos/logo2.png"
            alt="pizza pasta fibo"
            className="pointer-events-none mt-8 ml-auto h-auto w-[250px] opacity-80 sm:w-[300px] lg:absolute lg:-bottom-7 lg:right-0 lg:mt-0 lg:w-[315px]"
          />
        </div>
      </div>
    </footer>
  );
}
