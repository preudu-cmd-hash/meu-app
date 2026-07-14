import { CardAluno } from "../components/Card";
import { Contador } from "../components/Contador";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export default function Mural() {
    return (
        <>
        <Header/>

        <Contador conta={20}/>

        <CardAluno emoji="😁" nome="Daniel" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Ana" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Silas" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Thais" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="David" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Gustavo" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Pedro H. Wardenski" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="João" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Pedro H. dos Santos Paes" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Luis Felipe" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Manuella" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Fernanda" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Marcelo" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Simone" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Luanda" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Joyce" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Ingrid" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Peter" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Michael" curso="Desenvolvimento de Sistemas"/>
        <CardAluno emoji="😁" nome="Christofer" curso="Desenvolvimento de Sistemas"/>

        <Footer/>
        </>
    )
}