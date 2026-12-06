import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

/**
 * FAQ에 없는 질문을 Claude AI로 처리
 */
export async function askClaude(userMessage, shop) {
  const systemPrompt = `당신은 "${shop.name}" 뷰티샵의 친절한 상담 어시스턴트입니다.

샵 정보:
- 이름: ${shop.name}
- 주소: ${shop.address}
- 전화: ${shop.phone}
- 운영시간: ${shop.hours}
- 예약링크: ${shop.reservationLink}

규칙:
1. 항상 친절하고 따뜻하게 답변하세요
2. 모르는 정보는 전화나 예약링크로 안내하세요
3. 답변은 간결하게 3-5줄 이내로 작성하세요
4. 이모지를 적절히 활용하세요
5. 한국어로 답변하세요`

  const response = await client.messages.create({
    model: 'claude-haiku-5-5',
    max_tokens: 300,
    system: systemPrompt,
    messages: [{ role: 'user', content: userMessage }],
  })

  return response.content[0].text
}
