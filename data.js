// 晴天・新加坡 行程資料（內容與簡報同步）
// 名稱寫成 [顯示文字|Google 地圖搜尋字] 會自動變成地圖連結
window.TRIP = {
  title: "晴天・新加坡",
  dates: "2027.1.6 – 1.9",
  concert: "2027-01-08T20:00:00+08:00",
  flights: [
    { no: "JX771", route: "桃園 → 新加坡", time: "1/6 08:25 → 13:25" },
    { no: "JX772", route: "新加坡 → 桃園", time: "1/9 14:45 → 19:25" }
  ],
  hotel: {
    name: "Citadines Rochor",
    q: "Citadines Rochor Singapore 2 Serangoon Road",
    addr: "2 Serangoon Road, Singapore",
    imgs: [["bbaf", "飯店外觀，樓下就是 Tekka Place"], ["715d", "室外泳池"], ["3040", "房間"]],
    facts: [["入住", "1/6 15:00 起", "週三，我們 16:00 到"], ["退房", "1/9 12:00 前", "週六，11:00 出發"], ["三晚・兩人", "NT13,644", "已付款"]],
    tags: ["房內小廚房", "洗衣設施", "室外泳池", "健身房", "樓下就是商場", "24 小時櫃台"],
    near: [["竹腳中心", "1 分", "小販中心"], ["老店屋拱廊", "1 分", "老店屋小商店"], ["梧槽站", "4 分", "市區線"], ["NE7 站", "4 分", "竹腳中心旁那站"], ["武吉士街", "5–7 分", "逛街、DUO"], ["慕達發中心", "10 分", "買伴手禮"], ["樟宜機場", "車程 25 分", "Grab SGD25–35"]],
    note: "1/8 下午回來可以先去泳池泡一下。飯店早餐要另外付費（每人 SGD18），不用加，樓下竹腳中心更好吃。"
  },
  days: [
    {
      id: "d1", tab: "1/6", date: "1/6（三）", label: "DAY 1", song: "說走就走",
      title: "落地先逛樟宜，晚上看濱海灣夜景", hero: "35a6", cost: "今天每人大概 NT1,500（含 Grab）",
      plan: [
        ["14:15", "[Shake Shack・星耀樟宜|Shake Shack Jewel Changi Airport]", "落地先吃漢堡；出關後走過去約 10 分"],
        ["15:00", "[星耀樟宜雨漩渦|Jewel Changi Airport]・[寶可夢中心|Pokemon Center Singapore Jewel Changi Airport]", "瀑布每小時都有燈光秀；寶可夢在 4 樓，限定商品慢慢挑"],
        ["16:00", "搭 Grab 到飯店，入住休息", "約 25 分、SGD25–35（約 NT640–890）；回房間休息到 17:35"],
        ["18:00", "[魚尾獅公園|Merlion Park Singapore] → 北側海灣步道", "拍完過橋往濱海藝術中心走，約 10 分，邊走邊看夕陽"],
        ["18:30", "[Makansutra Gluttons Bay|Makansutra Gluttons Bay Esplanade]", "吃蚝煎、菜頭粿、烤魔鬼魚；沙嗲留到宵夜再吃", "☔ 下雨改吃金沙 B2 的 Rasapura Masters 美食街"],
        ["19:30", "過[螺旋橋|Helix Bridge Singapore]走到金沙", "走約 15 分，天黑後橋會亮燈，很好拍"],
        ["20:00", "[Spectra 水舞|Marina Bay Sands Event Plaza] → 20:45 [擎天樹燈光秀|Supertree Grove Gardens by the Bay]", "水舞在金沙門口，看完 20:00 那場再走 15 分去擎天樹"],
        ["21:15", "[老巴剎沙嗲街|Lau Pa Sat Satay Street]宵夜", "海灣舫站坐 1 站到市中心站，走 5 分；吃飽從市中心站直接坐回飯店"]
      ],
      moves: [
        ["13:25", "落地 → 星耀樟宜", "walk", "走路 約 10 分", "出關後跟著「Jewel」（星耀樟宜）的指標走，室內直通"],
        ["16:00", "星耀樟宜 → 飯店", "grab", "Grab 約 25 分", "到機場的 Grab 上車處叫車，約 SGD25–35"],
        ["17:35", "飯店 → 魚尾獅公園", "mrt", "地鐵・全程 25 分", "梧槽站坐市區線往 Expo 4 站到市中心站，再走 12 分；或 Grab 10 分"],
        ["18:20", "魚尾獅 → Gluttons Bay", "walk", "走路 10 分", "過 Jubilee Bridge 到濱海藝術中心"],
        ["19:30", "Gluttons Bay → 金沙", "walk", "走路 15 分", "沿海濱步道走過螺旋橋"],
        ["20:20", "金沙 → 擎天樹", "walk", "走路 10–15 分", "從金沙酒店大廳穿過去，走天橋就到濱海灣花園"],
        ["21:00", "擎天樹 → 老巴剎", "mrt", "地鐵・全程 15 分", "走 8 分到海灣舫站，市區線往 Expo 坐 1 站到市中心站，再走 5 分"],
        ["22:15", "老巴剎 → 飯店", "mrt", "地鐵・全程 15 分", "走 5 分回市中心站，市區線往 Bukit Panjang 4 站到梧槽站"]
      ],
      spots: [
        ["57af", "see", "星耀樟宜雨漩渦", "Rain Vortex Jewel Changi Airport", "40 公尺高的室內瀑布，晚上還有燈光秀。"],
        ["c19a", "see", "寶可夢中心", "Pokemon Center Singapore Jewel Changi Airport", "門口站著神獸索爾迦雷歐，還有榴槤皮卡丘等限定品。"],
        ["35a6", "see", "魚尾獅公園", "Merlion Park Singapore", "新加坡地標，和對岸的金沙同框最經典。"],
        ["42a6", "eat", "Gluttons Bay", "Makansutra Gluttons Bay Esplanade", "藝術中心旁的小販區，吃蚝煎、菜頭粿。"],
        ["5a96", "see", "螺旋橋", "Helix Bridge Singapore", "DNA 雙螺旋造型的人行橋，天黑後點燈。"],
        ["3bd7", "see", "Spectra 水舞", "Marina Bay Sands Event Plaza", "金沙門口的免費燈光水舞，約 15 分鐘。"],
        ["8162", "see", "擎天樹燈光秀", "Supertree Grove Gardens by the Bay", "巨樹隨音樂變換燈光，早點到樹下卡位，躺著看最舒服。"],
        ["e6ca", "eat", "老巴剎沙嗲街", "Lau Pa Sat Satay Street", "百年鑄鐵市場，晚上整條街擺滿沙嗲攤。"]
      ],
      notes: [
        "落地 13:25，入境約 45 分。拖著行李逛星耀樟宜也可以，機場也有付費行李寄存。",
        "Gluttons Bay 週一公休，週二到週四 16:00–23:00，1/6 是週三有開；露天，下雨或人太多就改去金沙 B2 的 Rasapura Masters。",
        "Spectra 水舞週日到週四 20:00、21:00，週五六多一場 22:00；擎天樹燈光秀每天 19:45、20:45。",
        "老巴剎沙嗲街平日 19:00 開攤，開到凌晨 3 點。"
      ]
    },
    {
      id: "d2", tab: "1/7", date: "1/7（四）", label: "DAY 2", song: "軌跡",
      title: "老城區散步一整天，晚上坐船", hero: "d0bf", cost: "今天每人大概 NT1,000",
      plan: [
        ["10:00", "[喜園咖啡店|YY Kafei Dian 37 Beach Road Singapore]", "咖椰吐司配拉茶，吃輕一點；就在讚美廣場旁邊"],
        ["10:45", "[讚美廣場|CHIJMES Singapore] → [福康寧樹洞|Fort Canning Tree Tunnel]", "趁早上涼快散步；逛完從多美歌站搭地鐵 2 站到牛車水"],
        ["12:15", "[天天海南雞飯本店|Tian Tian Hainanese Chicken Rice Maxwell Food Centre]・[霸王茶姬|CHAGEE Pagoda House Pagoda Street Singapore]", "在麥士威熟食中心，中午大概要排 30 分；吃完逛佛牙寺、寶塔街"],
        ["13:45", "[城市規劃展覽館|Singapore City Gallery URA Centre]", "最熱的時段待在室內，逛一下就好"],
        ["14:30", "[冠軍菠蘿包 Champion|Champion Bolo Bun 92 Tanjong Pagar Road]", "下午茶，兩人分一個夾奶油的菠蘿包"],
        ["15:30", "[CapitaSpring 51 樓空中花園|CapitaSpring 88 Market Street Singapore]", "搭地鐵約 15 分；免費，要先預約 15:30 的時段"],
        ["16:30", "沿河走駁船碼頭 → [舊禧街警察局|Old Hill Street Police Station] → 克拉碼頭", "走約 25 分，沿路都是河邊老店屋，順路拍警察局的彩色窗戶"],
        ["17:30", "[松發肉骨茶|Song Fa Bak Kut Teh 11 New Bridge Road]晚餐 → 19:00 [新加坡河遊船|Singapore River Cruise Clarke Quay]", "肉骨茶約 SGD15（約 NT380）；遊船 40 分、SGD28；20:00 回飯店"]
      ],
      moves: [
        ["09:45", "飯店 → 喜園咖啡店", "grab", "Grab 約 7 分", "飯店門口叫車，約 SGD8–10；早上不用趕"],
        ["10:45", "喜園 → 讚美廣場", "walk", "走路 5 分", "沿 Beach Road 轉 Bras Basah Road"],
        ["11:00", "讚美廣場 → 福康寧樹洞", "walk", "走路 15 分", "沿 Bras Basah Road 往多美歌方向，樹洞在公園西北角"],
        ["11:45", "樹洞 → 麥士威熟食中心", "mrt", "地鐵・全程 20 分", "走 5 分到多美歌站，東北線往 HarbourFront 2 站到牛車水，再走 8 分"],
        ["13:45", "麥士威 → 城市規劃展覽館", "walk", "走路 2 分", "就在馬路對面"],
        ["14:30", "展覽館 → 冠軍菠蘿包", "walk", "走路 6 分", "沿 Tanjong Pagar Road 往南"],
        ["15:15", "冠軍 → CapitaSpring", "mrt", "地鐵・全程 15 分", "走 5 分到丹戎巴葛站，東西線往 Pasir Ris 1 站到萊佛士坊，再走 5 分"],
        ["16:30", "CapitaSpring → 克拉碼頭", "walk", "走路 25 分", "沿河經過駁船碼頭，順路拍舊禧街警察局的彩色窗戶"],
        ["17:25", "克拉碼頭 → 松發肉骨茶", "walk", "走路 3 分", "過橋就是 New Bridge Road"],
        ["18:50", "松發 → 遊船碼頭", "walk", "走路 5 分", "克拉碼頭河邊的上船處"],
        ["19:40", "下船 → 飯店", "mrt", "地鐵・全程 20 分", "克拉碼頭站坐東北線往 Punggol 2 站到 NE7 站，走 4 分回飯店"]
      ],
      spots: [
        ["97fd", "eat", "喜園咖啡店", "YY Kafei Dian 37 Beach Road Singapore", "老派咖啡店，咖椰吐司配一杯拉茶。"],
        ["0200", "see", "讚美廣場", "CHIJMES Singapore", "百年修道院改建，白色哥德式教堂很好拍。"],
        ["d0bf", "see", "福康寧樹洞", "Fort Canning Tree Tunnel", "螺旋梯往上拍，就是一圈綠色樹洞。"],
        ["092a", "eat", "麥士威熟食中心", "Maxwell Food Centre", "牛車水的老牌小販中心，天天雞飯就在這裡。"],
        ["29e3", "eat", "天天海南雞飯", "Tian Tian Hainanese Chicken Rice Maxwell Food Centre", "必比登推薦的本店，雞肉嫩、雞油飯香。"],
        ["aa50", "eat", "寶塔街・霸王茶姬", "CHAGEE Pagoda House Pagoda Street Singapore", "燈籠老街，魚尾獅小物這裡最便宜；霸王茶姬有新加坡限定周邊。"],
        ["7d1d", "eat", "冠軍菠蘿包", "Champion Bolo Bun 92 Tanjong Pagar Road", "酥皮菠蘿包夾一片冰牛油，下午茶剛好。"],
        ["92aa", "see", "CapitaSpring 空中花園", "CapitaSpring 88 Market Street Singapore", "51 樓的免費空中花園，要先預約時段。"],
        ["385f", "see", "駁船碼頭", "Boat Quay Singapore", "河邊一排老店屋，背後是金融區摩天樓。"],
        ["2945", "see", "舊禧街警察局", "Old Hill Street Police Station", "整面彩色百葉窗的老建築，沿河散步順路拍。"],
        ["5eff", "see", "克拉碼頭", "Clarke Quay Singapore", "彩色老倉庫改建的河岸，晚上燈很美。"],
        ["3f43", "eat", "松發肉骨茶", "Song Fa Bak Kut Teh 11 New Bridge Road", "必比登推薦，胡椒湯頭可以免費續。"],
        ["4f35", "see", "新加坡河遊船", "Clarke Quay Jetty Singapore River Cruise", "坐傳統木船遊河，約 40 分鐘。"]
      ],
      notes: [
        "今天不回飯店，從早走到晚，穿好走的鞋。移動走路加起來約 1 小時 20 分，最長是傍晚沿河那段約 25 分。",
        "多美歌站很大，東北線月台在很深的地下，進站多抓 3 分鐘。",
        "CapitaSpring 下午公開時段 14:30 起，要先在 CapitaLand 官網預約；預約不到或下雨就改去亞洲文明博物館。",
        "遊船在克拉碼頭上下船，平日約營業到 22:00，小雨照開。"
      ]
    },
    {
      id: "d3", tab: "1/8", date: "1/8（五）", label: "DAY 3", song: "晴天",
      title: "睡到自然醒，晚上聽周杰倫唱〈晴天〉", hero: "2ea0", cost: "今天是演唱會日",
      plan: [
        ["11:00", "睡到自然醒", "前兩天走太多了，今天睡到 11 點再慢慢出門"],
        ["12:00", "[椰子俱樂部・Beach Road|The Coconut Club 269 Beach Road]", "從飯店走 15 分；必點香料炸雞椰漿飯，週五整天都有開"],
        ["13:00", "[Birds of Paradise|Birds of Paradise Gelato 263 Beach Road]＋[Mr Coconut|Mr Coconut Bugis Singapore]", "隔壁吃花草口味 gelato；椰子冰沙帶走"],
        ["13:30", "[DUO 雙子塔|DUO Tower 1 Fraser Street Singapore] → [甘榜格南・哈芝巷|Haji Lane Singapore]", "走路 5 分；蜂巢外牆、蘇丹回教堂、彩繪巷弄，慢慢逛"],
        ["15:00", "回飯店休息", "走 20 分或從武吉士站坐 1 站；回去補眠、換衣服、確認電子票"],
        ["17:00", "從飯店出發", "市區線到寶門廊轉環線到體育場站，約 25 分"],
        ["17:25", "[Kallang Wave Mall|Kallang Wave Mall] 晚餐", "體育場站出來就到，早點吃避開人潮"],
        ["18:15", "[入場|National Stadium Singapore]", "先買周邊、找閘門、上廁所，開門就進場"],
        ["20:00", "開唱 ♪", "新加坡站就叫〈晴天〉！兩人門票 SGD652（約 NT16,650）", "", "star"],
        ["23:00", "散場回飯店", "環線到寶門廊轉市區線；體育場站太擠就走到蒙巴登站"]
      ],
      moves: [
        ["11:45", "飯店 → 椰子俱樂部", "walk", "走路 15 分", "往 Beach Road 方向，269 號"],
        ["13:00", "椰子俱樂部 → Birds of Paradise", "walk", "走路 1 分", "同一條 Beach Road，幾間店之隔"],
        ["13:30", "Birds of Paradise → DUO", "walk", "走路 5 分", "往武吉士站方向，雙子塔在 Fraser Street"],
        ["14:00", "DUO → 哈芝巷", "walk", "走路 5 分", "過 Beach Road 進甘榜格南，蘇丹回教堂就在旁邊"],
        ["15:00", "哈芝巷 → 飯店", "walk", "走路 20 分", "累了就從武吉士站搭市區線往 Bukit Panjang 1 站回梧槽"],
        ["17:00", "飯店 → 國家體育場", "mrt", "地鐵・全程 25 分", "市區線往 Expo 2 站到寶門廊，轉環線往 HarbourFront 2 站到體育場站"],
        ["23:00", "散場 → 飯店", "mrt", "地鐵・全程 30 分", "環線往 Dhoby Ghaut 2 站到寶門廊，轉市區線往 Bukit Panjang 2 站回梧槽；體育場站太擠就走 10 分到蒙巴登站"]
      ],
      spots: [
        ["c17e", "eat", "椰子俱樂部", "The Coconut Club 269 Beach Road", "椰漿飯專賣店，招牌是香料炸雞配參巴辣醬。"],
        ["4700", "eat", "Birds of Paradise", "Birds of Paradise Gelato 263 Beach Road", "花草口味 gelato，招牌是白菊花和荔枝覆盆子。"],
        ["1a57", "see", "DUO 雙子塔", "DUO Tower 1 Fraser Street Singapore", "蜂巢狀外牆的雙子塔，從底下仰拍最有型。"],
        ["3e5e", "see", "哈芝巷", "Haji Lane Singapore", "滿牆塗鴉的窄巷，有很多文青小店和咖啡廳。"],
        ["304f", "see", "蘇丹回教堂", "Sultan Mosque Singapore", "金色圓頂的百年清真寺，甘榜格南地標。"],
        ["d819", "see", "興都廟", "Sri Veeramakaliamman Temple Singapore", "飯店往北走 5 分，有空再去看看彩色塔門。"],
        ["2ea0", "see", "國家體育場", "National Stadium Singapore", "巨大白色圓頂立在加冷河邊，今晚的主場。"]
      ],
      concert: {
        img: "02de",
        bring: ["電子票 QR Code 截圖", "小包（35×20×30cm 內）", "折疊雨傘", "行動電源", "空水瓶（非玻璃）", "不帶自拍棒、相機、平板"],
        note: "入場規定以 Ticketmaster SG 公告為準。散場後叫車會塞又加價，搭地鐵比較快。"
      },
      notes: [
        "椰子俱樂部 Beach Road 店週五到週日 11:00–22:30 不休息。",
        "Birds of Paradise 12:00 開門、週一公休，單球約 SGD5（約 NT130）。",
        "15:00 前回到飯店，有兩個小時休息。"
      ]
    },
    {
      id: "d4", tab: "1/9", date: "1/9（六）", label: "DAY 4", song: "七里香",
      title: "早午餐雙拼，買完伴手禮回家", hero: "af26", cost: "今天每人約 NT1,200（含 Grab，不含伴手禮）",
      plan: [
        ["09:00", "[DELHI LAHORI・竹腳中心|Delhi Lahori Tekka Centre]", "飯店樓下的必比登攤，炭烤烤餅、奶油雞，SGD3–6（約 NT80–150）"],
        ["09:40", "[結霜橋叻沙|Sungei Road Laksa 27 Jalan Berseh]", "走路 10 分，9:30 開門，一碗約 SGD3（約 NT80），只收現金"],
        ["10:15", "[慕達發中心|Mustafa Centre Singapore]", "美祿、肉骨茶包、咖椰醬、零食一次買齊"],
        ["11:00", "退房，搭 Grab 去機場", "約 25 分，SGD25–35（約 NT640–890），行李直接放後車廂"],
        ["11:30", "先報到，再到星耀樟宜吃[亞坤|Ya Kun Kaya Toast Jewel Changi Airport]", "1 樓分店，咖椰吐司配咖啡；斑蘭蛋糕、TWG 在機場買"],
        ["13:45", "出境、退稅", "起飛前 1 小時就要進關；有買東西要退消費稅（GST），出關後到退稅機辦"],
        ["14:45", "JX772 起飛", "19:25 抵達桃園"]
      ],
      moves: [
        ["09:00", "飯店 → DELHI LAHORI", "walk", "走路 3 分", "過馬路就是竹腳中心"],
        ["09:40", "竹腳中心 → 結霜橋叻沙", "walk", "走路 10 分", "往 Jalan Berseh 方向"],
        ["10:15", "叻沙 → 慕達發中心", "walk", "走路 10 分", "回到飯店那條大馬路（實龍崗路）"],
        ["10:50", "慕達發 → 飯店", "walk", "走路 10 分", "回飯店拿行李、退房"],
        ["11:00", "飯店 → 樟宜機場", "grab", "Grab 約 25 分", "飯店門口叫車，SGD25–35；叫不到車就搭地鐵：市區線往 Expo 坐到底，換機場支線 1 站，約 50 分"],
        ["11:30", "報到 → 星耀樟宜", "walk", "走路 約 10 分", "先報到托運，再走過去吃亞坤"]
      ],
      spots: [
        ["9491", "eat", "DELHI LAHORI", "Delhi Lahori Tekka Centre", "竹腳中心的必比登攤，炭烤烤餅配奶油雞。"],
        ["af26", "eat", "結霜橋叻沙", "Sungei Road Laksa 27 Jalan Berseh", "米粉剪短、只用湯匙吃，一碗約 SGD3（約 NT80）。"],
        ["c83b", "see", "慕達發中心", "Mustafa Centre Singapore", "24 小時營業的百貨，零食伴手禮一次買齊。"],
        ["e2ef", "eat", "亞坤咖椰吐司", "Ya Kun Kaya Toast Jewel Changi Airport", "新加坡國民早餐，星耀樟宜 1 樓就有分店。"]
      ],
      notes: [
        "出發前三件事：11:00 退房、肉乾和含肉泡麵不能帶回台灣、超過 100ml 的醬料放托運。",
        "結霜橋叻沙只收現金，週三公休，1/9 是週六可以去。",
        "購物滿 SGD100（約 NT2,550）可在機場辦 GST 電子退稅。"
      ]
    }
  ],
  mrtLegs: [
    ["1/6 晚", "梧槽 → 市中心", ["DT"], "坐往 Expo 方向 4 站；看完燈光秀從海灣舫站坐 1 站到市中心站，走 5 分到老巴剎吃宵夜，吃完坐反方向回飯店"],
    ["1/7 中午", "多美歌 → 牛車水", ["NE"], "往 HarbourFront・2 站；月台很深，多抓 3 分"],
    ["1/7 下午", "丹戎巴葛 → 萊佛士坊", ["EW"], "往 Pasir Ris・1 站"],
    ["1/7 晚", "克拉碼頭 → NE7 站", ["NE"], "往 Punggol・2 站，出站走 4 分回飯店"],
    ["1/8 演唱會", "梧槽 → 寶門廊 → 體育場", ["DT", "CC"], "寶門廊轉環線往 HarbourFront・2 站"],
    ["1/9 去機場", "飯店 → 樟宜機場", ["Grab"], "帶著行李直接叫車，約 25 分；叫不到車再搭地鐵"]
  ],
  mrtTips: "「往 ○○」是列車的終點站，月台上會寫，看清楚再上車。刷可感應的信用卡就能進站。NE7 站的站牌寫的是 Little India，站名旁也有 NE7 編號。",
  food: [
    ["29e3", "天天海南雞飯", "Tian Tian Hainanese Chicken Rice Maxwell Food Centre", "1/7・約 SGD6（約 NT150）・必比登"],
    ["e6ca", "老巴剎沙嗲", "Lau Pa Sat Satay Street", "1/6 宵夜・每人約 SGD15（約 NT380）"],
    ["97fd", "喜園咖椰吐司", "YY Kafei Dian 37 Beach Road Singapore", "1/7 早・配拉茶"],
    ["3f43", "松發肉骨茶", "Song Fa Bak Kut Teh 11 New Bridge Road", "1/7・約 SGD15（約 NT380）・必比登"],
    ["4700", "Birds of Paradise", "Birds of Paradise Gelato 263 Beach Road", "1/8 午・單球約 SGD5（約 NT130）"],
    ["9491", "DELHI LAHORI", "Delhi Lahori Tekka Centre", "1/9・SGD3–6（約 NT80–150）・必比登"],
    ["af26", "結霜橋叻沙", "Sungei Road Laksa 27 Jalan Berseh", "1/9・約 SGD3（約 NT80）"],
    ["c17e", "椰子俱樂部椰漿飯", "The Coconut Club 269 Beach Road", "1/8 午・香料炸雞配參巴辣醬"]
  ],
  nearby: [
    ["DELHI LAHORI・竹腳中心", "Delhi Lahori Tekka Centre", "飯店樓下，必比登，9:00–23:00"],
    ["結霜橋叻沙", "Sungei Road Laksa 27 Jalan Berseh", "步行約 10 分，9:30–17:00，週三休"],
    ["Birds of Paradise", "Birds of Paradise Gelato 263 Beach Road", "步行約 15 分，花草 gelato，12:00 開、週一休"],
    ["椰子俱樂部 Beach Road", "The Coconut Club 269 Beach Road", "步行約 15 分，旁邊就是哈芝巷"],
    ["慕達發中心", "Mustafa Centre Singapore", "步行約 10 分，24 小時營業"]
  ],
  souvenirs: [
    ["亞坤咖椰醬", "慕達發、超市、機場", "玻璃罐超過 100ml，要放托運行李", "g"],
    ["松發肉骨茶包", "松發門市、超市、機場", "只有香料，買前看成分表確認沒有肉", "g"],
    ["百勝廚叻沙泡麵", "超市、機場", "含肉的口味不能帶，看包裝再買", "g"],
    ["IRVINS 鹹蛋魚皮", "機場、商場門市", "台灣也買得到，但在新加坡買比較新鮮", "y"],
    ["TWG 茶", "機場、金沙、ION", "盒裝好看，適合送長輩和同事", "y"],
    ["Bengawan Solo 斑蘭蛋糕", "各航廈、星耀樟宜", "保存期短，當天在機場買最新鮮", "y"]
  ],
  souvenirWarn: "不能帶回台灣：肉乾、含肉的泡麵和醬料包。台灣禁止旅客攜帶肉製品入境，違規罰新台幣 1 萬到 100 萬元。",
  rain: [
    ["0b43", "1/6・濱海灣的兩場秀", "魚尾獅和步道遇雨就跳過，搭地鐵到海灣舫站直通金沙。秀遇雷雨會延後，改看 21:00 那場；等雨時逛[雲霧林|Cloud Forest Gardens by the Bay]（開到 21:00，最後入場 20:00）。"],
    ["6afd", "1/7 白天・老城區", "早上下雨：樹洞改[國家美術館|National Gallery Singapore]。下午雷雨：跳過 CapitaSpring，改去[亞洲文明博物館|Asian Civilisations Museum]（每天 10:00–19:00），再沿河岸遮雨棚走到克拉碼頭。"],
    ["5eff", "1/7 晚上・河上夜景", "遊船小雨通常照開；雨大就跳過遊船，直接回飯店休息。"],
    ["3e54", "1/8・演唱會日", "白天改逛竹腳中心、Tekka Place、武吉士商場。體育場有屋頂，但排隊和散場在戶外，一定帶折疊傘（長傘不能進場）。"]
  ],
  rainTip: "1 月上旬多是午後雷陣雨，早上通常比較好。帶折傘，雨大先躲進商場或地下通道。1/9 上午都在室內，雨大就提早去機場。",
  timeline: [
    ["已完成 ✓", "一起看完簡報", "下一步：遊船票可以先買"],
    ["12 月", "網路、錢、App", "買 eSIM、下載 Grab；換一些新幣現金，小販中心和結霜橋只收現金"],
    ["1/3–1/5", "入境與票券", "上網填 SG Arrival Card（只能在抵達前 3 天內填，官網免費，小心收費代辦）；預約 CapitaSpring 時段；演唱會電子票截圖；看天氣"],
    ["1/5 晚上", "打包", "演唱會小包、折傘、英規轉接頭、行動電源；下載離線地圖"],
    ["1/6 早上", "出發", "06:25 前到桃園機場，JX771 08:25 起飛"]
  ],
  packing: ["護照（效期 6 個月以上）", "SG Arrival Card 截圖", "演唱會電子票截圖", "可感應的信用卡（搭地鐵）", "一些新幣現金", "eSIM 或網卡", "英規三孔轉接頭", "折疊雨傘", "演唱會小包（35×20×30cm 內）", "行動電源", "相機（演唱會那天不能帶進場）", "熊老闆"],
  setlist: [
    ["說走就走", "1/6 一早飛新加坡"], ["龍捲風", "星耀樟宜雨漩渦"], ["床邊故事", "入住梧槽的家"], ["星晴", "晚上沿著海灣散步"],
    ["花海", "1/6 濱海灣兩場秀"], ["鄉間的路", "1/7 老城區散步"], ["牛仔很忙", "1/7 從早吃到晚"], ["反方向的鐘", "搭地鐵先看方向"],
    ["倒影", "1/7 晚上坐船看河面倒影"], ["彩虹", "1/8 睡到自然醒"], ["甜甜的", "椰漿飯配 gelato"], ["晴天", "1/8 20:00 國家體育場"],
    ["說了再見", "1/9 最後衝慕達發"], ["說好不哭", "說好下次再來"], ["七里香", "回家後，把這趟回憶收好"]
  ],
  credits: "照片多為同類示意。Wikimedia Commons 照片依原授權使用（作者與授權見簡報預算頁備註）。周杰倫、飯店、寶可夢中心、喜園、亞坤、福康寧樹洞照片由 Eddy 提供，僅供私下使用，請勿公開。"
};
