export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center">
      <div className="bg-gray-900 p-8 rounded-xl w-[400px] shadow-lg text-center">

        <h1 className="text-3xl font-bold mb-6">Golf Platform</h1>

        <p className="text-gray-400 mb-6">
          Track your scores, support charity, and win rewards.
        </p>

        <a
          href="/login"
          className="block bg-blue-500 py-2 rounded hover:bg-blue-600"
        >
          Go to Login
        </a>

      </div>
    </div>
  )
}