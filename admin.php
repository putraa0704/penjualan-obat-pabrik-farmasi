<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="admin.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" integrity="sha384-LC5fo6/Sq01zKXJr6g27oNPqX5Zx9u7RWLsAgxEIV9B7l4p9baXW+d3ahM4L8LZ" crossorigin="anonymous">
  <title>Admin Dashboard</title>
</head>
<body>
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

// Kueri untuk mendapatkan jumlah pengguna
$countQuery = "SELECT COUNT(*) as total FROM data_pengguna";
$countResult = $conn->query($countQuery);
$countData = $countResult->fetch_assoc();
$totalUsers = $countData['total'];

// Menambahkan jumlah pengguna ke dalam array
$data['total_users'] = $totalUsers;


$conn->close();
?>
  <div class="sidebar">
    <h2><i class="fas fa-chart-line"></i>UMBRELLA CORPORATION</h2>
    <ul>
      <li><a href="#"><i class="fas fa-home"></i> Dashboard</a></li>

      <li><a href="index.html"><i class="fas fa-home"></i> Keluar</a></li>
    </ul>
  </div>

  <!-- Sisipkan button "Lihat Selengkapnya" di dalam setiap card -->
  <div class="content">
  <div class="cards-container">
    <div class="card" id="userDataCard"> <!-- Tambahkan ID unik disini -->
      <h3>Data Pengguna</h3>
      <p>Jumlah Pengguna: <?php echo $totalUsers; ?></p>
      <button class="btn" onclick="showUserData()">Lihat Selengkapnya</button>
    </div>
  </div>
</div>

  <script src="admin.js"></script>

</body>
</html>
