'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

interface SimpleFormModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SimpleFormModal({ isOpen, onClose }: SimpleFormModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full mx-auto overflow-hidden">
                {/* Шапка */}
                <div className="flex justify-between items-center border-b p-6">
                    <h3 className="text-2xl font-semibold text-[#5e99d6]">Оставить заявку</h3>
                    <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600">
                        <X size={28} className={"hover:text-[#5e99d6]"} />
                    </button>
                </div>

                {/* Подсказка */}
                <div className="px-8 pt-6 pb-4 bg-zinc-50 border-b">
                    <p className="text-sm text-zinc-600 leading-relaxed">
                        Заявка чтобы просто получить консультацию и обратную связь по задуманному вами проекту.
                        Напишите в свободной форме какой проект вас интересует и укажите ваш email — мы ответим вам в течение дня.
                    </p>
                </div>

                {/* Форма */}
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">Имя</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-5 py-3 border border-zinc-300 rounded-2xl focus:outline-none focus:border-[#5e99d6]"
                            placeholder="Иван Иванов"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">Email</label>
                        <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-5 py-3 border border-zinc-300 rounded-2xl focus:outline-none focus:border-[#5e99d6]"
                            placeholder="your@email.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">Описание проекта</label>
                        <textarea
                            required
                            rows={5}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-5 py-4 border border-zinc-300 rounded-3xl focus:outline-none focus:border-[#5e99d6]"
                            placeholder="Хочу интернет-магазин автозапчастей на 8000 товаров с интеграцией 1С..."
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-[#0a2052] hover:bg-[#0a2052]/90 text-white font-semibold rounded-2xl transition"
                    >
                        Отправить заявку
                    </button>
                </form>
            </div>
        </div>
    );
}