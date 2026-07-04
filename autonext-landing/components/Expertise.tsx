export default function Expertise() {
    return (
        <section className="py-24" style={{ backgroundColor: '#0a2052' }}>
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl font-bold tracking-tight mb-8 text-white">
                            Опыт изнутри ниши
                        </h2>

                        <div className="space-y-6 text-lg text-zinc-300">
                            <p>Мы специализируемся только на автобизнесе — делаем интернет-магазины запчастей, сайты автосервисов и B2B-решения.</p>
                            <p>Я и небольшая команда проверенных независимых разработчиков создаём быстрые, удобные и продающие проекты, которые реально приносят результат.</p>
                        </div>

                    </div>

                    {/* Правая карточка */}
                    <div className="bg-white/10 border border-white/20 rounded-3xl p-10 backdrop-blur-sm">
                        <h3 className="font-semibold mb-6 text-xl text-white">
                            Что мы понимаем лучше других:
                        </h3>
                        <ul className="space-y-4 text-zinc-300">
                            {[
                                "Работу с большими каталогами (десятки тысяч товаров)",
                                "Интеграцию с системами поставщиков",
                                "Особенности SEO в высокочастотной нише",
                                "Мобильный трафик (более 70% заказов)",
                                "B2B-функционал для оптовиков"
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3">
                                    <span className="text-[#5e99d6] mt-1 text-xl leading-none">•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}