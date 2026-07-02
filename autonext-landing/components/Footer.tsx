export default function Footer() {
    return (
        <footer className="bg-[#0a1428] text-zinc-400 py-16 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center">
                    <p className="text-sm text-zinc-300">
                        Специализированная команда по разработке<br />
                        интернет-магазинов автозапчастей на Next.js
                    </p>
                    <p className="text-xs mt-6 text-zinc-500">
                        © {new Date().getFullYear()} AutoNext Studio. Все права защищены.
                    </p>
                </div>
            </div>
        </footer>
    );
}