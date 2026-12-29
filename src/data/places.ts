export const provinces = [{ id: 'guangxi', adcode: 450000, name: '广西', description: '从山水到城市，寻找下一段旅程。' }];
export const cities = [
  { id: 'guilin', provinceId: 'guangxi', name: '桂林', description: '在山水之间，慢慢走。', order: 1 },
  { id: 'nanning', provinceId: 'guangxi', name: '南宁', description: '从一城绿意开始探索。', order: 2 },
];
export const spots = [
  { id: 'elephant-trunk-hill', cityId: 'guilin', name: '象鼻山景区', description: '沿江走走，把山水留在记忆里。', tag: '山水', order: 1 },
  { id: 'two-rivers-four-lakes', cityId: 'guilin', name: '两江四湖', description: '循着水岸，感受桂林的闲适。', tag: '水岸', order: 2 },
  { id: 'longji-terraces', cityId: 'guilin', name: '龙脊梯田', description: '走向层叠田野，看看山间风景。', tag: '田野', order: 3 },
  { id: 'qingxiu-mountain', cityId: 'nanning', name: '青秀山', description: '在绿意中，留一点时间给自己。', tag: '自然', order: 1 },
  { id: 'nanhu-park', cityId: 'nanning', name: '南湖公园', description: '沿湖散步，收集城市里的片刻宁静。', tag: '漫步', order: 2 },
  { id: 'guangxi-museum', cityId: 'nanning', name: '广西民族博物馆', description: '为旅途添一段人文记忆。', tag: '人文', order: 3 },
];

// 城市到访与景点到访共用记录结构，ID 独立，不改动旧记录。
provinces.push({id:'beijing',adcode:110000,name:'北京市',description:'从北京开始，留下你的旅行记忆。'});
cities.push({id:'beijing',provinceId:'beijing',name:'北京',description:'在北京，记录属于你的旅程。',order:3});
spots.push({id:'city-visit-beijing',cityId:'beijing',name:'北京 · 城市到访',description:'记下到访北京的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'tianjin',adcode:120000,name:'天津市',description:'从天津开始，留下你的旅行记忆。'});
cities.push({id:'tianjin',provinceId:'tianjin',name:'天津',description:'在天津，记录属于你的旅程。',order:4});
spots.push({id:'city-visit-tianjin',cityId:'tianjin',name:'天津 · 城市到访',description:'记下到访天津的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'shanghai',adcode:310000,name:'上海市',description:'从上海开始，留下你的旅行记忆。'});
cities.push({id:'shanghai',provinceId:'shanghai',name:'上海',description:'在上海，记录属于你的旅程。',order:5});
spots.push({id:'city-visit-shanghai',cityId:'shanghai',name:'上海 · 城市到访',description:'记下到访上海的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'chongqing',adcode:500000,name:'重庆市',description:'从重庆开始，留下你的旅行记忆。'});
cities.push({id:'chongqing',provinceId:'chongqing',name:'重庆',description:'在重庆，记录属于你的旅程。',order:6});
spots.push({id:'city-visit-chongqing',cityId:'chongqing',name:'重庆 · 城市到访',description:'记下到访重庆的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'jiangsu',adcode:320000,name:'江苏省',description:'从南京开始，留下你的旅行记忆。'});
cities.push({id:'nanjing',provinceId:'jiangsu',name:'南京',description:'在南京，记录属于你的旅程。',order:7});
spots.push({id:'city-visit-nanjing',cityId:'nanjing',name:'南京 · 城市到访',description:'记下到访南京的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'zhejiang',adcode:330000,name:'浙江省',description:'从杭州开始，留下你的旅行记忆。'});
cities.push({id:'hangzhou',provinceId:'zhejiang',name:'杭州',description:'在杭州，记录属于你的旅程。',order:8});
spots.push({id:'city-visit-hangzhou',cityId:'hangzhou',name:'杭州 · 城市到访',description:'记下到访杭州的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'anhui',adcode:340000,name:'安徽省',description:'从合肥开始，留下你的旅行记忆。'});
cities.push({id:'hefei',provinceId:'anhui',name:'合肥',description:'在合肥，记录属于你的旅程。',order:9});
spots.push({id:'city-visit-hefei',cityId:'hefei',name:'合肥 · 城市到访',description:'记下到访合肥的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'fujian',adcode:350000,name:'福建省',description:'从福州开始，留下你的旅行记忆。'});
cities.push({id:'fuzhou',provinceId:'fujian',name:'福州',description:'在福州，记录属于你的旅程。',order:10});
spots.push({id:'city-visit-fuzhou',cityId:'fuzhou',name:'福州 · 城市到访',description:'记下到访福州的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'jiangxi',adcode:360000,name:'江西省',description:'从南昌开始，留下你的旅行记忆。'});
cities.push({id:'nanchang',provinceId:'jiangxi',name:'南昌',description:'在南昌，记录属于你的旅程。',order:11});
spots.push({id:'city-visit-nanchang',cityId:'nanchang',name:'南昌 · 城市到访',description:'记下到访南昌的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'shandong',adcode:370000,name:'山东省',description:'从济南开始，留下你的旅行记忆。'});
cities.push({id:'jinan',provinceId:'shandong',name:'济南',description:'在济南，记录属于你的旅程。',order:12});
spots.push({id:'city-visit-jinan',cityId:'jinan',name:'济南 · 城市到访',description:'记下到访济南的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'henan',adcode:410000,name:'河南省',description:'从郑州开始，留下你的旅行记忆。'});
cities.push({id:'zhengzhou',provinceId:'henan',name:'郑州',description:'在郑州，记录属于你的旅程。',order:13});
spots.push({id:'city-visit-zhengzhou',cityId:'zhengzhou',name:'郑州 · 城市到访',description:'记下到访郑州的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'guangdong',adcode:440000,name:'广东省',description:'从广州开始，留下你的旅行记忆。'});
cities.push({id:'guangzhou',provinceId:'guangdong',name:'广州',description:'在广州，记录属于你的旅程。',order:14});
spots.push({id:'city-visit-guangzhou',cityId:'guangzhou',name:'广州 · 城市到访',description:'记下到访广州的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'hunan',adcode:430000,name:'湖南省',description:'从长沙开始，留下你的旅行记忆。'});
cities.push({id:'changsha',provinceId:'hunan',name:'长沙',description:'在长沙，记录属于你的旅程。',order:15});
spots.push({id:'city-visit-changsha',cityId:'changsha',name:'长沙 · 城市到访',description:'记下到访长沙的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'hubei',adcode:420000,name:'湖北省',description:'从武汉开始，留下你的旅行记忆。'});
cities.push({id:'wuhan',provinceId:'hubei',name:'武汉',description:'在武汉，记录属于你的旅程。',order:16});
spots.push({id:'city-visit-wuhan',cityId:'wuhan',name:'武汉 · 城市到访',description:'记下到访武汉的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'hainan',adcode:460000,name:'海南省',description:'从海口开始，留下你的旅行记忆。'});
cities.push({id:'haikou',provinceId:'hainan',name:'海口',description:'在海口，记录属于你的旅程。',order:17});
spots.push({id:'city-visit-haikou',cityId:'haikou',name:'海口 · 城市到访',description:'记下到访海口的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'sichuan',adcode:510000,name:'四川省',description:'从成都开始，留下你的旅行记忆。'});
cities.push({id:'chengdu',provinceId:'sichuan',name:'成都',description:'在成都，记录属于你的旅程。',order:18});
spots.push({id:'city-visit-chengdu',cityId:'chengdu',name:'成都 · 城市到访',description:'记下到访成都的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'guizhou',adcode:520000,name:'贵州省',description:'从贵阳开始，留下你的旅行记忆。'});
cities.push({id:'guiyang',provinceId:'guizhou',name:'贵阳',description:'在贵阳，记录属于你的旅程。',order:19});
spots.push({id:'city-visit-guiyang',cityId:'guiyang',name:'贵阳 · 城市到访',description:'记下到访贵阳的日期与回忆。',tag:'城市到访',order:1});
provinces.push({id:'yunnan',adcode:530000,name:'云南省',description:'从昆明开始，留下你的旅行记忆。'});
cities.push({id:'kunming',provinceId:'yunnan',name:'昆明',description:'在昆明，记录属于你的旅程。',order:20});
spots.push({id:'city-visit-kunming',cityId:'kunming',name:'昆明 · 城市到访',description:'记下到访昆明的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'hebei',adcode:130000,name:'河北省',description:'探索河北省的旅行记忆。'});
cities.push({id:'shijiazhuang',provinceId:'hebei',name:'石家庄',description:'在石家庄，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-shijiazhuang',cityId:'shijiazhuang',name:'石家庄 · 城市到访',description:'记下到访石家庄的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'shanxi',adcode:140000,name:'山西省',description:'探索山西省的旅行记忆。'});
cities.push({id:'taiyuan',provinceId:'shanxi',name:'太原',description:'在太原，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-taiyuan',cityId:'taiyuan',name:'太原 · 城市到访',description:'记下到访太原的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'neimenggu',adcode:150000,name:'内蒙古',description:'探索内蒙古的旅行记忆。'});
cities.push({id:'huhehaote',provinceId:'neimenggu',name:'呼和浩特',description:'在呼和浩特，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-huhehaote',cityId:'huhehaote',name:'呼和浩特 · 城市到访',description:'记下到访呼和浩特的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'liaoning',adcode:210000,name:'辽宁省',description:'探索辽宁省的旅行记忆。'});
cities.push({id:'shenyang',provinceId:'liaoning',name:'沈阳',description:'在沈阳，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-shenyang',cityId:'shenyang',name:'沈阳 · 城市到访',description:'记下到访沈阳的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'jilin',adcode:220000,name:'吉林省',description:'探索吉林省的旅行记忆。'});
cities.push({id:'changchun',provinceId:'jilin',name:'长春',description:'在长春，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-changchun',cityId:'changchun',name:'长春 · 城市到访',description:'记下到访长春的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'heilongjiang',adcode:230000,name:'黑龙江省',description:'探索黑龙江省的旅行记忆。'});
cities.push({id:'haerbin',provinceId:'heilongjiang',name:'哈尔滨',description:'在哈尔滨，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-haerbin',cityId:'haerbin',name:'哈尔滨 · 城市到访',description:'记下到访哈尔滨的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'xizang',adcode:540000,name:'西藏',description:'探索西藏的旅行记忆。'});
cities.push({id:'lasa',provinceId:'xizang',name:'拉萨',description:'在拉萨，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-lasa',cityId:'lasa',name:'拉萨 · 城市到访',description:'记下到访拉萨的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'shaanxi',adcode:610000,name:'陕西省',description:'探索陕西省的旅行记忆。'});
cities.push({id:'xian',provinceId:'shaanxi',name:'西安',description:'在西安，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-xian',cityId:'xian',name:'西安 · 城市到访',description:'记下到访西安的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'gansu',adcode:620000,name:'甘肃省',description:'探索甘肃省的旅行记忆。'});
cities.push({id:'lanzhou',provinceId:'gansu',name:'兰州',description:'在兰州，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-lanzhou',cityId:'lanzhou',name:'兰州 · 城市到访',description:'记下到访兰州的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'qinghai',adcode:630000,name:'青海省',description:'探索青海省的旅行记忆。'});
cities.push({id:'xining',provinceId:'qinghai',name:'西宁',description:'在西宁，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-xining',cityId:'xining',name:'西宁 · 城市到访',description:'记下到访西宁的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'ningxia',adcode:640000,name:'宁夏',description:'探索宁夏的旅行记忆。'});
cities.push({id:'yinchuan',provinceId:'ningxia',name:'银川',description:'在银川，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-yinchuan',cityId:'yinchuan',name:'银川 · 城市到访',description:'记下到访银川的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'xinjiang',adcode:650000,name:'新疆',description:'探索新疆的旅行记忆。'});
cities.push({id:'wulumuqi',provinceId:'xinjiang',name:'乌鲁木齐',description:'在乌鲁木齐，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-wulumuqi',cityId:'wulumuqi',name:'乌鲁木齐 · 城市到访',description:'记下到访乌鲁木齐的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'taiwan',adcode:710000,name:'台湾省',description:'探索台湾省的旅行记忆。'});
cities.push({id:'taipei',provinceId:'taiwan',name:'台北',description:'在台北，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-taipei',cityId:'taipei',name:'台北 · 城市到访',description:'记下到访台北的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'xianggang',adcode:810000,name:'香港',description:'探索香港的旅行记忆。'});
cities.push({id:'hongkong',provinceId:'xianggang',name:'香港',description:'在香港，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-hongkong',cityId:'hongkong',name:'香港 · 城市到访',description:'记下到访香港的日期与回忆。',tag:'城市到访',order:1});

provinces.push({id:'aomen',adcode:820000,name:'澳门',description:'探索澳门的旅行记忆。'});
cities.push({id:'macau',provinceId:'aomen',name:'澳门',description:'在澳门，记录属于你的旅程。',order:1});
spots.push({id:'city-visit-macau',cityId:'macau',name:'澳门 · 城市到访',description:'记下到访澳门的日期与回忆。',tag:'城市到访',order:1});
import prefectures from './prefectures.json';

// 地级数据：modood/Administrative-divisions-of-China，2023 年数据，WTFPL。
for (const item of prefectures) {
  const province = provinces.find(p => String(p.adcode).slice(0, 2) === item.provinceCode);
  if (!province || item.name === '市辖区' || item.name === '县' || item.name === '省直辖县级行政区划' || item.name === '自治区直辖县级行政区划') continue;
  const short = item.name.replace(/市$/, '');
  if (cities.some(c => c.provinceId === province.id && (c.name === short || c.name === item.name))) continue;
  const id = `prefecture-${item.code}`;
  cities.push({id,provinceId:province.id,name:item.name,description:`记录${item.name}的旅行回忆。`,order:100+Number(item.code)});
  spots.push({id:`city-visit-${id}`,cityId:id,name:`${item.name} · 城市到访`,description:`记下到访${item.name}的日期与回忆。`,tag:'城市到访',order:1});
}
