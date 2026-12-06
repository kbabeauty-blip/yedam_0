import { useState, useEffect } from 'react'

export default function Dashboard() {
  const [tab, setTab] = useState('shop')
  const [shop, setShop] = useState(null)
  const [faqs, setFaqs] = useState([])
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [editingFaq, setEditingFaq] = useState(null)
  const [newFaq, setNewFaq] = useState({ question: '', keywords: '', answer: '' })
  const [showAddFaq, setShowAddFaq] = useState(false)

  useEffect(() => {
    fetch('/api/shop/settings').then((r) => r.json()).then(setShop)
    fetch('/api/shop/faqs').then((r) => r.json()).then(setFaqs)
  }, [])

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  async function saveShop() {
    setSaving(true)
    await fetch('/api/shop/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(shop),
    })
    setSaving(false)
    showToast('저장되었습니다 ✓')
  }

  async function saveFaq(faq) {
    await fetch('/api/shop/faqs', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...faq,
        keywords: typeof faq.keywords === 'string'
          ? faq.keywords.split(',').map((k) => k.trim()).filter(Boolean)
          : faq.keywords,
      }),
    })
    const updated = await fetch('/api/shop/faqs').then((r) => r.json())
    setFaqs(updated)
    setEditingFaq(null)
    showToast('FAQ가 저장되었습니다 ✓')
  }

  async function addFaqSubmit() {
    await fetch('/api/shop/faqs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...newFaq,
        keywords: newFaq.keywords.split(',').map((k) => k.trim()).filter(Boolean),
      }),
    })
    const updated = await fetch('/api/shop/faqs').then((r) => r.json())
    setFaqs(updated)
    setNewFaq({ question: '', keywords: '', answer: '' })
    setShowAddFaq(false)
    showToast('FAQ가 추가되었습니다 ✓')
  }

  async function deleteFaq(id) {
    await fetch(`/api/shop/faqs?id=${id}`, { method: 'DELETE' })
    setFaqs(faqs.filter((f) => f.id !== id))
    showToast('삭제되었습니다')
  }

  if (!shop) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-400 text-lg">로딩 중...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 토스트 */}
      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-5 py-2.5 rounded-full text-sm z-50 shadow-lg">
          {toast}
        </div>
      )}

      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-3">
          <div className="w-8 h-8 bg-[#FEE500] rounded-lg flex items-center justify-center text-sm font-bold">
            K
          </div>
          <h1 className="font-semibold text-gray-800">카카오 상담봇 관리자</h1>
        </div>
      </header>

      {/* 탭 */}
      <div className="max-w-3xl mx-auto px-4 mt-6">
        <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit mb-6">
          {[
            { key: 'shop', label: '샵 정보' },
            { key: 'faq', label: 'FAQ 관리' },
            { key: 'guide', label: '연동 가이드' },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                tab === t.key
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* 샵 정보 탭 */}
        {tab === 'shop' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
            <h2 className="font-semibold text-gray-800 text-lg">샵 기본 정보</h2>
            <p className="text-sm text-gray-500">
              아래 정보는 FAQ 답변 템플릿에 자동으로 반영됩니다.
            </p>

            {[
              { key: 'name', label: '샵 이름', placeholder: '예담 뷰티샵' },
              { key: 'address', label: '주소', placeholder: '서울시 강남구 테헤란로 123' },
              { key: 'phone', label: '전화번호', placeholder: '010-1234-5678' },
              { key: 'hours', label: '운영시간', placeholder: '월~토 10:00-20:00 / 일 휴무' },
              { key: 'reservationLink', label: '예약 링크', placeholder: 'https://booking.naver.com/yourshop' },
              { key: 'instagramLink', label: '인스타그램', placeholder: 'https://instagram.com/yourshop' },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FEE500] focus:border-transparent"
                  value={shop[key] || ''}
                  placeholder={placeholder}
                  onChange={(e) => setShop({ ...shop, [key]: e.target.value })}
                />
              </div>
            ))}

            <button
              onClick={saveShop}
              disabled={saving}
              className="w-full bg-[#FEE500] hover:bg-yellow-400 text-gray-900 font-medium py-2.5 rounded-lg transition-colors disabled:opacity-50"
            >
              {saving ? '저장 중...' : '저장하기'}
            </button>
          </div>
        )}

        {/* FAQ 탭 */}
        {tab === 'faq' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-semibold text-gray-800 text-lg">FAQ 관리</h2>
              <button
                onClick={() => setShowAddFaq(true)}
                className="bg-[#FEE500] hover:bg-yellow-400 text-gray-900 text-sm font-medium px-4 py-2 rounded-lg"
              >
                + 추가
              </button>
            </div>

            <p className="text-sm text-gray-500 mb-4">
              키워드가 포함된 메시지에 자동으로 답변합니다. 없는 질문은 AI가 처리합니다.
            </p>

            {/* 새 FAQ 추가 폼 */}
            {showAddFaq && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 space-y-3">
                <h3 className="font-medium text-sm text-gray-700">새 FAQ 추가</h3>
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FEE500]"
                  placeholder="질문 제목 (예: 주차)"
                  value={newFaq.question}
                  onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                />
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FEE500]"
                  placeholder="키워드 (쉼표로 구분, 예: 주차, 차, 파킹)"
                  value={newFaq.keywords}
                  onChange={(e) => setNewFaq({ ...newFaq, keywords: e.target.value })}
                />
                <textarea
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FEE500] resize-none"
                  rows={3}
                  placeholder="답변 내용 ({{name}}, {{phone}}, {{address}}, {{hours}}, {{reservationLink}} 사용 가능)"
                  value={newFaq.answer}
                  onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                />
                <div className="flex gap-2">
                  <button
                    onClick={addFaqSubmit}
                    className="bg-[#FEE500] hover:bg-yellow-400 text-gray-900 text-sm font-medium px-4 py-2 rounded-lg"
                  >
                    추가
                  </button>
                  <button
                    onClick={() => setShowAddFaq(false)}
                    className="text-sm text-gray-500 px-4 py-2 rounded-lg hover:bg-gray-100"
                  >
                    취소
                  </button>
                </div>
              </div>
            )}

            {faqs.map((faq) => (
              <div key={faq.id} className="bg-white rounded-xl border border-gray-200 p-4">
                {editingFaq?.id === faq.id ? (
                  <div className="space-y-3">
                    <input
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FEE500]"
                      value={editingFaq.question}
                      onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                    />
                    <input
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FEE500]"
                      value={Array.isArray(editingFaq.keywords) ? editingFaq.keywords.join(', ') : editingFaq.keywords}
                      placeholder="키워드 (쉼표로 구분)"
                      onChange={(e) => setEditingFaq({ ...editingFaq, keywords: e.target.value })}
                    />
                    <textarea
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FEE500] resize-none"
                      rows={4}
                      value={editingFaq.answer}
                      onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => saveFaq(editingFaq)}
                        className="bg-[#FEE500] hover:bg-yellow-400 text-gray-900 text-sm font-medium px-4 py-2 rounded-lg"
                      >
                        저장
                      </button>
                      <button
                        onClick={() => setEditingFaq(null)}
                        className="text-sm text-gray-500 px-4 py-2 rounded-lg hover:bg-gray-100"
                      >
                        취소
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-medium text-sm text-gray-800 mb-1">{faq.question}</div>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {faq.keywords.map((k) => (
                            <span key={k} className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full">
                              {k}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs text-gray-500 whitespace-pre-line line-clamp-2">
                          {faq.answer}
                        </p>
                      </div>
                      <div className="flex gap-2 ml-3 shrink-0">
                        <button
                          onClick={() => setEditingFaq({ ...faq })}
                          className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded hover:bg-gray-100"
                        >
                          수정
                        </button>
                        <button
                          onClick={() => deleteFaq(faq.id)}
                          className="text-xs text-red-400 hover:text-red-600 px-2 py-1 rounded hover:bg-red-50"
                        >
                          삭제
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 연동 가이드 탭 */}
        {tab === 'guide' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
            <h2 className="font-semibold text-gray-800 text-lg">카카오 채널 연동 방법</h2>

            {[
              {
                step: '1',
                title: '카카오 채널 개설',
                desc: '카카오 비즈니스(business.kakao.com)에서 채널을 개설하세요.',
              },
              {
                step: '2',
                title: '오픈빌더 접속',
                desc: '카카오 오픈빌더(i.kakao.com/openbuilder)에 접속 후 새 봇을 만드세요.',
              },
              {
                step: '3',
                title: '스킬 서버 등록',
                desc: '아래 웹훅 URL을 "스킬" 메뉴에서 등록하세요.',
              },
              {
                step: '4',
                title: '블록 연결',
                desc: '"폴백 블록"에 스킬을 연결하면 모든 메시지가 이 봇으로 처리됩니다.',
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex gap-4">
                <div className="w-8 h-8 bg-[#FEE500] rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                  {step}
                </div>
                <div>
                  <div className="font-medium text-sm text-gray-800 mb-1">{title}</div>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
              </div>
            ))}

            <div className="bg-gray-900 rounded-xl p-4">
              <div className="text-xs text-gray-400 mb-2">웹훅 URL (스킬 서버 URL)</div>
              <code className="text-green-400 text-sm break-all">
                https://your-domain.com/api/kakao/webhook
              </code>
              <div className="text-xs text-gray-500 mt-2">
                * Vercel, Railway 등에 배포 후 실제 도메인으로 교체하세요
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <div className="text-sm font-medium text-blue-800 mb-1">💡 환경 변수 설정 필요</div>
              <p className="text-xs text-blue-600">
                배포 환경에 <code className="bg-blue-100 px-1 rounded">ANTHROPIC_API_KEY</code> 환경 변수를 설정해야 AI 답변이 작동합니다.
              </p>
            </div>
          </div>
        )}

        <div className="h-10" />
      </div>
    </div>
  )
}
