<?php
// Gantilah ini dengan koneksi ke database MySQL Anda
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "farmasi";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "SELECT nama,email,no_hp,message FROM data_pengguna";
$result = $conn->query($sql);

$data = [];

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}

echo json_encode($data);

$conn->close();
?>
