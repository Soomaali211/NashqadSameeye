/* Android shell only: route <a download> clicks (blob:/data: URLs) to the native
   AndroidBridge so exports are saved into Download/Midabeeye. No effect in a browser. */
(function () {
  if (!window.AndroidBridge) return;
  function wanted(a) { return a && a.download && /^(blob:|data:)/.test(a.href || ''); }
  function send(a) {
    var name = a.download || 'export';
    fetch(a.href).then(function (r) { return r.blob(); }).then(function (b) {
      return new Promise(function (res, rej) {
        var fr = new FileReader();
        fr.onload = function () { res([b.type, fr.result]); };
        fr.onerror = rej;
        fr.readAsDataURL(b);
      });
    }).then(function (x) {
      var d = x[1], i = d.indexOf(',');
      window.AndroidBridge.save(name, x[0] || 'application/octet-stream', d.slice(i + 1));
    }).catch(function (e) { alert('Kaydintu way fashilantay: ' + e); });
  }
  var oc = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () { if (wanted(this)) { send(this); return; } return oc.apply(this, arguments); };
  var od = HTMLAnchorElement.prototype.dispatchEvent;
  HTMLAnchorElement.prototype.dispatchEvent = function (e) {
    if (e && e.type === 'click' && wanted(this)) { send(this); return true; }
    return od.apply(this, arguments);
  };
})();
