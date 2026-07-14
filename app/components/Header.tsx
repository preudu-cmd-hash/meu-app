export const Header = () => {
    return (
        <>
            <div className="h-20 bg-cyan-950 text-2xl text-bold flex flex-row justify-around items-center">
                <h1>Cabeçalho</h1>
                <nav className="flex gap-2.5">
                    <a href="/" className="bg-indigo-500 p-2 rounded-2xl h-11 w-20 text-center self-center">Início</a>
                    <a href="/turma" className="bg-indigo-500 p-2 rounded-2xl h-11 w-21 text-center self-center">Turma</a>
                    <a href="/aninha" className="bg-indigo-500 p-2 rounded-2xl h-11 w-23 text-center self-center">Aninha</a>
                    <a href="/mural" className="bg-indigo-500 p-2 rounded-2xl h-11 w-20 text-center self-center">Mural</a>
                </nav>
            </div>
        </>
    )
}