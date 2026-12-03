/*!
 * Kampanya geri sayımı (Shopify Türkiye)
 * https://github.com/robotikweb/shopify-turkiye · MIT
 *
 * snippets/kampanya-geri-sayim.liquid ile çizilen kutuları yönetir:
 * - Mağaza sahibinin verdiği bitiş (ve isteğe bağlı başlangıç) zamanını Türkiye saatiyle (UTC+3) okur.
 * - Kampanya sürerken kalan süreyi saniye saniye gösterir; başlamadan önce kutuyu gizler, bitince
 *   gizler veya "bitti" metnini gösterir.
 * Bu dosya hiçbir tarih içermez ve süreyi ziyaretçi başına sıfırlamaz: herkes aynı bitiş anını görür.
 * Mağaza dışına veri göndermez.
 */
(function (kok) {
  'use strict';

  // Saf yardımcılar (node ile test edilebilir)

  var TURKIYE_FARK_MS = 3 * 3600000; // Türkiye 2016'dan beri yıl boyu UTC+3 kullanır.

  // 'YYYY-AA-GG' veya 'YYYY-AA-GG SS:DD' (araya boşluk ya da T; saat ayracı : veya .) metnini
  // Türkiye saatine göre zaman damgasına (ms) çevirir. Geçersizse null döner.
  // Yalnızca tarih verilirse: gunSonu true ise o günün 23:59:59'u, değilse 00:00'ı kullanılır.
  function zamanOku(metin, gunSonu) {
    var e = /^\s*(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T]+(\d{1,2})[:.](\d{2}))?\s*$/.exec(String(metin == null ? '' : metin));
    if (!e) return null;
    var yil = +e[1], ay = +e[2], gun = +e[3];
    var saatVar = e[4] !== undefined;
    var saat = saatVar ? +e[4] : (gunSonu ? 23 : 0);
    var dakika = saatVar ? +e[5] : (gunSonu ? 59 : 0);
    var saniye = !saatVar && gunSonu ? 59 : 0;
    if (ay < 1 || ay > 12 || gun < 1 || saat > 23 || dakika > 59) return null;
    var utc = Date.UTC(yil, ay - 1, gun, saat, dakika, saniye);
    var kontrol = new Date(utc);
    // 31 Şubat gibi taşan tarihleri reddet
    if (kontrol.getUTCFullYear() !== yil || kontrol.getUTCMonth() !== ay - 1 || kontrol.getUTCDate() !== gun) return null;
    return utc - TURKIYE_FARK_MS;
  }

  // Kalan milisaniyeyi gün/saat/dakika/saniyeye böler (saniyeyi yukarı yuvarlar ki süre bitmeden
  // "00:00:00" görünmesin; negatifse sıfır).
  function parcala(ms) {
    var toplam = Math.max(0, Math.ceil((Number(ms) || 0) / 1000));
    return {
      gun: Math.floor(toplam / 86400),
      saat: Math.floor(toplam % 86400 / 3600),
      dakika: Math.floor(toplam % 3600 / 60),
      saniye: toplam % 60
    };
  }

  // 'once' (başlamadı), 'suruyor', 'bitti' veya 'gecersiz'
  function asama(simdi, baslangic, bitis) {
    if (bitis == null || (baslangic != null && baslangic >= bitis)) return 'gecersiz';
    if (baslangic != null && simdi < baslangic) return 'once';
    if (simdi >= bitis) return 'bitti';
    return 'suruyor';
  }

  function ikiHane(n) { return (n < 10 ? '0' : '') + n; }

  // Ekran okuyucular ve düz metin için: "2 gün 5 saat 12 dakika"
  function okunur(p) {
    var parcalar = [];
    if (p.gun) parcalar.push(p.gun + ' gün');
    if (p.saat) parcalar.push(p.saat + ' saat');
    if (p.dakika || (!p.gun && !p.saat)) parcalar.push(p.dakika + ' dakika');
    return parcalar.join(' ');
  }

  // Tarayıcı tarafı

  function ciz(kutu, simdi) {
    var baslangic = kutu.dataset.baslangic ? zamanOku(kutu.dataset.baslangic, false) : null;
    var bitis = zamanOku(kutu.dataset.bitis, true);
    var basGecersiz = kutu.dataset.baslangic && baslangic === null;
    var a = basGecersiz ? 'gecersiz' : asama(simdi, baslangic, bitis);
    var tasarim = !!(kok.Shopify && kok.Shopify.designMode);
    var uyari = kutu.querySelector('[data-geri-sayim-uyari]');
    var sayac = kutu.querySelector('[data-geri-sayim-sayac]');
    var bittiMetni = kutu.querySelector('[data-geri-sayim-bitti]');
    var govde = kutu.querySelector('[data-geri-sayim-govde]');

    if (uyari) {
      var not = '';
      if (a === 'gecersiz') not = 'bitis/baslangic tarihi okunamadı veya başlangıç bitişten sonra. Biçim: 2026-12-31 23:59 (Türkiye saati).';
      else if (a === 'once') not = 'kampanya henüz başlamadı; ziyaretçiler bu kutuyu başlangıç zamanında görmeye başlar.';
      else if (a === 'bitti' && !bittiMetni) not = 'kampanya süresi doldu; ziyaretçiler bu kutuyu görmez.';
      uyari.hidden = !(tasarim && not);
      if (not) uyari.textContent = 'Tema düzenleyici uyarısı: ' + not + ' (Bu uyarıyı yalnızca siz görürsünüz.)';
    }

    if (a === 'suruyor') {
      var p = parcala(bitis - simdi);
      var alanlar = { gun: p.gun, saat: ikiHane(p.saat), dakika: ikiHane(p.dakika), saniye: ikiHane(p.saniye) };
      for (var ad in alanlar) {
        var el = kutu.querySelector('[data-gs="' + ad + '"]');
        if (el && el.textContent !== String(alanlar[ad])) el.textContent = alanlar[ad];
      }
      var gunKutusu = kutu.querySelector('[data-gs-gun-kutu]');
      if (gunKutusu) gunKutusu.hidden = p.gun === 0;
      var etiket = okunur(p);
      if (sayac && sayac.getAttribute('aria-label') !== etiket) sayac.setAttribute('aria-label', etiket);
      if (govde) govde.hidden = false;
      if (bittiMetni) bittiMetni.hidden = true;
      kutu.hidden = false;
      return true;
    }

    if (govde) govde.hidden = true;
    if (a === 'bitti' && bittiMetni) {
      bittiMetni.hidden = false;
      kutu.hidden = false;
      return false;
    }
    if (bittiMetni) bittiMetni.hidden = true;
    kutu.hidden = !(tasarim && uyari && !uyari.hidden);
    // Başlamamış kampanya için saymaya devam et ki başlangıç anında görünsün
    return a === 'once';
  }

  var kutular = [];
  var zamanlayici = null;

  function tikla() {
    var simdi = Date.now();
    var devam = false;
    kutular = kutular.filter(function (k) { return k.isConnected; });
    kutular.forEach(function (k) { if (ciz(k, simdi)) devam = true; });
    if (!devam && zamanlayici) { clearInterval(zamanlayici); zamanlayici = null; }
    return devam;
  }

  function tara() {
    var yeni = document.querySelectorAll('[data-geri-sayim]');
    for (var i = 0; i < yeni.length; i++) {
      if (yeni[i].dataset.hazir) continue;
      yeni[i].dataset.hazir = '1';
      kutular.push(yeni[i]);
    }
    if (tikla() && !zamanlayici) zamanlayici = setInterval(tikla, 1000);
  }

  function baslat() {
    if (kok.geriSayimKurulu) { tara(); return; }
    kok.geriSayimKurulu = true;
    tara();
    // Sekme arka planda kalıp geri gelince hemen güncelle
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tara(); });
    // Tema düzenleyicide bölüm yeniden yüklendiğinde
    document.addEventListener('shopify:section:load', tara);
  }

  var disa = {
    zamanOku: zamanOku,
    parcala: parcala,
    asama: asama,
    okunur: okunur
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = disa;
  } else {
    kok.kampanyaGeriSayim = disa;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baslat);
    else baslat();
  }
})(typeof window !== 'undefined' ? window : this);
