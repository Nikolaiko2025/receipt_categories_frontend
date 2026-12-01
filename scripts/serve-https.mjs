import { X509Certificate } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { networkInterfaces } from 'node:os'
import { preview } from 'vite'

try {
  const [key, cert] = await Promise.all([
    readFile(new URL('../certs/localhost-key.pem', import.meta.url)),
    readFile(new URL('../certs/localhost.pem', import.meta.url)),
  ])

  const certificate = new X509Certificate(cert)
  const lan = Object.values(networkInterfaces()).flat().find((info) =>
    info?.family === 'IPv4' && !info.internal && certificate.checkIP(info.address),
  )
  if (!lan) {
    throw new Error('Сетевой IPv4 из сертификата не найден. Проверь адрес Wi-Fi и обнови сертификат при необходимости.')
  }

  // Preview отдаёт готовую сборку и использует маршруты /api и /image из vite.config.ts.
  const server = await preview({
    preview: {
      host: lan.address,
      port: 3443,
      strictPort: true,
      https: { key, cert },
    },
  })
  server.printUrls()
} catch (error) {
  console.error(error.code === 'ENOENT'
    ? 'Нет сертификата или ключа в certs/. См. раздел «Лабораторная 7» в readme.md.'
    : error.message)
  process.exitCode = 1
}
