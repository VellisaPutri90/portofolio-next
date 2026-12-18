import Link from "next/link";
import Hero from "@/components/Hero";
import ProyekCard from "@/components/ProyekCard";
import SkillCard from "@/components/SkillCard";
import { buttonVariants } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan Github", level: "Mahir" },
  { nama: "desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

const study = [
  { day: "Senin", time: "19.00-21.00", activity: "Membaca ulang modul" },
  { day: "Selasa", time: "19.00-20.00", activity: "Mengerjakan tugas praktik" },
  { day: "Rabu", time: "19.00-21.00", activity: "Merekam video dan menulis laporan" },
];

export default async function Home() {
  const { data: skill } = await supabase
    .from("skills")
    .select("*")
    .order("id");

  const { data: proyekTerbaru } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Hero
        nama="Vellisa Putri"
        tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <section className="mt-10 bg-card rounded-xl border-input shadow-sm p-5">
        <h2 className="mb-4 text-2xl font-bold text-primary">Keahlian</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard key={skill.nama} nama={skill.nama} level={skill.level} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-primary">Proyek Terbaru</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {proyekTerbaru &&
            proyekTerbaru.map((item) => (
              <ProyekCard key={item.slug} proyek={item} />
            ))}
        </div>
        <Link href="/proyek" className={buttonVariants({ size: "lg", className: "mt-6" })}>
          Lihat Semua Proyek
        </Link>
      </section>
    </main>
  );
}