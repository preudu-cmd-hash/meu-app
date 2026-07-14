interface CardProps {
    emoji: string,
    nome: string,
    curso: string,
}


export const CardAluno = ({emoji, nome, curso}: CardProps) => {
    
    return (
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="text-4xl ">{emoji}</div>
            <h3 className="text-xl font-bold text-slate-800">{nome}</h3>
            <p className="text-slate-500">{curso}</p>
        </div>
    )
}