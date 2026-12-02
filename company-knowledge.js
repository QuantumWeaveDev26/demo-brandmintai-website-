export const companyKnowledge = [
  ['About BrandMint','company who brandmint about bengaluru bangalore', 'BrandMint AI builds business automation, ventures, communities and intellectual property. Its Bengaluru team works on AI agents, customer workflows and growth consulting.', '/'],
  ['Voice agents','phone call calls voice receptionist inbound', 'Voice agents can collect a caller’s requirements, answer routine questions, and route conversations that need a person.', '/solutions/'],
  ['WhatsApp automation','whatsapp messaging lead leads crm followup follow-up sales', 'BrandMint helps qualify WhatsApp enquiries, send approved follow-ups, and pass the conversation and customer context to your team.', '/solutions/'],
  ['Marketing and creative','cashflow copy meta ads marketing seo film films creative publishing content digital campaign', 'BrandMint’s solutions include Cashflow Copy, AI-Powered Films and Meta Growth System. Explore the Solutions page to choose a starting point for campaign creative, messaging or lead capture.', '/solutions/'],
  ['AI Workforce','workforce research agent assistants repetitive task tasks', 'AI Workforce can help research prospects and prepare outreach for review. BrandMint also connects recurring work with compatible tools and CRM systems.', '/solutions/'],
  ['Business Growth','growth scan consultation consulting automation setup workflow bottleneck strategy', 'The Quantum Growth Scan examines where leads stall. Growth Consulting and Business AI & Automation Setup help prioritise, implement and measure improvements.', '/business-growth/'],
  ['Quantum Weave','quantum weave teamwear merchandise production manufacturers garments supplier quote', 'Quantum Weave connects merchandise discovery, design visualisation, quoting and supplier handoff for communities, creators and manufacturers.', '/quantum-weave/'],
  ['JobMatrix','jobmatrix placement college students employability', 'Quantum Weave × JobMatrix describes a placement workflow for colleges and career teams, from preparing a student profile to application follow-up.', '/quantum-weave/'],
  ['Ventures','ventures venture pilot partnership launch', 'BrandMint develops ventures by finding recurring demand, testing a complete workflow, documenting what scales and improving after launch.', '/ventures/'],
  ['Academy','academy course classes ai learning training fullstack developer appu igr transformation circle', 'Academy lists AI-Powered Marketing, AI Full-Stack Developer, IGR Academy, Appu AI and AI Filmmaking. The transformation section shows practical projects and peer learning.', '/academy/'],
  ['Referral audit','refer referral friend reward audit free 999 eligibility competitor', 'Refer a business owner with their permission to request the free social media audit worth ₹999 for both of you. Eligibility and terms apply.', '/refer-a-friend/'],
  ['Executive AI Briefing','briefing newsletter signup subscribe', 'The Executive AI Briefing covers practical AI, automation case studies and updates from BrandMint ventures. You can request signup through the team.', '/contact/?topic=briefing#write-enquiry'],
  ['Contact','contact office address location demo email support book price pricing cost quote', 'Reach BrandMint at connect@brandmintai.io or +91 99729 65677 on WhatsApp. Ask the team about your scope, a demo or pricing. The office is in Lingappa Layout, Bengaluru.', '/contact/']
]

export function findCompanyAnswers(question) {
  const words = new Set(question.toLowerCase().match(/[\p{L}\p{N}-]+/gu) || [])
  return companyKnowledge.map(([title, keywords, message, url]) => ({
    title, message, url, score: keywords.split(' ').filter(word => words.has(word)).length
  })).filter(answer => answer.score > 0).sort((a, b) => b.score - a.score).slice(0, 2)
}
