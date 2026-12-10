// app/login/page.tsx
import { login } from '@/src/app/login/action'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
      <form className="flex flex-col gap-4 w-full max-w-sm bg-white p-8 rounded shadow">
        <h1 className="text-2xl font-bold text-center mb-4 text-black">เข้าสู่ระบบ</h1>

        {error && (
          <p role="alert" className="rounded border border-red-200 bg-red-50 p-2 text-sm text-red-600">
            อีเมลหรือรหัสผ่านไม่ถูกต้อง
          </p>
        )}

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm text-gray-600">Email:</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="border p-2 rounded text-black"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-sm text-gray-600">Password:</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="border p-2 rounded text-black"
          />
        </div>

        <div className="flex gap-2 mt-4">
          <button
            formAction={login}
            className="bg-blue-500 text-white p-2 rounded flex-1 hover:bg-blue-600"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  )
}
