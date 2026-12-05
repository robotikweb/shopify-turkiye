/*!
 * Ürün paylaşım butonları (Shopify Türkiye)
 * https://github.com/robotikweb/shopify-turkiye · MIT
 *
 * snippets/urun-paylasim.liquid ile çizilen butonları yönetir:
 * - Tıklanınca paylaşılacak bağlantıyı o anki sayfadan yeniden kurar; ürün sayfasında seçili
 *   varyant (?variant=) bağlantıya eklenir, böylece arkadaşınız aynı rengi/bedeni görür.
 * - "Bağlantıyı kopyala" butonu bağlantıyı panoya kopyalar.
 * - Tarayıcı destekliyorsa (çoğu telefon) "Paylaş" butonu cihazın kendi paylaşım menüsünü açar.
 * Mağaza dışına kendiliğinden veri göndermez; yalnızca ziyaretçi bir butona tıklarsa ilgili
 * sitenin paylaşım sayfası yeni sekmede açılır.
 */
(function (kok) {
  'use strict';

  // Saf yardımcılar (node ile test edilebilir)

  // Temel bağlantıya (sorgusuz) mevcut sayfanın ?variant= değerini ekler. Yalnızca ziyaretçi o
  // ürünün kendi sayfasındaysa (sayfa yolu '/products/<tutamak>' ile bitiyorsa) eklenir; böylece
  // ürün sayfasındaki "Benzer ürünler" kartlarına yanlış varyant taşınmaz. Varyant sayısal değilse
  // veya yoksa temel bağlantı aynen döner. Diğer sorgu parametreleri (utm vb.) taşınmaz.
  function varyantliAdres(temel, arama, tutamak, sayfaYolu) {
    var adres = String(temel || '').split('#')[0].split('?')[0];
    if (!tutamak) return adres;
    var yol = String(sayfaYolu || '');
    try { yol = decodeURIComponent(yol); } catch (h) { /* bozuk kodlama: olduğu gibi kullan */ }
    yol = yol.replace(/\/+$/, '');
    var son = '/products/' + tutamak;
    if (yol.slice(-son.length) !== son) return adres;
    var e = /[?&]variant=(\d+)(?:&|$)/.exec(String(arama || ''));
    return e ? adres + '?variant=' + e[1] : adres;
  }

  // Ağa göre paylaşım adresini döndürür. Bilinmeyen ağda null.
  // v: { adres, baslik, gorsel }
  function paylasimAdresi(ag, v) {
    var u = encodeURIComponent(v.adres || '');
    var b = String(v.baslik || '');
    var metinVeAdres = encodeURIComponent((b ? b + ' ' : '') + (v.adres || ''));
    switch (ag) {
      case 'whatsapp':
        return 'https://wa.me/?text=' + metinVeAdres;
      case 'facebook':
        return 'https://www.facebook.com/sharer/sharer.php?u=' + u;
      case 'x':
        return 'https://x.com/intent/tweet?url=' + u + (b ? '&text=' + encodeURIComponent(b) : '');
      case 'pinterest':
        return 'https://www.pinterest.com/pin/create/button/?url=' + u +
          (v.gorsel ? '&media=' + encodeURIComponent(v.gorsel) : '') +
          (b ? '&description=' + encodeURIComponent(b) : '');
      case 'telegram':
        return 'https://t.me/share/url?url=' + u + (b ? '&text=' + encodeURIComponent(b) : '');
      case 'linkedin':
        return 'https://www.linkedin.com/sharing/share-offsite/?url=' + u;
      case 'eposta':
        return 'mailto:?subject=' + encodeURIComponent(b) + '&body=' + metinVeAdres;
      default:
        return null;
    }
  }

  // Tarayıcı ortamı

  function panoyaKopyala(metin) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(metin);
    }
    return new Promise(function (coz, reddet) {
      var t = document.createElement('textarea');
      t.value = metin;
      t.setAttribute('readonly', '');
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      var oldu = false;
      try { oldu = document.execCommand('copy'); } catch (h) { oldu = false; }
      document.body.removeChild(t);
      if (oldu) coz(); else reddet(new Error('kopyalanamadı'));
    });
  }

  function degerler(kutu) {
    return {
      adres: varyantliAdres(kutu.getAttribute('data-paylasim-adres'), location.search,
        kutu.getAttribute('data-paylasim-tutamak'), location.pathname),
      baslik: kutu.getAttribute('data-paylasim-baslik') || '',
      gorsel: kutu.getAttribute('data-paylasim-gorsel') || ''
    };
  }

  function kur(kutu) {
    if (kutu.getAttribute('data-paylasim-kurulu') === 'true') return;
    kutu.setAttribute('data-paylasim-kurulu', 'true');

    var yerel = kutu.querySelector('[data-paylasim-yerel]');
    if (yerel && typeof navigator.share === 'function') {
      yerel.hidden = false;
      yerel.addEventListener('click', function () {
        var v = degerler(kutu);
        navigator.share({ title: v.baslik, url: v.adres }).catch(function () {});
      });
    }

    var baglantilar = kutu.querySelectorAll('a[data-paylasim-ag]');
    for (var i = 0; i < baglantilar.length; i++) {
      baglantilar[i].addEventListener('click', function () {
        // Varsayılan davranış (yeni sekmede açma) korunur; yalnızca adres güncellenir.
        var yeni = paylasimAdresi(this.getAttribute('data-paylasim-ag'), degerler(kutu));
        if (yeni) this.href = yeni;
      });
    }

    var kopyala = kutu.querySelector('[data-paylasim-kopyala]');
    if (kopyala) {
      var ilkMetin = kopyala.textContent;
      var durum = kutu.querySelector('[data-paylasim-durum]');
      kopyala.addEventListener('click', function () {
        var v = degerler(kutu);
        panoyaKopyala(v.adres).then(function () {
          kopyala.textContent = kopyala.getAttribute('data-tamam') || 'Kopyalandı';
          if (durum) durum.textContent = kopyala.textContent;
        }, function () {
          kopyala.textContent = kopyala.getAttribute('data-hata') || 'Kopyalanamadı';
          if (durum) durum.textContent = kopyala.textContent;
        });
        setTimeout(function () { kopyala.textContent = ilkMetin; if (durum) durum.textContent = ''; }, 2000);
      });
    }
  }

  function tara() {
    var kutular = document.querySelectorAll('[data-urun-paylasim]');
    for (var i = 0; i < kutular.length; i++) kur(kutular[i]);
  }

  var disa = {
    varyantliAdres: varyantliAdres,
    paylasimAdresi: paylasimAdresi
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = disa;
  } else {
    kok.urunPaylasim = disa;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tara);
    else tara();
    // Tema düzenleyicide bölüm yeniden yüklendiğinde ve hızlı görünüm pencerelerinde
    document.addEventListener('shopify:section:load', tara);
  }
})(typeof window !== 'undefined' ? window : this);
