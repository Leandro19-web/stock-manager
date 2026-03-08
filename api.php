use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProdutoController;

Route::get('/produtos', [ProdutoController::class, 'index']);

Route::post('/produtos', [ProdutoController::class, 'store']);

Route::post('/produtos/{id}/movimento', [ProdutoController::class, 'movimento']);

Route::delete('/produtos/{id}', [ProdutoController::class, 'destroy']);