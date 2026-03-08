import { useState } from "react"
import { criarProduto } from "../services/api"

type Props = {
    reload: () => void
}

export default function ProdutoForm({ reload }: Props) {

    const [sku, setSku] = useState("")
    const [nome, setNome] = useState("")
    const [preco, setPreco] = useState("")

    async function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const precoNumero = parseFloat(preco)

        if (!sku || !nome || isNaN(precoNumero)) {
            alert("Preencha todos os campos corretamente")
            return
        }

        await criarProduto({
            sku,
            nome,
            preco: precoNumero
        })

        setSku("")
        setNome("")
        setPreco("")

        reload()
    }

    return (
        <form onSubmit={submit}>

            <input
                type="text"
                placeholder="SKU"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                required
            />

            <input
                type="text"
                placeholder="Nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
            />

            <input
                type="number"
                step="0.01"
                placeholder="Preço"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                required
            />

            <button type="submit">
                Criar Produto
            </button>

        </form>
    )
}