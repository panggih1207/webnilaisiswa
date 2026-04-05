const CardSiswa = ({ data }) => {
  const rata = ((data.nilai1 + data.nilai2) / 2).toFixed(2);
  const status = rata >= 75;

  return (
    <div className="bg-gray-800 text-white p-5 rounded-xl shadow-lg mt-4">
      <h2 className="text-xl font-bold">{data.nama}</h2>
      <p className="text-sm text-gray-400">{data.kelas}</p>

      <div className="mt-3 text-sm space-y-1">
        <p>NIS: {data.nis}</p>
        <p>Gender: {data.gender}</p>
        <p>Agama: {data.agama}</p>
      </div>

      <div className="mt-3">
        <p>Semester 1: {data.nilai1}</p>
        <p>Semester 2: {data.nilai2}</p>
      </div>

      <div className="mt-4">
        <p className="font-semibold">Rata-rata: {rata}</p>
        <p className={status ? "text-green-400" : "text-red-400"}>
          {status ? "Lulus" : "Tidak Lulus"}
        </p>
      </div>
    </div>
  );
};

export default CardSiswa;