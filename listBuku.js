const BookList = [
  { book: 'Aldebaran', penulis: 'Tere Liye', th_terbit: 2024, status: true },
  { book: 'Cinta Bundadari', penulis: 'Nonna A.', th_terbit: 2025, status: false },
  { book: 'Heartbreak Motel', penulis: 'Ika Natassa', th_terbit: 2022, status: false },
  { book: 'Laut Bercerita', penulis: 'Leila S. Chudori', th_terbit: 2021, status: true },
  { book: 'Home Sweet Loan', penulis: 'Almira Bastari', th_terbit: 2022, status: true },
  { book: 'Si Putih/Lumpu', penulis: 'Tere Liye', th_terbit: 2021, status: false },
  { book: '172 Days', penulis: 'Nadzira Shafa', th_terbit: 2022, status: true },
  { book: 'Layangan Putus', penulis: 'Mommy ASF', th_terbit: 2021, status: true },
  { book: 'Melangkah', penulis: 'JS. Khairen', th_terbit: 2021, status: true },
  { book: 'Laut Tengah', penulis: 'Berliana Kimberly', th_terbit: 2022, status: false },
];

function tampilBuku(books) {
  console.log(books[0].book, '-', books[0].penulis, '(', books[0].th_terbit, ')', '||', 'Status Peminjaman:', books[0].status);
  console.log(books[1].book, '-', books[1].penulis, '(', books[1].th_terbit, ')', '||', 'Status Peminjaman:', books[1].status);
  console.log(books[2].book, '-', books[2].penulis, '(', books[2].th_terbit, ')', '||', 'Status Peminjaman:', books[2].status);
  console.log(books[3].book, '-', books[3].penulis, '(', books[3].th_terbit, ')', '||', 'Status Peminjaman:', books[3].status);
  console.log(books[4].book, '-', books[4].penulis, '(', books[4].th_terbit, ')', '||', 'Status Peminjaman:', books[4].status);
  console.log(books[5].book, '-', books[5].penulis, '(', books[5].th_terbit, ')', '||', 'Status Peminjaman:', books[5].status);
  console.log(books[6].book, '-', books[6].penulis, '(', books[6].th_terbit, ')', '||', 'Status Peminjaman:', books[6].status);
  console.log(books[7].book, '-', books[7].penulis, '(', books[7].th_terbit, ')', '||', 'Status Peminjaman:', books[7].status);
  console.log(books[8].book, '-', books[8].penulis, '(', books[8].th_terbit, ')', '||', 'Status Peminjaman:', books[8].status);
  console.log(books[9].book, '-', books[9].penulis, '(', books[9].th_terbit, ')', '||', 'Status Peminjaman:', books[9].status);
}

tampilBuku(BookList);
