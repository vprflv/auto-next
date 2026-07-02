import {benefits} from "@/config/benefits";


export default function Benefits() {


    return (
        <section id="benefits" className="py-24" style={{ backgroundColor: '#d0d1d6' }}>
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold tracking-tight mb-4 text-[#0a2052]">
                        Почему магазины выбирают нас
                    </h2>
                    <p className="text-xl text-zinc-700">
                        Мы не универсальная студия. Делаем только сайты и магазины для автозапчастей.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, i) => {
                        const Icon = benefit.icon;
                        return (
                            <div
                                key={i}
                                className="bg-white border border-[#b8b9c0] rounded-3xl p-10
                           hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="w-14 h-14 bg-[#0a2052] text-white rounded-2xl flex items-center justify-center mb-8">
                                    <Icon size={32} />
                                </div>
                                <h3 className="text-2xl font-semibold mb-4 text-[#0a2052]">
                                    {benefit.title}
                                </h3>
                                <p className="text-zinc-700 leading-relaxed">
                                    {benefit.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}