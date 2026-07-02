'use client'

import { Check } from 'lucide-react';
import { useState } from 'react';
import {plans} from "@/config/pricing";

interface PricingProps {
    openModal: () => void;
}


export default function Pricing({ openModal }: PricingProps) {
    const [selectedPlan, setSelectedPlan] = useState<string>("Оптимальный");
    

    const currentPlan = plans.find(p => p.name === selectedPlan);

    return (
        <section id="prices" className="py-24 bg-zinc-50">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold tracking-tight mb-4">Стоимость разработки</h2>
                    <p className="text-xl text-zinc-600">Прозрачные пакеты без скрытых платежей</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {plans.map((plan) => {
                        const isSelected = selectedPlan === plan.name;

                        return (
                            <div
                                key={plan.name}
                                onClick={() => setSelectedPlan(plan.name)}
                                className={`bg-white border-2 rounded-3xl p-10 relative flex flex-col h-full transition-all cursor-pointer hover:shadow-xl ${
                                    isSelected
                                        ? 'border-[#5e99d6 ] shadow-2xl scale-[1.03]'
                                        : 'border-[#0a2052] hover:border-[#0a2052]'
                                }`}
                            >
                                {isSelected && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#5e99d6] text-white text-sm font-medium px-6 py-1 rounded-full">
                                        Выбран
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h3 className="text-2xl font-semibold text-[#5e99d6]">{plan.name}</h3>
                                    <p className="text-zinc-500 mt-1">{plan.description}</p>
                                </div>

                                <div className="mb-10">
                                    <span className="text-5xl font-bold text-[#5e99d6]">{plan.price}</span>
                                    <span className="text-xl text-zinc-500"> {plan.period}</span>
                                </div>

                                <ul className="space-y-4 mb-12 flex-1">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <Check className="w-5 h-5 text-[#5e99d6] mt-0.5 shrink-0" />
                                            <span className="text-zinc-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedPlan(plan.name);
                                    }}
                                    className={`block w-full text-center py-4 rounded-2xl font-semibold transition-all ${
                                        isSelected
                                            ? 'bg-[#5e99d6] text-white hover:bg-[#5e99d6]'
                                            : 'border border-[#0a2052] text-[#0a2052] hover:bg-[#0a2052] hover:text-white'
                                    }`}
                                >
                                    {plan.buttonText}
                                </button>
                            </div>
                        );
                    })}
                </div>

                {/* Кнопка "Отправить заявку" */}
                <div className="mt-16 flex justify-center">
                    <button
                        onClick={openModal}
                        className="bg-[#0a2052] hover:bg-[#0a1a44] text-white font-semibold text-lg px-12 py-5 rounded-2xl transition-all active:scale-95"
                    >
                        Отправить заявку на {selectedPlan} тариф
                    </button>
                </div>

                <div className="text-center mt-8 text-sm text-zinc-500">
                    Цены указаны ориентировочно • Возможна индивидуальная оценка под ваши задачи
                </div>
            </div>
        </section>
    );
}