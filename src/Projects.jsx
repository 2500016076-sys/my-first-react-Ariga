function Projects() {
  const projects = [
    {
      id: 1,
      title: "Altul (Web Alat Tulis)",
      desc: "Website katalog perlengkapan alat tulis sederhana menggunakan HTML dan CSS.",
      done: true
    },
    {
      id: 2,
      title: "Profil Data Diri",
      desc: "Halaman web statis untuk menampilkan biodata dan informasi pribadi.",
      done: true
    },
    {
      id: 3,
      title: "Halaman Profil React",
      desc: "Tugas praktikum Teknologi Web membangun komponen profil dengan React.",
      done: false
    }
  ];

  return (
    <section className="profile-section">
      <h2>Daftar Proyek</h2>
      <div className="project-list">
        {projects.map((proyek) => (
          <div key={proyek.id} className="project-box">
            <div className="project-header">
              <h3>{proyek.title}</h3>
              {proyek.done ? (
                <span className="status-done">Selesai</span>
              ) : (
                <span className="status-progress">Proses</span>
              )}
            </div>
            <p>{proyek.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;