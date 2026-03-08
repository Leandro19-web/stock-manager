namespace App\Http\Controllers;

use App\Models\Produto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProdutoController extends Controller
{
    public function index()
    {
        return Produto::all();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'sku' => 'required|unique:produtos',
            'nome' => 'required',
            'preco' => 'required|numeric'
        ]);

        return Produto::create($data);
    }

    public function movimento(Request $request, $id)
    {
        $data = $request->validate([
            'quantidade' => 'required|integer'
        ]);

        try {

            DB::statement(
                'SELECT sp_movimentar_stock(?, ?)',
                [$id, $data['quantidade']]
            );

            return response()->json([
                'success' => true
            ]);

        } catch (\Exception $e) {

            return response()->json([
                'error' => 'Stock insuficiente'
            ], 400);

        }
    }

    public function destroy($id)
    {
        Produto::destroy($id);

        return response()->json([
            'success' => true
        ]);
    }
}