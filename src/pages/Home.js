import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <div className="home">
        <h1>Добро пожаловать во вселенную Рика и Морти!</h1>
        <h2>
          Воспользуйтесь навигацией для просмотра <br />
          информации о <Link to="/characters">Героях</Link>,&nbsp;
          <Link to="/locations">Локациях</Link>&nbsp;и&nbsp;
          <Link to="/episodes">Эпизодах</Link>
        </h2>
      </div>
    </>
  );
}
