
import { Hono } from 'hono'
import { serve } from '@hono/node-server'

const app = new Hono()

// Data inventaris laboratorium
interface Inventaris {
  id: number
  nama: string
  kategori: string
  jumlah: number
  kondisi: string
}

let inventaris: Inventaris[] = [
  {
    id: 1,
    nama: 'Komputer Lenovo',
    kategori: 'Komputer',
    jumlah: 20,
    kondisi: 'Baik'
  },
  {
    id: 2,
    nama: 'Proyektor Epson',
    kategori: 'Proyektor',
    jumlah: 3,
    kondisi: 'Baik'
  },
  {
    id: 3,
    nama: 'Switch TP-Link',
    kategori: 'Switch',
    jumlah: 5,
    kondisi: 'Baik'
  },
  {
    id: 4,
    nama: 'Router Mikrotik',
    kategori: 'Router',
    jumlah: 4,
    kondisi: 'Baik'
  }
]

// GET semua inventaris
app.get('/api/inventaris', (c) => {
  return c.json({
    message: 'Berhasil mengambil semua inventaris',
    data: inventaris
  })
})

// GET detail berdasarkan ID
app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))
  const barang = inventaris.find(item => item.id === id)

  if (!barang) {
    return c.json({
      message: 'Data inventaris tidak ditemukan'
    }, 404)
  }

  return c.json({
    message: 'Berhasil mengambil detail inventaris',
    data: barang
  })
})

// POST tambah barang baru
app.post('/api/inventaris', async (c) => {
  try {
    const body = await c.req.json()

    const { nama, kategori, jumlah, kondisi } = body

    if (
      typeof nama !== 'string' || !nama.trim() ||
      typeof kategori !== 'string' || !kategori.trim() ||
      !Number.isInteger(jumlah) || jumlah < 1 ||
      typeof kondisi !== 'string' || !kondisi.trim()
    ) {
      return c.json({
        message: 'Data tidak valid'
      }, 400)
    }

    const barangBaru: Inventaris = {
      id: inventaris.length > 0
        ? Math.max(...inventaris.map(item => item.id)) + 1
        : 1,
      nama: nama.trim(),
      kategori: kategori.trim(),
      jumlah,
      kondisi: kondisi.trim()
    }

    inventaris.push(barangBaru)

    return c.json({
      message: 'Barang berhasil ditambahkan',
      data: barangBaru
    }, 201)

  } catch {
    return c.json({
      message: 'Format JSON tidak valid'
    }, 400)
  }
})

// Menjalankan server
serve({
  fetch: app.fetch,
  port: 3000
})

console.log('Server berjalan di http://localhost:3000')
