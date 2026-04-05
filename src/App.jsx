import React from 'react'
import dataSiswa from "./data/siswa";
import CardSiswa from "./components/CardSiswa";

const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    if (!search) return setResult("kosong");

    const found = dataSiswa.find((s) =>
      s.nama.toLowerCase().includes(search.toLowerCase())
    );

    if (!found) {
      setResult("tidak ada");
    } else {
      setResult(found);
    }
  };

  return (
     <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        {/* Input */}
        <input
          type="text"
          placeholder="Cari nama siswa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 rounded bg-gray-800 text-white outline-none"
        />

        <button
          onClick={handleSearch}
          className="w-full mt-2 bg-blue-500 p-2 rounded"
        >
          Cari Data
        </button>

        {/* Result */}
        {result === "kosong" && (
          <p className="text-red-400 mt-3">Input tidak boleh kosong</p>
        )}

        {result === "tidak ada" && (
          <p className="text-red-400 mt-3">Data tidak ditemukan</p>
        )}

        {typeof result === "object" && <CardSiswa data={result} />}
      </div>
    </div>
  )
}

export default App