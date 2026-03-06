// 1. MOCK BACKEND (STATE MANAGEMENT)

// Data default untuk percobaan pertama kali web dibuka
const defaultKelas = [
    { id: 1, nama: 'Kelas Alpha', sekolah: 'SMKN 1 BINANGUN', program: 'Jaringan', instruktur: 'Nanda Nurfaiz', status: 'Berjalan', periode: '01 Jan - 31 Mar' },
    { id: 2, nama: 'Kelas Beta', sekolah: 'SMK YAPEK GOMBONG', program: 'Desain', instruktur: 'Adita Dwi Cahyo', status: 'Berjalan', periode: '01 Jan - 31 Mar' },
    { id: 3, nama: 'Kelas Charlie', sekolah: 'SMK PURNAMA 2', program: 'Pemrograman', instruktur: 'Ma\'rifatun W.', status: 'Akan Datang', periode: '01 Apr - 30 Jun' }
];

// Inisialisasi Database Tiruan saat aplikasi dimuat
function initDatabase() {
    // Mengecek apakah data 'injatra_kelas' sudah ada di localStorage
    if (!localStorage.getItem('injatra_kelas')) {
        // Jika belum, simpan data default ke dalam localStorage dalam format String (JSON)
        localStorage.setItem('injatra_kelas', JSON.stringify(defaultKelas));
    }
    
    // Siapkan juga tempat untuk data jurnal/absensi
    if (!localStorage.getItem('injatra_jurnal')) {
        localStorage.setItem('injatra_jurnal', JSON.stringify([]));
    }
}

// Fungsi untuk Mengambil Data Kelas
function getSemuaKelas() {
    const data = localStorage.getItem('injatra_kelas');
    return JSON.parse(data);
}

// Fungsi untuk Menyimpan Data Kelas Baru/Update
function saveSemuaKelas(dataArray) {
    localStorage.setItem('injatra_kelas', JSON.stringify(dataArray));
}


// 2. PENGELOLAAN FORMAT TANGGAL & WAKTU

// Fungsi untuk memformat tanggal ke format Indonesia (Contoh: Kamis, 15 Januari 2026)
function formatTanggalIndo(dateObj) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return dateObj.toLocaleDateString('id-ID', options);
}

// Menampilkan hari ini secara dinamis
function getHariIni() {
    return formatTanggalIndo(new Date());
}


// 3. PENGGANTI ALERT STANDAR (Siap Pakai untuk SweetAlert2)

// Fungsi ini akan membungkus notifikasi agar nantinya mudah diganti dengan SweetAlert2
function showNotif(title, text, icon = 'success') {
    // Jika SweetAlert2 sudah diload di HTML, gunakan itu
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            title: title,
            text: text,
            icon: icon,
            confirmButtonColor: '#059669', // Warna Emerald Tailwind
            borderClasses: 'rounded-2xl'
        });
    } else {
        // Fallback jika library belum ada
        alert(`${title.toUpperCase()}\n${text}`);
    }
}

// Fungsi Mengambil Data Jurnal
function getSemuaJurnal() {
    const data = localStorage.getItem('injatra_jurnal');
    return data ? JSON.parse(data) : [];
}

// Fungsi Menyimpan Jurnal Baru
function saveJurnal(jurnalBaru) {
    const dataJurnal = getSemuaJurnal();
    dataJurnal.push(jurnalBaru);
    localStorage.setItem('injatra_jurnal', JSON.stringify(dataJurnal));
}

// Jalankan inisialisasi saat file diload
initDatabase();

// ==========================================
// 4. DATA MASTER (PROGRAM & INSTRUKTUR)
// ==========================================

const masterProgram = ['Jaringan', 'Desain Grafis', 'Pemrograman Web', 'Digital Marketing'];
const masterInstruktur = ['Nanda Nurfaiz', 'Adita Dwi Cahyo', 'Ma\'rifatun W.', 'Ahmad Fauzi'];

function getMasterProgram() {
    return masterProgram;
}

function getMasterInstruktur() {
    // Di aplikasi nyata, ini akan mengambil data dari localStorage yang diinput di halaman Data Instruktur
    return masterInstruktur;
}

// ==========================================
// 5. SIMULASI SISTEM LOGIN (SESSION MANAGEMENT)
// ==========================================

function checkLogin() {
    // Cek apakah ada data user di localStorage
    const userAktif = JSON.parse(localStorage.getItem('injatra_user'));
    const currentPage = window.location.pathname.split('/').pop();

    // Jika belum login dan tidak sedang di halaman login, tendang ke index.html
    if (!userAktif && currentPage !== 'index.html' && currentPage !== '') {
        window.location.href = 'index.html';
    } 
    // Jika sudah login, setel nama user di Header (jika elemennya ada)
    else if (userAktif) {
        // Mencari elemen HTML yang biasanya berisi nama user di pojok kanan atas
        const namaUserElements = document.querySelectorAll('.nama-user-aktif');
        namaUserElements.forEach(el => {
            el.innerText = userAktif.nama;
        });
        
        const roleUserElements = document.querySelectorAll('.role-user-aktif');
        roleUserElements.forEach(el => {
            el.innerText = userAktif.role === 'admin' ? 'Administrator' : `Instruktur ${userAktif.program || ''}`;
        });
    }
}

function prosesLogout() {
    localStorage.removeItem('injatra_user');
    window.location.href = 'index.html';
}

// Jalankan pengecekan login setiap kali halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    checkLogin();
});