'use client';

import Link from 'next/link';
import Image from 'next/image';
import SimpleFormModal from "@/components/contact/SimpleFormModal";
import {plans} from "@/config/pricing";
import {useState} from "react";


interface NavProps {
    openModal: () => void;
}

export default function Nav({ openModal }: NavProps) {


    return (
        <nav className="fixed top-0 w-full border-b bg-white/90 backdrop-blur-md z-50">
            <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
                {/* Логотип с управлением размером через класс */}
                <Link href="/" className="flex items-center">
                    <Image
                        src="/logo.png"
                        alt="AutoNext Studio"
                        width={300}
                        height={100}
                        priority
                        className="h-14 w-auto scale-250 transition-transform duration-200"
                    />
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#0a2052]">
                    <Link href="#benefits" className="hover:text-[#5e99d6] transition">Преимущества</Link>
                    <Link href="#cases" className="hover:text-[#5e99d6] transition">Кейсы</Link>
                    <Link href="#process" className="hover:text-[#5e99d6] transition">Как мы работаем</Link>
                    <Link href="#prices" className="hover:text-[#5e99d6] transition">Цены</Link>
                </div>

                <button
                    onClick={openModal}
                    className="px-7 py-3 bg-transparent
             text-[#0a2052] font-semibold rounded-2xl
             transition-all duration-300 text-sm
             shadow-[0_0_5px_#5e99d6] hover:shadow-[0_0_10px_#5e99d6,0_0_10px_#5e99d6]
             hover:border-[#5e99d6] hover:text-[#5e99d6]"
                >
                    Оставить заявку
                </button>
            </div>
        </nav>
    );
}