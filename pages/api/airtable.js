const BASE_ID    = 'appmbUpFp9DIBgWLL'
const EQ_TABLE   = 'tblVGsNUA1EHhkFq2'
const PROJ_TABLE = 'tblTtglk4CaV2Zk9U'

async function fetchAll(tableId, token) {
  let records = [], offset
  do {
    const url = `https://api.airtable.com/v0/${BASE_ID}/${tableId}` + (offset ? `?offset=${offset}` : '')
    const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } })
    const d = await r.json()
    if (!r.ok) throw new Error(d.error?.message || 'Airtable error')
    records = records.concat(d.records)
    offset = d.offset
  } while (offset)
  return records
}

export default async function handler(req, res) {
  const token = process.env.AIRTABLE_TOKEN
  if (!token) return res.status(500).json({ error: 'AIRTABLE_TOKEN env var not set' })

  try {
    if (req.method === 'GET') {
      const [equipment, projects] = await Promise.all([
        fetchAll(EQ_TABLE, token),
        fetchAll(PROJ_TABLE, token),
      ])
      return res.status(200).json({ equipment, projects })
    }

    if (req.method === 'POST') {
      const { name } = req.body
      const r = await fetch(`https://api.airtable.com/v0/${BASE_ID}/${PROJ_TABLE}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: { 'Project Name': name, 'Project Status': 'Active' } }),
      })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error?.message)
      return res.status(200).json(d)
    }

    if (req.method === 'PATCH') {
      const { projectId, linkedItems } = req.body
      const r = await fetch(`https://api.airtable.com/v0/${BASE_ID}/${PROJ_TABLE}/${projectId}`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: { 'Assigned Equipment': linkedItems } }),
      })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error?.message)
      return res.status(200).json(d)
    }

    res.status(405).json({ error: 'Method not allowed' })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
}