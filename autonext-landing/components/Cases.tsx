export default function Cases() {
    return (
        <section id="cases" className="py-24" style={{ backgroundColor: '#d0d1d6' }}>
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold tracking-tight text-[#0a2052]">
                        Последние проекты
                    </h2>
                    <p className="text-zinc-700 mt-3">Реальные магазины автозапчастей, которые мы запустили</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="group bg-white border border-[#b8b9c0] rounded-3xl overflow-hidden hover:shadow-2xl transition">
                        <div className="h-80 bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center text-7xl">🛠️</div>
                        <div className="p-8">
                            <h3 className="font-semibold text-2xl mb-2 text-[#0a2052]">
                                Магазин запчастей для коммерческого транспорта
                            </h3>
                            <p className="text-[#e30613] font-medium">+67% к заявкам за 4 месяца</p>
                        </div>
                    </div>

                    <div className="group bg-white border border-[#b8b9c0] rounded-3xl overflow-hidden hover:shadow-2xl transition">
                        <div className="h-80 bg-gradient-to-br from-amber-900 to-red-950 flex items-center justify-center text-7xl">🚗</div>
                        <div className="p-8">
                            <h3 className="font-semibold text-2xl mb-2 text-[#0a2052]">
                                Премиум аксессуары для японских авто
                            </h3>
                            <p className="text-[#e30613] font-medium">Современный дизайн + высокая конверсия</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}