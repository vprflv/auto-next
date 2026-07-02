'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
    const faqs = [
        {
            question: "Сколько времени занимает разработка магазина?",
            answer: "В среднем от 6 до 8 недель в зависимости от объёма каталога и сложности интеграций. Небольшой магазин можно запустить за 4–5 недель."
        },
        {
            question: "Можно ли интегрировать сайт с 1С или МойСклад?",
            answer: "Да, мы регулярно делаем такие интеграции. Остатки, цены и заказы могут синхронизироваться автоматически."
        },
        {
            question: "Работаете ли вы с поставщиками запчастей (ZZAP, Автодок и т.д.)?",
            answer: "Да. У нас есть опыт интеграции с основными системами поставщиков. Можем настроить автоматический импорт товаров и остатков."
        },
        {
            question: "Будет ли сайт хорошо работать на телефонах?",
            answer: "100% адаптивный дизайн. Более 70% посетителей интернет-магазинов автозапчастей заходят именно с мобильных устройств."
        },
        {
            question: "Нужен ли мне хостинг и домен?",
            answer: "Мы помогаем с выбором и настройкой. Рекомендуем Vercel (для максимальной скорости) или российские хостинги. Домен обычно регистрируется отдельно."
        },
        {
            question: "Что входит в поддержку после запуска?",
            answer: "В пакет «Оптимальный» и выше входит 30 дней бесплатной технической поддержки. Дальше можно заключить договор на абонентское обслуживание."
        },
        {
            question: "Можно ли оплатить разработку в рассрочку?",
            answer: "Да, возможна оплата в 2–3 этапа (например: 40% предоплата, 40% после утверждения дизайна, 20% после запуска)."
        }
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 bg-[#0a1428] text-white">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold tracking-tight mb-4 text-white">
                        Часто задаваемые вопросы
                    </h2>
                    <p className="text-zinc-400 text-lg">
                        Если не нашли ответ — напишите нам
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-[#5e99d6] bg-[#0f1f38] rounded-3xl overflow-hidden transition-all hover:border-[#7eb8f0]"
                        >
                            <button
                                onClick={() => toggle(index)}
                                className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-[#1a2b4a] transition-all"
                            >
                                <span className="font-medium text-lg pr-8 text-white">
                                    {faq.question}
                                </span>
                                <ChevronDown
                                    className={`w-6 h-6 text-[#5e99d6] transition-transform flex-shrink-0 ${
                                        openIndex === index ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>

                            <div
                                className={`px-8 overflow-hidden transition-all duration-300 ${
                                    openIndex === index ? 'max-h-40 pb-6' : 'max-h-0'
                                }`}
                            >
                                <p className="text-zinc-300 leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}