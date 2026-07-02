import { ArrowRight, Phone, Mail } from 'lucide-react';

export default function FinalCTA() {
    return (
        <section className="py-24 bg-white text-zinc-900 border-t border-zinc-100">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-5xl font-bold tracking-tight mb-6 text-zinc-900">
                    Готовы запустить<br />продающий магазин?
                </h2>

                <p className="text-2xl text-zinc-600 mb-10 max-w-2xl mx-auto">
                    Напишите нам сегодня — ответим в течение рабочего дня и обсудим ваш проект
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                    <a
                        href="https://wa.me/79001234567" // ← Замени на свой номер
                        target="_blank"
                        className="group px-10 py-5 bg-[#0a2052] text-white rounded-2xl font-semibold text-xl flex items-center gap-3 hover:bg-[#5e99d6] hover:text-white transition-all"
                    >
                        Написать в WhatsApp
                        <ArrowRight className="group-hover:translate-x-1 transition" />
                    </a>

                    <a
                        href="tel:+79001234567"
                        className="px-10 py-5 border border-zinc-300 hover:bg-zinc-100 rounded-2xl font-medium text-xl flex items-center gap-3 transition"
                    >
                        <Phone className="w-6 h-6" />
                        Позвонить
                    </a>
                </div>

                <div className="flex justify-center gap-8 text-sm text-zinc-500">
                    <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        hello@autonext.ru
                    </div>
                    <div>Работаем по всей России</div>
                </div>
            </div>
        </section>
    );
}