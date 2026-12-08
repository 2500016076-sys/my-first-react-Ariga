function About() {
  const prodi = "Sistem Informasi";
  const semester = 3;
  const hobi = ["Futsal", "Sepak Bola", "HTML & CSS", "JavaScript", "React"];

  return (
    <section className="profile-section">
      <h2>Informasi Mahasiswa</h2>
      <div className="info-table">
        <div className="info-row">
          <span className="info-label">Program Studi</span>
          <span className="info-value">: {prodi}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Semester</span>
          <span className="info-value">: {semester}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Status</span>
          <span className="info-value">
            : {semester >= 5 ? "Mahasiswa Senior" : "Mahasiswa Aktif"}
          </span>
        </div>
      </div>

      <h2>Hobi & Skills</h2>
      <ul className="tag-list">
        {hobi.map((item, index) => (
          <li key={index} className="tag-item">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About;
