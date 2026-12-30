# 📚 Dokümantasyon İndeksi

Bu indeks, Network Simulator projesinin tüm dokümantasyon dosyalarını ve içeriklerini listeler. Güncel sürüm: **v8.0.0**.

---

## 📖 Dokümantasyon Dosyaları

### 🚀 [training/ProjeOzellikleri.md](training/ProjeOzellikleri.md)
**Amaç**: Sürüm Özellikleri, projeden sınava tam işlev aktarımı, güvenilir proje kaydı, Çift Dilli Senkronizasyon (TR/ENG), Açık/Koyu Tema Kontrastı, Mobil/Responsive Uyumluluk & Ağ Simülasyonu (v8.0.0)
**Okuma Süresi**: 15 dakika  
**İçerik**:
- Otomatik Topoloji Üretimi & Canlı Sanal İmleç Simülasyon Motoru (`usePageTopologyActions.ts`, `VirtualCursorOverlay.tsx`)
- Generate CLI komut kuyruğu, karakter karakter yazım ve cihaz penceresi yaşam döngüsü (`topologyStepByStepSimulation.ts`, `Terminal.tsx`)
- Canvas hit-area, Alt-drag pencere taşıma ve PNG/topoloji geometri eşleşmesi (`DeviceRenderer.tsx`, `useDrag.ts`, `exportPNG.ts`)
- Kişiselleştirilebilir Terminal Renk Temaları (Modern Dark, Matrix, Retro Amber, Dracula, Cyberpunk - `terminalThemes.ts`)
- Canlı Sözdizimi & Parametre Vurgulama (`TerminalOutputLines.tsx`)
- Canlı Port LED Göstergeleri (`DevicePcPorts.tsx`, `DeviceGridPortPin.tsx`)
- Pedagojik CLI Hata Kılavuzu & Öğrenme Notları (`cliErrors.ts`)
- Terminal Güvenliği: Hassas Parola Gizleme (`useTerminalHistory.ts`, `CommandLineTab.tsx`)
- Gelişmiş CLI Klavye Kısayolları (`Ctrl + C` satır iptali, `Ctrl + Z` EXEC moduna dönüş)
- L2/L3 İnceleme Komutları (`switchport`, `trunk`, `show vlan id`, `show ip route summary`)
- Otomatik Ağ Dokümantasyon Raporu Motoru (`networkReportGenerator.ts`)
- Dinamik Trafik Jeneratörü & Canlı Telekomünikasyon Hat Telemetrisi (`trafficGeneratorEngine.ts`)
- STP Güvenlik Korumaları Motoru (PortFast, BPDU Guard, BPDU Filter, Root Guard, Loop Guard)
- L2 Broadcast Storm & Fırtına Kontrol Motoru (`stormControlEngine.ts`)
- BGP 13 Adımlı Yol Seçim Karar Nedeni Açıklayıcısı (`bgpBestPathExplainer.ts`)
- Katman 4 Stateful Connection Tracking & SPI Tablosu (`conntrackEngine.ts`)
- Projeden sınava PC servisleri, VLAN/trunk, SSH/Telnet, parola güvenliği ve IP alma modu aktarımı (`examGenerator.ts`)
- Sınavın 0/100 başlangıç durumu ve tamamlanma işaretlerinin temizlenmesi (`examGenerator.ts`)
- JSON kayıtlarında undo/geçici geçmiş büyümesinin önlenmesi ve not geometri kalıcılığı (`useProjectExport.ts`, `useLoadProjectData.ts`)

### 🆕 v7.8.0 Sürüm Notları

Detaylı değişiklik listesi için [sürüm geçmişindeki v7.8.0 bölümüne](history.md#v780--2026-12-28) bakın.

---

### 🎓 [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md)
**Amaç**: Tüm CLI komutlarının pratik rehberli dersleri  
**Okuma Süresi**: 2-3 saat (tüm dersler)  
**İçerik**:
- Pratik dersler (Başlangıç → İleri)
- Adım adım örnekler
- Her ders için beklenen sonuçlar
- 5 pratik senaryo
- Hızlı referans tablosu
- Sorun giderme ipuçları

**Ne Zaman Okuyacağım?**
- CLI komutlarını öğrenmek istiyorsanız
- Pratik örnekler istiyorsanız
- Ağ konfigürasyonu yapmak istiyorsanız
- Belirli bir komut hakkında bilgi istiyorsanız

---

### 💻 [cli/CLI_COMMANDS.md](cli/CLI_COMMANDS.md)
**Amaç**: CLI Komutları 
**Okuma Süresi**: 15 dakika  
**İçerik**:
- Kapsamlı CLI komutları (müfredat uyumlu)
- Tüm modlar (User EXEC, Privileged, Global, Interface, VLAN, Router Config, MST Config, SSID, Dot11, WLAN, DHCP)
- BGP, OSPFv2/OSPFv3, EIGRP DUAL, RIP/RIPng, Rota Yeniden Dağıtımı
- IP & IPv6 Prefix-List ve Route-Map politika motoru
- GLBP, STP Loop Guard, NetFlow
- NAT/PAT, SLAAC IPv6, AAA (RADIUS & TACACS+)
- Seri/WAN, IoT, Güvenlik Duvarı, Port Security, DHCP Snooping, DAI, IP Source Guard
- Ağ terimleri sözlüğü

---

### 🐍 [getting-started/PYTHON_PROGRAMMING_GUIDE.md](getting-started/PYTHON_PROGRAMMING_GUIDE.md)
**Amaç**: Python programlama dili temelleri, OOP, Decorator'lar, 3D Sahne Motoru, Web Audio Sentetörü & Görsel Form Penceresi rehberi  
**Okuma Süresi**: 25 dakika  
**İçerik**:
- Python betiklerini CMD ve Dosya Düzenleyici'de çalıştırma
- Temel Veri Tipleri & Kontrol Akışı
- Fonksiyonlar, Generator'lar ve Decorator'lar
- Nesne Yönelimli Programlama (OOP)
- 3D Sahne Motoru (`scene3d` / `vpython`) & CSG katı geometri
- Web Audio API Tabanlı Müzik ve Ses Sentetörü (`audio` / `music` / `synth` / `winsound`) — nota, akor, melodi, tonlama, akor ilerlemesi, arpej, ADSR, ses efektleri, WAV kaydetme
- Görsel Form & GUI Pencere Motoru (`tkinter` / `form` / `ttk`)
- Standart Modüller & Soket Programlama Simülasyonu

**Ne Zaman Okuyacağım?**
- Python OOP, 3D Grafik, Ses/Müzik veya GUI Form pencereleri kodlaması pratik yapmak istiyorsanız
- PC üzerinde Python betikleri yazmak veya ağ socket simülasyonunu incelemek istiyorsanız

---

### ⚡ [getting-started/QUICK_REFERENCE.md](getting-started/QUICK_REFERENCE.md)
**Amaç**: Hızlı referans ve kod parçacıkları  
**Okuma Süresi**: 5 dakika  
**İçerik**:
- En sık kullanılan kod parçacıkları
- Validasyon fonksiyonları tablosu
- Bildirim varyantları
- Onay dialog varyantları
- Yükleme durumları
- API hata kodları

**Ne Zaman Okuyacağım?**
- Hızlı cevap arıyorsanız
- Kod örneği istiyorsanız

---

### 🔧 [development/ERROR_HANDLING_GUIDE.md](development/ERROR_HANDLING_GUIDE.md)
**Amaç**: Detaylı hata kontrolü, UI/UX iyileştirmeleri ve entegrasyon rehberi  
**Okuma Süresi**: 30 dakika  
**İçerik**:
- 8 ana altyapı ve mimari iyileştirme
- Uygulama kontrol listesi
- 5 faz (Altyapı, Bileşenler, Entegrasyon, Test, Gelişmiş)
- Browser Alert'leri Toast'a dönüştürme ve form validasyonu
- Async try-catch ve onay dialog'u entegrasyon örnekleri

**Ne Zaman Okuyacağım?**
- Hata kontrolü ve UI/UX bildirim/validasyon mimarisini öğrenmek istiyorsanız
- Bileşen entegrasyonu ve form hata yönetimi kod örnekleri arıyorsanız

---

### 🖥️ [getting-started/USAGE.md](getting-started/USAGE.md)
**Amaç**: Kullanım kılavuzu ve klavye kısayolları  
**Okuma Süresi**: 10 dakika  
**İçerik**:
- Tuval işlemleri (sürükle-bırak)
- Kablo tipleri
- Cihaz etkileşimleri
- CLI modları
- Klavye kısayolları

**Ne Zaman Okuyacağım?**
- Projeyi kullanmaya başlarken
- Klavye kısayollarını öğrenmek istiyorsanız

---

### 📡 [network/WIRELESS_CONFIGURATION_GUIDE.md](network/WIRELESS_CONFIGURATION_GUIDE.md)
**Amaç**: Kablosuz ağ yapılandırma rehberi  
**Okuma Süresi**: 20 dakika  
**İçerik**:
- SSID yönetimi
- Authentication (WPA2/WPA3)
- Radio arayüz yapılandırması
- Kanal ve güç ayarları
- MAC filtreleme

**Ne Zaman Okuyacağım?**
- Kablosuz ağ yapılandırması yapmak istiyorsanız

---

### 📦 [network/PACKET_CAPTURE_GUIDE.md](network/PACKET_CAPTURE_GUIDE.md)
**Amaç**: Canlı Paket Yakalama & Görsel PDU İnceleyici Kılavuzu  
**Okuma Süresi**: 15 dakika  
**İçerik**:
- Canlı paket yakalama, filtreleme ve arama (include/exclude)
- Standart protokol numaraları ve arka plan ağ trafiği analizi
- Görsel PDU Analizi, OSI Katmanları (Layer 1 - Layer 7 Giriş & Çıkış PDU)
- Protokol ağacı çözümlemesi ve 16-baytlık Hex/ASCII dökümü
- Hop oynatıcı ve simülasyon adımlama

**Ne Zaman Okuyacağım?**
- Ağ trafiğini, paket akışını ve protokol başlıklarını izlemek istiyorsanız
- Paket iletimini, cihaz karar günlüklerini ve OSI katmanlarını adım adım incelemek istiyorsanız

---

### 🔀 [network/L3_SWITCH_CONFIGURATION.md](network/L3_SWITCH_CONFIGURATION.md)
**Amaç**: Layer 3 anahtarlama yapılandırma rehberi  
**Okuma Süresi**: 15 dakika  
**İçerik**:
- no switchport komutu
- ip routing yapılandırması
- SVI durumu
- L2 vs L3 IP davranışı

**Ne Zaman Okuyacağım?**
- L3 anahtarlama özelliklerini anlamak istiyorsanız

---

### 🔌 [network/GOOGLE_SHEETS_SETUP.md](network/GOOGLE_SHEETS_SETUP.md)
**Amaç**: Elektronik Tablo (Sheets) İletişim Formu Kurulumu  
**Okuma Süresi**: 15 dakika  
**İçerik**:
- Apps Script web uygulaması dağıtımı
- Sayfa sütun başlıkları ve otomatik bildirimler
- Ortam değişkeni yapılandırması

**Ne Zaman Okuyacağım?**
- İletişim formu verilerini elektronik tabloya kaydetmek istiyorsanız

---

### 🗺️ [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) (bu dosya)
**Amaç**: Dokümantasyon indeksi ve okuma haritası  
**Okuma Süresi**: 10 dakika  
**İçerik**:
- Tüm dosya listesi
- Okuma haritası
- Hızlı bağlantılar
- Konu başlıkları

**Ne Zaman Okuyacağım?**
- Genel bakış istiyorsanız
- Nereden başlayacağınızı bilmiyorsanız

---

## 🎓 Öğrenme Yolu

### 🟢 Başlangıç (Yeni Kullanıcılar - CLI Öğrenme)
- [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) - Ders 1-10
- [getting-started/USAGE.md](getting-started/USAGE.md) - Kullanım kılavuzu
- Pratik Senaryoları deneyin

### 🟡 Orta Seviye (CLI Komutları)
- [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) - Ders 11-20
- [cli/CLI_COMMANDS.md](cli/CLI_COMMANDS.md) - Komut referansı
- Ağ konfigürasyonu yapın

### 🟠 İleri Seviye (Tüm CLI Komutları)
- [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) - Ders 21-30
- [training/ORNEK_LABLAR.md](training/ORNEK_LABLAR.md) - Örnek Laboratuvarlar

### 🔴 Uzman Seviye (Derinlemesine)
- [training/NETWORK_SIMULATOR_KITAPCIK.md](training/NETWORK_SIMULATOR_KITAPCIK.md) - Kapsamlı Kitapçık
- [network/L3_SWITCH_CONFIGURATION.md](network/L3_SWITCH_CONFIGURATION.md)
- [network/WIRELESS_CONFIGURATION_GUIDE.md](network/WIRELESS_CONFIGURATION_GUIDE.md)
- [development/ERROR_HANDLING_GUIDE.md](development/ERROR_HANDLING_GUIDE.md)

---

## 📚 Dosya Yapısı

```
doc/
├── README.md                       (Ana sayfa — hiyerarşik harita)
├── DOCUMENTATION_INDEX.md          (Bu dosya — master indeks)
├── RELEASE_CHECKLIST.md            (Sürüm yayınlama ve senkronizasyon kontrol listesi)
├── development/FEATURE_MATURITY_AND_DESKTOP_SMOKE.md (Olgunluk, parity ve desktop smoke checklist)
├── history.md                      (Proje değişiklik geçmişi)
│
├── getting-started/
│   ├── USAGE.md                    (Kullanım kılavuzu + gelişmiş UI özellikleri)
│   ├── QUICK_REFERENCE.md          (Hızlı referans)
│   ├── PC_CMD_REFERENCE.md         (PC CMD komut ve parametre referansı)
│   ├── PYTHON_PROGRAMMING_GUIDE.md (Python programlama, GUI, ses ve 3D rehberi)
│   └── TOPOLOGY_GENERATOR.md       (Topoloji üretici sihirbazı kılavuzu)
│
├── cli/
│   ├── CLI_GUIDED_TUTORIAL.md      (Pratik dersler)
│   └── CLI_COMMANDS.md             (Komut referansı)
│
├── network/
│   ├── WIRELESS_CONFIGURATION_GUIDE.md (Kablosuz rehberi)
│   ├── L3_SWITCH_CONFIGURATION.md  (L3 anahtarlama)
│   ├── ROOM_TRACKING_SETUP.md      (Oda takip sistemi)
│   ├── GOOGLE_SHEETS_SETUP.md      (Elektronik Tablo / Sheets)
│   └── PACKET_CAPTURE_GUIDE.md     (Paket yakalama & PDU inceleyici)
│
├── development/
│   ├── ERROR_HANDLING_GUIDE.md     (Detaylı hata kontrolü & entegrasyon rehberi)
│   ├── LOW_RESOURCE_OPTIMIZATIONS.md (Düşük donanımlı PC optimizasyon rehberi)
│   └── CONTRIBUTING.md             (Katkı rehberi + agent konv.)
│
├── training/
│   ├── NETWORK_SIMULATOR_KITAPCIK.md (Kapsamlı eğitim kitapçığı)
│   ├── NETWORK_SIMULATOR_REHBERI.md  (Uygulama ve kullanım rehberi)
│   ├── ORNEK_LABLAR.md             (Örnek laboratuvarlar)
│   └── ProjeOzellikleri.md         (Özellik envanteri)
│
└── reference/
    ├── applicationProperties.md    (Özellik analizi)
    └── examples.md                 (Örnek projeler)
```

---

## 🎯 Hızlı Bağlantılar

| Konu | Dosya | Bölüm |
|------|-------|-------|
| CLI Komutları Öğrenme | [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) | Ders 1-30 |
| Temel Komutlar | [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) | Temel Modu Komutları |
| VLAN Yönetimi | [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) | VLAN Yönetimi |
| Yönlendirme | [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) | Yönlendirme Protokolleri |
| Güvenlik | [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) | Güvenlik Komutları |
| Kablosuz Ağ | [network/WIRELESS_CONFIGURATION_GUIDE.md](network/WIRELESS_CONFIGURATION_GUIDE.md) | Tüm bölümler |
| Hızlı Referans | [cli/CLI_COMMANDS.md](cli/CLI_COMMANDS.md) | Tüm komutlar |
| Bildirim Göster | [getting-started/QUICK_REFERENCE.md](getting-started/QUICK_REFERENCE.md) | Bildirim Göster |
| Form Validasyonu | [getting-started/QUICK_REFERENCE.md](getting-started/QUICK_REFERENCE.md) | Form Validasyonu |
| API Çağrısı | [getting-started/QUICK_REFERENCE.md](getting-started/QUICK_REFERENCE.md) | API İstemcisi |

---

## 📊 Dokümantasyon İstatistikleri

| Kategori / Dosya | Boyut | Okuma Süresi |
|------------------|-------|--------------|
| **Root** | | |
| [README.md](README.md) | 2 KB | 2 min |
| [history.md](history.md) | 143 KB | 15 min |
| [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) | 23 KB | 8 min |
| [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md) | 3 KB | 5 min |
| **getting-started/** | | |
| [USAGE.md](getting-started/USAGE.md) | 15 KB | 10 min |
| [QUICK_REFERENCE.md](getting-started/QUICK_REFERENCE.md) | 9 KB | 5 min |
| [PC_CMD_REFERENCE.md](getting-started/PC_CMD_REFERENCE.md) | 13 KB | 10 min |
| [PYTHON_PROGRAMMING_GUIDE.md](getting-started/PYTHON_PROGRAMMING_GUIDE.md) | 17 KB | 25 min |
| [TOPOLOGY_GENERATOR.md](getting-started/TOPOLOGY_GENERATOR.md) | 6 KB | 10 min |
| **cli/** | | |
| [CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) | 81 KB | 120-180 min |
| [CLI_COMMANDS.md](cli/CLI_COMMANDS.md) | 68 KB | 20 min |
| **network/** | | |
| [WIRELESS_CONFIGURATION_GUIDE.md](network/WIRELESS_CONFIGURATION_GUIDE.md) | 9 KB | 20 min |
| [L3_SWITCH_CONFIGURATION.md](network/L3_SWITCH_CONFIGURATION.md) | 13 KB | 15 min |
| [ROOM_TRACKING_SETUP.md](network/ROOM_TRACKING_SETUP.md) | 5 KB | 10 min |
| [GOOGLE_SHEETS_SETUP.md](network/GOOGLE_SHEETS_SETUP.md) | 4 KB | 15 min |
| [PACKET_CAPTURE_GUIDE.md](network/PACKET_CAPTURE_GUIDE.md) | 8 KB | 15 min |
| **development/** | | |
| [ERROR_HANDLING_GUIDE.md](development/ERROR_HANDLING_GUIDE.md) | 13 KB | 30 min |
| [FEATURE_MATURITY_AND_DESKTOP_SMOKE.md](development/FEATURE_MATURITY_AND_DESKTOP_SMOKE.md) | 5 KB | 10 min |
| [LOW_RESOURCE_OPTIMIZATIONS.md](development/LOW_RESOURCE_OPTIMIZATIONS.md) | 6 KB | 15 min |
| [CONTRIBUTING.md](development/CONTRIBUTING.md) | 3 KB | 5 min |
| **training/** | | |
| [NETWORK_SIMULATOR_KITAPCIK.md](training/NETWORK_SIMULATOR_KITAPCIK.md) | 272 KB | 60 min |
| [NETWORK_SIMULATOR_REHBERI.md](training/NETWORK_SIMULATOR_REHBERI.md) | 38 KB | 25 min |
| [ORNEK_LABLAR.md](training/ORNEK_LABLAR.md) | 6 KB | 10 min |
| [ProjeOzellikleri.md](training/ProjeOzellikleri.md) | 93 KB | 25 min |
| **reference/** | | |
| [applicationProperties.md](reference/applicationProperties.md) | 39 KB | 30 min |
| [examples.md](reference/examples.md) | 62 KB | 45 min |
| **Toplam (26 dosya, 6 kategori)** | — | **~460-560 min** |

---

## 🔍 Konu Başlıkları

| Konu | Dosya | Bölüm |
|------|-------|-------|
| CLI Komutları | cli/CLI_GUIDED_TUTORIAL.md | Tüm Dersler (1-30) |
| Temel Komutlar | cli/CLI_GUIDED_TUTORIAL.md | Temel/Ayrıcalıklı Modu |
| VLAN Yönetimi | cli/CLI_GUIDED_TUTORIAL.md | Ders 8-10 |
| Yönlendirme | cli/CLI_GUIDED_TUTORIAL.md | Ders 11-13 |
| Güvenlik | cli/CLI_GUIDED_TUTORIAL.md | Ders 14-16 |
| Kablosuz Ağ | network/WIRELESS_CONFIGURATION_GUIDE.md | Tüm bölümler |
| Hata Ayıklama | cli/CLI_GUIDED_TUTORIAL.md | Ders 19-23 |
| Hata Kontrolü | development/ERROR_HANDLING_GUIDE.md | Global Error Boundary |
| Form Validasyonu | development/ERROR_HANDLING_GUIDE.md | Form Validasyonu Ekleme |
| Bildirimler | development/ERROR_HANDLING_GUIDE.md | Notification Manager |
| API İstemcisi | development/ERROR_HANDLING_GUIDE.md | Async İşlemlere Try-Catch |
| L3 Anahtarlama | network/L3_SWITCH_CONFIGURATION.md | Tüm bölümler |
| CLI Regresyon Matrisi | cli/CLI_COMMANDS.md | Automatic E2E `no` Command Matrix |
| Arıza Enjeksiyonu & Troubleshooting | getting-started/USAGE.md | Troubleshooting & Fault Injection |
| Hop Paket Yolculuğu & Drop Registry | training/ProjeOzellikleri.md | v6.6.1 Özellik Kataloğu |

---

## 🔗 İlgili Kaynaklar

### Proje Dosyaları
- `src/lib/security/sanitizer.ts` - Girdi temizleme ve güvenlik yardımcıları
- `src/lib/api/apiClient.ts` - API istemcisi
- `src/lib/network/executor.ts` - Ağ komutlarının yürütülmesi
- `src/components/ui/FormInput.tsx` - Form input bileşeni
- `src/components/ui/AppErrorBoundary.tsx` - Uygulama hata sınırı
- `src/lib/network/core/` - CLI komut uygulamaları
- `src/lib/network/parser/` - CLI komut ayrıştırıcıları ve desenleri

### Harici Kaynaklar
- [React Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
- [Form Validation Best Practices](https://www.smashingmagazine.com/2022/09/inline-validation-web-forms-ux/)
- [Toast Notification UX](https://www.nngroup.com/articles/toast-notification-best-practices/)

---

## ❓ Sık Sorulan Sorular

### S: CLI komutlarını nereden başlamalıyım?
**C**: [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) - Ders 1'den başlayın.

### S: VLAN konfigürasyonu nasıl yapılır?
**C**: [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) - Ders 8-10'u okuyun.

### S: Yönlendirme protokollerini öğrenmek istiyorum
**C**: [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) - Ders 11-13'ü okuyun.

### S: Güvenlik komutları nelerdir?
**C**: [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) - Ders 14-16'yı okuyun.

### S: Kablosuz ağ nasıl kurulur?
**C**: [network/WIRELESS_CONFIGURATION_GUIDE.md](network/WIRELESS_CONFIGURATION_GUIDE.md) okuyun.

### S: Pratik senaryo istiyorum
**C**: [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) - Pratik Senaryolar bölümüne bakın.

### S: Sorun giderme yapacağım
**C**: [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md) - Sorun Giderme İpuçları bölümüne bakın.

### S: Nereden başlamalıyım?
**C**: [getting-started/USAGE.md](getting-started/USAGE.md) okuyun, sonra [cli/CLI_GUIDED_TUTORIAL.md](cli/CLI_GUIDED_TUTORIAL.md)'ye başlayın.

### S: Kod örneği istiyorum
**C**: [development/ERROR_HANDLING_GUIDE.md](development/ERROR_HANDLING_GUIDE.md)'de tam örnekler var.

### S: L3 anahtarlama nasıl çalışır?
**C**: [network/L3_SWITCH_CONFIGURATION.md](network/L3_SWITCH_CONFIGURATION.md) okuyun.

---

## ✅ Kontrol Listesi

- [x] CLI Rehberli Dersler oluşturuldu
- [x] CLI Komut Referansı oluşturuldu
- [x] Kullanım Kılavuzu hazırlandı
- [x] Hızlı referans oluşturuldu
- [x] Entegrasyon rehberi yazıldı
- [x] Hata kontrolü rehberi hazırlandı
- [x] Kablosuz ağ dokümantasyonu eklendi
- [x] L3 anahtarlama dokümantasyonu eklendi
- [x] Elektronik Tablo (Sheets) kurulumu eklendi
- [x] PC servisleri ve CLI servis komutları güncellendi
- [x] İndeks oluşturuldu
- [x] Oda Takip Sistemi dokümantasyonu eklendi
- [x] "Bana Öğret" rehberli dersleri eklendi
- [x] PC tabanlı arıza giderme desteği dokümante edildi
- [x] Otomatik komut yazdırma ve yeni pencere olayları belgelendi
- [x] Tüm Servisler Laboratuvarı dokümantasyonu eklendi
- [x] NAT/ACL/OSPF/EIGRP/HSRP/IPv6 dokümantasyonu eklendi
- [x] PNG 300 DPI Export dokümantasyonu eklendi
- [x] Sektörel Senaryolar, TTS, PDF Sertifikalar, IPv6 Master Lab eklendi
- [x] history.md değişiklik geçmişi oluşturuldu
- [x] PC CMD Komut Referansı eklendi
- [x] Paket Yakalama Paneli Kılavuzu eklendi
- [x] Topoloji Üretici Kılavuzu eklendi
- [x] BGP, VRRP, SPAN, IP Source Guard, EtherChannel eklendi
- [x] USAGE.md'ye mobil tap-tap bağlantı eklendi
- [x] SSH Tam Akışı docümante edildi
- [x] Subnetting Yardımcısı belgelendi
- [x] Örnek Laboratuvarlar eklendi
- [x] Modüler Yuva & Port İsimlendirme Ayrımı (v5.2) belgelendi
- [x] Router & Switch 3-Satırlı Port Çizim Düzeni (v5.2) belgelendi
- [x] L3 Switch Sabit Port Koruma & Modül Entegrasyonu (v5.2) güncellendi
- [x] Çevresel Ayarlar & UI Başlık Güncellemeleri (v5.2) eklendi
- [x] CodeQL Güvenlik Sertleştirmesi & Multi-Character Sanitization (v5.7.1) belgelendi
- [x] CLI EIGRP, OSPF & Donanım Komutları Tamamlama Paketi (v5.8.0) belgelendi
- [x] OSPF E2E Network Etkileri & CLI Terminal Otomatik Scroll (v5.9.0) belgelendi
- [x] Kapsamlı CLI Genişletme (Multicast, STP, IPSec, SNMPv3, BGP, CBAC, EEM, NETCONF) & Dokümantasyon Konsolidasyonu (v6.1.0) belgelendi
- [x] Etkileşimli Görev Düzeni, 1500 Satır Kural Uyumlaştırması & Simülasyon Kapsam Bildirimi (v6.2.0) belgelendi
- [x] Terminal Sağ Tık Yapıştırma, F2 Cihaz Yeniden Adlandırma & Arama Odaklanma (v6.2.1) belgelendi
- [x] Otomatik Kablo Bağlama, Console/RS-232 Eşleme, 19 Rehberli Ders, Protokol Detay Ağacı & Engellendi Rozeti (v6.3.0) belgelendi
- [x] Topoloji & Paket İnceleme Arama Temizleme Butonları, ESC Kısayolları, Terminal Temizleme Notu & Proje Sürümü Yükseltme (v6.4.0) belgelendi
- [x] Masaüstü (.exe / Tauri v2) Desteği, SVG İkon Paketi, Hibrit Export Mimarisi & Proje Sürümü Yükseltme (v6.5.0) belgelendi
- [x] Bütünsel Başarılarım Sistemi, Canlı Sınıf Öğrenci Takip Detayları & Proje Sürümü Yükseltme (v6.6.0) belgelendi
- [x] Davranış Regresyonu, 'no' Komut Matrisi, Fault Injection, Troubleshooting Modu & TAB Autocomplete (v6.7.1) belgelendi
- [x] Spline Kablo Çizimi, SDN Controller Engine, Multicast İyileştirmeleri & Performans CI (v6.8.0) belgelendi
- [x] Kapsamlı Uygulama Açık/Koyu Tema Senkronizasyonu & Türkçe Karakter Standartlaştırması (v6.8.1) belgelendi
- [x] SDN & Intent-Based Networking Controller, Multicast İletim Pipeline, StoryMode Test Paketi & Radix UI Restorasyonu (v6.9.0) belgelendi
- [x] Release Kontrol Listesi & Tek Kaynaktan Senkronizasyon Kılavuzu (`RELEASE_CHECKLIST.md`) eklendi
- [x] Klavye & Tuval Yardım Penceresi İçeriği (ShortcutsModal, F1/Shift+?) Tüm Yeni Kısayollar ve Komutlarla Güncellendi
- [x] Terminal Renk Temaları, Pedagojik CLI Rehberi, Canlı Port LED'leri, Parola Güvenliği & Kompakt Arayüz (v7.5.0) belgelendi
- [x] Çift Dilli Senkronizasyon (TR/ENG), Açık/Koyu Tema Kontrastı, Mobil/Responsive Uyumluluk (v7.6.0) belgelendi

---

*Tüm dokümantasyon dosyaları `doc/` klasöründe bulunur.*
