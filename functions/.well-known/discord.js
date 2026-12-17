export function onRequest() {
  return new Response("dh=c6274f224214e9aa0e8db65c90a69a8661f9e856", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}
