export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'estetica-barcelona.es') {
      url.hostname = 'www.estetica-barcelona.es';
      return Response.redirect(url.toString(), 301);
    }

    // El indice real de esta web es /sitemap_index.xml. /sitemap.xml no existe, y
    // devolver 404 rompe herramientas y enlaces que asumen la ruta clasica.
    if (url.pathname === "/sitemap.xml") {
      const destino = new URL(url);
      destino.pathname = "/sitemap_index.xml";
      return Response.redirect(destino.toString(), 301);
    }
    let __r = await env.ASSETS.fetch(request);
    if (__r.status === 307 || __r.status === 308) {
      const loc = __r.headers.get("location");
      if (loc) return Response.redirect(new URL(loc, request.url).toString(), 301);
    }
    if (__r.status === 404 && url.pathname !== url.pathname.toLowerCase()) {
      const minus = new URL(url);
      minus.pathname = url.pathname.toLowerCase();
      const prueba = await env.ASSETS.fetch(new Request(minus.toString(), { method: "HEAD" }));
      if (prueba.status === 200 || prueba.status === 307 || prueba.status === 308) {
        if (prueba.status !== 200) {
          const loc = prueba.headers.get("location");
          if (loc) return Response.redirect(new URL(loc, minus.toString()).toString(), 301);
        }
        return Response.redirect(minus.toString(), 301);
      }
    }
    if (url.pathname.endsWith(".txt") && __r.headers.get("content-type") === "text/plain") {
      const __h = new Headers(__r.headers);
      __h.set("content-type", "text/plain; charset=utf-8");
      __r = new Response(__r.body, { status: __r.status, statusText: __r.statusText, headers: __h });
    }
    const __ct = __r.headers.get("content-type") || "";
    if (!__ct.includes("text/html")) return __r;
    return new HTMLRewriter()
      .on("head", { element(e) {
        e.append('<script>(function(){try{var c=null;try{c=JSON.parse(localStorage.getItem("nb_consent")||"null");}catch(e){}var g=c&&c.analytics?"granted":"denied";window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments);};gtag("consent","default",{analytics_storage:g,ad_storage:g,ad_user_data:g,ad_personalization:g,wait_for_update:500});}catch(e){}})();</script>', { html: true });
        e.append('<script async src="https://panel.neutralb.es/track.js"></script>', { html: true });
        e.append('<script defer src="https://panel.neutralb.es/consent.js"></script>', { html: true });
      } })
      .transform(__r);
  }
};
