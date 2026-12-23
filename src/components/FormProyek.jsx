"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function FormProyek({ aksi, proyek, teksTombol = "Simpan" }) {
    const dataAwal = proyek ?? {};
    const [state, formAction] = useActionState(aksi, { proyek: dataAwal });
    const dataProyek = state?.proyek ?? dataAwal;

    return (
        <form action={formAction} className="space-y-4">
            <input type="hidden" name="id" value={dataProyek.id ?? ""} />

            <div className="space-y-2">
                <Label htmlFor="judul">Judul</Label>
                <Input
                    id="judul"
                    name="judul"
                    defaultValue={dataProyek.judul ?? ""}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="slug">Slug (alamat halaman detail)</Label>
                <Input
                    id="slug"
                    name="slug"
                    defaultValue={dataProyek.slug ?? ""}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="kategori">Kategori</Label>
                <Input
                    id="kategori"
                    name="kategori"
                    defaultValue={dataProyek.kategori ?? ""}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="minggu">Minggu</Label>
                <Input
                    id="minggu"
                    name="minggu"
                    defaultValue={dataProyek.minggu ?? ""}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="deskripsi">Deskripsi</Label>
                <Textarea
                    rows={2}
                    id="deskripsi"
                    name="deskripsi"
                    defaultValue={dataProyek.deskripsi ?? ""}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="fitur">Fitur</Label>
                <Textarea
                    rows={3}
                    id="fitur"
                    name="fitur"
                    defaultValue={
                        Array.isArray(dataProyek.fitur)
                            ? dataProyek.fitur.join("\n")
                            : (dataProyek.fitur ?? "")
                    }
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="gambar_url">Gambar</Label>
                <Input
                    id="gambar_url"
                    name="gambar_url"
                    defaultValue={dataProyek.gambar_url ?? ""}
                />
            </div>

            {state?.error && (
                <p className="text-sm text-red-600" role="alert">
                    {state.error}
                </p>
            )}

            {state?.sukses && (
                <p className="text-sm text-green-600" role="status">
                    {state.sukses}
                </p>
            )}

            <Button type="submit">{teksTombol}</Button>
        </form>
    );
}
