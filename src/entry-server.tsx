import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'

export { getPageMeta, PRERENDER_PATHS, SITE_URL } from './seo/site'

/** Renders one route to HTML at build time (used by scripts/prerender.mjs). */
export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}
