export default function Kartu({ judul, childern }) {
    return (
        <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm mb-4">
            <h2 className="mb-2 text-xl font-bold text-blue-900">{judul}</h2>
            <div>{childern}</div>
        </div>
    );
}