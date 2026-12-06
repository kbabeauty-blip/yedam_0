/**
 * 고객 메시지와 FAQ 키워드 매칭
 * 매칭되면 FAQ 답변 반환, 없으면 null
 */
export function matchFaq(message, faqs) {
  const msg = message.toLowerCase().replace(/\s/g, '')

  for (const faq of faqs) {
    for (const keyword of faq.keywords) {
      if (msg.includes(keyword.toLowerCase().replace(/\s/g, ''))) {
        return faq
      }
    }
  }
  return null
}

/**
 * 답변 템플릿에 샵 정보 치환
 */
export function fillTemplate(answer, shop) {
  return answer
    .replace(/{{name}}/g, shop.name)
    .replace(/{{address}}/g, shop.address)
    .replace(/{{phone}}/g, shop.phone)
    .replace(/{{hours}}/g, shop.hours)
    .replace(/{{reservationLink}}/g, shop.reservationLink)
    .replace(/{{instagramLink}}/g, shop.instagramLink)
}
