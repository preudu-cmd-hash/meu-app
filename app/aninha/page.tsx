import { CardAluno } from "../components/Card";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export default function Aninha() {
    return (
        <>
            <Header/>
            {/* Aqui vão os cards dos alunos */}
            <CardAluno emoji="😁" nome="Daniel" curso="Desenvolvimento de Sistemas"/>
            <Footer/>
        </>
    )
}