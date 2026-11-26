import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Kartu({ judul, childern }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-primary">{judul}</CardTitle>
                <CardContent>{childern}</CardContent>
            </CardHeader>
        </Card>
    );
}