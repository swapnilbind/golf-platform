"use client"
import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"

export default function Admin() {
  const [scores, setScores] = useState([])

  useEffect(() => {
    fetchAllScores()
  }, [])

  const fetchAllScores = async () => {
    const { data } = await supabase
      .from("scores")
      .select("*")
      .order("date", { ascending: false })

    setScores(data || [])
  }

  const runDraw = () => {
    alert("Draw executed (demo)")
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-4">Admin Panel</h1>

      <button
        onClick={runDraw}
        className="bg-purple-500 text-white p-2 mb-4"
      >
        Run Monthly Draw
      </button>

      <h2>All Scores:</h2>

      {scores.map((s) => (
        <div key={s.id}>
          User: {s.user_id} | Score: {s.score}
        </div>
      ))}
    </div>
  )
}