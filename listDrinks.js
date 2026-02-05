const CoffeeVariantList = [
  { cofvar: 'Cappucino', hargasmall: 8000, hargalarge: 13000 },
  { cofvar: 'Arabica', hargasmall: 8000, hargalarge: 13000 },
  { cofvar: 'Vanilla Latte', hargasmall: 8000, hargalarge: 13000 },
  { cofvar: 'Mocachino', hargasmall: 8000, hargalarge: 13000 },
  { cofvar: 'Espresso', hargasmall: 8000, hargalarge: 13000 },
  { cofvar: 'Coffee Caramel', hargasmall: 8000, hargalarge: 13000 },
];

const NonCoffeeList = [
  { noncoff: 'Matcha', hargasmall: 8000, hargalarge: 13000 },
  { noncoff: 'Red Velvet', hargasmall: 8000, hargalarge: 13000 },
  { noncoff: 'Taro', hargasmall: 8000, hargalarge: 13000 },
  { noncoff: 'Coklat', hargasmall: 8000, hargalarge: 13000 },
];

const TeaVariant = [
  { tevar: 'Es Teh', harga: 3000 },
  { tevar: 'Es Teh Leci', harga: 6000 },
];

function tampilCoffee(list) {
  list.forEach((item) => {
    console.log('Menu Coffee di Digidreams:', item.cofvar, '| Small:', item.hargasmall, '| Large:', item.hargalarge);
  });
}

function tampilNonCoffee(list) {
  list.forEach((item) => {
    console.log('Menu Non-Coffee di Digidreams:', item.noncoff, '| Small:', item.hargasmall, '| Large:', item.hargalarge);
  });
}

function tampilTea(list) {
  list.forEach((item) => {
    console.log('Menu Teh di Digidreams:', item.tevar, '| Harga:', item.harga);
  });
}

tampilCoffee(CoffeeVariantList);
tampilNonCoffee(NonCoffeeList);
tampilTea(TeaVariant);
