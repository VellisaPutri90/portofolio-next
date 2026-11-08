import Link from "next/link";
import Hero from "@/components/Hero";
import ProyekCard from "@/components/ProyekCard";
import SkillCard from "@/components/SkillCard";
import { proyek } from "@/data/proyek";

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan Github", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

const study = [
  { day: "Senin", time:"19.00-21.00", activity:"Membaca ulang modul" },
  { day: "Selasa", time:"19.00-20.00", activity:"Mengerjakan tugas praktik"},
  { day: "Rabu", time:"19.00-21.00", activity:"Merekam video dan menulis laporan"}
]

export default function Home() {

  const proyekTerbaru = proyek.slice(0, 3);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Hero 
      nama="Vellisa Putri"
      tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <section className="mt-10 textutama bg-white dark:bg-gray-800 bg-latar dark:bg-gray-900 rounded-xl rounded-full border-gray-300 dark:border-gray-600 shadow-sm p-5">
        <h2 className="mb-4 text-2xl font-bold textutama">Keahlian</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard key={skill.nama} nama={skill.nama} level={skill.level} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-utama dark:text-sky-200">Proyek Terbaru</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {proyekTerbaru.map((item) => (
            <ProyekCard key={item.slug} proyek={item} />
          ))}
        </div>
        <Link href="/proyek" className="mt-6 inline-block rounded-lg bg-utama px-5 py-2 font-semibold text-white hover:bg-aksen">
        Lihat Semua Proyek
        </Link>
      </section>
    </main>
  );
}