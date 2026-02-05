const listSnack = [
  { snack: 'Burger', harga: 13000 },
  { snack: 'Mix Platter', harga: 13000 },
  { snack: 'French Fries', harga: 10000 },
  { snack: 'Banana Pop', harga: 8000 },
  { snack: 'Singkong Presto', harga: 7000 },
  { snack: 'Tempura', harga: 7000 },
  { snack: 'Siomay Goreng', harga: 7000 },
  { snack: 'Basreng', harga: 7000 },
  { snack: 'Sempol', harga: 7000 },
  { snack: 'Otak - Otak', harga: 7000 },
  { snack: 'Snack', harga: 3000 },
  { snack: 'Snack Kecil', harga: 2000 },
  { snack: 'Tambahan Tempura 1pcs', harga: 1000 },
];

function tampilSnack(food) {
  console.log('Menu snack di Digidreams:', food[0].snack, 'Harganya', food[0].harga);
  console.log('Menu snack di Digidreams:', food[1].snack, 'Harganya', food[1].harga);
  console.log('Menu snack di Digidreams:', food[2].snack, 'Harganya', food[2].harga);
  console.log('Menu snack di Digidreams:', food[3].snack, 'Harganya', food[3].harga);
  console.log('Menu snack di Digidreams:', food[4].snack, 'Harganya', food[4].harga);
  console.log('Menu snack di Digidreams:', food[5].snack, 'Harganya', food[5].harga);
  console.log('Menu snack di Digidreams:', food[6].snack, 'Harganya', food[6].harga);
  console.log('Menu snack di Digidreams:', food[7].snack, 'Harganya', food[7].harga);
  console.log('Menu snack di Digidreams:', food[8].snack, 'Harganya', food[8].harga);
  console.log('Menu snack di Digidreams:', food[9].snack, 'Harganya', food[9].harga);
}

tampilSnack(listSnack);
