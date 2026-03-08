import ProdutoForm from "./components/ProdutoForm"
import ProdutoTable from "./components/ProdutoTable"

function App() {

    return (
        <div>
            <h1>Stock Manager</h1>
            <ProdutoForm reload={() => window.location.reload()} />
            <ProdutoTable />
        </div>
    )
}

export default App

