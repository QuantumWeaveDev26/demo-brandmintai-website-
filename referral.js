const fields = [['name','Full name','text'], ['phone','Phone number','tel'], ['email','Email','email'], ['company','Company name','text'], ['profile','Website or social profile','url']]

export function renderReferral(main) {
  document.title = 'Refer a Friend | BrandMint AI'
  const group = (key, title) => `<fieldset><legend>${title}</legend><div class="referral-fields">${fields.map(([name,label,type]) => `<label>${label}${name === 'profile' ? ' (optional)' : ''}<input type="${type}" name="${key}-${name}" maxlength="160" ${name === 'profile' ? '' : 'required'}></label>`).join('')}</div></fieldset>`
  main.innerHTML = `<section class="section wrap referral-grid"><div>
    <h1>Your Connections. Your Brand’s Next Big Move.</h1>
    <p>Refer a friend to BrandMint AI and unlock a <strong>free Social Media Audit worth ₹999 for both of you.</strong></p>
    <h2>What’s included</h2><ul><li>Social media profile analysis</li><li>Content performance review</li><li>Competitor analysis</li><li>Brand positioning assessment</li><li>Engagement and visibility opportunities</li><li>Personalised improvement recommendations</li></ul>
    <p>No purchase required. No hidden charges.</p><p><small>Eligibility criteria and terms apply.</small></p>
    </div><form class="referral-form"><h2>Refer a Friend &amp; Unlock Your Free Audit</h2>
    ${group('you','Your details')}${group('friend','Your friend’s details')}
    <label class="referral-consent"><input type="checkbox" required><span>My friend agrees that I can share these details with BrandMint AI for this referral.</span></label>
    <button class="button solid">Continue to WhatsApp</button><p>Review and send your referral in WhatsApp.</p></form></section>`
  const form = main.querySelector('form')
  form.addEventListener('submit', event => {
    event.preventDefault()
    const data = new FormData(form)
    const sections = [['you','My details'],['friend','My friend’s details']].map(([key,title]) => [
      title, ...fields.flatMap(([name,label]) => {
        const value = data.get(key + '-' + name).trim()
        return value ? [label + ': ' + value] : []
      })
    ].join('\n'))
    const message = ['Hi BrandMint AI, I’d like to refer a friend for the free Social Media Audit.', ...sections, 'My friend has agreed to share these details for this referral.'].join('\n\n')
    location.assign('https://wa.me/919972965677?text=' + encodeURIComponent(message))
  })
}
