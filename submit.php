<?php
// Hubungkan ke database (gantilah dengan detail database Anda)
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "farmasi";

$conn = new mysqli($servername, $username, $password, $dbname);

// Periksa koneksi
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error . ". Kembali ke halaman sebelumnya.");
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nama = $_POST["name"];
    $email = $_POST["email"];
    $nohp = $_POST["nohp"];
    $message = $_POST["message"];

    // Periksa apakah data kosong
    if (empty($nama) || empty($email) || empty($nohp) || empty($message)) {
        die("Harap isi semua kolom. Kembali ke halaman sebelumnya.");
    }

    // Masukkan data ke dalam database (gantilah dengan nama tabel dan kolom sesuai kebutuhan)
    $sql = "INSERT INTO data_pengguna (nama, email, no_hp, message) VALUES ('$nama', '$email', '$nohp', '$message')";

    if ($conn->query($sql) === TRUE) {
        // Notifikasi GUI menggunakan JavaScript
        echo "<script>alert('Data berhasil disimpan');</script>";
        
        // Arahkan langsung ke index.html dengan parameter notifikasi
        header("Location: index.html");
        exit();
         // Penting untuk menghentikan eksekusi skrip setelah header
        
    } else {
        echo "Error: " . $sql . "<br>" . $conn->error . ". Kembali ke halaman sebelumnya.";
    }

    // Tutup koneksi
    $conn->close();
}
?>
