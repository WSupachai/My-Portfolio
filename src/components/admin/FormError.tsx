// ข้อความ error ในฟอร์ม admin (ใช้แทน alert())
export default function FormError({ message }: { message: string | null }) {
  if (!message) return null
  return (
    <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-600">
      {message}
    </p>
  )
}
