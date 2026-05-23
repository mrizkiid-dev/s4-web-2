var app = new Vue({
    el: '#app',
    data: {
        pengirimanList: [
            { kode: "REG", nama: "JNE Regular" },
            { kode: "EXP", nama: "JNE Express" }
        ],
        paket: [
            { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
            { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
        ],
        tracking: {
            "DO2025-001": {
                nim: "123456789",
                nama: "Rina Wulandari",
                ekspedisi: "JNE Regular",
                tanggalKirim: "2025-08-25",
                paket: "PAKET-UT-001",
                total: 120000,
                perjalanan: [
                    { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                    { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" }
                ]
            }
        },
        formDO: { nim: '', nama: '', ekspedisi: '', paketKode: '' },
        selectedDO: null,
        dataLogistik: []
    },
    computed: {
        nextDoNumber: function() {
            const tahun = new Date().getFullYear(); 
            const keys = Object.keys(this.tracking);
            let lastNum = 0;
            
            keys.forEach(key => {
                if(key.startsWith(`DO${tahun}-`)) {
                    const numPart = parseInt(key.split('-')[1]);
                    if(numPart > lastNum) lastNum = numPart;
                }
            });
            
            const nextNum = String(lastNum + 1).padStart(3, '0');
            return `DO${tahun}-${nextNum}`;
        },
        
        detailPaketDipilih: function() {
            if (!this.formDO.paketKode) return null;
            return this.paket.find(p => p.kode === this.formDO.paketKode);
        }
    },
    methods: {
        buatDO: function() {
            if(!this.formDO.nim || !this.formDO.nama || !this.formDO.ekspedisi || !this.formDO.paketKode) {
                alert('Mohon lengkapi seluruh kolom formulir pemesanan DO!');
                return;
            }

            const noDOBaru = this.nextDoNumber;
            const tglSekarang = new Date().toISOString().split('T')[0]; 
            const jamSekarang = new Date().toTimeString().split(' ')[0];

            this.$set(this.tracking, noDOBaru, {
                nim: this.formDO.nim,
                nama: this.formDO.nama,
                ekspedisi: this.formDO.ekspedisi,
                tanggalKirim: tglSekarang,
                paket: this.formDO.paketKode,
                total: this.detailPaketDipilih.harga,
                perjalanan: [
                    { waktu: `${tglSekarang} ${jamSekarang}`, keterangan: "Manifes DO Berhasil Dibuat (Gudang UT Pusat)" }
                ]
            });

            alert(`Sukses! Nomor DO baru ${noDOBaru} berhasil diterbitkan.`);
            
            this.formDO = { nim: '', nama: '', ekspedisi: '', paketKode: '' };
        },
        lihatDetailPerjalanan: function(noDO, detailObj) {
            this.selectedDO = noDO;
            this.dataLogistik = detailObj.perjalanan;
        }
    }
});