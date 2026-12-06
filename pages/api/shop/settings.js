import { getShop, updateShop } from '../../../lib/db'

export default function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json(getShop())
  }

  if (req.method === 'PUT') {
    const updated = updateShop(req.body)
    return res.status(200).json(updated)
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
