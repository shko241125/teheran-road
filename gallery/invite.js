const by = (id) => document.getElementById(id)
const address = by('address')
const result = by('result')
let issued = 0
function selectAddress() {
  address.focus()
  address.select()
  address.setSelectionRange(0, address.value.length)
}
address.onclick = selectAddress
by('copy').onclick = async () => {
  const request = ++issued
  try {
    await navigator.clipboard.writeText(address.value)
    if (request === issued) result.textContent = '게임 링크를 복사했습니다.'
  } catch {
    if (request !== issued) return
    selectAddress()
    result.textContent = '선택한 주소를 길게 누르거나 복사해 주세요.'
  }
}
if (navigator.share) {
  const share = by('send')
  share.hidden = false
  share.onclick = async () => {
    const request = ++issued
    result.textContent = ''
    try {
      await navigator.share({ title: '테헤란로 심야선', url: address.value })
    } catch (e) {
      if (request === issued && e.name !== 'AbortError')
        result.textContent = '링크 복사나 초대장 저장을 이용해 주세요.'
    }
  }
}
if (location.protocol === 'file:') {
  by('ticket').href = by('startRide').href = '../Nightline.html'
  by('low').href = '../Nightline.html?lite=1'
}
