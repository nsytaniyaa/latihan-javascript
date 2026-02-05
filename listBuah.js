const listBuah = [
  { buah: 'Apel', kematangan: false, harga: 50000 },
  { buah: 'Jeruk', kematangan: true, harga: 10000 },
  { buah: 'Mangga', kematangan: false, harga: 70000 },
  { buah: 'Pisang', kematangan: false, harga: 40000 },
  { buah: 'Durian', kematangan: false, harga: 20000 },
  { buah: 'Belimbing', kematangan: true, harga: 20000 },
  { buah: 'Kelengkeng', kematangan: false, harga: 70000 },
  { buah: 'Nanas', kematangan: true, harga: 50000 },
  { buah: 'Stroberi', kematangan: false, harga: 40000 },
  { buah: 'Bluberi', kematangan: true, harga: 10000 },
];

function tampilBuah(data) {
  console.log(data[0].buah, 'Kematangan:', data[0].kematangan, 'Harga perkilo:', data[0].harga);
  console.log(data[1].buah, 'Kematangan:', data[1].kematangan, 'Harga perkilo:', data[1].harga);
  console.log(data[2].buah, 'Kematangan:', data[2].kematangan, 'Harga perkilo:', data[2].harga);
  console.log(data[3].buah, 'Kematangan:', data[3].kematangan, 'Harga perkilo:', data[3].harga);
  console.log(data[4].buah, 'Kematangan:', data[4].kematangan, 'Harga perkilo:', data[4].harga);
  console.log(data[5].buah, 'Kematangan:', data[5].kematangan, 'Harga perkilo:', data[5].harga);
  console.log(data[6].buah, 'Kematangan:', data[6].kematangan, 'Harga perkilo:', data[6].harga);
  console.log(data[7].buah, 'Kematangan:', data[7].kematangan, 'Harga perkilo:', data[7].harga);
  console.log(data[8].buah, 'Kematangan:', data[8].kematangan, 'Harga perkilo:', data[8].harga);
  console.log(data[9].buah, 'Kematangan:', data[9].kematangan, 'Harga perkilo:', data[9].harga);
}

tampilBuah(listBuah);
