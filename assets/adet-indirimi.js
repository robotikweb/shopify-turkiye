/*!
 * Adet indirimi tablosu (Shopify Türkiye)
 * https://github.com/robotikweb/shopify-turkiye · MIT
 *
 * snippets/adet-indirimi-tablosu.liquid ile çizilen tabloyu yönetir:
 * - Müşteri varyant değiştirince birim fiyatları o varyantın fiyatına göre yeniler
 *   (tutarlar Liquid tarafında mağazanın para biçimiyle hazırlanır; bu dosya hesap yapmaz).
 * - Adet kutusundaki sayıya uyan satırı vurgular.
 * Kademeler ve oranlar mağaza sahibinin verdiği değerlerdir; bu dosya hiçbir oran veya fiyat içermez.
 * İndirim uygulamaz, sepete veya mağaza dışına veri göndermez.
 */
(function (kok) {
  'use strict';

  // Saf yardımcılar (node ile test edilebilir)

  // Verilen adete uyan satırın sırasını döndürür. 0 = indirimsiz satır ("1–2 adet"),
  // 1..n = kademeler. altSinirlar artan sırada kademe alt sınırlarıdır, ör. [3, 6, 12].
  function aktifSatir(adet, altSinirlar) {
    var a = parseInt(adet, 10);
    if (!(a >= 1)) a = 1;
    var sira = 0;
    for (var i = 0; i < altSinirlar.length; i++) {
      if (a >= Number(altSinirlar[i])) sira = i + 1;
    }
    return sira;
  }

  // Tarayıcı tarafı

  function metneCevir(html) {
    // Para biçimindeki &#8378; gibi varlıkları çözer (innerHTML'e yazmadan, düz metin olarak kullanmak için)
    var t = document.createElement('textarea');
    t.innerHTML = String(html).replace(/<[^>]*>/g, '');
    return t.value;
  }

  function kur(kutu) {
    if (kutu.getAttribute('data-adet-indirimi-hazir')) return;
    kutu.setAttribute('data-adet-indirimi-hazir', '1');

    var veriEl = kutu.querySelector('script[data-adet-indirimi-varyantlar]');
    var varyantlar;
    try { varyantlar = JSON.parse(veriEl ? veriEl.textContent : '{}'); } catch (e) { return; }
    var altSinirlar = String(kutu.getAttribute('data-sinirlar') || '')
      .split(',').map(function (s) { return parseInt(s, 10); }).filter(function (n) { return n > 0; });
    var satirlar = Array.prototype.slice.call(kutu.querySelectorAll('[data-adet-satir]'));
    var adetSecici = kutu.getAttribute('data-adet-secici') || 'input[name="quantity"]';
    var vurgu = kutu.getAttribute('data-vurgu') || '';
    var sonId = kutu.getAttribute('data-secili') || null;
    var sonSira = -1;

    function varyantGuncelle(id) {
      id = String(id || '');
      if (!Object.prototype.hasOwnProperty.call(varyantlar, id) || id === sonId) return;
      sonId = id;
      var fiyatlar = varyantlar[id] || [];
      satirlar.forEach(function (s, i) {
        var hucre = s.querySelector('[data-adet-fiyat]');
        if (hucre && typeof fiyatlar[i] === 'string') hucre.textContent = metneCevir(fiyatlar[i]);
      });
    }

    function adetGuncelle() {
      var alan;
      try { alan = document.querySelector(adetSecici); } catch (e) { alan = null; }
      var sira = aktifSatir(alan ? alan.value : 1, altSinirlar);
      if (sira === sonSira) return;
      sonSira = sira;
      satirlar.forEach(function (s, i) {
        var aktif = i === sira;
        s.style.background = aktif ? vurgu : '';
        s.style.fontWeight = aktif ? '700' : '';
        if (aktif) s.setAttribute('aria-current', 'true');
        else s.removeAttribute('aria-current');
      });
    }

    function seciliId() {
      var alanlar = document.querySelectorAll('form[action*="/cart/add"] [name="id"]');
      for (var i = 0; i < alanlar.length; i++) {
        if (Object.prototype.hasOwnProperty.call(varyantlar, String(alanlar[i].value))) return alanlar[i].value;
      }
      return null;
    }

    document.addEventListener('change', function (e) {
      var h = e.target;
      if (!h) return;
      if (h.name === 'id' && h.closest && h.closest('form[action*="/cart/add"]')) varyantGuncelle(h.value);
      if (h.name === 'quantity') adetGuncelle();
    }, true);
    document.addEventListener('input', function (e) {
      if (e.target && e.target.name === 'quantity') adetGuncelle();
    }, true);
    // Değişiklik olayı yaymayan temalar için hafif yedek kontrol
    setInterval(function () {
      if (document.hidden || !kutu.isConnected) return;
      var id = seciliId();
      if (id) varyantGuncelle(id);
      adetGuncelle();
    }, 800);
    adetGuncelle();
  }

  function baslat() {
    var kutular = document.querySelectorAll('[data-adet-indirimi]');
    for (var i = 0; i < kutular.length; i++) kur(kutular[i]);
  }

  var disa = {
    aktifSatir: aktifSatir
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = disa;
  } else {
    kok.adetIndirimi = disa;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baslat);
    else baslat();
    // Tema düzenleyicide bölüm yeniden yüklendiğinde
    document.addEventListener('shopify:section:load', baslat);
  }
})(typeof window !== 'undefined' ? window : this);
