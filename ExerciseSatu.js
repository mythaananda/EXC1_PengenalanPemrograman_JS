// Variabel dan Tipe Data Const dan Let
/* let nama = "Aditya"
nama = "Raihan"
console.log(nama) */

/// Tipe Data
/* const MerkSepatu = "Adidas" //String (Ada Petik 2)
const Ukuran = 34 //Number
const Longgar = true */ //Boolean (True/False)

// Kalo mau bikin file baru tinggal klik kanan di folder sebelah kiri terus pilih New File

// Input
/* const Input = require('prompt-sync')( {sigint: true} )
const Sapa = "Halo "
const Nama = Input("Masukkan Nama: ")
const Lahir = Number(Input("Masukkan Tahun Lahir: ")) //Number itu konversi dari string ke int
const Umur = 2025 - Lahir

console.log(Sapa + Nama)
console.log(`Halo ${Nama}, Umur ${Umur}`)

const a = 5
const b = 5
console.log(a+b.toString()) */ // Harusnya kan kalo 5 + 5 itu 10, tapi karena kita tambahkan to string di belakang, jadinya tipe data yang b itu string, maka jadilah 55.

// Operasi Matematika
/* const a = 10
const b = 4

console.log(a + b)
console.log(a - b)
console.log(a * b)
console.log(a / b)
console.log(a % b)

// Operator Logika
console.log(a < b)
console.log(a <= b)
console.log(a > b)
console.log(a >= b)
console.log(a !== b) //Mengecek apakah kedua bilangan berbeda
console.log(a === b) */

// Conditional
/* const input = require('prompt-sync')({ sigint: true })
const nilai = Number(input("Masukkan nilai: "))

if(nilai > 75) {
    console.log("A")
} else {
    console.log("remedial")
} */

// Array
/* const kegiatan = ["Makan", "Belajar", "Tidur"]
// urutan array = index
// index dimulai dari 0

console.log(kegiatan[0]) // Makan
console.log(kegiatan[1]) // Belajar
console.log(kegiatan[2]) // Tidur */

// Objek
/* const siswa = {
    nama: "Budi",
    umur: 17,
    lulus: true
}

// Ternary Operator
const lulus = siswa.lulus ? "lulus" : "tidak lulus" // jika siswa lulus itu true maka cetak lulus, jika tidak maka cetak tidak lulus
console.log(`Ada seorang siswa bernama ${siswa.nama}, Umurnya ${siswa.umur}, Dia ${lulus}`)
 */

/* // Perulangan (For)
for(let i = 1; i <= 5; i++) {
    console.log("Push up ke-" + i)
} */

// Function
/* function greeting() {
    return console.log("Halo, selamat pagi")
}

const tambah = (a, b) => {
    return a + b
}

let hasil = tambah(5, 5)
console.log(hasil) */

