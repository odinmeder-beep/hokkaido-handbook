/* 行程資料：只整理自使用者 Obsidian 筆記「2027-04-08 北海道.md」（PC 檔，2026-12-06 讀取）。
   沒有補進他已刪除的內容（例如航班時刻、小費總額等）。時間以台北時間 UTC+8 計算。
   2026-12-09 增補：收藏庫新增 10 則北海道收藏、4 則日本退稅新制貼文，與官方退稅說明核對。 */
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
    facts: ['團號 27JH408JXA-T', '4/8～4/12', '集合 08:05 桃園機場', '星宇，飛新千歲', '大人 36,700', '訂金 10,000', '自費餐 1 餐', '行李含 23 公斤托運']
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
    adult: '36,700',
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
  weatherUrls: [
    'https://www.sapporotenki.jp/record/sap_rec04.html',
    'https://nl-hokkaido.com/zh-cn/guides/hokkaido-in-april',
    'https://www.sapporo.travel/spot/feature/spring/'
  ],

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
  giftOwnTitle: '自己記下的（2026-12-09）',
  giftOwn: [
    { name: 'き花 杏仁白巧克力夾心餅乾-原味6枚入（長尾山雀包裝）', note: '收藏庫 2026-12-09 的 Threads 貼文（@r.i.t.a.91714，「伴手禮排名第一」）作者留言寫的商品名和這一項相同；作者說好像是限定、在旭川買的。見「北海道收藏」→「購物／伴手禮」。另一項長尾山雀可麗餅是不同商品。' }
  ],

  savedIntro: '以下 20 則來自收藏庫：前 10 則於 2026-12-01 整理進筆記，另 10 則於 2026-12-09 新增（標「2026-12-09 新增」，放在各分類最前面）。摘要依原收藏內容縮寫；有「補充」的是打開原貼文與留言核對後寫的。',
  saved: [
    { cat: '購物／伴手禮', title: '伴手禮排名第一：き花 杏仁白巧克力夾心餅乾（長尾山雀包裝）', url: 'https://www.threads.com/@r.i.t.a.91714/post/Dgud4JkGvJ2',
      platform: 'Threads', kind: '景點的🌸', tag: '北海道',
      summary: '原收藏內文只有一句「目前我心中伴手禮排名第一」，商品在圖片裡。',
      note: '商品已確認：作者在留言回覆「這是什麼」時寫「き花 杏仁白巧克力夾心餅乾-原味6枚入（長尾山雀包裝）　好像是限定的樣子　在旭川買的」；貼文圖片是印著「き花」的盒子，盒內立體擺著長尾山雀、鹿、熊等北海道動物。商品名和上方「自己記下的（2026-12-09）」那一項相同，是同一款。另有網友留言說新千歲機場也買得到、旭川動物園也有看到（網友說法，未查證）。',
      savedAt: '2026-12-09 22:06（台北時間）', added: '2026-12-09' },
    { cat: '購物／伴手禮', title: '小樽烤魷魚：辣味，效期只有 14 天', url: 'https://www.threads.com/@sujogirl/post/DgpSZ4okupJ',
      platform: 'Threads', kind: '好吃的😋', tag: 'AI自動分類、北海道',
      summary: '去小樽的話這款烤魷魚必買；喜歡重口味的買辣味。作者說真的很好吃，可惜效期只有 14 天。收藏內文沒寫品名（商品在圖片裡）。',
      savedAt: '2026-12-08 18:46（台北時間）', added: '2026-12-09' },
    { cat: '購物／伴手禮', title: '咬魚的熊木雕（北海道伴手禮）', url: 'https://www.threads.com/@roy.liao.102/post/DgeRgsAksaP',
      platform: 'Threads', kind: '景點的🌸', tag: 'AI自動分類',
      summary: '來北海道就是要買咬魚的熊木雕。收藏內文只有這一句。',
      savedAt: '2026-12-03 21:25（台北時間）', added: '2026-12-09' },
    { cat: '購物／伴手禮', title: '札幌狸小路商店街攻略', url: 'https://www.threads.com/share/_y52nnyeH',
      platform: 'Threads', kind: '景點的🌸', tag: 'AI自動分類',
      summary: '札幌狸小路 1–7 丁目購物攻略，有北海道限定伴手禮、藥妝、面膜和小零食；5 丁目藥妝店多。文中附優惠券（圖 14–圖 20）。',
      savedAt: '2026-12-01 12:05（台北時間）' },
    { cat: '購物／伴手禮', title: '小樽伴手禮：Snoopy 茶屋、いか太郎本舗魷魚絲、LeTAO', url: 'https://www.threads.com/@dellyliu/post/DgVHJc4lEGA',
      platform: 'Threads', kind: '好吃的😋', tag: 'AI自動分類',
      summary: '小樽篇推薦 Snoopy 茶屋的限定商品、いか太郎本舗魷魚絲，以及 LeTAO 紅茶夾心餅乾與起司蛋糕。LeTAO 小樽運河店有本店限定的藍莓起司蛋糕霜淇淋，可當休息站。',
      savedAt: '2026-11-30 19:52（台北時間）' },
    { cat: '美食', title: '新千歲機場的牛奶', url: 'https://www.threads.com/@r.i.t.a.91714/post/DgsAQ2DGhaT',
      platform: 'Threads', kind: '好吃的😋', tag: '北海道',
      summary: '在新千歲機場買到的牛奶，作者說超好喝，雖然小貴但值得。收藏內文沒寫品牌或店名。',
      savedAt: '2026-12-08 20:47（台北時間）', added: '2026-12-09' },
    { cat: '美食', title: '新千歲機場的橘子大福', url: 'https://www.threads.com/share/BAXxqwAYnG',
      platform: 'Threads', kind: '好吃的😋', tag: 'AI自動分類、北海道',
      summary: '作者上飛機後才吃到新千歲機場的橘子大福，說非常好吃、後悔只買一個，請到新千歲機場的人去買。',
      savedAt: '2026-12-05 14:58（台北時間）', added: '2026-12-09' },
    { cat: '美食', title: '狸小路附近的豬排：とんかつ恭平', url: 'https://www.threads.com/share/BAdncJ1Rls',
      platform: 'Threads', kind: '好吃的😋', tag: 'AI自動分類',
      summary: '作者的北海道美食 MVP。招牌是「Chateaubriand Cutlet Set」夏多布里昂部位豬排，作者說偏瘦但不柴、沾鹽就好吃；另點余氏麥豚「ワインポーク」的炸三層肉，吃起來不油。店裡只有老闆兩個人，動作不快，需要耐心等。',
      savedAt: '2026-12-05 13:51（台北時間）', added: '2026-12-09' },
    { cat: '美食', title: '長尾山雀可麗餅（北海道第五彈）', url: 'https://www.threads.com/share/BAx3k-slns',
      platform: 'Threads', kind: '可愛療癒的🥰', tag: 'AI自動分類',
      summary: '作者推薦喜歡山雀的人買「第五彈」長尾山雀可麗餅；她的朋友被推坑後，直接跟店員說要 10 隻山雀。收藏內文沒寫店名或地點。',
      note: '和上方き花夾心餅乾（長尾山雀包裝）主題相近，但是不同商品：這一項是可麗餅，不要和き花餅乾併成同一項。',
      savedAt: '2026-12-04 17:55（台北時間）', added: '2026-12-09' },
    { cat: '美食', title: '札幌 9 間美食清單（拉麵、成吉思汗、湯咖哩、冰淇淋、咖啡、酒吧）', url: 'https://www.threads.com/share/BAX54i_jcx',
      platform: 'Threads', kind: '好吃的😋', tag: 'AI自動分類',
      summary: '① 札幌黑拉麵 いそのかづお（晚上 10 點才開，偏鹹但濃郁）② けやき 欅拉麵（札幌經典味噌拉麵）③ 成吉思汗烤羊肉 しろくま ④ SOUP CURRY KING 湯咖哩 ⑤ 奧芝商店（蝦湯底湯咖哩）⑥ GELATERIA La Giostra（一週只開兩天的冰淇淋店）⑦ 石田珈琲店 ⑧ Milk Mura ミルク村（可以把酒滴在冰淇淋上）⑨ the bar nano. gould.（特色調酒酒吧）。',
      savedAt: '2026-12-03 00:04（台北時間）', added: '2026-12-09' },
    { cat: '美食', title: '北海道神宮附近的拉麵：支那そば 鋳', url: 'https://www.threads.com/share/_8QMvCK-q',
      platform: 'Threads', kind: '好吃的😋', tag: 'AI自動分類',
      summary: '作者說這是此趟最讚的一碗拉麵，不愛重口味油膩的一定要來；只有 10 個座位，她平日開門就去，沒有排隊。附近可以搭配北海道神宮行程。',
      note: '此團第 5 天行程有北海道神宮，午餐是自理；營業時間和當天是否來得及，貼文沒寫，尚未查證。',
      savedAt: '2026-12-02 12:10（台北時間）', added: '2026-12-09' },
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
    { cat: '景點', title: '山上人很少、看得到風景的角落（函館山，由留言串推斷）', url: 'https://www.threads.com/share/BACbVjzxSK',
      platform: 'Threads', kind: '景點的🌸', tag: 'AI自動分類、北海道',
      summary: '作者告訴大家山上一個好地方：看得到風景，完全沒有人。位置在「這個牌子」右手邊，沿著欄杆走到底的角落；他上個月去發現的。作者內文沒寫地名。',
      note: '地點是從留言串推斷的，不是作者明寫：這則是回覆在 @w38dalan66 的貼文底下，上層貼文寫「剛剛函館的百萬夜景，下山等40分鐘」，串內圖片是函館夜景；網友問「要搭纜車上去嗎」，作者回「對，這是排下山纜車地方的旁邊」，並說觀景台在那棟房子樓上、他說的是外面廣場比較矮的地方。所以應該是函館山山頂纜車站旁的戶外角落。這團第 2 天有函館山空中纜車，但作者沒寫是不是同一處，請當作參考，到現場以指標為準。',
      savedAt: '2026-12-07 06:49（台北時間）', added: '2026-12-09' },
    { cat: '景點清單', title: '冬天去北海道：66 個景點、美食、飯店的 Google Maps 清單', url: 'https://www.threads.com/@_hitomi.life/post/DeJw1H3mmH0',
      platform: 'Threads', kind: '景點的🌸', tag: '無',
      summary: '作者在北海道待了三年半，整理 66 個推薦景點、美食與飯店，做成 Google Maps 清單。地圖連結在原文留言，這則收藏本身沒有附上該連結。',
      savedAt: '2026-10-24 20:58（台北時間）' }
  ],

  taxIntro: '以下 4 則是 Threads 上的社群貼文（2026-12-09 從收藏庫整理進來），內容都是網友說法。「官方核對」是 2026-12-09 對照日本官方頁面（觀光廳、財務省關稅局、國稅廳、新千歲機場）查到的；查不到官方依據的，標「貼文說法」。',
  taxOfficial: [
    '制度：2026/11/1 起購買的免稅商品改為「退稅方式（リファンド方式）」。在店裡先付含稅價，出國時海關確認商品被帶出日本後，才退還消費稅額。2026 年 10 月底前買的適用舊制（店裡直接給免稅價）。',
    '條件：同一間店同一天購買額（未稅）5,000 日圓以上；商品要自己帶出國。',
    '時限：購買日起 90 日內出國，並在出國的機場辦海關確認。',
    '流程：托運行李前，帶著護照和該收據買的全部商品，到免稅手續終端機刷護照。綠燈＝完成；紅燈＝到海關檢查處讓職員看商品。新千歲、成田、羽田、關西、中部、福岡、那霸也可以用 Visit Japan Web，在機場專用 Wi-Fi 區（保安檢查前）線上辦（日本籍不能用），要事先設定好。',
    '不能退的情況：商品已經托運、已拆封吃掉或用掉；同一張收據少帶一件，整張收據都不能退。食品、化妝品等消耗品在日本境內用掉也不能退。',
    '退款方式：怎麼退由店家或退稅業者決定（國稅廳說法令沒有規定，可能是銀行轉帳、信用卡、App 或機場現金），購買時要確認。官方頁面沒有各店手續費表。',
    '新千歲機場：國際線航廈 3 樓有海關免稅手續終端機（機場官網寫 6:00 到閉館）。現金退稅的 Cash Japan 也在國際線 3 樓（機場官網寫 7:00–20:00，Cash Japan 官網寫 7:00–19:40），只限特定退稅業者；營業時間可能變，以現場為準。',
    '對照行程頁：上方「價格與費用」引用的旅行社頁面寫「百貨累計達日幣 5,000 以上出示護照登記填表或可減免」，是舊制說法。2027/4 出發適用新制，買的時候先付含稅價。'
  ],
  taxSources: [
    { t: '觀光廳：旅行者向け（退稅方式）', u: 'https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00021.html' },
    { t: '財務省關稅局：免稅（退稅）制度', u: 'https://www.customs.go.jp/kaigairyoko/taxrefund.htm' },
    { t: '國稅廳：退稅方式', u: 'https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/format/002.htm' },
    { t: 'JNTO：日本免稅制度', u: 'https://www.japan.travel/tw/plan/japans-tax-exemption/' },
    { t: '新千歲機場：海關免稅手續終端機', u: 'https://www.hokkaido-airports.com/en/new-chitose/service/money/customs-tax-refund-kiosk/' },
    { t: '新千歲機場：消費稅現金退稅', u: 'https://www.hokkaido-airports.com/ja/new-chitose/service/money/cash-japan-tax-refund/' },
    { t: 'Cash Japan（退稅業者）', u: 'https://www.cashjapan.com/ja/get-your-refund/' }
  ],
  taxPosts: [
    { title: 'SUGI 藥妝宣布退稅不收手續費，並整理不收手續費的藥妝店', url: 'https://www.threads.com/@gojp_tw/post/Dgr-c9SkVw4',
      platform: 'Threads', kind: '實用的💡', tag: '北海道',
      summary: '貼文說：SUGI 藥妝宣布退稅不收手續費；第一張圖整理了不收退稅手續費的藥妝店，不想被扣 10% 的話可優先逛這幾家。結帳不會扣除 10% 消費稅，但可以用券先打折。補充（最後一張圖）：這幾家的退稅系統是 GLOBAL、J-TaxRefund，不用事先登錄，直接去機場退日幣現金。',
      check: '沒有核對到官方依據。官方只說退款方式與手續費由店家／業者決定，購買時要確認；也沒有「不用事先登錄就能領現金」的官方說明，現金退稅只限特定業者。店家清單在圖片裡，這裡沒有抄。',
      savedAt: '2026-12-09 18:33（台北時間）', added: '2026-12-09' },
    { title: '機場機台過綠燈就好，90 天內可慢慢退', url: 'https://www.threads.com/@fancy615/post/DgrJaQekqJB',
      platform: 'Threads', kind: '實用的💡', tag: 'AI自動分類、北海道',
      summary: '貼文說：最好的方法是到機場機台過綠燈，其他都不用管，直接回國，再把退稅收據交給精打細算的另一半；反正出國起 90 天內都能慢慢退稅。',
      check: '部分核對。官方確認機台綠燈就是海關確認完成。但官方的 90 天是「購買日起 90 日內出國並辦海關確認」，海關確認要在出國當天、托運行李前於機場辦，不是出國後再補。退款何時入帳由店家／業者決定，官方頁沒有「出國後 90 天內慢慢退」的說法。',
      savedAt: '2026-12-08 18:46（台北時間）', added: '2026-12-09' },
    { title: '日本退稅新制：10 家退稅 0% 手續費店家清單', url: 'https://www.threads.com/share/BAFx4CfLlV',
      platform: 'Threads', kind: '實用的💡', tag: 'AI自動分類',
      summary: '貼文列出 10 家退稅 0% 手續費店家：唐吉訶德、BicCamera、山田電機 LABI、札幌藥妝 SATUDORA、鶴羽藥妝 TSURUHA、SUNDRUG、福太郎藥妝店、大國藥妝、上野多慶屋，以及 SUGI 杉藥局（Global Blue）；前 9 家用 J-TaxRefund。作者另推薦「日本優惠券 APP」，可領店家優惠券並查各店退稅手續費。',
      check: '清單沒有核對到官方依據，是貼文說法，手續費條件可能變動，出發前請以店家公告為準。貼文留言有人問機場現金退稅還有 1% 手續費，作者回「現金退稅機台會有額外手續費」（留言說法）。',
      savedAt: '2026-12-07 06:59（台北時間）', added: '2026-12-09' },
    { title: '新制退稅現金退稅的實際流程（VJW、機場 Tax Refund／Cash Refund 機器）', url: 'https://www.threads.com/share/_1FeGLyph',
      platform: 'Threads', kind: '景點的🌸', tag: '北海道',
      summary: '作者在福岡機場選現金退稅，流程是：① 結帳時說要 Tax-Free，出示護照或 Visit Japan Web（VJW）的免稅 QR code，先付含稅價；② 機場報到前先到 Tax Refund 機器刷護照；③ 去櫃檯托運行李；④ 過海關後到 Cash Refund 機器再刷一次護照領現金。小提醒：他用 J-TaxRefund 註冊但刷護照一直失敗，後來發現在 VJW 的「退稅」頁面可以隨時查自己的免稅購物紀錄。',
      check: '前半核對到：先付含稅價、托運行李前先在機台刷護照，都符合官方說明。現金領取的位置和時間各機場不同：留言有人在成田是托運前就領到現金，作者回「每個機場稍微不一樣」。VJW 退稅頁能查購買紀錄，官方沒寫，是作者個人經驗；作者也說不確定是否通用。官方有的是 VJW 線上海關確認（新千歲可用，須事先設定）。',
      savedAt: '2026-12-05 23:47（台北時間）', added: '2026-12-09' }
  ],

  sources: [
    { t: '行程頁 27JH408JXA-T', u: 'https://travel.liontravel.com/detail?GroupID=27JH408JXA-T' },
    { t: '旅天下頁 4/8 星宇 27JH408JXA-T', u: 'https://travel.gounitravel.com/Detail?NormGroupID=ba1ebb11-3dd8-448e-93f9-303f0953b9f2&GroupID=27JH408JXA-T&Origin=LION' },
    { t: '星宇選位', u: 'https://lion.tours/222zvvXb' },
    { t: '星宇行李規定', u: 'https://www.starlux-airlines.com/zh-TW/check-in-fly/baggage-information/general' }
  ],
  about: '內容整理自個人旅遊筆記，實際行程、飯店與班機以旅行社說明會為準。勾選與旅記只存在這支手機的瀏覽器裡，不會上傳。'
};
