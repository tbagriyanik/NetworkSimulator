# 📅 Network Simulator — Proje Geçmişi

## v8.0.0 — 2026-12-30

- **🔌 Sihirbazda konsol PC'leri:** Yalnızca konsol kablosuyla bağlı PC'lerin IP yapılandırma ve IP alma modu görevleri varsayılan olarak seçili gelmez; istenirse elle seçilebilir.
- **📦 Sürüm 8.0.0:** Ana sürüm yükseltmesi; tüm sürüm referansları 7.9.x'ten 8.0.0'a güncellendi.
- **🏷️ Sihirbazda varsayılan cihaz isimleri:** `Switch`, `Switch1`, `Switch2`, `Router`, `Router1`, `L3-Switch` gibi varsayılan isimlere sahip cihazlar için hostname adımı önerilmez; yalnızca `SWPendik`, `SW-CORE`, `R1` gibi özelleştirilmiş isimler için hostname görevi oluşturulur.

## v7.9.1 — 2026-12-30

- **🔌 Sihirbazda konsol PC'leri:** Yalnızca konsol kablosuyla bağlı PC'lerin IP yapılandırma ve IP alma modu görevleri varsayılan olarak seçili gelmez; istenirse elle seçilebilir.
- **📝 Sınav Editörü CLI Açıklaması:** Komut adımlarındaki alan etiketi, öğrencinin çalıştıracağı CLI komutu veya doğrulama deseni olarak netleştirildi; `|` ile belirtilen alternatiflerin açıklaması eklendi.
- **🗒️ Not Yeniden Boyutlandırma / Tuval Pan Ayrımı:** Not kenar ve köşe tutamaçları için mouse/touch olayları canvas pan handler'ına yayılmaz; resize tutamacından sürükleme yalnızca notu boyutlandırır.
- **🧹 Repo hijyeni:** `.wrangler/state` altındaki Miniflare SQLite önbellek dosyaları git takibinden çıkarıldı ve `.gitignore`'a `/.wrangler/` eklendi.
- **🧪 Sınav sihirbazı test kapsamı:** `examWizardCandidates`/`examWizard` için VLAN, port (trunk/access/routed/WLAN), DHCP havuzu, servis, güvenlik, statik rota, yönlendirme protokolü, `runningConfig`, not-komutu ve bağlantı adayları ile `buildExamFromSelection` seçim/ ağırlık/temizleme davranışları test edildi. `stripProjectConfigsForExam` ve `generateExamFromProject` uç durumları için ayrı test dosyası eklendi; öğrenciye yapılandırma sızmadığı doğrulandı.
- **🩺 Ağ Doğrulama & BGP Açıklayıcısı geri getirildi:** v7.9'da kaldırılan `AssertionPanelModal` (kullanıcı tanımlı assertion kuralları) ve `BgpBestPathExplainerModal` (12 adımlı BGP best-path karar açıklayıcısı) bileşenleri geri yüklendi ve `NetworkDiagnosticsModal` içindeki "Özel Assertion Kuralları" / "BGP En İyi Yol Açıklayıcı" düğmeleriyle tanı penceresine bağlandı. Önceki sürüm notlarındaki bu bileşen referansları bu sürümle birlikte yeniden geçerli.
- **🎨 Canvas gradyan token'ları:** `TopologyCanvasArea` içindeki gömülü hex gradyanlar `canvas-colors.css` içindeki `--topology-canvas-gradient-light/dark` değişkenlerine taşındı.

## v7.8.0 — 2026-12-28

- **📝 Projeden sınava tam işlev aktarımı:** JSON proje dönüşümü PC servislerini, VLAN ve VLAN adlarını, trunk native/allowed VLAN ayarlarını, doğru IP atamalarını, statik/DHCP IP alma modunu, SSH/Telnet yapılandırmasını, enable parolalarını, parola şifrelemeyi ve `running-config` komutlarını sınav adımlarına ekler.
- **🎯 Temiz sınav başlangıcı:** Üretilen sınav 0/100 puanla başlar; kaynak projedeki tamamlanma durumu sınava taşınmaz. IP alma modu gibi seçimler öğrencinin ilgili adımı yapmasıyla puanlanır.
- **💾 Proje kayıt kararlılığı:** Undo geçmişinin JSON’a tekrar tekrar eklenmesi engellendi; geçici çıktı ve komut geçmişleri otomatik kayıtta sınırlandırıldı. Canvas notlarının `x`, `y`, `width` ve `height` değerleri tam olarak korunur.
- **👩‍🏫 Öğretmen modu panel uyumu:** Sınav düzenleyici içeriği dar panellerde yatay taşma yapmadan görüntüler.
- **✅ Doğrulama:** TypeScript, Next.js üretim derlemesi, lint, 250 test dosyası/2300 test ve performans testleri başarıyla tamamlandı.

## v7.6.0 — 2026-10-08

- **🧭 Generate ve Canvas Etkileşim Tutarlılığı:** Otomatik CLI komutları cihaz bazında seri kuyruğa alındı; karakter kaybı, eşzamanlı yazım ve tekrarlanan `configure terminal` / `ip routing` komutları engellendi. İşlemsiz cihaz pencereleri açılmıyor, işlem tamamlanınca açılan pencereler kapanıyor. Cihazların tam gövde hit-area'sı, Alt-drag pencere taşıma ve PNG exportta canlı kablo geometrisi/font eşleşmesi güncellendi.

- **🌐 Tam Çift Dilli (TR / EN) Senkronizasyon & Dil Bağlamı Düzeltmeleri (`LanguageContext.tsx`, `RoomJoinDialog.tsx`, `TeacherRoomPanel.tsx`, `AboutModal.tsx`, `AssertionPanelModal.tsx`, `BgpBestPathExplainerModal.tsx`, `DhcpPoolManagerModal.tsx`)**:
  - **Dinamik Dil Bağlamı Enjeksiyonu**: `LanguageContext` içerisindeki `t` nesnesine dinamik `language` alanı eklenerek bileşenlerdeki `t.language === 'tr'` ve `useLanguage()` kontrolleri tüm uygulamada senkronize ve kararlı hale getirildi.
  - **Sınıf & Oda Yönetimi Çevirileri**: `RoomJoinDialog` ve `TeacherRoomPanel` modallarındaki oda sonlandırma, oda bulunamadı, bağlantı hatası ve masaüstü kısıtlama uyarıları seçili dile göre anlık güncellenebilir kılındı.
  - **Yardım & Komut Rehberi Dil Senkronizasyonu**: `AboutModal` bileşeninde `useLanguage` entegrasyonu düzeltilerek komut kategorileri ve yardım dökümünün anında Türkçe/İngilizce diline geçmesi sağlandı.
  - **Ağ Doğrulama & BGP Açıklayıcısı**: `AssertionPanelModal` ve `BgpBestPathExplainerModal` bileşenlerine merkezi `useLanguage` kancası entegre edilerek başlıklar, butonlar, kural tipleri ve açıklama metinleri çift dilli yapıldı.
  - **DHCP Havuz Yönetimi Tablo Başlıkları**: `DhcpPoolManagerModal` içerisindeki sabit Türkçe başlıklar (`IP Adresi`, `MAC Adresi`, `Cihaz Adı`, `Kira Süresi`, `Tür`) iki dilli formatta uyarlandı.
- **🎬 Topoloji Üretici & Adım Adım Simülasyon Geliştirmeleri (`topologyStepByStepSimulation.ts`, `VirtualCursorOverlay.tsx`, `AppFooter.tsx`)**:
  - **Simülasyon Devam Et (Resume) Düzeltmesi**: Duraklatma (`pauseSimulation`) esnasında bekleme zamanlayıcısında (`remainingDelayMs`) kalan sürenin hafızada tutularak `resumeSimulation` çağrıldığında zamanlayıcının sorunsuz otomatik başlatılması sağlandı.
  - **Duraklatmada Esnek Etkileşim**: Simülasyon duraklatıldığında kilit kalkanı (`Simulation Lock Shield`) devreden çıkarılarak kullanıcıların üst menülere, araç çubuklarına ve cihazlara çift tıklayarak panelleri açabilmesi sağlandı.
  - **Gerçek Cihaz Adlarının Korunması & İsim Değiştirme Adımlarının Atlanması**: Topoloji üretiminde ve simülasyon adımlarında cihazlar doğrudan kendi gerçek isimleriyle tuvale yerleştirildi; CLI ve ayar panellerinde fazladan `hostname` ve cihaz ismi değiştirme adımları atlanarak simülasyon akışı hızlandırıldı.
  - **Hassas İmleç Tıklama Konumlandırması (DOM Bounding Box Sync)**: Cihaz panellerinin açılması, CLI terminalleri, IP/Subnet girdi alanları ve modal kapatma düğmelerinde (`✕`) sabit ofsetler yerine DOM `data-device-id` ve `data-modal-id` seçicileri üzerinden gerçek piksel merkezleri (`getBoundingClientRect`) hesaplanarak imleç tıklamaları tam hedefe oturtuldu.
  - **Bozuk Geçmiş Temizleme (`useHistory.ts`)**: `localStorage` üzerindeki `netsim_history` anahtarında JSON ayrıştırma hatası alındığında bozuk verinin otomatik silinerek uygulamanın temiz varsayılan durumla sorunsuz başlaması sağlandı.
  - **Sabit Simülasyon Kontrol Düğmeleri**: Alt bilgi çubuğundaki `Devam Et / Duraklat` ve `Durdur` butonları `Adım X/Y` etiketinin sağında solda sabit konuma getirildi; mesaj metni sağ tarafta `...` (truncate) ile kesilerek arayüz kıpırdamaları önlendi.
- **🖼️ Pencere Yöneticisi & Alt Tuşuyla Taşıma Desteği (`DraggableWindowWrapper.tsx`)**:
  - **Alt + Tıkla & Sürükle (Alt-Drag)**: Tüm cihaz pencerelerinde (Terminal, Ayarlar, STP, Fiziksel Görünüm) `Alt` tuşuna basılı tutularak pencerenin herhangi bir alanından tutup sürüklenebilmesi sağlandı.
- **🎨 Açık ve Koyu Tema (Light / Dark Mode) & Kontrast Standardizasyonu**:
  - **PDU Akış İnceleyici Sekme Renkleri (`EmbeddedPduInspector.tsx`)**: Açık modda pasif durumdaki sekme butonlarında yaşanan aşırı koyu zemin rengi düzeltildi (`bg-cyan-50 text-cyan-800` / `dark:bg-cyan-950/60 text-cyan-300`).
  - **Pencere Yöneticisi Çerçeve ve Rozetleri (`WindowSwitcherModal.tsx`)**: Hardcoded kenarlıklar `border-secondary-200 dark:border-secondary-700/40` ile değiştirildi; açık tema etiket ve sayaç renkleri tasarım token sistemine bağlandı.
  - **DHCP Sunucu & Havuz Diyaloğu (`DhcpPoolManagerModal.tsx`)**: Başlık çizgileri, ilerleme çubuğu zeminleri ve tablo ayırıcıları açık/koyu mod için optimize edildi.
  - **Ağ Doğrulama & Protokol Modalları (`AssertionPanelModal.tsx`, `BgpBestPathExplainerModal.tsx`)**: Modal ve kart zeminleri merkezi `secondary` tema paletine geçirildi.
- **📱 Mobil & Responsive Arayüz Desteği**:
  - **Topoloji Anlık Görüntü Yöneticisi (`SnapshotManagerModal.tsx`)**: Küçük ve mobil ekranlarda taşmaya yol açan sabit `h-[650px]` yüksekliği `h-full sm:h-[650px] max-h-[92vh]` ve `p-2.5 sm:p-6` ile tam duyarlı hale getirildi; arama ve aksiyon araç çubuğu mobil cihazlarda alt alta esnek düzenle yerleştirildi.
  - **Görev Yöneticisi Pencere Listesi (`WindowSwitcherModal.tsx`)**: 4 adet aksiyon ve sekme butonunun mobil ekranlarda taşması engellendi, flex-wrap ve kompakt görünümle ekran sınırları korundu.
  - **Gelişmiş PDU İnceleyicisi (`EmbeddedPduInspector.tsx`)**: Oynatma, hız seçimi ve arama araç çubuğu butonları mobil ekranlarda dokunmatik hedeflere ve sarmaya uygun hale getirildi.
  - **DHCP Kiralama Tablosu (`DhcpPoolManagerModal.tsx`)**: Havuz sekmeleri ve kiralama listesi tablosu yatay kaydırma desteği ile küçük ekranlarda okunabilir kılındı.
- **📚 Dokümantasyon & Yardım İçerik Güncellemesi (`AboutModal.tsx`, `networkTopology.commands.shortcuts.ts`, `USAGE.md`, `QUICK_REFERENCE.md`, `DOCUMENTATION_INDEX.md`)**:
  - **Kısayol & Etkileşim Dökümü**: `AboutModal` ve `networkTopology.commands.shortcuts.ts` içerisine `Alt + Sol Tık + Sürükle` pencere taşıma ve simülasyon kontrol detayları eklendi.
  - **Kullanım Rehberi Senkronizasyonu**: `doc/getting-started/USAGE.md` tuval/pencere kısayolları ve dokümantasyon indeksi v7.6.0 güncelleştirmeleriyle tam uyumlu hale getirildi.

## v7.5.0 — 2026-10-07

- **🎬 Otomatik Topoloji Üretimi & Canlı Sanal İmleç Simülasyonu (`usePageTopologyActions.ts`, `VirtualCursorOverlay.tsx`, `AppFooter.tsx`)**:
  - **Sanal İmleç & İnsan Hızında Görsel Anlatım**: Hazır ve oluşturulan topolojiler yüklenirken cihazların yerleşimi, üst araç çubuğundan cihaz türü seçimi, kablo türü (`straight`, `crossover`, `console`, `serial`, `fiber`) seçimi ve port bağlantıları insansı yumuşak kayma eğrileriyle (`cubic-bezier`, 700ms) animasyonlu olarak gösterildi.
  - **Canlı CLI & CMD Terminal Entegrasyonu (`terminal-auto-type`, `pc-auto-type`)**: Bilgisayar Komut İstemi'nde `ping` paket testinin, Switch ve Router konsol terminallerinde ise yapılandırma komutlarının (`enable`, `configure terminal`, `interface`, `ip address`, `no shutdown`, `vlan` vb.) kelime kelime yazılarak gerçek zamanlı çalıştırılması ve hat durum çıktılarının (`%LINK-5-CHANGED`) konsola yansıtılması sağlandı.
  - **Zaman Çizelgesi Canlı Kaydı (Timeline History)**: Simülasyon başlatıldığında Timeline History paneli otomatik olarak açılır (`isTimelineMinimized = false`) ve yapılan her bir eylem (cihaz ekleme, kablo bağlama, IP tanımlama, CLI komutları) tekil satırlar halinde anlık olarak geçmişe işlenir.
  - **Simülasyon Kilit Kalkanı (Lock Shield) & Güvenli Durdurma**: Simülasyon esnasında kullanıcı etkileşimlerinden kaynaklanabilecek tuval kayması, zoom, cihaz sürükleme ve tıklamaları önleyen tam ekran kilit kalkanı (`z-[9990] cursor-wait`) devreye alındı. Alt bilgi çubuğu (`z-[9995]`) kalkanın üzerine çıkarılarak `Durdur` (Stop) butonuna veya klavyeden `ESC` tuşuna basıldığında simülasyonun anında güvenle iptal edilebilmesi sağlandı.
  - **Dinamik Tamamlandı Rozeti**: Simülasyon tamamlandığında `{ProjeAdı} Tamamlandı! 🎉` bildirimi gösterildi; kapatma butonu (`X`) ve yeni proje açıldığında otomatik temizlenme mekanizması eklendi.
  - **Tam Çift Dilli (TR / EN) Destek**: Simülasyondaki tüm adım başlıkları, imleç etiketleri ve bildirimler Türkçe ve İngilizce dil seçenekleriyle tam senkronize edildi.
- **🎨 Öğrenci Dostu Terminal Temaları & Sözdizimi Vurgulama (`terminalThemes.ts`, `TerminalSettingsBar.tsx`, `TerminalOutputLines.tsx`, `Terminal.tsx`)**:
  - **Renk Temaları Koleksiyonu**: Öğrencilerin terminal ortamını kişiselleştirebilmesi için 5 farklı tema (`Modern Dark`, `Matrix Green`, `Retro Amber`, `Dracula Violet`, `Cyberpunk Cyan`) eklendi ve `localStorage` üzerinde kalıcı hale getirildi.
  - **Canlı Sözdizimi & Parametre Vurgulama**: Girilen komutların eylem fiilleri (`show`/`ping` mavi, `configure`/`interface`/`vlan` sarı/kehribar), IP ve alt ağ maskeleri yeşil, arayüz port adları mor renkle semantik olarak ayrılarak görsel okunabilirlik ve eğitimsel kavrayış artırıldı.
  - **Genişletilmiş Hızlı Komutlar Çubuğu (`QuickCommandsBar.tsx`)**: L2 switchport modları, VLAN ID sorgusu ve IP route özet komutları eklenerek hem Türkçe hem İngilizce açıklayıcı öğrenci ipuçları ile donatıldı.
  - **Canlı Cihaz Port LED Göstergeleri (`DevicePcPorts.tsx`, `DeviceGridPortPin.tsx`)**: Ağ ve bilgisayar portlarına canlı link/etkinlik durumunu gösteren minyatür LED ışıkları eklendi; sağlıklı bağlantıda yeşil yanıp sönen (pulse), kesintide kırmızı, STP blokajında kehribar renkli görsel geri bildirim sağlandı.
  - **Kompakt PC Başlatıcı ve Öneri İpuçları (`HomeLauncher.tsx`, `CommandLineAutocompleteBox.tsx`)**: PC panelindeki 6 program başlatıcı sekmesinin (Komut İstemi, Konsol, Kablosuz, Ayarlar, Servisler, IoT) fare üzerine gelindiğinde açılan ipucu kutuları hantal görünümden çıkarılıp tek satırlık zarif, kompakt tasarıma dönüştürüldü. Otomatik tamamlama öneri kutusu da kompaktlaştırıldı.
  - **PC CMD & Linux Terminal Renk Temaları (`CommandLineTab.tsx`, `CommandLineSettingsBar.tsx`)**: PC üzerindeki Komut İstemi (CMD) ve Linux terminallerine ağ cihazı terminaliyle aynı 5 renk teması (`Modern Dark`, `Matrix Green`, `Retro Amber`, `Dracula Violet`, `Cyberpunk Cyan`) entegre edildi; ayarlar çubuğuna tema değiştirici eklendi ve kullanıcı tercihi `localStorage` ile kalıcı kılındı.
  - **🛡️ Terminal Güvenliği & Parola Gizleme (`useTerminalHistory.ts`, `CommandLineTab.tsx`)**: `enable secret`, `enable password`, `password <pwd>`, `passwd` ve benzeri hassas parola içeren komutların açık metin olarak terminal komut geçmişine (`commandHistory` ve `linuxHistory`) kaydedilmesi engellendi.
  - **Komut Satırı Ayarları Sıfırlama (`CommandLineSettingsBar.tsx`)**: PC komut satırı yazı boyutu ayarına tek tıkla 13px varsayılan boyuta dönüş desteği eklendi.
- **⌨️ CLI Kararlılığı & Kısayol Deneyimi (`useTerminalKeybindings.ts`, `Terminal.tsx`, `usePCPanelInput.ts`, `CommandLineTab.tsx`)**:
  - **Break / Satır İptali (`Ctrl + C`)**: Terminalde veya konsolda seçili metin olmadığında `Ctrl + C` basıldığında satır içi komut girdisi ve otomatik tamamlama durumu sıfırlanarak IOS benzeri satır iptali sağlandı (seçili metin varken standart panoya kopyalama davranışı korundu).
  - **Yapılandırma Modundan Çıkış (`Ctrl + Z`)**: Alt yapılandırma modlarındayken (`config`, `interface` vb.) `Ctrl + Z` kombinasyonu doğrudan `end` komutunu işleterek anında Privileged EXEC moduna dönüş sağlandı; EXEC modunda ise geri alma (undo) davranışı korundu.
  - Komut ve argüman parse işlemlerinde ardışık boşluk normalizasyonu (`replace(/\s+/g, ' ')`) eklendi. Öğrenciler komutlar veya argümanlar arasına birden fazla boşluk bıraktığında (`configure   terminal`, `int   gi0/1`, `no   shutdown`) komutun reddedilmesi engellendi.
  - CLI kısaltma çözümleyici (`resolveAliases`) ardışık boşluklara karşı dayanıklı hale getirildi.
  - **Arayüz Switchport & Trunk İncelemesi (`showPatterns.ts`, `showInterfaceDisplay.ts`, `showCommands.ts`, `cliCompat.test.ts`)**: `show interfaces switchport`, `show interface <port> switchport` ve `show interface <port> trunk` komutları eklenerek portların Layer 2 özellikleri (Administrative/Operational mode, dot1q kapsülleme, native VLAN, trunk allowed VLAN değerleri) hem toplu hem de port bazında IOS standart çıktısıyla görüntülenebilir hale getirildi.
  - **IP Adresi & Subnet Mask Otomatik Tamamlama (`cliAutocomplete.ts`, `cliAutocompleteAndMode.test.ts`)**: `ip address <ip>` yazıldıktan sonra Tab tuşuna basıldığında en yaygın subnet maskeleri (`255.255.255.0`, `255.255.0.0`, `255.0.0.0`, `255.255.255.252`) aday olarak otomatik önerilmeye başlandı.
  - **Terminal Yazı Boyutu Sıfırlama (`TerminalSettingsBar.tsx`, `TerminalHeaderActions.tsx`)**: Terminal ayarlarında ve başlık çubuğunda 13px varsayılan boyuta tek tuşla dönmeyi sağlayan sıfırlama düğmesi ve dinamik piksel rozeti eklendi.
  - **VLAN Filtreleme Desteği (`showSwitchingVlanMacCdp.ts`, `cliCompat.test.ts`)**: `show vlan id <id>` ve `show vlan name <name>` komutları tam olarak desteklenerek hedef VLAN'ın durum ve port eşlemelerinin tekil olarak filtrelenebilmesi sağlandı. Olmayan VLAN sorgularında hata mesajı (`% VLAN id X not found in mapping table`) döndürüldü.
  - **Kullanıcı Modunda Ping Uyumu (`privilegedConnectivity.ts`, `cliCompat.test.ts`)**: `ping` komutu parser tanımlarında olduğu gibi fonksiyon seviyesinde de hem `user` (`>`) hem `privileged` (`#`) EXEC modlarında çalışacak şekilde normalize edildi.
  - **Yönlendirme Tablosu Özeti & BGP Desteği (`showPatterns.ts`, `showIpRouteDisplay.ts`)**: `show ip route summary` komutu eklenerek rota kaynakları (connected, static, ospf, rip, eigrp, bgp), subnet sayıları ve bellek tüketimi standart tablosu formatında görüntülendi. `show ip route bgp` filtrelemesi aktif edildi.
- **🎓 CLI Pedagojik İpuçları Genişletildi (`cliErrors.ts`, `cliErrors.test.ts`)**:
  - `getStudentCliHint`: 12'den fazla yazım hatası ve mod uyumsuzluğu için yol gösterici ipuçları genişletildi.
  - Eksik IP adresi yapılandırması (`ip address 192.168.1.1` maskesiz) durumunda subnet maskesi gerekliliği uyarısı eklendi.
  - CIDR notasyonuyla yapılan hatalı ping isteklerine (`ping 192.168.1.1/24`) özel bilgilendirme eklendi.
  - Genel yazım hataları (`conf`, `config`) için doğru komut yönlendirmesi sağlandı.
- **🎨 Tasarım Token Standardizasyonu (Hardcoded Renklerin Temizlenmesi)**:
  - `TopologyGeneratorDialog`: Demo proje zorluk seviyesi rozetleri (`levelColors`) ve enjekte edilmiş arıza etiketleri (`🔧 Fault`), hardcoded `green`, `red`, `emerald` sınıflarından merkezi semantic token'lara (`bg-success-*`, `bg-warning-*`, `bg-error-*`) geçirildi.
  - `WindowSwitcherModal`: Sekme kapatma butonunun hover rengi `hover:bg-red-100` yerine dark-mode uyumlu `hover:bg-error-100 dark:hover:bg-error-950/50 hover:text-error-600` token'ına bağlandı.
  - `PacketTraceInspector`: `bg-rose-600`, `bg-emerald-500` hardcoded renkleri `bg-error-600`, `bg-success-500` semantic renk token'larına dönüştürüldü.
  - `MultiDeviceWindowManager`: Sekme çubuğundaki `bg-emerald-600` hardcoded rengi `bg-success-600` ve `border-success-400/30` token'larına bağlandı.
  - `WindowSwitcherModal`: Modal başlık ve sekme kontrol butonlarındaki `emerald` ve `blue` sınıfları `success` ve `primary` tasarım token'larına geçirildi.
- **🪟 Pencere Sınır Kontrolü (`useDrag.ts`)**:
  - Sürükleme sırasında (`handleMove`) ekran sınırları canlı (live) olarak uygulandı. Pencereler artık sürüklenirken ekranın dışına taşınamıyor; başlık çubuğunun her zaman görünür kalması için `DRAG_MARGIN = 48px` boşluk korunuyor.
  - `TOP_SAFE_OFFSET` (128px) ile birlikte sağ, sol ve alt kenarlarda da clamp uygulanıyor.
- **🪟 Akıllı Sekmeli Pencere Deneyimi (Multi-Window Tab Toolbar UX)**:
  - `MultiDeviceWindowManager`: Sekmeli yerleşim modunda (`tabs`) sadece 1 cihaz penceresi kaldığında üstteki sekme çubuğu ve yerleşim denetimleri otomatik gizlenerek ekranda sade ve dikkat dağıtmayan bir tekli pencere görünümü sağlandı; 2 veya daha fazla cihaz açıldığında sekme çubuğu kendiliğinden geri geliyor.
  - Sekme kapatma butonuna klavye erişilebilirliği (`Enter` ve `Space` tuşlarıyla kapatma) ile ekran okuyucu `aria-label` etiketleri kazandırıldı.
- **🎨 Merkezi Pencere Odaklama & Vurgu Tasarım Sistemi (`windowStandards.ts`)**:
  - `WINDOW_FOCUS_BORDER_CLASS`: Tekrarlanan hardcoded yeşil çerçeve ve gölge sınıfları merkezi tasarım token fonksiyonuna taşındı. `PCWindow`, `PagePanelWindows`, `TabletSplitView`, `DeviceInfoPopovers`, `PacketPopup` ve `RefreshReportPanel` bileşenleri bu standart token'a bağlandı.
- **🛡️ Katı Tip Güvenliği & `any` Tiplerinin Temizlenmesi**:
  - `PCWindow`: `pcDrag` (`UseDragReturn`), `pcPanelInitialTab` (`PCActiveTab`), `handlePCPanelNavigateWrapper` ve `t` sözlükleri kesin tiplere bağlandı; gereksiz ESLint `no-explicit-any` kuralları kaldırıldı.
  - `usePCPanelDeviceSync`: E-posta kutuları (`MailInboxItem[]`, `MailSentItem[]`), NTP sunucu önayarları, DHCP form durumu (`DhcpFormState`) ve Wi-Fi güvenlik yapılandırmaları doğrudan ilişkili arayüz tiplerine bağlandı.
- **🌐 Dil & Temiz Kod İyileştirmeleri**:
  - `FileEditorModal`: Kod/metin editörünün alt bilgi çubuğu (footer) çoklu dil desteğine kavuşturularak `isEn` parametresine göre dinamik hale getirildi (`File`, `Lines`, `Characters`).
  - React bileşenlerindeki gereksiz `isVisible={true}` JSX yazımları temizlendi (`isVisible`).
- **🎓 Öğrenci Dostu Akıllı CLI & Pedagojik Terminal Asistanı (`cliErrors.ts`, `executorResultUtils.ts`)**:
  - `getStudentCliHint`: Yanlış modda komut girildiğinde (ör. User modunda `conf t`, Privileged modunda `int g0/1`, Config modunda `no shutdown`) veya harf hatası yapıldığında (`conft`, `shw`), CLI çıktısına eğitici `💡 Öğrenme Notu` bloğu eklendi.
  - `QuickCommandsBar`: En sık kullanılan temel konfigürasyon ve teşhis komut şablonları zenginleştirildi; her bir komut için Türkçe eğitici tooltip açıklamaları eklendi.
  - `Terminal.tsx`: Hızlı komut çiplerine tıklandığında IP adresi gibi değişken parametrelerin otomatik olarak seçili (highlighted) hale gelmesi sağlanarak tek tuşla değiştirilebilme konforu sunuldu.
- **⚡ Vitest Test Çıktısı & EventEmitter Bellek İyileştirmesi (`src/tests/setup.ts`)**:
  - Paralel test koşumlarında her test modülü bootstrap olurken `process.on('warning')` dinleyicisinin tekrar tekrar eklenmesi engellendi (`listenerCount === 0` koruması eklendi). Testler arasındaki `MaxListenersExceededWarning` bellek sızıntısı uyarısı tamamen giderildi.

## v7.4.1 — 2026-10-06

- **🪟 Evrensel Modal Mimarisi & Mobil Geri Tuşu Entegrasyonu**:
  - `useModalDismiss`: Açılan tüm modal ve sürüklenebilir/portal pencereler için global `Escape` yakalama aşaması dinleyicisi ve Browser History API (`popstate`) entegrasyonu sağlandı. Mobilde geri tuşu veya geri kaydırma hareketi yapıldığında siteden çıkış yapılmadan yalnızca aktif modal kapatılıyor.
  - `AppModal`: Standart z-index, arka plan bulanıklığı (`backdrop-blur-sm`), modern kart yapısı, standart başlık (kapat butonu) ve alt çubuk (`Vazgeç` / onay) bileşeni oluşturuldu.
  - Radix UI `Dialog` ve `AlertDialog` bileşenlerine de `popstate` dinleyicisi eklenerek tüm diyaloglarda tekdüze ESC ve mobil geri uyumu sağlandı.
  - `AssertionPanelModal`, `BgpBestPathExplainerModal`, `DeviceConfigModal`, `SnapshotManagerModal`, `VisualPduInspectorModal`, `DraggableWindowWrapper` ve `ResizablePortalWindow` pencereleri güncellendi.
- **⚡ WebGL Standartlaştırması (Firefox & Modern Tarayıcı Uyumu)**:
  - Kullanımdan kaldırılan (deprecated) `WEBGL_debug_renderer_info` uzantısı yerine doğrudan standart `gl.getParameter(gl.RENDERER)` sorgusu önceliklendirildi. Konsola basılan WebGL uyarıları temizlendi.
- **📱 Tipografi & Erişilebilirlik İyileştirmeleri**:
  - Tüm arayüz genelinde minimum font boyutu 10px altına inmeyecek şekilde normalize edildi.

## v7.4.0 — 2026-10-05

- **🍏 macOS Uyumluluğu & Universal Binary Desteği**:
  - `tauri.conf.json` & `tauri-low-resource.conf.json`: macOS için minimum sistem gereksinimi `13.0` (macOS Ventura) olarak yapılandırıldı.
  - `.github/workflows/release.yml`: macOS release derlemesi hem Intel (`x86_64`) hem Apple Silicon (`aarch64`) mimarilerini destekleyen `universal-apple-darwin` evrensel ikili paketine geçirildi.
  - `MACOSX_DEPLOYMENT_TARGET: '13.0'` ortam değişkeni eklenerek macOS 13+ sistemlerde açılış uyumluluğu garanti altına alındı.
- **🐧 Linux WebKitGTK Not Nesnesi Konumlandırma Düzeltmesi (`NoteNode.tsx`)**:
  - Linux WebKitGTK'da `<foreignObject>` elementi, parent `<g transform="translate(x, y)">` SVG dönüşümünü uygulamıyor; bu nedenle notlar her zaman canvas'ın sol üst köşesine (0, 0) yapışıyordu ve zoom/drag ile hareket etmiyordu.
  - `<g>` sarmalayıcısı kaldırılarak `x={note.x}` ve `y={note.y}` değerleri doğrudan `<foreignObject>` üzerine taşındı. Bu yaklaşım Chromium, WebKitGTK (Linux) ve WKWebView (macOS) üzerinde tutarlı biçimde çalışmaktadır.

## v7.3.1 — 2026-10-04

- **🖥️ Linux (WebKitGTK) ve macOS (WKWebView) Uyumlaştırması & Not Nesnesi Düzeltmeleri**:
  - `NoteNode.tsx`: Not nesneleri (`foreignObject`) `<g transform="translate(x, y)">` sarmalayıcısına alındı ve `foreignObject`'in `x`/`y` değerleri `0` olarak sıfırlandı. Linux ve macOS WebKit motorlarında tuval zoom ve pan yapıldığında notların cihazlardan kopup ekranda sabit kalması sorunu çözüldü.
  - `TopologyToolbar.tsx`: Kablo butonlarının simgelerine `shrink-0` kuralı eklendi, hardcoded `orange` ve `Turquoise` renkleri temizlenerek tema renkleriyle standartlaştırıldı. TypeScript `CableType` içindeki `'fiber'` tipi `cableIconMap` nesnesine eklendi.
  - `base.css` & `utilities.css`: Not kutuları için `note-scrollbar` WebKit kaydırma çubuğu kuralları eklendi, pencere sürükleme bölgeleri (`-webkit-app-region`) ve form girdisi sıfırlamaları (`-webkit-appearance: none`) eklendi.
- **🎨 Yüksek ve Düşük Grafik Modu Derinleştirmesi & Performans Ayrımı**:
  - **Yüksek Grafik Modu (`High`)**: `TopologyToolbar`, `AppHeader` ve `AppFooter` bileşenlerine modern `radial-gradient` ambiyans ışık havuzları (`blur-3xl`), üst/alt kenarlık neon parıltı çizgileri (`linear-gradient`), `backdrop-blur-xl` cam efekti ve dinamik başlık gradyanları entegre edildi.
  - **Düşük Grafik Modu (`Low` / Sıfır Efekt)**: Düşük grafik modunda tüm efektler, gölgeler (`box-shadow`, `text-shadow`, `drop-shadow`), blur filtreleri, gradyanlar ve animasyonlar tamamen kapatıldı; tüm pencereler, paneller, menüler ve araç çubukları %100 opak (solid) hale getirildi; SVG simgeler düz (flat) 2D rendering moduna geçirildi.

## v7.3.0 — 2026-10-03

- **🖥️ Linux & macOS Masaüstü Derleme ve Görüntüleme Düzeltmeleri (Tauri / WebKitGTK / WKWebView)**:
  - Tuval görünümü (pan/zoom) artık CSS `transform` yerine **SVG `transform` özniteliği** ile uygulanıyor (`TopologyCanvasLayer.tsx`, `useCanvasZoomPan.ts`, `useTopologyMouse.ts`, `useTopologyTouch.ts`, `useDeviceNavigation.ts`, `useTopologyCanvasInteractions.ts`). WebKit tabanlı masaüstü webview'lerde SVG grubuna verilen CSS transform, `foreignObject` tabanlı **notları cihaz ve kablolardan koparıyordu**; artık tüm katmanlar aynı koordinat sisteminde hareket ediyor.
  - `TopologyCanvasLayer` içindeki `transformOrigin: '0 0'` ve `contain: layout style paint` ifadeleri kaldırıldı.
  - **Tuval yerel koordinat düzeltmesi:** `panStart` tuvele yerel (canvas-local) koordinatlardan türetildiği için `clientX/clientY` değerleri `getBoundingClientRect()` ile yerel koordinata çevriliyor. Paketlenmiş masaüstü yerleşimlerinde tuvelin `(0, 0)` dışında olduğu durumlarda görünümün ilk karede kayması ve gesture boyunca imleçten kopması giderildi.
  - `ConnectionHandle.tsx`: bağlantı stub dairesinin yarıçapı `10 → 14` büyütüldü ve `pointerEvents="all"` eklendi; ince hedef alanı nedeniyle Linux/macOS'ta bağlantı noktasına tıklamak zorlaşıyordu.
  - `base.css`: tuval, cihaz ve not sürükleme yüzeyleri için WebKit'e özgü `-webkit-user-drag` / `-webkit-user-select` bastırma ve `touch-action: none` normalizasyonu eklendi; masaüstü webview'da native HTML sürükleme/ metin seçimi davranışı kapatıldı.
- **🖱️ Fare ile Tuval Kaydırmada Momentum (Atalet) Kaldırıldı (`useTopologyMouse.ts`, `useTopologyInteractionState.ts`)**:
  - Fare bırakıldığında devam eden "momentum" animasyonu tamamen kaldırıldı. Hız px/ms ölçülürken `MOMENTUM_THRESHOLD` px/frame cinsinden tanımlıydı; fare bırakılışında bu ~60x'lik ölçek farkı tuvali imleçten çok uzağa fırlatıyordu.
  - Fare mutlak konumlu bir cihaz olduğu için pan artık bırakma anında **deterministik** olarak duruyor. Dokunmatik inertia (`useTopologyTouch`) aynen korundu; `MOMENTUM_*` sabitleri dokunmatik kaydırma için yaşamaya devam ediyor.
  - Artık kullanılmayan `momentumAnimationFrameRef` ve ilgili prop zinciri kaldırıldı.
- **🧹 Kablo Tooltip Konumlandırması Sadeleştirildi (`useTopologyTooltipHandlers.ts`)**:
  - Her hover'da tüm cihaz listesini dolaşan, cihaz kenarına yaklaşınca tooltip'i kaydıran hesaplama kaldırıldı; tooltip artık doğrudan imleç konumundan yerleştiriliyor. Görünür bir fark yaratmadığı halde her hover'da cihaz başına boyut sorgusu tetikliyordu.
  - Kullanılmayan `devices`, `zoomRef`, `panRef` propları ile `getDeviceWidth/Height` bağımlılığı temizlendi.
- **🧪 Vitest Ortam Kurulumu ve Çıktı Gürültüsü Bastırma (`src/tests/setup.ts`, `vitest.config.ts`)**:
  - Tüm test dosyaları için ortak bootstrap eklendi: `EXAM_HMAC_KEY` / `CERTIFICATE_SECRET` test anahtarları (Vitest `.env.local` okumadığı için kripto modülleri aksi halde "güvensiz geliştirme" uyarısı basıyordu), Node'un deneysel `localStorage` `ExperimentalWarning` uyarısının `process.on('warning')` üzerinden filtrelenmesi ve `HTMLCanvasElement.getContext` için jsdom "Not implemented" loglarının bastırılması.
  - Test çıktısı `✓` satırları arasında kalan gürültüden temizlendi.
- **🏗️ Geliştirme Sunucusu ve Derleme Düzeltmeleri (`next.config.ts`, `middleware.ts`, `package.json`)**:
  - `next.config.ts` artık geliştirme sırasında `/_next/static` için özel `Cache-Control` başlığı uygulamıyor. Bu başlık Next.js'in "Custom Cache-Control headers detected" uyarısını tetikliyor ve **geliştirme sırasında kendi asset invalidation mekanizmasını kapatıyordu**.
  - About diyaloğu rozetlerini besleyen commit sayısı, geliştirmede her config yeniden yüklemesinde GitHub API turu + tüm `src/` ağacı taraması yerine son bilinen değeri kullanıyor.
  - `NEXT_PHASE` tespiti ile geliştirme derlemeleri ayırt ediliyor; `agentRules: false` eklendi.
  - `middleware.ts` font `Cache-Control` başlıkları yalnızca üretimde uygulanıyor.
  - `npm run dev` artık `node --no-warnings=ExperimentalWarning` üzerinden başlatılıyor; Node deneysel uyarıları geliştirme konsolunu kirletmiyor.

## v7.2.0 — 2026-10-01

- **⚡ Düşük Donanım & Eski Cihaz Performans Optimizasyonu**:
  - Dahili GPU (Intel HD Graphics), eski CPU (Core i3) ve düşük RAM (8GB DDR3) sistemler için tam akıcı ve yüksek hızlı çalışma performansı sağlandı.
  - Sahiplik bazlı SVG etiketlerinden ağırı düşüren `drop-shadow` filtreleri kaldırılarak doğrudan tasarım token renklerine bağlandı.
  - Cihaz ve kablo sürüklemelerindeki CSS `transform` geçiş gecikmeleri sıfırlandı, pan ve çoklu nesne hareketleri tam akıcı hale getirildi.
  - Düşük grafik modunda pahalı radial arka plan ışımaları ve çift grid rasterizasyonları optimize edildi.
- **🛠️ Derleme & Tip Güvenliği Düzeltmeleri**:
  - `DeviceBody` bileşenindeki unused `isDragging` parametresi ve alt prop ilişkileri temizlendi, `npm run check` tam yeşile getirildi.

## v7.1.0 — 2026-10-01

- **🔒 Conntrack SPI Enforcement Firewall'a Özgü Kılındı (`packetPipeline.ts`, `conntrackEngine.ts`)**:
  - SPI engelleme denetimi yalnızca `firewall` cihaz tipinde aktifleştirildi, normal yönlendirme cihazlarındaki hatalı paket düşürmeleri engellendi.
- **🔌 DHCP Relay Engine Yapısal Temizliği (`dhcpRelayEngine.ts`)**:
  - Yinelenen kod blokları temizlendi, `giaddr` ve Option 82 (Circuit ID, Remote ID) paket başlık yapılandırması tam uyumlu hale getirildi.
- **📝 Otomatik Ağ Dokümantasyon Rapor Motoru (`networkReportGenerator.ts`)**:
  - Topoloji envanteri, IP matrisi, VLAN ve yönlendirme özetlerini otomatik markdown raporuna dönüştürme yeteneği eklendi.

## v7.0.0 — 2026-09-30

- **🔒 Conntrack SPI Enforcement Firewall'a Özgü Kılındı (`packetPipeline.ts`, `conntrackEngine.ts`)**:
  - `inspectPacket` artık yalnızca `firewall` tipi cihazlarda çalışır; router ve switch cihazlarında paketler engellenmez, yalnızca takip (track) edilir.
  - Bu sayede normal yönlendirme trafiği üzerinde yanlış SPI Drop hataları önlendi.
- **🔌 DHCP Relay Engine Temizlendi (`dhcpRelayEngine.ts`)**:
  - `DhcpHeader` tabanlı bağımsız uygulama; `DhcpPayload` bağımlılığı kaldırıldı.
  - `processDhcpRelay` artık `giaddr` ve Option 82 (Circuit ID, Remote ID) alanlarını doğru yapılandırır.
  - Geçmişten kalan binlerce satır yinelenen kod temizlendi (1326 satır → 64 satır).
- **📡 Packet Pipeline DHCP Relay Stage Güncellendi (`packetPipeline.ts`)**:
  - Relay processing artık `DhcpPayload.option82.agentCircuitId/agentRemoteId` alanlarını kullanır.
- **✅ Test Paketi Tam Geçer Duruma Getirildi**:
  - 233 test dosyası, 2096 test — tamamı başarılı (`npm run check` kod 0 ile çıkıyor).
  - portMirroring (SPAN/RSPAN), packetTraceDiagnostics, dhcpRelayEngine ve conntrack testleri düzeltildi.
- **📝 Otomatik Ağ Dokümantasyon Rapor Motoru (`networkReportGenerator.ts`)**:
  - Topoloji envanteri, IP adresleme matrisi, VLAN haritası ve statik/OSPF yönlendirme özetlerini otomatize markdown teknik raporuna dönüştürme yeteneği.

- **⚡ Dinamik Trafik Jeneratörü & Canlı Telemetri Motoru (`trafficGeneratorEngine.ts`)**:
  - HTTP, VoIP, FTP ve UDP veri akışı simülasyonu, hat doluluk oranı (% Utilization), gecikme (ms) ve hat sıkışıklık durumları takibi.
- **🛡️ STP Güvenlik Korumaları Motoru (`stpGuardsEngine.ts`)**:
  - PortFast, BPDU Guard (errdisable moduna alma), BPDU Filter, Root Guard (`Root-Inconsistent` engelleme) ve Loop Guard koruma kontrolleri.
- **🌊 L2 Fırtına Kontrolü & Yayın Algılama Motoru (`stormControlEngine.ts`)**:
  - L2 Broadcast/Multicast fırtına tespiti, pps eşik aşımında paket drop/errdisable yeteneği ve CPU koruma simülasyonu.
- **🧠 BGP En İyi Yol Karar Açıklayıcısı (`bgpBestPathExplainer.ts`)**:
  - BGP 13 adımlı yol seçimi algoritması (Weight, LocalPref, Locally Originated, AS-Path, Origin, MED, Neighbor IP) karar nedeni raporlaması.
- **🔒 Stateful Connection Tracking Motoru (`conntrackEngine.ts`)**:
  - Katman 4 TCP/UDP/ICMP durumsal firewall oturum takip tablosu (`ESTABLISHED`, `SYN_SENT`, `FIN_WAIT`) ve izinsiz giriş engelleme denetimleri.
- **🔌 DHCP Relay & Option 82 İşleme Motoru (`dhcpRelayEngine.ts`)**:
  - `giaddr` ve Option 82 (Circuit ID & Remote ID) başlık güncellemeleri ile farklı subnet'ler arası DHCP röleleme simülasyonu.
- **🌐 SDN Intent & Path Trace Gerçek Ağ Durumu Entegrasyonu (`sdnController.ts`)**:
  - SDN Path Trace hop-by-hop yol analizinin gerçek RIB/FIB yönlendirme tabloları, STP port durumları (`blocked`/`shutdown`), ACL denetimleri (`PERMITTED`/`DENIED`), NAT dönüşümleri ve SDN Flow Rule kuralları üzerinden çalışması sağlandı.
- **📜 YANG 1.1 AST Parser Mimarisi (`yangParser.ts`)**:
  - Regex tabanlı ayrıştırmadan formal bir Lexer (Tokenizer), Abstract Syntax Tree (`YangAstNode`) ve Schema Builder mimarisine geçildi. `typedef`, iç içe geçmiş container, `list`, `rpc` ve AST ağacı çıktısı desteklendi.
- **🔄 NETCONF Config & Operational State Senkronizasyonu (`netconfStateSync.ts`, `netconfTransport.ts`)**:
  - NETCONF `hello`, `get`, `get-config`, `edit-config` ve `commit` işlemlerinin cihaz canlı `SwitchState` konfigürasyon ve operasyonel verileriyle çift yönlü senkronizasyonu tamamlandı.
- **🔀 VXLAN / EVPN Paket Forwarding Pipeline Entegrasyonu (`vxlanEvpn.ts`)**:
  - Access/Trunk VLAN -> VNI eşleşmeleri, EVPN Type-2 MAC rotaları öğrenimi, VTEP UDP 4789 kapsülleme (`processVxlanEncapsulation`) ve kapsülden çıkarma (`processVxlanDecapsulation`) iletim motoruna entegre edildi.
- **🛡️ VRF-Lite Routing Izolasyonu & RT Route Leaking (`vrfLite.ts`)**:
  - Per-VRF izole yönlendirme tabloları (RIB/FIB) oluşturuldu. Cross-VRF paket sızmaları engellendi; MP-BGP Route Target (`rtImport` / `rtExport`) eşleşmelerine göre güvenli VRF rota sızdırma (`VLeaked`) eklendi.
- **🌊 PIM / IGMP Multicast Forwarding Uçtan Uca Güçlendirmesi (`multicastEngine.ts`)**:
  - Multicast yönlendirme pipeline'ına Reverse Path Forwarding (RPF) paket düşürme denetimleri (`checkRpf`) ve PIM Dense Mode budanmış port (`getPrunedPorts`) filtrelemesi entegre edildi.
- **⚡ QoS Packet Scheduling, WRED & Traffic Policing (`qosPipeline.ts`, `qosScheduler.ts`)**:
  - VoIP (EF/DSCP 46), CS6 ve AF31 otomatik paket sınıflandırması/işaretlemesi; Token Bucket bant genişliği policer düşürmeleri; WRED olasılıksal erken düşürme ve LLQ öncelikli kuyruklama entegrasyonu sağlandı.
- **📊 SNMP / Syslog & State Değişimi İlişkilendirmesi (`monitoringStateSync.ts`)**:
  - Arabirim link `up`/`down`, konfigürasyon değişiklikleri ve OSPF komşu durum geçişlerinin canlı SNMP tuzaklarına (Trap: `linkDown`, `linkUp`, `configChange`, `ospfNbrStateChange`) ve Syslog olay kayıtlarına (`%LINK-3-UPDOWN`, `%SYS-5-CONFIG_I`, `%OSPF-5-ADJCHG`) otomatik dönüştürülmesi sağlandı.

## v6.9.0 — 2026-09-30

- **🌐 SDN & Intent-Based Networking Controller (APIC-EM / DNA-C Simülasyonu)**:
  - `SdnController` ve `SdnControllerModal` bileşeni eklendi.
  - Ağ envanteri ve VLAN keşfi, APIC-EM tarzı kaynak-hedef arası atlama-atlama (hop-by-hop) yol izleme (Path Trace) mekanizması entegre edildi.
  - Intent-Based Networking (IBN) ile VoIP QoS önceliklendirme, VLAN izolasyonu ve rate limiting politikalarının tek tıkla ağ cihazlarına dağıtılması sağlandı.
  - YANG 1.1 model ayrıştırıcısı (`container`, `list` ile key desteği, `rpc` giriş/çıkış blokları) ve NETCONF `<rpc>` mesaj yürütme/doğrulama motoru geliştirildi.

- **📡 Multicast İletim Pipeline & PIM/IGMP Test Derinleştirmesi**:
  - `multicastForwarding.test.ts` test kapsamı 11'den 25'e çıkarıldı; IP multicast adres doğrulama, RPF (Reverse Path Forwarding) kontrolleri, PIM Hello paket üretimi, IGMP General Query yayımı, dinamik `(*, G)` ve `(S, G)` mroute geçişleri ve PIM-DM dinamik arayüz budama senaryoları kapsandı.

- **⚡ Performans Test Eşik Değerleri (Regression Budgets)**:
  - 500 cihazlık topoloji inşası (`< 3000ms`, heap artışı `< 50MB`), 1000 döngülü bellek sızıntısı taraması (`< 15MB`), render ikon/koordinat dönüştürme (`< 50ms`) ve CI temel eşikleri somut kurallara bağlandı.

- **🎮 StoryModePanel Birim Test Paketi**:
  - `StoryModePanel.test.ts` (15+ test senaryosu) eklenerek rank derecelendirme (Trainee → Lead Cyber Operator), dil değişimleri, senaryo resetleme, adım atlama ve topoloji hedeflerinin doğrulanması güvence altına alındı.

- **♿ Radix UI & Erişilebilirlik Restorasyonu**:
  - `@radix-ui/react-tooltip`, `@radix-ui/react-tabs` ve `@radix-ui/react-scroll-area` paketleri geri yüklenerek klavye odaklanması, WAI-ARIA semantikleri ve roving tabindex davranışları korundu.

## v6.8.1 — 2026-09-29

- **🎨 Kapsamlı Uygulama Açık/Koyu Tema Senkronizasyonu (`isDark`)**:
  - **IP Voice / VoIP Phone (`MobileVoipTab.tsx`)**: Dialpad tuş takımı, arama geçmişi, telefon rehberi ve canlı RTP ses/ağ metrik göstergeleri açık ve koyu temalara tam uyumlu hale getirildi.
  - **WebGL 3D Görselleştirici & Tema Seçici (`pcPython3DRenderer.ts`, `pcPython3DStyles.ts`, `Python3DWindow.tsx`)**: WebGL araç çubukları, dinamik tema seçici (Dark Cyber, Light Clean, Neon Synth, Blueprint) ve pencere kontrolleri uygulamanın genel temasına bağlandı.
  - **Python GUI Form Penceresi (`generateFormHtml`, `pcPythonFormModule.ts`, `PythonFormWindow.tsx`)**: Çalıştırılan Python GUI arayüzlerinin CSS değişkenleri uygulamanın açık/koyu temasını otomatik yansıtacak şekilde güncellendi.
  - **Switch/Router Donanım Yuvaları (`PhysicalDeviceView.tsx`)**: Şasi görselleştirici, slot 0 anakart portları, WIC/HWIC/SFP boş yuvaları, kart kataloğu ve aktif port envanter tablosu açık/koyu temaya uyarlandı.
  - **NetDevOps & RESTCONF Otomasyonu (`NetworkAutomationPanel.tsx`)**: RESTCONF (YANG) istek oluşturucu, şablon seçim butonları, Python editörü ve JSON/Konsol çıktı pencereleri tema renklerine bağlandı.
  - **Global Autonomous System Cloud (`CloudDeviceView.tsx`)**: AS15169 WAN Transit Cloud penceresi, DNS/NTP genel servis kartları, gecikme/trafik monitörü ve ISP Ethernet arayüzleri açık/koyu temaya duyarlı kılındı.
  - **Mobil OS & Teşhis Ekranları (`MobileIpSettingsTab.tsx`, `MobilePingTab.tsx`, `MobileWifiTab.tsx`)**: IP yapılandırma, Ping teşhis uygulaması ve Wi-Fi SSID arama ekranları tema uyumlu hale getirildi.

- **🔤 Türkçe Karakter & Tipografi Standartlaştırması**:
  - Proje genelindeki metinlerde Türkçe karakter uyumu sağlandı (`Baglanti Hatasi` -> `Bağlantı Hatası`).

## v6.8.0 — 2026-09-28

- **⚙️ Motor Derinliği & Protokol `no` Matrisi (`cmd.redundancy.ts`, `globalConfigNetworkCommands.ts`, `bgpRouterCommands.ts`, `globalConfigSecurityCommands.ts`, `cmd.spanningTree.ts`, `noCommandE2EMatrix.test.ts`)**:
  - **FHRP (HSRP / VRRP) Teardown**: `no standby <group> [ip|priority|preempt|ipv6]` ve `no vrrp <group> [ip|priority|preempt]` komutlarıyla HSRP/VRRP sanal IP, öncelik ve preempt yapılandırmalarının arayüzlerden arındırılması sağlandı.
  - **EtherChannel Teardown**: `no channel-group` ile üye portun demetten çıkarılması ve `no interface Port-channel <id>` (veya `po <id>`) ile sanal port kanalının silinerek bağlı tüm fiziksel portların otomatik çözülmesi sağlandı.
  - **NAT Overload & Statik NAT Teardown**: `no ip nat inside source list <acl> interface <iface> overload`, `no ip nat inside source list <acl> pool <pool> overload`, `no ip nat inside source static <local> <global>`, `no ip nat pool <name>` ve arayüz `no ip nat inside/outside` komutları eksiksiz çalışır hale getirildi.
  - **BGP Komşuluk & Süreç Teardown**: `no neighbor <ip>`, `no neighbor <ip> remote-as`, `no neighbor <ip> route-map`, `no neighbor <ip> weight` ve `no router bgp` ile tüm BGP durum ve komşuluklarının temizlenmesi sağlandı.

- **🔍 PDU Panel Hop Özeti Preset Filtreleri (`PacketCapturePanel.tsx`, `PacketTraceInspector.tsx`)**:
  - Canlı paket yakalama ve paket izleme seanslarında tek tıkla filtrelenebilir hızlı preset butonları eklendi: "Tümü", "Sadece Drop", "Sadece OSPF", "Sadece BGP", "Sadece ICMP", "Sadece STP".

- **⚠️ `show run` & Cihaz Ayarlarında Runtime State Diff Uyarısı (`showSystemDisplay.ts`, `DeviceConfigModal.tsx`)**:
  - Aktif `runningConfig` durumu ile kaydedilmiş `savedConfig` (startup-config) durumu arasındaki uyumsuzluklar anlık tespit edilerek `show running-config` çıktısında ve Cihaz Yapılandırma panelinde sarı uyarı banner'ı (`Runtime State Diff Warning`) görüntülendi.

- **💾 Masaüstü (Desktop) Native Save Dialog ile Gerçek PNG Dışa Aktarma (`exportPNG.ts`, `AppHeader.tsx`)**:
  - Modern File System Access API (`window.showSaveFilePicker`) ve yerel dosya iletişim kutusu entegrasyonu ile masaüstü kullanıcılarının topoloji diyagramlarını doğrudan dosya sistemlerine PNG formatında kaydetmesi sağlandı. Araç çubuğu PNG dışa aktarma butonu tüm platformlarda aktifleştirildi.

- **🧵 Spline Kablo Geometrisi & Dinamik Çizim Senkronizasyonu (`ConnectionLine.tsx`, `ConnectionHandle.tsx`, `useTopologyMouse.ts`, `PingAnimationOverlay.tsx`, `exportPNG.ts`)**:
  - **Kesintisiz Kübik Bezier Spline Çizimi**: Kablo hatları hem sabit (normal) durumda hem de sürükleme (dragging) anında birebir aynı esnek S-spline kavis geometrisi ile çizilecek şekilde senkronize edildi.
  - **Tutarlı Bağlantı Elemanları**: Silme tutamacı (`ConnectionHandle`), paket akış animasyonları (`PingAnimationOverlay`) ve vektörel dışa aktarım rotaları spline kavis matematiğiyle tam uyumlu hale getirildi.

- **📡 Gelişmiş Multicast İletim Motoru & Kapsamlı Test Paketi (`multicastEngine.ts`, `packetPipelineResolution.ts`, `multicastForwarding.test.ts`)**:
  - **L2 IGMP Snooping & Mrouter Port Flooding**: L2 anahtarlarda IGMP yönlendirici portu (`isMrouterPort`) desteği ve çoklu VLAN arası multicast akış izolasyonu sağlandı.
  - **PIM-SM (*, G) & PIM-DM Budama Desteği**: Rendezvous Point (*, G) ağaç yönlendirmesi, PIM-Dense Mode dinamik budama (`prunedInterfaces`) ve IGMP Leave port arındırma testleri eklendi.

- **⚡ CI Pipeline Performans Benchmark Entegrasyonu (`ci.yml`, `package.json`, `device-scale-500.test.ts`)**:
  - GitHub Actions CI iş akışına 500 cihazlık topoloji ölçeğinde `< 3s` paket iletim süresi eşikli performans testi adımı (`test:perf`) eklendi.

- **🌐 SDN Controller Etkileşim Motoru & Intent-Based Networking (`sdnController.ts`, `sdnController.test.ts`)**:
  - **Topoloji Envanter Keşfi (`discoverInventory`)**: Yönetilen ağdaki anahtarları, yönlendiricileri, uç cihazları ve VLAN dağılımını otomatik keşfeden API motoru.
  - **Sekmeli Yol Analiz Motoru (`computePathTrace`)**: Uç noktalar arasında sekmeli (hop-by-hop) yol analizi, gecikme (latency), giriş/çıkış portları ve ACL izin durumlarının hesaplanması.
  - **Niyet Tabanlı Politika Dağıtımı (`applyIntentPolicy`)**: VoIP QoS önceliklendirmesi, IoT VLAN izolasyonu ve bant genişliği sınırlama politikalarının ağ cihazlarına otomatik uygulanması.
  - **OpenFlow / RESTCONF Akış Yönetimi**: Öncelik tabanlı RESTCONF ve akış kuralı yönetimi.


## v6.7.1 — 2026-09-27

- **🎯 Davranış Regresyon Sistemi & E2E Test Matrisi (`behavioralRegressionEngine.ts`, `cliBehavioralRegression.test.ts`, `noCommandE2EMatrix.test.ts`)**:
  - **Sistemik Davranış Regresyon Test Grubu**: CLI girdilerinden `SwitchState` güncellemelerine, protokol motorlarından uçtan uca paket iletimine kadar tüm zinciri kapsayan otomatize regresyon motoru eklendi.
  - **Kapsamlı `no` Komutları E2E Matrisi**: `no ip address`, `no shutdown`, `no router ospf`, `no ip access-group`, `no vlan`, `no switchport access vlan` ve FHRP/EtherChannel/NAT sıfırlama komutlarının durum ve paket akışı üzerindeki geri alma etkileri test matrisiyle doğrulandı.

- **🔗 CLI → State → Engine → Packet Zinciri Doğrulama Motoru (`cliStateEnginePacketVerifier.ts`)**:
  - Komutların parsed edildiği, cihaz durumunu güncellediği, protokol motorlarını (STP, ARP, MAC, Routing, ACL, NAT) tetiklediği ve paket iletim izini oluşturduğu 4 aşamalı uçtan uca doğrulama altyapısı kuruldu.

- **🛠️ Sorun Giderme (Troubleshooting) & Arıza Enjeksiyonu (Fault Injection) Sistemi (`faultInjectionSystem.ts`, `troubleshootingModeEngine.ts`, `faultInjectionAndTroubleshooting.test.ts`)**:
  - **Dinamik Arıza Enjeksiyon Motoru**: Cihazlara ve portlara otomatik arıza tanımlayan (kapatılmış portlar, yanlış IP/Subnet maskesi, eksik gateway, hatalı VLAN, ACL engeli vb.), arızanın çözülüp çözülmediğini değerlendiren ve 3 kademeli ipucu ureten altyapı oluşturuldu.
  - **Etkileşimli Sorun Giderme Modu**: Öğrencilerin ağ arızalarını adım adım teşhis etmelerini sağlayan seans yönetim motoru eklendi.

- **📊 Gelişmiş Paket Yolculuğu (Packet Journey) & PDU İnceleme Motoru (`packetJourneyEnhancer.ts`)**:
  - Sıçrama (hop) bazında L1-L7 katman ayrıntıları, Ethernet/IPv4/TCP/UDP/ICMP başlık alanları, Hex ve ASCII dökümleri ile kararlar (ACL hat eşleşmesi, ARP araması, en uzun maskeli rota eşleşmesi, NAT çevirisi) görselleştirilebilir veri yapısına dönüştürüldü.

- **⌨️ CLI Abbreviation & TAB Ototamlama Motoru (`cliAutocomplete.ts`, `cliAutocompleteAndMode.test.ts`)**:
  - CLI komut kısaltmaları (`sh ip ro`, `conf t`, `int fa0/1`) ve TAB ototamlama motoru geliştirildi; port adları, mod kelimeleri ve `do` ön ekleri tamamlanabilir hale getirildi.

- **📐 Otantik CLI Hata Mesajları & Mod/Context Doğrulamaları**:
  - Hata durumlarında caret (`^`) imleç konumlandırması, `% Invalid input detected at '^' marker.`, `% Ambiguous command` ve `% Incomplete command` çıktıları otantik CLI formatına dönüştürüldü.

- **🧹 Temiz Kod & Kozmetik İyileştirmeler**:
  - Gereksiz yapay simgeler (emojiler) ve karmaşık iki dilli metinler temizlendi; terminal ve arayüz çıktıları profesyonel ağ araçları standardına getirildi.

## v6.6.1 — 2026-09-25

- **🧪 Kurumsal CLI Davranış Regresyon Matrisi & E2E Otomasyon Test Grubu (`cliBehaviorRegressionMatrix.test.ts`)**:
  - **Tam Yaşam Döngüsü Uçtan Uca Doğrulama (`CLI → State → Engine → Packet → Show → no`)**: CLI komut diziliminin cihaz durumu (state), simülasyon motoru (engine), paket işleme hattı (packet pipeline) ve show çıktıları üzerindeki etkileri uçtan uca otomatik test matrisine bağlandı.
  - **Otomatik E2E `no` Komut Doğrulamaları**: Komutların iptal ve geri alma (`no`) davranışları uçtan uca test edildi:
    - `no shutdown` (Arayüzlerin aktifleştirilmesi, donanım link status ve STP/ARP tetiklenmesi)
    - `no ip address` (İlgili arayüzün IP adresi ve subnet maskesinin sıfırlanması)
    - `no ip route` (Statik yönlendirme tablosu kayıtlarının silinmesi)
    - `no access-group` (Arayüz ACL filtre bağının kaldırılması)
    - `no switchport access vlan` (Arayüz VLAN yapılandırmasının varsayılana dönmesi)
    - NAT / OSPF / EIGRP / BGP dinamik protokol sıfırlama (`no ip nat`, `no router ospf`, `no router eigrp`, `no router bgp`).
  - **CLI Sözdizimi & Hata Yönetimi Ayrıştırması**: Geçersiz girdi (`Invalid input detected`), eksik komut (`Incomplete command`), çakışan girdi (`Ambiguous command`) ve durum hataları belirgin sözdizimi hata mesajlarıyla ayrıştırıldı; `?` yardım ve `Tab` tamamlama matris ile doğrulandı.

- **🕵️ Gelişmiş Arıza Enjeksiyonu (Fault Injection) & Sorun Giderme (Troubleshooting) Modu (`faults.ts`, `networkTroubleshooter.ts`, `faults.test.ts`)**:
  - **Eğitim & Sınavlar İçin Etkileşimli Arıza Senaryoları**: Öğrencilere otomatik olarak yapılandırması veya bağlantısı bozulmuş topolojiler sunularak kök nedeni bağımsız olarak bulmaları sağlandı.
  - **Yeni Arıza Türleri**:
    - Yanlış VLAN Yapılandırması (`wrongVlan`)
    - Yanlış Varsayılan Ağ Geçidi (`wrongGateway`)
    - Kapatılmış Arayüz (`shutdownPort`)
    - ACL Engelleme Kuralı (`aclDeny`)
    - Kopuk / Uyumsuz Trunk Bağlantısı (`brokenTrunk`)
    - OSPF Alan / Ağ Uyuşmazlığı (`ospfIssue`)
    - NAT Çeviri / Havuz Hatası (`natIssue`)
    - STP Engelleme / Port Uyuşmazlığı (`stpIssue`).

- **🧭 Hop-by-Hop Paket Yolculuğu (Packet Journey) & Standardize Düşen Paket Nedeni Kaydı (`packetPipeline.ts`, `dropReasons.ts`)**:
  - **Adım Adım Paket İzi & Hop Analizi**: Paketlerin kaynak cihazdan hedef cihaza kadar geçtiği tüm sıçramalar (hops) üzerinde ARP önbellek denetimi, VLAN 802.1Q etiketleme/erişim kontrolü, RIB/FIB routing yönlendirmesi, Giriş/Çıkış ACL denetimi, Dinamik/Statik NAT çevirileri, TTL dekrementasyonu ve döngü (loop) algılaması izlenebilir hale getirildi.
  - **Standardize RFC Uyumlu Düşme Nedenleri (Drop Reason Registry)**: Paket düşme durumlarında (`Unreachable`, `ACL Blocked`, `Port Security Violation`, `Interface Down`, `TTL Expired`, `NAT Translation Failed`, `STP Blocking`, `Trunk Mismatch`) açıklayıcı teşhis kodları üretildi.

- **⚙️ Gerçek Zamanlı Ağ Motoru, Durum Makineleri & Yaşlanma Zamanlayıcısı (`protocolStateMachines.ts`, `agingEngine.ts`)**:
  - **Protokol Durum Makineleri (State Machines)**:
    - OSPF Komşuluk Durum Makinesi (`Down`, `Init`, `2-Way`, `ExStart`, `Exchange`, `Loading`, `Full`)
    - BGP Durum Makinesi (`Idle`, `Connect`, `Active`, `OpenSent`, `OpenConfirm`, `Established`)
    - LACP Port Kanalı Durum Makinesi & DHCP Lease Yaşam Döngüsü Yönetimi.
  - **Dinamik Yaşlanma Engine (Aging Engine)**:
    - ARP Önbellek Yaşlanması (Aging) & Dinamik Öğrenme
    - MAC / CAM Tablosu Yaşlanması & Arayüz Kapanma (Interface Down) İmpakt Analizi
    - STP Topology Change Notification (TCN) ve MAC Temizleme Davranışı
    - Dynamic NAT Translation Yaşam Döngüsü & Timeout Zaman aşımı temizliği.

- **🖥️ Çapraz Platform (Windows / macOS / Linux) Özellik Eşitliği & Otomasyonu (`platform.ts`, `platformFeatureParity.test.ts`)**:
  - **Kısayol Standardizasyonu**: macOS işletim sisteminde `Cmd` tuşu, Windows ve Linux üzerinde `Ctrl` tuşu kısayol standardizasyonu sağlandı (`modKey`, `formatShortcut`).
  - **Native Dosya Diyalogları Testleri & Fallback Mekanizmaları**: Dosya kaydetme/açma iletişim kutuları masaüstü ve web ortamında otomatik fallback yetenekleriyle doğrulandı.
  - **Sürükle & Bırak (Drag & Drop) & Masaüstü Çevrimdışı Modu**: Çevrimdışı masaüstü çalışma ve yerel depolama tutarlılığı test matrisine dahil edildi.

- **🔖 Sürüm Güncellemesi**: Tüm proje paketi, bileşenler, test suite'leri ve dokümantasyon v6.6.1 sürümüne yükseltildi.

- **🎵 Dinamik Müzik & Ses Motoru Yenilemesi (`pcAudioTheory.ts`, `pcAudioRender.ts`, `pcAudioPlayer.ts`, `pcPythonAudioModule.ts`, `bindPythonArguments`)**:
  - **Kritik kwargs hatası giderildi**: `play_chord(..., wave="triangle")`, `play_melody(..., bpm=130)` ve `save_wav(..., bpm=120)` çağrılarında anahtar sözcükler sessizce düşüyor, `Number({})` ile `NaN` üretiyor ve kompozisyonun tamamını susturuyordu (`save_wav` 44 baytlık boş dosya yazıyor, `play_melody` notaları aynı anda 1ms'de çalıyordu). Native modül fonksiyonlarına `__pythonParamNames` etiketi eklendi ve `bindPythonArguments` yardımcısı hem fonksiyon çağrısına hem de **metot çağrısına** (`Synth`/`Track`) uygulandı.
  - **Nota teorisi katmanı** (`pcAudioTheory.ts`) eklendi: tam perdeler (`Bb`, `Db`, `C-1`), oktavsız nota (`C` = C4), sent kaydırmalı mikrotonal nota (`A4+50`), 16 farklı gam (majör, minör, harmonik minör, mavi, pentatonik, dorian, lydian...), 30+ akor kalitesi (`Cmaj7`, `F#dim7`, `G7sus4`, `add9`) ve akor aralama çözümleyicisi.
  - **Yeni çalma işlevleri**: `play_scale` (tonlama), `play_progression` (akor ilerlemesi), `play_arpeggio` (`up`/`down`/`updown`), `set_wave`, `mute`/`unmute`, `list_sfx`/`list_scales`/`list_chords`/`list_waves`, `scale_notes`/`chord_notes`/`note_to_freq`.
  - **Tam ADSR zarfı**: `Synth.set_adsr(attack, decay, sustain, release)` ile dört aşamalı zarf ayarlanabilir hale geldi; önceden yalnızca attack/release mevcuttu.
  - **Numune hassasiyetinde sıralama**: Melodi ve akorlar `setTimeout` zinciri yerine `AudioContext` saatine karşı planlanıyor; hızlı tempolarda sapma ve senkron kayması giderildi. `gate` parametresiyle legato/staccato kontrolü eklendi.
  - **WAV dışa aktarımı düzeltildi ve genişletildi**: Boş/sessiz dosya yazma hatası giderildi, akor (`"C4+E4+G4:1"`) ve akor simgesi desteği, `noise` dalga formu, yumuşak sınırlayıcı (soft clip) ve bayt→string dönüşümünde kare parçalı (chunked) yazma ile O(n²) kilitlenme sorunu çözüldü.
  - **WAV okuma/çalma eklendi (`play_wav`, `play_file`)**: Sanal diske yazılan WAV dosyaları artık geri okunup çalınabiliyor. RIFF parça tabanlı bir çözücü (`decodeWav`) eklendi; sabit 44 baytlık başlık varsayımı yerine `LIST`/`fact` gibi ek parçaları atlayarak 8/16/24/32 bit tam sayı PCM ile 32/64 bit kayan nokta, mono'dan 8 kanala kadar destekleniyor. `AudioBufferSourceNode` üzerinden çalındığı için örnekleme hızı farkı otomatik telafi ediliyor. Dosya bulunamaz veya çözümlenemezse sessize düşmek yerine CMD çıktısında açık hata veriliyor.
  - **Dayanıklılık**: Tüm ses argümanları sanitize edilir; geçersiz değerler `NaN` yerine belgelenmiş varsayılana düşer. `set_volume(0)` artık gerçekten sessize alır (eskiden `|| 0.5` ifadesi 0'ı yok sayıyordu). Ünlü olmayan nota/ses efekti hata fırlatmak yerine güvenli karşılığa düşer; yazılamayan yol başarı gibi bildirilmez.
  - **Polifoni koruması**: Sınırlı ses havuzu (en eski ses çalınarak devre dışı bırakılır) ve master zincirinde kompresör (limiter) ile yoğun akorlarda kırpılma engellendi.
  - `winsound` uyumluluk katmanı `MessageBeep`, `PlaySound` ve `SND_*` sabitleriyle genişletildi. `PlaySound` artık gerçek Python davranışına uyuyor: hazır efekt adı çalınır, yol verilirse dosya sanal diskten okunur (eskiden yol verildiğinde sessizce `beep`'e düşüyordu).
  - **Dokümantasyon**: `PYTHON_PROGRAMMING_GUIDE.md` içindeki var olmayan parametreler (`duration`, `speed`, `notes=`) gerçek API ile değiştirildi; `FileEditorModal` müzik şablonu yeni yetenekleri sergileyecek şekilde güncellendi.

## v6.6.0 — 2026-09-24

- **🏆 Bütünsel Başarılarım Sistemi Entegrasyonu (`achievementRecords.ts`, `BasarilarimPanel.tsx`, `TopologyGeneratorDialog.tsx`)**: Yeni topoloji üretimi (`addTopologyRecord`), rehberli dersler, sınavlar, projeler ve etkileşimli senaryolar Başarılarım paneline bağlandı.
- **👥 Canlı Sınıf Öğretmen Takip Paneli İyileştirmeleri (`TeacherRoomPanel.tsx`, `roomTypes.ts`)**: Canlı dersteki öğrencilerin isimlerinin yanına yaptıkları çalışma/topoloji detayları ve başarı durumu rozetleri eklendi.
- **🏷️ Alternatif CLI Komut Uyumluluğu & Temizliği (`CLI_COMMANDS.md`, `testTopologyScenarios.ts`)**: Satır içi dosya isimleri ve test yolları temizlendi; marka/firma bağımsız alternatif CLI komutları rehber ve yardım modallarına işlendi.
- **🔖 Sürüm Güncellemesi**: Tüm proje paketi, bileşenler ve dokümantasyon v6.6.0 sürümüne yükseltildi.

## v6.5.1 — 2026-09-23

- **🧪 Otomatik Topoloji Üretici Test Topolojileri Sekmesi (`TopologyGeneratorDialog.tsx`, `testTopologyScenarios.ts`)**: `src/tests` klasöründeki test senaryoları (STP, MSTP, LACP EtherChannel, OSPF Multi-Area, BGP Advanced, VXLAN EVPN, VRF-Lite, FHRP/HSRP, NAT/PAT, 802.1X RADIUS, Stateful Firewall, IPsec VPN, QoS, IPv6 SLAAC/NDP, WLC CAPWAP, Packet Trace) bağımsız bir sekme olarak otomatik üreticiye eklendi.
- **🎨 3D Görünüm & WebGL Optimizasyonu (`pcPython3DRenderer.ts`)**: Pürüzsüz delta-time rotasyon, DPR sınırlandırma, donanım ivmeli yüksek performans render modu ve düzeltilmiş geometrik yüzey normalleri (Plane, Silindir, Prizma) uygulandı.
- **🖼️ Masaüstü Varlık & Logo Entegrasyonu**: Yükleme ekranı sabit logoya geçirildi, `public/app.png` uygulama simgesi senkronize edildi ve Next.js unoptimized görsel ihracı sağlandı.
- **🔖 Sürüm Güncellemesi**: Tüm proje paketi, bileşenler ve masaüstü derleme konfigürasyonu v6.5.1 sürümüne yükseltildi.

## v6.5.0 — 2026-09-23

- **🖥️ Masaüstü (.exe / Tauri v2) Desteği**: Network Simulator için tam yerel Windows masaüstü uygulama mimarisi (`src-tauri`) kuruldu; statik export pipeline'ı (`scripts/build-desktop.cjs`) ve `npm run build:exe` derleme altyapısı hazırlandı.
- **🎨 Özelleştirilmiş Masaüstü İkon Paketi**: `public/icon192.svg` vektör kaynağından tam çözünürlüklü Windows `.ico`, macOS `.icns`, Android/iOS ve Windows Store logoları üretildi.
- **🌐 Akıllı Hibrit Export Modeli**: Web sürümünde öğrenci-öğretmen canlı sınıf modülü ve sunucu özellikleri korunurken masaüstü export'unda bağımsız yerel çalışma sağlandı.
- **🔖 Sürüm Güncellemesi**: Tüm proje paketi, bileşenler ve dokümantasyon v6.5.0 sürümüne yükseltildi.

## v6.4.0 — 2026-09-21


- **📡 PIM & IGMP Multicast Simülasyon Motoru & RPF Doğrulaması (`multicastEngine.ts`, `packetPipeline.ts`)**: PIM Sparse/Dense-Mode (Hello 224.0.0.13), IGMP General Query (224.0.0.1), dinamik `(*,G)` ve `(S,G)` mroute kayıtları, Reverse Path Forwarding (RPF) doğrulaması, TTL dekrementasyonu ve dense-mode prune mekanizması entegre edildi.
- **🔄 Topoloji Araç Çubuğu Canlı Ağ Yenileme Butonu (`TopologyToolbar.tsx`)**: Araç çubuğuna F5 kısayol rozetiyle doğrudan tetiklenebilen pembe aksanlı "Ağı Yenile (Refresh Network)" butonu eklendi.
- **📟 Gelişmiş CLI Pipe Filtreleme (`| include / exclude / begin / section`)**: Terminal komut çıktılarında standart pipe operatörü ve kısayolları (`| i`, `| ex`, `| b`, `| s`) ile regex/anahtar kelime tabanlı filtreleme desteği eklendi; inline help (`?`) ve tab tamamlama entegre edildi.
- **🔀 Paralel Kablolar İçin Akıllı Kavisli Hatlar (Smart Curved Link Arcs)**: Aynı iki cihaz arasında birden fazla hat (EtherChannel, yedekli trunk) olduğunda kabloların üst üste binmesini önleyen dinamik Bézier kavis/yay geometrisi (`ConnectionLine.tsx`, `ConnectionHandle.tsx`) geliştirildi.
- **📋 Güvenli Toplu Komut Yapıştırma & İlerleme Çubuğu (`Terminal.tsx`, `useTerminalCommandQueue.ts`)**: Çok satırlı metin ve komut blokları yapıştırıldığında komutların sırayla ve güvenle yürütülmesini sağlayan ilerleme göstergesi ve canlı iptal mekanizması entegre edildi.
- **💡 Donanım Port LED Göstergeleri (`DeviceGridPortPin.tsx`)**: Cihaz portlarında Link/Activity ve STP engelleme (amber/yeşil) durumlarını anlık yansıtan donanım tarzı mini LED indikatörleri eklendi.
- **🗂️ Sekmeli Konsol ve Çoklu Cihaz Görünümü (`MultiDeviceWindowManager.tsx`)**: Serbest, yan yana bölmeli ve sekmeli pencere modları ile açık cihaz oturumları arasında hızlı geçiş ve yönetim sağlandı.
- **✨ Canlı Hat & Paket İzi Vurgulama (`ConnectionLine.tsx`)**: Ağ bağlantılarında aktif rota ve paket geçiş yolları için yüksek kontrastlı neon akış animasyonu ve hat parıltısı desteği eklendi.
- **🔍 Topoloji Arama Kutusunda Temizleme Butonu & ESC Kısayolu (`TopologyToolbar.tsx`)**: Cihaz arama kutusuna tek tıkla arama sıfırlama ("X") butonu ve `ESC` tuşuyla arama temizleme desteği eklendi.
- **🔍 PDU / Paket İnceleme Panelinde Tek Tıkla Filtre Sıfırlama (`EmbeddedPduInspector.tsx`)**: Paket yakalama detay arama kutusuna `ESC` kısayolu ve filtre temizleme aksiyonu eklendi.
- **📟 Terminal Temizleme Sonrası Mini İpucu Görselleştirmesi (`useTerminalOutputSync.ts`)**: `Ctrl+L` veya temizleme aksiyonları sonrasında kullanıcılara kılavuzluk eden bilgilendirme satırı entegre edildi.
- **⌨️ Kısayol & Yardım Modalı Genişletmesi (`ShortcutsModal.tsx`)**: Tüm tuval, cihaz, arama ve paket analiz kısayolları rehber modalına dahil edildi.
- **🔖 Sürüm Güncellemesi**: Tüm proje paketi, bileşenler ve dokümantasyon v6.4.0 sürümüne yükseltildi.

## v6.3.0 — 2026-09-20

- **🔌 Cihaz Gövdesine Tıklayarak Otomatik Kablo Bağlama**: Kablo çekme modundayken hedef cihazın gövdesine tıklandığında boşta olan ilk uygun port otomatik seçilerek bağlantı kurulur.
- **📟 Akıllı Console / RS-232 Port Eşleme**: Kaynak bağlantı PC'nin `COM1` / `RS-232` veya `Console` portundan başladığında hedef cihaz gövdesine tıklandığında hedef cihazın boşta olan `Console` portu otomatik tespit edilip bağlanır; normal ethernet kablolarında ise console portu filtrelenir.
- **🌳 Protokol Detay Ağacı & Düşen Paket Uyarısı (`ProtocolTreeDetails.tsx`)**: Canlı paket/PDU yakalama detay ağacı iyileştirildi; ACL, Port Security veya Güvenlik Duvarı tarafından engellenen paketler için kırmızı "ENGELLENDİ / DROPPED" uyarı rozeti eklendi.
- **🎓 19 Rehberli Ders & Ağ Müfredatı Entegrasyonu (`cliGuidedLessons.ts`)**: Başlangıç, Orta ve İleri seviye Switch/Router konfigürasyonu, IP atama, OSPF ve ACL adımlarını kapsayan etkileşimli 19 ders adımı tamamlandı.
- **🔲 Router Seçim Vurgusu (Glow Highlight) İyileştirmesi**: Router cihazı seçildiğinde ortaya çıkan elips/daire highlight efekti, router gövdesini saran estetik yuvarlatılmış dikdörtgen (`rect`) biçimine dönüştürüldü.
- **⚡ Cihaz Güç Kapatıp Açma (Power Toggle) İsim Koruma Düzeltmesi**: Yazıcı (`Printer`), `PC`, `IoT`, `Mobile`, `Hub`, `Cloud` ve `Firewall` gibi cihazların gücü kapatılıp açıldığında adlarının yanlışlıkla `Switch`'e dönüşmesi sorunu giderildi; orijinal hostname ve cihaz kimlikleri korundu.
- **⌨️ `F2` Yeniden Adlandırma & Switch / Router Doğrulama Düzeltmesi**: Switch ve Router cihazlarının isimleri `DeviceConfigModal` (F2) üzerinden IP zorunluluğu olmadan kaydedilecek şekilde güncellendi; topoloji sağ tık menüsüne "Yeniden Adlandır (F2)" seçeneği eklendi.

## v6.2.1 — 2026-09-20

- **⚡ Terminal Sağ Tık Yapıştırma (Right-Click Paste)**: Terminal çıktı alanına sağ tıklandığında panodaki metin doğrudan komut satırına yapıştırılır; çok satırlı metinler otomatik olarak komut kuyruğuna alınır.
- **⌨️ `F2` Cihaz Yeniden Adlandırma & Responsive Modal**: Topolojide seçili cihaz varken `F2` tuşuna basıldığında cihazın yeniden adlandırma penceresi anında açılır; pencere dikey ekran sınırına (`max-h-[90vh]`) ve tam kaydırma (`scroll`) desteğine kavuşturuldu.
- **🔍 Gelişmiş Cihaz Arama & Enter ile Odaklanma**: Dropdown arama kutusu en üste taşındı; isim, MAC, IP, port IP ve VLAN'a göre filtreleme ve `Enter` ile filtrelenen ilk cihaza kamera ortalama ve odaklama özelliği eklendi.
- **🎯 Senaryo Modu Hedef Cihaza Odaklanma (`Crosshair`)**: Senaryo görev kartına eklenen "Cihaza Odaklan" butonu ile hedeflenen cihaza topoloji kamerası anında ortalanır.
- **⏰ Sınav Modu Kalan Süre Uyarıları**: Sınav bitimine son 5 dakika ve son 1 dakika kala kullanıcıya mini toast uyarı bildirimleri gösterilir.
- **🗺️ Kablo Canlı Bilgi Kartı**: Kabloların üzerine gelindiğinde kaynak-hedef portlar (`Fa0/1 ↔ Fa0/24`), kablo tipi ve hat durumu gösterilir.

## v6.2.0 — 2026-09-20

- **🧹 Kod Modülarizasyonu & 1500 Satır Limiti Uyumlaştırması**: `routingPatterns.ts`, `interfacePatterns.ts`, `commandAliases.ts`, `useDeviceManager.ts` ve `usePageController.tsx` modüler bileşenlere bölünerek 1500 satır sınırı korundu ve projedeki tüm dokümantasyon dosyalarının sürüm/güncelleme tarihleri senkronize edildi.
- **🎮 Etkileşimli Düzen:** Test formu yerine çalışma alanı üzerinde oynanabilir görev akışı eklendi. PC, switch ve router ekleme/bağlama, IP inceleme-yapılandırma, cihaz arayüzünü etkinleştirme ve siber güvenlik senaryoları gerçek ağ durumundan doğrulanıyor. Görev türleri ve parametreleri çeşitleniyor; ipucu, sonraki görev ve aşamayı geç seçenekleri, otomatik kayıt, puan/kademe saklama ve yeniden başlatma desteği sunuluyor. Pencere sürükleme, yeniden boyutlandırma, daraltma, ESC/mobil geri ile kapanma ve proje/snapshot işlemlerinden sonra otomatik kapanma davranışları da eklendi.
- **📋 Dokümantasyon Kapsam Düzeltmesi:** NetFlow/sFlow, MQTT, CoAP, NETCONF-YANG ve RESTCONF özelliklerinin CLI/parser, state, paket etkileşimi ve gerçek protokol davranışı bakımından aynı seviyede olmadığı README’de açıkça belirtildi. Bu özellikler tam üretim protokol yığını yerine eğitim amaçlı simülasyon kapsamı olarak tanımlandı.

## v6.1.0 — 2026-09-19

- UI/UX, REST/RESTCONF pencereleri, MQTT paket yakalama ve IoT otomasyon trafiği iyileştirildi; MPLS LDP port doğrulaması güvenli hale getirildi.

## v6.0.0 — 2026-09-19

**Kapsamlı CLI Genişletme, İnteraktif Motorlar, Çoklu Protokol Desteği & Dokümantasyon Optimizasyonu** —
- **⚙️ Çok Modlu CLI Alias & Dinamik Oturum Yönetimi**:
  - `alias exec`, `alias configure`, `alias interface`, `alias line` ile mod bazlı alias tanımlama, silme (`no alias`), CLI parser çözümlemesi ve `show alias [mode]` listelemesi tamamlandı.
  - `setup` komutu ile hostname, enable secret/password, VTY password ve yönetim IP/mask adımlarını içeren etkileşimli kurulum sihirbazı (setup dialog state machine) entegre edildi.
  - `suspend`, `resume [id]`, `disconnect [id]` ve `show sessions` ile arka plan uzak Telnet/SSH oturum yaşam döngüsü yönetimi sağlandı.
  - `test memory`, `test interfaces [intf]`, `test cable-diagnostics tdr interface <name>` ve `test vlan <id>` komutları ile dinamik donanım ve kablo tanılama motoru eklendi.
- **📡 Multicast / PIM & IGMP Desteği (`routingCommands.ts`, `interfaceCommands.ts`, `showMiscDisplay.ts`)**:
  - `ip multicast-routing`, `ip pim sparse-mode`, `ip pim dense-mode`, `ip pim sparse-dense-mode` ve `ip igmp join-group`, `ip igmp version` komutları tam motor ve durum desteğiyle eklendi.
  - `show ip mroute`, `show ip pim interface/neighbor`, `show ip igmp groups` komutları zengin çıktılarla entegre edildi.
- **🛡️ Gelişmiş STP & Güvenli Tünel**:
  - `spanning-tree uplinkfast`, `spanning-tree backbonefast` ve `tunnel protection ipsec profile <name>` komutları arayüz/şasi düzeyinde etkinleştirildi.
- **🔐 SNMPv3 Güvenlik Modeli**:
  - `snmp-server group <name> v3 noauth|auth|priv`, `snmp-server user <user> <group> v3 auth ... priv ...`, `snmp-server host <ip>` yapılandırması ve `show snmp user/group` komutları eklendi.
- **🌐 BGP Gelişmiş Özellikler & IP SLA**:
  - `bgp confederation identifier <asn>`, `bgp confederation peers <asns>`, `bgp always-compare-med`, `bgp bestpath` ve `ip sla responder` komutları tamamlandı.
- **🔥 CBAC Güvenlik Duvarı, EEM & NETCONF**:
  - `ip inspect name <rule> <protocol>`, `ip inspect <rule> in|out`, `event manager applet <name>` (event/action), `netconf-yang` ve `netconf ssh` komutları entegre edildi.
- **📚 Dokümantasyon Konsolidasyonu & Sürüm Senkronizasyonu**:
  - Mükerrer içerik barındıran dokümantasyon dosyaları ana kanonik belgelere birleştirildi. Master indeks ve tüm proje metrikleri güncellendi.

## v5.9.0 — 2026-09-18

**OSPF E2E Network Etkileri & Terminal Otomatik Scroll İyileştirmeleri** —
- **🌐 CLI -> State -> LSDB -> Forwarding Doğrulaması**: `no network` komutunun OSPF LSDB veritabanında LSA linklerini güncelleyerek forwarding engine üzerinde paket iletimini ve uçtan uca (E2E) ping sonuçlarını dinamik olarak etkilemesi sağlandı.
- **🖥️ CLI Terminal Otomatik Scroll**: Terminal paneline yeni komutlar veya sistem çıktıları eklendiğinde pencerenin otomatik olarak en alta kaydırılması sağlandı (`scrollTop = scrollHeight`).

## v5.8.0 — 2026-09-17

**CLI EIGRP, OSPF & Donanım Komutları Tamamlama Paketi** —
- **📡 EIGRP Arayüz Geliştirmeleri (`interfaceCommands.ts`, `interfacePatterns.ts`)**:
  - `ip bandwidth-percent eigrp <as> <percent>` ve `no ip bandwidth-percent eigrp <as>` komutları arayüz düzeyinde eklendi.
  - `ip summary-address eigrp <as> <ip> <maskcaps> [<distance>]` ve `no` varyantı referans syntax'ı ile tam uyumlu hale getirildi.
- **🔄 OSPF Süreç & Kimlik Doğrulama (`privilegedClear.ts`, `ospfRouterCommands.ts`, `systemPatterns.ts`)**:
  - Privileged EXEC modunda `clear ip ospf [<process-id>] process` komutu ile OSPF sürecini, komşuluk veritabanını ve rotaları sıfırlama desteği sağlandı.
  - OSPF router modunda `area <id> authentication` ve `area <id> authentication message-digest` komutları entegre edildi.
  - Arayüz seviyesinde `ip ospf authentication-key <key>` düz metin şifre kontrolü ve doğrulama altyapısı teyit edildi.
- **📊 Gelişmiş Show Komut Gösterimleri (`showOspfDisplay.ts`, `showMiscDisplay.ts`)**:
  - `show ip ospf interface [<interface>]`: Arayüz IP/subnet, Cost, State (DR/BDR), Hello/Dead zamanlayıcıları ve Authentication durumlarının detaylı gösterimi eklendi.
  - `show ip ospf neighbor`: `detail` parametresi, arayüz filtrelemesi ve neighbor router ID filtrelemesi desteklendi.
  - `show environment`: Gerçekçi güç kaynağı, fan modülü, kasa/CPU sıcaklık dereceleri ve voltaj hatları durum tablosu formatlandı.

## v5.7.1 — 2026-09-16

**CodeQL Güvenlik İyileştirmeleri & Multi-Character Sanitization Düzeltmesi** —
- **🛡️ `sanitizeHTTPContent` Güvenlik Sertleştirmesi (`sanitizer.ts`)**:
  - İç içe veya çakışan tehlikeli HTML etiketlerinin (`<script>`, `<style>`, `<iframe>`, `<form>` vb.) atlatılmasını önlemek amacıyla tek geçişli regex değiştirme yerine sabitleşim döngüsü (`do { ... } while (cleaned !== prev)`) uygulandı.
  - HTML nitelikleri (attributes) için tek geçişli metin temizleme yerine key-value ayrıştırma fonksiyonu (`sanitizeAttributes`) geliştirildi; inline olay işleyicileri (`on*`) ve tehlikeli protokol şemaları (`javascript:`, `vbscript:`, `data:`, `file:`) tamamen temizlenerek CodeQL #72, #73, #74 ("Incomplete multi-character sanitization") güvenlik uyarıları çözüldü.
- **🧪 Birim Test Kapsamı (`sanitizer.test.ts`)**: `sanitizeHTTPContent` için izin verilen HTML etiketleri, iç içe etiket temizleme, nitelik ve şema filtreleme test senaryoları eklendi. Tüm 75 test sorunsuz şekilde doğrulandı.

## v5.4.1 — 2026-09-13

**Kod Mimarisi Modüler Ayrıştırma Dalgası (Monolit Dosyaların Tek Sorumluluk Modüllerine Bölünmesi) ve Gereksiz Kod Denetimi** —
- **🌐 Rotalama Motoru Modülarizasyonu (`routing.ts`, `lib/network/routing/`)**: 1377 satırlık devasa monolit dosya 495 satıra indirildi; RIP ve RIPng rotalama mantıkları `ripRouting.ts`, BGP komşu hesaplama ve rota alışverişi `bgpRouting.ts`, döngüsel rota tespiti `routingLoops.ts`, IP/IPv6 prefix/adres çözümleyicileri `routingUtils.ts` ve ortak tipler `routingTypes.ts` dosyalarına ayrıştırıldı.
- **🗺️ NetworkTopology Modülarizasyonu (`NetworkTopology.tsx`, `topology/`, `hooks/`)**: 1728 satırdan 1475'e, oradan **1262 satıra** indirildi; Ping sekans ve animasyon orkestrasyonu `useTopologyPingController.ts` hook'una, tüm tuval ve modal rendering orkestrasyonu `TopologyCanvasArea.tsx` bileşenine devredildi.
- **📄 Ana Sayfa Ayrıştırması (`page.tsx`)**: 1472 satırdan **1212 satıra** indirildi; PC ve Router bilgi popover mantığı `PageDevicePopovers.tsx` bileşenine, diyaloglar `PageDialogs.tsx`, yüzen pencereler `PagePanelWindows.tsx` ve overlay paneller `PageOverlayPanels.tsx` modüllerine taşındı.
- **📶 WifiControlPanel Modülarizasyonu (`WifiControlPanel.tsx`)**: 1404 satırlık monolit dosya 524 satıra indirildi; CSS/Iframe temalama ve stillendirmeleri `wifiAdminStyles.ts` (143 satır), istemci tarafı JS olay ve yönetim script mantığı `wifiAdminScripts.ts` (721 satır) modüllerine ayrıştırıldı.
- **📱 Mobil Görünüm Modülarizasyonu (`MobileDeviceView.tsx`)**: 1418 satırlık monolit dosya 953 satıra indirildi; Wi-Fi yönetim sekmesi `MobileWifiTab.tsx`, IP ayarları sekmesi `MobileIpSettingsTab.tsx`, ICMP Ping sekmesi `MobilePingTab.tsx` ve VoIP telefon arama/rehber sekmesi `MobileVoipTab.tsx` bağımsız bileşenlerine ayrıştırıldı.
- **🐍 Python İfade Değerlendirme & Kavrama Modülarizasyonu (`pcPythonEvaluator.ts`)**: 1410 satırlık AST ve ifade değerlendiricisi 1109 satıra indirildi; List/Dict Comprehension ve Generator Expression mantıkları `pcPythonComprehensions.ts` (172 satır) modülüne taşındı.
- **🖼️ Python Görsel Form & GUI Pencere Desteği (`pcPythonFormModule.ts`, `PythonFormWindow.tsx`)**: PC ortamında çalışan Python betikleri için `tkinter`/`form`/`ttk` modülü ile pencereli form uygulamaları, dinamik bileşenler (`Button`, `Label`, `Entry`, `Text`, `Combobox`, `Checkbutton`, `Radiobutton`) ve layout yöneticileri (`pack`, `grid`, `place`) desteği dokümante edildi.
- **🖥️ Terminal Modülarizasyonu (`Terminal.tsx`, `components/network/terminal/`)**: 1561 satırlık monolit 773 satıra indirildi; konsol çıktısı, autocomplete, kısayollar, komut kuyruğu, geçmiş, geri alma/yineleme, boot ilerleme çubuğu ve başlık eylemleri sırasıyla `TerminalOutputLines.tsx`, `TerminalAutocompleteDropdown.tsx`, `TerminalSettingsBar.tsx`, `QuickCommandsBar.tsx`, `BootProgressBar.tsx`, `TerminalHeaderActions.tsx` bileşenlerine ve `useTerminalCommandQueue.ts`, `useTerminalAutocomplete.ts`, `useTerminalHistory.ts`, `useTerminalKeybindings.ts`, `useTerminalOutputSync.ts`, `useTerminalTabCompletion.ts`, `useTerminalUndoRedo.ts` hook'larına ayrıştırıldı.
- **🧩 Path Resolution Motoru Ayrıştırması (`pathResolution/algorithm.ts` → `connectivity/pathResolution/`)**: 1595 satırlık `algorithm.ts` tek sorumluluk prensibiyle `algorithm.ts` (108 satır), `arpNdpResolution.ts`, `dhcpSnooping.ts`, `forwardingControls.ts`, `l2Checks.ts`, `l3Routing.ts`, `pathFinding.ts`, `pathUtils.ts`, `targetResolution.ts`, `traceRecording.ts`, `types.ts` modüllerine bölündü; paket akışı ve teşhis mantıkları yeni `lib/network/connectivity/` dizininde toplandı.
- **🪟 PCPanel Modülarizasyonu (`PCPanel.tsx`)**: 1592 satırlık PCPanel 915 satıra indirildi; durum, komut, senkronizasyon, oturum ve girdi yönetimi `pc-panel/` dizinindeki `usePCPanel*` hook'larına (`usePCPanelState.ts`, `usePCPanelCommands.ts`, `usePCPanelSync.ts`, `usePCPanelSessionState.ts`, `usePCPanelInput.ts` vb.) taşındı.
- **🧹 Gereksiz Kod Denetimi**: Referans (import) taraması ve lint/typecheck doğrulamasıyla herhangi bir modül tarafından kullanılmayan 9 dosya tespit edildi (`panels/modes.ts`, `panels/windows.ts`, `pc-panel/pcPythonEvaluatorClasses.ts`, `core/routingDisplayHelpers.ts`, `examProjectGeneration.ts`, `iotWebPanel.auth.ts`, `workers/simulationWorker.ts`, `scripts/validate_examples.ts`, `utils/sanitize.ts`).

## v5.4.0 — 2026-09-13

**3D Grafik Sahne Motoru (CSG Operasyonları, Işıklandırma, Materyaller) & Web Audio API Tabanlı Dinamik Müzik ve Ses Sentatörü Entegrasyonu** —
- **🧊 3D Grafik Sahne Motoru (`scene3d` / `vpython` / `three3d`, `Python3DWindow.tsx`, `pcPython3DModule.ts`, `pcPython3DRenderer.ts`)**:
  - Embedded Python terminalinde 3D nesneler (`Plane`, `Cube`/`Box`, `Sphere`, `Cylinder`/`Silindir`, `Prism`/`Prizma`) oluşturma, yönetme ve boyutlandırma desteği eklendi.
  - Nesneler arası yapıcı katı geometri (CSG) mantıksal birleştirme (`union`) ve çıkarma (`subtract`) operasyonları uygulandı.
  - Renk (`color`), pürüzsüzlük (`roughness`), metaliklik (`metalness`), tel kafes (`wireframe`) ve şeffaflık (`opacity`) gibi gelişmiş materyal yönetimi sunuldu.
  - Özelleştirilebilir gökyüzü temaları (`gradient`, `dark`, `sunset`), zemin ızgarası (`grid`), ortam (`ambient`), güneş (`sun`) ve nokta (`lamp`) ışık kaynakları desteklendi.
  - Masaüstünde sürüklenebilir interaktif 3D pencere (`Python3DWindow`) ve web browser içinde 3D görünüm entegrasyonu sağlandı.
- **🎵 Web Audio API Tabanlı Dinamik Müzik & Ses Motoru (`audio` / `music` / `sound` / `synth` / `winsound`, `pcAudioTheory.ts`, `pcAudioRender.ts`, `pcAudioPlayer.ts`, `pcPythonAudioModule.ts`)**:
  - Gömülü Python scriptleri üzerinden canlı ses sentezleme ve müzik besteleme altyapısı kuruldu.
  - Notaları frekansa dönüştüren (C0-B8) monofonik/polifonik sentezleyici, hazır akor dizilimleri (`play_chord`), melodi dizileri (`play_melody`) ve oyun ses efektleri (`coin`, `laser`, `jump`, `explosion`, `powerup`) eklendi.
  - Tam ADSR zarfı (Attack, Decay, Sustain, Release) sentezleyici üzerinde `Synth.set_adsr()` ile ayarlanabilir hale getirildi.
  - Sentezlenen ses ve müzikler ham WAV formatında sanal diske (`C:\*.wav`) aktarılabilmesi sağlandı.
- **🛠️ Hata Düzeltmeleri & Kararlılık İyileştirmeleri**:
  - Kwargs yalnız çağrılan Python metotlarındaki parametre hizalama hatası düzeltildi.
  - Browser audio kanallarında non-finite `linearRampToValueAtTime` hataları için finite kontrolleri ve try-catch koruması eklendi.
  - 3D pencere olay yayınları tüm cihaz `ID` dinleyicilerini kapsayacak şekilde güncellendi.

## v5.3.0 — 2026-09-12

**Görsel PDU İnceleyici Entegrasyonu (OSI Katmanları, Protokol Ağacı, Hex Dump), Gömülü & Modal PDU Sekmesi ve Sürüklenebilir Pencerelerde Scrollbar / Resize Tutamaç İyileştirmesi** —
- **🔍 Görsel PDU & Canlı Paket İnceleyici (`EmbeddedPduInspector.tsx`, `pduDecoder.ts`, `VisualPduInspectorModal.tsx`)**:
  - Paket analiz penceresi içine gömülü (embedded) ve bağımsız modal olarak çalışabilen tam teşekküllü Görsel PDU Denetçisi entegre edildi.
  - **OSI Katman Analizi**: Katman 1 (Fiziksel / Egress Port / Medya Tipi / Frame Boyutu), Katman 2 (Ethernet II / MAC / VLAN / FCS), Katman 3 (IPv4 / IPv6 / ARP / TTL / Header Checksum), Katman 4 (ICMP / TCP / UDP / OSPF) ve Katman 7 (DHCP / DNS / Uygulama Yükü) giriş ve çıkış (`Inbound` / `Outbound`) detayları eklendi.
  - **Cihaz Karar Günlüğü & Protokol Ağacı**: Her atlama noktasında (Hop) cihazın verdiği yönlendirme/filtreleme kararları ve kapsülleme protokol hiyerarşisi (`Ethernet II` → `802.1Q` → `IPv4` → `Protokol`) görselleştirildi.
  - **Hex & ASCII Dökümü**: Çerçeve içeriğinin 16-baytlık ofsetlerle tam hex dump ve ASCII dökümü sağlandı.
  - **Hop İlerleme & Simülasyon Oynatıcısı**: Başa dön, oynat/durdur, sonraki atlama adımı ve hız (`0.5x`, `1x`, `2x`) denetimleri uygulandı.
- **🪟 Sürüklenebilir Pencere Scrollbar & Resize Tutamaç Çakışma Düzeltmesi (`DraggableWindowWrapper.tsx`, `PingPacketInfoPanel.tsx`)**:
  - Pencerelerin sağ (`e-resize`) ve alt (`s-resize`) kenar tutamaçlarının genişlikleri daraltılarak pencere kaydırma çubuklarının (scrollbar) üzerine taşması önlendi.
  - `contentInset` özelliği ile Paket Analizi ve tüm sekmelerindeki (Akış, İzleme, Görsel PDU) kaydırma çubuklarının resize tutamaçlarına takılmadan doğrudan fareyle tıklanıp kaydırılabilmesi sağlandı.
- **🛡️ Katman 2 MAC Erişim Listesi & Port Filtreleme (`mac access-list`, `mac access-group in`, `commonForwardingEngine.ts`)**:
  - `mac access-list extended <name>` tanımları ile tanımlanan kurallar (`permit host ... any`, `deny host ... any`, `permit any any`) arayüz seviyesinde `mac access-group <name> in` komutuyla bağlanabilir hale getirildi.
  - `commonForwardingEngine.ts` ve `checkIngressSanity` motorunda gelen Ethernet çerçeveleri kaynak/hedef MAC kurallarına göre anlık değerlendirilir; eşleşen izin/ret kurallarına ve katı örtük ret (implicit deny) kuralına göre çerçeveler filtrelenir/düşürülür.
  - `show mac access-lists` ve `show running-config` çıktılarına dinamik MAC ACL durumları ve port eşleştirmeleri entegre edildi.
- **⚡ Port Şablonu, CLI Makro Yürütme & Donanım Teşhisi (`source template`, `macro apply`, `show diagnostic`)**:
  - `source template <name>` komutuyla `state.templates` içinde tanımlı port ayarları (access VLAN, portfast, speed, duplex) arayüze otomatik olarak aktarılır.
  - `macro apply <name>` komutuyla tanımlı toplu CLI makrolarının yürütülmesi sağlandı.
  - `show diagnostic` çıktısı cihazdaki tüm portların durum, link ve hata sayaçlarını (CRC/Drop) dinamik raporlayacak şekilde güncellendi.
- **📚 Kapsamlı PDU Kılavuzu**: `doc/network/PDU_INSPECTOR_GUIDE.md` kılavuzu hazırlanıp dokümantasyon indeksine eklendi.

## v5.2.0 — 2026-09-12

**NetDevOps & RESTCONF Otomasyon Motoru, PC REST API Explorer & SDN Intent Controller Tester, Modüler Port İsimlendirme Ayrımı, Router & L3 Switch Çizim Düzeni, CLI Display Modüler Ayrıştırması ve Çevresel Ayarlar Güncellemesi** —
- **🤖 NetDevOps & RESTCONF Otomasyon Motoru (`netdevopsEngine.ts`, `NetworkAutomationPanel.tsx`)**: IETF YANG veri modelleri (`ietf-interfaces`, `ietf-interfaces-state`, `netsim-native`), `GET`/`POST`/`PUT`/`PATCH`/`DELETE` RESTCONF CRUD desteği; Netmiko (`ConnectHandler`, `send_command`, `send_config_set`) ve Python `requests` script yürütme motoru simülatörün çalışan durumuyla (`SwitchState`) tam senkronize çalışır hale getirildi.
- **⚡ PC REST API Explorer & SDN Intent Controller Tester (`RestApiExplorerWindow.tsx`, `restApiMock.ts`)**: Canlı Controller Intent API uç noktaları (`/auth/token`, `/network-device`, `/interface`, `/topology/site-topology`, `/network-health`, `/client-health`) ve doğrudan `/restconf/data/...` köprüsü uygulandı; canlı durum mutasyonları ve `update-device-state` olay yayını sağlandı.
- **🧩 Modüler Port İsimlendirme Standardı (`modularExpansion.ts`, `portUtils.ts`)**: Harici eklenen modül portları dahili sabit portlarla çakışmayacak şekilde slot bazlı (`Serial1/0/0`, `FastEthernet1/0/0`, `GigabitEthernet1/0/0`, `TenGigabitEthernet1/0/0`) dinamik isimlendirildi; `NS-L3-24PS` L3 switch'in 28 dahili portunun modül takıldığında korunması sağlandı.
- **📐 Router & Switch Topoloji Çizim İyileştirmeleri (`DeviceRenderer.tsx`, `networkTopology.helpers.ts`)**: Router topoloji SVG çiziminde dahili Gigabit ve Serial/Console portlarının altına modül portları için 3. satır (Row 2) yerleşimi eklendi.
- **🛠️ `showRoutingDisplay.ts` Modüler Mimarisi**: 1820 satırlık dev dosya tek sorumluluk prensibiyle protokol (`showRoutingProtocols.ts`), yedeklilik (`showRedundancyDisplay.ts`) ve servis (`showServicesDisplay.ts`) modüllerine bölündü.
- **🏷️ Çevresel Ayarlar & UI İyileştirmesi**: Genel "Ayarlar" menü/panel başlığı "Çevresel Ayarlar" olarak güncellendi.

## v5.1.0 — 2026-09-11

**Çoklu Cihaz Dağıtım Araçları, Nokta Izgara & Izgaraya Hizalama (Snap-to-Grid), Canlı Kablo Veri Akış Animasyonları, Kapsamlı Kısayol Modalı, Dokunmatik Pinch-Zoom Hassasiyeti ve Katman/Çakışma İyileştirmeleri** —
- **📐 Çoklu Cihaz Yatay & Dikey Dağıtım Araçları (`TopologySelectionToolbar.tsx`)**: 3 veya daha fazla cihaz seçildiğinde beliren "Yatay Eşit Dağıt" (Distribute Horizontally) ve "Dikey Eşit Dağıt" (Distribute Vertically) butonları ile cihazların tuval üzerinde milimetrik aralıklarla hizalanması sağlandı.
- **🎯 Nokta Izgara & Dinamik Snap-to-Grid**: [`CanvasDefs.tsx`](file:///f:/NetworkSimulator/src/components/network/topology/CanvasDefs.tsx) ve [`CanvasToolbar.tsx`](file:///f:/NetworkSimulator/src/components/network/topology/CanvasToolbar.tsx) üzerinde Snap-to-Grid anahtarı eklendi. Cihaz taşırken `Ctrl` tuşuna basılı tutulduğunda da dinamik hizalama çalışmaktadır.
- **✨ Neon Kablo Akış Animasyonu & İptal Desteği**: Aktif bağlantılara süzülen neon veri akış parçacıkları ve SVG gölgeleri eklendi. Çizim esnasında sağ tıklama veya `Escape` ile kablo bağlama modundan güvenli çıkış sağlandı.
- **⌨️ Kapsamlı Klavye & Tuval Kısayolları Modalı (`ShortcutsModal.tsx`)**: `Shift + ?` ve `Shift + /` veya araç çubuğu tetikleyicisi ile açılan 3 sütunlu genişletilmiş kısayol diyalog ekranı eklendi.
- **📱 Dokunmatik Pinch-to-Zoom Hassasiyet İyileştirmesi (`useTopologyTouch.ts`)**: EMA yumuşatması `0.85` seviyesine yükseltildi, minimum zoom adım eşiği `0.001` değerine çekilerek 2 parmakla akıcı ve anlık ölçekleme sağlandı.
- **🎨 Not Başlık Çubuğu & Z-Index İyileştirmeleri (`NoteNode.tsx`, `ConnectionHandle.tsx`)**: Not başlık çubuğu rengi notun kendi zemin tonuyla uyumlu `rgba(0,0,0,0.15)` koyuluğuna getirildi; kablo silme butonundaki gereksiz yeşil halka efekti temizlendi.

## v5.0.0 — 2026-09-11

**CLI Stub Temizliği, VRF-Lite & RESTCONF Entegrasyonu, Python Sanal Dosya I/O (open/read/write), Topoloji Snapshot/Rollback Türkçe UI Dönüşümü ve Dokümantasyon Güncellemeleri** —
- **🛠️ CLI Stub Temizliği & Durum Değiştirici Komutlar**: `archive`, `macro`, `configure replace`, `mac access-list`, `template`, `transport output`, `transport preferred`, `access-class`, `session-limit`, `lockable` stub komutları kaldırılarak `LineConfig` ve `SwitchState` verilerini doğrudan değiştiren gerçek komut işleyicilerine dönüştürüldü.
- **🌐 VRF-Lite & RESTCONF Desteği**: `ip vrf <name>`, `rd <asn:nn>`, `route-target`, `ip vrf forwarding` ile sanal yönlendirme tablosu izolasyonu; `ip restconf` komutu ile RESTCONF HTTP API servisi sağlandı.
- **🐍 Python Sanal Dosya İşlemleri (`open/read/write`)**: PC Python yorumlayıcısında sanal dosya sisteminde dosya açma (`open`), okuma (`read`), yazma (`write`), ekleme (`a`) ve dosya akış kapatma işlevsel hale getirildi.
- **🇹🇷 Topoloji Anlık Görüntü & Geri Yükleme Türkçe UI & Sıkı JSON Doğrulaması**: Snapshot/Rollback terimleri Türkçe arayüze dönüştürüldü. İçe aktarılan JSON dosyalarında `validateTopologyCheckpoint` fonksiyonu ile şema, zorunlu cihaz (`id`, `name`, `type`) ve bağlantı nesne yapısı sıkı bir şekilde doğrulanır; geçersiz/bozuk veya uyumsuz JSON'larda aktarım engellenip kullanıcıya anlaşılır hata uyarısı verilir.
- **📖 Dokümantasyon & F1 Yardım Paneli Güncellemesi**: Tüm markdown kılavuzları ve F1 Yardım komut penceresi güncel özelliklerle senkronize edildi.

## v4.10.0 — 2026-09-10

**NetSim Donanım Modülasyonu (WIC/HWIC/SFP), Fiziksel Şasi Paneli, İnteraktif Mini-Harita Navigatörü, VLAN/OSPF Alan Renklendirme Overlay'i, Portal Tabanlı Snapshot Rollback ve Render Performans Düzeltmeleri** —
- **🧩 Çoklu Arayüz & Modüler Cihaz Genişletme (`modularExpansion.ts`, `PhysicalDeviceView.tsx`)**:
  - **NetSim WIC-2T**: 2 Portlu Seri WAN modülü (Se0/X/0, Se0/X/1)
  - **NetSim HWIC-4ESW**: 4 Portlu 10/100 Switch modülü (Fa0/X/0 - Fa0/X/3)
  - **NetSim SFP-10G-LR**: 10G Fiber Uplink optik modülü (Te0/X/0)
  - **NetSim NM-1GE**: 1 Portlu Gigabit Ethernet bakır modülü (Gi0/X/0)
  - Router ve Switch cihazlarında yuvalara (Slots) modül takıp çıkarabilme, donanım güç anahtarı (Power Switch) ile sıcak değişim koruması ve dinamik port yaşam döngüsü.
- **🗺️ İnteraktif Mini-Harita & Subnet Navigatörü (`MinimapNavigator.tsx`)**: Sağ alt köşede genişletilebilir ve sürüklenebilir tuval penceresi, "Ekrana Sığdır" (Fit to Screen) ve OSPF/VLAN/Subnet alanlarına anında kamera odaklama (Focus Subnet) açılır menüsü.
- **🎨 VLAN & OSPF/BGP Alan Renklendirme Overlay'i (`areaOverlayEngine.ts`, `TopologyAreaOverlay.tsx`)**: Andrew Monotone Chain 2D konveks zarf algoritması ve SVG yumuşak yumru çizimi ile OSPF Area 0/1, VLAN Bölgeleri, BGP AS ve IP Subnet'lerinin cihazlar arkasında parlayan renkli bulutlarla gösterimi.
- **🖼️ Snapshot & Checkpoint Portal Modalı (`SnapshotManagerModal.tsx`)**: `createPortal(..., document.body)` ile tam ekran bağımsız modal rendering, anlık topoloji durum dondurma, arama, JSON içe/dışa aktarma ve onaylı geri yükleme (Rollback).
- **⚡ Multi-Selection & Asenkron Packet Capture Fix (`useTopologyMouse.ts`, `usePageNetworkLogic.ts`)**:
  - Tuval zemininde mouse-up yapıldığında aktif kutu seçiminin silinmesi engellendi.
  - Global paket capture dinleyicisi `queueMicrotask` ile asenkronlaştırılarak React render sırasında `setState` hatası tamamen çözüldü.

## v4.9.0 — 2026-09-10

**BGP / MP-BGP, MPLS LDP, Görsel DHCP Havuz Yönetimi, Kök Neden Teşhisi, Akıllı CLI İpuçları, Otomatik Topoloji Düzenleme ve Port Etiketleri** —
- **🌐 BGP & MP-BGP Rotalama Motoru (`bgpEngine.ts`)**: Autonomous System (AS) yönlendirmesi, eBGP/iBGP durum makineleri (`Established`), AS-Path döngü koruması, `address-family vpnv4` ile VRF/RD/RT rota değişimi ve `show ip bgp` / `show ip bgp summary` komutları eklendi.
- **⚡ MPLS & LDP Etiket Anahtarlama (`mplsLdpEngine.ts`)**: Çekirdek ISP şebekeleri için LDP oturumları, LFIB (Label Forwarding Information Base) etiket takası (In-Label / Out-Label), Penultimate Hop Popping (PHP - `Implicit-Null`) ve `show mpls forwarding-table` desteği uygulandı.
- **📊 Görsel DHCP Sunucu & Havuz Yönetimi (`DhcpPoolManagerModal.tsx`)**: Router ve Sunucu cihazlarında tanımlı DHCP havuzlarının kapasite/doluluk oranlarını (% bar), kiralanan IP, MAC, Hostname ve sürelerini filtreleyip yöneten interaktif modal ve UnifiedDevicePanel entegrasyonu sağlandı.
- **🩺 "Neden Ping Gitmiyor?" Kök Neden Teşhisi (`networkTroubleshooter.ts`, `NetworkDiagnosticsModal.tsx`)**: L1 fiziksel link/shutdown, L2 VLAN/Trunk/Native VLAN uyumsuzlukları, L3 Subnet & Default Gateway eksikliklerini otomatik tarayıp çözüm önerileri sunan teşhis motoru ve modalı geliştirildi.
- **💡 Akıllı CLI İpucu & Sözdizimi Tamamlama Motoru (`smartCliHints.ts`)**: `ip address`, `ip route`, `switchport mode`, `router ospf` komutlarında eksik parametre girildiğinde doğru formatı ve parametre şablonunu terminalde anında gösteren akıllı yönlendirme uygulandı.
- **📐 Otomatik Topoloji Düzenleme (`autoLayoutEngine.ts`)**: Karışık ağları tek tuşla 3-Tier Hiyerarşik (Core-Distribution-Access), Yıldız (Star), Halka (Ring) veya Matris (Grid) düzenlerine dizen yerleşim algoritması ve Toolbar menüsü eklendi.
- **🏷️ Kablo Etiketleri Aç/Kapa (`ViewVisibilityMenu.tsx`)**: Kablolar üzerindeki arayüz isimlerini (Gi0/0, Fa0/1) tuvalde doğrudan açıp kapatabilme seçeneği ve dinamik SVG etiketleri eklendi.
- **🚀 Canlı Simülasyon Hız Kontrolü (`SimulationSpeedControl.tsx`)**: Topolojide paket simülasyon hızı `0.5x`, `1x`, `2x`, `5x` olarak ayarlanabilmekte, simülasyon duraklatılabilmekte ve adım adım (step-by-step) paket takibi yapılabilmektedir.
- **🛡️ Web Crypto API (AES-GCM) Şifreli Depolama (`secureStorage.ts`)**: 256-bit AES-GCM Web Crypto API standardı kullanılarak cihaz bazlı güvenli veri depolama katmanı ve Vitest birim testleri uygulandı.

## v4.8.0 — 2026-09-08

**CLI İyileştirmeleri, Canlı Arayüz Sayaçları, Ağ Teşhis Detektörleri, STP/OSPF/EIGRP/NAT Motor Güncellemeleri ve Network Health Check** —
- **🎯 CLI Hata Formatlama & İmleç Konumlandırması**: `% Ambiguous command: "<token>"`, `% Incomplete command.` ve `% Invalid input detected at '^' marker.` hassas imleç konum gösterimi uygulandı (`parser.ts`, `iosErrors.ts`).
- **📊 Canlı `show interfaces` Sayaç Eşlemesi**: Arayüz paket/bayt geçişleri (`inputPackets`, `outputPackets`, `inputBytes`, `outputBytes`, `inputErrors`, `drops`) canlı veri yapısına bağlandı (`showInterfaceDisplay.ts`).
- **📍 Tek Satır Drop Nedeni Raporlaması**: Ping ve paket izleme başarısızlıklarında düşme gerekçesi tek satırda (`Drop Reason: Inbound ACL Denied...`) raporlanıyor (`privilegedConnectivity.ts`).
- **🗺️ Detaylı `show ip route` Formatı**: Rotalar Administrative Distance (AD), Metric, Next-Hop IP ve çıkış arayüzü bilgisiyle (`[110/2] via 10.0.0.2, GigabitEthernet0/1`) gösteriliyor (`showRoutingDisplay.ts`).
- **⏳ Otomatik ARP / MAC / NAT Session Aging**: Zaman tabanlı yaşlanma motoru ile pasif ARP, MAC ve dinamik NAT/PAT oturumları otomatik temizleniyor ve syslog olayları üretiliyor (`agingEngine.ts`, `arp.ts`).
- **🔍 Otomatik Ağ Teşhis Detektörleri (`vlanDiagnostics.ts`)**:
  - **Native & Trunk VLAN Mismatch**: Native VLAN uyumsuzluğu (`%CDP-4-NATIVE_VLAN_MISMATCH`), allowed ve access VLAN farkı tespiti.
  - **Duplicate IP & MAC Detektörü**: Çakışan IP (`%IP-4-DUPARP`) ve MAC adreslerinin (`%MAC-4-DUPLICATE`) tespiti.
  - **Orphan Port & Bağlantısız Cihaz Detektörü**: İzole cihazlar ve konfigüre edilip kablo takılmamış boş portların tespiti.
- **🔄 Routing Loop Detektörü & Hop-by-Hop TTL**: Katman-3 yönlendirme döngülerinin tespiti (`%ROUTING-3-LOOP_DETECTED`) ve router geçişlerinde TTL'nin hop hop eksiltilmesi (`packetPipeline.ts`).
- **🛡️ ACL Hit Counters Eşleşmesi**: Paket geçişlerinde ilgili ACL kuralının sayaçları artırılarak `show access-lists` çıktısında `(X matches)` şeklinde gösteriliyor (`acl.ts`, `showCommands.ts`).
- **🌳 STP Topology Change Events**: STP port durum ve köprü değişimlerinde `%STP-6-TOPOTRAP: Topology change detected` olay kaydı üretiliyor (`stp.ts`).
- **⚡ Arayüz Shutdown / No Shutdown Otomatik Recalculation**: Port açılıp kapandığında STP (`getPvstUpdate`) ve yönlendirme durumları anında yeniden hesaplanıyor (`cmd.interface.ts`).
- **🔗 Dinamik EtherChannel Bundle Güncellemesi**: Kapanan üye portlar bundle paketinden düşürülüp `Port-channel` durumu dinamik güncelleniyor (`etherchannel.ts`).
- **📜 OSPF & EIGRP Komşuluk İyileştirmeleri**: OSPF komşuluk durum geçişleri (Down -> Full) `%OSPF-5-ADJCHG` olarak timeline'a ekleniyor; EIGRP hold-time zaman aşımı ve birim testleri tamamlandı (`eventPipeline.ts`, `eigrp-dual.test.ts`).
- **🏥 Tek Komutla Network Health Check (`show network health`)**: Tüm VLAN, IP/MAC, bağlantı ve STP sorunlarını özetleyen `show network health` (ve `show health`) CLI komutu eklendi (`showCommands.ts`, `showPatterns.ts`).
- **🧩 Modüler Kod Ayrıştırma (Satır Sınırı Optimizasyonları)**:
  - `showCommands.ts` içerisindeki sistem/saat/flash komutları [`showSystemDisplay.ts`](file:///f:/NetworkSimulator/src/lib/network/core/showSystemDisplay.ts) dosyasına ayrıştırıldı.
  - `globalConfigCommands.ts` içerisindeki parola, banner ve kullanıcı güvenlik işleyicileri [`globalConfigSecurityCommands.ts`](file:///f:/NetworkSimulator/src/lib/network/core/globalConfigSecurityCommands.ts) dosyasına taşındı.
  - `usePCPanelCommands.ts` içerisindeki FTP oturum yönetimi [`usePCPanelFtpCommands.ts`](file:///f:/NetworkSimulator/src/components/network/pc-panel/usePCPanelFtpCommands.ts) hook'una bölündü.
- **⚡ O(1) Yol Çözümleme İndeksi (`pathResolutionCache.ts`)**: $O(1)$ sürede cihaz komşuluklarını ve port durumlarını veren `buildDeviceAdjacencyMap` komşuluk indeksi eklendi.
- **📱 Mobil Touch UX ve Haptic Feedback**: `triggerHapticFeedback` ile mobil titreşim desteği ve A11y SVG hassasiyeti uygulandı.

## v4.7.0 — 2026-09-07

**WLC Wi-Fi SSID Yansıması & Yönetim IP Düzeltmesi, PC HTTP Servisi Varsayılanları ve Kararlı Toggle, Terminal UX Modülarizasyonu (8 Claude Önerisi), Güvenlik/Determinizm Düzeltmeleri ve Connectivity Ayıklama** —
- **📶 WLC Wi-Fi SSID & Güvenlik Yansıması (`wireless.ts`)**: WLC'de tanımlı ve aktif (`status: enabled`) WLAN'ların SSID, parola ve güvenlik modu bilgisi, `getDeviceWifiConfig` üzerinden kablosuz ağ yapılandırmasına (AP modu) otomatik yansıtılıyor; WLC üzerinde WLAN tanımlandığında istemci cihazları SSID sinyal düzeni üzerinden WLC'ye bağlanabilecek duruma geliyor.
- **🌐 WLC Varsayılan Yönetim IP Düzeltmesi (`initialState.ts`)**: WLC GigabitEthernet0/1 varsayılan IP adresi ağ geçidiyle uyumlu olması için `192.168.1.254` yerine `192.168.1.1` yapıldı.
- **🖥️ PC/IoT/Yazıcı/WLC Cihazlarında HTTP Varsayılan Açık (`useCanvasActions.ts`)**: Araç çubuğundan eklenen PC, IoT, Yazıcı ve WLC cihazlarında HTTP servisi varsayılan `enabled: true` ile oluşturuluyor; PC'ler için `Welcome to <cihaz adı> Web Server` içerik şablonu, WLC'ler için `WLC-DHCP-POOL` (başlangıç `192.168.1.100`, ağ geçidi `192.168.1.1`, DNS `8.8.8.8`) DHCP havuzu otomatik tanımlanıyor.
- **🖧 İlk PC'de HTTP Varsayılan Açık**: Boş proje (`useProjectReset.ts` resetHistory/setTopologyDevices), senaryo üretici (`scenarioGenerators.ts`) ve örnek projelerdeki (`exampleProjects/helpers.ts`) tüm PC'lere `services.http.enabled: true` varsayılanı uygulanıyor; PC'ler ilk eklendiğinde HTTP servisi "açık" olarak başlıyor.
- **🔁 PC HTTP Aç/Kapa Toggle Stabilizasyonu (`usePageNetworkLogic.ts`, `useDeviceManager.ts`, `useAppNavigation.ts`, `page.tsx`)**: PC panelindeki HTTP servis düğmesine basıldığında durumun anında eski haline dönmesi giderildi. `update-topology-device-config` olayı `services.http` bilgisini artık runtime cihaz durumuna (`SwitchState`) da yansıtıyor ve `running-config`'teki `ip http server` satırı yeniden oluşturularak senkron tutuluyor; `getOrCreateDeviceState` canvas cihazının `services` bilgisini alarak PC runtime'ını HTTP servis durumuyla başlatıyor. HTTP içerik, kullanıcı adı/parola ve yazı tipi boyutu ayarları config iletiminde korunuyor (`usePCPanelSync.ts`, `HttpServiceConfig.tsx`).
- **🖧 Cihaz Bilgi Popover Servis Rozetleri (`DeviceInfoPopovers.tsx`)**: PC bilgi popover'larındaki HTTP/DNS/DHCP/FTP/MAIL/NTP/SYSLOG rozetleri artık hem canvas `services` hem de runtime cihaz durumunu birlikte değerlendiriyor; HTTP rozeti PC'lerde varsayılan etkin gösteriliyor.
- **⌨️ Terminal UX Modülarizasyonu & 8 Claude Önerisi**: `Terminal.tsx` monoliti yeniden yapılandırıldı; `BootProgressBar.tsx` (cihaz önyükleme ilerleme çubuğu animasyonu, tamamlanan boot ID'leri arasında sekmeler arası tekrarsız geçiş), `TerminalHeaderActions.tsx` (kopyala, temizle, dışa aktar/indir, ayarlar, Wi-Fi ve yazı boyutu hızlı eylemleri), `useTerminalTabCompletion.ts` (Tab tuşu ile bağlama duyarlı komut tamamlama altyapısı), `PythonInputModal.tsx` (Python kod satırı giriş modalı), `PCPanelDialogs.tsx` + `PCPanelContext.tsx` (PC paneli diyalog ve bağlam modülerliği) bileşenleri eklendi.
- **🛡️ Firewall Tip Güvenliği & `same-security-traffic` (`firewallCommands.ts`, `types.ts`)**: ASA firewall'da aynı güvenlik seviyesi içi trafiğe izin/red emri (`same-security-traffic permit intra-interface`) artık `SwitchState.sameSecurityTraffic` alanını tip güvenli şekilde kullanıyor; firewall komut işleyicilerindeki `as unknown as Partial<SwitchState>` cast'leri kaldırıldı.
- **🪄 Deterministik Ping Gecikmesi (PRNG) (`privilegedConnectivity.ts`)**: Kablosuz uzaklığa göre ping gecikmesi ve hop sürelerinde `Math.random` yerine tohumlanabilir deterministik PRNG kullanıldı; simülasyon çıktıları tekrarlanabilir ve test kararlılığı artırıldı.
- **🌩️ Bulut Bağlantısız Durum Denetimi (`usePCPanelBrowser.ts`, `pathResolution.ts`)**: Web tarayıcısından kamu DNS/WAN adreslerine (`1.1.1.1`, `8.8.8.8`) gidilirken Cloud (WAN) cihazının topolojide bulunmaması veya hiçbir kabloyla ağa bağlı olmaması durumları tespit edilip *"Bulut (Cloud) cihazı ağa bağlı değil."* hatası, simülasyon tarafında `success: false` dönüşü ve tarayıcıda özel **"Bulut Bağlantısız"** (bağlantısız cihaz ekranı) gösteriliyor.
- **🧹 Silinen Cihaz Geçmişi Temizleme (`historySerialization.ts`)**: Proje geçmişine (history) kopyalama sırasında topolojide artık bulunmayan cihazların `deviceOutputs` (konsol çıktıları), `pcOutputs` (PC çıktıları) ve `pcHistories` (komut geçmişleri) verileri temizleniyor; geçmiş kayıtlarında kalıntı terminal verisi tutulmuyor.
- **🧵 HTML Entity Çözme — `decodeHTMLEntities` (`sanitizer.ts`)**: HTTP servis içeriği gibi sanitize edilmiş metinlerdeki HTML entity'lerin (`&lt;`, `&gt;`, `&quot;`, `&#039;`, `&amp;` vb.) orijinal karakterlere dönüştürülmesi için güvenli çözücü eklendi.
- **🔀 Connectivity Ayıklaması (`connectivity/resolvePathTraffic.ts`)**: QoS/IPsec ile patik çözümleme yardımcı fonksiyonu `pathResolution.ts` içinden ayrılıp bağımsız `resolvePathTraffic.ts` modülüne taşındı; döngüsel bağımlılık riski azaltıldı.

## v4.6.0 — 2026-09-06

**Canlı Paket İzleme UI, RFC ICMP Hata Kodları, L3 TTL Decrementing, Gerçek Zamanlı Aging, ACL Sayaçları, VLAN Teşhisleri, LPM Routing Rasyoneli, MAC Yaşam Döngüsü ve Canlı Port İstatistikleri** —
- **🔍 Canlı Paket İzleme UI Inspector (`PacketTraceInspector.tsx`)**: Paketin tuval ve düğümler üzerindeki hop, aşama (`L1`, `Port Security`, `STP`, `VLAN`, `ACL`, `Routing/MAC Lookup`, `QoS`, `Capture`), eylem (`pass`, `drop`, `forward`, `flood`, `trap`) kararlarını, gerekçe açıklamalarını ve frame snapshot'larını canlı gösteren interaktif paket analiz paneli.
- **✉️ RFC Standartlarında ICMP Hata Kodları & Paket Üretimi (`icmpUtils.ts`)**: RFC 792 ve RFC 4443 standartlarına uygun ICMP Type 3 (Destination Unreachable: Code 0 Net Unreachable, Code 1 Host Unreachable, Code 3 Port Unreachable, Code 13 Admin Prohibited) ve Type 11 (Time Exceeded: Code 0 TTL Exceeded) hata paket üretimi.
- **⏳ Standartlaştırılmış Katman-3 TTL Decrementing (`packetPipeline.ts`)**: Tüm Router, L3 Switch ve Firewall yönlendirme yollarında TTL'nin 1 eksiltilmesi ve TTL 0'a ulaştığında paketin düşürülüp göndericiye ICMP Time Exceeded yanıtı dönülmesi.
- **⏱️ Gerçek Zamanlı ARP ve MAC Aging Motoru (`agingEngine.ts`)**: MAC adresi dinamik kayıtları (300sn) ve ARP önbelleği (120sn) için canlı arka plan yaşlanma ve temizleme mekanizması.
- **📊 ACL Paket Sayacı & İzleme Yöntemi (`acl.ts`)**: Erişim kontrol listelerindeki (ACL) her kural için canlı paket ve bayt eşleşme sayaçlarının tutulması, `show access-lists` çıktısına yansıtılması ve ACL engelinde ICMP Code 13 üretimi.
- **🔌 VLAN & Trunk Uyumsuzluk Teşhisleri (`vlanDiagnostics.ts`)**: Bağlı trunk ve access switch portlarındaki Native VLAN uyuşmazlığı, Allowed VLAN farkları ve Access VLAN uyumsuzluklarını otomatik tespit eden teşhis tarayıcısı.
- **🎯 Detaylı Routing Karar Açıklamaları (`routing.ts`)**: Rota seçiminde Longest-Prefix Match (LPM) (örn. `10.0.0.0/24`), Administrative Distance (AD) (Connected: 0, Static: 1, EIGRP: 90, OSPF: 110, RIP: 120) ve Metric değerlerini analiz edip gerekçelendiren `findRouteDetailed` motoru.
- **🪵 MAC Yaşam Döngüsü Olay Günlüğü (`macLearning.ts`)**: MAC adresi öğrenme (`LEARN`), portlar arası geçiş/flapping (`MOVE`), zaman aşımıyla silinme (`AGE`) ve unicast miss durumunda taşma (`FLOOD`) olaylarını yayınlayan log altyapısı.
- **📈 Canlı Arayüz Trafik İstatistikleri (`packetPipeline.ts`)**: Arayüzlerden paket geçtikçe ve düştükçe `rxPackets`, `rxBytes`, `txPackets`, `txBytes`, `rxDrops`, `txDrops` istatistiklerinin gerçek zamanlı hesaplanması ve `show interfaces` komutuna yansıtılması.
- **🛑 Paket Düşürme Nedeni Standartlaştırması (`dropReasons.ts`)**: Tüm Katman-1, Katman-2, Katman-3, ACL, STP ve Güvenlik paket düşürme gerekçelerinin standart `DropReasonCode` enum'ları ve düzeltme önerileri ile sınıflandırılması.

## v4.5.0 — 2026-09-06

**Çift Yönlü Otomatik VoIP Arama Kapanma Guard, Bulut Cihazı SVG Port Numaralandırması (1-4) ve Birleştirilmiş Fare/Klavye Kısayolları** —
- **📞 Çift Yönlü Otomatik VoIP Arama Kapanma Guard**: Telefon araması esnasında kablo sökülmesi, kablosuz bağlantı kopması, IP değişikliği veya karşı cihazın kapanması durumunda her iki tarafın aktif aramasını eş zamanlı sonlandıran ve ekran pencerelerine *"Arama Sonlandırıldı: Bağlantı koptu!"* bildirimi yansıtan otomatik ağ denetim mekanizması uygulandı (`usePeriodicNetworkPackets.ts`, `MobileDeviceView.tsx`).
- **☁️ Bulut Cihazı SVG Port Düzeni ve Numaralandırması**: Bulut (`cloud`) cihazının altındaki portların konumlandırması sağa hizalandı ve port isimleri (`W`, `L`) standartlaşarak `1`, `2`, `3`, `4` rakamlarına çevrildi (`DeviceRenderer.tsx`).
- **⌨️ Birleştirilmiş Fare & Klavye Kısayolları Paneli**: F1 Yardım ve Komut Referansı modalında Klavye Kısayolları kategorisi, tüm klavye tuş kombinasyonları ve fare etkileşimlerini (Sol Tık, Çift Tık, Sağ Tık, Scroll Zoom, Pan, Otomatik Kopyalama) kapsayacak şekilde **"Fare & Klavye Kısayolları"** tek birleştirilmiş başlık altında yeniden düzenlendi (`networkTopology.commands.ts`).

## v4.4.0 — 2026-09-05

**WAN Bulut ICMP/Ping Desteği, IP Doğrulama Düzeltmeleri, Otomatik Fare Seçim Kopyalama ve UI Düzeltmeleri** —
- **☁️ WAN Bulut / Public DNS ICMP Ping Desteği**: `1.1.1.1` ve `8.8.8.8` genel kamu DNS/WAN IP adreslerine web tarayıcısının yanında PC komut satırı ve cihaz pencerelerinden `ping` atılabilmesi için Katman-3 Varsayılan Ağ Geçidi (Default Gateway) ve ICMP paket iletim rotaları bağlandı (`pathResolution.ts`, `pingDiagnostics.ts`).
- **🛡️ Sadece Geçerli WAN/Kamu IP Doğrulaması**: Topolojide olmayan yerel/geçersiz IP adreslerine (`192.168.1.1111` vb.) ping atıldığında yanlışlıkla Bulut cihazına düşüp "ping başarılı" denmesi engellendi; sadece doğrulanan kamu DNS IP'leri (`1.1.1.1`, `8.8.8.8`, vb.) ve açıkça tanımlı Cloud IP'leri için bulut yönlendirmesi kısıtlanarak hatalı IP'lerde "Request timed out" üretilmesi sağlandı (`pathResolution.ts`).
- **📋 Fare İle Metin Seçince Otomatik Panoya Kopyalama (Auto-Copy)**: PC Komut İstemi (CMD), Linux Terminali, Cihaz Konsol Sekmesi (`CommandLineTab.tsx`, `ConsoleTerminalTab.tsx`) ve Ana CLI Terminal penceresinde (`Terminal.tsx`) komut/çıktı geçmişi alanlarında fare ile sürükleyip metin seçimi tamamlandığında (`onMouseUp`), seçilen metnin otomatik olarak panoya (clipboard) kopyalanması sağlandı.
- **🎨 CMD & CLI Komut Önerileri (Autocomplete) Düzenleme**: Komut tamamlama açılır penceresinde IP önerileri ile komut önerilerinin yan yana bitişik Türkçe/İngilizce kelimeler halinde kayması engellendi. Öneri listesi `flex flex-col` yapısında dikey butonlar halinde hizalandı.

## v4.3.0 — 2026-09-04

**Akıllı Cihaz Hizalama Araç Çubuğu, Hizalamada Undo/Redo (Ctrl+Z/Ctrl+Y) Desteği, Cloud/WAN Arayüz & Port Monitörü, Ağ Yazıcısı & Print Server Yönetimi** —
- **📐 Akıllı Hizalama Araç Çubuğu & Undo/Redo**: Topolojide çoklu cihaz seçildiğinde beliren araç çubuğu için Sola, Sağa, Üste, Yatayda Ortala ve Dikeyde Ortala eylemlerine grafik SVG ikonları entegre edildi. Her hizalama eyleminde `saveToHistory()` çağrılarak `Ctrl+Z` ve `Ctrl+Y` ile hizalama hareketlerinin geri alınması ve yenilenmesi sağlandı.
- **🌐 Cloud / WAN Arayüz & Port Monitörü**: Bulut (`cloud`) cihazının detay görünümüne (`CloudDeviceView.tsx`) ISP Arayüz & Port Listesi eklendi. `Eth0..Eth3` portlarının canlı bağlantı durumu (UP/DOWN), kiraladığı/atadığı IP adresleri ve bağlı olduğu komşu ağ cihazının adı/IP çözümlenmesi sağlandı.
- **🖨️ Ağ Yazıcısı & Web Yönetim / Wi-Fi Entegrasyonu**: Dual-interface Ethernet/Wi-Fi destekli Ağ Yazıcısı (`printer`) için dinamik DHCP IP edinimi (`obtainDhcpLeaseForPrinter`), Wi-Fi SSID seçim paneli ve tuval üzerinde Wi-Fi sinyal çubukları (`wifiBarRects`) eklendi (`PrinterDeviceView.tsx`, `DeviceRenderer.tsx`).
- **🌐 Print Server Web Yönetimi & LPD/IPP Paket Yakalama**: Yazıcı cihazlarının dahili web sunucusuna (`printerWebPanel.ts`) Servis & Protokol Yönetimi (LPD/515, IPP/631, JetDirect/9100, AirPrint/IPP-S, SNMP, TLS 1.3), Güvenlik & Yetkilendirme ayarları ve Canlı Yazdırma Kuyruğu (`printJobs`) yönetimi eklendi. PC ve Mobil Web Tarayıcılarından (`HttpBrowserWindow.tsx`) "Belgeyi Yazdır" butonu ile ağdaki aktif yazıcılara belge kuyruklama ve Paket Yakalama Paneline (`dispatchCapturedPackets`) LPD/IPP paket akışı iletimi sağlandı.
- **📱 Akıllı Telefon (Mobile) Web Tarayıcısı & VoIP Sesli Arama**: Mobil cihaz arayüzüne Adres Çubuğu, Git butonu, Hazır Yer İmleri (`Gateway`, `DNS 8.8.8.8`, `IoT Panel`) ve TCP port 80 ağ yolu denetimi ile canlı HTML web sayfalarını (Router/WLC Yönetim, Yazıcı Paneli, IoT Kontrol Paneli, Genel WAN Arama ve PC HTTP Sunucusu) render eden mobil web tarayıcısı uygulandı (`MobileDeviceView.tsx`). Dahili **IP Voice / VoIP Numaratörü (Dial Pad)**, Numaratör (`0-9`, `*`, `#`), **Ağ Rehberi (Network Directory)** üzerinden aynı alt ağdaki/rotalı diğer telefonları arayabilme, canlı SIP/UDP 5060 sinyalleşmesi ve paket yakalama entegrasyonu, aranan tarafta **Gelen Çağrı (Incoming Call - Cevapla / Reddet)** bildirimi, çift taraflı eşzamanlı konuşma sonlandırma ve konuşma süreli **Arama Geçmişi (Call History)** yönetimi sağlandı.
- **☁️ Fonksiyonel Bulut WAN Geçit Cihazı (`cloud`)**: Topolojideki Bulut cihazı `203.0.113.1` varsayılan IP adresi, `eth0..eth3` portları ve transit köprü ile paket iletimi yapacak şekilde aktifleştirildi (`commonForwardingEngine.ts`, `pathResolution.ts`). Genel DNS (`8.8.8.8`, `1.1.1.1`), NTP (`pool.ntp.org`) ve dış alan adlarına yapılan ping/web istekleri canvas üzerindeki Bulut cihazı üzerinden gerçek zamanlı çözümlenecek şekilde bağlandı.
- **📊 Ağ Özeti & Syslog Sunucusu Gösterimi**: Cihaz Listesi / Ağ Özeti panelinde PC ve uç cihazlar için Syslog Sunucusu aktiflik durumu ve kayıt sayıları gösterildi; Hub cihazı Katman-1 tekrarlayıcı niteliğinde olduğundan CLI ve durum özeti kartlarından muaf tutuldu (`LiveDeviceList.tsx`).
- **💾 Depolama Kotası & Kota Aşımı Optimizasyonu**: `localStorage` 5 MB kotasını korumak amacıyla geçmiş kaydı 15 işlem ile sınırlandırıldı, acil durum depolama temizleme mantığı entegre edildi ve `QuotaExceededError` uyarısı giderildi (`secureStorage.ts`, `useHistory.ts`).

## v4.1.0 — 2026-09-03

**MSTP Entegrasyonu, IPsec GRE, BGP Politikaları, 802.1X EAPOL & 4 Yeni Cihaz Tipi (`Hub`, `Cloud/WAN`, `Smartphone`, `Printer`)** —
- **🚀 4 Yeni Cihaz Tipi & Kompakt Toolbar Mimarisi**: Topolojiye Layer-1 Multiport **Hub** (`hub`), Dış İnternet **Cloud/WAN** (`cloud`), Kablosuz **Akıllı Telefon/Tablet** (`mobile`) ve Ağ **Yazıcısı** (`printer`) cihaz tipleri eklendi. Tuval (canvas) üzerinde her cihaz tipi için özel gerçekçi SVG gövde ve ikon çizimleri (`DeviceRenderer.tsx`, `DeviceIcon.tsx`) geliştirildi. Cihaz ekleme araç çubuğu (toolbar) 2 satırlı ultra-kompakt (`h-7 w-7` butonlar, `15px` ikonlar) grid yapısına getirildi.
- **🌲 MSTP (IEEE 802.1s) Bölge Sınırı İzolasyonu**: `mstp.ts` ve `stp.ts` üzerinde MST bölge adı, revizyon numarası ve VLAN-to-Instance digest denetimi yapan `areSameMstRegion()` sınır izolasyonu entegre edildi. CIST (Instance 0) tekil-ağaç BPDU'ları bölge dışına iletilirken, MSTI (Instance 1..N) BPDU'larının farklı bölgedeki switch'lere taşması engellendi.
- **🛡️ 802.1X EAPOL & Port Güvenlik Akışı**: EAPOL-Start, EAPOL-Request/Response Identity, EAPOL-Success/Failure paket seviyesinde port erişim kontrolü ve RADIUS kimlik doğrulama simülasyonu sağlandı.
- **⚡ QoS Token Bucket Police & Shape Engine**: Traffic Policing (`police <rate>`) ve Traffic Shaping (`shape average <rate>`) jeton kovası (Token Bucket) algoritması ile bandwidth limitleme ve paket paket kalıplama simülasyonu eklendi.
- **🔒 IPsec Site-to-Site GRE over IPsec**: `crypto isakmp policy`, `crypto isakmp key`, `crypto ipsec transform-set`, `crypto map` komutları, ESP tünel şifreleme simülasyonu ve `show crypto isakmp/ipsec sa` komutları tamamlandı.
- **🌐 BGP Policy & Attributes Deepening**: `neighbor route-map` ve `neighbor weight` komutları ile BGP en iyi yol (best-path) seçim algoritması derinleştirildi.
- **🧹 DHCP Snooping Rate-Limit & Option 82**: `ip dhcp snooping information option` ve arayüz bazlı `ip dhcp snooping limit rate` CLI komut desteği entegre edildi.
- **📶 Wireless Client Roaming & RF Parametreleri**: AP kapsama alanı, sinyal seviyesi (RSSI), kanal çakışması denetimi ve AP'ler arası kesintisiz müşteri roaming geçişi desteklendi.
- **📚 F1 Yardım & Dokümantasyon Entegrasyonu**: Tüm v4.1.0 komutları F1 CLI komut referansı pencerelerine ve dokümantasyon dizinlerine entegre edildi.


## v4.0.0 — 2026-09-02

**Kurumsal Ağ & Gelişmiş Protokol Mimarisi** — EIGRP for IPv6, IP/IPv6 Prefix-List, Route-Map politika motoru (`match` & `set`), GLBP (Gateway Load Balancing Protocol sanal router grubu, AVG seçimi), STP Loop Guard ve NetFlow trafik izleme motoru ile tam dokümantasyon ve yardım entegrasyonu tamamlanarak Sürüm 4.0.0 ana yayın seviyesine geçildi.

## v3.9.0 — 2026-09-02

**Gelişmiş Ağ Protokolleri & CLI Dokümantasyon/Yardım Entegrasyonu** — EIGRP for IPv6 (`ipv6 router eigrp`, `ipv6 eigrp <as>`, DUAL IPv6 metric hesabı), IP/IPv6 Prefix-List (`ip/ipv6 prefix-list`), Route-Map politika motoru (`route-map`, `match ip/ipv6 address prefix-list`, `match interface`, `set metric`, `set ip/ipv6 next-hop`, `set local-preference`), GLBP (Gateway Load Balancing Protocol sanal router grubu, AVG seçimi ve `0007.b400.XXXX` sanal MAC üretimi), STP Loop Guard (`spanning-tree loopguard default`, `spanning-tree guard loop`) ve NetFlow (`ip flow-export`, `ip flow ingress/egress`, `show ip cache flow`) protokol simülasyonları eklendi. Tüm yeni komutlar CLI yardım penceresine, inline tab-completion mimarisine ve `CLI_COMMANDS.md` dokümantasyonuna entegre edildi.

## v3.8.0 — 2026-09-01

**Topoloji Not İçi Klavye & Giriş Güvenliği ve Sekme Odak Yönetimi** — Not (`NoteNode`) ve metin düzenleme alanlarında yazı yazılırken global topoloji klavye kısayollarının (`TAB`, nümerik `0`, `+`, `-`, `Home`) devre dışı kalması sağlandı. `TAB` tuşunun not metni içerisinde 4 boşlukluk girinti (`indentation` / `outdentation`) olarak çalışması ve odağın not alanında kalması sağlandı. `0`, `+`, `-`, `Home` tuşlarının topoloji nesnesi seçmeden veya görünümü sıfırlamadan doğrudan not metnine karakter ve imleç hareketi olarak yansıması sağlandı. `useKeyboardShortcuts` capture dinleyicisinde `isEditable` alanı genişletilerek `data-note-id`, `input`, `textarea` odaklanmaları tam koruma altına alındı.

## v3.7.0 — 2026-08-31

**Rehberli Ders & Sınav Modu Quiz ve PDF Sertifika Güncellemesi** — 19 rehberli ders konusuna özel 2-3 soruluk bilgi quiz'leri entegre edildi ve canlı puan sistemine bağlandı. PDF sertifika oluşturucu Canvas High-DPI Türkçe karakter (Ş, İ, Ğ, Ç, Ö, Ü) motoru ile yenilendi ve PDF dosya boyutu ~150KB seviyesine düşürüldü. Rehberli Dersler ana sekme yapıldı. CLI komut ayrıştırıcı (parser) mod eşleşme döngüsü güncellenerek extended/standard ACL ve `mls qos` mod çakışmaları çözüldü.

## v3.5.0 — 2026-08-29

Görev yöneticisi pencere listesi modernleştirildi; eksik örnek açıklamalarına not ve detaylar eklendi. OSPF, RIP ve ACL arıza örneklerine komut ipuçları eklendi. ROAS alt arayüzleri ve örnek topoloji kablo durumları düzeltildi. NTP istemci zamanı ile Linux terminal `date` komutu ve canvas not sürükleme davranışı iyileştirildi.

**IP SLA Active Probes & QoS Queue Scheduling** — Sentetik IP SLA `icmp-echo`/`jitter` prob motoru, RTT min/avg/max, jitter ve timeout istatistikleri ile `show ip sla statistics` desteği eklendi. QoS için deterministik WFQ, LLQ ve CBWFQ kuyruk simülasyonu, doygunlukta paket düşürme ve sınıf bazlı sayaçlar uygulandı. IP SLA ve QoS davranışları için otomatik testler eklendi.

**MSTP BPDU Engine başlangıcı** — CIST root seçimi, MSTI M-record üretimi, bölge adı/revizyon/digest karşılaştırması ve bölge sınırı algılama eklendi; testleri oluşturuldu.

**802.1X, IPsec ve SDN/YANG altyapısı** — `dot1x system-auth-control`, interface port-control, EAPOL state machine ve RADIUS sonucu simülasyonu; IKE Phase 1/2 SA ile ESP protocol 50 kapsülleme; YANG parser ve NETCONF/RESTCONF tarzı SDN controller datastore eklendi. MQC `class-map`, `policy-map` ve `service-policy` komutları stub durumundan çıkarıldı.

**Ağ Entegrasyon Düzeltmeleri** — LLDP neighbor detail çıktısı artık bağlı cihazın gerçek chassis ID ve management IP değerlerini kullanıyor. HSRP/VRRP sanal IP’leri aktif/master cihaza çözümleniyor. DHCP broadcast’leri helper adresine yönlendiriliyor ve DHCP snooping yalnızca UDP 67/68 veya açık DHCP mesajlarında untrusted portları engelliyor.

## v3.4.0 — 2026-08-28

| Tarih | Değişiklik |
|---|---|
| 2026-08-28 | **Sürüm 3.4.0 Yayınlandı: SSH Tam Akışı, Subnetting Yardımcısı & Cihaz Penceresi UI Düzeltmeleri** — SSH uçtan uca yapılandırma zinciri (`crypto key generate rsa modulus 2048` → `ip ssh version 2` → `username ... privilege 15 secret ...` → `line vty 0 4` → `login local` → `transport input ssh`) doğrulandı ve `username` komutundaki parola ayrıştırma hatası giderildi; PC terminalinden `ssh <kullanıcı>@<ip>` ile başarılı oturum simülasyonu sağlandı. IP adresi girişinde network/broadcast/kullanılabilir host aralığını gösteren etkileşimli **Subnetting Yardımcısı** paneli eklendi ve `show ip interface brief` çıktısı subnet bilgisiyle zenginleştirildi. Switch/Router/WLC cihaz pencerelerinde CLI geçmiş kaydırma çubuğunun yeniden boyutlandırma tutamaçlarının altında kalması sorunu giderildi (içerik alanına alt/sağ iç boşluk eklendi). |

## v3.3.0 — 2026-08-27

| Tarih | Değişiklik |
|---|---|
| 2026-08-27 | **Sürüm 3.3.0 Yayınlandı: Gelişmiş Linux Bash Shell & Standart Modüler Pencere UI/UX** — Linux Terminaline `for` döngüleri, `if/else` koşul blokları, Pipe (`|`) boru hattı, Çıktı yönlendirmeleri (`>` ve `>>`), `grep` ve `wc` filtreleme komutları entegre edildi. `ping 127.0.0.1` döngü adresi denetimi ve `chmod -x` izin kaldırma mantığı giderildi. CMD `Ctrl+L` ekran temizleme düzeltildi. Tüm uygulama pencerelerine (`ModernPanel`, `TeacherRoomPanel`, `RoomJoinDialog`, `BasarilarimPanel`, `DialogContent`) kırmızı daire içinde beyaz `X` simgeli standart modüler kapatma butonları uygulandı. |

## v3.2.0 — 2026-08-27

| Tarih | Değişiklik |
|---|---|
| 2026-08-27 | **Gelişmiş Linux Bash Terminali & Ağ Protokol / İzin Entegrasyonları** — Linux Terminal sekmesine (`CommandLineTab`) `ftp`, `ssh`, `telnet` ağ servisi bağlantı komutları, komut geçmişini listeleyen `history`, dosya çalışma izinlerini yöneten `chmod` (`+x`, `-x`, `755`, `644`) ve sahiplik komutu `chown` eklendi. `ls -l` çıktısında `-rwxr-xr-x` izinleri ve Sade `ls` görünümünde `*` belirteci desteklendi. `chmod +x` yetkili `.sh` ve `.py` betiklerinin `./script.sh` şeklinde doğrudan çalıştırılabilmesi ve çalıştırma izni yoksa `Permission denied` denetimi sağlandı. Cihaz yeniden başlatıldığında Linux çıktısının sıfırlanması ve `Ctrl+L` ekran temizleme kısayolu entegre edildi. |
|---|---|
| 2026-08-25 | **PC Python Yorumlayıcısı Liste Üretimi (List Comprehension `[expr for var in iter if cond]`) Desteği** — `[x.strip() for x in content_list]`, `[x**2 for x in range(10) if x % 2 == 0]` ve demet/tuple açılımlı (`[(a, b) for a, b in zip(...)]`) liste üretimi yapıları entegre edildi. Koşul ifadeleri (`if`), üyelik kontrolleri ve üs alma (`**`) operatörü ile tam uyumlu çalışması sağlandı. Varsayılan dosya sistemine `data_file.txt` eklendi. |
| 2026-08-25 | **PC Python Sanal Dosya Sistemine Varsayılan `names.txt` ve `body.txt` Entegrasyonu** — Mail birleştirme (`Mail Merger`) betiklerinin doğrudan çalışabilmesi için varsayılan sanal dosya sistemine (`pcFileSystem`) `names.txt` ve `body.txt` dosyaları eklendi. `with open(...)` bloklarının dosya oluşturma (`'w'`), okuma (`'r'`) ve satır yineleme davranışları doğrulanarak test edildi. |
| 2026-08-25 | **PC Python Yorumlayıcısı `glob` Modülü ve `os.chdir()` Dosya Arama Desteği** — `glob.glob(pattern)` dosya deseni eşleme modülü entegre edildi (`*.py`, `*.txt` vb.). `os.chdir(path)`, `os.getcwd()`, `os.listdir()` dizin gezinti metotları sanal dosya sistemi (`pcFileSystem`) ile dinamik olarak bağlandı. Tek bir `import glob, os` satırında virgülle ayrılmış çoklu modül aktarımları desteklendi. |
| 2026-08-25 | **PC Python Yorumlayıcısı Metin ve Liste Dilimleme (`[start:stop:step]`) Desteği** — Metin (`str`) ve Liste (`list`) veri tiplerinde dilimleme (slicing) yapısı entegre edildi. `s[1:]`, `s[:5]`, `s[1:4]`, `s[::-1]` (ters çevirme) ve `my_string[0].upper() + my_string[1:]` (baş harfi büyütme) gibi tüm dilimleme kombinasyonları ve operatör işlem sırası (precedence) desteklendi. |
| 2026-08-25 | **PC Python Yorumlayıcısı `enumerate()` ve `zip()` Dahili Fonksiyon Desteği** — `enumerate(iterable, start=0)` dahili fonksiyonu ve `start` adlandırılmış parametresi entegre edildi. Birden fazla diziyi eş zamanlı yineleyen `zip(*iterables)` dahili fonksiyonu eklendi. `for index, val in enumerate(my_list, start=1):` gibi döngü açılımları desteklendi. |
| 2026-08-25 | **PC Python Yorumlayıcısı Sözlük Birleştirme (`|` ve `|=`) Desteği** — `{key: val}` sözlük değişmezlerinin (dict literal) ayrıştırılması geliştirildi. Python sözlük birleştirme operatörü (`dict_1 | dict_2`) ve birleşik atama operatörü (`dict_1 |= dict_2`) eklendi. Sözlüklerin sayısal ve metin anahtarlarının temsil çıktıları Python standartlarına uyumlu hale getirildi. |
| 2026-08-25 | **PC Python Yorumlayıcısı Sanal Dosya Okuma/Yazma (`open()` / `with open()`) Desteği** — Python Betik çalıştırıcısına sanal dosya sistemi (`pcFileSystem`) entegre edildi. `open(filename, mode, encoding)`, `with open(...) as f:` blok yapısı, `f.read()`, `f.readline()`, `f.readlines()`, `f.write()`, `f.writelines()`, `f.close()` metotları ve `for line in file:` satır yineleme desteği sağlandı. Mail birleştirme (`Mail Merger`) gibi dosya tabanlı tüm Python betikleri desteklendi. |
| 2026-08-25 | **PC Python Yorumlayıcısı Sözlük (Dict) ve Üyelik Operatörü Geliştirmeleri** — `{}.fromkeys()` / `dict.fromkeys()`, `.get()`, `.keys()`, `.values()`, `.items()`, `.pop()`, `.clear()`, `.copy()`, `.setdefault()`, `.update()` sözlük metotları eklendi. `in` ve `not in` operatörlerinin sözlükler (`dict`) ve kümeler (`set`) üzerinde anahtar varlık kontrolü yapabilmesi sağlandı. `{}` boş sözlük değişmezi düzeltildi. |
| 2026-08-25 | **Paket Analiz Paneline HTTP, Mail, FTP ve DNS Hizmet İstekleri Entegrasyonu** — Canlı Paket Yakalama (Packet Capture) paneline `HTTP` (Web tarayıcı/curl/wget), `SMTP` / `POP3` (E-posta gönderme ve alma), `FTP` (Dosya transferi STOR/RETR), `DNS` (Alan adı sorguları) hizmet paketleri entegre edildi. Protokol sütununa `HTTP (80)`, `FTP (21)`, `SMTP (25)`, `POP3 (110)`, `DNS (53)` port numaraları ve özel protokol renk rozetleri eklendi. |
| 2026-08-25 | **Kullanıcı Tanımlı Batch (.bat / .cmd) Yığın Dosyası Desteği & Düzenleyici Entegrasyonu** — PC Komut İstemi'nde (CMD) kullanıcı tanımlı `.bat` ve `.cmd` dosyalarını çalıştırma, `@echo off`, `set VAR=value`, `%VAR%`, `%0`..`%9`, `%*`, `goto :etiket` ve `call` ile iç içe yığın dosyası çağırma desteği eklendi. Dosya Düzenleyici penceresinin başlığına `Batch Yığın Dosyası` rozeti ve editörden doğrudan kaydetip CMD'de çalıştırma (Play butonu) entegre edildi. |
| 2026-08-24 | **PC Python Yorumlayıcı İyileştirmeleri** — `def` fonksiyonlarında default parametre desteği, `is` / `is not` karşılaştırma operatörleri, liste eleman takası (`a[i], a[j] = a[j], a[i]`), string metotları (`.lower()`, `.upper()`, `.strip()`, `.replace()`, `.split()` vb.), string'lerde `sorted()`, ve `for a, b in ...` çoklu değişken açılımı (tuple unpacking) eklendi. Async modda özyinelemeli fonksiyonların `Promise` döndürme hatası giderilerek doğru sonuçlar elde edildi. |

## v2.9.0 — 2026-08-24

| Tarih | Değişiklik |
|---|---|
| 2026-08-24 | **Çoklu Cihaz Penceresi Kısayolları** — `Tab` ile cihaz odaklama, `Shift+Tab` ile açık pencere değiştirici, `Ctrl+M` ile etkin pencereyi küçültme ve alt çubuktan tıklanabilir kısayol çalıştırma eklendi. Pencere geri yükleme akışı iyileştirildi. |

## v2.8.0 — 2026-08-22

| Tarih | Değişiklik |
|---|---|
| 2026-08-22 | **Sürüm Yükseltmesi (v2.8.0)** — Ağ Yenileme Raporu penceresine koyu/açık tema sürükleme (drag-and-drop) ve çift tıkla daraltma desteği eklendi. Olay günlüğü rozeti renk uyumu sağlandı. Örnek projelerdeki taban MAC çakışmaları ve cihaz kapatıp açma durumunda MAC adresinin korunması sağlandı. Çift yönlü arama ile ACL filtresi ve `access-list` Global Konfigürasyon mod desteği entegre edildi. |

---

## v2.7.0 — 2026-08-21

| Tarih | Değişiklik |
|---|---|
| 2026-08-21 | **Sürüm Yükseltmesi (v2.7.0)** — Dokümantasyondaki 18 eksik özellik tam olarak belgelendi. `PC_CMD_REFERENCE.md`, `PACKET_CAPTURE_GUIDE.md` ve `TOPOLOGY_GENERATOR.md` oluşturuldu. Tüm kılavuzlar ve kitapçık v2.7.0'a göre güncellendi. Örnek uygulama projeleri sayısı 46'ya çıkarıldı. |

---

## v2.6.0 — 2026-08-20

| Tarih | Değişiklik |
|---|---|
| 2026-08-20 | **Sürüm Yükseltmesi (v2.6.0)** — Uygulama versiyonu v2.6.0 olarak güncellendi, derleme ve test doğrulamaları yapıldı. |

---

## v2.5.0 — 2026-08-19

| Tarih | Değişiklik |
|---|---|
| 2026-08-19 | Switch/router arayüz komutları ve PC CMD ARP yönetimi iyileştirildi; kullanılmayan wireless kodu temizlendi ve type-check düzeltildi. |

---

## v2.4.0 — 2026-08-19

| Tarih | Özellik |
|-------|---------|
| 2026-08-19 | **Arka Plan Ağ Hareketliliği Yakalama** — İstemci DHCP IP alma adımları (`DHCP Discover`, `DHCP Offer`, `DHCP Request`, `DHCP ACK`), `STP BPDU` döngü engelleme paketleri, periyodik `CDP`, `OSPF Hello`, `RIP`, `EIGRP` ve `WLAN Beacon` paketleri canlı Paket Yakalama paneline bağlandı. |
| 2026-08-19 | **Paket Yakalama Arama ve Sayfalama Desteği** — Paket yakalama paneline canlı IP/protokol/içerik arama çubuğu ve sayfa başına 10 paket gösteren gezinti (pagination) sistemi eklendi. |
| 2026-08-19 | **Paket Yakalamada Çoklu Dışlama Filtresi (Multi-term Exclude)** — Dışlama alanına virgül/boşluk ile ayrılmış çoklu terimler (`cdp, stp, arp` vb.) girilerek istenmeyen paketlerin anlık gizlenebilmesi sağlandı. |
| 2026-08-18 | **Sürüm Yükseltmesi (v2.4)** — Uygulama versiyonu 2.4'e yükseltildi. |
| 2026-08-18 | **Paket Analizinde Protokol Numarası Gösterimi** — Paket analizi panelindeki protokol sütununda, her protokolün port/protokol numarası parantez içinde gösteriliyor: ICMP (1), ICMPv6 (58), TCP (6), UDP (17), GRE (47), OSPF (89), EIGRP (88), ARP (0x0806), RARP (0x8035), STP (0x4242). |
| 2026-08-18 | **Pencere Başlığı Çift Tıklama ile Daraltma/Genişletme (Toggle Collapse)** — PC Paneli, Router Bilgi Paneli, Paket Analizi / Yakalama ve Ağ Yenileme Raporu pencerelerinin başlık çubuğuna çift tıklandığında pencereyi hızlıca küçültme/büyütme desteği eklendi. |
| 2026-08-18 | **CLI Geçmiş Paneli Tıklama Odaklanması** — Terminal ve PC CMD ekranlarında çıktı / geçmiş alanına tıklandığında komut yazma kutusunun (input) otomatik olarak odaklanması (`focus`) sağlandı. |
| 2026-08-18 | **Trunk İzinli VLAN Desteği (`switchport trunk allowed vlan`)** — `switchport trunk allowed vlan 10,20`, `10-20`, `add`, `remove`, `except` ve `all` sözdizimleri ile VLAN filtreleme, simülasyon ve PVST Spanning Tree hesaplamalarına entegre edildi. |
| 2026-08-18 | **Paket Yakalamada ARP İstek ve Yanıt Entegrasyonu** — Sağ tık ile başlatılan ping işlemlerinde, hedef MAC adresi önbellekte yoksa `ARP Request (Broadcast)` ve `ARP Reply` paketlerinin kablo paket yakalama (Packet Capture) tablosuna otomatik işlenmesi doğrulandı ve optimize edildi. |

---

## v2.2.0 — 2026-08-15

| Tarih | Özellik |
|-------|---------|
| 2026-08-15 | **Sürüm Yükseltmesi (v2.2)** — Uygulama versiyonu 2.2'ye yükseltildi; Next.js 16.2.4, React 19.2.5, TypeScript 6.0.3 ve Tailwind CSS 4.2.2 paketleri güncellendi. |
| 2026-08-15 | **Ping & Paket Animasyonu İyileştirmeleri** — Ping animasyonu oynatma/duraklatma ve paket ilerleme mantığındaki senkronizasyon hataları giderildi. |
| 2026-08-15 | **Pencere & Başlık Görsel Optimizasyonları** — Başlık rengi, tema geçişleri, Toolbar başlığı ve fare etkileşimleri (hover/drag) daha akıcı hale getirildi. |
| 2026-08-15 | **Topoloji ve Çizim Performansı** — `ConnectionLine` özel memo karşılaştırıcısı ve topoloji çizim döngüsü optimize edilerek yüksek cihaz sayılarında FPS artışı sağlandı. |
| 2026-08-15 | **CLI Parser & Arayüz İyileştirmeleri** — `parser.ts`, `interfaceCommands.ts` ve cihaz panelleri (PCPanel vb.) modüler hale getirilip temizlendi. |
| 2026-08-17 | **PC CMD Parametre Desteği** — `ping` (-n, -l, -w, -a, -t, -4/-6), `tracert` (-d, -h, -w, -4/-6), `nbtstat` (-n, -c, -r, -R, -RR, -S, -s, -a/-A/-L), `netstat` (-a, -n, -o, -p, -r, -s, -e), `arp` (-a, -g, -v, -d, -s) ve `nslookup` (-type, ters/PTR çözümleme, sunucu seçimi) komutları için Windows tarzı parametreler eklendi. |

---

## v2.0.1 — 2026-08-01

| Tarih | Özellik |
|-------|---------|
| 2026-08-01 | **Genel Bakım ve Hata Düzeltmeleri** — Bağlantı render optimizasyonu (ConnectionLine memo comparator), bellek optimizasyonları ve kod temizliği yapıldı. |
| 2026-07-28 | **Proje Açıklamaları & Topoloji Şablonları** — 12 yeni topoloji şablonu ve detaylı proje açıklamaları güncellendi. |

---

## v2.0.0 — 2026-07-20

| Tarih | Özellik |
|-------|---------|
| 2026-07-20 | **İsim ve Marka Güncellemesi** — Proje adı "NetworkSimulator" olarak güncellendi ve tüm markalama buna göre düzenlendi. |
| 2026-07-20 | **LocalStorage Güvenliği (XOR+Base64)** — Yerel depolama verileri, tüm uygulamayı kapsayan bir interceptor aracılığıyla (XOR ve Base64 kullanarak) şifrelendi; geriye dönük uyumluluk eklendi. |
| 2026-07-20 | **Metin Limiti ve XSS Koruması** — İsim ve proje açıklama alanları için aşırı uzun girdileri engelleyecek otomatik karakter limitleri ve anti-XSS (`<`, `>` filtrelemesi) korumaları aktif edildi. |
| 2026-07-20 | **Gelişmiş Topoloji Üretimi** — "Topoloji Üret" sihirbazına arama işlevi eklendi; üretilen şablonlar kendi özgün proje başlıklarını ve açıklamalarını özet notlarına otomatik olarak ekliyor. |

---

## v1.9.9 — 2026-07-18

| Tarih | Özellik |
|-------|---------|
| 2026-07-18 | **Minör Güncelleme** — Hata düzeltmeleri, stabilite artışı ve genel performans iyileştirmeleri |

---

## v1.9.8 — 2026-07-16

| Tarih | Özellik |
|-------|---------|
| 2026-07-12 | **Daraltılabilir Bilgi Panelörleri** — PC ve Router bilgilendirme popup'ları artık daraltılabilir; bölümler (WiFi, Servisler, IP Modu, vb.) tek tıkla gizlenip gösterilebilir ve durum localStorage'da saklanır |
| 2026-07-12 | **Daraltılabilir Ağ Yenileme Raporu Paneli** — Ağ yenileme raporu panelini (Ağ Yenilendi) artık daraltılabilir; başlık düğmesiyle genişletme/daraltma mümkün ve durum localStorage'da saklanır |
| 2026-07-16 | **Sürüm Güncellemesi** — Uygulama versiyonu 1.9.7'den 1.9.8'e yükseltildi |

---

## v1.9.7 — 2026-07-12

| Tarih | Özellik |
|-------|---------|
| 2026-07-12 | **Minör Güncelleme** — Arayüzdeki ufak hataların giderilmesi ve altyapı iyileştirmeleri |

---

## v1.9.6 — 2026-07-08

| Tarih | Özellik |
|-------|---------|
| 2026-07-08 | **"Bana Öğret" Rehberli Dersleri** — Sıfırdan öğretim için 3 yeni rehberli proje: Temel (PC ipconfig, switch enable/configure terminal/hostname), Orta (router IP yapılandırma) ve İleri (OSPF + ACL) seviyeleri |
| 2026-07-08 | **PC Tabanlı Arıza Giderme** — Arıza tanımı artık `pc.` ön eki ile PC özelliklerini (IP, gateway, DNS, hostname vb.) doğrulayabiliyor; TroubleshootingPanel `topologyDevices` üzerinden PC arızalarını çözüyor |
| 2026-07-08 | **Otomatik Komut Yazdırma** — `pc-auto-type` olayı ile dışarıdan komutların karakter karakter PC CMD'ye yazdırılması ve otomatik çalıştırılması desteği |
| 2026-07-08 | **Yeni Pencere Olayları** — `pc-tab-changed` ve `pc-command-executed` olayları ile PC paneli durumu dış bileşenlere bildiriliyor |

---

## v1.9.5 — 2026-07-07

| Tarih | Özellik |
|-------|---------|
| 2026-07-07 | **Sektörel Senaryolar** — SOHO, Okul Kampüsü, Hastane, E-Ticaret; çok adımlı doğrulama |
| 2026-07-07 | **Sesli Anlatım (TTS)** — Rehberli Modda "Sesli Dinle" butonu; konuşma sentezi desteği |
| 2026-07-07 | **PDF Sertifikaları** — Lab tamamlandığında öğrenci adı ve puanını içeren otomatik sertifika üretimi |
| 2026-07-07 | **Gelişmiş Arıza Giderme** — Trunk yapılandırma hataları ve OSPF alan uyumsuzlukları için "Bul ve Düzelt" görevleri |
| 2026-07-07 | **IPv6 Master Lab** — OSPFv3 ve IPv6 ACL içeren kapsamlı dual-stack senaryosu |
| 2026-07-07 | **Mobil PNG Dışa Aktarma** — Web Share API ile mobil paylaşım ve bellek optimizasyonu |
| 2026-07-07 | **Gelişmiş Kablo Bağlantı Deneyimi** — `onPointerDown` ile porttan porta tıklayarak kablo bağlama kararlı hale getirildi |
| 2026-07-07 | **Gelişmiş İşlem Geçmişi (Timeline)** — Scroll desteği, ayrıntılı bildirimler, `.txt` dışa aktarma, localStorage kalıcılığı |

---

## v1.9.4 — 2026-07-04

| Tarih | Özellik |
|-------|---------|
| 2026-07-04 | **Minör Güncelleme** — Küçük UI iyileştirmeleri ve performans optimizasyonları |

---

## v1.9.3 — 2026-06-30

| Tarih | Özellik |
|-------|---------|
| 2026-06-30 | **PNG 300 DPI Export** — Topolojiye sadık yüksek çözünürlüklü dışa aktarma; cihaz görselleri, kablo renkleri, port etiketleri, notlar |
| 2026-06-30 | **Kablo Kes/Onar** — Unplug/PlugZap ikonları; cihazlarda güç durumu simgeleri |
| 2026-06-30 | **Protokol Durum Paneli** — OSPF/STP/HSRP/EIGRP durumu "Özet" sekmesine entegre edildi; ayrı yüzen panel kaldırıldı |
| 2026-06-30 | **Ağ Durum Paneli** — Header üzerinde sabit z-index, taşma kaydırma, mobilde sabit, ekran dışı güvenli konumlandırma |
| 2026-06-30 | **Sürükleme Düzeltmesi** — Cihaz taşırken kablo bağlantı noktaları artık kaymıyor; port pozisyonları normalize edildi |
| 2026-06-30 | **UI Temizliği** — Mobil cihaz ekle butonu kaldırıldı; mobil ağ durum paneli sürüklenemez |
| 2026-06-30 | **FTP Servisleri** — FTP istemci/sunucu yapılandırması, dosya yükleme ve cihazlar arası aktarım simülasyonu |
| 2026-06-30 | **NTP Zaman Senkronizasyonu** — Ağ genelinde zaman senkronizasyonu için NTP sunucu/istemci |
| 2026-06-30 | **Mail Servisleri** — Topoloji içi e-posta gönderme, alma ve posta kutusu simülasyonu |
| 2026-06-30 | **Güvenlik Duvarı Servis Entegrasyonu** — Trafik filtreleme için entegre servis seçimli güvenlik duvarı kuralları |
| 2026-06-30 | **Kablosuz Gösterge Paneli** — SSID ve güvenlik yönetimi ile özel kablosuz cihaz ana sayfası |
| 2026-06-30 | **IoT Panel Sekmeleri** — Sensörler, aktüatörler ve cihaz ayarları için sekmeli IoT paneli |
| 2026-06-30 | **Sensör Geliştirmeleri** — Hareket sensörü yarıçap görselleştirmesi, fare ayarlanabilir ses sensörü menzili, lamba ikonu |
| 2026-06-30 | **Pencere Notları** — Daraltılabilir bölümler ve not alma özelliği ile yeniden boyutlandırılabilir pencereler |
| 2026-06-30 | **API Hız Sınırlama** — İletişim formu API hız sınırlaması; kötüye kullanım önleme |
| 2026-06-30 | **Tarayıcı Penceresi ESC Kapatma** — Web tarayıcı penceresi ESC ile kapanır, PC paneli etkilenmez |
| 2026-06-30 | **Pencere Snap Kaldırma** — PC/Switch/Router/Firewall pencereleri ekran kenarlarına snap olmaz |
| 2026-06-30 | **PC Geçmiş Temizliği** — Yeni ve açılan projelerde önceki cmd/CLI geçmişi sıfırlanır |

---

## v1.9.2 — 2026-06-28

| Tarih | Özellik |
|-------|---------|
| 2026-06-28 | **Minör Güncelleme** — Geri bildirimler doğrultusunda stabilite güncellemeleri |

---

## v1.9.1 — 2026-06-25

| Tarih | Özellik |
|-------|---------|
| 2026-06-25 | **Minör Güncelleme** — Yayın sonrası ilk hata düzeltmeleri ve minör optimizasyonlar |

---

## v1.9.0 — 2026-06-21

| Tarih | Özellik |
|-------|---------|
| 2026-06-21 | **Başarım Sistemi** — Projeler, rehberli dersler ve sınavlar için aktivite takibi; oturum süresi günlüğü |
| 2026-06-21 | **Sınav Modu** — Öğretmen sınav düzenleyicisi, projeden sınava dönüşüm, mobil uyumlu düzen, güvenli öğrenci dağıtımı |
| 2026-06-21 | **Rehberli Mod & Eğitim Sihirbazı** — Puan, ilerleme takibi ve ipucu sistemi ile adım adım rehberli dersler |
| 2026-06-21 | **Akıllı CLI Asistanı** — Fuzzy-matched komut önerileri; CLI hata mesajlarının altında alt komut ipuçları |
| 2026-06-21 | **Sınav İçe Aktarma İyileştirmeleri** — `.json` / `.exam` içe aktarma; akıllı PC IP çıkarma, bağlantı ayrıştırma, ağırlıklı puanlama |
| 2026-06-21 | **PC Servis Kalıcılığı** — DHCP, DNS, HTTP servis yapılandırmaları ağ yenilemelerinde korunur |
| 2026-06-21 | **WLC & AP Yönetimi** — Lightweight AP desteği, dot11 WLAN yapılandırması, AP katılımı, auth-mac filtreleme |
| 2026-06-21 | **Seri / WAN Arayüzleri** — HDLC ve PPP kapsülleme, clock rate, PAP/CHAP kimlik doğrulama, DCE/DTE tespiti |
| 2026-06-21 | **Gelişmiş Yönlendirme** — EIGRP (named/config), BGP (temel), OSPFv3 (IPv6), RIPng (IPv6), rota yeniden dağıtımı |
| 2026-06-21 | **IoT & Güvenlik Duvarı CLI** — IoT sensör/aktüatör yönetimi ve güvenlik duvarı kural/politika yapılandırması CLI komutları |
| 2026-06-21 | **Yardım Sistemi Revizyonu** — Kapsamlı CLI komutları; iki dilli yardım paneli; cihaz bağlamına göre düzenli |
| 2026-06-21 | **Kanvas Sürükleme Pürüzsüzlüğü** — Frame başına taze DOM rect; SVG geçişleri hareket sırasında devre dışı |
| 2026-06-21 | **Türkçe Eğitim Kitapçığı** — Ağ temelleri, CLI, yönlendirme, WAN, kablosuz ve güvenlik konularını kapsayan kapsamlı kitapçık |
| 2026-06-21 | **Seri Kapsülleme** — Bağlantı kontrollerinde HDLC/PPP uyumsuzluğu tespiti |
| 2026-06-21 | **No Hostname Komutu** — `no hostname` ile cihaz hostname'i varsayılana sıfırlama |
| 2026-06-21 | **Oda Takip Sistemi** — Oda kodları ve Vercel KV (Redis) ile gerçek zamanlı öğretmen-öğrenci ilerleme takibi |
| 2026-06-21 | **ACL Standard & Extended** — Trafik filtreleme ve güvenlik politikaları için standart ve genişletilmiş ACL |
| 2026-06-21 | **NAT (Static/Dynamic/PAT)** — Statik birebir, dinamik havuz ve PAT overload desteği |
| 2026-06-21 | **HSRP Yedeklilik** — Varsayılan ağ geçidi yedekliliği ve arıza geçişi için HSRP |
| 2026-06-21 | **OSPF Multi-Area** — Area 0, Area 10, Area 20 ve stub alan yapılandırması |
| 2026-06-21 | **EIGRP Dinamik Yönlendirme** — Named/config modu ile EIGRP |
| 2026-06-21 | **IPv6 Gelişmiş Lab** — IPv6 adresleme, DHCPv6 havuzları, OSPFv3 |
| 2026-06-21 | **Tüm Servisler Laboratuvarı** — DNS, HTTP, DHCP, FTP, MAIL ve NTP servislerini içeren kapsamlı lab |
| 2026-06-21 | **Elektronik Tablo / Sheets Entegrasyonu** — Apps Script API ile iletişim formu verilerinin elektronik tabloya aktarımı |
| 2026-06-21 | **Redis / KV Depolama** — Upstash Redis ile oda takibi oturum kalıcılığı ve gerçek zamanlı senkronizasyon |

---

## Temel Özellikler (İlk Sürüm)

| Özellik |
|---------|
| **Ağ Tuvali** — Sürükle-bırak topoloji oluşturucu; Router, Switch, PC, Laptop, Server, IoT, Wireless cihaz paleti |
| **CLI Motoru** — enable modu, configure terminal, interface config; kapsamlı komut desteği |
| **Switching** — VLAN, STP, trunk/access portları, MAC öğrenmesi, switchport güvenliği |
| **Yönlendirme** — Statik rotalar, OSPF, RIP; VLAN'lar arası yönlendirme; L3 anahtarlama |
| **DHCP / DNS** — DHCP sunucu-istemci, adres havuzları; DNS ad çözümleme |
| **ARP** — ARP tablosu yönetimi, MAC-IP çözümleme |
| **Link-Local** — Otomatik link-yerel adresleme (169.254.x.x) |
| **Bağlantı Testi** — Ping, traceroute, genişletilmiş ping |
| **JSON Serileştirme** — Ağ topolojilerini JSON olarak kaydet/yükle |
| **CLI Geçmişi** — Yukarı/aşağı ok ile komut geçmişi navigasyonu |
| **Fuzzy Matching** — Yazım hatası toleranslı akıllı komut eşleştirme |
| **Pipe Desteği** — Komut çıktısı yönlendirme ve filtreleme |
| **Context-Aware Yardım** — Cihaz bağlamına göre alt komut önerileri ve sözdizimi ipuçları |
| **Türkçe / İngilizce** — Tam iki dilli arayüz desteği |
| **Sürüklenebilir Pencereler** — Yeniden boyutlandırılabilir ve sürüklenebilir diyalog pencereleri |
| **Toast Bildirimleri** — Rahatsız etmeyen bildirim sistemi |
| **Klavye Kısayolları** — Tüm işlemler için tam klavye desteği |
| **ARIA / Erişilebilirlik** — ARIA etiketleri, ekran okuyucu desteği, yüksek kontrast modu |
| **Responsive Tasarım** — Mobil uyumlu düzen, adaptif kırılım noktaları |
| **Örnek Projeler** — Kılavuzlarla birlikte 46 önceden oluşturulmuş örnek proje |
| **Geri Alma / İleri Alma** — Tuval geçmişi takibi ile undo/redo |
| **Proje Kalıcılığı** — Tarayıcı depolama ile kaydet/yükle |

---

## İstatistikler (arşivlenmiş v2.0.0 özeti)

> Aşağıdaki değerler v2.0.0 dönemine aittir; güncel proje sayıları için README ve kaynak ağacını esas alın.

| Metrik | Değer |
|--------|-------|
| Toplam Kaynak Satırı (src/) | 103.245 |
| Kaynak Dosya | 286 |
| Dokümantasyon Dosyası | 16 |
| Örnek Proje | 46 |
| Rehberli Ders | 19 |
| Sınav | 6 |
| CLI Komutu | 450+ |
| Test Dosyası | 45 |
| Geçen Test | 517 |

---

*Bu dosya [doc/history.md](history.md) — Network Simulator proje değişiklik günlüğü.*
