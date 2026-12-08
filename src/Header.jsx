function Header() {
  const nama = "Ariga Hatan Assegaf";
  const tagline = "NIM: 2500016076";
  const foto = "https://placehold.co/120x120/8b8df2/ffffff?text=A";

  return (
    <header className="profile-header">
      <img src={foto} alt="Foto Profil" className="profile-avatar" />
      <h1>{nama}</h1>
      <p className="profile-nim">{tagline}</p>
    </header>
  );
}

export default Header;