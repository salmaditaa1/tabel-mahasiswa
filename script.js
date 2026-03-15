let mahasiswa=[

{nama:"Nadia Elvionita", nim:"123456", jurusan:"Manajemen Pendidikan Islam", ipk:3.9},
{nama:"Salma Dita", nim:"124874", jurusan:"Teknik Informatika", ipk:4.0},
{nama:"Najwa Salsabilla", nim:"345678", jurusan:"Ilmu Alquran dan tafsir", ipk:3.8},
{nama:"Salsabila Zahrani", nim:"456789", jurusan:"kesehatan Masyarakat", ipk:3.9}

];

const tabel=document.getElementById("tabelData");
const search=document.getElementById("search");

function tampilkanData(data){

tabel.innerHTML="";

data.forEach(mhs=>{

let row=`
<tr>
<td>${mhs.nama}</td>
<td>${mhs.nim}</td>
<td>${mhs.jurusan}</td>
<td>${mhs.ipk}</td>
</tr>
`;

tabel.innerHTML+=row;

});

}

tampilkanData(mahasiswa);

document.getElementById("tambah").onclick=function(){

let nama=document.getElementById("nama").value;
let nim=document.getElementById("nim").value;
let jurusan=document.getElementById("jurusan").value;
let ipk=document.getElementById("ipk").value;

mahasiswa.push({nama,nim,jurusan,ipk});

tampilkanData(mahasiswa);

}

search.addEventListener("keyup",function(){

let keyword=this.value.toLowerCase();

let hasil=mahasiswa.filter(mhs=>

mhs.nama.toLowerCase().includes(keyword) ||
mhs.nim.includes(keyword)

);

tampilkanData(hasil);

});

document.querySelectorAll("th").forEach(th=>{

th.addEventListener("click",()=>{

let column=th.dataset.column;

mahasiswa.sort((a,b)=>{

if(a[column] > b[column]) return 1;
if(a[column] < b[column]) return -1;
return 0;

});

tampilkanData(mahasiswa);

});

});