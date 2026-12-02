import { mountSiteAssistant } from './site-assistant.js'
import { renderPage } from './pages.js'
import './style.css'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { createIcons, Sparkles, WandSparkles, Clock, Phone, MessagesSquare, Workflow, ChartNoAxesCombined, Signal, Wifi, BatteryFull, Plus, Mic, Play, MessageCircle, RefreshCw, Search, Layers } from 'lucide'

const isHome = renderPage(gsap, ScrollTrigger)
mountSiteAssistant()
createIcons({ icons: { Sparkles, WandSparkles, Clock, Phone, MessagesSquare, Workflow, ChartNoAxesCombined, Signal, Wifi, BatteryFull, Plus, Mic, Play, MessageCircle, RefreshCw, Search, Layers } })
gsap.registerPlugin(ScrollTrigger)
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis({ lerp: 0.1, stopInertiaOnNavigate: true })
  const tick = time => lenis.raf(time * 1000)
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)
  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
})

const menu = document.querySelector('.menu')
const nav = document.querySelector('.nav-links')
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'))
const routePath = path => path.replace(/\/+$/, '') || '/'
for (const link of nav.querySelectorAll('a')) {
  const url = new URL(link.href)
  if (url.origin === location.origin && routePath(url.pathname) === routePath(location.pathname) && !url.hash) {
    link.setAttribute('aria-current', 'page')
  }
}
nav.addEventListener('click', event => {
  const link = event.target.closest('a')
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (link.getAttribute('aria-current') === 'page') event.preventDefault()
  if (menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    if (event.defaultPrevented) menu.focus({preventScroll: true})
  }
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})

const dropdowns = [...document.querySelectorAll('.nav-dropdown')]
function closeDropdowns(except) {
  dropdowns.filter(item => item !== except).forEach(item => { item.open = false })
}
dropdowns.forEach(item => item.addEventListener('toggle', () => {
  if (item.open) closeDropdowns(item)
}))
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-dropdown, .nav-group')) closeDropdowns()
})
document.addEventListener('keydown', event => {
  const open = dropdowns.find(item => item.open)
  if (event.key === 'Escape' && open) {
    closeDropdowns()
    if (menu.getAttribute('aria-expanded') !== 'false' || !menu.checkVisibility()) open.querySelector('summary').focus()
  }
})

if (isHome) setupHome()

function setupHome() {
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

const flow = document.querySelector('.workflow')
const paths = flow.querySelector('.workflow-lines')
const signal = flow.querySelector('.flow-signal')
const services = [...flow.querySelectorAll('.service')]
const inbox = flow.querySelector('.inbox')
const routePaths = services.map(service => {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('pathLength', '1')
  path.setAttribute('stroke', service.style.getPropertyValue('--accent'))
  path.setAttribute('stroke-width', '2')
  path.setAttribute('fill', 'none')
  paths.append(path)
  return path
})

function layoutRoutes() {
  const bounds = flow.getBoundingClientRect()
  // Offset geometry stays stable while GSAP transforms the cards.
  const signalX = signal.offsetLeft + signal.offsetParent.offsetLeft + signal.offsetWidth / 2
  const signalY = signal.offsetTop + signal.offsetParent.offsetTop + signal.offsetHeight / 2
  const targetX = inbox.offsetLeft
  const targetY = inbox.offsetTop + inbox.offsetHeight / 2
  const stack = services[0].offsetParent
  const left = stack.offsetLeft
  const right = left + stack.offsetWidth
  const split = left - (left - signalX) * 0.28
  const join = right + (targetX - right) * 0.6
  flow.querySelector('svg').setAttribute('viewBox', '0 0 ' + bounds.width + ' ' + bounds.height)
  services.forEach((service, index) => {
    const y = stack.offsetTop + service.offsetTop + service.offsetHeight / 2
    routePaths[index].setAttribute('d',
      'M ' + signalX + ' ' + signalY + ' H ' + (split - 22) +
      ' Q ' + split + ' ' + signalY + ' ' + split + ' ' + (signalY + (y - signalY) * 0.3) +
      ' V ' + (y + (signalY - y) * 0.22) + ' Q ' + split + ' ' + y + ' ' + (split + 18) + ' ' + y +
      ' H ' + (join - 15) + ' Q ' + join + ' ' + y + ' ' + join + ' ' + (y + (targetY - y) * 0.26) +
      ' V ' + (targetY + (y - targetY) * 0.24) + ' Q ' + join + ' ' + targetY + ' ' + (join + 15) + ' ' + targetY + ' H ' + targetX)
  })
}
new ResizeObserver(layoutRoutes).observe(flow)
layoutRoutes()

const stage = document.querySelector('.publishing-stage')
const replay = stage.querySelector('#replay')
const count = stage.querySelector('#schedule-count')
const events = [...stage.querySelectorAll('.event')]
const defaultCount = count.textContent
const motion = gsap.matchMedia()
motion.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.channels .mascot-head', {
    yPercent: 105, scale: 0.76, autoAlpha: 0, duration: 0.82, ease: 'back.out(1.22)',
    scrollTrigger: { trigger: '.mascot-stage', start: 'top 76%', toggleActions: 'restart none none reset' }
  })

  gsap.timeline({scrollTrigger: {trigger: flow, start: 'top 75%', toggleActions: 'restart none none reset'}})
    .from('.flow-start img', {y: 46, rotation: -12, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.7)'})
    .from(signal, {scale: 0, duration: 0.38, ease: 'back.out(2)'}, '-=0.18')
    .fromTo(routePaths, {strokeDasharray: '1 1', strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 0.9, stagger: 0.19}, '-=0.08')
    .from(services, {x: -46, y: 16, scale: 0.82, autoAlpha: 0, stagger: 0.19, duration: 0.53, ease: 'back.out(1.35)'}, '<+=0.3')
    .from(inbox, {scale: 0.85, x: -18, autoAlpha: 0, duration: 0.45, ease: 'back.out(1.4)'}, '-=0.07')
    .from('.inbox li', {x: 18, autoAlpha: 0, stagger: 0.14, duration: 0.36}, '-=0.13')

  let schedule
  function resetSchedule() {
    schedule?.kill()
    stage.querySelectorAll('.calendar-flight').forEach(card => card.remove())
    gsap.set(events, {clearProps: 'visibility,opacity,transform'})
    count.textContent = defaultCount
  }
  function playSchedule() {
    resetSchedule()
    const stageBox = stage.getBoundingClientRect()
    schedule = gsap.timeline()
    count.textContent = '0 scheduled · Example campaign'
    events.forEach((event, index) => {
      const marker = stage.querySelector('.queue-card[data-date="' + event.parentElement.dataset.day + '"]')
      const start = marker.getBoundingClientRect()
      const end = event.getBoundingClientRect()
      const time = index * 0.32
      schedule.set(event, {autoAlpha: 0}, 0)
      if (start.width) {
        const clone = marker.cloneNode(true)
        clone.classList.add('calendar-flight')
        clone.setAttribute('aria-hidden', 'true')
        stage.append(clone)
        gsap.set(clone, {left: start.left - stageBox.left, top: start.top - stageBox.top, width: start.width, autoAlpha: 0})
        schedule.set(clone, {autoAlpha: 1}, time)
          .to(clone, {x: end.left - start.left, y: end.top - start.top, scale: 0.93, duration: 0.6, ease: 'power2.inOut'}, time)
          .call(() => clone.remove(), [], time + 0.6)
      }
      schedule.fromTo(event, {autoAlpha: 0, scale: 0.88}, {autoAlpha: 1, scale: 1, duration: 0.32, ease: 'back.out(1.7)'}, time + 0.6)
        .call(() => { count.textContent = (index + 1) + ' scheduled · Example campaign' }, [], time + 0.7)
    })
  }
  ScrollTrigger.create({trigger: stage, start: 'top 75%', onEnter: playSchedule, onEnterBack: playSchedule})
  replay.hidden = false
  replay.addEventListener('click', playSchedule)
  return () => {
    resetSchedule()
    replay.hidden = true
    replay.removeEventListener('click', playSchedule)
  }
})


const sun = document.querySelector('.day-glow')
const moon = document.querySelector('.day-moon')
const sky = document.querySelector('.day-section')
const sunTrack = document.querySelector('#sun-track')
const orbitLength = sunTrack.getTotalLength()
let scrollPhase = 0.12

function updateSky() {
  const phase = scrollPhase
  const point = sunTrack.getPointAtLength(orbitLength * phase)
  for (const body of [sun, moon]) {
    body.style.left = (point.x / 10) + '%'
    body.style.top = (point.y / 144 * 100) + '%'
  }
  sky.classList.toggle('night', phase >= 0.63)
}

updateSky()

motion.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.fromTo('.publishing-notes article', { y: 22, autoAlpha: 0.45 }, {
    y: 0, autoAlpha: 1, stagger: 0.13, duration: 0.85, ease: 'power3.out',
    scrollTrigger: { trigger: '.publishing-notes', start: 'top 88%', once: true }
  })
  gsap.from('.day-cards li', {
    y: 30, opacity: 0.3, stagger: 0.12, duration: 0.65, ease: 'power3.out',
    scrollTrigger: { trigger: '.day-cards', start: 'top 84%', toggleActions: 'restart none none reset' }
  })
  ScrollTrigger.create({
    trigger: sky, start: 'top 83%', end: 'bottom 54%',
    onUpdate: trigger => {
      scrollPhase = 0.08 + trigger.progress * 0.84
      updateSky()
    }
  })
})

const enquiryStages = [
  ['BrandMint enquiry assistant', 'Hi! I saw your ad. Can you help automate our lead follow-up?', 'Yes. Where do most of your enquiries come from today?', 'Automated reply received'],
  ['BrandMint enquiry assistant', 'Mostly our website and Meta ads. An afternoon call works best.', 'Thanks. I’ve saved your requirements and preferred callback window.', 'Requirements captured'],
  ['BrandMint enquiry assistant', 'Can you make sure your team has that context?', 'Your enquiry and the campaign source are now in our CRM, ready for the team to review.', 'CRM updated'],
  ['BrandMint enquiry assistant', 'Perfect, thanks!', 'A team member will follow up to confirm a suitable time.', 'Handed off to sales']
]
const enquiryButtons = [...document.querySelectorAll('[data-stage]')]
const enquiryFields = ['channel', 'request', 'response', 'status'].map(key => document.querySelector('#enquiry-' + key))
const enquiryScreen = document.querySelector('.enquiry-screen')
let replyAnimation
let nextMessage
let typingIndicator = document.createElement('span')
typingIndicator.className = 'phone-typing'
typingIndicator.textContent = 'Typing…'
typingIndicator.hidden = true
enquiryScreen.querySelector('.chat-message.incoming').before(typingIndicator)

function showEnquiry(index, autoplay = false) {
  clearTimeout(nextMessage)
  replyAnimation?.kill()
  enquiryScreen.setAttribute('aria-live', autoplay ? 'off' : 'polite')
  enquiryButtons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)))
  enquiryStages[index].forEach((copy, position) => { enquiryFields[position].textContent = copy })
  const [outgoingBubble, incomingBubble] = enquiryScreen.querySelectorAll('.chat-message')
  const incoming = [outgoingBubble, incomingBubble, enquiryFields[3]]
  gsap.set(incoming, {clearProps:'opacity,visibility,transform'})
  typingIndicator.hidden = true

  if (!reduced.matches) {
    typingIndicator.hidden = false
    replyAnimation = gsap.timeline()
      .from(incoming[0], {x: 14, autoAlpha: 0, duration: 0.28})
      .from(incoming.slice(1), {y: 12, autoAlpha: 0, stagger: 0.14, duration: 0.36,
        onStart: () => { typingIndicator.hidden = true }}, 0.88)
  }
  if (autoplay && !reduced.matches && index < enquiryStages.length - 1) {
    nextMessage = setTimeout(() => showEnquiry(index + 1, true), 3300)
  }
}
enquiryButtons.forEach(button => button.addEventListener('click', () => showEnquiry(Number(button.dataset.stage))))
reduced.addEventListener('change', () => {
  if (reduced.matches) showEnquiry(Number(enquiryButtons.find(button => button.getAttribute('aria-pressed') === 'true').dataset.stage))
})
motion.add('(prefers-reduced-motion: no-preference)', () => {
  const trigger = ScrollTrigger.create({
    trigger: '.phone-shell', start: 'top 80%', onEnter: () => showEnquiry(0, true),
    onLeave: () => clearTimeout(nextMessage), onLeaveBack: () => clearTimeout(nextMessage)
  })
  return () => { trigger.kill(); clearTimeout(nextMessage) }
})
const scenarios = [
  ['Follow up with new enquiries and flag anyone who needs a call.', ['New enquiries identified', 'Follow-up drafts ready for review', 'Callback requests flagged']],
  ['Find enquiries that requested a callback this week.', ['Callback requests grouped', 'Preferred times added to the CRM', 'Sales notified to confirm a time']],
  ['Flag messages that need a person before replying.', ['Unclear and sensitive requests held for review', 'Conversation context attached', 'Team member assigned']]
]
const scenarioButtons = [...document.querySelectorAll('[data-scenario]')]
const scenarioResult = document.querySelector('.assistant-result')
const assistantPrompt = scenarioResult.querySelector('.bubble')
const assistantSteps = [...scenarioResult.querySelectorAll('li')]
let assistantAnimation
let assistantHasPlayed = false
function animateAssistant() {
  assistantAnimation?.revert()
  if (reduced.matches) return
  assistantHasPlayed = true
  assistantAnimation = gsap.timeline()
    .fromTo(assistantPrompt, {clipPath:'inset(0 100% 0 0 round 9px)'}, {clipPath:'inset(0 0% 0 0 round 9px)',duration:.55,ease:'power2.out'})
    .fromTo(assistantSteps, {opacity:0,y:12,scale:.98}, {opacity:1,y:0,scale:1,stagger:.28,duration:.33,ease:'power3.out'}, '+=.12')
}
motion.add('(prefers-reduced-motion: no-preference)', () => {
  ScrollTrigger.create({trigger:scenarioResult,start:'top 89%',once:true,onEnter:() => {
    if (!assistantHasPlayed) animateAssistant()
  }})
})
reduced.addEventListener('change', () => {
  if (reduced.matches) assistantAnimation?.revert()
})
scenarioButtons.forEach(button => button.addEventListener('click', () => {
  const [request, results] = scenarios[Number(button.dataset.scenario)]
  scenarioButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)))
  assistantPrompt.textContent = request
  assistantSteps.forEach((item, index) => { item.textContent = results[index] })
  animateAssistant()
}))

}

