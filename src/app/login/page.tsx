"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function Page() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError("")

    const validUsername = "admin"
    const validPassword = "500500"

    if (username === validUsername && password === validPassword) {
      // Successful login — set a simple client-side session flag and navigate to main dashboard
      try {
        localStorage.setItem("isAdmin", "1")
      } catch (e) {
        // ignore storage errors (e.g., SSR safety)
      }
      router.push("/")
      return
    }

    // Failed login — show friendly error message
    setError("اسم المستخدم أو كلمة المرور غير صحيحة")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#bed3c3] to-white px-4" dir="rtl">
      <main className="w-full max-w-sm bg-white rounded-lg shadow-2xl p-6 sm:p-8">
        <header className="mb-6 text-center">
          <Image src="/d-logo.png.webp" alt="الدقة والتحكم" width={56} height={56} className="mx-auto" />
          <h1 className="mt-2 text-lg font-medium text-[#212e53]">تسجيل الدخول للنظام</h1>
        </header>

        {error && (
          <div className="mb-4 text-center">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block mb-1 text-sm text-gray-700">اسم المستخدم</label>
            <input
              id="username"
              name="username"
              type="text"
              required
              value={username}
              // Temporary: suppress hydration warnings caused by third-party
              // browser extensions or injected attributes. This avoids the
              // console error while we identify and remove the root cause.
              // Remove this prop after resolving the injection issue.
              suppressHydrationWarning
              onChange={(e) => setUsername(e.target.value)}
              placeholder="ادخل اسم المستخدم"
              className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4a919e]"
            />
          </div>

          <div>
            <label htmlFor="password" className="block mb-1 text-sm text-gray-700">كلمة المرور</label>
            <input
              id="password"
              type="password"
              required
              value={password}
              suppressHydrationWarning
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4a919e]"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <a href="#" className="text-[#4a919e] hover:underline">نسيت كلمة المرور</a>
          </div>

          <div>
            <button
              type="submit"
              // suppressHydrationWarning added to avoid console hydration
              // mismatch noise while diagnosing third-party DOM injections.
              suppressHydrationWarning
              className="w-full py-2 px-4 bg-[#212e53] hover:bg-[#4a919e] text-white font-medium rounded-lg transition-colors"
            >
              تسجيل الدخول
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}
