<?php
$conn = new mysqli("localhost", "root", "", "sabonetes");

if ($conn->connect_error) {
    die("Erro na conexão: " . $conn->connect_error);
}

$data = json_decode(file_get_contents("php://input"), true);

$total = 0;


foreach ($data as $item) {
    $total += $item["preco"] * $item["quantidade"];
}


$conn->query("INSERT INTO clientes (nome, email) VALUES ('Cliente Teste', 'teste@example.com')");
$cliente_id = $conn->insert_id;


$sqlPedido = "INSERT INTO pedidos (cliente_id, total) VALUES ($cliente_id, $total)";
$conn->query($sqlPedido);
$pedido_id = $conn->insert_id;


foreach ($data as $item) {
    $produto = $item["nome"];
    $quantidade = $item["quantidade"];
    $preco = $item["preco"];

    $sqlItem = "INSERT INTO itens_pedido (pedido_id, produto, quantidade, preco_unitario)
                VALUES ($pedido_id, '$produto', $quantidade, $preco)";

    $conn->query($sqlItem);
}

echo "OK";
?>
