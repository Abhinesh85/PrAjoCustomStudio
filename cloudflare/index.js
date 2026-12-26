/* The app's files sit at the top of this repository but are served under /PrAjoCustomStudio/. */
const BASE = '/PrAjoCustomStudio';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith(BASE + '/')) {
      if (url.pathname !== '/' && url.pathname !== BASE) return new Response('Not found', { status: 404 });
      url.pathname = BASE + '/';
      return Response.redirect(url, 301);
    }
    url.pathname = url.pathname.slice(BASE.length).replace(/^\/index\.html$/, '/');
    return env.ASSETS.fetch(new Request(url, request));
  },
};
