/* The House of Owls — floating WhatsApp chat button.
 * Shared by every page: <script src="whatsapp.js" defer></script>
 * Edit PHONE / DEFAULT_TEXT below to change the number or greeting.
 */
(function () {
  var PHONE = "85255451490"; // +852 5545 1490
  var DEFAULT_TEXT = "Hello The House of Owls, I'd like to enquire about a project.";
  var ICON =
    '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false" fill="currentColor">' +
    '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.05-.52-.099-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  var LABEL = "WhatsApp";

  function link(text) {
    var t = text && String(text).trim() ? String(text).trim() : DEFAULT_TEXT;
    return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(t);
  }

  // Expose a tiny helper so page scripts (e.g. contact form) can reuse the same number.
  window.THOOWhatsApp = { phone: PHONE, link: link, defaultText: DEFAULT_TEXT };

  if (window.__thooWhatsAppWidget) return;
  window.__thooWhatsAppWidget = true;

  var css =
    ".thoo-wa{position:fixed;right:20px;bottom:20px;z-index:60;display:inline-flex;align-items:center;" +
    "height:54px;padding:0 15px;border-radius:9999px;background:#25D366;color:#fff;text-decoration:none;" +
    "box-shadow:0 10px 26px rgba(0,0,0,.20),0 2px 6px rgba(0,0,0,.12);" +
    "font-family:Manrope,Outfit,system-ui,-apple-system,'Segoe UI',sans-serif;" +
    "-webkit-tap-highlight-color:transparent;opacity:0;transform:translateY(10px) scale(.94);" +
    "transition:opacity .5s ease,transform .5s cubic-bezier(.2,.8,.2,1),background-color .25s ease,box-shadow .25s ease}" +
    ".thoo-wa.is-in{opacity:1;transform:none}" +
    ".thoo-wa:hover,.thoo-wa:focus-visible{background:#1EBE5A;box-shadow:0 14px 30px rgba(0,0,0,.26),0 2px 6px rgba(0,0,0,.14)}" +
    ".thoo-wa:focus-visible{outline:2px solid #fff;outline-offset:3px}" +
    ".thoo-wa-icon{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;flex:none}" +
    ".thoo-wa-label{max-width:0;overflow:hidden;white-space:nowrap;opacity:0;margin-left:0;" +
    "font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;" +
    "transition:max-width .35s cubic-bezier(.2,.8,.2,1),opacity .25s ease,margin-left .35s cubic-bezier(.2,.8,.2,1)}" +
    ".thoo-wa:hover .thoo-wa-label,.thoo-wa:focus-visible .thoo-wa-label{max-width:92px;opacity:1;margin-left:8px}" +
    "@media (max-width:640px){.thoo-wa{right:16px;bottom:16px;height:50px;width:50px;padding:0;justify-content:center}" +
    ".thoo-wa-label{display:none}}" +
    "@media print{.thoo-wa{display:none}}" +
    "@media (prefers-reduced-motion:reduce){.thoo-wa{transition:background-color .2s ease;opacity:1;transform:none}}";

  function mount() {
    if (document.querySelector(".thoo-wa")) return;

    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var a = document.createElement("a");
    a.className = "thoo-wa";
    a.href = link(DEFAULT_TEXT);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "Chat with The House of Owls on WhatsApp: +852 5545 1490");
    a.title = "WhatsApp +852 5545 1490";
    a.innerHTML = '<span class="thoo-wa-icon">' + ICON + '</span><span class="thoo-wa-label">' + LABEL + "</span>";
    document.body.appendChild(a);

    window.requestAnimationFrame(function () {
      window.setTimeout(function () {
        a.classList.add("is-in");
      }, 350);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
