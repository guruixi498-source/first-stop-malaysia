// Editorial summaries researched from tourism bureaus; route groups are our planning suggestions.
const travelSources={
 klfood:{name:'马来西亚旅游局 · 吉隆坡饮食',url:'https://ebrochures.malaysia.travel/en/kuala-lumpur/45-49-eating-out/'},
 kl:{name:'马来西亚旅游局 · 吉隆坡指南',url:'https://ebrochures.malaysia.travel/en/malaysia-travel-guide/kuala-lumpur/'},
 klplaces:{name:'马来西亚旅游局 · 吉隆坡景点',url:'https://www.malaysia.travel/explore/top-places-to-visit-in-kuala-lumpur'},
 selfood:{name:'雪兰莪旅游局 · 美食目录',url:'https://selangor.travel/wp-content/uploads/2022/03/Deliciously-Selangor-The-Ultimate-Selangor-Food-Directory.pdf'},
 selbreakfast:{name:'雪兰莪旅游局 · 早餐探索',url:'https://selangor.travel/10-best-breakfast-spots-in-selangor-for-2024/'},
 sel:{name:'雪兰莪旅游局 · 地标指南',url:'https://selangor.travel/7-most-iconic-landmarks-in-selangor/'},
 shah:{name:'雪兰莪旅游局 · 莎阿南一日',url:'https://selangor.travel/a-day-to-remember_-24-hours-in-shah-alam/'},
 klang:{name:'雪兰莪旅游局 · 巴生文化与美食',url:'https://selangor.travel/exploring-royal-klang-a-journey-through-heritage-culture-and-flavours/'},
 penfood:{name:'槟城旅游局 · 街头美食指南',url:'https://www.mypenang.gov.my/uploads/downloads/SFA_Penang-Street-Food_V03Sep24-SimCN.pdf'},
 penfood2:{name:'槟城旅游局 · 十种当地滋味',url:'https://www.mypenang.gov.my/view_story.php?id=UFRyYjJRMDVYV0dubXhIaXZEd25SUT09'},
 pen:{name:'槟城旅游局 · 旅游地图',url:'https://www.mypenang.gov.my/abt_png.php?id=em1DVjlJRHFtbFpqWGVwZldaMjVUUT09'},
 heritage:{name:'槟城旅游局 · 乔治市文化地图',url:'https://www.mypenang.gov.my/uploads/downloads/0_170714_1650275027_gtwhi_map_web_pdf.pdf'}
};
travelSources.aquaria={name:'Aquaria KLCC · 官网',url:'https://aquariaklcc.com/'};
travelSources.iamm={name:'伊斯兰艺术博物馆 · 官网',url:'https://iamm.org.my/'};
travelSources.firefly={name:'雪兰莪旅游局 · 瓜拉雪兰莪行程',url:'https://selangor.travel/experience-the-best-of-kuala-selangor-a-2-days-1-night-travel-guide/'};
const regionNames={kl:'吉隆坡',selangor:'雪兰莪',penang:'槟城'};
const travelFoodRows=[
// id, region, name, English, area, description, ordering note, source, search
 ['kl-nasi','kl','椰浆饭','Nasi Lemak','甘榜峇鲁 / KLCC','椰香米饭搭配参巴酱与小菜。','可要求酱料另放；常见花生、小鱼干。','klfood','nasi lemak Kampung Baru Kuala Lumpur'],
 ['kl-roti','kl','印度煎饼','Roti Canai','武吉免登 / 市中心','层次酥软的煎饼，配咖喱或扁豆酱。','可先点原味 roti kosong。','klfood','roti canai Bukit Bintang Kuala Lumpur'],
 ['kl-satay','kl','沙爹烤串','Satay','阿罗街 / 武吉免登','炭烤肉串搭配蘸酱。','先问肉类；蘸酱常含花生。','klfood','satay Jalan Alor Kuala Lumpur'],
 ['kl-hokkien','kl','吉隆坡福建面','KL Hokkien Mee','茨厂街','深色酱汁炒粗面，与槟城汤面不同。','常含猪肉、猪油或海鲜，点前确认。','klfood','Hokkien mee Petaling Street Kuala Lumpur'],
 ['kl-banana','kl','香蕉叶饭','Banana Leaf Rice','十五碑 Brickfields','米饭配咖喱与小菜，盛在香蕉叶上。','先确认配菜和辣度；不是默认素食。','klfood','banana leaf rice Brickfields Kuala Lumpur'],
 ['kl-rendang','kl','仁当','Rendang','甘榜峇鲁','香料慢烹的肉类菜肴，可配米饭。','问清鸡肉或牛肉，按自己食量点餐。','klfood','rendang Kampung Baru Kuala Lumpur'],
 ['kl-chicken','kl','海南鸡饭','Hainanese Chicken Rice','茨厂街 / 市中心','鸡肉与米饭配姜蓉或辣椒酱。','可请店家把酱汁分开。','klfood','Hainanese chicken rice Petaling Street Kuala Lumpur'],
 ['kl-cendol','kl','煎蕊','Cendol','中央市场周边','椰奶、糖浆与绿色粉条的冰甜品。','可问能否少糖，配料以店家为准。','klfood','cendol Central Market Kuala Lumpur'],
 ['sel-satay','selangor','加影沙爹','Satay Kajang','加影 Kajang','在加影探索当地代表性烤串。','先确认肉类与花生蘸酱。','selfood','satay Kajang Selangor'],
 ['sel-bkt','selangor','巴生肉骨茶','Bak Kut Teh','巴生 Klang','草本汤底炖肉，常搭配米饭。','传统版本通常含猪肉；并非清真餐。','klang','bak kut teh Klang Selangor'],
 ['sel-ambeng','selangor','爪哇拼盘饭','Nasi Ambeng','瓜拉雪兰莪','米饭搭配多样菜肴的共享式风味。','问清份量，避免独自点大拼盘。','selbreakfast','nasi ambeng Kuala Selangor'],
 ['sel-lontong','selangor','椰汁蔬菜米糕','Lontong','巴生 Klang','米糕搭配蔬菜与椰汁风味汤汁。','配料可能含蛋或其他动物食材。','selfood','Restoran Lontong Klang Leboh Tapah'],
 ['sel-soto','selangor','索多汤','Soto','瓜拉雪兰莪','香料汤配米糕或面食。','先问当日肉类与主食搭配。','selfood','Warung Soto Pasir Penambang Kuala Selangor'],
 ['sel-roti','selangor','印度煎饼','Roti Canai','八打灵再也','从煎饼配酱汁开始一天。','原味与加蛋版本不同，点单时说明。','selfood','roti canai Petaling Jaya Selangor'],
 ['sel-banana','selangor','香蕉叶咖喱饭','Banana Leaf Rice','八打灵再也','米饭、小菜与咖喱的丰盛组合。','问清哪些配菜另收费及饮食要求。','selfood','banana leaf rice Petaling Jaya Selangor'],
 ['sel-cendol','selangor','煎蕊','Cendol','莎阿南 / 巴生','在城市漫步间歇尝一份冰甜品。','可问能否调整甜度。','selfood','cendol Shah Alam Selangor'],
 ['pen-laksa','penang','亚参叻沙','Asam Laksa','亚依淡 Air Itam','鱼汤与酸香风味的米粉汤。','常含鱼类或虾膏，点前确认。','penfood2','asam laksa Air Itam Penang'],
 ['pen-char','penang','炒粿条','Char Koay Teow','乔治市','大火炒制的扁米粉，感受锅气。','常见虾、蛋、贝类，部分使用猪油。','penfood2','char koay teow George Town Penang'],
 ['pen-kandar','penang','扁担饭','Nasi Kandar','乔治市小印度周边','米饭配不同咖喱与菜肴。','先问选中菜品的价格与辣度。','penfood2','nasi kandar Little India George Town Penang'],
 ['pen-hokkien','penang','槟城福建虾面','Penang Hokkien Mee','乔治市','虾味汤面，与吉隆坡黑酱炒面不同。','汤底可能含虾及猪骨。','penfood2','Hokkien mee George Town Penang'],
 ['pen-cendol','penang','潮州煎蕊','Cendol','槟榔律 Penang Road','街区步行途中可尝试的冰甜品。','椰奶和糖浆的甜度各店不同。','penfood','cendol Penang Road George Town'],
 ['pen-pasembur','penang','印度罗惹','Pasembur','葛尼 / 乔治市','炸物与蔬菜配酱汁的组合。','选料前问价，确认海鲜与花生成分。','penfood','pasembur Gurney Drive Penang'],
 ['pen-chee','penang','槟城猪肠粉','Chee Cheong Fun','乔治市','米制肠粉配当地风味酱汁。','常见虾膏，不默认纯素。','penfood2','chee cheong fun George Town Penang'],
 ['pen-mee','penang','印度炒面','Mee Goreng Mamak','乔治市 / 葛尼','香料酱汁炒面，可作为街头正餐。','海鲜与蛋类配料先询问。','penfood','mee goreng mamak Gurney Penang']
];
const travelFoods=travelFoodRows.map(([id,city,name,en,area,desc,tip,source,map])=>({id,city,name,en,area,desc,tip,source,map}));
const travelPlaceRows=[
// id, city, title, cluster, order, hours (editorial allowance), description, practical note, source, nearby food IDs
 ['kl-towers','kl','双子塔与 KLCC','klcc',1,2,'吉隆坡地标建筑，适合城市第一站。','登塔需查看官方预约与当日开放安排。','klplaces',['kl-nasi','kl-rendang']],
 ['kl-park','kl','KLCC 公园','klcc',2,1,'在双子塔周边留一段户外散步。','炎热或下雨时调整户外时段。','klplaces',['kl-nasi']],
 ['kl-aquaria','kl','Aquaria KLCC 水族馆','klcc',3,2,'市中心的室内水族参观选项。','查看官方票务，预留入场与排队时间。','aquaria',['kl-roti']],
 ['kl-merdeka','kl','独立广场与苏丹阿都沙末大厦','oldtown',1,1.5,'从广场建筑认识老城。','部分建筑以外观参观为主，留意现场管理。','klplaces',['kl-cendol']],
 ['kl-market','kl','中央艺术坊 Central Market','oldtown',2,1.5,'手工艺、伴手礼与文化市集。','购物前比较价格，不强行排满行程。','klplaces',['kl-cendol']],
 ['kl-petaling','kl','茨厂街 Petaling Street','oldtown',3,1.5,'步行探索老街与周边饮食。','道路与摊位较多，注意保管随身物品。','kl',['kl-hokkien','kl-chicken']],
 ['kl-bukit','kl','武吉免登与阿罗街','bukit',1,3,'购物街区与晚间饮食探索。','把用餐留在傍晚，店铺营业以当日为准。','kl',['kl-satay','kl-roti']],
 ['kl-museum','kl','马来西亚伊斯兰艺术博物馆','museum',1,2.5,'在室内了解艺术与工艺。','查看馆方开放日与展览安排。','iamm',['kl-banana']],
 ['sel-batu','selangor','黑风洞 Batu Caves','gombak',1,3,'石灰岩洞穴与印度教文化参访。','台阶较多，遵守着装指引；不靠近或喂猴子。','sel',['sel-roti']],
 ['sel-blue','selangor','莎阿南蓝色清真寺','shah',1,2,'欣赏莎阿南代表性宗教建筑。','非礼拜访客需确认参观时段、着装与导览要求。','sel',['sel-cendol']],
 ['sel-museum','selangor','苏丹阿南沙博物馆','shah',2,2,'认识雪兰莪的历史与文化。','出发前确认开放及展厅安排。','shah',['sel-cendol']],
 ['sel-sunway','selangor','Sunway Lagoon 双威水上乐园','sunway',1,6,'以主题乐园为重点的一日安排。','建议单独留一天，门票及设施开放以官方为准。','sel',['sel-roti','sel-banana']],
 ['sel-klang','selangor','巴生皇家文化步道','klang',1,4,'通过街区与文化建筑认识巴生。','步道是开放街区，入内参观须另查各场所要求。','klang',['sel-bkt','sel-lontong']],
 ['sel-hill','selangor','瓜拉雪兰莪皇家山 Bukit Melawati','kualaselangor',1,2,'山丘景观与历史遗迹。','与市中心距离较远，提前安排交通。','sel',['sel-soto','sel-ambeng']],
 ['sel-firefly','selangor','甘榜关丹萤火虫体验','kualaselangor',2,2,'将河岸夜间生态体验留作行程重点。','夜间项目需预约并查看天气；不要用闪光灯。','firefly',['sel-soto','sel-ambeng']],
 ['sel-sekinchan','selangor','适耕庄 Sekinchan','sekinchan',1,5,'稻田与乡镇风景的远郊一日。','景观随农作季节变化，不承诺任何日期都有金黄稻田。','sel',['sel-ambeng']],
 ['pen-armenian','penang','乔治市壁画与 Armenian Street','heritage',1,2,'在街巷里发现壁画与老建筑。','壁画散布街区，礼让居民与车辆。','heritage',['pen-char','pen-chee']],
 ['pen-khoo','penang','邱公司 Khoo Kongsi','heritage',2,1.5,'从宗祠工艺认识当地华人文化。','查看参观开放安排，尊重祭祀空间。','heritage',['pen-hokkien']],
 ['pen-jetty','penang','姓氏桥 Clan Jetties','heritage',3,1.5,'水上聚落的生活与文化风景。','这里有居民居住，遵守开放区域和拍摄提醒。','heritage',['pen-char']],
 ['pen-little','penang','乔治市小印度 Little India','town',1,1.5,'步行看看多元文化街区。','购物、用餐与拍摄都先礼貌沟通。','heritage',['pen-kandar','pen-mee']],
 ['pen-road','penang','槟榔律与周边街区','town',2,1.5,'在城市漫步中安排一站小吃。','食摊营业时段不同，出发前确认。','penfood',['pen-cendol','pen-chee']],
 ['pen-kek','penang','极乐寺 Kek Lok Si','airitam',1,2.5,'在亚依淡探索寺庙建筑与景观。','注意台阶、着装和各区域参观安排。','pen',['pen-laksa']],
 ['pen-hill','penang','升旗山 Penang Hill','airitam',2,3,'从城市换到山上景观与步行。','缆车与天气可能影响时间，提前查票务。','pen',['pen-laksa']],
 ['pen-garden','penang','槟城植物园','garden',1,2.5,'为行程留一段植物与绿地散步。','穿舒适鞋，准备饮水，留意天气。','pen',['pen-pasembur','pen-mee']]
];
const travelPlaces=travelPlaceRows.map(([id,city,name,cluster,order,hours,desc,tip,source,food])=>({id,city,name,cluster,order,hours,desc,tip,source,food,map:name+' '+regionNames[city]}));
const routeClusters={
 klcc:{name:'KLCC 地标与公园',foods:['kl-nasi','kl-rendang'],note:'地标、公园和室内参观可按天气调整；甘榜峇鲁美食需另留短途交通。'},
 oldtown:{name:'吉隆坡老城步行线',foods:['kl-cendol','kl-hokkien','kl-chicken'],note:'独立广场、中央艺术坊、茨厂街按区域串联，午间留室内休息。'},
 bukit:{name:'武吉免登饮食线',foods:['kl-satay','kl-roti'],note:'白天街区探索，阿罗街用餐安排在傍晚；按店家实际营业调整。'},
 museum:{name:'吉隆坡艺术与工艺',foods:['kl-banana'],note:'博物馆与十五碑用餐需另留交通时间。'},
 gombak:{name:'黑风洞半日',foods:['sel-roti'],note:'与雪兰莪西部景点相距较远，今天以黑风洞为重点。'},
 shah:{name:'莎阿南文化线',foods:['sel-cendol'],note:'宗教场所优先服从访客时段；不可入内时调整为外围参观。'},
 sunway:{name:'双威主题乐园日',foods:['sel-roti','sel-banana'],note:'主题乐园占用整天，用餐可在双威周边查找，不另排远处景点。'},
 klang:{name:'巴生老城与味道',foods:['sel-bkt','sel-lontong'],note:'文化步道与用餐为一天重点，传统肉骨茶通常含猪肉。'},
 kualaselangor:{name:'瓜拉雪兰莪日落与夜游',foods:['sel-soto','sel-ambeng'],note:'下午皇家山、晚餐后萤火虫体验；需提前预约并安排夜间返程。'},
 sekinchan:{name:'适耕庄远郊日',foods:['sel-ambeng'],note:'适耕庄单独安排一天；美食建议在回程经过瓜拉雪兰莪时尝试。'},
 heritage:{name:'乔治市文化步行线',foods:['pen-char','pen-chee','pen-hokkien'],note:'壁画街、邱公司与姓氏桥按区域串联；避开正午长时间暴晒。'},
 town:{name:'乔治市街区觅食',foods:['pen-kandar','pen-cendol'],note:'小印度与槟榔律之间留步行或短途交通时间。'},
 airitam:{name:'亚依淡寺庙与山景',foods:['pen-laksa'],note:'先极乐寺、再升旗山；缆车排队或天气不佳时删减一站。'},
 garden:{name:'植物园与葛尼周边',foods:['pen-pasembur','pen-mee'],note:'植物园散步后可前往葛尼周边用餐，需要另留交通时间。'}
};
