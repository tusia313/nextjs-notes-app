"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateNotes() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const router = useRouter();
    const create = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const res = await fetch("http://127.0.0.1:8090/api/collections/notes/records", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                title,
                content,
            }),
        });
        const data = await res.json();
        router.push("/notes");

        setTitle("");
        setContent("");
        router.refresh()
        router.push("/notes");
    };
    return (
        <form onSubmit={create}>
            <div className="mb-4">
                <label htmlFor="title" className="block mb-2 font-bold">
                    Tytuł notatki
                </label>
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 border rounded"
                />
            </div>
            <div className="mb-4">
                <label htmlFor="content" className="block mb-2 font-bold">
                    Treść notatki
                </label>
                <textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full px-3 py-2 border rounded"
                ></textarea>
            </div>
            <button
                type="submit"
                className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700"
            >
                Utwórz notatkę
            </button>
        </form>
    );
}