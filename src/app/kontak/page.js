import FormKontak from "@/components/FormKontak";

export const metadata = {
    title: "Kontak",
    description: "Hubungi Vellisa Putri.",
};

export default function Kontak() {
    return (
        <main className="mx-auto max-w-5xl px-4 py-10">
            <h1 className="text-3xl font-bold text-utama dark:text-sky-200 md:text-4xl">Kontak Saya</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Punya pertanyaan atau ingin bekerja sama? Isi form berikut.</p>
            
            <div className="mt-8 grid gap-8 md:grid-cols-3 md:items-stretch">
                
                <section className="bg-white dark:bg-gray-800 p-6 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm md:col-span-2">
                    <FormKontak />
                </section>

                <aside className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm space-y-4 flex flex-col">
                    <h2 className="text-xl font-bold text-utama dark:text-sky-200">Temukan saya di</h2>
                    <div className="space-y-3">
                        <div>
                            <a href="https://github.com/VellisaPutri90" target="_blank" rel="noopener noreferrer" className="text-sm text-red-600 hover:underline">
                                GitHub
                            </a>
                        </div>
                        <div>
                            <a href="mailto:vellisaputri30@gmail.com" className="text-sm text-red-600 hover:underline">
                                vellisaputri30@gmail.com
                            </a>
                        </div>
                    </div>
                </aside>

            </div>
        </main>
    );
}