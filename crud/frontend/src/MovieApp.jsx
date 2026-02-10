import { useEffect, useState } from "react";

const API = "http://localhost:4000/movies";

export default function MovieApp() {
  const [movies, setMovies] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    title: "",
    releaseyear: "",
    duration: "",
    genre: "",
    director: "",
    language: "",
    review: "",
    rating: ""
  });

  const fetchMovies = async () => {
    const res = await fetch(API);
    setMovies(await res.json());
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const resetForm = () => {
    setForm({
      title: "",
      releaseyear: "",
      duration: "",
      genre: "",
      director: "",
      language: "",
      review: "",
      rating: ""
    });
    setEditingId(null);
    setShowModal(false);
  };

  const saveMovie = async () => {
    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `${API}/${editingId}` : API;

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    resetForm();
    fetchMovies();
  };

  const deleteMovie = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    fetchMovies();
  };

  const startEdit = (m) => {
    setForm({
      title: m.title || "",
      releaseyear: m.releaseyear || "",
      duration: m.duration || "",
      genre: m.genre || "",
      director: m.director || "",
      language: m.language || "",
      review: m.review || "",
      rating: m.rating || ""
    });
    setEditingId(m.movieid);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-indigo-950 text-white px-6 py-10">
      <div className="flex justify-between items-center max-w-6xl mx-auto mb-10">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          🎬 FilmVault
        </h1>
        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-2 rounded-xl
                     bg-indigo-600 hover:bg-indigo-700
                     shadow-lg hover:shadow-indigo-500/30
                     transition font-semibold"
        >
          + Add Movie
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {movies.map(m => (
          <div
            key={m.movieid}
            className="relative p-5 rounded-2xl
                       bg-slate-900/70 backdrop-blur
                       border border-white/10
                       hover:border-indigo-500/40
                       hover:scale-[1.02]
                       transition-all shadow-xl"
          >
            {m.rating && (
              <span className="absolute top-4 right-4
                               px-3 py-1 rounded-full
                               bg-emerald-400 text-black
                               font-bold text-sm">
                ⭐ {m.rating}
              </span>
            )}

            <h3 className="text-xl font-semibold">{m.title}</h3>

            <p className="text-slate-300 text-sm mt-1">
              {m.releaseyear} • {m.duration} min • {m.genre}
            </p>

            <p className="text-slate-400 mt-2">
              🎬 {m.director} • {m.language}
            </p>

            {m.review && (
              <p className="mt-3 italic text-slate-400">
                “{m.review}”
              </p>
            )}

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => startEdit(m)}
                className="flex-1 py-2 rounded-lg
                           bg-yellow-500 hover:bg-yellow-600
                           text-black font-semibold transition"
              >
                Edit
              </button>

              <button
                onClick={() => deleteMovie(m.movieid)}
                className="flex-1 py-2 rounded-lg
                           bg-red-500 hover:bg-red-600
                           text-black font-semibold transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50
                        bg-black/70 backdrop-blur-sm
                        flex items-center justify-center">
          <div className="w-full max-w-3xl p-6 rounded-2xl
                          bg-slate-900 border border-white/10
                          shadow-2xl animate-fadeIn">
            <h2 className="text-2xl font-semibold mb-6">
              {editingId ? "✏️ Update Movie" : "➕ Add New Movie"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.keys(form).map(key => (
                <input
                  key={key}
                  type={key === "rating" ? "number" : "text"}
                  step={key === "rating" ? "0.1" : undefined}
                  placeholder={key}
                  value={form[key]}
                  onChange={e =>
                    setForm({ ...form, [key]: e.target.value })
                  }
                  className="px-4 py-3 rounded-xl
                             bg-slate-800/80 text-white
                             placeholder-slate-400
                             focus:outline-none focus:ring-2
                             focus:ring-indigo-500 transition"
                />
              ))}
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={saveMovie}
                className="flex-1 py-3 rounded-xl
                           bg-gradient-to-r from-indigo-500 to-violet-600
                           hover:from-indigo-600 hover:to-violet-700
                           font-semibold transition shadow-lg"
              >
                {editingId ? "Update Movie" : "Save Movie"}
              </button>

              <button
                onClick={resetForm}
                className="flex-1 py-3 rounded-xl
                           bg-slate-700 hover:bg-slate-600
                           text-white font-semibold transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
