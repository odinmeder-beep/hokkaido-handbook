/* 行程資料：只整理自使用者 Obsidian 筆記「2027-04-08 北海道.md」（PC 檔，2026-12-06 讀取）。
   沒有補進他已刪除的內容（例如航班時刻、小費總額等）。時間以台北時間 UTC+8 計算。 */
window.TRIP = {
  title: '北海道',
  subtitle: '五日行旅',
  en: 'HOKKAIDO JOURNAL / 2027',
  start: '2027-04-08T08:05:00+08:00',
  end: '2027-04-12T23:59:59+08:00',
  meeting: { label: '2027/4/8（四）08:05', place: '桃園機場', iso: '2027-04-08T08:05:00+08:00' },
  tour: {
    name: '4/8 星宇從桃園出發・北海道跟團',
    id: '27JH408JXA-T',
    url: 'https://travel.gounitravel.com/Detail?NormGroupID=ba1ebb11-3dd8-448e-93f9-303f0953b9f2&GroupID=27JH408JXA-T&Origin=LION',
    lionUrl: 'https://travel.liontravel.com/detail?GroupID=27JH408JXA-T',
    facts: ['團號 27JH408JXA-T', '4/8～4/12', '集合 08:05 桃園機場', '星宇，飛新千歲', '大人 37,900', '訂金 10,000', '自費餐 1 餐', '行李含 23 公斤托運']
  },
  cover: {
    color: { hex: '#5E6B84' },
    keywords: ['登別', '函館', '小樽', '札幌'],
    poem: '桃園出發，飛向新千歲。'
  },
  airline: {
    name: '星宇',
    nos: 'JX850／JX851',
    route: '桃園—新千歲',
    baggage: '含 23 公斤托運',
    carryNote: '建議另帶 1 件手提行李（7 公斤）',
    seatUrl: 'https://lion.tours/222zvvXb',
    bagUrl: 'https://www.starlux-airlines.com/zh-TW/check-in-fly/baggage-information/general'
  },
  price: {
    adult: '37,900',
    deposit: '10,000',
    single: '12,000',
    selfMeals: 1
  },

  climate: [
    { name: '函館', hi: 12.0, lo: 2.8 },
    { name: '札幌', hi: 11.7, lo: 3.4 },
    { name: '小樽', hi: 10.9, lo: 2.6 },
    { name: '登別', hi: 9.3, lo: 1.2 }
  ],
  climateNote: '氣溫用氣象廳 1991–2020 年 4 月平年值（月平均最高／最低，不是旅行當日預報）。',
  weatherNotes: [
    '札幌 4 月平年仍可能下雪（月降雪約 6 公分），上旬有時會飄雪，雪融後路面濕滑。',
    '函館山上風大，行程有提醒要帶防寒衣帽。'
  ],
  sakura: {
    official: '櫻花（染井吉野）氣象廳平年：函館開花 4/28、滿開 5/2；札幌開花 5/1、滿開 5/6。',
    recent: '近幾年偏早（2026 年函館、札幌都是 4/18 開花）。',
    forecast: '有民間 2027 年預測（2026/11/10）：函館 4/19、札幌 4/22，這不是氣象廳正式預報，之後還會改。',
    conclusion: '就算 2027 年偏早，4/8–4/12 仍多半在開花前。五稜郭常見花期更接近 5 月上旬。第 5 天的北海道神宮，平年也大約 4 月下旬到 5 月上旬，這一團趕上的機率不高。',
    urls: [
      'https://www.sapporotenki.jp/record/sap_rec04.html',
      'https://nl-hokkaido.com/zh-cn/guides/hokkaido-in-april',
      'https://www.sapporo.travel/spot/feature/spring/',
      'https://www.jma-net.go.jp/sapporo/tenki/kansoku/seibutukisetu/life.html',
      'https://qnew-news.net/tour-town/sakura-kaika.html'
    ]
  },

  days: [
    {
      n: 1, date: '2027-04-08', dow: '四', city: '登別', route: '台北 → 新千歲 → 登別溫泉',
      color: { hex: '#C17F5A' }, img: 'd1',
      title: ['台北出發，', '夜宿登別'], en: 'NOBORIBETSU / 01', keywords: ['桃園', '新千歲', '登別溫泉'],
      area: '登別溫泉鄉', stay: '保證夜宿登別溫泉鄉',
      items: [
        { t: '集合', type: 'tip', title: '桃園機場集合', sub: '2027/4/8（四）08:05' },
        { t: '航班', type: 'flight', title: '台北 → 北海道新千歲機場', sub: '星宇，飛新千歲', desc: '此團 JX850／JX851 是桃園—新千歲。實際班機時間以說明會為準。' },
        { t: '72.8km', type: 'sight', title: '登別溫泉鄉', sub: '傳統溫泉商店街～溫泉之夜～極樂通閻魔王變臉秀', q: '登別溫泉鄉' },
        { t: '早', type: 'meal', title: '早餐：溫暖的家' },
        { t: '午', type: 'meal', title: '午餐：機上精緻簡餐' },
        { t: '晚', type: 'meal', title: '晚餐：飯店內晚餐' },
        { t: '註', type: 'tip', title: '今晚可自由活動', desc: '今晚可自由前往登別溫泉街、閻魔堂看變臉秀。表演有時會因氣候、安全考量或設備維修而停止。' }
      ],
      hotel: { area: '登別溫泉鄉', guarantee: '保證夜宿登別溫泉鄉', orEqual: true,
        candidates: ['登別 雅亭 溫泉飯店', '登別 萬世閣 溫泉飯店'] },
      meals: { b: '溫暖的家', l: '機上精緻簡餐', d: '飯店內晚餐' }
    },
    {
      n: 2, date: '2027-04-09', dow: '五', city: '函館', route: '登別 → 函館',
      color: { hex: '#4F73A0' }, img: 'd2',
      title: ['登別出發，', '前往函館'], en: 'HAKODATE / 02', keywords: ['地獄谷', '企鵝遊行', '函館山'],
      area: '函館湯之川', stay: '湯之川溫泉區（飯店不指定）',
      items: [
        { t: '早', type: 'meal', title: '早餐：飯店內早餐', tag: '含' },
        { t: '參觀', type: 'sight', title: '登別地獄谷', sub: '下車參觀', q: '登別地獄谷' },
        { t: '7.8km', type: 'sight', title: '登別尼克斯海洋公園', sub: '國王企鵝大遊行（入內參觀）', q: '登別尼克斯海洋公園' },
        { t: '209km', type: 'sight', title: '金森倉庫群', sub: '下車參觀　～明治館（路過參觀）～海鮮市場／波止場（下車參觀）', q: '金森倉庫群' },
        { t: '1km', type: 'exp', title: '函館山空中纜車', sub: '含往返各一次・特別安排；頁面寫米其林三星推薦', tag: '含', q: '函館山空中纜車' },
        { t: '午', type: 'meal', title: '午餐：日式壽喜燒', sub: '餐標 3,000 日幣', tag: '含' },
        { t: '晚', type: 'meal', title: '晚餐：飯店內晚餐', tag: '含' },
        { t: '註', type: 'tip', title: '可能的行程變更', desc: '企鵝遊行可能因企鵝身體不適或風雪過大而突然停止。海洋公園年度檢修或臨時休園：改往登別伊達時代村，午餐改日式海鮮鍋。函館纜車因年度維修、天候或其他不可抗力無法搭乘時：改搭巴士上山，每人退團體料金——大人（含佔床小孩）1,800 日幣、不佔床小孩 900 日幣、嬰兒不退費。若因天候或路況巴士也無法上山，僅退費、不上山賞景。山上夜晚風大較冷，請帶防寒衣帽。' }
      ],
      hotel: { area: '湯之川溫泉區', orEqual: true,
        candidates: ['函館 湯之川觀光祥苑', '函館 IMAGINE 溫泉飯店'] },
      meals: { b: '飯店內早餐', l: '日式壽喜燒（餐標 3,000 日幣）', d: '飯店內晚餐' },
      climateOf: '函館'
    },
    {
      n: 3, date: '2027-04-10', dow: '六', city: '洞爺', route: '函館 → 大沼 → 昭和新山 → 洞爺／定山溪',
      color: { hex: '#6E8B71' }, img: 'd3',
      title: ['大沼與昭和新山，', '洞爺／定山溪'], en: 'TOYA / 03', keywords: ['朝市', '大沼', '熊牧場', '洞爺湖'],
      area: '定山溪或洞爺湖', stay: '保證一晚定山溪溫泉區或洞爺湖溫泉區',
      items: [
        { t: '早', type: 'meal', title: '早餐：飯店內早餐', tag: '含' },
        { t: '參觀', type: 'sight', title: '百年女子修道院', sub: '下車參觀', q: '函館 百年女子修道院' },
        { t: '9.2km', type: 'sight', title: '函館傳統朝市', sub: '下車參觀', q: '函館朝市' },
        { t: '29.3km', type: 'sight', title: '大沼國定公園', sub: '大沼湖畔（下車參觀）', q: '大沼國定公園' },
        { t: '136km', type: 'sight', title: '昭和新山～熊牧場', sub: '入內參觀；贈每人一袋熊食用蘋果或餅乾，恕無法指定', tag: '含', q: '昭和新山熊牧場' },
        { t: '17km', type: 'sight', title: '洞爺湖展望台', sub: '下車參觀', q: '洞爺湖展望台' },
        { t: '午', type: 'meal', title: '午餐：日式火鍋 或 日式陶板燒', sub: '餐標 2,000 日幣', tag: '含' },
        { t: '晚', type: 'meal', title: '晚餐：飯店內晚餐', tag: '含' },
        { t: '註', type: 'tip', title: '可能的行程變更', desc: '昭和新山熊牧場休園時改往登別熊牧場。頁面另註：女子修道院預計每年 12/30–1/2 休園，該期間只看外觀、不入館。' }
      ],
      hotel: { area: '定山溪溫泉區或洞爺湖溫泉區', guarantee: '保證一晚定山溪溫泉區或洞爺湖溫泉區', orEqual: true,
        candidates: ['定山溪 鹿之湯 溫泉飯店', '洞爺 觀光 溫泉飯店'] },
      meals: { b: '飯店內早餐', l: '日式火鍋或陶板燒（餐標 2,000 日幣）', d: '飯店內晚餐' }
    },
    {
      n: 4, date: '2027-04-11', dow: '日', city: '小樽', route: '小樽 → 札幌',
      color: { hex: '#7C5E6E' }, img: 'd4',
      title: ['小樽浪漫遊，', '夜宿札幌'], en: 'OTARU / 04', keywords: ['運河', '免稅店', '狸小路'],
      area: '札幌中島公園', stay: '保證入住 Mystays Premier Sapporo Park',
      items: [
        { t: '早', type: 'meal', title: '早餐：飯店內早餐', tag: '含' },
        { t: '遊覽', type: 'sight', title: '小樽市浪漫遊', sub: '小樽運河、北一硝子館、歐風蒸氣鐘、小樽音樂盒堂（皆下車參觀）', q: '小樽運河' },
        { t: '33.3km', type: 'sight', title: '札幌免稅店', sub: '入內參觀，約停留一小時', q: '札幌免稅店' },
        { t: '2.4km', type: 'sight', title: '大通公園', sub: '下車參觀', q: '札幌大通公園' },
        { t: '1km', type: 'sight', title: '狸小路商店街', sub: '下車參觀', q: '狸小路商店街' },
        { t: '午', type: 'meal', title: '午餐：小樽風味餐', sub: '餐標 2,000 日幣', tag: '含' },
        { t: '晚', type: 'meal', title: '晚餐：三大螃蟹吃到飽＋酒水無限量暢飲', sub: '餐標 7,500 日幣；用餐時間 70 分鐘', tag: '含' }
      ],
      hotel: { area: '札幌市中心', guarantee: '★保證入住 札幌 Mystays Premier Sapporo Park（飯店內有溫泉浴場）',
        candidates: ['札幌 Mystays Premier Sapporo Park'] },
      meals: { b: '飯店內早餐', l: '小樽風味餐（餐標 2,000 日幣）', d: '三大螃蟹吃到飽＋酒水無限暢飲（餐標 7,500 日幣／70 分鐘）' },
      climateOf: '小樽'
    },
    {
      n: 5, date: '2027-04-12', dow: '一', city: '札幌', route: '札幌 → 新千歲 → 台北',
      color: { hex: '#8B9AA3' }, img: 'd5',
      title: ['北海道神宮，', '返程台北'], en: 'RETURN / 05', keywords: ['神宮', 'OUTLET', '新千歲'],
      area: '札幌／新千歲', stay: '無住宿',
      items: [
        { t: '早', type: 'meal', title: '早餐：飯店內早餐', tag: '含' },
        { t: '參觀', type: 'sight', title: '北海道神宮', sub: '下車參觀', q: '北海道神宮' },
        { t: '31km', type: 'sight', title: '北海道 OUTLET 購物廣場', sub: '札幌北廣島三井暢貨園區／三井 Outlet Park 札幌北廣島（入內參觀）', q: '三井 Outlet Park 札幌北廣島' },
        { t: '35km', type: 'flight', title: '北海道新千歲機場 → 台北', sub: '星宇，飛新千歲', desc: '此團 JX850／JX851 是桃園—新千歲。實際班機時間以說明會為準。' },
        { t: '午', type: 'meal', title: '午餐：方便逛街～敬請自理', tag: '自費' },
        { t: '晚', type: 'meal', title: '晚餐：機上精緻餐食' }
      ],
      hotel: null,
      meals: { b: '飯店內早餐', l: '自理', d: '機上精緻餐食' },
      climateOf: '札幌'
    }
  ],

  stayIntro: '標榜四晚溫泉。第4晚保證 Mystays，其餘是保證溫泉區、飯店不指定。',
  stayOverview: [
    '一晚【登別溫泉區】',
    '一晚【湯之川溫泉區】',
    '一晚【定山溪溫泉區】或【洞爺湖溫泉區】',
    '一晚【札幌市中心 Mystays Premier Sapporo Park】'
  ],
  stayNotes: [
    '如遇滿房則改其他溫泉區。航空公司、班機時間、降落城市與住宿飯店之確認以說明會為主。住宿以二人一室為主。',
    '頁面寫保證入住四晚溫泉（含飯店內溫泉浴場）。'
  ],
  stayConclusion: '這團四晚都是溫泉（或飯店內溫泉浴場），第4晚保證住在札幌市中心的 Mystays。第2晚若抽到祥苑會比較普通，抽到 IMAGINE 則海景湯和餐食都比較穩。整體來說每晚住宿都還平均。',
  stayChecked: '2026-11-26',
  hotels: [
    { night: 1, role: '候選', area: '登別溫泉', name: '名湯の宿パークホテル雅亭', nameTw: '登別 雅亭 溫泉飯店', type: '溫泉飯店',
      google: { score: '4.1', n: '1,997' }, agoda: { score: '8.3', n: '3,779', url: 'https://www.agoda.com/zh-tw/park-hotel-miyabitei/hotel/noboribetsu-jp.html' },
      blurb: '建在泉源上，浴場大、靠近地獄谷，性價比高；房間舒適度 7.8，館舍有年紀。' },
    { night: 1, role: '候選', area: '登別溫泉', name: '登別万世閣', nameTw: '登別 萬世閣 溫泉飯店', type: '溫泉飯店',
      google: { score: '3.8', n: '2,850' }, agoda: { score: '8.1', n: '2,767', url: 'https://www.agoda.com/zh-tw/noboribetsu-manseikaku/hotel/noboribetsu-jp.html' },
      blurb: '自助餐和硫磺泉受歡迎，靠近溫泉街；有人嫌建物舊、浴場偏小。' },
    { night: 2, role: '候選', area: '湯之川', name: '湯の川観光ホテル祥苑', nameTw: '函館 湯之川觀光祥苑', type: '溫泉飯店',
      google: { score: '3.7', n: '2,431' }, agoda: { score: '7.3', n: '258', url: 'https://www.agoda.com/zh-tw/yunokawa-kanko-hotel-shoen-h9066247/hotel/hakodate-jp.html' },
      blurb: '是這團較弱的一個選項。' },
    { night: 2, role: '候選', area: '湯之川', name: 'イマジン ホテル＆リゾート函館', nameTw: '函館 IMAGINE 溫泉飯店', type: '溫泉飯店',
      google: { score: '4.2', n: '1,618' }, agoda: { score: '8.5', n: '922', url: 'https://www.agoda.com/zh-tw/imagine-hotel-and-resort-hakodate/hotel/hakodate-jp.html' },
      blurb: '海景湯和餐食都比較穩。' },
    { night: 3, role: '候選', area: '定山溪', name: 'ホテル鹿の湯', nameTw: '定山溪 鹿之湯 溫泉飯店', type: '溫泉飯店',
      google: { score: '3.9', n: '2,327' }, agoda: { score: '8.2', n: '3,662', url: 'https://www.agoda.com/en-gb/hotel-shikanoyu/hotel/sapporo-jp.html' },
      blurb: '浴場很大、自助餐和接駁受好評；建物較舊，客房舒適度 7.5。' },
    { night: 3, role: '候選', area: '洞爺湖', name: '洞爺観光ホテル', nameTw: '洞爺 觀光 溫泉飯店', type: '溫泉飯店',
      google: { score: '4.0', n: '2,444' }, agoda: { score: '8.3', n: '3,172', url: 'https://www.agoda.com/zh-tw/toya-kanko-hotel/hotel/toyoura-jp.html' },
      blurb: '湖景和洞窟溫泉是賣點，位置好；有人覺得是昭和風、設施不新。' },
    { night: 4, role: '保證', area: '札幌中島公園', name: 'HOTEL MYSTAYS PREMIER Sapporo Park', nameTw: 'Mystays Premier 札幌公園', type: '市區飯店＋天然溫泉大浴場',
      google: { score: '4.0', n: '3,698' }, agoda: { score: '8.3', n: '7,734', url: 'https://www.agoda.com/hotel-mystays-premier-sapporo-park/hotel/sapporo-jp.html' },
      blurb: '市區裡少見的天然溫泉，鄰中島公園、去狸小路方便，機場巴士也好搭。' }
  ],

  includedLead: '列印頁沒有「費用包含」「費用不含」清單。頁上有明確寫到的如下。',
  included: [
    '參考航班往返（星宇）',
    '各日列出的團體餐食（第 5 天午餐除外）',
    '四晚住宿（見住宿總覽）',
    '函館山空中纜車往返各一次',
    '昭和新山熊牧場贈每人一袋熊食',
    '旅行業責任保險：意外死殘新臺幣 250 萬、意外醫療新臺幣 10 萬（實支實付）；以及旅行社履約保證保險。未滿 15 歲或 70 歲以上，依保險公司規定最高同為意外死殘 250 萬、意外醫療 10 萬（實支實付）'
  ],
  excluded: [
    '單人房差 NT$12,000',
    '第 5 天午餐自理',
    '小費：公司建議日本團導遊、領隊、司機每日 NT$300（如有特殊團型會另行備註）。床頭無須放置小費。房間吧台零食及冰箱飲料取用請自行登記至櫃台結帳；茶包免費',
    '旅遊平安保險、旅遊不便險：依旅遊定型化契約，公司有告知義務，並建議可視需要自行購買（頁面未寫這兩項已含在團費內）',
    '星宇團體旅客可於開票後至起飛前 48 小時付費選位',
    '於日本一般商店購物須另加 10% 消費稅（百貨累計達日幣 5,000 以上出示護照登記填表或可減免，但非每一百貨適用）'
  ],
  costUnknown: '簽證規定、機場稅或燃油附加是否已含在團費、以及訂金以外的餘款繳交期限，此頁都沒有寫。',
  cancel: [
    '應付訂金 NT$10,000',
    '此航班為包機操作，付訂金後因故需取消者，則需付訂金全額及實際產生的費用',
    '北海道（千歲或函館）航線之團體機票，一經開立後皆無法辦理退票',
    '團體機票需團進團出，不可延回',
    '團體機票不接受加價升等商務艙；如需商務艙，請自行開立個人機票',
    '如有離隊放棄參觀行程，恕不退費'
  ],
  cancelNote: '頁面沒有列出一般團費的分階段取消費用表（例如出發前幾天收幾成）。',

  remarks: [
    '團體機票無預先劃位；座位由航空公司依英文姓名排列，同行者不一定能相鄰。開票後可至星宇官網付費選位，選完須告知業務備註。',
    '行李：依航空公司規定，每人可免費托運 1 件 23 公斤以內；建議另帶 1 件手提行李（7 公斤）。詳細以星宇行李規定為準。',
    '自 2026/04/08 起，民航局規定每位乘客搭機僅限攜帶 2 個鋰電池行動電源，航程中禁止使用及充電。',
    '素食、不吃牛／豬／生食、過敏等請於報名時告知；個人口味恕無法調整。當地全素食品不易買到，建議可自備。',
    '日本房型除和式房外，多為兩張單人床；大床可提出需求但不保證。三人房少見，頁面列有行軍床／沙發床／和洋式等組合，亦不保證。',
    '身上有紋身者，不能到大浴場泡溫泉。日本的行李須自行提領至房間。',
    '因日本巴士工時規定（每日行車不得超過 10 小時），部分路段可能改搭電車、地下鐵、接駁車或計程車。',
    '行程順序、餐食、景點遇特殊情況（交通阻塞、景點休假、飯店調整或其他不可抗力）可能調整；實際以當地及說明會為準。'
  ],

  giftsIntro: '以下整理自 Threads 上台灣旅客的開箱文，大約七、八篇，只記貼文裡實際提到的品項。（2026-11-29 整理）',
  gifts: [
    { name: '六花亭 萊姆／蘭姆葡萄奶油夾心餅乾', note: '被點名最多次，奶油和餅乾搭得順、萊姆味較重。保存期限很短，建議最後一天再買。',
      links: [
        { t: '開箱', u: 'https://www.threads.com/@roo_bee.90/post/DSQCiJOiUst' },
        { t: '開箱', u: 'https://www.threads.com/@nata_foodie/post/DXQWwTZkRRx' },
        { t: '購買提醒', u: 'https://www.threads.com/@waner_jp/post/DA_MsGrSCdy' }
      ] },
    { name: 'LeTAO 大吉嶺紅茶巧克力夾心餅乾', note: '有人打最高分，紅茶巧克力味道特別。小樽和新千歲都買得到。',
      links: [{ t: '開箱', u: 'https://www.threads.com/@roo_bee.90/post/DSQCiJOiUst' }] },
    { name: 'SNOWS「SNOW SAND」黑巧克力夾心餅乾', note: '有人吃過一堆之後最推這款。在新千歲國內線，很早就會賣完。',
      links: [
        { t: '開箱', u: 'https://www.threads.com/@foody_amigo/post/DFAp2JgyoQw' },
        { t: '機場攻略', u: 'https://www.threads.com/@charlotte_taee/post/DGNE5lPy9Zl' }
      ] },
    { name: '六花亭 草莓巧克力', note: '有兩則列成值得買。',
      links: [
        { t: '開箱', u: 'https://www.threads.com/@nata_foodie/post/DXQWwTZkRRx' },
        { t: '補充', u: 'https://www.threads.com/@yachun0728/post/DSUVVw4ieKk' }
      ] },
    { name: '六花亭 酒糖', note: '有人列必買，也有人說喜歡很兩極，較適合送愛喝酒的朋友。',
      links: [
        { t: '開箱', u: 'https://www.threads.com/@nata_foodie/post/DXQWwTZkRRx' },
        { t: '補充', u: 'https://www.threads.com/@yachun0728/post/DSUVVw4ieKk' }
      ] },
    { name: '石屋製菓 白色戀人', note: '一般店約 86 日圓／片，機場約 80 日圓／片；盒子又大又重，最後再買就好。',
      links: [{ t: '購買提醒', u: 'https://www.threads.com/@waner_jp/post/DA_MsGrSCdy' }] },
    { name: 'DO3 Table 巧克力麻糬', note: '口感特別，也不會太甜。',
      links: [{ t: '開箱', u: 'https://www.threads.com/@foody_amigo/post/DFAp2JgyoQw' }] },
    { name: 'Ferme La Terre Biei 奶油起司夾心餅乾／牛奶起司三明治', note: '起司味濃；厚夾心款有點噎，三明治款較好入口。',
      links: [{ t: '開箱', u: 'https://www.threads.com/@roo_bee.90/post/DSQCiJOiUst' }] },
    { name: '六花亭 奶油核桃夾心蛋糕', note: '核桃是焦糖口味，比較不甜，有人說適合送長輩。',
      links: [{ t: '開箱', u: 'https://www.threads.com/@roo_bee.90/post/DSQCiJOiUst' }] },
    { name: '洞爺湖氣球布丁', note: '展望台有 2 入裝，機場只有 4 入。星宇團有排洞爺湖展望台，可以當場買。',
      links: [{ t: '機場攻略', u: 'https://www.threads.com/@charlotte_taee/post/DGNE5lPy9Zl' }] }
  ],
  giftSkip: ['SNOWS 森之木', 'SNOWS CHIPS', '札幌農學校', 'LeTAO 起司餅乾', '六花亭「六花之森」'],
  giftBuyTips: [
    '能晚買就晚買。白色戀人又佔位又重，機場也有、還可能稍便宜；六花亭保存期短，最後一天再買較穩。',
    '星宇團走新千歲，國內線和國際線品項不一樣。國際線有札幌農學校、六花亭、LeTAO、ROYCE\'、柳月、海產、NY cheese；國內線另外還有 SNOWS、北菓樓、札幌農學校現烤蛋糕、かま栄、氣球布丁、Kinotoya。想買 SNOWS，盡量一到就先排。',
    '小樽可先試吃再決定。LeTAO 紅茶巧克力夾心餅在小樽和機場都有；Kinotoya 在札幌市區也有店，不必只在機場排。'
  ],
  giftAirportNote: '注意：此團 JX850／JX851 是桃園—新千歲，上面機場攻略較用得上。',
  giftClassicsIntro: '以下是旅遊網站常寫、但這次 Threads 開箱較少提到的品項，和上面分開記。價格會變，以現場為準。',
  giftClassics: [
    { name: 'Calbee 薯條三兄弟', note: '常被寫成最安全、好分送的鹹零食，盒裝約可放 5 個月、常溫。' },
    { name: 'ROYCE\' 生巧克力', note: '要冷藏（約 10°C 以下、賞味約 1 個月）；怕融化可改買可常溫帶的巧克力洋芋片。' },
    { name: '柳月 三方六', note: '白樺樹幹造型年輪蛋糕，常溫約 21 天，較好帶。' },
    { name: '北菓樓 北海道開拓米果', note: '不愛甜食常被推這款。' },
    { name: 'LeTAO 雙層起司蛋糕', note: '要冷凍，多勸在當地吃，不適合長途帶回台灣。' },
    { name: '花畑牧場 生牛奶糖', note: '冷藏款要持續低溫。' }
  ],
  giftSources: [
    { t: '一起去日本旅遊吧', u: 'https://www.japantraveltw.com/archives/38178' },
    { t: 'BringYou', u: 'https://www.bring-you.info/zh-tw/new-chitose-airport-must-buy-souvenirs' },
    { t: 'AYACA', u: 'https://ayaca.tw/hokkaido-souvenirs/' },
    { t: '瀰時', u: 'https://mistjere.com/article/01296' }
  ],

  savedIntro: '以下 10 則來自收藏庫，於 2026-12-01 整理進筆記。摘要依原收藏內容縮寫，沒有另外查證或補資料。',
  saved: [
    { cat: '購物／伴手禮', title: '札幌狸小路商店街攻略', url: 'https://www.threads.com/share/_y52nnyeH',
      platform: 'Threads', kind: '景點的🌸', tag: 'AI自動分類',
      summary: '札幌狸小路 1–7 丁目購物攻略，有北海道限定伴手禮、藥妝、面膜和小零食；5 丁目藥妝店多。文中附優惠券（圖 14–圖 20）。',
      savedAt: '2026-12-01 12:05（台北時間）' },
    { cat: '購物／伴手禮', title: '小樽伴手禮：Snoopy 茶屋、いか太郎本舗魷魚絲、LeTAO', url: 'https://www.threads.com/@dellyliu/post/DgVHJc4lEGA',
      platform: 'Threads', kind: '好吃的😋', tag: 'AI自動分類',
      summary: '小樽篇推薦 Snoopy 茶屋的限定商品、いか太郎本舗魷魚絲，以及 LeTAO 紅茶夾心餅乾與起司蛋糕。LeTAO 小樽運河店有本店限定的藍莓起司蛋糕霜淇淋，可當休息站。',
      savedAt: '2026-11-30 19:52（台北時間）' },
    { cat: '美食', title: '北海道白老牛燒烤推薦', url: 'https://www.threads.com/share/_84fBbKu0',
      platform: 'Threads', kind: '好吃的😋', tag: 'AI自動分類',
      summary: '推薦北海道這家白老牛燒烤，覺得非常好吃。',
      savedAt: '2026-11-30 18:07（台北時間）' },
    { cat: '美食', title: '北海道獨旅食記', url: 'https://www.threads.com/@y.dozy/post/Df7GUUNnyZi?xmt=AQG0cA36nMxETDcfakWHSEQYZoWkAhiOboH5Uwhc2vyupxJzbWwJlbXSsoaJX3j5Aupt55WQ',
      platform: 'Threads', kind: '景點的🌸', tag: '無',
      summary: '北海道獨旅結束後寫的不專業食記，給需要的人參考。',
      savedAt: '2026-11-19 22:14（台北時間）' },
    { cat: '美食', title: '北海道神宮：六花亭神宮茶屋判官餅、十勝鮮奶霜淇淋', url: 'https://www.instagram.com/p/DdWQBLKPygd/',
      platform: 'Instagram', kind: '景點的🌸', tag: '無',
      summary: '參拜北海道神宮後，推薦六花亭神宮茶屋限定現烤判官餅（140 日圓，附熱焙茶），以及神宮茶屋的十勝鮮奶霜淇淋（週末約下午 3:30 常售完）。另有只在境內授與所才買得到的「神宮の梅」梅酒（1,000 日圓）。',
      savedAt: '2026-10-25 20:04（台北時間）' },
    { cat: '超市', title: '北海道超市優格推薦', url: 'https://www.threads.com/share/_qul85SWD',
      platform: 'Threads', kind: '好吃的😋', tag: 'AI自動分類',
      summary: '推薦北海道超市一款濃郁優格，到超市看到建議買來試試。',
      savedAt: '2026-11-29 22:15（台北時間）' },
    { cat: '整體行程攻略', title: '北海道自由行 2026｜從新千歲出發，函館、洞爺湖、札幌、美瑛富良野、小樽一次逛完', url: 'https://www.youtube.com/watch?v=kWP4zoOXLZ8',
      platform: 'YouTube', kind: '景點的🌸', tag: '無',
      summary: '原收藏沒有另寫摘要。標題為北海道自由行 2026，從新千歲出發，行程含函館、洞爺湖、札幌、美瑛富良野、小樽。',
      savedAt: '2026-11-29 09:09（台北時間）' },
    { cat: '整體行程攻略', title: '北海道自由行 9 天 8 晚攻略', url: 'https://www.threads.com/share/BAWFSTDQSn',
      platform: 'Threads', kind: '景點的🌸', tag: '無',
      summary: '日本北海道自由行 9 天 8 晚旅遊攻略，含行程、交通、住宿和美食。',
      savedAt: '2026-11-12 06:46（台北時間）' },
    { cat: '整體行程攻略', title: '北海道旅行筆記：札幌大本營', url: 'https://www.threads.com/@jinger4865/post/De3Z-zBEx1f',
      platform: 'Threads', kind: '景點的🌸', tag: '無',
      summary: '以札幌為大本營，可用 JR Pass 跑旭川、富良野、小樽、函館。提到旭山動物園企鵝散步、小樽運河、白鬚瀑布、登別地獄谷；並提醒洋蔥式穿搭、行動電源，以及公車後門上車。逛百貨、藥妝、電器店可預存遊客優惠券，結帳出示掃碼，折扣可與退稅併用。',
      savedAt: '2026-10-25 07:57（台北時間）' },
    { cat: '景點清單', title: '冬天去北海道：66 個景點、美食、飯店的 Google Maps 清單', url: 'https://www.threads.com/@_hitomi.life/post/DeJw1H3mmH0',
      platform: 'Threads', kind: '景點的🌸', tag: '無',
      summary: '作者在北海道待了三年半，整理 66 個推薦景點、美食與飯店，做成 Google Maps 清單。地圖連結在原文留言，這則收藏本身沒有附上該連結。',
      savedAt: '2026-10-24 20:58（台北時間）' }
  ],

  sources: [
    { t: '行程頁 27JH408JXA-T', u: 'https://travel.liontravel.com/detail?GroupID=27JH408JXA-T' },
    { t: '旅天下頁 4/8 星宇 27JH408JXA-T', u: 'https://travel.gounitravel.com/Detail?NormGroupID=ba1ebb11-3dd8-448e-93f9-303f0953b9f2&GroupID=27JH408JXA-T&Origin=LION' },
    { t: '星宇選位', u: 'https://lion.tours/222zvvXb' },
    { t: '星宇行李規定', u: 'https://www.starlux-airlines.com/zh-TW/check-in-fly/baggage-information/general' }
  ],
  about: '內容整理自個人旅遊筆記，實際行程、飯店與班機以旅行社說明會為準。勾選與旅記只存在這支手機的瀏覽器裡，不會上傳。'
};
