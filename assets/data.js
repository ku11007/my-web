/* =====================================================================
 * 共用数据与渲染逻辑（所有语言页面引用同一份 assets/data.js）
 * 后期扩充：
 *  1. 新增商品：在 PRODUCTS 追加一条，img 填 assets/ 下的本地图片文件名，cny 填人民币基准价；
 *  2. 文案按语言补 t.<lang>.n / s，缺失时按 en → zh-CN 回退；
 *  3. 新增语言：在 LOCALES 加一项（含 file 页面名），在 UI / PRODUCTS 补翻译，并在对应 CUR 加货币；
 *  4. 图片统一放 assets/ 文件夹，所有语言页面共用，路径相对 assets/。
 * ===================================================================== */

const EMAIL = '1125810347@qq.com';
const FALLBACK = ['en', 'zh-CN'];

/* 发货地区 → 语言 / 页面文件 / 货币 */
const LOCALES = [
  { code:'en',    file:'en.html',    name:'English',       market:'Nigeria · Ghana · Philippines · Singapore', cur:'USD' },
  { code:'zh-CN', file:'zh-CN.html', name:'简体中文',        market:'China',                                  cur:'CNY' },
  { code:'zh-TW', file:'zh-TW.html', name:'繁體中文',        market:'Taiwan · Hong Kong · Macau',             cur:'TWD' },
  { code:'ja',    file:'ja.html',    name:'日本語',          market:'Japan',                                  cur:'JPY' },
  { code:'ko',    file:'ko.html',    name:'한국어',         market:'Korea',                                  cur:'KRW' },
  { code:'vi',    file:'vi.html',    name:'Tiếng Việt',     market:'Vietnam',                                cur:'VND' },
  { code:'th',    file:'th.html',    name:'ไทย',           market:'Thailand',                               cur:'THB' },
  { code:'pt',    file:'pt-BR.html', name:'Português',     market:'Brazil',                                 cur:'BRL' },
  { code:'ru',    file:'ru.html',    name:'Русский',        market:'Kyrgyzstan · Tajikistan · Kazakhstan · Uzbekistan', cur:'RUB' },
  { code:'tr',    file:'tr.html',    name:'Türkçe',         market:'Türkiye',                                cur:'TRY' },
  { code:'ms',    file:'ms.html',    name:'Bahasa Melayu',  market:'Malaysia',                               cur:'MYR' },
  { code:'km',    file:'km.html',    name:'ខ្មែរ',          market:'Cambodia',                               cur:'KHR' }
];

/* 汇率表（1 CNY 兑目标货币，参考汇率，可定期更新）；d 为小数位数 */
const CUR = {
  CNY:  { sym:'¥',   code:'CNY', rate:1,    d:2 },
  USD:  { sym:'$',   code:'USD', rate:0.14, d:2 },
  TWD:  { sym:'NT$', code:'TWD', rate:4.5,  d:0 },
  JPY:  { sym:'¥',   code:'JPY', rate:21,   d:0 },
  KRW:  { sym:'₩',   code:'KRW', rate:195,  d:0 },
  VND:  { sym:'₫',   code:'VND', rate:3550, d:0 },
  THB:  { sym:'฿',   code:'THB', rate:5.0,  d:2 },
  BRL:  { sym:'R$',  code:'BRL', rate:0.78, d:2 },
  RUB:  { sym:'₽',   code:'RUB', rate:13.5, d:1 },
  TRY:  { sym:'₺',   code:'TRY', rate:4.7,  d:2 },
  MYR:  { sym:'RM',  code:'MYR', rate:0.65, d:2 },
  KHR:  { sym:'៛',   code:'KHR', rate:520,  d:0 }
};

/* 界面文案字典：UI[lang][key] */
const UI = {
  'en': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'Catalog', navPolicy:'Policy', navContact:'Contact', ctaInquiry:'Inquiry by Email',
    heroTag:'Made in China · Bulk Supply · OEM & ODM Supported',
    heroTitle:'Pet Supplies Wholesale Center<br>One-Stop Products for Dogs, Cats, Small & Reptile Pets',
    heroSub:'Pet food, litter & cleaning supplies, toys, home & travel products and reptile nutrition supplements, sourced from China. MOQ 10 pcs, tiered pricing by volume. Retailers, pet shops and e-commerce sellers worldwide are welcome.',
    heroBtn1:'Browse Catalog', heroBtn2:'Get Quote',
    trust1t:'Bulk Pricing', trust1s:'Tiered rates by volume', trust2t:'Private Label', trust2s:'Label & packaging custom', trust3t:'Worldwide Shipping', trust3s:'Express · Air · Sea freight', trust4t:'Made in China', trust4s:'Origin: China',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'Wholesale Catalog', productsSub:'Prices are auto-converted to your local currency at an indicative rate; final settlement per official quotation.',
    filterAll:'All', catFood:'Pet Food', catClean:'Cleaning Supplies', catToy:'Pet Toys', catHome:'Home Supplies', catOut:'Travel Supplies', catCare:'Nutrition & Care',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'Wholesale Policy', policySub:'MOQ 10 pcs · Tiered Pricing · Private Label & Custom Packaging',
    policy1t:'Flexible MOQ', policy1s:'10 pcs per order; mixed product items accepted; better unit price by larger volume.',
    policy2t:'Tiered Pricing', policy2s:'Larger order volume lowers the unit price; long-term partners enjoy special contract rates.',
    policy3t:'Private Label', policy3s:'Private labeling, packaging design and bundle combos for retail and online channels.',
    policy4t:'Export & Shipping', policy4s:'Export carton packing; express, air and sea freight available; export documentation supported.',
    contactTitle:'Contact Us · Get a Wholesale Quote', contactSub:'For catalog, price list, samples or custom cooperation, please email us with your category, quantity, destination country and contact info.',
    emailLabel:'Wholesale Email', hoursLabel:'Working Hours', hoursValue:'Mon–Sat 9:00–18:00 (UTC+8)', addrLabel:'Origin', addrValue:'Made in China · Export warehouse address on request',
    footerText:'© 2026 PawPro Pet Supplies Wholesale · Prices are indicative references in local currency; final terms per official quotation.'
  },
  'zh-CN': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'产品中心', navPolicy:'批发政策', navContact:'联系我们', ctaInquiry:'邮件询价',
    heroTag:'产地中国 · 批量供货 · 支持贴牌定制',
    heroTitle:'宠物用品批发中心<br>一站式配齐猫狗 · 小宠 · 爬宠好物',
    heroSub:'主营宠物主粮、清洁用品、玩具、居家出行用品及爬宠营养保健，产地中国。10 件起批，价格随单量阶梯下浮，欢迎全球零售商、宠物店、电商卖家洽谈合作。',
    heroBtn1:'浏览批发目录', heroBtn2:'获取报价单',
    trust1t:'量大价优', trust1s:'阶梯批量报价', trust2t:'贴牌定制', trust2s:'标签与包装定制', trust3t:'全球配送', trust3s:'快递 · 空运 · 海运', trust4t:'产地中国', trust4s:'产地：中国',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'批发产品目录', productsSub:'价格按参考汇率自动换算为当地货币，最终结算以正式报价单为准。',
    filterAll:'全部', catFood:'宠物主粮', catClean:'清洁用品', catToy:'宠物玩具', catHome:'居家用品', catOut:'出行用品', catCare:'营养保健',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'批发合作政策', policySub:'10 件起批 · 阶梯报价 · 贴牌与定制包装',
    policy1t:'起批灵活', policy1s:'每单 10 件起批，可混款拿货；单量越大单价越优。',
    policy2t:'阶梯报价', policy2s:'订单数量或金额越大单价越低，长期合作客户可享专属协议价。',
    policy3t:'贴牌定制', policy3s:'支持品牌贴标、包装设计定制与规格组合，适配门店与电商渠道。',
    policy4t:'出口配送', policy4s:'出口纸箱包装，支持快递、空运、海运，可提供出口单证。',
    contactTitle:'联系我们 · 获取批发报价', contactSub:'如需产品目录、报价单、样品申请或定制合作，请邮件注明意向品类、采购数量、目的国及联系方式。',
    emailLabel:'批发咨询邮箱', hoursLabel:'工作时间', hoursValue:'周一至周六 9:00–18:00（UTC+8）', addrLabel:'产地', addrValue:'产地中国 · 出口仓地址可按需提供',
    footerText:'© 2026 PawPro 宠物用品批发 · 价格为当地货币参考价，最终以正式报价单为准'
  },
  'zh-TW': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'產品中心', navPolicy:'批發政策', navContact:'聯繫我們', ctaInquiry:'郵件詢價',
    heroTag:'產地中國 · 批量供貨 · 支援貼牌定制',
    heroTitle:'寵物用品批發中心<br>一站式配齐貓狗 · 小寵 · 爬寵好物',
    heroSub:'主營寵物主糧、清潔用品、玩具、居家出行用品及爬寵營養保健，產地中國。10 件起批，價格隨單量階梯下浮，歡迎全球零售商、寵物店、電商賣家洽談合作。',
    heroBtn1:'瀏覽批發目錄', heroBtn2:'獲取報價單',
    trust1t:'量大價優', trust1s:'階梯批量報價', trust2t:'貼牌定制', trust2s:'標籤與包裝定制', trust3t:'全球配送', trust3s:'快遞 · 空運 · 海運', trust4t:'產地中國', trust4s:'產地：中國',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'批發產品目錄', productsSub:'價格按參考匯率自動換算為當地貨幣，最終結算以正式報價單為準。',
    filterAll:'全部', catFood:'寵物主糧', catClean:'清潔用品', catToy:'寵物玩具', catHome:'居家用品', catOut:'出行用品', catCare:'營養保健',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'批發合作政策', policySub:'10 件起批 · 階梯報價 · 貼牌與定制包裝',
    policy1t:'起批靈活', policy1s:'每單 10 件起批，可混款拿貨；單量越大單價越優。',
    policy2t:'階梯報價', policy2s:'訂單數量或金額越大單價越低，長期合作客戶可享專屬協議價。',
    policy3t:'貼牌定制', policy3s:'支援品牌貼標、包裝設計定制與規格組合，適配門店與電商渠道。',
    policy4t:'出口配送', policy4s:'出口紙箱包裝，支援快遞、空運、海運，可提供出口單證。',
    contactTitle:'聯繫我們 · 獲取批發報價', contactSub:'如需產品目錄、報價單、樣品申請或定制合作，請郵件註明意向品類、採購數量、目的國及聯繫方式。',
    emailLabel:'批發諮詢郵箱', hoursLabel:'工作時間', hoursValue:'週一至週六 9:00–18:00（UTC+8）', addrLabel:'產地', addrValue:'產地中國 · 出口倉地址可按需提供',
    footerText:'© 2026 PawPro 寵物用品批發 · 價格為當地貨幣參考價，最終以正式報價單為準'
  },
  'ja': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'商品カタログ', navPolicy:'卸売政策', navContact:'お問合せ', ctaInquiry:'メール問合せ',
    heroTag:'中国産 · 卸売供給 · OEM対応可',
    heroTitle:'ペット用品卸売センター<br>犬・猫・小動物・爬虫類用品をワンストップで',
    heroSub:'ペットフード、トイレ砂・清掃用品、おもちゃ、室内・外出用品、爬虫類用栄養補助食品。中国産。最小ロット10点、数量による段階価格。世界中の小売店・ペットショップ・EC事業者を歓迎します。',
    heroBtn1:'卸売カタログ', heroBtn2:'見積を取得',
    trust1t:'卸売価格', trust1s:'数量別段階価格', trust2t:'OEM対応', trust2s:'ラベル・包装カスタム', trust3t:'世界配送', trust3s:'宅配・空輸・船便', trust4t:'中国産', trust4s:'原産地：中国',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'卸売商品カタログ', productsSub:'価格は参考レートで現地通貨に自動換算されます。最終決済は正式見積書によります。',
    filterAll:'すべて', catFood:'ペットフード', catClean:'清掃用品', catToy:'おもちゃ', catHome:'室内用品', catOut:'外出用品', catCare:'栄養ケア',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'卸売取引ポリシー', policySub:'最小ロット10点 · 段階価格 · ラベル・包装カスタム',
    policy1t:'柔軟なロット', policy1s:'1注文10点から、混合モデル可。数量が多いほど単価優遇。',
    policy2t:'段階価格', policy2s:'数量・金額に応じ単価低下。長期取引先には専用契約価格。',
    policy3t:'ラベル定制', policy3s:'貼りラベル・包装デザイン・セット組み合わせに対応。店舗・EC向け。',
    policy4t:'輸出配送', policy4s:'輸出段ボール梱包。宅配・空輸・船便対応。輸出書類もサポート。',
    contactTitle:'お問合せ · 卸売見積取得', contactSub:'カタログ・見積書・サンプル・カスタム合作はメールにて。品目・数量・仕向国・連絡先をご明記ください。',
    emailLabel:'卸売問合せ', hoursLabel:'営業時間', hoursValue:'月–土 9:00–18:00（UTC+8）', addrLabel:'原産地', addrValue:'中国産 · 輸出倉庫住所はご要望に応じて記載',
    footerText:'© 2026 PawPro ペット用品卸売 · 価格は現地通貨の参考値です。正式見積書を優先します。'
  },
  'ko': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'상품 카탈로그', navPolicy:'도매 정책', navContact:'문의하기', ctaInquiry:'이메일 문의',
    heroTag:'중국 산 · 도매 공급 · OEM 맞춤 가능',
    heroTitle:'반려동물 용품 도매 센터<br>강아지·고양이·소동물·파충류 용품 원스톱',
    heroSub:'반려동물 사료, 모래·청소 용품, 장난감, 실내·외출 용품, 파충류 영양 보충제. 중국 산. MOQ 10개, 수량별 계단 가격. 전 세계 소매점·펫샵·이커머스 셀러 환영합니다.',
    heroBtn1:'카탈로그 보기', heroBtn2:'견적 받기',
    trust1t:'도매 가격', trust1s:'수량별 계단 할인', trust2t:'맞춤 OEM', trust2s:'라벨·포장 맞춤', trust3t:'전 세계 배송', trust3s:'특송·항공·해운', trust4t:'중국 산', trust4s:'원산지: 중국',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'도매 상품 카탈로그', productsSub:'가격은 기준 환율에 따라 현지 통화로 자동 환산됩니다. 최종 결제는 공식 견적 기준입니다.',
    filterAll:'전체', catFood:'반려동물 사료', catClean:'청소 용품', catToy:'장난감', catHome:'실내 용품', catOut:'외출 용품', catCare:'영양 케어',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'도매 협력 정책', policySub:'MOQ 10개 · 계단 가격 · 민간 라벨·포장 맞춤',
    policy1t:'유연한 MOQ', policy1s:'주문당 10개부터, 혼합 구성 가능. 수량 많을수록 단가 우대.',
    policy2t:'계단 가격', policy2s:'주문량이 클수록 단가 인하. 장기 거래처 전용 계약가 제공.',
    policy3t:'라벨 맞춤', policy3s:'라벨 부착·포장 디자인·세트 구성 가능. 매장·온라인 채널 대응.',
    policy4t:'수출 배송', policy4s:'수출 골판지 포장. 특송·항공·해운 가능. 수출 서류 지원.',
    contactTitle:'문의하기 · 도매 견적 받기', contactSub:'카탈로그, 견적서, 샘플, 맞춤 협력은 이메일로. 품목·수량·목적국·연락처를 기재해 주세요.',
    emailLabel:'도매 이메일', hoursLabel:'영업 시간', hoursValue:'월–토 9:00–18:00 (UTC+8)', addrLabel:'원산지', addrValue:'중국 산 · 수출 창고 주소는 요청 시 제공',
    footerText:'© 2026 PawPro 반려동물 용품 도매 · 가격은 현지 통화 참고가이며 최종 견적서 기준입니다.'
  },
  'vi': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'Danh mục', navPolicy:'Chính sách', navContact:'Liên hệ', ctaInquiry:'Hỏi email',
    heroTag:'Xuất xứ Trung Quốc · Cung cấp sỉ · Hỗ trợ OEM',
    heroTitle:'Trung tâm sỉ vật dụng thú cưng<br>Sản phẩm cho chó, mèo, thú nhỏ và bò sát',
    heroSub:'Thức ăn, cát & vệ sinh, đồ chơi, đồ dùng nhà & dắt đi, thực phẩm bổ sung bò sát, xuất xứ Trung Quốc. MOQ 10 chiếc, giá bậc thang theo số lượng. Chào đón nhà bán lẻ, cửa hàng và sàn TMĐT toàn cầu.',
    heroBtn1:'Xem danh mục', heroBtn2:'Nhận báo giá',
    trust1t:'Giá sỉ tốt', trust1s:'Báo giá bậc thang', trust2t:'Nhãn riêng', trust2s:'Nhãn & bao bì tùy chỉnh', trust3t:'Giao toàn cầu', trust3s:'Chuyển phát · Hàng không · Đường biển', trust4t:'Xuất xứ TQ', trust4s:'Xuất xứ: Trung Quốc',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'Danh mục sỉ', productsSub:'Giá tự quy đổi sang tiền tệ địa phương theo tỷ lệ tham khảo; cuối cùng theo báo giá chính thức.',
    filterAll:'Tất cả', catFood:'Thức ăn thú cưng', catClean:'Vật dụng vệ sinh', catToy:'Đồ chơi', catHome:'Đồ dùng nhà cửa', catOut:'Vật dụng dắt đi', catCare:'Dinh dưỡng & Chăm sóc',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'Chính sách sỉ', policySub:'MOQ 10 chiếc · Giá bậc thang · Nhãn riêng & bao bì tùy chỉnh',
    policy1t:'MOQ linh hoạt', policy1s:'Mỗi đơn từ 10 chiếc, được ghép mẫu; số lượng lớn giá tốt hơn.',
    policy2t:'Giá bậc thang', policy2s:'Đơn càng lớn giá càng thấp; đối tác lâu dài có giá thỏa thuận riêng.',
    policy3t:'Nhãn riêng', policy3s:'Dán nhãn, thiết kế bao bì, ghép combo cho cửa hàng và kênh online.',
    policy4t:'Xuất khẩu & vận chuyển', policy4s:'Đóng thùng xuất khẩu; chuyển phát, hàng không, đường biển; hỗ trợ hồ sơ xuất khẩu.',
    contactTitle:'Liên hệ · Báo giá sỉ', contactSub:'Về danh mục, báo giá, mẫu hàng hoặc hợp tác tùy chỉnh, vui lòng email kèm loại hàng, số lượng, quốc gia nhận và liên hệ.',
    emailLabel:'Email sỉ', hoursLabel:'Giờ làm việc', hoursValue:'Thứ 2–7 9:00–18:00 (UTC+8)', addrLabel:'Xuất xứ', addrValue:'Made in China · Địa chỉ kho xuất khẩu theo yêu cầu',
    footerText:'© 2026 PawPro Sỉ vật dụng thú cưng · Giá là tham khảo tiền địa phương, báo giá chính thức là căn cứ cuối cùng.'
  },
  'th': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'รายการสินค้า', navPolicy:'นโยบาย', navContact:'ติดต่อ', ctaInquiry:'สอบถามอีเมล',
    heroTag:'ผลิตในจีน · ขายส่ง · รองรับ OEM',
    heroTitle:'ศูนย์ขายส่งอุปกรณ์สัตว์เลี้ยง<br>สินค้าสำหรับหมา แมว สัตว์เล็ก และสัตว์เลื้อยคลาน',
    heroSub:'อาหาร ทรายแมวและทำความสะอาด ของเล่น ของใช้ในบ้านและพาไปข้างนอก อาหารเสริมสัตว์เลื้อยคลาน ผลิตในจีน MOQ 10 ชิ้น ราคาขั้นบันไดตามปริมาณ',
    heroBtn1:'ดูรายการสินค้า', heroBtn2:'รับใบเสนอราคา',
    trust1t:'ราคาส่งดี', trust1s:'ราคาขั้นบันได', trust2t:'ฉลากส่วนตัว', trust2s:'ฉลากและบรรจุภัณฑ์แบบกำหนด', trust3t:'จัดส่งทั่วโลก', trust3s:'ด่วน · ทางอากาศ · ทางทะเล', trust4t:'ผลิตในจีน', trust4s:'แหล่งผลิต: จีน',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'รายการสินค้าขายส่ง', productsSub:'ราคาแปลงเป็นเงินท้องถิ่นตามอัตราอ้างอิง สรุปยอดตามใบเสนอราคาทางการ',
    filterAll:'ทั้งหมด', catFood:'อาหารสัตว์เลี้ยง', catClean:'อุปกรณ์ทำความสะอาด', catToy:'ของเล่น', catHome:'ของใช้ในบ้าน', catOut:'ของใช้ข้างนอก', catCare:'โภชนาการและดูแล',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'นโยบายขายส่ง', policySub:'MOQ 10 ชิ้น · ราคาขั้นบันได · ฉลากและบรรจุภัณฑ์แบบกำหนด',
    policy1t:'MOQ ยืดหยุ่น', policy1s:'แต่ละคำสั่งเริ่ม 10 ชิ้น ผสมรุ่นได้ ยิ่งปริมาณมากราคายิ่งดี',
    policy2t:'ราคาขั้นบันได', policy2s:'ปริมาณมากขึ้นราคาต่อหน่วยลดลง คู่ค้าระยะยาวมีราคาสัญญาพิเศษ',
    policy3t:'ฉลากส่วนตัว', policy3s:'ติดฉลาก ออกแบบบรรจุภัณฑ์ จับเซ็ตสำหรับร้านค้าและช่องทางออนไลน์',
    policy4t:'ส่งออกและขนส่ง', policy4s:'บรรจุกล่องส่งออก ด่วน ทางอากาศ ทางทะเล พร้อมเอกสารส่งออก',
    contactTitle:'ติดต่อเรา · ขอใบเสนอราคาส่ง', contactSub:'สำหรับแคตตาล็อก ใบเสนอราคา ตัวอย่าง หรือความร่วมมือแบบกำหนด กรุณาอีเมลระบุหมวดสินค้า ปริมาณ ประเทศปลายทางและช่องทางติดต่อ',
    emailLabel:'อีเมลขายส่ง', hoursLabel:'เวลาทำงาน', hoursValue:'จ–ส 9:00–18:00 (UTC+8)', addrLabel:'แหล่งผลิต', addrValue:'ผลิตในจีน · ที่อยู่คลังส่งออกตามคำขอ',
    footerText:'© 2026 PawPro ขายส่งอุปกรณ์สัตว์เลี้ยง ราคาเป็นอ้างอิงเงินท้องถิ่น สุดท้ายตามใบเสนอราคาทางการ'
  },
  'pt': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'Catálogo', navPolicy:'Política', navContact:'Contato', ctaInquiry:'Consultar',
    heroTag:'Fabricado na China · Atacado · OEM suportado',
    heroTitle:'Atacado de Suprimentos para Pets<br>Produtos para cães, gatos, pequenos e répteis',
    heroSub:'Ração, areia e limpeza, brinquedos, itens de casa e passeio, suplementos de répteis, origem China. MOQ 10 peças, preço escalonado por volume. Varejistas, pet shops e lojas online do mundo inteiro são bem-vindos.',
    heroBtn1:'Ver Catálogo', heroBtn2:'Pedir Cotação',
    trust1t:'Melhor preço', trust1s:'Tarifas escalonadas', trust2t:'Private Label', trust2s:'Rótulo e embalagem custom', trust3t:'Envio mundial', trust3s:'Expresso · Aéreo · Marítimo', trust4t:'Feito na China', trust4s:'Origem: China',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'Catálogo de Atacado', productsSub:'Preços convertidos automaticamente à moeda local pela taxa indicativa; fechamento pela cotação oficial.',
    filterAll:'Todos', catFood:'Ração para pets', catClean:'Produtos de Limpeza', catToy:'Brinquedos', catHome:'Itens de Casa', catOut:'Itens de Passeio', catCare:'Nutrição e Cuidados',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'Política de Atacado', policySub:'MOQ 10 peças · Preço escalonado · Private Label e embalagem',
    policy1t:'MOQ flexível', policy1s:'10 peças por pedido, mistura de itens aceita; preço melhor com maior volume.',
    policy2t:'Preço escalonado', policy2s:'Quanto maior o pedido, menor o preço; parceiros de longo prazo têm taxa especial.',
    policy3t:'Private Label', policy3s:'Rótulo, design de embalagem e combos para lojas e canais online.',
    policy4t:'Exportação e envio', policy4s:'Embalagem de exportação; expresso, aéreo e marítimo; documentação de exportação.',
    contactTitle:'Contato · Cotação de Atacado', contactSub:'Para catálogo, tabela, amostras ou cooperação, envie email com categoria, quantidade, país de destino e contato.',
    emailLabel:'Email de atacado', hoursLabel:'Horário', hoursValue:'Seg–Sáb 9:00–18:00 (UTC+8)', addrLabel:'Origem', addrValue:'Feito na China · Endereço do depósito de exportação sob pedido',
    footerText:'© 2026 PawPro Atacado de Suprimentos para Pets · Preços de referência em moeda local; cotação oficial prevalece.'
  },
  'ru': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'Каталог', navPolicy:'Условия', navContact:'Контакты', ctaInquiry:'Запрос',
    heroTag:'Произведено в Китае · Оптовые поставки · OEM',
    heroTitle:'Оптовый центр товаров для питомцев<br>Товары для собак, кошек, грызунов и рептилий',
    heroSub:'Корм, наполнитель и уборка, игрушки, товары для дома и прогулок, добавки рептилий, производство Китай. MOQ 10 шт., ступенчатые цены по объёму. Рады ритейлу, зоомагазинам и продавцам онлайн по всему миру.',
    heroBtn1:'Каталог оптом', heroBtn2:'Запросить прайс',
    trust1t:'Оптовая цена', trust1s:'Ступенчатые расценки', trust2t:'Своя марка', trust2s:'Этикетка и упаковка', trust3t:'Доставка по миру', trust3s:'Экспресс · Авиа · Море', trust4t:'Сделано в Китае', trust4s:'Происхождение: Китай',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'Оптовый каталог', productsSub:'Цены автоматически пересчитаны в местную валюту по ориентировочному курсу; итог по официальному прайсу.',
    filterAll:'Все', catFood:'Корм для питомцев', catClean:'Средства уборки', catToy:'Игрушки', catHome:'Товары для дома', catOut:'Товары для прогулок', catCare:'Питание и уход',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'Оптовые условия', policySub:'MOQ 10 шт. · Ступенчатые цены · Своя марка и упаковка',
    policy1t:'Гибкий MOQ', policy1s:'От 10 шт. на заказ, смешанные позиции; выгоднее при большом объёме.',
    policy2t:'Ступенчатые цены', policy2s:'Больше объём — ниже цена; постоянным партнёрам особые договорные ставки.',
    policy3t:'Своя марка', policy3s:'Брендирование, дизайн упаковки и наборы для магазинов и онлайн-каналов.',
    policy4t:'Экспорт и доставка', policy4s:'Экспортная упаковка; экспресс, авиа, море; поддержка экспортных документов.',
    contactTitle:'Контакты · Оптовая заявка', contactSub:'По каталогу, прайсу, образцам или сотрудничеству пишите на email с категорией, количеством, страной доставки и контактами.',
    emailLabel:'Оптовый email', hoursLabel:'Часы работы', hoursValue:'Пн–Сб 9:00–18:00 (UTC+8)', addrLabel:'Происхождение', addrValue:'Сделано в Китае · Адрес экспортного склада по запросу',
    footerText:'© 2026 PawPro оптовые товары для питомцев · Цены ориентировочные в местной валюте; окончательный прайс.'
  },
  'tr': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'Katalog', navPolicy:'Politika', navContact:'İletişim', ctaInquiry:'Soru',
    heroTag:'Çin Malı · Toptan Tedarik · OEM destekli',
    heroTitle:'Evcil Hayvan Malzemeleri Toptan Merkezi<br>Köpek, kedi, küçük ve sürüngen ürünleri',
    heroSub:'Mama, kedi kumu ve temizlik, oyuncak, ev ve gezi ürünleri, sürüngen takviyeleri, menşei Çin. MOQ 10 adet, hacme göre kademeli fiyat. Dünya genelinde perakende, pet shop ve e-ticaret satıcıları davetlidir.',
    heroBtn1:'Kataloğa Bak', heroBtn2:'Teklif Al',
    trust1t:'Toptan iyi fiyat', trust1s:'Kademeli tarifeler', trust2t:'Özel etiket', trust2s:'Etiket ve ambalaj', trust3t:'Dünya çapında', trust3s:'Ekspres · Hava · Deniz', trust4t:'Çin Malı', trust4s:'Menşei: Çin',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'Toptan Katalog', productsSub:'Fiyatlar gösterge kurla yerel para birimine çevrilir; nihai hesap resmi teklife göredir.',
    filterAll:'Tümü', catFood:'Evcil Maması', catClean:'Temizlik Malzemeleri', catToy:'Oyuncak', catHome:'Ev Ürünleri', catOut:'Gezi Ürünleri', catCare:'Beslenme ve Bakım',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'Toptan Politikası', policySub:'MOQ 10 adet · Kademeli fiyat · Özel etiket ve ambalaj',
    policy1t:'Esnek MOQ', policy1s:'Sipariş başına 10 adet, karışık ürün kabul; büyük hacimde daha iyi fiyat.',
    policy2t:'Kademeli fiyat', policy2s:'Sipariş büyüdükçe fiyat düşer; uzun vadeli partnerlere özel sözleşme fiyatı.',
    policy3t:'Özel etiket', policy3s:'Etiket, ambalaj tasarımı ve set kombinleri; mağaza ve online kanallar için.',
    policy4t:'İhracat ve sevkiyat', policy4s:'İhracat kolisi; ekspres, hava, deniz; ihracat belgeleri desteği.',
    contactTitle:'İletişim · Toptan Teklif', contactSub:'Katalog, fiyat listesi, numune veya işbirliği için kategori, miktar, varış ülkesi ve iletişim bilginizle email atın.',
    emailLabel:'Toptan email', hoursLabel:'Çalışma saatleri', hoursValue:'Pzt–Cmt 9:00–18:00 (UTC+8)', addrLabel:'Menşei', addrValue:'Çin Malı · İhracat deposu adresi talep üzerine',
    footerText:'© 2026 PawPro Evcil Hayvan Malzemeleri Toptan · Fiyatlar yerel para biriminde referanstır, resmi teklif esas alınır.'
  },
  'ms': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'Katalog', navPolicy:'Dasar', navContact:'Hubungi', ctaInquiry:'Tanya',
    heroTag:'Buatan China · Pembekal borong · OEM disokong',
    heroTitle:'Pusat Borong Bekalan Haiwan Peliharaan<br>Produk untuk anjing, kucing, haiwan kecil dan reptilia',
    heroSub:'Makanan, pasir dan pembersihan, mainan, produk rumah & keluar, suplemen reptilia, asal China. MOQ 10 keping, harga berperingkat mengikut jumlah. Pengguna runcit, kedai haiwan dan penjual e-dagang seluruh dunia dialu-alukan.',
    heroBtn1:'Lihat Katalog', heroBtn2:'Minta Sebut Harga',
    trust1t:'Harga borong baik', trust1s:'Kadar berperingkat', trust2t:'Private label', trust2s:'Label & pembungkusan', trust3t:'Penghantaran global', trust3s:'Ekspres · Udara · Laut', trust4t:'Buatan China', trust4s:'Asal: China',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'Katalog Borong', productsSub:'Harga ditukar automatik ke mata wang tempatan mengikut kadar rujukan; penyelesaian mengikut sebut harga rasmi.',
    filterAll:'Semua', catFood:'Makanan haiwan', catClean:'Bekalan Pembersihan', catToy:'Mainan', catHome:'Produk Rumah', catOut:'Produk Keluar', catCare:'Pemakanan & Penjagaan',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'Dasar Borong', policySub:'MOQ 10 keping · Harga berperingkat · Private label & pembungkusan',
    policy1t:'MOQ fleksibel', policy1s:'10 keping setiap pesanan, campuran item diterima; harga lebih baik dengan jumlah besar.',
    policy2t:'Harga berperingkat', policy2s:'Lebih besar pesanan, lebih rendah harga; rakan lama dapat kadar kontrak istimewa.',
    policy3t:'Private label', policy3s:'Pelabelan, reka bentuk pembungkusan dan kombinasi set untuk kedai dan saluran online.',
    policy4t:'Eksport & penghantaran', policy4s:'Kotak eksport; ekspres, udara, laut; dokumen eksport disokong.',
    contactTitle:'Hubungi Kami · Sebut Harga Borong', contactSub:'Untuk katalog, senarai harga, sampel atau kerjasama, email dengan kategori, kuantiti, negara destinasi dan maklumat hubungan.',
    emailLabel:'Email borong', hoursLabel:'Waktu bekerja', hoursValue:'Isn–Sab 9:00–18:00 (UTC+8)', addrLabel:'Asal', addrValue:'Buatan China · Alamat gudang eksport atas permintaan',
    footerText:'© 2026 PawPro Borong Bekalan Haiwan Peliharaan · Harga rujukan mata wang tempatan; sebut harga rasmi menentukan.'
  },
  'km': {
    brandEn:'PET SUPPLIES WHOLESALE', navProducts:'កាតាឡុក', navPolicy:'គោលការណ៍', navContact:'ទំនាក់ទំនង', ctaInquiry:'សួរអ៊ីមែល',
    heroTag:'ផលិតនៅចិន · លក់ដុំ · គាំទ្រ OEM',
    heroTitle:'មជ្ឈមណ្ឌលលក់ដុំផ្គត់ផ្គង់សត្វចិញ្ចឹម<br>ផលិតផលសម្រាប់ឆ្កែ ឆ្មា សត្វតូច និងល្មូន',
    heroSub:'អាហារ ខ្សាច់ និងសម្អាត ប្រដាប់លេង ផលិតផលផ្ទះ និងដើរក្រៅ ថ្នាំបន្ថែមល្មូន ផលិតនៅចិន MOQ 10 គ្រឿង តម្លៃជាជំហានតាមបរិមាណ',
    heroBtn1:'មើលកាតាឡុក', heroBtn2:'ស្នើសម្រង់តម្លៃ',
    trust1t:'តម្លៃដុំល្អ', trust1s:'អត្រាជាជំហាន', trust2t:'ស្លាកឯកឯង', trust2s:'ស្លាក & កញ្ចប់', trust3t:'ដឹកជញ្ជូនពិភពលោក', trust3s:'រហ័ស · តាមអាកាស · តាមសមុទ្រ', trust4t:'ផលិតនៅចិន', trust4s:'ដើមកំណើត: ចិន',
    kickerProducts:'WHOLESALE CATALOG', productsTitle:'កាតាឡុកលក់ដុំ', productsSub:'តម្លៃបម្លែងដោយស្វ័យប្រវត្តិជារូបិយប័ណ្ណក្នុងស្រុកតាមអត្រាយោង សម្រេចតាមសម្រង់តម្លៃផ្លូវការ',
    filterAll:'ទាំងអស់', catFood:'អាហារសត្វ', catClean:'សម្អាត', catToy:'ប្រដាប់លេង', catHome:'របស់ប្រើផ្ទះ', catOut:'របស់ដើរក្រៅ', catCare:'អាហារបំប៉ន និងថែទាំ',
    kickerPolicy:'WHOLESALE POLICY', policyTitle:'គោលការណ៍លក់ដុំ', policySub:'MOQ 10 គ្រឿង · តម្លៃជាជំហាន · ស្លាកឯកឯង និងកញ្ចប់',
    policy1t:'MOQ យឺតយ៉ាវ', policy1s:'មួយកម្មង់ចាប់ពី 10 គ្រឿង លាយម៉ូដែលបាន; បរិមាណច្រើនតម្លៃល្អជាង',
    policy2t:'តម្លៃជាជំហាន', policy2s:'កម្មង់ធំជាង តម្លៃទាបជាង; ដៃគូយូរអង្វែងមានតម្លៃកិច្ចសន្យាពិសេស',
    policy3t:'ស្លាកឯកឯង', policy3s:'ដាក់ស្លាក រចនាកញ្ចប់ និងឈុតសម្រាប់ហាង និងឆានែលអនឡាញ',
    policy4t:'នាំចេញ និងដឹកជញ្ជូន', policy4s:'កេសនាំចេញ; រហ័ស តាមអាកាស តាមសមុទ្រ; ឯកសារនាំចេញ',
    contactTitle:'ទាក់ទងយើង · ស្នើសម្រង់តម្លៃដុំ', contactSub:'សម្រាប់កាតាឡុក តារាងតម្លៃ សំណាក ឬកិច្ចសហប្រតិបត្តិការ សូមអ៊ីមែលបញ្ជាក់ប្រភេទ ចំនួន ប្រទេសគោលដៅ និងទំនាក់ទំនង',
    emailLabel:'អ៊ីមែលលក់ដុំ', hoursLabel:'ម៉ោងធ្វើការ', hoursValue:'ច–ស 9:00–18:00 (UTC+8)', addrLabel:'ដើមកំណើត', addrValue:'ផលិតនៅចិន · អាសយដ្ឋានឃ្លាំងនាំចេញតាមតម្រូវការ',
    footerText:'© 2026 PawPro លក់ដុំផ្គត់ផ្គង់សត្វចិញ្ចឹម · តម្លៃជាយោងរូបិយប័ណ្ណក្នុងស្រុក សម្រង់តម្លៃផ្លូវការជាចុងក្រោយ'
  }
};

/* ===== 商品数据（基准价为人民币 CNY；图片统一在 assets/ 文件夹；t 内按语言补翻译，缺省回退 en → zh-CN） ===== */
const PRODUCTS = [
  {
    id:1, cat:'food', img:'assets/dogfood.jpg', cny:58, unit:'bag',
    t:{
      'en':{n:'Adult Dog Dry Food 10kg/bag', s:'Beef & Chicken Blend · All Breeds · Balanced Formula'},
      'zh-CN':{n:'成犬全价干粮 10kg/袋', s:'牛肉鸡肉双拼 · 全犬种通用 · 均衡营养配方'},
      'zh-TW':{n:'成犬全價乾糧 10kg/袋', s:'牛肉雞肉雙拼 · 全犬種通用 · 均衡營養配方'},
      'ja':{n:'成犬ドライフード 10kg/袋', s:'ビーフ&チキン · 全犬種対応 · バランス栄養'},
      'ko':{n:'성견 건사료 10kg/봉지', s:'비프·치킨 블렌드 · 전 견종 · 균형 영양'},
      'vi':{n:'Thức ăn khô cho chó 10kg/túi', s:'Thịt bò & gà · Mọi giống · Cân bằng dinh dưỡng'},
      'th':{n:'อาหารเม็ดสุนัขโต 10kg/ถุง', s:'เนื้อวัว & ไก่ ทุกพันธุ์ สูตรสมดุล'},
      'pt':{n:'Ração seca para cães adultos 10kg/saco', s:'Carne & frango · Todas as raças · Fórmula balanceada'},
      'ru':{n:'Сухой корм для взрослых собак 10kg/мешок', s:'Говядина и курица · Все породы · Сбалансированно'},
      'tr':{n:'Yetişkin köpek kuru mama 10kg/çuval', s:'Dana & tavuk · Tüm ırklar · Dengeli formül'},
      'ms':{n:'Makanan kering anjing dewasa 10kg/beg', s:'Daging & ayam · Semua baka · Formula seimbang'},
      'km':{n:'អាហារស្ងួតឆ្កែពេញវ័យ 10kg/ថង់', s:'សាច់គោ & សាច់មាន់ គ្រប់ពូជ រូបមន្តស្មើ'}
    }
  },
  {
    id:2, cat:'food', img:'assets/catfood.jpg', cny:12.8, unit:'bag',
    t:{
      'en':{n:'Fresh Meat Cat Food 500g/bag', s:'Goat Milk & Squab · Kitten & Adult · All Life Stages'},
      'zh-CN':{n:'鲜肉全价猫粮 500g/袋', s:'羊奶鲜乳鸽配方 · 幼猫成猫通用 · 全阶段'},
      'zh-TW':{n:'鮮肉全價貓糧 500g/袋', s:'羊奶鮮乳鴿配方 · 幼貓成貓通用 · 全階段'},
      'ja':{n:'生肉キャットフード 500g/袋', s:'ヤギ乳&鳩 · 子猫・成猫 · 全成長段階'},
      'ko':{n:'신선육 고양이 사료 500g/봉지', s:'산양유·비둘기 · 새끼·성묘 · 전 단계'},
      'vi':{n:'Thức ăn mèo thịt tươi 500g/túi', s:'Sữa dê & chim bồ câu · Mèo con & trưởng thành'},
      'th':{n:'อาหารแมวเนื้อสด 500g/ถุง', s:'นมแพะ & นกพิราบ ลูกแมว & แมวโต'},
      'pt':{n:'Ração de gato carne fresca 500g/saco', s:'Leite de cabra · Filhote e adulto · Todas fases'},
      'ru':{n:'Корм для кошек свежее мясо 500g/пак', s:'Козье молоко · Котята и взрослые · Все стадии'},
      'tr':{n:'Taze etli kedi maması 500g/poşet', s:'Keçi sütü · Yavru & yetişkin · Tüm dönemler'},
      'ms':{n:'Makanan kucing daging segar 500g/beg', s:'Susu kambing · Anak & dewasa · Semua peringkat'},
      'km':{n:'អាហារឆ្មាសាច់ស្រស់ 500g/ថង់', s:'ទឹកដោះគោពពែ កូនឆ្មា & ឆ្មាធំ គ្រប់ដំណាក់កាល'}
    }
  },
  {
    id:3, cat:'clean', img:'assets/catlitter.jpg', cny:16.5, unit:'bag',
    t:{
      'en':{n:'Bentonite Cat Litter 10L/bag', s:'Fast Clumping · Low Dust · Odor Control · Multi-scent'},
      'zh-CN':{n:'膨润土猫砂 10L/袋', s:'快速结团 · 低尘除臭 · 多香型可选'},
      'zh-TW':{n:'膨潤土貓砂 10L/袋', s:'快速結團 · 低塵除臭 · 多香型可選'},
      'ja':{n:'ベントナイト猫砂 10L/袋', s:'固まり速い · 低粉塵脱臭 · 香り多数'},
      'ko':{n:'벤토나이트 고양이 모래 10L/봉지', s:'빠른 뭉침 · 저먼지 · 냄새 제거 · 다향'},
      'vi':{n:'Cát vệ sinh bentonite 10L/túi', s:'Vón nhanh · Ít bụi · Khử mùi · Nhiều hương'},
      'th':{n:'ทรายแมวเบนโทไนต์ 10L/ถุง', s:'จับตัวเร็ว ฝุ่นน้อย ดับกลิ่น หลายกลิ่น'},
      'pt':{n:'Areia bentonita para gatos 10L/saco', s:'Agrupa rápido · Pouco pó · Anti-odor · Vários aromas'},
      'ru':{n:'Бентонитовый наполнитель 10L/мешок', s:'Быстрый комок · Малая пыль · Удаление запаха'},
      'tr':{n:'Bentonit kedi kumu 10L/çanta', s:'Hızlı topak · Toz az · Koku kontrol · Çeşitli koku'},
      'ms':{n:'Pasir bentonit kucing 10L/beg', s:'Gumpal cepat · Rendah habuk · Kawal bau · Pelangi'},
      'km':{n:'ខ្សាច់ឆ្មាប៊េនតូណៃ 10L/ថង់', s:'ចាប់ជាដុំរហ័ស ធូលីតិច កំចាត់ក្លិន ច្រើនក្លិន'}
    }
  },
  {
    id:4, cat:'toy', img:'assets/toyball.jpg', cny:6.2, unit:'pack',
    t:{
      'en':{n:'Durable Chew Rubber Ball (2-pack)', s:'Bounce Rubber · Dental Cleaning · For Small/Medium Dogs'},
      'zh-CN':{n:'耐咬磨牙橡胶球（2只装）', s:'弹力橡胶 · 齿纹洁齿 · 中小型犬自嗨解闷'},
      'zh-TW':{n:'耐咬磨牙橡膠球（2隻裝）', s:'彈力橡膠 · 潔齒磨牙 · 中小型犬自嗨解悶'},
      'ja':{n:'かじりゴムボール 2個セット', s:'弾性ゴム · 歯磨き · 中小型犬向け'},
      'ko':{n:'내구성 고무 공 2개 세트', s:'탄력 고무 · 치석 관리 · 중소형犬'},
      'vi':{n:'Bóng cao su nhai bền (2 quả)', s:'Cao su đàn hồi · Vệ sinh răng · Chó nhỏ/ vừa'},
      'th':{n:'ลูกบอลยางเคี้ยวทน (2 ลูก)', s:'ยางยืด ทำความสะอาดฟัน สุนัขเล็ก-กลาง'},
      'pt':{n:'Bola de borracha mastigável (2 un.)', s:'Borracha elástica · Dental · Cães pequenos/médios'},
      'ru':{n:'Резиновый мяч для жевания (2 шт.)', s:'Упругая резина · Чистка зубов · Мелкие/средние собаки'},
      'tr':{n:'Dayanıklı kauçuk top (2\'li)', s:'Elastik kauçuk · Diş temizliği · Küçük/orta köpek'},
      'ms':{n:'Bola getah gigat tahan (2 biji)', s:'Getah elastik · Bersih gigi · Anjing kecil/sederhana'},
      'km':{n:'បាល់កៅស៊ូខាំបាន (2 គ្រាប់)', s:'កៅស៊ូយឺត សម្អាតធ្មេញ ឆ្កែតូច-មធ្យម'}
    }
  },
  {
    id:5, cat:'home', img:'assets/petbed.jpg', cny:22, unit:'pc',
    t:{
      'en':{n:'All-Season Square Bed S/M/L', s:'Removable Washable · Non-slip Base · For Dogs & Cats'},
      'zh-CN':{n:'四季通用方窝 S/M/L', s:'可拆洗毛绒内里 · 防滑底 · 猫狗通用保暖窝垫'},
      'zh-TW':{n:'四季通用方窩 S/M/L', s:'可拆洗 · 防滑底 · 貓狗通用保暖窩墊'},
      'ja':{n:'四季用スクエアベッド S/M/L', s:'洗える · 滑り止め底 · 犬猫兼用'},
      'ko':{n:'사계절 사각 침대 S/M/L', s:'분리 세탁 · 미끄럼 방지 · 강아지·고양이'},
      'vi':{n:'Giường vuông bốn mùa S/M/L', s:'Tháo giặt được · Đế chống trượt · Chó & mèo'},
      'th':{n:'เตียงสี่เหลี่ยมสี่ฤดู S/M/L', s:'ถอดซักได้ กันลื่น หมา & แมว'},
      'pt':{n:'Cama quadrada quatro estações S/M/L', s:'Lavável removível · Base antiderrapante · Cães/gatos'},
      'ru':{n:'Квадратная лежанка всесезонная S/M/L', s:'Съёмная стирка · Противоскользящая · Собаки/кошки'},
      'tr':{n:'Dört mevsim kare yatak S/M/L', s:'Çıkarılabilir yıkanır · Kaymaz taban · Köpek/kedi'},
      'ms':{n:'Katil seg empat musim S/M/L', s:'Boleh tanggal basuh · Tapak anti-gelincir · Anjing/kucing'},
      'km':{n:'ខ្យល់ការ៉េបួនរដូវ S/M/L', s:'ថែងលាងបាន ទប់ស្កាត់រអិល ឆ្កែ/ឆ្មា'}
    }
  },
  {
    id:6, cat:'out', img:'assets/leash.jpg', cny:9.8, unit:'pc',
    t:{
      'en':{n:'Anti-pull Leash 1.5m/pc', s:'Foam Handle · Heavy-duty Clip · Multiple Colors'},
      'zh-CN':{n:'防爆冲牵引绳 1.5m/条', s:'泡棉握把 · 加厚锁扣 · 多色可选'},
      'zh-TW':{n:'防爆沖牽引繩 1.5m/條', s:'泡棉握把 · 加厚鎖扣 · 多色可選'},
      'ja':{n:'引き綱 1.5m/本', s:'スポンジグリップ · 強化クリップ · 多色'},
      'ko':{n:'충격 방지 리드줄 1.5m/줄', s:'스펀지 손잡이 · 견고 클립 · 다색'},
      'vi':{n:'Dây dắt chống giật 1.5m/dây', s:'Tay bọt · Móc khóa chắc · Nhiều màu'},
      'th':{n:'เชือกจูงป้องกันพุ่ง 1.5m/เส้น', s:'ที่จ่ายางโฟม · ตะขอหนา · หลายสี'},
      'pt':{n:'Guia anti-puxão 1.5m/un.', s:'Alça espuma · Mosquetão reforçado · Cores'},
      'ru':{n:'Поводок рывкозащита 1.5м/шт.', s:'Пено-ручка · Усиленный карабин · Разные цвета'},
      'tr':{n:'Çekiş önleyici tasma 1.5m/adet', s:'Süpürge sapı · Güçlü klips · Renkli'},
      'ms':{n:'Tali tarik anti-pulan 1.5m/helai', s:'Pemegang buih · Klip tebal · Pelbagai warna'},
      'km':{n:'ខ្សែចងការពារវាយ 1.5m/ខ្សែ', s:'ចាប់ក្រវែងប៉ូម ឃ្លាប់ក្រាស់ ច្រើនពណ៌'}
    }
  },
  {
    id:7, cat:'home', img:'assets/feeder.jpg', cny:26, unit:'unit',
    t:{
      'en':{n:'Gravity Feeder & Waterer Combo', s:'3.5L Large Capacity · Auto Refill · Easy Clean · Dogs & Cats'},
      'zh-CN':{n:'重力喂食饮水一体器', s:'3.5L 大容量 · 自动续粮续水 · 易清洗 · 猫狗通用'},
      'zh-TW':{n:'重力餵食飲水一體器', s:'3.5L 大容量 · 自動續糧續水 · 易清洗 · 貓狗通用'},
      'ja':{n:'重力式給餌給水器', s:'3.5L大容量 · 自動補給 · 洗いやすい · 犬猫兼用'},
      'ko':{n:'중력 급식·급수기', s:'3.5L 대용량 · 자동 보충 · 세척 용이 · 강아지·고양이'},
      'vi':{n:'Bộ cho ăn & uống trọng lực', s:'Dung tích 3.5L · Tự cấp · Dễ vệ sinh · Chó & mèo'},
      'th':{n:'เครื่องให้อาหารน้ำแบบแรงโน้มถ่วง', s:'ความจุ 3.5L เติมอัตโนมัติ ล้างง่าย หมา & แมว'},
      'pt':{n:'Comedouro e bebedouro por gravidade', s:'3.5L grande · Auto reabastece · Fácil limpeza · Cães/gatos'},
      'ru':{n:'Автокормушка и поилка гравитация', s:'3.5L объём · Автодолив · Легко мыть · Собаки/кошки'},
      'tr':{n:'Yerçekimi mama ve su kabı', s:'3.5L büyük · Otomatik dolum · Kolay temizlik · Köpek/kedi'},
      'ms':{n:'Pengisi makanan & air graviti', s:'3.5L besar · Isi semula auto · Mudah bersih · Anjing/kucing'},
      'km':{n:'ឧបករណ៍បំប៉ន-ទឹកទំនាញ', s:'ទំហំ 3.5L បំពេញដោយស្វ័យប្រវត្តិ លាងងាយ ឆ្កែ/ឆ្មា'}
    }
  },
  {
    id:8, cat:'care', img:'assets/calcium.jpg', cny:18, unit:'jar',
    t:{
      'en':{n:'Reptile Calcium Powder 200g/jar', s:'Frogs · Lizards · Geckos · Tortoises · Calcium Supplement'},
      'zh-CN':{n:'爬宠专用钙粉 200g/罐', s:'蛙 · 蜥 · 守宫 · 陆龟通用 · 补钙营养补充'},
      'zh-TW':{n:'爬寵專用鈣粉 200g/罐', s:'蛙 · 蜥 · 守宮 · 陸龜通用 · 補鈣營養補充'},
      'ja':{n:'爬虫類カルシウムパウダー 200g/罐', s:'カエル・トカゲ・ヤモリ・リクガメ · カルシウム補給'},
      'ko':{n:'파충류 칼슘 파우더 200g/병', s:'개구리·도마뱀·도마뱀붙이·육지거북 · 칼슘 보충'},
      'vi':{n:'Bột canxi cho bò sát 200g/lon', s:'Ếch · Thằn lằn · Tắc kè · Rùa đất · Bổ sung canxi'},
      'th':{n:'ผงแคลเซียมสัตว์เลื้อยคลาน 200g/กระป๋อง', s:'กบ · จิ้งจก · กิ้งก่า · เต่า · เสริมแคลเซียม'},
      'pt':{n:'Pó de cálcio para répteis 200g/pote', s:'Rãs · Lagartos · Geckos · Jabutis · Suplemento cálcio'},
      'ru':{n:'Кальциевая добавка для рептилий 200г/бан.', s:'Лягушки · ящерицы · гекконы · черепахи · Кальций'},
      'tr':{n:'Sürüngen kalsiyum tozu 200g/kavanoz', s:'Kurbağa · Kertenkele · Gecko · Kaplumbağa · Kalsiyum'},
      'ms':{n:'Serbuk kalsium reptilia 200g/tin', s:'Katak · Cicak · Gecko · Kura-kura · Suplemen kalsium'},
      'km':{n:'ម្សៅកាល់ស្យូមសត្វល្មូន 200g/កំប៉ុង', s:'កង្កែប · ជីងចក់ · យីង · អណ្ដើក · បន្ថែមកាល់ស្យូម'}
    }
  }
];

const MOQ_TEXT = {
  'en':'MOQ 10 pcs', 'zh-CN':'起批 10 件', 'zh-TW':'起批 10 件', 'ja':'最小ロット 10 点',
  'ko':'MOQ 10개', 'vi':'MOQ 10 chiếc', 'th':'MOQ 10 ชิ้น', 'pt':'MOQ 10 peças',
  'ru':'MOQ 10 шт.', 'tr':'MOQ 10 adet', 'ms':'MOQ 10 keping', 'km':'MOQ 10 គ្រឿង'
};

function ui(lang, key){
  if (UI[lang] && UI[lang][key] != null) return UI[lang][key];
  for (const f of FALLBACK){ if (UI[f] && UI[f][key] != null) return UI[f][key]; }
  return key;
}
function ptext(p, lang, field){
  if (p.t[lang] && p.t[lang][field] != null) return p.t[lang][field];
  for (const f of FALLBACK){ if (p.t[f] && p.t[f][field] != null) return p.t[f][field]; }
  return '';
}
function money(cny, cur){
  const v = cny * cur.rate;
  return v.toLocaleString('en-US', { minimumFractionDigits: cur.d, maximumFractionDigits: cur.d });
}
function curOf(lang){ const l = LOCALES.find(x => x.code === lang); return CUR[l ? l.cur : 'USD']; }

function renderProducts(lang){
  const cur = curOf(lang);
  const grid = document.getElementById('grid');
  grid.innerHTML = PRODUCTS.map(p => `
    <article class="card" data-cat="${p.cat}" data-id="${p.id}">
      <div class="card-img">
        <span class="cat-tag" data-catlabel="${p.cat}"></span>
        <span class="origin-tag">Made in China</span>
        <img src="${p.img}" alt="${ptext(p, lang, 'n')}" loading="lazy" width="400" height="400">
      </div>
      <div class="card-body">
        <div class="card-title" data-p="${p.id}" data-f="n"></div>
        <div class="card-spec" data-p="${p.id}" data-f="s"></div>
        <div class="price-row">
          <span class="price" data-price="${p.id}"></span>
          <span class="price-unit" data-base="${p.id}"></span>
          <span class="moq" data-moq="${p.id}"></span>
        </div>
      </div>
      <div class="card-foot">
        <a class="inquiry" href="mailto:${EMAIL}?subject=${encodeURIComponent(ptext(p, lang, 'n'))}">${ui(lang,'ctaInquiry')}</a>
      </div>
    </article>`).join('');
}

function applyLang(lang){
  const cur = curOf(lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = ui(lang, el.dataset.i18n); });
  document.querySelectorAll('[data-catlabel]').forEach(el => {
    el.textContent = ui(lang, 'cat' + el.dataset.catlabel.charAt(0).toUpperCase() + el.dataset.catlabel.slice(1));
  });
  PRODUCTS.forEach(p => {
    document.querySelectorAll(`[data-p="${p.id}"]`).forEach(el => { el.textContent = ptext(p, lang, el.dataset.f); });
    const priceEl = document.querySelector(`[data-price="${p.id}"]`);
    if (priceEl) priceEl.textContent = cur.sym + money(p.cny, cur);
    const baseEl = document.querySelector(`[data-base="${p.id}"]`);
    if (baseEl) baseEl.textContent = `≈ ¥${p.cny} CNY / ${p.unit}`;
    const moqEl = document.querySelector(`[data-moq="${p.id}"]`);
    if (moqEl) moqEl.textContent = MOQ_TEXT[lang] || MOQ_TEXT['en'];
    const img = document.querySelector(`.card[data-id="${p.id}"] img`);
    if (img) img.alt = ptext(p, lang, 'n');
  });

  const sel = document.getElementById('langSelect');
  if (sel) sel.value = LOCALES.find(l => l.code === lang).file;
}

function initSelect(){
  const sel = document.getElementById('langSelect');
  sel.innerHTML = LOCALES.map(l => `<option value="${l.file}">${l.name}</option>`).join('');
  sel.addEventListener('change', () => { window.location.href = sel.value; });
}

function renderMarkets(){
  document.getElementById('markets').innerHTML = LOCALES
    .map(l => `<span class="market-chip">${l.name} · ${l.market}</span>`).join('');
}

function initFilters(){
  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(btn => btn.addEventListener('click', () => {
    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.card').forEach(card => {
      card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
    });
  }));
}

/* 注入当前语言的 ProductList 结构化数据 */
function injectProductSchema(lang){
  const cur = curOf(lang);
  const data = {
    '@context':'https://schema.org', '@type':'ProductList',
    name: ui(lang,'productsTitle'),
    itemListElement: PRODUCTS.map((p,i) => ({
      '@type':'ListItem', position:i+1,
      item:{
        '@type':'Product', name: ptext(p, lang, 'n'),
        originPlace:{'@type':'Country','name':'China'},
        image: p.img,
        offers:{'@type':'Offer','price':(p.cny*cur.rate).toFixed(2),'priceCurrency':cur.code,'availability':'https://schema.org/InStock'}
      }
    }))
  };
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify(data);
  document.head.appendChild(s);
}

function initPage(lang){
  if (!LOCALES.some(l => l.code === lang)) lang = 'en';
  initSelect();
  renderMarkets();
  renderProducts(lang);
  applyLang(lang);
  initFilters();
  injectProductSchema(lang);
}
