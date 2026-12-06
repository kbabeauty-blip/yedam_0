import { getShop, getFaqs } from '../../../lib/db'
import { matchFaq, fillTemplate } from '../../../lib/matcher'
import { askClaude } from '../../../lib/claude'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    // 카카오i 오픈빌더 웹훅 형식
    const userRequest = req.body?.userRequest
    const userMessage = userRequest?.utterance?.trim()

    if (!userMessage) {
      return res.status(400).json({ error: 'No message' })
    }

    const shop = getShop()
    const faqs = getFaqs()

    // 1. FAQ 키워드 매칭 시도
    const matched = matchFaq(userMessage, faqs)

    let replyText
    if (matched) {
      replyText = fillTemplate(matched.answer, shop)
    } else if (process.env.ANTHROPIC_API_KEY) {
      replyText = await askClaude(userMessage, shop)
    } else {
      replyText = `안녕하세요 ${shop.name}입니다 😊\n\n더 자세한 문의는 아래로 연락해 주세요!\n📞 ${shop.phone}\n📅 예약: ${shop.reservationLink}`
    }

    // 카카오i 오픈빌더 응답 형식
    return res.status(200).json({
      version: '2.0',
      template: {
        outputs: [
          {
            simpleText: {
              text: replyText,
            },
          },
        ],
      },
    })
  } catch (err) {
    console.error('Webhook error:', err)
    return res.status(200).json({
      version: '2.0',
      template: {
        outputs: [
          {
            simpleText: {
              text: '죄송합니다, 잠시 후 다시 시도해 주세요. 급한 문의는 전화로 연락해 주세요 😊',
            },
          },
        ],
      },
    })
  }
}
