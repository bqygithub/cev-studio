import { supabase } from '@/lib/supabase'

interface Submission {
  id: string
  name: string
  email: string
  message: string
  created_at: string
}

export default async function AdminPage() {
  const { data, error } = await supabase
    .from('contact_submissions')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return <div className="p-10 text-red-400">Error: {error.message}</div>
  }

  return (
    <main className="bg-[#0a0a0a] min-h-screen text-[#f0ede6] p-10">
      <h1 className="text-3xl font-black uppercase tracking-widest mb-2">
        Submissions
      </h1>
      <p className="text-white/30 text-sm mb-10">
        {data.length} total message{data.length !== 1 ? 's' : ''}
      </p>

      <div className="flex flex-col gap-4">
        {data.map((s: Submission) => (
          <div
            key={s.id}
            className="border border-white/10 p-6 rounded-sm"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-bold text-sm">{s.name}</p>
                <p className="text-[#c8f064] text-xs">{s.email}</p>
              </div>
              <p className="text-white/20 text-xs">
                {new Date(s.created_at).toLocaleString()}
              </p>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">{s.message}</p>
          </div>
        ))}

        {data.length === 0 && (
          <p className="text-white/30 text-sm">No submissions yet.</p>
        )}
      </div>
    </main>
  )
}
