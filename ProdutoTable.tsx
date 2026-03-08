import { useEffect, useState } from "react"
import { listarProdutos, movimentarStock } from "../services/api"
import { Produto } from "../types/Produto"

export default function ProdutoTable() {

    const [produtos, setProdutos] = useState<Produto[]>([])

    async function carregar(): Promise<void> {
        try {
            const data = await listarProdutos()
            setProdutos(data)
        } catch {
            alert("Erro ao carregar produtos")
        }
    }

    useEffect(() => {
        carregar()
    }, [])

    async function adicionar(id: number) {
        try {
            await movimentarStock(id, 1)
            carregar()
        } catch {
            alert("Erro ao adicionar stock")
        }
    }

    async function remover(id: number) {
        try {
            await movimentarStock(id, -1)
            carregar()
        } catch {
            alert("Stock insuficiente")
        }
    }

    return (
        <table>

            <thead>
                <tr>
                    <th>Nome</th>
                    <th>SKU</th>
                    <th>Preço</th>
                    <th>Quantidade</th>
                    <th>Ações</th>
                </tr>
            </thead>

            <tbody>

                {produtos.map((p) => (

                    <tr key={p.id}>
                        <td>{p.nome}</td>
                        <td>{p.sku}</td>
                        <td>{p.preco.toFixed(2)}</td>
                        <td>{p.quantidade}</td>

                        <td>
                            <button onClick={() => adicionar(p.id)}>+</button>
                            <button onClick={() => remover(p.id)}>-</button>
                        </td>

                    </tr>

                ))}

            </tbody>

        </table>
    )
}