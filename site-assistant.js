import { findCompanyAnswers } from './company-knowledge.js'

export function mountSiteAssistant() {
  document.body.insertAdjacentHTML('beforeend', `<aside class="site-assistant" aria-label="BrandMint assistant">
    <div class="site-assistant-panel" id="site-assistant-panel" hidden><header><strong>BrandMint Assistant</strong><button class="button assistant-close" type="button" aria-label="Close assistant">×</button></header>
    <p>Ask about BrandMint’s services, programs, ventures or referrals.</p><form class="assistant-question"><label for="assistant-question">Your question</label><div><input id="assistant-question" name="question" type="search" maxlength="240" required><button class="button solid" type="submit">Ask</button></div></form><div class="assistant-topics">
    <button class="button" type="button" data-topic="referral">Refer a friend</button><button class="button" type="button" data-topic="solutions">Explore AI solutions</button><button class="button" type="button" data-topic="contact">Talk to the team</button>
    </div><div class="site-assistant-answer" aria-live="polite"></div></div>
    <button class="button solid assistant-launch" type="button" aria-expanded="false" aria-controls="site-assistant-panel"><span class="assistant-launch-mark" aria-hidden="true">✦</span>Ask BrandMint</button></aside>`)
  const widget = document.querySelector('.site-assistant')
  const panel = widget.querySelector('.site-assistant-panel')
  const launch = widget.querySelector('.assistant-launch')
  const close = widget.querySelector('.assistant-close')
  const answer = widget.querySelector('.site-assistant-answer')
  const topics = {
    referral: ['When your friend connects with our team and eligibility is confirmed, you can both claim a free audit.', '/refer-a-friend/', 'Open the referral form'],
    solutions: ['Explore lead follow-up, campaign creative and recurring work.', '/solutions/', 'See AI solutions'],
    contact: ['Tell our team which workflow you want to improve.', '/contact/', 'Contact BrandMint']
  }
  function setOpen(open) {
    panel.hidden = !open
    launch.setAttribute('aria-expanded', String(open))
    const focusTarget = open ? widget.querySelector('#assistant-question') : launch
    focusTarget.focus()
  }
  launch.addEventListener('click', () => setOpen(panel.hidden))
  close.addEventListener('click', () => setOpen(false))
  widget.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false)
  })
  widget.querySelector('.assistant-question').addEventListener('submit', event => {
    event.preventDefault()
    const matches = findCompanyAnswers(event.currentTarget.elements.question.value)
    answer.replaceChildren()
    const entries = matches.length ? matches : [{
      title: 'Contact the team',
      message: 'I couldn’t find that in BrandMint’s public information. The team can help with the details.',
      url: '/contact/'
    }]
    for (const entry of entries) {
      const result = document.createElement('div')
      const copy = document.createElement('p')
      copy.textContent = entry.message
      const link = document.createElement('a')
      link.href = entry.url
      link.textContent = entry.title
      result.append(copy, link)
      answer.append(result)
    }
  })
  widget.querySelectorAll('[data-topic]').forEach(button => button.addEventListener('click', () => {
    const [message, url, label] = topics[button.dataset.topic]
    const copy = document.createElement('p')
    copy.textContent = message
    const link = document.createElement('a')
    link.href = url
    link.textContent = label
    answer.replaceChildren(copy, link)
  }))
}
