# Shopify Türkiye

Türkiye'de satış yapan Shopify mağazaları için ücretsiz, açık kaynak Liquid snippet'leri ve kontrol listesi. Tüm parçalar Online Store 2.0 temalarıyla (Dawn, Horizon ve türevleri) çalışacak şekilde yazıldı ve herhangi bir uygulama gerektirmez.

Hazırlayan: [Robotik Web](https://robotikweb.com.tr), Shopify Partner.

## İçindekiler

| Dosya | Ne işe yarar |
|---|---|
| `snippets/tc-kimlik-alani.liquid` + `assets/tc-kimlik.js` | Sepet sayfasına TC Kimlik No alanı ekler, numarayı resmî algoritmayla doğrular ve siparişe kaydeder |
| `snippets/ucretsiz-kargo-cubugu.liquid` | "Ücretsiz kargo için 120 TL daha ekleyin" ilerleme çubuğu |
| `snippets/tahmini-kargo-tarihi.liquid` | "Şimdi sipariş verirseniz Pazartesi kargoya verilir" bilgisi; hafta sonlarını ve resmî tatilleri atlar |
| `snippets/whatsapp-siparis.liquid` | Ürün adı, varyant ve bağlantıyla dolu "WhatsApp ile sor" butonu |
| `snippets/havale-eft-bilgi.liquid` | Banka, alıcı ve IBAN bilgisini gösteren, tek tıkla IBAN kopyalayan Havale/EFT kutusu |
| `snippets/whatsapp-destek-butonu.liquid` | Tüm sayfalarda köşede duran, mobil uyumlu sabit WhatsApp destek butonu; ürün sayfasında ürün adını mesaja ekler |
| `snippets/kdv-dahil-etiketi.liquid` | Fiyatın altına mağazanın vergi ayarına göre "KDV dahil" (isteğe bağlı "KDV hariç") etiketi; ürün kartlarında ve sepette de kullanılır |
| `snippets/stok-azaldi-uyarisi.liquid` | Envanteri takip edilen varyantlarda stok eşiğin altına inince "Stokta son 3 ürün kaldı" uyarısı; varyant değişince güncellenir |
| `snippets/mesafeli-satis-onayi.liquid` | Sepette "Ön Bilgilendirme Formu ve Mesafeli Satış Sözleşmesi'ni okudum" onay kutusu; işaretlenmeden ödemeye geçilmez, onay siparişe kaydedilir |
| `snippets/cerez-bilgilendirme-bandi.liquid` | Çerez politikası bağlantılı, "Anladım" ile kapanan sade KVKK çerez bilgilendirme bandı; kapatılınca belirlenen süre boyunca tekrar çıkmaz |
| `snippets/kapida-odeme-bilgi.liquid` | Ürün sayfasında ve sepette kapıda ödeme notu; hizmet bedelini, tutar sınırlarını ve kapıda ödeme olmayan ürünleri mağaza sahibinin verdiği değerlerle gösterir |
| `snippets/organizasyon-yapisal-veri.liquid` | Ana sayfaya mağazanın unvanını, logosunu, iletişim bilgilerini, adresini ve vergi numarasını Google'a bildiren Organization/OnlineStore JSON-LD verisi ekler |
| `snippets/son-goruntulenen-urunler.liquid` + `assets/son-goruntulenen.js` | Ziyaretçinin baktığı ürünleri tarayıcısında hatırlayıp "Son görüntülediğiniz ürünler" listesi olarak gösterir; ad, görsel, fiyat ve stok durumu her seferinde güncel alınır |
| `snippets/taksit-tablosu.liquid` + `assets/taksit-tablosu.js` | Ürün sayfasında, sizin girdiğiniz banka/kart programları ve vade farkı oranlarıyla taksit tutarı ve toplamı gösteren açılır tablo; varyant değişince yeniden hesaplanır |
| `snippets/iade-degisim-rozeti.liquid` | Ürün sayfasında, ürün kartlarında veya sepette "14 gün içinde ücretsiz iade ve değişim" rozeti; süreyi siz verirsiniz, iade politikanıza bağlantı verir, iadesiz ürünlerde gizlenir |
| `snippets/fatura-bilgisi.liquid` + `assets/fatura-bilgisi.js` | Sepette "Bireysel / Kurumsal" fatura seçimi; kurumsalda firma unvanı, vergi dairesi ve vergi no zorunlu olur ve siparişe kaydedilir |
| `snippets/indirim-rozeti.liquid` | Karşılaştırma fiyatı olan ürünlerde "%25 indirim" veya "150,00 TL indirim" rozeti; ürün sayfasında varyant değişince güncellenir, ürün kartlarında "En fazla %30 indirim" gösterir |
| `snippets/stok-bildirimi.liquid` + `assets/stok-bildirimi.js` | Tükenmiş varyantta "Gelince haber verelim" formu; müşterinin e-postasını ürün, varyant, SKU ve bağlantıyla Shopify'ın iletişim formu üzerinden size iletir |
| `snippets/beden-tablosu.liquid` | Ürün sayfasında "Beden tablosu" bağlantısı; sizin oluşturduğunuz tablo sayfasını sayfadan çıkmadan açılır pencerede gösterir. Ürüne özel tablo meta alan veya etiketle atanır, yalnızca beden seçenekli ürünlerde çıkar |
| `snippets/hediye-paketi.liquid` + `assets/hediye-paketi.js` | Sepette "Hediye paketi yapılsın" seçeneği ve karakter sınırlı hediye notu; seçim ve not siparişe kaydedilir, paketten vazgeçilince not silinir |
| `snippets/minimum-siparis-tutari.liquid` + `assets/minimum-siparis.js` | Sepet toplamı belirlediğiniz en az sipariş tutarının altındaysa "Ödemeye geçmek için 37,50 TL daha ürün ekleyin" uyarısı ve ilerleme çubuğu; tutar tamamlanana kadar "Ödeme" butonu ödemeye geçirmez |
| `snippets/satici-bilgileri.liquid` | Alt bilginin altında unvan, MERSİS no, vergi dairesi/no, adres, telefon, e-posta, KEP adresi ve ETBİS karekodunu gösteren sade satıcı bilgileri (künye) bloğu; isterseniz tıklanınca açılır |
| `snippets/garanti-bilgisi.liquid` | Ürün sayfasında garanti süresi, garanti veren, menşei, üretici ve ithalatçı bilgilerini ürünün meta alanlarından okuyup "Etiket: değer" listesi olarak gösterir; boş satırlar gizlenir, isterseniz tıklanınca açılır |
| `snippets/adet-indirimi-tablosu.liquid` + `assets/adet-indirimi.js` | Ürün sayfasında "3–5 adet %5, 6 ve üzeri %10" gibi toplu alım kademelerini seçili varyantın birim fiyatlarıyla gösteren tablo; adet kutusundaki sayıya uyan satır vurgulanır. Kademeleri siz girersiniz, indirimi Shopify'daki otomatik indiriminiz uygular |
| `snippets/kampanya-geri-sayim.liquid` + `assets/kampanya-geri-sayim.js` | Sizin verdiğiniz kampanya bitiş zamanına kalan süreyi "2 gün 05:12:09" biçiminde saniye saniye gösteren kutu veya bant; başlamadan önce görünmez, bitince gizlenir. Süre ziyaretçiye göre sıfırlanmaz |
| `snippets/urun-paylasim.liquid` + `assets/urun-paylasim.js` | Ürün sayfasında WhatsApp, Facebook, X, Pinterest, Telegram, LinkedIn ve e-postayla paylaşım butonları ile "Bağlantıyı kopyala"; telefonda cihazın kendi paylaşım menüsünü açar, seçili varyantı bağlantıya ekler. Takip kodu eklemez |

## Kurulum

1. Shopify yönetim panelinde **Online Mağaza > Temalar** bölümüne gidin ve temanızın **kopyasını** oluşturun. Değişiklikleri önce kopyada deneyin.
2. Kopya temada **⋯ > Kodu düzenle**'yi açın.
3. `snippets` klasöründeki dosyaları aynı adla **Snippets** altına, `assets` klasöründeki dosyaları **Assets** altına ekleyin.
4. Snippet'i kullanmak istediğiniz yere `render` etiketiyle çağırın (örnekler aşağıda).
5. Önizlemede kontrol edin, sorun yoksa temayı yayınlayın.

### TC Kimlik No alanı

Sepet formunun içine (`<form action="{{ routes.cart_url }}" ...>` ile `</form>` arasına) ekleyin. Dawn tabanlı temalarda bu form `sections/main-cart-footer.liquid` dosyasındadır.

```liquid
{% render 'tc-kimlik-alani' %}
{% render 'tc-kimlik-alani', zorunlu: true %}
```

Numara siparişe "TC Kimlik No" sepet özelliği olarak kaydedilir ve sipariş detayında "Ek ayrıntılar" altında görünür. Doğrulama yalnızca numaranın biçimini kontrol eder, kişinin kimliğini doğrulamaz.

> **KVKK notu:** TC Kimlik No kişisel veridir. Yalnızca gerçekten gerekiyorsa isteyin ve aydınlatma metninizde amacını belirtin.

### Ücretsiz kargo çubuğu

```liquid
{% render 'ucretsiz-kargo-cubugu', esik: 150000 %}
```

`esik` kuruş cinsindendir: 1.500 TL = `150000`.

### Tahmini kargo tarihi

Ürün sayfasında, sepete ekle butonunun altına:

```liquid
{% render 'tahmini-kargo-tarihi', son_saat: 15 %}
{% render 'tahmini-kargo-tarihi', son_saat: 14, hazirlik_gun: 1, ek_tatiller: '2026-12-31' %}
```

Sabit resmî tatiller (1 Ocak, 23 Nisan, 1 Mayıs, 19 Mayıs, 15 Temmuz, 30 Ağustos, 29 Ekim) otomatik atlanır. Ramazan ve Kurban Bayramı tarihleri her yıl değiştiği için `ek_tatiller` ile siz eklemelisiniz.

### WhatsApp ile sor butonu

```liquid
{% render 'whatsapp-siparis', product: product, numara: '905321234567' %}
```

### Havale / EFT bilgi kutusu

Ürün sayfası, sepet sayfası veya "Ödeme bilgileri" gibi bir sayfada:

```liquid
{% render 'havale-eft-bilgi', iban: 'TR00 0000 0000 0000 0000 0000 00', alici: 'Örnek Ticaret Ltd. Şti.', banka: 'Banka Adı' %}
```

IBAN dörtlü gruplar hâlinde gösterilir; "Kopyala" butonu boşluksuz hâlini panoya kopyalar. Müşteriye göstermek istediğiniz notu (ör. ödeme süresi) `aciklama` ile kendiniz yazın; snippet varsayılan bir kural eklemez. Tema düzenleyicide IBAN'ın doğrulama hanesi tutmuyorsa yalnızca size bir uyarı gösterilir. Havale/EFT'yi ödeme yöntemi olarak sunmak için **Ayarlar > Ödemeler > Manuel ödeme yöntemleri** bölümünden ayrıca etkinleştirmeniz gerekir.

### Sabit WhatsApp destek butonu

`layout/theme.liquid` dosyasında `</body>` etiketinin hemen üstüne:

```liquid
{% render 'whatsapp-destek-butonu', numara: '905321234567' %}
{% render 'whatsapp-destek-butonu', numara: '905321234567', metin: 'Bize yazın', konum: 'sol', alt_bosluk: 80, gizle: 'cart,password' %}
```

Buton tüm sayfalarda sağ (veya sol) alt köşede durur; ürün sayfalarında hazır mesaja ürün adı ve bağlantısı eklenir (`urun_bilgisi: false` ile kapatılır). `metin` yazısı telefonda yer kaplamaması için gizlenir, yalnızca simge kalır. Telefonda sabit "Sepete ekle" çubuğu, çerez bandı veya sohbet balonuyla çakışıyorsa `alt_bosluk` değerini artırın ya da `konum: 'sol'` kullanın. JavaScript kullanmaz.

### "KDV dahil" fiyat etiketi

Ürün kartlarında Dawn tabanlı temalarda `snippets/card-product.liquid` içindeki `render 'price'` satırının altına; sepette toplam tutarın yanına:

```liquid
{% render 'kdv-dahil-etiketi', kucuk: true %}
{% render 'kdv-dahil-etiketi', stil: 'rozet', haric_metin: 'KDV hariç', ek_metin: 'Kargo ödeme adımında hesaplanır.' %}
```

Etiket yalnızca mağazanızın vergi ayarı fiyatlara vergiyi dahil ediyorsa (`cart.taxes_included`) görünür; değilse `haric_metin` verdiyseniz o, vermediyseniz hiçbir şey gösterilmez. Snippet oran göstermez veya hesaplamaz; `ek_metin` için varsayılan bir ifade yoktur, kendi metninizi yazın. Dawn ürün sayfasında fiyatın altında zaten vergi satırı gösterebilir; orada kullanacaksanız çift yazı olmaması için temanın satırını kaldırın. JavaScript kullanmaz.

### Stok azaldı uyarısı

Ürün sayfasında, fiyatın veya "Sepete ekle" butonunun yakınına:

```liquid
{% render 'stok-azaldi-uyarisi', urun: product %}
{% render 'stok-azaldi-uyarisi', urun: product, esik: 3, metin: 'Bu üründen yalnızca [adet] adet kaldı.' %}
```

Seçili varyantın gerçek stoğu 1 ile `esik` (varsayılan 5) arasındaysa uyarı görünür; `[adet]` yerine stok sayısı yazılır. Envanteri takip edilmeyen, tükenmiş veya stokta yokken satışa devam eden varyantlarda uyarı çıkmaz. Müşteri varyant değiştirdikçe güncellenir. Sayfa kaynağına yalnızca eşiğin altındaki stok adetleri yazılır. Dawn'ın yerleşik "Envanter durumu" bloğunu kullanıyorsanız ikisini birlikte kullanmayın.

### Mesafeli satış sözleşmesi onay kutusu

Önce **Online Mağaza > Sayfalar** bölümünde ön bilgilendirme formu ve mesafeli satış sözleşmesi sayfalarınızı kendi metninizle oluşturun. Dawn tabanlı temalarda `sections/main-cart-footer.liquid` (sepet sayfası) ve `snippets/cart-drawer.liquid` (sepet çekmecesi) içinde `<div class="cart__ctas"` satırının hemen üstüne:

```liquid
{% render 'mesafeli-satis-onayi', on_bilgi_url: '/pages/on-bilgilendirme-formu', sozlesme_url: '/pages/mesafeli-satis-sozlesmesi', form_kimligi: 'cart' %}
{% render 'mesafeli-satis-onayi', on_bilgi_url: '/pages/on-bilgilendirme-formu', sozlesme_url: '/pages/mesafeli-satis-sozlesmesi', form_kimligi: 'CartDrawer-Form' %}
```

Kutu işaretlenmeden "Ödeme" butonu ödemeye geçirmez ve Türkçe bir uyarı gösterir; işaretlendiğinde onay siparişe "Sözleşme onayı" sepet özelliği olarak kaydedilir. Bağlantılar yeni sekmede açılır. Snippet hiçbir sözleşme metni içermez; cümleyi `metin` ile değiştirebilirsiniz. Kontrol yalnızca sepet ve sepet çekmecesindedir: ürün sayfasındaki "Hemen al" ve sepetteki hızlı ödeme (Shop Pay, PayPal vb.) butonları sepeti atladığı için onları tema düzenleyiciden kapatın. Metinlerin içeriği ve sürecin yeterliliği için hukuk danışmanınıza danışın.

### KVKK çerez bilgilendirme bandı

Önce **Online Mağaza > Sayfalar** bölümünde çerez politikası sayfanızı kendi metninizle oluşturun. `layout/theme.liquid` dosyasında `</body>` etiketinin hemen üstüne:

```liquid
{% render 'cerez-bilgilendirme-bandi', politika_url: '/pages/cerez-politikasi' %}
{% render 'cerez-bilgilendirme-bandi', politika_url: '/pages/cerez-politikasi', metin: 'Kendi bilgilendirme cümleniz.', konum: 'ust', sure_gun: 90, surum: '2' %}
```

Bant ilk ziyarette altta (veya `konum: 'ust'` ile üstte) görünür; "Anladım"a basılınca kapanır ve `sure_gun` (varsayılan 365) gün boyunca o tarayıcıda yeniden çıkmaz. Politikanızı güncellediğinizde `surum` değerini değiştirirseniz bant herkese yeniden gösterilir. Kapatma bilgisi çerezle değil localStorage ile tutulur. Bant yalnızca bilgilendirir: çerezleri engellemez ve onay toplamaz. Zorunlu olmayan çerezler için açık rıza gerekip gerekmediğini hukuk danışmanınızla değerlendirin; onay toplamanız gerekiyorsa Shopify'ın **Ayarlar > Müşteri gizliliği > Çerez bandı** özelliğini kullanın ve iki bandı birlikte açmayın. Varsayılan cümle yalnızca "Bu sitede çerezler kullanılmaktadır." der; kendi metninizi `metin` ile yazın.

### Kapıda ödeme bilgi notu

Ürün sayfasında "Sepete ekle" butonunun altına; sepette (Dawn tabanlı temalarda `sections/main-cart-footer.liquid` ve `snippets/cart-drawer.liquid`) toplam tutarın yakınına:

```liquid
{% render 'kapida-odeme-bilgi', urun: product, odeme_secenekleri: 'Nakit veya kartla ödeyebilirsiniz.' %}
{% render 'kapida-odeme-bilgi', sepet: true, ucret: 2500, ust_limit: 500000 %}
```

`ucret`, `alt_limit` ve `ust_limit` kuruş cinsindendir (25 TL = `2500`); verilmezse gösterilmez. `kapida-odeme-yok` etiketli ürünlerde (etiketi `haric_etiket` ile değiştirebilirsiniz) "kapıda ödeme kullanılamaz" yazar. `sepet: true` ile sepet toplamı sınırların dışındaysa veya sepette hariç ürün varsa not buna göre değişir. Snippet yalnızca bilgi verir: siparişe ücret eklemez, ödeme sayfasında kapıda ödemeyi kısıtlamaz ve hiçbir ücret veya kural varsaymaz; değerlerin ödeme sayfanız ve kargo sözleşmenizle tutarlı olduğundan emin olun. Kapıda ödemeyi **Ayarlar > Ödemeler > Manuel ödeme yöntemleri** bölümünden ayrıca açmanız gerekir. JavaScript kullanmaz.

### Mağaza (Organization) yapılandırılmış verisi

`layout/theme.liquid` dosyasında `</head>` etiketinin hemen üstüne:

```liquid
{% render 'organizasyon-yapisal-veri', telefon: '+90 212 000 00 00', eposta: 'destek@ornek.com' %}
{% render 'organizasyon-yapisal-veri', resmi_unvan: 'Örnek Ticaret Ltd. Şti.', adres: 'Örnek Mah. Örnek Cad. No: 1', ilce: 'Kadıköy', il: 'İstanbul', posta_kodu: '34000', vergi_no: '0000000000', sosyal: 'https://www.linkedin.com/company/ornek' %}
```

Varsayılan olarak yalnızca ana sayfada, Google'ın e-ticaret siteleri için önerdiği `OnlineStore` türüyle yazılır (`tur: 'Organization'` ile değiştirilebilir). Ad, açıklama ve logo mağaza ayarlarından, sosyal medya bağlantıları tema ayarlarından gelir; unvan, telefon, e-posta, adres, vergi no ve kuruluş tarihi yalnızca siz verirseniz eklenir. `shop_adresi: true` ile adres **Ayarlar > Mağaza ayrıntıları**'ndan alınır. Dawn tabanlı temalar `sections/header.liquid` içinde her sayfaya basit bir "Organization" bloğu zaten yazar; çift kayıt olmaması için o bloğu silin ("WebSite" bloğuna dokunmayın). Girdiğiniz bilgiler sayfa kaynağında herkese açıktır ve faturalarınızdaki bilgilerle aynı olmalıdır. Kurulumdan sonra ana sayfanızı Google'ın Zengin Sonuçlar Testi ile kontrol edin. JavaScript kullanmaz.

### Son görüntülenen ürünler

`assets/son-goruntulenen.js` dosyasını da yükleyin. Ürün sayfasına (Dawn tabanlı temalarda `sections/main-product.liquid` dosyasının sonuna veya ürün şablonunda bir "Özel Liquid" bloğuna) mutlaka ekleyin; isterseniz ana sayfa veya sepete de "Özel Liquid" bölümüyle ekleyin:

```liquid
{% render 'son-goruntulenen-urunler' %}
{% render 'son-goruntulenen-urunler', adet: 6, baslik: 'Göz attığınız ürünler', fiyat: false %}
```

Ürün sayfasında açılan ürün listeye kaydedilir ve o sayfadaki listede gösterilmez. Ürünler yalnızca ürün sayfasında kaydedildiği için snippet'i yalnızca ana sayfaya eklerseniz liste dolmaz. Gösterilecek ürün yoksa kutu hiç görünmez. Ad, görsel, fiyat ve stok durumu her gösterimde Shopify'ın Ajax Product API'sinden güncel alınır; silinen veya yayından kaldırılan ürünler listeden kendiliğinden çıkar. Tarayıcıda (localStorage) en fazla 20 ürünün yalnızca adres kısaltması (handle) tutulur; sunucuya veya çereze veri yazılmaz. Gizli sekmede liste tutulmaz. Kartlar sade satır içi stille çizilir, temanızın ürün kartını kullanmaz.

### Taksit bilgi tablosu

`assets/taksit-tablosu.js` dosyasını da yükleyin. Tabloyu tüm ürünler için bir kez girmek üzere **Ayarlar > Meta alanlar ve meta nesneler** (Metafields and metaobjects) bölümünde **Mağaza** için `custom.taksit_tablosu` adlı **Çok satırlı metin** tanımı oluşturun; değerini **Ayarlar > Genel** sayfasının altındaki meta alanlar bölümünden her satıra bir program gelecek şekilde girin. Ürüne özel tablo için aynı adla bir ürün meta alanı tanımlayabilir ya da tabloyu doğrudan `tablo` parametresiyle verebilirsiniz (satırları `;` ile ayırarak):

```text
Program adı: 2=0 3=0 6=4,5 9=7,25
Diğer program: 2=0 3=1,2
```

`6=4,5` "6 taksitte fiyata toplam %4,5 vade farkı eklenir" demektir; `0` peşin fiyatına anlamına gelir. Yukarıdaki adlar ve oranlar yalnızca biçim örneğidir: ödeme kuruluşunuzun panelinde müşteriye yansıttığınız güncel değerleri siz girin. Ardından ürün sayfasında fiyatın veya "Sepete ekle" butonunun altına:

```liquid
{% render 'taksit-tablosu', urun: product %}
{% render 'taksit-tablosu', urun: product, acik: true, en_az_taksit: 10000, baslik: 'Kredi kartına taksit' %}
{% render 'taksit-tablosu', urun: product, tablo: 'Program adı: 2=0 3=0 6=4,5; Diğer program: 2=0 3=1,2' %}
```

Taksit tutarı = fiyat × (100 + oran) / 100 / taksit sayısı olarak, seçili varyantın fiyatından hesaplanır ve kuruşa yuvarlanır. `en_az_taksit` (kuruş cinsinden) altındaki satırlar gizlenir; `taksit-yok` etiketli ürünlerde tablo çıkmaz. Varsayılan olarak yalnızca TRY ile gezen müşterilere gösterilir. Biçime uymayan girdiler atlanır ve tema düzenleyicide yalnızca size uyarı olarak listelenir. Tablo yalnızca bilgi verir: ödeme sayfasındaki taksitleri veya oranları değiştirmez; değerleri ödeme sayfanızla tutarlı tutmak ve oranlar değişince güncellemek size kalır. Snippet hiçbir banka, oran veya kampanya içermez.

### Ücretsiz iade ve değişim rozeti

Ürün sayfasında "Sepete ekle" butonunun altına; ürün kartlarında (Dawn tabanlı temalarda `snippets/card-product.liquid` içinde fiyatın altına) küçük rozet olarak; sepette veya alt bilgide üründen bağımsız olarak:

```liquid
{% render 'iade-degisim-rozeti', urun: product, sure: 14 %}
{% render 'iade-degisim-rozeti', urun: product, sure: 30, degisim: false, ek_metin: 'İade kargo ücreti bizden.' %}
{% render 'iade-degisim-rozeti', urun: card_product, sure: 14, stil: 'rozet', baglanti: false %}
```

`sure` gün cinsindendir ve zorunludur; verilmezse rozet görünmez, yalnızca tema düzenleyicide size uyarı çıkar. Yazı parametrelerden kurulur ("14 gün içinde ücretsiz iade ve değişim"); `iade: false`, `degisim: false` veya `ucretsiz: false` ile ilgili kelime çıkarılır, `metin` ile tamamını kendiniz yazabilirsiniz (`[gun]` yerine süre gelir). Koşullar bağlantısı varsayılan olarak **Ayarlar > Politikalar**'daki iade politikanıza gider; ayrı bir sayfanız varsa `kosul_url` verin. `iade-yok` etiketli ürünlerde ve hediye kartlarında rozet çıkmaz. Snippet hiçbir süre veya koşul varsaymaz: rozetteki süre ve "ücretsiz" ifadesi iade politikanız ve mesafeli satış sözleşmenizle birebir aynı olmalıdır; iade kargosunu müşteriden alıyorsanız `ucretsiz: false` kullanın. JavaScript kullanmaz.

### Bireysel / kurumsal fatura bilgisi

`assets/fatura-bilgisi.js` dosyasını da yükleyin. Dawn tabanlı temalarda `sections/main-cart-footer.liquid` (sepet sayfası) ve `snippets/cart-drawer.liquid` (sepet çekmecesi) içinde `<div class="cart__ctas"` satırının hemen üstüne:

```liquid
{% render 'fatura-bilgisi', form_kimligi: 'cart' %}
{% render 'fatura-bilgisi', form_kimligi: 'CartDrawer-Form' %}
{% render 'fatura-bilgisi', form_kimligi: 'cart', adres: true, aciklama: 'Kendi notunuz.' %}
```

Müşteri "Bireysel" veya "Kurumsal" seçer; "Kurumsal"da firma unvanı, vergi dairesi (`vergi_dairesi_zorunlu: false` ile isteğe bağlı) ve vergi no doldurulmadan ödemeye geçilemez. Bilgiler siparişe "Fatura türü", "Firma unvanı", "Vergi dairesi", "Vergi no" (ve `adres: true` ile "Fatura adresi") sepet özellikleri olarak kaydedilir ve sipariş detayında "Ek ayrıntılar" altında görünür. "Bireysel"e dönülürse eski kurumsal bilgiler sepetten silinir. Vergi no yalnızca biçim olarak kontrol edilir (10 hane, şahıs şirketleri için 11 hane); numaranın kayıtlı olduğu veya unvanla eşleştiği doğrulanmaz. Kontrol yalnızca sepette çalışır: ürün sayfasındaki "Hemen al" ve hızlı ödeme butonları sepeti atladığı için o siparişlerde bilgiler boş kalır. TC Kimlik No alanıyla birlikte kullanılabilir. Fatura ve e-fatura/e-arşiv yükümlülükleriniz için mali müşavirinize danışın.

### İndirim oranı rozeti

Ürün sayfasında fiyatın hemen altına; ürün kartlarında (Dawn tabanlı temalarda `snippets/card-product.liquid` içinde fiyatın altına) `kart: true` ile:

```liquid
{% render 'indirim-rozeti', urun: product %}
{% render 'indirim-rozeti', urun: product, bicim: 'ikisi' %}
{% render 'indirim-rozeti', urun: card_product, kart: true, boyut: 'kucuk' %}
```

Rozet, varyantın **Karşılaştırma fiyatı** satış fiyatından yüksekse görünür ve aradaki farkı `bicim` ile yüzde (`yuzde`, varsayılan), tutar (`tutar`) veya ikisi birden (`ikisi`) olarak yazar; `metin` ile kendi cümlenizi kurabilirsiniz (`[oran]` ve `[tutar]` yer tutucularıyla). Yüzde aşağı yuvarlanır, böylece indirim hiçbir zaman olduğundan büyük görünmez. Ürün sayfasında müşteri varyant değiştirdikçe güncellenir; kart modunda stokta olan varyantlar arasında indirim farklıysa "En fazla" ile başlar ve JavaScript kullanmaz. `en_az_oran` altındaki indirimlerde ve `indirim-rozeti-yok` etiketli ürünlerde rozet çıkmaz. Snippet fiyat veya oran uydurmaz, her şeyi ürününüzdeki fiyatlardan hesaplar; karşılaştırma fiyatının gerçekten uyguladığınız önceki fiyat olması ve indirim duyurularına ilişkin mevzuata uyum sizin sorumluluğunuzdadır. Dawn'ın kendi "İndirim" rozetiyle birlikte görünmesini istemiyorsanız temanın rozetini kaldırın.

### "Gelince haber ver" stok bildirim formu

`assets/stok-bildirimi.js` dosyasını da yükleyin. Ürün sayfasında "Sepete ekle" butonunun altına (Dawn tabanlı temalarda ürün şablonuna bir "Özel Liquid" bloğu olarak da eklenebilir):

```liquid
{% render 'stok-bildirimi', urun: product %}
{% render 'stok-bildirimi', urun: product, telefon: true, aydinlatma_url: '/pages/kvkk-aydinlatma-metni' %}
```

Form yalnızca seçili varyant tükenmişken görünür (stokta yokken satışa devam eden varyantlarda çıkmaz) ve müşteri varyant değiştirdikçe güncellenir. Talep, Shopify'ın yerleşik iletişim formuyla mağazanızın iletişim e-postasına "Stok bildirimi" konusu, ürün adı, varyant, SKU ve ürün bağlantısıyla gelir; uygulama veya veritabanı gerekmez. Snippet müşteriye otomatik e-posta göndermez: ürün stoğa girince talep sahiplerine siz yazarsınız. Toplanan adresler pazarlama izni yerine geçmez, bunlara kampanya e-postası göndermeyin. `aydinlatma_url` verirseniz formun altında KVKK aydınlatma metninize bağlantı çıkar; snippet hukuki metin içermez. `stok-bildirimi-yok` etiketli ürünlerde ve hediye kartlarında form gösterilmez. Kurulumdan sonra bir deneme talebi gönderip e-postanın geldiğini kontrol edin.

### Beden tablosu

Önce **Online Mağaza > Sayfalar** bölümünde beden tablonuzu kendi ölçülerinizle bir sayfa olarak oluşturun (ör. adresi `/pages/beden-tablosu`). Ürün sayfasında varyant seçicinin altına veya üstüne (Dawn tabanlı temalarda ürün şablonuna bir "Özel Liquid" bloğu olarak da eklenebilir):

```liquid
{% render 'beden-tablosu', urun: product, sayfa: 'beden-tablosu' %}
{% render 'beden-tablosu', urun: product, sayfa: 'beden-tablosu', metin: 'Bedenimi nasıl seçerim?', ek_metin: 'Kendi notunuz.' %}
{% render 'beden-tablosu', urun: product, secenekler: 'Beden,Numara,Yaş' %}
```

Varsayılan sayfa yalnızca "Beden", "Numara" veya "Size" seçeneği olan ürünlerde gösterilir (`secenekler` ile değiştirilir, `her_zaman: true` ile her üründe). Farklı ürün gruplarına farklı tablo için ürüne `beden-tablosu:sayfa-adi` etiketi ekleyin (ör. `beden-tablosu:ayakkabi-numara-tablosu`) veya **Ayarlar > Meta alanlar ve meta nesneler > Ürünler** bölümünde `custom.beden_tablosu` adlı "Sayfa" türünde bir tanım oluşturup ürüne sayfa seçin; öncelik meta alan, sonra etiket, sonra `sayfa` parametresidir. Bağlantı sayfaya giden normal bir bağlantıdır; tarayıcı destekliyorsa tablo açılır pencerede gösterilir, dar ekranlarda yatay kaydırılır ve Esc, "Kapat" veya pencere dışına tıklamayla kapanır. `beden-tablosu-yok` etiketli ürünlerde ve hediye kartlarında bağlantı çıkmaz. Snippet hiçbir ölçü veya beden içermez; sayfa bulunamazsa müşteriye bir şey gösterilmez, tema düzenleyicide yalnızca size uyarı çıkar. Dawn'ın "Açılır pencere" bloğunu beden tablosu için kullanıyorsanız ikisini birlikte kullanmayın. Uygulama veya ek dosya gerektirmez.

### Hediye paketi ve hediye notu

`assets/hediye-paketi.js` dosyasını da yükleyin. Dawn tabanlı temalarda `sections/main-cart-footer.liquid` (sepet sayfası) ve `snippets/cart-drawer.liquid` (sepet çekmecesi) içinde `<div class="cart__ctas"` satırının hemen üstüne:

```liquid
{% render 'hediye-paketi', form_kimligi: 'cart' %}
{% render 'hediye-paketi', form_kimligi: 'CartDrawer-Form' %}
{% render 'hediye-paketi', form_kimligi: 'cart', not_uzunlugu: 150, aciklama: 'Kendi notunuz.' %}
```

Müşteri "İstemiyorum" veya "Hediye paketi yapılsın" seçer; ikincisinde isteğe bağlı bir hediye notu kutusu açılır (varsayılan en fazla 200 karakter, `not_uzunlugu` ile 20–500 arası; `not_alani: false` ile kapatılır). Bilgiler siparişe "Hediye paketi" (Evet / Hayır) ve "Hediye notu" sepet özellikleri olarak kaydedilir ve sipariş detayında "Ek ayrıntılar" altında görünür. Seçim değişince sepete hemen kaydedilir; paketten vazgeçilirse not sepetten silinir. Sepette yalnızca dijital ürün veya hediye kartı varsa alan görünmez. Snippet yalnızca isteği kaydeder: siparişe ücret veya ürün eklemez ve hiçbir ücret ya da koşul varsaymaz; paket ücretliyse bunu `aciklama` ile kendiniz yazın ve ücreti ayrıca tahsil edin. Ürün sayfasındaki "Hemen al" ve hızlı ödeme butonları sepeti atladığı için o siparişlerde hediye bilgisi boş kalır. Fatura bilgisi ve TC Kimlik No alanlarıyla birlikte kullanılabilir.

### Minimum sipariş tutarı

`assets/minimum-siparis.js` dosyasını da yükleyin. Dawn tabanlı temalarda `sections/main-cart-footer.liquid` (sepet sayfası) ve `snippets/cart-drawer.liquid` (sepet çekmecesi) içinde `<div class="cart__ctas"` satırının hemen üstüne:

```liquid
{% render 'minimum-siparis-tutari', alt_tutar: 25000 %}
{% render 'minimum-siparis-tutari', alt_tutar: 100000, cubuk: false, metin: 'Siparişlerimiz [alt_tutar] ve üzeri tutarlarda gönderilir. [kalan] daha ekleyin.' %}
{% render 'minimum-siparis-tutari', alt_tutar: 25000, engelle: false, tamam_metni: 'Sepetiniz en az sipariş tutarını karşılıyor.' %}
```

`alt_tutar` kuruş cinsindendir (250 TL = `25000`) ve zorunludur; verilmezse yalnızca tema düzenleyicide size uyarı çıkar. Sepet toplamı bu tutarın altındaysa uyarı (`[alt_tutar]` ve `[kalan]` yer tutucularıyla kendi cümlenizi `metin` ile yazabilirsiniz) ve ilerleme çubuğu görünür; "Ödeme" butonu tutar tamamlanana kadar ödemeye geçirmez (`engelle: false` ile yalnızca bilgi verir). Müşteri sepette ürün ekleyip çıkardıkça uyarı sayfa yenilenmeden güncellenir. Karşılaştırma sepette uygulanan indirimler düşülmüş, kargo hariç sepet toplamıyla yapılır; ödeme sayfasında girilen indirim kodları hesaba katılmaz. Müşterinin sepeti `para_birimi` (varsayılan mağaza para biriminiz) dışında bir para birimindeyse kural uygulanmaz. Kontrol yalnızca sepette çalışır: ürün sayfasındaki "Hemen al" ve sepetteki hızlı ödeme butonları sepeti atladığı için onları tema düzenleyiciden kapatın; kuralı ödeme sayfasında da kesin uygulamak için ödeme doğrulaması yapan bir uygulama gerekir. Snippet hiçbir tutar varsaymaz; tutarı sözleşmelerinizde de belirtiyorsanız aynı olduğundan emin olun. Mesafeli satış onayı, fatura bilgisi ve hediye paketi snippet'leriyle birlikte kullanılabilir.

### Satıcı bilgileri (künye)

`layout/theme.liquid` dosyasında `{% sections 'footer-group' %}` satırının hemen altına (eski temalarda `{% section 'footer' %}` satırının altına) ya da "Hakkımızda / İletişim" sayfa şablonundaki bir "Özel Liquid" bloğuna:

```liquid
{% render 'satici-bilgileri', unvan: 'Örnek Ticaret Ltd. Şti.', mersis_no: '0000000000000000', eposta: 'destek@ornek.com' %}
{% render 'satici-bilgileri', unvan: 'Örnek Ticaret Ltd. Şti.', vergi_dairesi: 'Örnek V.D.', vergi_no: '0000000000', shop_adresi: true, telefon: '+90 212 000 00 00', kep: 'ornek@hs01.kep.tr', stil: 'acilir' %}
{% render 'satici-bilgileri', unvan: 'Örnek Ticaret Ltd. Şti.', etbis_gorsel: 'https://...', etbis_baglanti: 'https://...', ek_satirlar: 'Çalışma saatleri: Hafta içi 09.00-18.00' %}
```

`unvan` zorunludur; verilmezse blok görünmez, yalnızca tema düzenleyicide size uyarı çıkar (mağaza adı unvan yerine kullanılmaz). Diğer satırlar (MERSİS no, ticaret sicil no, vergi dairesi, vergi no, adres, telefon, e-posta, KEP adresi, meslek odası) yalnızca siz verirseniz gösterilir; `ek_satirlar` ile "Etiket: değer" biçiminde, `;` ile ayırarak kendi satırlarınızı ekleyebilirsiniz. `shop_adresi: true` adresi, `shop_eposta: true` e-postayı **Ayarlar > Mağaza ayrıntıları**'ndan alır. Telefon tıklanınca arama, e-posta tıklanınca e-posta uygulaması açılır. ETBİS karekodu için ETBİS'in size verdiği görseli **İçerik > Dosyalar**'a yükleyip adresini `etbis_gorsel`, doğrulama bağlantısını `etbis_baglanti` ile verin; snippet karekod veya bağlantı üretmez. `stil: 'acilir'` ile blok "Satıcı bilgileri" başlığına tıklanınca açılır, `hizalama: 'orta'` ile ortalanır. MERSİS veya vergi numarasının biçimi tutmuyorsa tema düzenleyicide size uyarı çıkar; numaraların doğruluğu kontrol edilmez. Snippet hiçbir bilgi veya yasal ifade içermez: bilgiler faturalarınız ve sözleşmelerinizle aynı olmalı, hangi bilgileri göstermeniz gerektiğini hukuk danışmanınız veya mali müşavirinizle kontrol edin. Görünmeyen yapılandırılmış veri için Organization JSON-LD snippet'iyle birlikte kullanılabilir. JavaScript kullanmaz.

### Garanti ve ürün bilgileri

Önce **Ayarlar > Meta alanlar ve meta nesneler > Ürünler** bölümünde göstermek istediğiniz bilgiler için "Tek satırlık metin" türünde tanımlar oluşturun: `custom.garanti_suresi`, `custom.garanti_veren`, `custom.mensei`, `custom.uretici`, `custom.ithalatci`. Değerleri her ürünün sayfasının altındaki meta alanlar bölümünden girin. Ardından ürün sayfasında "Sepete ekle" butonunun altına (veya ürün şablonuna bir "Özel Liquid" bloğu olarak):

```liquid
{% render 'garanti-bilgisi', urun: product %}
{% render 'garanti-bilgisi', urun: product, stil: 'acilir', kosul_url: '/pages/garanti-kosullari' %}
{% render 'garanti-bilgisi', urun: product, varsayilanlar: 'Garanti veren: İthalatçı firma', ek_alanlar: 'Model kodu: custom.model_kodu' %}
```

Yalnızca değeri girilmiş satırlar gösterilir; hiçbir satır dolu değilse müşteriye bir şey görünmez, tema düzenleyicide size aranan meta alan anahtarlarını listeleyen bir uyarı çıkar. Satırları ve etiketleri `alanlar` ile ("Etiket: namespace.anahtar; ..." biçiminde) tamamen değiştirebilir, `ek_alanlar` ile yenilerini ekleyebilirsiniz. `varsayilanlar` ile verdiğiniz değer, o meta alanı boş olan tüm ürünlerde gösterilir; snippet'in kendi varsayılan değeri yoktur. Süreyi birimiyle yazın ("2 yıl", "24 ay"). Bilgiler ürün düzeyindedir, tüm varyantlarda aynı görünür. `garanti-bilgisi-yok` etiketli ürünlerde ve hediye kartlarında kutu çıkmaz. Snippet hiçbir süre, firma veya yasal ifade içermez: gösterdiğiniz bilgiler garanti belgenizle, ürün etiketiyle ve mesafeli satış sözleşmenizle aynı olmalıdır; hangi ürünlerde hangi bilgileri göstermeniz gerektiğini hukuk danışmanınızla kontrol edin. JavaScript kullanmaz.

### Adet indirimi (toplu alım) tablosu

Ürün sayfasında adet kutusunun veya "Sepete ekle" butonunun altına:

```liquid
{% render 'adet-indirimi-tablosu', urun: product, kademeler: '3:5; 6:10; 12:15' %}
{% render 'adet-indirimi-tablosu', urun: product, kademeler: '2:5; 5:7,5', baslik: 'Çoklu alımda indirim' %}
```

Kademeler "en az adet:yüzde" biçiminde, `;` ile ayrılarak yazılır; örnekteki adetler ve oranlar gerçek değildir. Ürüne özel kademe için **Ayarlar > Meta alanlar ve meta nesneler > Ürünler** bölümünde `custom.adet_indirimi` (Tek satırlık metin) tanımı oluşturup değeri ürünün meta alanına girin; dolu olduğunda parametrenin yerine geçer. Adetler ve yüzdeler artan sırada olmalı; biçimi tutmayan bir kademe varsa tablo müşteriye hiç gösterilmez, tema düzenleyicide size hatalı kısım yazılır. Birim fiyat seçili varyantın fiyatından hesaplanır ve varyant değişince güncellenir; adet kutusundaki sayıya uyan satır vurgulanır. **Snippet indirim uygulamaz:** **İndirimler** bölümünde aynı kademelerle otomatik indirim(ler) tanımlayın ve bir deneme siparişiyle ödeme adımındaki tutarın tabloyla uyuştuğunu kontrol edin. `adet-indirimi-yok` etiketli ürünlerde ve hediye kartlarında tablo çıkmaz.

### Kampanya geri sayımı

`assets/kampanya-geri-sayim.js` dosyasını da yükleyin. Ürün sayfasında fiyatın veya "Sepete ekle" butonunun yakınına (ya da ürün şablonuna bir "Özel Liquid" bloğu olarak); tüm sitede şerit olarak göstermek için `layout/theme.liquid` içinde `{% sections 'header-group' %}` satırının hemen altına `stil: 'bant'` ile:

```liquid
{% render 'kampanya-geri-sayim', bitis: '2026-12-31 23:59', metin: 'Yılbaşı indirimi bitimine' %}
{% render 'kampanya-geri-sayim', bitis: '2026-12-31 23:59', urun: product, etiket: 'yilbasi' %}
{% render 'kampanya-geri-sayim', bitis: '2026-12-31', baslangic: '2026-12-20 10:00', stil: 'bant', baglanti: '/collections/yilbasi', baglanti_metni: 'Ürünleri gör' %}
```

`bitis` zorunludur ve Türkiye saatiyle (UTC+3) `YYYY-AA-GG SS:DD` biçiminde yazılır; yalnızca tarih verilirse o günün sonu kabul edilir. Örnekteki tarihler yalnızca biçim örneğidir. `baslangic` verilirse kutu o zamana kadar görünmez. Süre dolunca kutu gizlenir; `bitti_metni` verirseniz onun yerine o yazı gösterilir. `etiket` ile kutu yalnızca o etiketi taşıyan ürünlerde çıkar. Renkleri `arka_plan` ve `yazi_rengi` ile değiştirebilirsiniz. Tarih okunamıyorsa, kampanya başlamamışsa veya bitmişse tema düzenleyicide yalnızca size uyarı çıkar. Sayaç ziyaretçinin cihaz saatiyle çalışır. **Snippet indirimi başlatmaz veya bitirmez:** **İndirimler** bölümündeki indiriminizin tarihlerini ayrıca ayarlayın. Geri sayımdaki bitiş anı kampanyanızın gerçek bitişiyle aynı olmalıdır; kampanyayı uzatırsanız `bitis` değerini de güncelleyin. Süresi dolunca kendini yeniden başlatan sayaçlar yanıltıcı sayılabilir; bu snippet bunu yapmaz. İndirim duyurularına ilişkin mevzuata uyum sizin sorumluluğunuzdadır.

### Ürün paylaşım butonları

`assets/urun-paylasim.js` dosyasını da yükleyin. Ürün sayfasında "Sepete ekle" butonunun altına (ya da ürün şablonuna bir "Özel Liquid" bloğu olarak):

```liquid
{% render 'urun-paylasim', urun: product %}
{% render 'urun-paylasim', urun: product, aglar: 'whatsapp,telegram,kopyala', etiket: 'Arkadaşına gönder:' %}
{% render 'urun-paylasim', urun: product, metin: 'Şu ürüne bir bak:', yerel_paylasim: false %}
```

Butonlar `aglar` ile verdiğiniz sırayla çıkar; seçenekler `whatsapp`, `facebook`, `x`, `pinterest`, `telegram`, `linkedin`, `eposta` ve `kopyala`. Telefonda tarayıcı destekliyorsa ek bir "Paylaş" butonu cihazın kendi paylaşım menüsünü açar (`yerel_paylasim: false` ile kapatılır). Ürün sayfasında müşteri bir renk veya beden seçtiyse paylaşılan bağlantıya o varyant eklenir. `urun` verilmeden blog yazısında veya bir sayfada kullanılırsa o sayfanın adresi ve başlığı paylaşılır. Snippet hiçbir ağa kendiliğinden veri göndermez ve takip kodu eklemez; Facebook, X ve LinkedIn önizlemesindeki görsel ve açıklama temanızın sosyal paylaşım ayarlarından gelir.

## Türkiye için Shopify kontrol listesi

Türk Shopify mağazalarında en sık atlanan ayarlar:

- **Ödeme:** Shopify Payments Türkiye'de açık değildir. iyzico, PayTR veya Param gibi bir ödeme kuruluşu kurulmalı; taksit seçenekleri ödeme sayfasında doğru görünmeli.
- **İşlem ücreti:** Shopify Payments dışındaki ödeme kuruluşlarında Shopify pakete göre ek işlem ücreti alır; toplam maliyeti hesaplarken unutmayın.
- **Yasal sayfalar:** Mesafeli satış sözleşmesi, ön bilgilendirme formu, KVKK aydınlatma metni, iade ve değişim koşulları.
- **Fatura:** E-arşiv veya e-fatura entegrasyonu ve bireysel/kurumsal fatura bilgisi toplama.
- **Kargo:** Kargo firması entegrasyonu ve takip numarasının müşteriye otomatik iletilmesi.
- **Dil:** Mağaza dili Türkçe olmalı (`<html lang="tr">`). Aksi halde CSS `text-transform: uppercase` "i" harfini "İ" yerine "I" yapar.
- **Teknik SEO:** Görsel alt metinleri, sayfa başına tek H1, meta açıklamalar ve sosyal paylaşım görseli. Robotik Web'in [Türkiye E-Ticaret Altyapı Raporu](https://robotikweb.com.tr/turkiye-e-ticaret-raporu)'nda bunlar Türk e-ticaret sitelerinde en sık görülen eksikler arasında.

Mağazanızı bu listeye göre ücretsiz kontrol etmek için [Robotik sesli mağaza analizi](https://robotikweb.com.tr/robotik) aracını kullanabilirsiniz.

## Katkı

Hata bildirimi ve önerileriniz için issue açabilir veya pull request gönderebilirsiniz.

## Lisans

MIT. Ticari projeler dahil serbestçe kullanabilir ve değiştirebilirsiniz.
