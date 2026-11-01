export const metadata = {
    title: "Kontak",
    description: "Hubungi Vellisa Putri.",
};

export default function Kontak() {
    return (
        <main className="mx-auto max-w-5xl px-4 py-10">
            <h1 className="text-3xl font-bold text-utama md:text-4xl">Kontak Saya</h1>
            <p className="mt-2 text-gray-600">Punya pertanyaan atau ingin bekerja sama? Isi form berikut.</p>
            
            <div className="mt-8 grid gap-8 md:grid-cols-3 md:item-stretch">
                
                <form className="space-y-4 bg-white p-6 border border-gray-200 rounded-xl shadow-sm md:col-span-2">
                    <div>
                        <label htmlFor="nama" className="block font-semibold">
                            Nama Lengkap
                        </label>
                        <input type="text" id="nama" name="nama" placeholder="Contoh: Abdul Mutoliq" required className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block font-semibold">
                            Email
                        </label>
                        <input type="email" id="email" name="email" placeholder="Contoh: abdulMutoliq@gmail.com" required className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2" />
                    </div>
                    <div>
                        <label htmlFor="nomor" className="block font-semibold">
                            Nomor HP
                        </label>
                        <input type="number" id="nomor" name="nomor" placeholder="Contoh: 08123456789" required className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2" />
                    </div>
                    <div>
                        <label htmlFor="keperluan" className="block font-semibold">
                            Keperluan
                        </label>
                        <select id="keperluan" name="keperluan" defaultValue="" required className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2">
                            <option value="kerja-sama">Kerja Sama / Proyek</option>
                            <option value="pertanyaan-umum">Pertanyaan Umum</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="pesan" className="block font-semibold">
                            Pesan
                        </label>
                        <textarea id="pesan" name="pesan" placeholder="Ketik pesan anda..." required className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2" rows="4"></textarea>
                    </div>
                    <button type="submit" className="rounded-lg bg-utama px-4 py-2 font-semibold text-white cursor-pointer hover:bg-aksen">
                        Kirim Pesan
                    </button>
                    <p className="text-sm text-gray-500">
                        Form ini hanya untuk tujuan pembelajaran dan tidak akan mengirimkan email yang sebenarnya.
                    </p>
                </form>

                <aside className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4 flex flex-col">
                    <h2 className="text-xl font-bold text-utama">Temukan saya di</h2>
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