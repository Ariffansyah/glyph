import { failedChecks } from './result'

export interface Credentials {
  readonly username: string
  readonly password: string
}

const USERNAME = /^[a-z0-9_]{3,20}$/

export function checkCredentials({ username, password }: Credentials): string[] {
  return failedChecks([
    [!USERNAME.test(username), 'Nama pengguna 3 sampai 20 karakter: huruf kecil, angka, atau garis bawah.'],
    [password.length < 8 || password.length > 72, 'Kata sandi 8 sampai 72 karakter.'],
  ])
}
