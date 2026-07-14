import { CardAluno } from "./components/Card";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";

export default function Home() {
  let nome: string = "Daniel Guimarães"
  
  return (
    <>
      <Header/>

      <div>
        <CardAluno/>
        <CardAluno/>
        <CardAluno/>
      </div>

      <div>
        <p>{8+1}</p>
      </div>

      <div>
        <p>{nome}</p>
      </div>

      <div>
        <a href="/turma">Turma</a>
      </div>

      <div>
        <Footer/>
      </div>
    </>
  );
}
