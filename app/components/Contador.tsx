interface ContadorProps {
    conta: number
}

export const Contador = ({conta}: ContadorProps) => {
    return <p>{conta!} aunos matriculados</p>
}