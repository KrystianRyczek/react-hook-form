export default function UserFormData({ data }) {
  const urlImage = data.cv.length > 0 ? URL.createObjectURL(data.cv[0]) : null;

  return (
    <div className="summaryContainer">
      <h1 className="main-title">Dane z formularza</h1>
      <div>
        <h2 className="section-title">Dane osobowe:</h2>
        <ul className="user-data-list">
          <li>Imię: {data.userName}</li>
          <li>Nazwisko: {data.userSurname}</li>
          <li>Email: {data.email}</li>
          <li>Telefon: {data.phone}</li>
        </ul>
        <h2 className="section-title">Doświadczenie w programowaniu:</h2>
        <ul className="technology-list">
          {data.experience.length > 0 &&
            data.experience.map((item) => (
              <li>
                Technologia: {item.tehnology.toUpperCase()} / Poziom{" "}
                {item.level}
              </li>
            ))}
          {data.experience.length === 0 && <li>Nie posiadam doświadczenia</li>}
        </ul>
        <h2 className="section-title">Preferencje kursu:</h2>
        <p>Typ kursu: {data.coursMode}</p>
        <p>Preferencje technologiczne:</p>
        <ul className="cours-list">
          {data.cours.react && <li>React</li>}
          {data.cours.node && <li>Node.js</li>}
          {data.cours.html && <li>HTML</li>}
          {data.cours.css && <li>CSS</li>}
          {data.cours.next && <li>Next.js</li>}
        </ul>
        <h2 className="section-title">Curriculum vitae:</h2>
        {urlImage && <img src={urlImage} />}
      </div>
    </div>
  );
}
