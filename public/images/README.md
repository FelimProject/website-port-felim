# Folder Gambar

Taruh file gambar Anda di sini. Nama file **harus sama persis** dengan yang
dibawah supaya langsung ter-render tanpa ubah kode.

| File | Dipakai di | Ukuran ideal |
| --- | --- | --- |
| `avatar.svg` | Foto profil di section Profile | 800 x 1000 (rasio 4:5) |
| `project-portfolio.svg` | Thumbnail project 1 | 1600 x 900 (16:9) |
| `project-tokoku.svg` | Thumbnail project 2 | 1600 x 900 (16:9) |
| `project-taskflow.svg` | Thumbnail project 3 | 1600 x 900 (16:9) |

SVG placeholder yang ada sekarang bisa langsung dihapus setelah Anda upload
versi JPG/PNG asli.

## Kalau mau pakai format lain (misal `.jpg`)

Ubah path di `src/data/portfolio.ts`:

```ts
export const profile = {
  avatar: "/images/avatar.jpg",
  // ...
};

export const projects = [
  {
    image: "/images/project-portfolio.jpg",
    // ...
  },
];
```

Kalau gambar Anda jauh lebih besar dari ~2000px, compress dulu supaya halaman
tetap cepat (bidik: [squoosh.app](https://squoosh.app)).
