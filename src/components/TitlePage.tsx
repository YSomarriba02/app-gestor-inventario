interface props {
    title: string
}

export default function TitlePage({ title }: props) {
    return (
        <h1 className="text-3xl">{title}</h1>
    )
}