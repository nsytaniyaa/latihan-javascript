const listGame = [
  { game: 'Mobile Legends', suka: false },
  { game: 'Roblox', suka: true },
  { game: 'PubG', suka: false },
  { game: 'FreeFire', suka: false },
  { game: 'Pou', suka: false },
  { game: 'Cooking Mama', suka: true },
  { game: 'Dinner Dash', suka: false },
  { game: 'Feeding Frenzy', suka: true },
  { game: 'Pizza Frenzy', suka: false },
  { game: 'Minecraft', suka: true },
];

function tampilGame(data) {
  console.log('Awan suka bermain game:', data[0].game, 'sampai lupa waktu', data[0].suka);
  console.log('Tasya suka bermain game:', data[1].game, 'sampai lupa waktu', data[1].suka);
  console.log('Listya suka bermain game:', data[2].game, 'sampai lupa waktu', data[2].suka);
  console.log('Tri suka bermain game:', data[3].game, 'sampai lupa waktu', data[3].suka);
  console.log('Graha suka bermain game:', data[4].game, 'sampai lupa waktu', data[4].suka);
  console.log('Doddy bermain game:', data[5].game, 'sampai lupa waktu', data[5].suka);
  console.log('Wahyu suka bermain game:', data[6].game, 'sampai lupa waktu', data[6].suka);
  console.log('Niya suka bermain game:', data[7].game, 'sampai lupa waktu', data[7].suka);
  console.log('Sasya suka bermain game:', data[8].game, 'sampai lupa waktu', data[8].suka);
  console.log('Olla suka bermain game:', data[9].game, 'sampai lupa waktu', data[9].suka);
}

tampilGame(listGame);
