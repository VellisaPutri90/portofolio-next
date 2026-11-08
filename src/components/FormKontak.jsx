"use client";

import { useState } from "react";

const kelasInput = "mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 p-2";

export default function FormKontak() {
    const [nama, setNama] = useState("");
    const [email, setEmail] = useState("");
    const [telepon, setTelepon] = useState("");
    const [keperluan, setKeperluan] = useState("");
    const [pesan, setPesan] = useState("");
    const [error, setError] = useState({});
    const [berhasil, setBerhasil] = useState("");

    function kirim(e) {
        e.preventDefault();
        
        const errorBaru = {};

        if (nama.trim() === "") {
            errorBaru.nama = "Nama wajib diisi.";
        }
        if (!email.includes("@")) {
            errorBaru.email = "Email harus memuat tanda @, contoh: nama@gmail.com";
        }
        if (telepon.length < 10) {
            errorBaru.telepon = "Nomor telepon minimal 10 angka.";
        }
        if (keperluan === "") {
            errorBaru.keperluan = "Pilih salah satu keperluan.";
        }
        if (pesan.trim().length < 10) {
            errorBaru.pesan = "Pesan Minimal 10 karakter.";
        }

        setError(errorBaru);
        setBerhasil(Object.keys(errorBaru).length === 0);
    }

    return (
        <form onSubmit={kirim} noValidate className="space-y-4">
            <div>
                <label htmlFor="nama" className="block font-semibold">
                    Nama lengkap
                </label>
                <input
                    type="text"
                    id="nama"
                    name="nama"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Contoh: Asep Supratman"
                    className={kelasInput}
                />
                {error.nama && <p className="mt-1 text-sm text-red-600 dark:text-red-300">{error.nama}</p>}
            </div>
            
            <div>
                <label htmlFor="email" className="block font-semibold">
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@gmail.com"
                    className={kelasInput}
                />
                {error.email && <p className="mt-1 text-sm text-red-600 dark:text-red-300">{error.email}</p>}
            </div>

            <div>
                <label htmlFor="telepon" className="block font-semibold">
                    Telepon
                </label>
                <input
                    type="text"
                    id="telepon"
                    name="telepon"
                    value={telepon}
                    onChange={(e) => setTelepon(e.target.value)}
                    placeholder="08976543210"
                    className={kelasInput}
                />
                {error.telepon && <p className="mt-1 text-sm text-red-600 dark:text-red-300">{error.telepon}</p>}
            </div>

            <div>
                <label htmlFor="keperluan" className="block font-semibold">
                    Keperluan
                </label>
                <select
                id="keperluan"
                name="keperluan"
                value={keperluan}
                onChange={(event) => {
                    setKeperluan(event.target.value);
                    setError({ ...error, keperluan: "" });
                    setBerhasil("");
                }}
                    aria-invalid={Boolean(error.keperluan)}
                    aria-describedby={error.keperluan ? "error-keperluan" : undefined}
                    className={kelasInput}
                >
                <option value="">Pilih keperluan</option>
                <option value="Punya pertanyaan">Punya pertanyaan</option>
                <option value="kerja-sama">Kerja sama / Proyek</option>
                </select>
                {error.keperluan && (
                <p
                    id="error-keperluan"
                    className="mt-1 text-sm text-red-600 dark:text-red-300"
                    role="alert"
                >
                    {error.keperluan}
                </p>
                )}
            </div>

            <div>
                <label htmlFor="pesan" className="block font-semibold">
                    Pesan
                </label>
                <textarea
                id="pesan"
                name="pesan"
                rows="5"
                placeholder="Tulis pesan anda di sini"
                value={pesan}
                onChange={(e) => {
                    setPesan(e.target.value);
                    setError({...error, pesan: ""});
                    setBerhasil("");
                }}
                className={kelasInput}
                />
                {error.pesan && <p className="mt-1 text-sm text-red-600 dark:text-red-300">{error.pesan}</p>}
            </div>

            {berhasil && (
                <p className="rounded-lg bg-green-100 p-3 text-green-800 dark:bg-green-900 dark:text-green-100">
                    Terima Kasih, {nama}! Pesanmu sudah lolos pemeriksaan.
                </p>
            )}

            <button
                type="submit"
                className="rounded-lg bg-utama px-4 py-2 font-semibold text-white cursor-pointer hover:bg-aksen"
            >
                Kirim Pesan
            </button>

            <p className="text-sm text-gray-500">
                Form ini hanya untuk tujuan pembelajaran dan tidak akan mengirimkan email yang sebenarnya.
            </p>
        </form>
    );
}