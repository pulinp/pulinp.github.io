// www.pulinpprabhu.com sends everyone to the same page on pulinpprabhu.com.
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.hostname = 'pulinpprabhu.com';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
};
