/*!
 * Crave Pay checkout.js — popup QRIS untuk halaman toko.
 *
 *   <script src="https://pay.craveservices.my.id/checkout.js" data-client-key="pgk_pub_…"></script>
 *   CravePay.open(token, { onSuccess, onExpired, onClose });
 *
 * Popup berjalan di iframe dari domain Crave Pay. onSuccess hanya untuk tampilan;
 * status lunas yang sah tetap dicek dari server (webhook / GET /invoices/:id).
 */
(function () {
  "use strict";
  if (window.CravePay) return;

  var script = document.currentScript;
  var clientKey = script ? script.getAttribute("data-client-key") : "";
  var base = script ? new URL(script.src, location.href).origin : "";

  var frame = null;
  var options = {};
  var prevOverflow = "";

  function call(name, arg) {
    try {
      if (typeof options[name] === "function") options[name](arg);
    } catch (err) {
      setTimeout(function () {
        throw err;
      });
    }
  }

  function close() {
    if (!frame) return;
    window.removeEventListener("message", onMessage);
    frame.parentNode && frame.parentNode.removeChild(frame);
    frame = null;
    document.documentElement.style.overflow = prevOverflow;
  }

  function onMessage(e) {
    // hanya pesan dari iframe Crave Pay yang sedang terbuka
    if (!frame || e.origin !== base || e.source !== frame.contentWindow) return;
    var d = e.data || {};
    if (d.source !== "cravepay") return;
    if (d.type === "success") call("onSuccess", d.result);
    else if (d.type === "expired") call("onExpired", d.result);
    else if (d.type === "close") {
      close();
      call("onClose");
    }
  }

  function open(token, opts) {
    if (!clientKey) throw new Error("CravePay: atribut data-client-key belum diisi di tag <script>.");
    if (!token || typeof token !== "string") throw new Error("CravePay.open(token): token dari server wajib diisi.");
    close();
    options = opts || {};

    var src =
      base + "/i/" + encodeURIComponent(token) +
      "?embed=1&ck=" + encodeURIComponent(clientKey) +
      "&origin=" + encodeURIComponent(location.origin);

    frame = document.createElement("iframe");
    frame.src = src;
    frame.title = "Pembayaran QRIS Crave Pay";
    frame.setAttribute("allowtransparency", "true");
    frame.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;border:0;margin:0;padding:0;" +
      "z-index:2147483647;background:transparent;color-scheme:normal;";

    prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("message", onMessage);
    document.body.appendChild(frame);
  }

  window.CravePay = { open: open, close: close };
})();
