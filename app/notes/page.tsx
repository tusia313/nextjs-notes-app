import Link from "next/link";
import CreateNotes from "./CreateNotes";

interface NoteItem {
  id: string;
  title: string;
  content: string;
  created: string;
}
//Pobieranie notatek z PocketBase (getNotes)
//dalej: funkcja asynchroniczna (async), bo zapytanie do bazy przez sieć chwilę trwa. Zwraca obietnicę (Promise), z której na końcu wypadnie tablica notatek (NoteItem[]).
//const res = await fetch(..., { cache: "no-store" }) — wysyłamy zapytanie HTTP pod adres API Twojego lokalnego PocketBase (collections/notes/records). Opcja { cache: "no-store" } mówi Next.js: „nie zapamiętuj starego wyniku w pamięci podręcznej — za każdym odświeżeniem strony pytaj bazę o świeże notatki”.
//const data = await res.json() — zamieniamy surową odpowiedź serwera na zwykły obiekt JavaScriptu. PocketBase pakuje listę rekordów do środka właściwości items.
//return (data?.items ?? []) as NoteItem[] — bezpieczny zwrot danych: jeśli data.items istnieje, zwracamy tę listę; jeśli z jakiegoś powodu go nie ma (??), zwracamy pustą tablicę [], żeby kod niżej się nie wywrócił.
async function getNotes(): Promise<NoteItem[]> {
  const res = await fetch(
    "http://127.0.0.1:8090/api/collections/notes/records?page=1&perPage=30",
    { cache: "no-store" }
  );
  const data = await res.json();
  // [] zeby nam się .map() nie wywyaliło, a as NoteItem[]: Gdy robisz await res.json(), TypeScript traktuje wynik jako typ any (czyli „nie mam pojęcia, co przyszło z internetu”).
//Zapisem as NoteItem[] mówisz TypeScriptowi: „ufaj mi, sprawdziłam ten endpoint i wiem, że ta tablica ma dokładnie kształt NoteItem[]”.
  return (data?.items ?? []) as NoteItem[];
}
//Główny komponent strony
//export default async function NotesPage() — zwróć uwagę na słówko async przy samym komponencie! W Next.js App Routerze strony są domyślnie Server Components (renderują się na serwerze), więc możesz napisać const notes = await getNotes() bezpośrednio w środku komponentu — bez useState i bez useEffect.
export default async function NotesPage() {
  const notes = await getNotes();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Notes</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {notes.map((note) => (
          <Note key={note.id} note={note} />
        ))}
      </div>
      <div className="mt-8">
        <CreateNotes />
      </div>
    </div>
  );
}
//function Note({ note }: { note: NoteItem }) — pomocniczy komponent odpowiedzialny tylko za wyświetlenie jednej notatki. Wyciąga z propsów note (które ma kształt NoteItem).
//const { id, title, content, created } = note; — destrukturyzacja obiektu: rozpakowujemy cztery właściwości z note do osobnych zmiennych, żeby nie pisać w kółko note.title, note.content itd.
function Note({ note }: { note: NoteItem }) {
  const { id, title, content, created } = note;

  return (
    <Link href={`/notes/${id}`} className="retro-box block p-4">
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="mt-2 text-sm">{content}</p>
      <p className="mt-4 text-xs opacity-70">{created}</p>
    </Link>
  );
}