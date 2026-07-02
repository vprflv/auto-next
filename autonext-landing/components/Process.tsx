import { CheckCircle } from 'lucide-react';
import {steps} from "@/config/process";

export default function Process() {

    return (
        <section id="process" className="py-24 bg-[#0a1428] text-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold tracking-tight mb-4 text-white">
                        Как мы работаем
                    </h2>
                    <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
                        Прозрачный процесс от первого звонка до запуска магазина за 6–8 недель
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        {/* Вертикальная линия */}
                        <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-zinc-700 hidden md:block" />

                        {steps.map((step, index) => (
                            <div key={index} className="relative flex gap-10 mb-16 last:mb-0">
                                {/* Номер */}
                                <div className="w-16 h-16 shrink-0 rounded-2xl bg-zinc-900 border border-zinc-700 flex items-center justify-center font-mono text-2xl font-bold text-[#5e99d6] z-10">
                                    {step.number}
                                </div>

                                <div className="pt-3">
                                    <h3 className="text-2xl font-semibold mb-3 text-white">{step.title}</h3>
                                    <p className="text-zinc-300 text-lg leading-relaxed">{step.desc}</p>
                                </div>

                                {/* Галочка */}
                                <div className="hidden md:block absolute left-8 top-7 text-green-500">
                                    <CheckCircle size={20} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-16 text-sm text-zinc-400">
                    Средний срок запуска магазина — <span className="font-medium text-white">6–8 недель</span>
                </div>
            </div>
        </section>
    );
}