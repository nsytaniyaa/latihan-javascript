const listMahasiswa = [
  { nik: '1001', nama: 'Sinta', umur: 20, alamat: 'Jl. Apel', divisi: 'Marketing', manager: false, gaji: 5000000 },
  { nik: '1002', nama: 'Amira', umur: 23, alamat: 'Jl. Jeruk', divisi: 'Frontend Dev', manager: true, gaji: 10000000 },
  { nik: '1003', nama: 'Santi', umur: 19, alamat: 'Jl. Mangga', divisi: 'Digital Marketing', manager: false, gaji: 7000000 },
  { nik: '1004', nama: 'Amara', umur: 21, alamat: 'Jl. Pisang', divisi: 'Administrasi', manager: false, gaji: 4000000 },
  { nik: '1005', nama: 'Aryas', umur: 25, alamat: 'Jl. Durian', divisi: 'Backend Dev', manager: false, gaji: 20000000 },
  { nik: '1006', nama: 'Arkas', umur: 27, alamat: 'Jl. Belimbing', divisi: 'Backend Dev', manager: true, gaji: 20000000 },
  { nik: '1007', nama: 'Laras', umur: 20, alamat: 'Jl. Kelengkeng', divisi: 'Digital Marketing', manager: false, gaji: 7000000 },
  { nik: '1008', nama: 'Dipta', umur: 28, alamat: 'Jl. Nanas', divisi: 'Marketing', manager: true, gaji: 5000000 },
  { nik: '1009', nama: 'Saras', umur: 23, alamat: 'Jl. Stroberi', divisi: 'Administrasi', manager: false, gaji: 4000000 },
  { nik: '1010', nama: 'Clara', umur: 25, alamat: 'Jl. Bluberi', divisi: 'Frontend Dev', manager: true, gaji: 10000000 },
];

function tampilMahasiswa(data) {
  console.log(data[0].nik, '|', data[0].nama, '|', 'Divisi:', data[0].divisi, '|', 'Manager:', data[0].manager, '|', 'Memiliki gaji:', data[0].gaji);
  console.log(data[1].nik, '|', data[1].nama, '|', 'Divisi:', data[1].divisi, '|', 'Manager:', data[1].manager, '|', 'Memiliki gaji:', data[1].gaji);
  console.log(data[2].nik, '|', data[2].nama, '|', 'Divisi:', data[2].divisi, '|', 'Manager:', data[2].manager, '|', 'Memiliki gaji:', data[2].gaji);
  console.log(data[3].nik, '|', data[3].nama, '|', 'Divisi:', data[3].divisi, '|', 'Manager:', data[3].manager, '|', 'Memiliki gaji:', data[3].gaji);
  console.log(data[4].nik, '|', data[4].nama, '|', 'Divisi:', data[4].divisi, '|', 'Manager:', data[4].manager, '|', 'Memiliki gaji:', data[4].gaji);
  console.log(data[5].nik, '|', data[5].nama, '|', 'Divisi:', data[5].divisi, '|', 'Manager:', data[5].manager, '|', 'Memiliki gaji:', data[5].gaji);
  console.log(data[6].nik, '|', data[6].nama, '|', 'Divisi:', data[6].divisi, '|', 'Manager:', data[6].manager, '|', 'Memiliki gaji:', data[6].gaji);
  console.log(data[7].nik, '|', data[7].nama, '|', 'Divisi:', data[7].divisi, '|', 'Manager:', data[7].manager, '|', 'Memiliki gaji:', data[7].gaji);
  console.log(data[8].nik, '|', data[8].nama, '|', 'Divisi:', data[8].divisi, '|', 'Manager:', data[8].manager, '|', 'Memiliki gaji:', data[8].gaji);
  console.log(data[9].nik, '|', data[9].nama, '|', 'Divisi:', data[9].divisi, '|', 'Manager:', data[9].manager, '|', 'Memiliki gaji:', data[9].gaji);
}

tampilMahasiswa(listMahasiswa);
