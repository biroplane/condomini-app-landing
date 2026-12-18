// Blocca i crawler AI con 403. Tenere allineato l'elenco con public/robots.txt.
// shortcut: filtro sul solo User-Agent, aggirabile da bot che si camuffano; per un blocco più forte usare le regole bot del WAF di Netlify.
const AI_BOTS = new RegExp(
  "GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-Web|Claude-User|Claude-SearchBot|anthropic-ai|Google-Extended|Google-CloudVertexBot|GoogleOther|CCBot|PerplexityBot|Perplexity-User|Bytespider|Amazonbot|Applebot-Extended|meta-externalagent|meta-externalfetcher|FacebookBot|cohere-ai|cohere-training-data-crawler|Diffbot|ImagesiftBot|omgili|omgilibot|YouBot|Timpibot|DuckAssistBot|MistralAI-User|AI2Bot|Ai2Bot-Dolma|Kangaroo Bot|PetalBot|Scrapy|img2dataset|Webzio-Extended|VelenPublicWebCrawler|SemrushBot-OCOB|FriendlyCrawler|Sidetrade indexer bot|PanguBot|ICC-Crawler",
  'i'
)

export default async (request: Request, context: { next: () => Promise<Response> }) => {
  if (AI_BOTS.test(request.headers.get('user-agent') ?? '')) {
    return new Response('Accesso negato ai crawler AI.', {
      status: 403,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' }
    })
  }
  return context.next()
}

export const config = { path: '/*' }
