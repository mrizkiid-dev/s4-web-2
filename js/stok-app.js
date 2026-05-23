var app = new Vue({
    el: '#app',
    data: {
        upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
        kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
        stok: [
            { kode: "EKMA4116", judul: "Pengantar Manajemen", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A3", harga: 65000, qty: 28, safety: 20, catatanHTML: "<em>Edisi 2024, cetak ulang</em>" },
            { kode: "EKMA4115", judul: "Pengantar Akuntansi", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A4", harga: 60000, qty: 7, safety: 15, catatanHTML: "<strong>Cover baru</strong>" },
            { kode: "BIOL4201", judul: "Biologi Umum (Praktikum)", kategori: "Praktikum", upbjj: "Surabaya", lokasiRak: "R3-B2", harga: 80000, qty: 12, safety: 10, catatanHTML: "Butuh <u>pendingin</u> untuk kit basah" },
            { kode: "FISIP4001", judul: "Dasar-Dasar Sosiologi", kategori: "MK Pilihan", upbjj: "Makassar", lokasiRak: "R2-C1", harga: 55000, qty: 2, safety: 8, catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder" }
        ],

        filterUpbjj: '',
        filterKategori: '',
        filterReorder: '',
        sortBy: 'judul',

        formBaru: { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: 'R1-A1', harga: 0, qty: 0, safety: 0 },
        errors: { kode: '', judul: '', kategori: '', upbjj: '' }
    },
    watch: {
        filterUpbjj: function (newVal, oldVal) {
            this.filterKategori = ''; 
            console.log(`Watcher: UT Daerah berubah dari ${oldVal} ke ${newVal}. Reset filter kategori.`);
        },
        sortBy: function(newSort) {
            console.log(`Watcher: Aturan pengurutan diubah menjadi berdasarkan: ${newSort}`);
        }
    },
    computed: {
        filteredStok: function() {
            let data = [...this.stok];

            if (this.filterUpbjj) {
                data = data.filter(item => item.upbjj === this.filterUpbjj);
            }

            if (this.filterUpbjj && this.filterKategori) {
                data = data.filter(item => item.kategori === this.filterKategori);
            }

            if (this.filterReorder === 'critical') {
                data = data.filter(item => item.qty === 0 || item.qty < item.safety);
            }

            data.sort((a, b) => {
                if (this.sortBy === 'judul') {
                    return a.judul.localeCompare(b.judul);
                } else {
                    return a[this.sortBy] - b[this.sortBy];
                }
            });

            return data;
        }
    },
    methods: {
        resetFilter: function() {
            this.filterUpbjj = '';
            this.filterKategori = '';
            this.filterReorder = '';
            this.sortBy = 'judul';
        },
        tambahStok: function() {
            this.errors = { kode: '', judul: '', kategori: '', upbjj: '' };
            let valid = true;

            if (!this.formBaru.kode) { this.errors.kode = 'Kode MK wajib diisi!'; valid = false; }
            if (!this.formBaru.judul) { this.errors.judul = 'Judul MK wajib diisi!'; valid = false; }
            if (!this.formBaru.kategori) { this.errors.kategori = 'Pilih kategori dahulu!'; valid = false; }
            if (!this.formBaru.upbjj) { this.errors.upbjj = 'Pilih UT daerah dahulu!'; valid = false; }

            if (valid) {
                this.stok.push({
                    kode: this.formBaru.kode.toUpperCase(),
                    judul: this.formBaru.judul,
                    kategori: this.formBaru.kategori,
                    upbjj: this.formBaru.upbjj,
                    lokasiRak: this.formBaru.lokasiRak || 'R1',
                    harga: this.formBaru.harga || 0,
                    qty: this.formBaru.qty || 0,
                    safety: this.formBaru.safety || 0,
                    catatanHTML: '<em>Data baru ditambahkan</em>'
                });
                
                // Reset Form
                this.formBaru = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: 'R1-A1', harga: 0, qty: 0, safety: 0 };
                alert('Data Stok baru berhasil ditambahkan!');
            }
        },
        hapusItem: function(kode) {
            this.stok = this.stok.filter(item => item.kode !== kode);
        }
    }
});