"use client"

import TombolKirim from "@/components/TombolKirim";
import { useActionState } from "react";
import { kirimPesan } from "@/app/action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function FormBukuTamu() {
    const [state, formAction] = useActionState(kirimPesan, {});

    return (
        <form action={formAction} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="nama">Nama</Label>
                <Input id="nama" name="nama" defaultValue={state.nama} placeholder="Contoh: Asep Supratman" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="pesan">Pesan</Label>
                <Textarea id="pesan" name="pesan" defaultValue={state.pesan} rows={4} maxLength={300} placeholder="Tulis kesan atau pesanmu" />
            </div> 
            
            <TombolKirim teks="Kirim Pesan" />

            {state.error && <p className="text-sm text-aksen">{state.error}</p>}
            {state.berhasil && <p className="text-sm font-medium text-primary">{state.berhasil}</p>}

        </form>
    );
}