'use client';

export default function ProjectInfo() {
    return (
        <div className="min-h-screen bg-zinc-950 text-white py-12 px-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-10 text-center">AutoNext Studio — Полная информация по проекту</h1>

                {/* 1. Общее описание */}
                <section className="mb-16">
                    <h2 className="text-2xl font-semibold mb-4 text-[#5e99d6]">1. Что из себя представляет проект</h2>
                    <p className="text-zinc-300 leading-relaxed">
                        Landing page для AutoNext Studio — узкоспециализированной команды, которая делает интернет-магазины и сайты
                        <strong>исключительно для автобизнеса</strong> (автозапчасти, автосервисы, оптовая торговля).
                    </p>
                </section>

                {/* 2. Легенда и позиционирование */}
                <section className="mb-16">
                    <h2 className="text-2xl font-semibold mb-4 text-[#5e99d6]">2. Легенда и позиционирование</h2>
                    <ul className="space-y-3 text-zinc-300">
                        <li>• Не большая студия, а независимая команда индивидуальных разработчиков</li>
                        <li>• Основной разработчик — я (самозанятый)</li>
                        <li>• При необходимости подключаются проверенные фрилансеры (тоже самозанятые)</li>
                        <li>• Главное преимущество — работа <strong>без предоплаты</strong>. Оплата только после сдачи и одобрения проекта.</li>
                    </ul>
                </section>

                {/* 3. Задачи проекта */}
                <section className="mb-16">
                    <h2 className="text-2xl font-semibold mb-4 text-[#5e99d6]">3. Задачи проекта</h2>
                    <ul className="list-disc list-inside space-y-2 text-zinc-300">
                        <li>Привлечь владельцев автобизнеса и закрывать их на заявку</li>
                        <li>Снизить риски клиента (главный акцент — без предоплаты)</li>
                        <li>Подчеркнуть глубокую экспертизу в нише автозапчастей</li>
                        <li>Выглядеть профессионально, но не как большая бездушная студия</li>
                    </ul>
                </section>

                {/* 4. Стек */}
                <section className="mb-16">
                    <h2 className="text-2xl font-semibold mb-4 text-[#5e99d6]">4. Стек технологий</h2>
                    <p className="text-zinc-300">
                        Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Radix UI
                    </p>
                </section>

                {/* 5. Основные секции */}
                <section className="mb-16">
                    <h2 className="text-2xl font-semibold mb-4 text-[#5e99d6]">5. Основные секции сайта</h2>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-zinc-300">
                        <li>• Nav</li>
                        <li>• Hero</li>
                        <li>• Benefits («Почему выбирают нас»)</li>
                        <li>• Expertise («Опыт изнутри ниши»)</li>
                        <li>• Cases</li>
                        <li>• Process</li>
                        <li>• Pricing</li>
                        <li>• FAQ</li>
                        <li>• FinalCTA</li>
                        <li>• Footer</li>
                        <li>• ContactModal (с выбором тарифа)</li>
                        <li>• SimpleFormModal</li>
                    </ul>
                </section>

                {/* 6. Цветовая схема */}
                <section className="mb-16">
                    <h2 className="text-2xl font-semibold mb-4 text-[#5e99d6]">6. Цветовая схема</h2>
                    <div className="flex gap-6 text-sm">
                        <div>#d0d1d6 — основной светлый фон</div>
                        <div>#0a2052 — тёмно-синий акцент</div>
                        <div>#5e99d6 — светло-синий акцент</div>
                    </div>
                </section>

                {/* 7. Важные принципы */}
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-[#5e99d6]">7. Важные принципы работы</h2>
                    <ul className="space-y-3 text-zinc-300">
                        <li>• Работаем без предоплаты. Оплата только после сдачи и утверждения сайта.</li>
                        <li>• До полной оплаты сайт находится на нашем хостинге (в случае отказа — остаётся у нас).</li>
                        <li>• Честность и прозрачность с клиентом.</li>
                        <li>• Только автобизнес — никакой универсальности.</li>
                    </ul>
                </section>
            </div>
        </div>
    );
}