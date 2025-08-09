import { useEffect, useState } from "react";
import { socket } from "./lib/socket";
import { validateWord } from "./lib/api";

export default function App() {
  const [status, setStatus] = useState("disconnected");

  useEffect(() => {
    if (socket.connected) setStatus("connected");
    socket.on("connect", () => setStatus("connected"));
    socket.on("disconnect", () => setStatus("disconnected"));
    return () => {
      socket.off("connect");
      socket.off("disconnect");
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 bg-white shadow-sm">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold">Friendle+</h1>
          <span className={`text-xs ${status === "connected" ? "text-green-600" : "text-red-600"}`}>
            {status}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
        <p className="text-sm text-slate-600">
          Server: {import.meta.env.VITE_SERVER_URL}
        </p>

        <button
          className="rounded-lg bg-indigo-600 text-white px-4 py-2 hover:bg-indigo-700"
          onClick={async () => {
            const res = await validateWord("CRANE");
            alert(`/api/validate?word=CRANE → ${JSON.stringify(res)}`);
          }}
        >
          Test /api/validate
        </button>
      </main>
    </div>
  );
}