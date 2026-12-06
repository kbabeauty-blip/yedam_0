import { getFaqs, addFaq, updateFaq, deleteFaq } from '../../../lib/db'

export default function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json(getFaqs())
  }

  if (req.method === 'POST') {
    const faq = addFaq(req.body)
    return res.status(201).json(faq)
  }

  if (req.method === 'PUT') {
    const { id, ...data } = req.body
    const updated = updateFaq(Number(id), data)
    if (!updated) return res.status(404).json({ error: 'Not found' })
    return res.status(200).json(updated)
  }

  if (req.method === 'DELETE') {
    const { id } = req.query
    deleteFaq(Number(id))
    return res.status(200).json({ ok: true })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
