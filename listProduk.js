const listProduk = [
  { produk: 'Kipas Angin', status: true, harga: 500000 },
  { produk: 'Meja', status: true, harga: 1000000 },
  { produk: 'Sofa', status: true, harga: 70000000 },
  { produk: 'Kursi', status: false, harga: 400000 },
  { produk: 'Bupet', status: false, harga: 2000000 },
  { produk: 'Teko', status: false, harga: 200000000 },
  { produk: 'Tumbler', status: true, harga: 700000 },
  { produk: 'Lampu', status: false, harga: 5000000 },
  { produk: 'AC', status: true, harga: 4000000 },
  { produk: 'Pajangan Dinding', status: true, harga: 100000 },
];

function tampilProduk(produk) {
  console.log(produk[0].produk, 'sudah terjual?', produk[0].status, 'Harganya', produk[0].harga);
  console.log(produk[1].produk, 'sudah terjual?', produk[1].status, 'Harganya', produk[1].harga);
  console.log(produk[2].produk, 'sudah terjual?', produk[2].status, 'Harganya', produk[2].harga);
  console.log(produk[3].produk, 'sudah terjual?', produk[3].status, 'Harganya', produk[3].harga);
  console.log(produk[4].produk, 'sudah terjual?', produk[4].status, 'Harganya', produk[4].harga);
  console.log(produk[5].produk, 'sudah terjual?', produk[5].status, 'Harganya', produk[5].harga);
  console.log(produk[6].produk, 'sudah terjual?', produk[6].status, 'Harganya', produk[6].harga);
  console.log(produk[7].produk, 'sudah terjual?', produk[7].status, 'Harganya', produk[7].harga);
  console.log(produk[8].produk, 'sudah terjual?', produk[8].status, 'Harganya', produk[8].harga);
  console.log(produk[9].produk, 'sudah terjual?', produk[9].status, 'Harganya', produk[9].harga);
}

tampilProduk(listProduk);
