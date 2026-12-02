import { renderReferral } from './referral.js'
const officialPages = {
  about: 'about/',
  'our-works': 'our-works/',
  'how-we-work': 'business-growth/',
  'business-growth': 'business-growth/',
  'quantum-weave': 'quantum-weave/',
  ventures: 'ventures/',
  academy: 'academy/',
  'ai-agents-bangalore': 'ai-agents-bangalore/',
  'whatsapp-automation-bangalore': 'whatsapp-automation-bangalore/',
  blog: 'blog/'
}

const localPages = {
  solutions: {
    name: 'Solutions', title: 'Find the right automation for the job.',
    intro: 'Choose a starting point for lead follow-up, marketing, or repetitive work.',
    image: 'robot-think-cutout.png', steps: ['Capture enquiries', 'Create campaign assets', 'Connect recurring tasks'],
    content: `<section class="section wrap" id="solutions-programs"></section>`
  },
  'business-growth': {
    name: 'Business Growth', title: 'Turn scattered activity into a growth system.',
    intro: 'Find where enquiries stall, prioritise the gaps, and connect the work across marketing, sales and operations.',
    image: 'wand.png', steps: ['Diagnose the bottleneck', 'Implement a practical workflow', 'Measure and improve'],
    content: `<section class="section wrap"><div class="center"><h2>Where do enquiries get stuck?</h2><p>Select a stage to see what a connected workflow could change.</p></div><div id="growth-workbench"></div>
    <div class="route-band" id="scan"><div><h3>Start with a Quantum Growth Scan</h3><p>Review where leads drop off, which steps can improve now, and where AI could help. Identify a practical first workflow to test.</p></div><a class="button solid" href="/contact/">Discuss your workflow</a></div></section>
    <section class="section wrap" id="consultation"><h2>What changes from enquiry to follow-up?</h2><div class="growth-reference"><figure><img src="/media/wand.png" alt="" loading="lazy"><table><thead><tr><th scope="col">Capability</th><th scope="col">BrandMint AI workflow</th><th scope="col">What your team gains</th></tr></thead><tbody><tr><th scope="row">Enquiry capture</th><td><span aria-hidden="true">✓</span> One assigned queue</td><td>Clear ownership from first contact</td></tr><tr><th scope="row">Follow-up</th><td><span aria-hidden="true">✓</span> Approved rules and handoff</td><td>A next step after each reply</td></tr><tr><th scope="row">Customer context</th><td><span aria-hidden="true">✓</span> A shared CRM record</td><td>Conversation history at handoff</td></tr><tr><th scope="row">Performance</th><td><span aria-hidden="true">✓</span> Track outcomes and gaps</td><td>Visibility into stalled enquiries</td></tr></tbody></table></figure><aside class="growth-receipt"><h3>Give every enquiry a clear next step.</h3><p>Start with the stage where leads are most likely to stall.</p><dl><div><dt>First response</dt><dd>Time to reply</dd></div><div><dt>Handoffs</dt><dd>Requests awaiting review</dd></div><div><dt>Follow-up</dt><dd>Leads overdue</dd></div></dl><a class="button solid" href="/contact/">Discuss your priorities</a></aside></div></section>
    <section class="section wrap route-detail" id="implementation"><div><h2>Business AI &amp; Automation Setup</h2><p>The work moves from diagnosis through implementation, measurement and documentation.</p></div><ol class="route-process"><li><h3>Understand and prioritise</h3><p>Map how enquiries arrive, who follows up, and where context gets lost. Choose the highest-priority bottleneck.</p></li><li><h3>Build and measure</h3><p>Connect the relevant tools, define handoff rules, and agree on what to track, such as time to first response or the share of enquiries assigned an owner.</p></li><li><h3>Improve and document</h3><p>Review missed handoffs and exceptions, refine the workflow, and write down how the team should run it.</p></li></ol></section>
    <section class="section wrap route-detail"><div><h2>AI Business Partner</h2><p>Ongoing support for teams that need help taking a growth plan through implementation.</p><a class="button solid page-next" href="/contact/">Discuss ongoing support</a></div><div class="product-grid"><article class="product-tile"><h3>Positioning and demand</h3><p>Clarify messaging, test offers, and connect campaigns to lead follow-up.</p></article><article class="product-tile"><h3>Operations and automation</h3><p>Improve WhatsApp and CRM workflows, document playbooks, and review what is working.</p></article></div></section>`
  },
  'quantum-weave': {
    name: 'Quantum Weave', title: 'Connect community demand to manufacturing.',
    intro: 'Quantum Weave is BrandMint’s venture for community commerce and merchandise, bringing buyers, creators, suppliers and manufacturers into one workflow.',
    image: 'head.png', steps: ['Discover and visualise the design', 'Prepare and validate a quote', 'Route the order to production'],
    content: `<section class="section wrap"><div class="center"><h2>Follow a community merchandise order.</h2><p>See how an example teamwear request moves from an idea to a production brief.</p></div><div id="weave-workbench"></div>
    <div class="route-band"><div><h3>One workflow for buyers, creators and manufacturers</h3><p>Quantum Weave connects design discovery, quote preparation and production routing.</p></div><a class="button solid" href="https://quantumweaveai.io/">Visit Quantum Weave</a></div></section>
    <section class="section wrap route-detail"><div><h2>What each team brings to the order.</h2><p>A shared order brief keeps customer requirements, design decisions and production details together.</p></div><ol class="route-process"><li><h3>Communities and institutions</h3><p>Define who needs the merchandise, the quantities, and when the order needs to arrive.</p></li><li><h3>Creators and buyers</h3><p>Use the design visualiser to review the artwork and confirm specifications before a quote is approved.</p></li><li><h3>Suppliers and manufacturers</h3><p>Receive a validated brief for factory assignment, production and delivery.</p></li></ol></section>
    <section class="section wrap route-detail"><div><h2>Education and employability</h2><p>Quantum Weave × JobMatrix is positioned as an AI-enabled placement workflow for colleges and career-services teams.</p></div><div class="product-tile"><h3>From student profile to placement follow-up</h3><p>Students prepare a profile, explore matches, and track applications. Placement teams can use that context to identify where a student needs help.</p><a class="button page-next" href="/contact/?topic=jobmatrix#write-enquiry">Ask about Quantum Weave × JobMatrix</a></div></section>`
  },
  ventures: {
    name: 'Ventures', title: 'Build ventures around practical problems.',
    intro: 'BrandMint develops business systems, products and intellectual property around opportunities worth validating.',
    image: 'calendar.png', steps: ['Identify an opportunity', 'Validate the workflow', 'Build and improve the venture'],
    content: `<section class="section wrap venture-showcase"><div class="venture-feature"><div class="venture-illustration"><img src="/media/wand.png" alt="" loading="lazy"><span>Community</span><span>Design</span><span>Production</span></div><div class="venture-story"><h2>Quantum Weave</h2><p>BrandMint’s community commerce venture follows a merchandise request from early demand through design visualisation, quoting and factory routing.</p><a class="button solid" href="/quantum-weave/">Explore the venture</a></div></div>
      <div class="venture-path"><h2>How we develop a venture</h2><div class="venture-benefits">
      <article class="venture-benefit"><div class="venture-visual"><div class="venture-stage-icon" aria-hidden="true"><i data-lucide="search"></i></div><span>Buyer requests</span><span>Recurring requirements</span></div><h3>Find recurring demand</h3><p>Map who has the problem, what they do today, and which steps repeat. In community merchandise, that can mean coordinating quantities, sizes and design approvals across a group.</p></article>
      <article class="venture-benefit"><div class="venture-visual"><div class="venture-stage-icon" aria-hidden="true"><i data-lucide="workflow"></i></div><span>Design preview</span><span>Quote ready for review</span></div><h3>Prove one complete workflow</h3><p>Test a specific journey with the people who use it. For Quantum Weave, that means following a merchandise brief through visualisation, quoting and supplier handoff.</p></article>
      <article class="venture-benefit"><div class="venture-visual"><div class="venture-stage-icon" aria-hidden="true"><i data-lucide="layers"></i></div><span>Production brief</span><span>Handoff documented</span></div><h3>Build what can scale</h3><p>Document the information each team needs and keep approvals visible. Invest in the parts of the workflow that prove repeatable.</p></article>
      <article class="venture-benefit"><div class="venture-visual"><div class="venture-stage-icon" aria-hidden="true"><i data-lucide="refresh-cw"></i></div><span>Pilot results reviewed</span><span>Next test agreed</span></div><h3>Improve after launch</h3><p>Review where approvals slow down or details get lost. Use feedback from buyers and suppliers to improve the next order before expanding.</p></article>
      </div></div><div class="route-band"><div><h3>Have a venture idea?</h3><p>Tell us who it serves and which part of the workflow needs to change.</p></div><a class="button" href="/contact/">Start a conversation</a></div></section>`
  },
  academy: {
    name: 'Academy', title: 'Learn AI by putting it to work.',
    intro: 'The BrandMint Academy 100-Day Transformation Model moves from business fundamentals to hands-on implementation and consulting.',
    image: 'calendar.png', steps: ['Define the customer and offer', 'Build a working system', 'Apply it with a project'],
    content: `<section class="section wrap" id="transformation"><div class="center"><h2>What you actually build.</h2><p>Learn a practical skill, apply it to a workflow, and document the result.</p></div><div class="product-grid academy-grid">
      <article class="product-tile"><div class="academy-art"><div class="academy-sequence" aria-label="Audience → Offer → Message"><span>Audience</span><b aria-hidden="true">→</b><span>Offer</span><b aria-hidden="true">→</b><span>Message</span></div></div><h3>Build a campaign brief</h3><p>Define your ideal customer, write the offer, and plan the content.</p></article>
      <article class="product-tile"><div class="academy-art"><div class="academy-sequence"><span>Meta ad</span><b aria-hidden="true">→</b><span>WhatsApp</span><b aria-hidden="true">→</b><span>Follow-up</span></div></div><h3>Connect an enquiry workflow</h3><p>Work with click-to-WhatsApp, AI tools and workflow automation.</p></article>
      <article class="product-tile"><div class="academy-art"><div class="academy-sequence"><span>Project</span><b aria-hidden="true">→</b><span>Case study</span><b aria-hidden="true">→</b><span>Portfolio</span></div></div><h3>Turn implementation into a portfolio</h3><p>Apply the skills to a client project and document what you built.</p></article>
      <article class="product-tile" id="growth-circle"><div class="academy-art"><div class="academy-sequence"><span>Case reviews</span><b aria-hidden="true">→</b><span>Peer learning</span></div></div><h3>Keep learning with Growth Circle</h3><p>Explore practical AI workflows with founders and operators.</p><a class="button" href="/contact/?topic=growth-circle#write-enquiry">Ask about Growth Circle</a></article>
    </div></section><section class="section wrap" id="academy-programs"></section>`
  }
}

const workbenches = {
  'growth-workbench': [
    ['Capture','Enquiries arrive in separate inboxes.','Route website and WhatsApp leads to one queue.','Record the source and assign an owner.'],
    ['Qualify','Sales starts each conversation from scratch.','Ask a short set of questions and save the answers.','Keep requirements and callback preferences with the enquiry.'],
    ['Follow up','The next step depends on someone remembering.','Set approved follow-up rules and route exceptions.','A team member takes over when a conversation needs judgment.'],
    ['Improve','It’s hard to tell where a lead dropped off.','Review enquiry outcomes and missed handoffs.','Use the results to refine the workflow and document what works.']
  ],
  'weave-workbench': [
    ['Discover','A sports club needs teamwear for an upcoming event.','Collect the quantity, sizes, colours and event date.','Output: a shared merchandise brief'],
    ['Visualise','The organisers need to see the design before approving it.','Preview the artwork on the selected garment.','Output: a design ready for review'],
    ['Quote','The order needs a quote tied to the approved specifications.','Prepare the quote and validate the requirements.','Output: a quote tied to the order brief'],
    ['Produce','The approved brief needs to reach a manufacturer.','Route the confirmed specifications for production and delivery.','Output: a production handoff']
  ]
}

export const localRoutePaths = [...Object.keys(localPages), 'contact', 'refer-a-friend']

function mountWorkbench(target, gsap) {
  const steps = workbenches[target.id]
  target.innerHTML = `<div class="workbench"><div class="workbench-steps" aria-label="Workflow stages">${steps.map(([label], index) => '<button class="button" type="button" aria-pressed="' + (index === 0) + '">' + label + '</button>').join('')}</div><div class="workbench-scene" aria-live="off"><div><small>Starting point</small><p></p></div><div><small>Next action</small><h3></h3><p></p></div></div></div>`
  const buttons = [...target.querySelectorAll('button')]
  const scene = target.querySelector('.workbench-scene')
  const fields = scene.querySelectorAll('p:first-of-type, h3')
  let activeIndex = 0
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  function select(index, animate) {
    activeIndex = index
    buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(index === position)))
    steps[index].slice(1).forEach((copy, position) => { fields[position].textContent = copy })
    if (animate && !motion.matches) {
      gsap.fromTo(scene.children, {opacity:.25,y:12}, {opacity:1,y:0,stagger:.08,duration:.35,overwrite:true})
    }
  }
  const workbench = target.querySelector('.workbench')
  const toggle = document.createElement('button')
  toggle.type = 'button'
  toggle.className = 'button workbench-toggle'
  const autoOnly = target.id === 'weave-workbench'
  if (!autoOnly) workbench.append(toggle)
  let paused = false
  let timer
  function syncPlayback() {
    toggle.hidden = motion.matches
    toggle.textContent = paused ? 'Play walkthrough' : 'Pause walkthrough'
    scene.setAttribute('aria-live', paused || motion.matches ? 'polite' : 'off')
  }
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    paused = !autoOnly
    syncPlayback()
    select(index, true)
  }))
  toggle.addEventListener('click', () => {
    paused = !paused
    syncPlayback()
  })
  motion.addEventListener('change', syncPlayback)
  new IntersectionObserver(([entry]) => {
    clearInterval(timer)
    if (!entry.isIntersecting) return
    timer = setInterval(() => {
      if (paused || motion.matches || document.hidden || workbench.querySelector('.workbench-steps button[aria-pressed]:focus')) return
      select((activeIndex + 1) % steps.length, true)
    }, 4000)
  }, {threshold: 0.5}).observe(workbench)
  syncPlayback()
  select(0, false)
}

function mountSlider(target, menuName, heading) {
  const links = document.querySelectorAll(`[data-menu="${menuName}"] .nav-panel a`)
  const descriptions = [
    'Clarify your offer and turn it into copy for landing pages, ads and follow-up.',
    'Collect enquiry details, send approved replies and route conversations to your team.',
    'Develop AI-assisted films for launches, campaigns and brand stories.',
    'Tie campaign creative and lead capture to a clear follow-up plan.',
    'Use AI assistants to prepare research and handle repeatable tasks.'
  ]
  target.innerHTML = `<h2>${heading}</h2><div class="partner-track" data-lenis-prevent-horizontal></div>`
  const track = target.querySelector('.partner-track')
  const cards = [...links].map((link, index) => {
    const card = link.cloneNode(true)
    card.className = 'partner-card'
    card.innerHTML = `<strong>${link.textContent}</strong><span aria-hidden="true">↗</span>`
    if (menuName === 'Solutions') card.insertAdjacentHTML('beforeend', `<p>${descriptions[index]}</p>`)
    return card
  })
  track.append(...cards)
  const copies = cards.map(card => {
    const copy = card.cloneNode(true)
    copy.setAttribute('aria-hidden', 'true')
    copy.tabIndex = -1
    copy.classList.add('partner-copy')
    return copy
  })
  track.append(...copies)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let frame
  let previousTime
  let position = 0
  function advance(time) {
    frame = requestAnimationFrame(advance)
    const elapsed = Math.min(time - (previousTime ?? time), 32)
    previousTime = time
    if (document.hidden || track.matches(':hover, :focus-within, :active')) {
      position = track.scrollLeft
      return
    }
    const loopWidth = copies[0].offsetLeft - cards[0].offsetLeft
    if (loopWidth <= 0 || track.scrollWidth - track.clientWidth < loopWidth) return
    if (Math.abs(position - track.scrollLeft) > 1) position = track.scrollLeft
    position = (position + elapsed * 0.032) % loopWidth
    track.scrollLeft = position
  }
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    previousTime = undefined
    if (entry.isIntersecting && !motion.matches) frame = requestAnimationFrame(advance)
  })
  observer.observe(track)
  motion.addEventListener('change', () => {
    cancelAnimationFrame(frame)
    previousTime = undefined
    track.scrollLeft = 0
    observer.unobserve(track)
    observer.observe(track)
  })
}

export function renderPage(gsap, ScrollTrigger) {
  const slug = location.pathname.replace(/^\/+|\/+$/g, '')
  if (!slug) return true

  const main = document.querySelector('main')
  if (slug === 'refer-a-friend') {
    renderReferral(main)
    return false
  }
  if (Object.hasOwn(localPages, slug)) {
    const page = localPages[slug]
    document.title = page.name + ' | BrandMint AI'
    document.querySelector('meta[name="description"]').content = page.intro
    main.innerHTML = `<section class="subpage-hero route-hero route-${slug}"><div class="wrap subpage-grid"><div class="subpage-copy"><h1>${page.title}</h1><p>${page.intro}</p><a class="button solid" href="/contact/">Talk to BrandMint</a></div><div class="subpage-scene"><img src="/media/${page.image}" alt=""><ol>${page.steps.map(step => '<li>' + step + '</li>').join('')}</ol></div></div></section>${page.content}`
    if (slug === 'solutions') mountSlider(main.querySelector('#solutions-programs'), 'Solutions', 'Explore our solutions')
    if (slug === 'academy') {
      mountSlider(main.querySelector('#academy-programs'), 'Academy', 'Explore Academy programs')
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle('is-visible', entry.isIntersecting))
      }, {threshold: 0.5})
      main.querySelectorAll('.academy-sequence').forEach(sequence => observer.observe(sequence))
    }
    const workbench = main.querySelector('#growth-workbench, #weave-workbench')
    if (workbench) mountWorkbench(workbench, gsap)
    gsap.registerPlugin(ScrollTrigger)
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline().from('.subpage-scene img', {y:32, scale:.88, opacity:.2, duration:.65, ease:'power3.out'})
        .from('.subpage-scene li', {x:22, opacity:.2, stagger:.13, duration:.4}, '-=.3')
      main.querySelectorAll('.venture-benefit').forEach(card => {
        const art = card.querySelector('.venture-visual')
        gsap.timeline({
          scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 57%', scrub: 0.35 }
        })
          .fromTo(art, { '--venture-progress': '0%' }, { '--venture-progress': '100%', ease: 'none' })
          .fromTo(art.querySelector('.venture-stage-icon'), { x: -12, scale: .76, rotation: -14 },
            { x: 0, scale: 1, rotation: 0, ease: 'power2.out' }, 0)
          .fromTo(art.querySelectorAll('span'), { x: 12 },
            { x: 0, stagger: .14, ease: 'power2.out' }, .12)
      })
      gsap.utils.toArray('.product-tile, .workbench, .route-process li, .growth-reference, .venture-feature').forEach(card => {
        gsap.from(card, {y:24, opacity:.35, duration:.55, ease:'power3.out',
          scrollTrigger:{trigger:card,start:'top 88%',once:true}})
      })
    })
    if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())
    return false
  }
  if (Object.hasOwn(officialPages, slug)) {
    location.replace('https://brandmintai.io/' + officialPages[slug] + location.search + location.hash)
    return false
  }
  if (slug !== 'contact') {
    document.title = 'Page not found | BrandMint AI'
    main.innerHTML = '<section class="section center wrap"><h1>Page not found</h1><a class="button" href="/">Return home</a></section>'
    return false
  }

  document.title = 'Contact BrandMint AI | Bengaluru'
  document.querySelector('meta[name="description"]').content = 'Contact BrandMint AI for AI agents, business automation, and growth systems in Bengaluru.'
  main.innerHTML = `
    <section class="subpage-hero contact-hero">
      <div class="wrap subpage-grid">
        <div class="subpage-copy"><h1>What should your team automate first?</h1><p>Bring us one workflow or bottleneck. Tell us what happens today and what you’d like to change.</p><a class="button solid" href="#write-enquiry">Write an enquiry</a></div>
        <div class="subpage-scene contact-scene"><img src="/media/head.png" alt=""><p>From first enquiry to a practical next step.</p></div>
      </div>
    </section>
    <section class="section wrap contact-grid">
      <div class="contact-overview"><h2>Talk to BrandMint AI</h2>
      <div class="contact-methods"><a href="https://wa.me/919972965677"><strong>WhatsApp</strong><span>+91 99729 65677</span></a><a href="mailto:connect@brandmintai.io"><strong>Email</strong><span>connect@brandmintai.io</span></a></div>
      <article class="office-card"><h3>Bengaluru office</h3><address>No. 3, Lingappa Layout, 1st Cross<br>Sri Sri Sri Shivakumara Swamiji Road<br>Bengaluru – 560090</address><a class="button" href="https://www.google.com/maps/search/?api=1&amp;query=No.%203%20Lingappa%20Layout%20Bengaluru%20560090">Find us on Google Maps</a></article><a class="button contact-referral" href="/refer-a-friend/">Refer a Friend</a></div>
      <div class="contact-form" id="write-enquiry">
        <h3>Start a WhatsApp enquiry</h3><p>Share the process, the tools you use, and what’s slowing your team down.</p>
        <form class="whatsapp-enquiry">
          <label>Your name<input name="name" autocomplete="name" required></label>
          <label>What would you like to automate?<textarea name="message" rows="3" required></textarea></label>
          <button class="button solid" type="submit">Continue to WhatsApp</button>
          <p>Review and send your message in WhatsApp.</p>
        </form>
      </div>
    </section>
  `
  const enquiry = main.querySelector('.whatsapp-enquiry')
  const enquiryTopics = new Map([
    ['briefing', 'I’d like to sign up for the Executive AI Briefing.'],
    ['jobmatrix', 'I’d like to learn more about Quantum Weave × JobMatrix for our placement team.'],
    ['growth-circle', 'I’d like to learn more about joining BrandMint Growth Circle.'],
    ['demo', 'I’d like to request a demo of BrandMint AI’s automation services.']
  ])
  const enquiryDraft = enquiryTopics.get(new URLSearchParams(location.search).get('topic'))
  if (enquiryDraft) {
    enquiry.elements.message.value = enquiryDraft
    requestAnimationFrame(() => main.querySelector('#write-enquiry').scrollIntoView())
  }
  enquiry.addEventListener('submit', event => {
    event.preventDefault()
    const data = new FormData(enquiry)
    const name = data.get('name').trim()
    const message = data.get('message').trim()
    if (!name || !message) {
      enquiry.elements[!name ? 'name' : 'message'].focus()
      return
    }
    const text = 'Hi BrandMint AI, my name is ' + name + '.\n\n' + message
    location.assign('https://wa.me/919972965677?text=' + encodeURIComponent(text))
  })
  gsap.registerPlugin(ScrollTrigger)
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.timeline()
      .from('.subpage-copy', {y:24, opacity:0.35, duration:0.65, ease:'power3.out'})
      .from('.subpage-scene img', {scale:0.85, y:36, opacity:0, duration:0.65, ease:'back.out(1.3)'}, '<')
      .from('.contact-scene p', {y:14, opacity:0, duration:0.36}, '-=0.25')
    gsap.from('.contact-grid > *', {y:24, opacity:0.35, stagger:0.12, duration:0.6,
      scrollTrigger:{trigger:'.contact-grid',start:'top 82%',once:true}})
  })
  return false
}

