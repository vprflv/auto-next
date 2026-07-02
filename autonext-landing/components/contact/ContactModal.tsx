'use client';

import { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import * as Select from '@radix-ui/react-select';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'; // ← путь подправь

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultPlan?: string;
}

export default function ContactModal({
                                         isOpen,
                                         onClose,
                                         defaultPlan = "Оптимальный"
                                     }: ContactModalProps) {

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        plan: defaultPlan,
        message: ''
    });

    // Блокировка скролла body
    useBodyScrollLock(isOpen);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Заявка отправлена:', formData);
        alert('Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div
                className="bg-[#0a1428] text-white rounded-3xl max-w-lg w-full overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Заголовок */}
                <div className="flex justify-between items-center border-b border-white/10 px-8 py-6">
                    <h3 className="text-2xl font-semibold">Оставить заявку</h3>
                    <button
                        onClick={onClose}
                        className="text-zinc-400 hover:text-[#5e99d6] transition-colors"
                    >
                        <X size={28} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {/* Поля формы без изменений */}
                    <div>
                        <label className="block text-sm mb-2 text-zinc-400">Имя / Компания</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-zinc-900 border border-[#5e99d6]/30 rounded-2xl px-6 py-4 focus:border-[#5e99d6] focus:bg-[#0a2052] outline-none transition"
                            placeholder="Иван Иванов"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm mb-2 text-zinc-400">Телефон</label>
                            <input
                                type="tel"
                                required
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full bg-zinc-900 border border-[#5e99d6]/30 rounded-2xl px-6 py-4 focus:border-[#5e99d6] focus:bg-[#0a2052] outline-none transition"
                                placeholder="+7 (___) ___-__-__"
                            />
                        </div>
                        <div>
                            <label className="block text-sm mb-2 text-zinc-400">Email</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-zinc-900 border border-[#5e99d6]/30 rounded-2xl px-6 py-4 focus:border-[#5e99d6] focus:bg-[#0a2052] outline-none transition"
                                placeholder="your@email.com"
                            />
                        </div>
                    </div>

                    {/* Select */}
                    <div>
                        <label className="block text-sm mb-2 text-zinc-400">Тариф</label>
                        <Select.Root
                            value={formData.plan}
                            onValueChange={(value) => setFormData(prev => ({ ...prev, plan: value }))}
                        >
                            <Select.Trigger
                                className="w-full bg-zinc-900 border border-[#5e99d6]/30 rounded-2xl px-6 py-4 flex items-center justify-between focus:outline-none focus:border-[#5e99d6] hover:border-[#5e99d6] transition-all text-white"
                            >
                                <Select.Value placeholder="Выберите тариф" />
                                <Select.Icon>
                                    <ChevronDown className="w-5 h-5 text-zinc-400" />
                                </Select.Icon>
                            </Select.Trigger>

                            <Select.Portal>
                                <Select.Content
                                    className="bg-zinc-900 border border-zinc-700 rounded-2xl overflow-hidden shadow-2xl z-[200]"
                                    position="popper"
                                    sideOffset={8}
                                >
                                    <Select.Viewport className="p-2">
                                        <Select.Item
                                            value="Старт"
                                            className="flex items-center px-6 py-3 text-white hover:bg-zinc-800 rounded-xl cursor-pointer outline-none data-[highlighted]:bg-zinc-800"
                                        >
                                            <Select.ItemText>Старт — 180 000 ₽</Select.ItemText>
                                        </Select.Item>

                                        <Select.Item
                                            value="Оптимальный"
                                            className="flex items-center px-6 py-3 text-white hover:bg-zinc-800 rounded-xl cursor-pointer outline-none data-[highlighted]:bg-zinc-800"
                                        >
                                            <Select.ItemText>Оптимальный — 320 000 ₽</Select.ItemText>
                                        </Select.Item>

                                        <Select.Item
                                            value="Премиум"
                                            className="flex items-center px-6 py-3 text-white hover:bg-zinc-800 rounded-xl cursor-pointer outline-none data-[highlighted]:bg-zinc-800"
                                        >
                                            <Select.ItemText>Премиум — 550 000 ₽</Select.ItemText>
                                        </Select.Item>
                                    </Select.Viewport>
                                </Select.Content>
                            </Select.Portal>
                        </Select.Root>
                    </div>

                    <div>
                        <label className="block text-sm mb-2 text-zinc-400">Сообщение (необязательно)</label>
                        <textarea
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            rows={4}
                            className="w-full bg-zinc-900 border border-[#5e99d6]/30 rounded-3xl px-6 py-4 focus:border-[#5e99d6] focus:bg-[#0a2052] outline-none resize-y"
                            placeholder="Расскажите немного о вашем проекте..."
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#5e99d6] hover:bg-[#7ab3ff] py-5 rounded-2xl font-semibold text-lg transition text-[#0a1428]"
                    >
                        Отправить заявку
                    </button>
                </form>
            </div>
        </div>
    );
}