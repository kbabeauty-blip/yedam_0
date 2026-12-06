import fs from 'fs'
import path from 'path'

const DATA_PATH = path.join(process.cwd(), 'data', 'shop.json')

const DEFAULT_DATA = {
  shop: {
    name: '예담 뷰티샵',
    address: '서울시 강남구 테헤란로 123',
    phone: '010-1234-5678',
    hours: '월~토 10:00-20:00 / 일요일 휴무',
    reservationLink: 'https://booking.naver.com/yourshop',
    instagramLink: 'https://instagram.com/yourshop',
  },
  faqs: [
    {
      id: 1,
      question: '가격',
      keywords: ['가격', '요금', '얼마', '비용', '가격표'],
      answer: '💄 시술 가격 안내\n\n• 기본 클렌징: 30,000원\n• 수분 집중 케어: 50,000원\n• 리프팅 관리: 80,000원\n• 패키지 (5회권): 20% 할인\n\n자세한 상담은 아래 링크로 예약해 주세요 😊',
    },
    {
      id: 2,
      question: '예약',
      keywords: ['예약', '예약하고', '예약하기', '예약 가능', '부킹', '잡고'],
      answer: '📅 예약 안내\n\n아래 네이버 예약 링크로 간편하게 예약하실 수 있어요!\n👉 {{reservationLink}}\n\n전화 예약도 가능합니다: {{phone}}',
    },
    {
      id: 3,
      question: '위치',
      keywords: ['위치', '어디', '주소', '찾아가', '오는 길', '어떻게'],
      answer: '📍 위치 안내\n\n{{address}}\n\n네이버 지도에서 "{{name}}"으로 검색하시면 쉽게 찾으실 수 있어요 🗺️',
    },
    {
      id: 4,
      question: '운영시간',
      keywords: ['영업', '운영', '시간', '오픈', '몇시', '언제까지', '휴무'],
      answer: '⏰ 운영 시간\n\n{{hours}}\n\n공휴일은 별도로 공지드립니다 📢',
    },
    {
      id: 5,
      question: '주차',
      keywords: ['주차', '차', '파킹'],
      answer: '🚗 주차 안내\n\n건물 지하 주차장 이용 가능합니다.\n2시간 무료 주차권 제공해 드려요 😊',
    },
  ],
}

function ensureDataDir() {
  const dir = path.dirname(DATA_PATH)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  if (!fs.existsSync(DATA_PATH)) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(DEFAULT_DATA, null, 2))
  }
}

export function getData() {
  ensureDataDir()
  const raw = fs.readFileSync(DATA_PATH, 'utf-8')
  return JSON.parse(raw)
}

export function saveData(data) {
  ensureDataDir()
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2))
}

export function getShop() {
  return getData().shop
}

export function getFaqs() {
  return getData().faqs
}

export function updateShop(shopData) {
  const data = getData()
  data.shop = { ...data.shop, ...shopData }
  saveData(data)
  return data.shop
}

export function updateFaq(id, faqData) {
  const data = getData()
  const idx = data.faqs.findIndex((f) => f.id === id)
  if (idx === -1) return null
  data.faqs[idx] = { ...data.faqs[idx], ...faqData }
  saveData(data)
  return data.faqs[idx]
}

export function addFaq(faq) {
  const data = getData()
  const newId = Math.max(0, ...data.faqs.map((f) => f.id)) + 1
  const newFaq = { id: newId, ...faq }
  data.faqs.push(newFaq)
  saveData(data)
  return newFaq
}

export function deleteFaq(id) {
  const data = getData()
  data.faqs = data.faqs.filter((f) => f.id !== id)
  saveData(data)
}
