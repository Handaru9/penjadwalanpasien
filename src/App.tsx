import React, { useEffect, useState } from "react";
import "./App.css";

interface Appointment {
  nama: string;
  tanggal: string; // YYYY-MM-DD
  jam: string; // HH:mm
  dokter: string;
  status: string;
}

/**
 * Compatible with React Latest (19.x+)
 * Future-proof functional component
 * No deprecated APIs
 */
export default function AppointmentKlinikGigi() {
  const today = new Date();

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem("appointments");
    return saved ? (JSON.parse(saved) as Appointment[]) : [];
  });

  const [form, setForm] = useState<Appointment>({
    nama: "",
    tanggal: "",
    jam: "",
    dokter: "",
    status: ""
  });

  const [currentMonth, setCurrentMonth] = useState<number>(today.getMonth());
  const [currentYear, setCurrentYear] = useState<number>(today.getFullYear());
  const [detailDate, setDetailDate] = useState<string | null>(null);

  /* Simpan otomatis (LocalStorage) */
  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  const monthNames = [
    "Januari","Februari","Maret","April","Mei","Juni",
    "Juli","Agustus","September","Oktober","November","Desember"
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  const addAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    setAppointments(prev => [...prev, form]);
    setForm({ nama: "", tanggal: "", jam: "", dokter: "", status: "" });
  };

  const deleteAppointment = (index: number) => {
    if (!window.confirm("Yakin ingin menghapus data pasien ini?")) return;
    setAppointments(prev => prev.filter((_, i) => i !== index));
  };

  const filteredByDate = (date: string | null) =>
    date
      ? appointments
          .map((a, i) => ({ ...a, index: i }))
          .filter(a => a.tanggal === date)
      : ([] as (Appointment & { index: number })[]);

  return (
    <div className="container dent-theme card">
      <h1 className="dent-header" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
        <svg className="tooth-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M12 2c1.5 0 2.5.75 3 1.5.5.75 1 2.25 1 3.5s.25 2.25.5 3.25c.25 1 .75 1.75 1 2.5.25.75.25 1.5 0 2.25-.25.75-.75 1.25-1.75 1.75-1 .5-2.5 1-4.75 1-2.25 0-3.75-.5-4.75-1C6.25 16.5 5.75 16 5.5 15.25c-.25-.75-.25-1.5 0-2.25.25-.75.75-1.5 1-2.5.25-1 .5-2.25.5-3.25s.5-2.75 1-3.5C9.5 2.75 10.5 2 12 2z" fill="#0f766e" />
        </svg>
        Appointment Klinik Gigi
      </h1>

      {/* FORM */}
      <form onSubmit={addAppointment} className="form-grid">
        <input
          className="input"
          placeholder="Nama Pasien"
          value={form.nama}
          onChange={e => setForm({ ...form, nama: e.target.value })}
          required
        />
        <input
          type="date"
          className="input"
          value={form.tanggal}
          onChange={e => setForm({ ...form, tanggal: e.target.value })}
          required
        />
        <input
          type="time"
          className="input"
          value={form.jam}
          onChange={e => setForm({ ...form, jam: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="Dokter"
          value={form.dokter}
          onChange={e => setForm({ ...form, dokter: e.target.value })}
          required
        />
        <select
          className="input"
          value={form.status}
          onChange={e => setForm({ ...form, status: e.target.value })}
          required
        >
          <option value="">Status</option>
          <option>Reservasi</option>
          <option>Datang</option>
          <option>Batal</option>
        </select>
        <button className="button btn-primary">Tambah</button>
      </form>

      {/* TABEL */}
      <table className="table">
        <thead className="thead-dent">
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Tanggal</th>
            <th>Jam</th>
            <th>Dokter</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((a, i) => (
            <tr key={i}>
              <td style={{ width: 40 }}>{i + 1}</td>
              <td>{a.nama}</td>
              <td>{a.tanggal}</td>
              <td>{a.jam}</td>
              <td>{a.dokter}</td>
              <td>{a.status}</td>
              <td>
                <button
                  className="button btn-primary"
                  onClick={() => setDetailDate(a.tanggal)}
                >
                  Detail
                </button>
                {' '}
                <button
                  className="button btn-danger"
                  onClick={() => deleteAppointment(i)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* HEADER KALENDER */}
      <div className="flex-center" style={{ marginBottom: '0.5rem' }}>
        <button
          className="button"
          onClick={() => {
            setCurrentMonth(m => {
              if (m === 0) {
                setCurrentYear(y => y - 1);
                return 11;
              }
              return m - 1;
            });
          }}
        >
          ‹
        </button>
        <h2 style={{ fontWeight: 600 }}>{monthNames[currentMonth]} {currentYear}</h2>
        <button
          className="button"
          onClick={() => {
            setCurrentMonth(m => {
              if (m === 11) {
                setCurrentYear(y => y + 1);
                return 0;
              }
              return m + 1;
            });
          }}
        >
          ›
        </button>
      </div>

      {/* KALENDER */}
      <div className="calendar-grid">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={i} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, d) => {
          const day = d + 1;
          const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const daily = filteredByDate(dateStr);

          return (
            <div
              key={day}
              onClick={() => daily.length && setDetailDate(dateStr)}
              className="calendar-cell"
            >
              <strong className="date-bubble">{day}</strong>
              {daily.slice(0, 2).map((a, i) => (
                <div key={i} className="appointment-chip">{a.jam} - {a.nama}</div>
              ))}
            </div>
          );
        })}
      </div>

      {/* DETAIL PANEL */}
      {detailDate && (
        <div className="overlay" role="dialog" aria-modal="true">
          <div className="modal">
            <div className="modal-header">
              <h3 style={{ fontWeight: 600 }}>Tanggal {detailDate}</h3>
              <button className="button rounded-sm" onClick={() => setDetailDate(null)}>✕</button>
            </div>
            <div className="detail-panel">
              {filteredByDate(detailDate).map(a => (
                <div key={a.index} className="entry">
                  <b>{a.nama}</b><br />
                  Jam: {a.jam}<br />
                  Dokter: {a.dokter}<br />
                  Status: {a.status}<br />
                  <button className="button btn-danger" style={{ marginTop: 8 }} onClick={() => deleteAppointment(a.index)}>Hapus</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
