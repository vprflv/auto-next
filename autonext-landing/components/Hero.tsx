import { ArrowRight, CheckCircle } from 'lucide-react';

export default function Hero() {
    return (
        <section className="pt-40 pb-20 px-6 bg-[#0a2052]">
            <div className="max-w-5xl  mx-auto text-center">
                <div className="inline-flex items-center gap-2 bg-[#1a68dd] text-white rounded-full px-5 py-2 text-sm font-medium mb-8">
                    Специализируемся на интернет-магазинах автозапчастей
                </div>

                <h1 className="text-6xl pt-10  text-white md:text-7xl font-bold tracking-tighter leading-[1.1] mb-8">
                    Делаем сайты <br /> <span className={"text-[#1a68dd]"}> которые реально продают </span>
                </h1>


                <div className="flex flex-col pt-5 sm:flex-row gap-4 justify-center items-center">
                    <a
                        href="#contact"
                        className="px-10 py-4 bg-[#1a68dd] hover:bg-[#528edd] text-white text-lg font-semibold rounded-2xl flex items-center gap-3 transition"
                    >
                        Запустить магазин <ArrowRight className="w-6 h-6" />
                    </a>



                    <a
                        href="#cases"
                        className="px-10 py-4 border border-[#528edd] text-white text-lg font-medium rounded-2xl transition-all duration-300
             hover:border-[#528edd] hover:shadow-[0_0_5px_#528edd] hover:bg-[#528edd]/10 active:scale-95"
                    >
                        Посмотреть кейсы →
                    </a>


                </div>

                <p className="text-2xl pt-10 text-white max-w-3xl mx-auto mb-10">
                    Создаём современные, быстрые и продающие сайты на Next.js
                </p>

                <div className="mt-16 flex flex-wrap justify-center gap-x-10 gap-y-4 text-sm text-zinc-500">
                    <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-[#5e99d6]" /> Быстрая загрузка</div>
                    <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-[#5e99d6]" /> Удобный подбор по авто</div>
                    <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-[#5e99d6]" /> SEO с первого дня</div>
                    <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-[#5e99d6]" /> Мобильная версия</div>
                </div>
            </div>
        </section>
    );
}