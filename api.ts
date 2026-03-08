const API = "http://localhost/api"

export async function listarProdutos() {
    const res = await fetch(`${API}/produtos`)
    return res.json()
}

export async function criarProduto(produto: any) {

    const res = await fetch(`${API}/produtos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(produto)
    })

    return res.json()
}

export async function movimentarStock(id: number, quantidade: number) {

    const res = await fetch(`${API}/produtos/${id}/movimento`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ quantidade })
    })

    if (!res.ok) {
        throw new Error("Stock insuficiente")
    }
}

export async function apagarProduto(id: number) {

    await fetch(`${API}/produtos/${id}`, {
        method: "DELETE"
    })

}