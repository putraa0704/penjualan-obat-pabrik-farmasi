function showUserData() {
  var xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
      var userData = JSON.parse(this.responseText);
      
      var table =
        "<table border='1'><tr><th>Nama</th><th>Email</th><th>No HP</th><th>Message</th></tr>";
    var count = 0;
      for (var i = 0; i < userData.length; i++) {
        count++;
        table +=
          "<tr><td>" +
          userData[i].nama +
          "</td><td>" +
          userData[i].email +
          "</td><td>" +
          userData[i].no_hp +
          "</td><td>" +
          userData[i].message +
          "</td></tr>";
      }

      table += "</table>";
      var card = document.querySelector('.card');
      card.innerHTML = table;

      var backButton = document.createElement('button');
      backButton.className = 'btn btn-back';
      backButton.innerHTML = 'Kembali';
      backButton.onclick = function () {
        card.innerHTML =
          "<h3>Data Pengguna</h3><p>Jumlah Pengguna: " + count + "</p><button class='btn' onclick='showUserData()'>Lihat Selengkapnya</button>";
        card.appendChild(backButton); // Menambahkan tombol kembali kembali ke card
        backButton.style.display = 'none'; // Menyembunyikan tombol kembali
      };

      card.appendChild(backButton);
    }
  };

  xhr.open('GET', 'getuserdata.php', true);
  xhr.send();
}