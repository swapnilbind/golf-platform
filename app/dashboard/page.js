"use client"
import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"

export default function Dashboard() {
  const [scores, setScores] = useState([])
  const [newScore, setNewScore] = useState("")

  useEffect(() => {
    getScores()
  }, [])

  const getScores = async () => {
    const user = (await supabase.auth.getUser()).data.user

    if (!user) {
      window.location.href = "/login"
      return
    }

    const { data } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false })

    setScores(data || [])
  }

  const addScore = async () => {
    const user = (await supabase.auth.getUser()).data.user

    if (!user) {
      window.location.href = "/login"
      return
    }

    // ✅ Validation
    if (!newScore || newScore < 1 || newScore > 45) {
      alert("Score must be between 1 and 45")
      return
    }

    // Insert new score
    await supabase.from("scores").insert([
      {
        user_id: user.id,
        score: parseInt(newScore),
        date: new Date().toISOString()
      }
    ])

    // Fetch updated scores
    const { data } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false })

    // Keep only latest 5
    if (data && data.length > 5) {
      const extra = data.slice(5)

      for (const s of extra) {
        await supabase.from("scores").delete().eq("id", s.id)
      }
    }

    // Fetch final data
    const { data: finalData } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false })

    setScores(finalData || [])
    setNewScore("")
  }

 return (
  <div className="min-h-screen bg-black text-white flex justify-center items-center">
    <div className="bg-gray-900 p-8 rounded-xl w-[400px] shadow-lg">

      <h1 className="text-3xl font-bold mb-6 text-center">Dashboard</h1>

      <button className="bg-green-500 w-full py-2 rounded mb-4 hover:bg-green-600">
        Subscribe (Mock)
      </button>

      <div className="flex gap-2 mb-4">
        <input
          type="number"
          placeholder="Enter score (1–45)"
          value={newScore}
          onChange={(e) => setNewScore(e.target.value)}
          className="flex-1 p-2 rounded bg-gray-800 border border-gray-700"
        />

        <button
          onClick={addScore}
          className="bg-blue-500 px-4 rounded hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      <h2 className="mb-2 font-semibold">Your Last 5 Scores</h2>
      <div className="bg-gray-800 p-3 rounded mb-4">
        {scores.map((s) => (
          <div key={s.id} className="flex justify-between border-b border-gray-700 py-1">
            <span>{s.score}</span>
            <span className="text-sm text-gray-400">
              {new Date(s.date).toLocaleDateString()}
            </span>
          </div>
        ))}
      </div>

      <h2 className="mb-2 font-semibold">Select Charity</h2>
      <select className="w-full p-2 rounded bg-gray-800 border border-gray-700 mb-4">
        <option>Save Earth</option>
        <option>Child Care</option>
      </select>

      <button className="bg-purple-500 w-full py-2 rounded hover:bg-purple-600">
        Run Draw (Demo)
      </button>

    </div>
  </div>
)
}
<a href="/admin" className="text-yellow-400 block mt-4">
  Go to Admin Panel
</a>
