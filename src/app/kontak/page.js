import FormKontak from "@/components/FormKontak";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
    title: "Kontak",
    description: "Hubungi Vellisa Putri.",
};

export default function Kontak() {
    return (
        <main className="mx-auto max-w-5xl px-4 py-10">
            <h1 className="text-3xl font-bold text-primary md:text-4xl">Kontak Saya</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Punya pertanyaan atau ingin bekerja sama? Isi form berikut.</p>
            
            <Card className="md:col-span-2">
                <CardContent>
                    <FormKontak />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl font-bold text-bold text-primary">Temukan Saya di</CardTitle>
                </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                            <li>
                                <a href="https://github.com/VellisaPutri90" target="_blank" className="text-aksen hover:underline">GitHub</a>
                            </li>
                            <li>
                                <a href="mailto:vellisaputri30@gmail.com" className="text-aksen hover:underline">vellisaputri30@gmail.com</a>
                            </li>
                        </ul>
                    </CardContent>
            </Card>
        </main>
    );
}