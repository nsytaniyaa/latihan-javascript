const listFood = [
  { food: 'Chicken Katsu Besar', harga: 20000 },
  { food: 'Chicken Katsu Kecil', harga: 12000 },
  { food: 'Seblak Ori', harga: 10000 },
  { food: 'Seblak Sosis', harga: 12000 },
  { food: 'Seblak Bakso Ikan', harga: 12000 },
  { food: 'Seblak Campur', harga: 15000 },
  { food: 'Mie Goreng', harga: 8000 },
  { food: 'Mie Rebus', harga: 8000 },
  { food: 'Mie Rebus Double', harga: 15000 },
  { food: 'Mie Goreng Double', harga: 15000 },
];

function tampilMakanan(food) {
  console.log('Menu makanan di Digidreams:', food[0].food, 'Harganya', food[0].harga);
  console.log('Menu makanan di Digidreams:', food[1].food, 'Harganya', food[1].harga);
  console.log('Menu makanan di Digidreams:', food[2].food, 'Harganya', food[2].harga);
  console.log('Menu makanan di Digidreams:', food[3].food, 'Harganya', food[3].harga);
  console.log('Menu makanan di Digidreams:', food[4].food, 'Harganya', food[4].harga);
  console.log('Menu makanan di Digidreams:', food[5].food, 'Harganya', food[5].harga);
  console.log('Menu makanan di Digidreams:', food[6].food, 'Harganya', food[6].harga);
  console.log('Menu makanan di Digidreams:', food[7].food, 'Harganya', food[7].harga);
  console.log('Menu makanan di Digidreams:', food[8].food, 'Harganya', food[8].harga);
  console.log('Menu makanan di Digidreams:', food[9].food, 'Harganya', food[9].harga);
}

tampilMakanan(listFood);
