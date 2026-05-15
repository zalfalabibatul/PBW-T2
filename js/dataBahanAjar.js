var app = {
    upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    pengirimanList: [
        { kode: "JNE Regular", nama: "JNE Regular" },
        { kode: "JNE Express", nama: "JNE Express" }
    ],
    paket: [
        { kode: "PAKET IPS Dasar", nama: "001", isi: ["EKMA4116 - Pengantar Manajemen", "EKMA4115 - Pengantar Akuntansi"], harga: 120000 },
        {
            kode: "PAKET IPA Dasar",
            nama: "002",
            isi: [
                "BIOL4201 - Biologi Umum(Praktikum)",
                "FISIP4001 - Dasar - Dasar Sosiologi"
            ],
            harga: 140000
        }
    ],
    stok: [{
            kode: "EKMA4116",
            judul: "Pengantar Manajemen",
            kategori: "MK Wajib",
            upbjj: "Jakarta",
            lokasiRak: "R1-A3",
            harga: 65000,
            qty: 28,
            safety: 20,
            catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
        },
        {
            kode: "EKMA4115",
            judul: "Pengantar Akuntansi",
            kategori: "MK Wajib",
            upbjj: "Jakarta",
            lokasiRak: "R1-A4",
            harga: 60000,
            qty: 7,
            safety: 15,
            catatanHTML: "<strong>Cover baru</strong>"
        },
        {
            kode: "BIOL4201",
            judul: "Biologi Umum (Praktikum)",
            kategori: "Praktikum",
            upbjj: "Surabaya",
            lokasiRak: "R3-B2",
            harga: 80000,
            qty: 12,
            safety: 10,
            catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
        },
        {
            kode: "FISIP4001",
            judul: "Dasar-Dasar Sosiologi",
            kategori: "MK Pilihan",
            upbjj: "Makassar",
            lokasiRak: "R2-C1",
            harga: 55000,
            qty: 2,
            safety: 8,
            catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
        }
    ],
    tracking: {
        "DO2025-0001": {
            nim: "123456789",
            nama: "Rina Wulandari",
            status: "Dalam Perjalanan",
            ekspedisi: "JNE",
            tanggalKirim: "2025-08-25",
            paket: "PAKET-UT-001",
            total: 120000,
            perjalanan: [
                { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
                { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
            ]
        }
    }
};