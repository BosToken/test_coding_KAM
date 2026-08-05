# Revenue Dashboard

Revenue Dashboard merupakan aplikasi frontend berbasis **React + Vite** yang digunakan untuk mengakses Go REST API. Dashboard menyediakan fitur autentikasi, monitoring server, visualisasi data, serta manajemen record revenue.

---

# Teknologi

- React 19
- Vite
- Axios
- React Bootstrap
- Chart.js
- React ChartJS 2
- Docker
- Docker Compose

---

# Fitur

- Login (JWT Authentication)
- Dashboard
- Health Status
- Statistik API
- Grafik Pendapatan per Situs
- Distribusi Pendapatan per User
- Data Table
- Search Record
- Detail Record
- Tambah Record
- Hapus Record
- Pagination

---

# Requirement

- Node.js 22+
- Docker Desktop (Opsional)
- Backend Go REST API

Default Backend

```
http://127.0.0.1:8080
```

---

# Persiapan

Salin file konfigurasi environment.

```bash
cp .env.example .env
```

atau pada Windows

```powershell
copy .env.example .env
```

---

# Konfigurasi

Project menyediakan dua mode deployment.

## Local Development

```env
IS_FRONTEND_DOCKER=false
IS_BACKEND_DOCKER=false
```

Frontend dijalankan menggunakan

```bash
npm run dev
```

Backend dijalankan langsung dari komputer host.

---

## Docker Deployment

```env
IS_FRONTEND_DOCKER=true
IS_BACKEND_DOCKER=true
```

Frontend dijalankan menggunakan Docker.

Backend dijalankan menggunakan Docker.

---

> **Penting**
>
> Pastikan **Frontend** dan **Backend** dijalankan menggunakan mode yang sama.
>
> **Benar**
>
> - Local + Local
> - Docker + Docker
>
> **Tidak Direkomendasikan**
>
> - Local + Docker
> - Docker + Local
>
> Menjalankan kedua service pada mode yang berbeda dapat menyebabkan perbedaan alamat host dan konfigurasi jaringan.

---

# Menjalankan Secara Lokal

Install dependency

```bash
npm install
```

Jalankan aplikasi

```bash
npm run dev
```

Frontend

```
http://localhost:5173
```

---

# Menjalankan Menggunakan Docker

Build image

```bash
docker compose build
```

Jalankan container

```bash
docker compose up
```

atau

```bash
docker compose up -d
```

Frontend

```
http://localhost:7007
```

Menghentikan container

```bash
docker compose down
```
