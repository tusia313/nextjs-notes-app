import Link from "next/link";

interface NoteItem {
    id: string; 
    title: string;
    content: string;
    created: string;
}
// Pobieramy JEDEN konkretny rekord z PocketBase po jego ID (a nie całą listę)
async function getNotes(noteId: string): Promise<NoteItem> {
    const res = await fetch(
        `http://127.0.0.1:8090/api/collections/notes/records/${noteId}`,
    {
      next: { revalidate: 10 },
    }
  );
  const data = await res.json();
  return data as NoteItem;
}
// W nowszym Next.js `params` przychodzi jako Promise, więc trzeba je `await`ować
export default async function NotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const note = await getNotes(id);
  return (
    <div className="retro-box p-6">
      <div className="mb-4">
        <Link href="/notes" className="retro-btn inline-block px-3 py-1 text-sm font-bold">
          ← Wróć do notatek
        </Link>
      </div>

      <h1 className="text-2xl font-bold">{note.title}</h1>
      <p className="mt-4">{note.content}</p>
      <p className="mt-6 text-xs opacity-70">{note.created}</p>
    </div>
  );
}