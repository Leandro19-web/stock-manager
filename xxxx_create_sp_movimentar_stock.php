use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {

        DB::unprepared('

        CREATE OR REPLACE FUNCTION sp_movimentar_stock(
            p_produto_id BIGINT,
            p_quantidade INTEGER
        )
        RETURNS VOID
        AS $$

        DECLARE
            stock_atual INTEGER;

        BEGIN

            SELECT quantidade
            INTO stock_atual
            FROM produtos
            WHERE id = p_produto_id
            FOR UPDATE;

            IF stock_atual + p_quantidade < 0 THEN
                RAISE EXCEPTION \'Stock insuficiente\';
            END IF;

            UPDATE produtos
            SET quantidade = quantidade + p_quantidade,
                updated_at = NOW()
            WHERE id = p_produto_id;

        END;

        $$ LANGUAGE plpgsql;

        ');
    }

    public function down(): void
    {
        DB::unprepared('DROP FUNCTION IF EXISTS sp_movimentar_stock');
    }
};