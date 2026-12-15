<?php
// Mostrar errores para depuración si algo falla
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Catálogo embebido rápido para obtener nombres y precios reales por seguridad del servidor
$catalogo_servidor = [
    "deck-001" => ["nombre" => "Street Classic 8.0", "precio" => 55.00],
    "deck-002" => ["nombre" => "Pro Flip 8.25", "precio" => 62.00],
    "deck-003" => ["nombre" => "Cruiser Wide 8.5", "precio" => 68.00],
    "truck-001" => ["nombre" => "Trucks Hollow 5.25", "precio" => 42.00],
    "truck-002" => ["nombre" => "Trucks Forged 5.5", "precio" => 48.00],
    "truck-003" => ["nombre" => "Trucks Low 5.0", "precio" => 39.00],
    "rueda-001" => ["nombre" => "Ruedas Street 52mm 99A", "precio" => 32.00],
    "rueda-002" => ["nombre" => "Ruedas Park 54mm 101A", "precio" => 34.00],
    "rueda-003" => ["nombre" => "Ruedas Soft 60mm 78A", "precio" => 36.00],
    "lija-001" => ["nombre" => "Lija Negra Clásica", "precio" => 8.00],
    "lija-002" => ["nombre" => "Lija Colores", "precio" => 10.00],
    "completa-001" => ["nombre" => "Completa Starter 7.75", "precio" => 95.00],
    "completa-002" => ["nombre" => "Completa Street 8.0", "precio" => 135.00],
    "completa-003" => ["nombre" => "Completa Pro 8.25", "precio" => 189.00]
];

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = $_POST['nombre'] ?? '';
    $telefono = $_POST['telefono'] ?? '';
    $correo = $_POST['correo'] ?? '';
    $carrito_json = $_POST['carrito_json'] ?? '[]';
    
    $carrito = json_decode($carrito_json, true);

    if (empty($carrito)) {
        die("El carrito está vacío.");
    }

    // Conexión a la base de datos con PDO
    $servidor = "localhost";
    $usuario = "root";
    $password = "";
    $base_datos = "tienda_skate";

    try {
        $conexion = new PDO("mysql:host=$servidor;dbname=$base_datos;charset=utf8", $usuario, $password);
        $conexion->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        // 1. Guardar los datos del cliente
        $sql_cliente = "INSERT INTO clientes (nombre, telefono, correo) VALUES (:nombre, :telefono, :correo)";
        $stmt = $conexion->prepare($sql_cliente);
        $stmt->execute([
            'nombre' => $nombre,
            'telefono' => $telefono,
            'correo' => $correo
        ]);

        $cliente_id = $conexion->lastInsertId(); // Obtenemos el ID del cliente recién registrado

        // 2. Guardar los productos del ticket y calcular el total
        $total_general = 0;
        $ticket_productos = [];

        foreach ($carrito as $item) {
            $id_prod = $item['id'];
            $cantidad = $item['cantidad'];

            if (isset($catalogo_servidor[$id_prod])) {
                $nombre_prod = $catalogo_servidor[$id_prod]['nombre'];
                $precio_prod = $catalogo_servidor[$id_prod]['precio'];
                $subtotal = $precio_prod * $cantidad;
                $total_general += $subtotal;

                // Insertar en la base de datos
                $sql_detalle = "INSERT INTO detalles_compra (cliente_id, producto_id, nombre_producto, cantidad, precio) VALUES (:cliente_id, :producto_id, :nombre_prod, :cantidad, :precio)";
                $stmt_detalle = $conexion->prepare($sql_detalle);
                $stmt_detalle->execute([
                    'cliente_id' => $cliente_id,
                    'producto_id' => $id_prod,
                    'nombre_prod' => $nombre_prod,
                    'cantidad' => $cantidad,
                    'precio' => $precio_prod
                ]);

                // Guardar para mostrar en el recibo HTML
                $ticket_productos[] = [
                    'nombre' => $nombre_prod,
                    'cantidad' => $cantidad,
                    'precio' => $precio_prod,
                    'subtotal' => $subtotal
                ];
            }
        }

    } catch (PDOException $e) {
        die("Error en la base de datos: " . $e->getMessage());
    }
} else {
    header("Location: index.html");
    exit();
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Ticket de Compra - YOUR SKATE, YOUR SHOP</title>
    <link href="style.css" rel="stylesheet">
</head>
<body style="display:flex;justify-content:center;align-items:center;min-height:100vh;padding:20px;">
    
    <div style="background:var(--fondo-tarjeta);border:2px solid var(--acento);border-radius:var(--radio);padding:30px;max-width:500px;width:100%;">
        <h2 style="text-align:center;color:var(--acento);margin-bottom:5px;text-transform:uppercase;">Recibo de Compra</h2>
        <p style="text-align:center;color:var(--texto-suave);margin-bottom:20px;">¡Gracias por tu compra en Your Skate, Your Shop!</p>
        
        <div style="border-bottom:1px solid var(--borde);padding-bottom:12px;margin-bottom:15px;font-size:0.95rem;">
            <p><strong>Cliente:</strong> <?php echo htmlspecialchars($nombre); ?></p>
            <p><strong>Teléfono:</strong> <?php echo htmlspecialchars($telefono); ?></p>
            <p><strong>Correo:</strong> <?php echo htmlspecialchars($correo); ?></p>
        </div>

        <h3 style="font-size:1.1rem;margin-bottom:10px;text-transform:uppercase;">Productos adquiridos:</h3>
        <div style="margin-bottom:20px;">
            <?php foreach ($ticket_productos as $tp): ?>
                <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed var(--borde);font-size:0.9rem;">
                    <div>
                        <span><?php echo $tp['nombre']; ?></span><br>
                        <small style="color:var(--texto-suave);">Cant: <?php echo $tp['cantidad']; ?> x $<?php echo number_format($tp['precio'], 2); ?></small>
                    </div>
                    <div style="font-weight:bold;">
                        $<?php echo number_format($tp['subtotal'], 2); ?>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>

        <div style="display:flex;justify-content:space-between;font-size:1.2rem;font-weight:800;border-top:2px solid var(--borde);padding-top:15px;margin-bottom:25px;">
            <span>TOTAL PAGADO:</span>
            <span style="color:var(--acento);">$<?php echo number_format($total_general, 2); ?></span>
        </div>

        <a href="index.html" style="display:block;text-align:center;background:var(--acento);color:#000;text-decoration:none;padding:12px;border-radius:8px;font-weight:bold;text-transform:uppercase;">Volver a la tienda</a>
    </div>

</body>
</html>