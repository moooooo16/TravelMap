// Written by tools/enrich.mjs: do not edit.
const WIKI = {
 "Statue of Liberty": {
  "title": "Statue of Liberty",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg/960px-Front_view_of_Statue_of_Liberty_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6892,
  "lng": -74.0444,
  "site": "http://www.nps.gov/stli/index.htm",
  "about": "自由女神像（英语：Statue of Liberty）又名自由照耀世界（英语：Liberty Enlightening the World，法语：La Liberté éclairant le monde），是位于美国纽约港自由岛的巨型古典主义塑像，由弗雷德里克·奥古斯特·巴托尔迪设计，古斯塔夫·埃菲尔建造，1886年10月28日落成，是法国人民送给美国人民的礼物，用以庆祝美国独立以及两国之间的盟友关系。塑像人物是身穿长袍的女子，代表罗马神话中的自主神，她右手高举火炬，左手的册子上用罗马数字写有美国独立宣言签署日期：“JULY IV MDCCLXXVI”（1776年7月4日），脚下还有断裂的锁链。这座塑像是自由和美国的象征，也是对外来移民的欢迎信号。\n法国法学教授和政治家爱德华·勒内·德·拉布莱曾于1865年提议，法国和美国人民应该共同制作美国独立一百周年的纪念品，他的构想可能是出于当时南北战争以北军胜利且奴隶制寿终正寝结束之故。巴托尔迪正是受拉布莱启发而开始设计塑像，但由于当时法国的政治形势陷入困境，因此塑像建造工作直到19世纪70年代初才展开。1875年，拉布莱提出法国为塑像注资，美国提供场地并制造底座。",
  "lang": "zh",
  "page": "自由女神像"
 },
 "Ellis Island": {
  "title": "Ellis Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Aerial_view_of_Ellis_Island%2C_Jersey_City%2C_New_Jersey_LCCN2011635626_-_cropped_balance.jpg/960px-Aerial_view_of_Ellis_Island%2C_Jersey_City%2C_New_Jersey_LCCN2011635626_-_cropped_balance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6994,
  "lng": -74.0397,
  "site": "https://www.nps.gov/elis",
  "about": "埃利斯岛（英语：Ellis Island，又译埃利斯岛、爱丽丝岛）是位于美国纽约州及新泽西州纽约港内的一个岛屿。与自由女神像的所在地自由岛相邻。埃利斯岛在1892年1月1日到1954年11月12日期间是移民管理局的所在地。许多来自欧洲的移民在这里踏上美国的土地，进行身体检查和接受移民官的询问。1998年，美国最高法院裁定埃利斯岛因填海而产生陆地原属新泽西州的水域，所以大部分的埃利斯岛范围属于新泽西州。目前，埃利斯岛上的移民管理局已经改建为移民博物馆（Immigration museum）并对外开放民众参观。",
  "lang": "zh",
  "page": "埃利斯島"
 },
 "Governors Island": {
  "title": "Governors Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Governors_Island_from_One_World_Observatory_2017.jpg/960px-Governors_Island_from_One_World_Observatory_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6914,
  "lng": -74.0161,
  "about": "总督岛（英语：Governors Island）是美国纽约市上纽约湾的一个岛屿，岛名来自美国独立战争之前由英国君主任命的纽约殖民地总督，位于曼哈顿岛以南约半英里处，在行政区划上属于曼哈顿区。在20世纪前期，由于纽约地铁工程挖出的土砂填埋在此，使得该岛面积大幅增加，布鲁克林-炮台公园隧道亦利用该岛设立通风井。现在该岛在全年对外开放，是著名观光景点，其上设有总督岛国家纪念区。",
  "lang": "zh",
  "page": "總督島"
 },
 "The Battery (Manhattan)": {
  "title": "The Battery (Manhattan)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Battery_Park.JPG/960px-Battery_Park.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7036,
  "lng": -74.0161,
  "about": "炮台公园（英语：Battery Park）位于美国纽约市曼哈顿的最南端，詹姆斯·沃森之家对面，面积约21英亩。公园名称来自于17世纪时架设于曼哈顿岛南端的炮台。\n公园建造于19世纪，由填海而成，成为了曼哈顿岛上密集的建筑群中的一块绿地，布鲁克林-炮台公园隧道通过该园下方。在园内可以看到纽约港和新泽西州，往南可以眺望自由女神像。",
  "lang": "zh",
  "page": "砲台公園"
 },
 "Staten Island Ferry": {
  "title": "Staten Island Ferry",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Spirit_of_America_-_Staten_Island_Ferry.jpg/960px-Spirit_of_America_-_Staten_Island_Ferry.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://www.nyc.gov/html/dot/html/ferrybus/staten-island-ferry.shtml",
  "about": "史泰登岛渡轮（英语：Staten Island Ferry）是一条位于美国纽约港内的渡轮路线，由纽约市交通局（NYC DOT）所营运，连接纽约市的曼哈顿炮台公园的南码头与史泰登岛的圣乔治渡轮码头。\n这一条连接曼哈顿与史泰登岛的渡轮路线是全美国最繁忙的渡轮路线，每年大约载运一千九百万名乘客跨越8.4公里（5.2英里）长的航线。史泰登岛渡轮全年365日，每日24小时都行驶。过去搭乘渡轮需要付少许的费用，但与纽约地铁收费相比，史岛渡轮相对下便宜许多；不过自1997年7月4日开始，该渡轮停止收费，成为免费渡轮。\n史泰登岛渡轮目前总共有九艘船，分为四种级别（Kennedy、Barberi、Austen 以及 Molinari 级，部分将由新的 Ollis 级取代）。",
  "lang": "zh",
  "page": "史泰登島渡輪"
 },
 "NYC Ferry": {
  "title": "NYC Ferry",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/NYC_Ferry.jpg/960px-NYC_Ferry.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.ferry.nyc",
  "about": "NYC Ferry is a public network of ferry routes in New York City operated by Hornblower Cruises. As of August 2023, there are six routes, as well as one seasonal route, connecting 25 ferry piers across all five boroughs. NYC Ferry has the largest passenger fleet in the United States with a total of 38 vessels, providing between 20 and 90 minute service on each of the routes, depending on the season.",
  "lang": "en",
  "page": "NYC Ferry"
 },
 "Wall Street": {
  "title": "Wall Street",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Wall_Street_%2855314253740%29.jpg/960px-Wall_Street_%2855314253740%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "华尔街（英语：Wall Street）是一条位于美国纽约市下曼哈顿的狭窄街道，西起百老汇三一教堂，向东一路延伸至东河旁的南街，是横跨纽约曼哈顿的金融中心。今日，“华尔街”一词已超越这条街道本身，成为附近区域的代称，同时也可以借指对整个美国经济具有影响力的金融市场和金融机构。\n华尔街是纽约证券交易所与纳斯达克的总部所在，美国证券交易所、纽约商品期货交易所和纽约贸易局也曾将总部设在这里。纽约市依靠华尔街成为了世界最具经济活力之城和首屈一指的金融中心。不过，现时许多金融公司已经把总部迁离华尔街，取而代之的是曼哈顿的中城，以及纽约市其他外围地带诸如长岛、威斯特彻斯特郡等地。",
  "lang": "zh",
  "page": "华尔街"
 },
 "Charging Bull": {
  "title": "Charging Bull",
  "img": "",
  "lat": 40.7056,
  "lng": -74.0134,
  "site": "http://chargingbull.com/",
  "about": "华尔街铜牛（英语：Charging Bull，有时称为Wall Street Bull或Bowling Green Bull），是位于美国纽约曼哈顿区鲍林格林公园的一座铜质公牛塑像。该铜牛原是意大利艺术家阿图罗·迪·莫迪卡创作的街头游击艺术，现已成为华尔街颇具人气的永久地标。\n铜牛重达7,100磅（3,200千克），长约16英尺（4.9米），高约11英尺（3.4米）。这座巨大的公牛臀部翘起，头部略低，仿佛正在向前冲，这种姿势象征着牛市的乐观与景气。公牛塑像不仅是每天有数千人参观的热门景点，还是纽约和华尔街最显著的地标，更是华尔街金融区的象征。\n在Outdoor Monuments of Manhattan: A Historical Guide一书中，迪安娜·杜兰特这样描绘公牛雕像：\n\n公牛略低着头，鼻子闪闪发亮，又长又尖的牛角好像正在向前顶。公牛仿佛带着怒气，相当危险。它肌肉发达的身躯向一侧倾斜，尾巴弯曲像鞭子一样，看上去活力十足，颇有动感。\n雕像表面的青铜色泽和金属质感凸显了公牛的力量。雕像设置成让游客在四周都能欣赏，这意味着公牛本身的运动方向并不固定，这从公牛扭动的身体上也可以看出。",
  "lang": "zh",
  "page": "华尔街铜牛"
 },
 "George Gustav Heye Center": {
  "title": "George Gustav Heye Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/The_National_Museum_of_the_American_Indian%E2%80%93New_York_%28George_Gustav_Heye_Center%29_%2851522244534%29.jpg/960px-The_National_Museum_of_the_American_Indian%E2%80%93New_York_%28George_Gustav_Heye_Center%29_%2851522244534%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7042,
  "lng": -74.0139,
  "site": "http://www.nmai.si.edu/subpage.cfm?subpage=visitor&second=ny",
  "about": "The National Museum of the American Indian–New York, the George Gustav Heye Center, is a branch of the National Museum of the American Indian at the Alexander Hamilton U.S. Custom House in Manhattan, New York City. The museum is part of the Smithsonian Institution. The center features contemporary and historical exhibits of art and artifacts by and about Native Americans.\nThe center has its origin in the Museum of the American Indian founded by George Heye in 1916.",
  "lang": "en",
  "page": "George Gustav Heye Center"
 },
 "National September 11 Memorial & Museum": {
  "title": "National September 11 Memorial & Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/9-11_Memorial_and_Museum_%2828815276064%29.jpg/960px-9-11_Memorial_and_Museum_%2828815276064%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7117,
  "lng": -74.0136,
  "site": "http://www.national911memorial.org",
  "about": "九一一国家纪念博物馆（英语：National September 11 Memorial & Museum），又称九一一事件纪念馆，是为了凭吊2001年美国九一一袭击事件2,977名罹难者和1993年世界贸易中心爆炸案6名被害人所设立的纪念园区和博物馆。纪念馆位于世界贸易中心的双塔遗址，双塔在袭击中已倒塌。该场馆由非盈利公司运作，旨在筹募资金、组织活动、占有并管理位于世贸中心地址的纪念馆和博物馆。\n在世贸中心遇袭及崩塌后，建立纪念馆旋即提上日程，以缅怀遇难者和救援烈士。世贸中心纪念馆竞赛的获胜者是来自以色列建筑师迈克·阿拉德（Michael Arad），效力于纽约和旧金山的汉德尔（Handel）建筑公司。阿拉德与彼得·沃克庭院公司合作，设计了场地树林和双塔旧址上的两个方形水池。2006年8月，世贸中心纪念基金会和纽约与新泽西港务局开始大规模建设纪念馆和博物馆。设计依从了丹尼尔·里伯斯金原先的设计，将场地纪念馆从最初的街面70英尺（21米）以下降至街面30英尺（9.1米）以下。里伯斯金希望将建筑建在双塔遗址之上，而阿拉德是决赛选手中唯一反对他的人。2007年，世贸中心纪念基金会更名为九一一国家纪念博物馆。",
  "lang": "zh",
  "page": "九一一國家紀念博物館"
 },
 "One World Trade Center": {
  "title": "One World Trade Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Lower_Manhattan_Skyline_2026_013.jpg/960px-Lower_Manhattan_Skyline_2026_013.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7131,
  "lng": -74.0133,
  "site": "https://www.onewtc.com",
  "about": "世界贸易中心一号大楼（英语：One World Trade Center，亦写作1 World Trade Center），也称为世贸一号楼（1 WTC）、自由塔（英语：Freedom Tower），是一座位于位于美国纽约曼哈顿下城的摩天大楼，也是重建后的世界贸易中心的主体建筑。该建筑是由SOM建筑设计事务所的大卫·柴尔斯设计，总楼层共地上104层、地下5层楼高，当前该大厦是美国最高的建筑、纽约第一高楼、西半球最高的建筑，亦是世界第七高的建筑。\n该建筑沿用了九一一袭击事件前原世界贸易中心北塔的正式名称。并在九一一事件后，矗立在占地16英亩（6.5公顷）的世界贸易中心遗址的西北角，位于原六号大楼的原址上兴建。西邻西边公路、北邻维西街、南邻富尔顿街，东邻华盛顿街。\n2006年4月27日，一号大楼正式进行地基的建设工作。2009年3月26日，纽约与新泽西港务局确认该建筑的正式名称为“世界贸易中心一号大楼”，而不是俗称“自由塔”，整体工事约于2012年4月30日完工，超越了帝国大厦成为纽约市最高的建筑，该塔的钢结构于2012年8月30日封顶。",
  "lang": "zh",
  "page": "世界貿易中心一號大樓"
 },
 "World Trade Center station (PATH)": {
  "title": "World Trade Center station (PATH)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Oculus_World_Trade_Center_-_August_18_2016.jpg/960px-Oculus_World_Trade_Center_-_August_18_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7115,
  "lng": -74.0114,
  "about": "世界贸易中心车站（英语：World Trade Center station）是位于美国纽约曼哈顿下城的环形回车式捷运车站，属于世界贸易中心建筑群的一部分，为纽新港务局过哈德逊河捷运（PATH）的东端终点站，也是PATH系统的纽瓦克宾州车站–世贸中心、霍伯肯–世贸中心等2个交路的端点站。\n它最初以哈德逊终点站（Hudson Terminal）为名于1909年7月19日开始营运，后来随着世界贸易中心的兴建而在1971年转用新站、同时改为现名。该车站在九一一袭击事件时遭到毁坏，直到2003年启用临时站才恢复营运。2016年3月3日以世界贸易中心交通枢纽（World Trade Center Transportation Hub）为名启用。新车站由西班牙建筑师圣地亚哥·卡拉特拉瓦设计，设计概念称为“眼窗”（Oculus），是从一位孩童手中释放鸽子而来，白色建物外观矗立在金融区世贸中心1号大楼等摩天大楼之间，突出的造型获CNN评为2016年9大新地标之一。",
  "lang": "zh",
  "page": "世界貿易中心車站 (PATH)"
 },
 "Brooklyn Bridge": {
  "title": "Brooklyn Bridge",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Brooklyn_Bridge_and_the_Lower_Manhattan_skyline_from_Pebble_Beach%2C_New_York.jpg/960px-Brooklyn_Bridge_and_the_Lower_Manhattan_skyline_from_Pebble_Beach%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7057,
  "lng": -73.9964,
  "about": "布鲁克林大桥（英语：Brooklyn Bridge），原称为纽约与布鲁克林大桥（英语：New York and Brooklyn Bridge）或东河大桥（英语：East River Bridge），是一座位于美国纽约州纽约市的混合型斜拉/悬索桥，该桥梁跨越东河，连接曼哈顿和布鲁克林两个行政区。该桥于1883年5月24日启用，是东河上的第一座固定桥，也是美国最古老的悬索桥之一。同时也是当时全球最长的悬索桥，主跨长度为1595.5英尺（486.3米），桥面高于平均高水位127英尺（38.7米）。\n在19世纪初期，曾有提出建造一座连接曼哈顿和布鲁克林的桥的建议，最终这一提议促成由约翰·奥古斯塔斯·罗布林设计的布鲁克林大桥。该桥的首席工程师由罗布林的儿子华盛顿·罗布林担任，他的妻子艾米莉·沃伦·罗布林也提供了协助。桥梁的建设工程始于1870年，由控制着坦慕尼协会的纽约桥梁公司负责监督。然而，由于许多争议和设计的创新性，该项目的兴建共耗时长达13年。并在启用以来经历了多次改建，曾用于运载马车和高架铁路，1950年，为了应对不断纽约市增加的交通流量，东河上还建造了其他桥梁和隧道。",
  "lang": "zh",
  "page": "布魯克林大橋"
 },
 "South Street Seaport": {
  "title": "South Street Seaport",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/South_Street_Seaport%2C_Detroit_Photographic_Company_%280616%29.jpg/960px-South_Street_Seaport%2C_Detroit_Photographic_Company_%280616%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7061,
  "lng": -74.0033,
  "site": "https://www.seaportdistrict.nyc/",
  "about": "南街海港（英语：South Street Seaport）是美国纽约市曼哈顿的一个历史街区，位于富尔顿街与东河交汇处，毗邻金融区。南街海港是一个指定历史街区，与毗邻的金融区不同。这里拥有一些曼哈顿下城最古老的建筑，为该市19世纪初商业建筑最大的集中地，包括修复的建筑、帆船、前富尔顿鱼市场，现代旅游商场，特色食品，购物和夜生活，以及眺望布鲁克林大桥。在海港入口处是泰坦尼克号纪念灯塔。",
  "lang": "zh",
  "page": "南街海港"
 },
 "Chinatown, Manhattan": {
  "title": "Chinatown, Manhattan",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/2024-05-20_13_32_04_View_west_along_East_Broadway_from_the_Manhattan_Bridge_in_Manhattan%2C_New_York_City%2C_New_York.jpg/960px-2024-05-20_13_32_04_View_west_along_East_Broadway_from_the_Manhattan_Bridge_in_Manhattan%2C_New_York_City%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.715,
  "lng": -73.997,
  "site": "http://www.explorechinatown.com",
  "about": "曼哈顿华埠（英语：Chinatown, Manhattan），又称曼哈顿中国城、曼哈顿唐人街，是美国纽约市曼哈顿的一个地区。\n1980年代后，此地区已经超过旧金山华埠成为西半球最大的唐人街。",
  "lang": "zh",
  "page": "曼哈頓華埠"
 },
 "Tenement Museum": {
  "title": "Tenement Museum",
  "img": "",
  "about": "Tenement Museum may refer to:\n\nLower East Side Tenement Museum, a museum in Manhattan, New York City.\n14 Henrietta Street, a museum in Dublin, Ireland.",
  "lang": "en",
  "page": "Tenement Museum"
 },
 "Katz's Delicatessen": {
  "title": "Katz's Delicatessen",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Katz%27s_Delicatessen_%2851623899326%29.jpg/960px-Katz%27s_Delicatessen_%2851623899326%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7223,
  "lng": -73.9874,
  "site": "https://katzsdelicatessen.com",
  "about": "Katz's Delicatessen, also known as Katz's of New York City, is a Jewish deli at 205 East Houston Street, on the southwest corner of Houston and Ludlow Streets on the Lower East Side of Manhattan in New York City. Although its menu is inspired by culturally Jewish foods, Katz's Delicatessen is not kosher.\nSince its founding in 1888, it has been popular among locals and tourists alike for its pastrami on rye, which is considered among New York's best.",
  "lang": "en",
  "page": "Katz's Delicatessen"
 },
 "SoHo, Manhattan": {
  "title": "SoHo, Manhattan",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Cast_Iron_Grand_Crosby_jeh_crop.jpg/960px-Cast_Iron_Grand_Crosby_jeh_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7242,
  "lng": -74.0011,
  "about": "苏豪区（英语：SoHo 或 Soho）是纽约市曼哈顿下城的一个街区。自 20 世纪起是许多纽约艺术家的阁楼和艺术画廊的所在地，以各种商店而闻名，有许多时尚高档精品店以及国内和国际连锁店。该地区是市中心再生和提升的成功典型案例，在区域内的社会经济、文化、政治和建筑发展等面向，都同步得到推升发展。\n“SoHo”源自于“休斯顿街以南”的地区代称，是城市规划师Chester Rapkin 于 1962 年创造，他撰写出版“南休斯顿工业区研究”，也称为《Rapkin 报告》。\n整个苏豪区大致包含在1973 年纽约市地标保护委员会所指定的“苏豪铸铁历史区”(SoHo –Cast Iron Historic District)。该区于 2010 年受指定延长，并于 1978 年被列入国家史迹名录，并受宣布为国家历史地标。 SoHo 区由 26 个街区和大约 500 座建筑物组成， 区内建筑融合有许多铸铁的元素，在街区人行道上多铺排有比利时铺地石。 \n苏豪区是以北面的休斯敦街、东面的拉斐特街、南面的运河街与西面的瓦瑞克街为界。",
  "lang": "zh",
  "page": "紐約蘇豪區"
 },
 "Museum of Ice Cream": {
  "title": "Museum of Ice Cream",
  "img": "",
  "site": "https://www.museumoficecream.com/",
  "about": "Museum of Ice Cream (MoIC) is an immersive or experiential museum brand, sometimes referred to as a selfie museum. It operates in several cities across the United States and also has a location in Singapore, which opened in August 2021.\nIts locations and exhibits are aimed at providing fun and immersive experiences. All MoIC exhibits are presented with experimental design and color tones, with many exhibits color drenching in a vibrant color such as pink.",
  "lang": "en",
  "page": "Museum of Ice Cream"
 },
 "Greenwich Village": {
  "title": "Greenwich Village",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Greenwich_Village_%2827483343909%29.jpg/960px-Greenwich_Village_%2827483343909%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7336,
  "lng": -74.0028,
  "about": "格林尼治村（英语：Greenwich Village）是纽约市曼哈顿南部下西城的一个大型居住区，大部分居民为中产阶级家庭，但在19世纪后期和20世纪上中叶却以波希米亚主义首都和垮掉的一代诞生地著称。具有讽刺意味的是，该区最初吸引人的那些特征最终导致其走向中产阶级化和商业化。\n格林尼治村得名于荷兰语 “Groenwijck”,意即“绿色区域”。",
  "lang": "zh",
  "page": "格林尼治村"
 },
 "Washington Square Park": {
  "title": "Washington Square Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Washington_Square_Arch-Isabella.jpg/960px-Washington_Square_Arch-Isabella.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7308,
  "lng": -73.9975,
  "site": "https://www.nycgovparks.org/parks/washington-square-park",
  "about": "华盛顿广场公园（Washington Square Park），是位于纽约市的一个公园，为曼哈顿格林尼治村的主要地标，也是热门的见面场地和艺文活动场地。公园内的喷泉已成为纽约市最著名的景点之一，当地居民和游客都会前去拜访。公园周边的建筑大多属于纽约大学的财产，一些是纽约大学自行建设的，另一些是后来才变成教学用和住宅用的建筑。纽约大学会租用华盛顿广场公园作为毕业典礼的场地，以拱门为主要象征，校方也希望此公园能成为校园的重心。早在1922年，纽约大学校长就预言，他们会接管整座公园独自使用，但是目前并未成真。当地居民认为公园是其周边社区最重要的一个场所，所以已发起多次大规模的活动来保存它。",
  "lang": "zh",
  "page": "華盛頓廣場公園"
 },
 "New York University": {
  "title": "New York University",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/New_York_University_Seal.svg/960px-New_York_University_Seal.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.73,
  "lng": -73.995,
  "site": "https://nyu.edu",
  "about": "纽约大学（英语：New York University，缩写为NYU），于1831年成立，是一所位于纽约市曼哈顿的研究型私立大学。主要的校区位于曼哈顿格林威治村的附近区域，以华盛顿广场为中心，是全美国境内规模最大的私立非营利高等教育机构。\n纽约大学由18个学院和研究所组成，大部分的校舍集中于曼哈顿和布鲁克林下城，并设有阿布扎比纽约大学和上海纽约大学分校区，同时在伦敦、阿克拉、布宜诺斯艾利斯、悉尼、柏林、巴黎、布拉格、马德里、佛罗伦萨、特拉维夫和华盛顿哥伦比亚特区设立11个全球学术中心。\n2024《QS世界大学排名》、2023《泰晤士高等教育》、2023《美国新闻与世界报道》和2022《世界大学学术排名》共同将纽约大学列为全球最顶尖的40所大学的其中一员。\n截止2020年10月，纽约大学的校友、教授及研究人员共有38名诺贝尔奖得主(世界第17)、5名菲尔兹奖(世界第13)、8名图灵奖得主(世界第7)、4名阿贝尔奖得主(与普林斯顿并列世界第1)，9名美国国家科学奖章得主，16名普利策奖得主，以及全美大学最多的22名奥斯卡金像奖得主。此外，还拥有多名艾美奖、阿贝尔奖、托尼奖、麦克阿瑟奖、古根海姆奖得主。",
  "lang": "zh",
  "page": "纽约大学"
 },
 "High Line": {
  "title": "High Line",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/High_Line_Park%2C_Section_1a.jpg/960px-High_Line_Park%2C_Section_1a.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://www.thehighline.org/",
  "about": "高架公园（英语：High Line Park，英语常称：High Line，台湾俗称纽约空中铁道公园）是位于美国纽约市曼哈顿弃用的纽约中央铁路西区线一个高架桥上的绿道和带状公园，长达1.45英里（2.33千米）。 这座公园的设计理念来自法国巴黎的绿荫步道，后者1993年建成。",
  "lang": "zh",
  "page": "高線公園"
 },
 "Whitney Museum of American Art": {
  "title": "Whitney Museum of American Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Whitney_Museum_of_American_Art_%2849051573133%29.jpg/960px-Whitney_Museum_of_American_Art_%2849051573133%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7396,
  "lng": -74.0089,
  "site": "https://whitney.org/",
  "about": "惠特尼美国艺术博物馆（英语：Whitney Museum of American Art），由葛楚·范德伯尔特·惠特尼女士（Gertrude Vanderbilt Whitney）于1931年成立，位于纽约曼哈顿。",
  "lang": "zh",
  "page": "惠特尼美国艺术博物馆"
 },
 "Little Island at Pier 55": {
  "title": "Little Island at Pier 55",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Little_Island_at_Pier_55.jpg/960px-Little_Island_at_Pier_55.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7419,
  "lng": -74.0103,
  "site": "https://littleisland.org",
  "about": "Little Island at Pier 55 (stylized as Little Island @Pier55) is an artificial island and a public park within Hudson River Park, just off the western coast of Manhattan in New York City. Designed by Heatherwick Studio, it is near the intersection of West Street and West 13th Street in the Meatpacking District and Chelsea neighborhoods of Manhattan. It is located atop Hudson River's Pier 55, connected to the rest of Hudson River Park by footbridges at 13th and 14th Streets.",
  "lang": "en",
  "page": "Little Island at Pier 55"
 },
 "Chelsea Market": {
  "title": "Chelsea Market",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Chelsea_Market_%2849052085186%29.jpg/960px-Chelsea_Market_%2849052085186%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7425,
  "lng": -74.0061,
  "site": "http://www.chelseamarket.com/",
  "about": "雀儿喜市场（Chelsea Market）是美国纽约市的一座食品市场、办公楼、电视制作设施。位于雀儿喜。这座建筑修建于1890年代，原本为饼乾和休闲食品品牌纳贝斯克的厂房，知名的奥利奥饼干曾在此发明及生产。大楼于1990年代改建，地面层为零售空间，上面楼层为办公室，现在由Google的母公司Alphabet Inc.所有。",
  "lang": "zh",
  "page": "雀兒喜市場"
 },
 "Flatiron Building": {
  "title": "Flatiron Building",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Edificio_Fuller_%28Flatiron%29_en_2010_desde_el_Empire_State_crop_boxin.jpg/960px-Edificio_Fuller_%28Flatiron%29_en_2010_desde_el_Empire_State_crop_boxin.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7411,
  "lng": -73.9897,
  "about": "熨斗大厦（英语：Flatiron Building），建造时称为福勒大厦（英语：Fuller Building），在1902年完工，当时为美国纽约市最高的大楼之一，同时也是早期摩天大楼的代表作、钢架建筑的先驱。地址为曼哈顿岛第五大道175号，坐落在23街、百老汇大道和第五大道交叉的一个三角形的街区上，尖头指向麦迪逊广场的南边。大楼周边的社区称为熨斗区。",
  "lang": "zh",
  "page": "熨斗大廈"
 },
 "Vessel (structure)": {
  "title": "Vessel (structure)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Hudson_Yards_Plaza_March_2019_53.jpg/960px-Hudson_Yards_Plaza_March_2019_53.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7538,
  "lng": -74.0022,
  "site": "https://www.hudsonyardsnewyork.com/discover/vessel/",
  "about": "Vessel（TKA，意为暂定名称）是位于纽约市曼哈顿哈德逊城市广场的一处公共建筑物和地标。2017年4月开始施工，于2019年3月15日开放。\n建筑物由英国设计师托马斯·赫斯维克所设计，精心制作的蜂窝结构楼高16层，包含154层楼梯，2500级阶梯和80个观景台，供游客攀爬。Vessel是哈德逊城市广场开发计划的一部分。其最终成本预计为2亿美元。\n2021年1月，在Vessel发生了一连串的自杀事件后，Vessel被无限期关闭，不对公众开放。Vessel在2021年5月底重新开放。2021年7月29日，一名十四岁男童跳楼自杀，建物无限期关闭直至2026年2月27日。\n建筑物的名称是暂定名称，注明了TKA缩写，意思是“暂时被称为”（Temporarily Known As）。建筑物的拥有人请求公众给它一个正式名称，而且有一个网站给它命名。",
  "lang": "zh",
  "page": "Vessel (建築物)"
 },
 "30 Hudson Yards": {
  "title": "30 Hudson Yards",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Hudson_Yards_from_Hudson_Commons_%2895131p%29_%2830_Hudson_Yards%29.jpg/960px-Hudson_Yards_from_Hudson_Commons_%2895131p%29_%2830_Hudson_Yards%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7541,
  "lng": -74.0008,
  "site": "http://www.hudsonyardsnewyork.com/office/30-hudson-yards",
  "about": "哈德逊城市广场30号（英语：30 Hudson Yards）是位于美国纽约曼哈顿西城的一处办公楼。该办公楼为哈德逊城市广场的一部分。哈德逊城市广场开发计划旨在利用纽约大都会运输署所拥有的西城车辆段上盖空间进行都市开发。它于2019年3月15日开幕。",
  "lang": "zh",
  "page": "哈德逊城市广场30号"
 },
 "Empire State Building": {
  "title": "Empire State Building",
  "img": "https://upload.wikimedia.org/wikipedia/commons/1/10/Empire_State_Building_%28aerial_view%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.7483,
  "lng": -73.9856,
  "site": "https://www.esbnyc.com/",
  "about": "帝国大厦（英语：Empire State Building）是位于美国纽约市曼哈顿中城的超高层摩天大楼，为什里夫、兰姆和哈蒙建筑公司所设计的装饰艺术风格建筑，于1930年至1931年期间兴建。其名称取自纽约市所在的纽约州之昵称──帝国州。建筑主体高度为1,250英尺（381米），包括楼顶天线的总高度为1,454英尺（443.2米），保持世界最高建筑纪录长达41年。在同样位于纽约的世界贸易中心于1970年封顶之前，一直是世界第一高楼；九一一袭击事件后，其再度成为纽约市第一高楼，直到2012年被世界贸易中心一号大楼超越。截至2023年，其为纽约市第七高的建筑，美国第九高的已建成摩天大楼，也是世界第54栋、美洲第六高的独立式建筑。\n帝国大厦位于曼哈顿中城南区的第五大道350号、西33街与西34街之间，该地区过去曾于1893年兴建为华尔道夫酒店。1929年，帝国大厦收购了该地点，并制定了兴建新摩天大楼的计划。再经过15次的更改后，才确定将以世界上最高的建筑计划开始兴建，建筑于1930年3月17日动工，并在13个半月后于1931年5月1日向公众开放。",
  "lang": "zh",
  "page": "帝国大厦"
 },
 "Madison Square Garden": {
  "title": "Madison Square Garden",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Madison_Square_Garden_%28MSG%29_-_Full_%2848124330357%29.jpg/960px-Madison_Square_Garden_%28MSG%29_-_Full_%2848124330357%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7506,
  "lng": -73.9936,
  "site": "https://www.msg.com/madison-square-garden/",
  "about": "麦迪逊广场花园（英语：Madison Square Garden，缩写为MSG）是美国纽约州纽约市的一座著名体育场馆，位于宾夕法尼亚车站的建址之上，是许多大型体育比赛、演唱会和政治活动的举办地。亦同是国家篮球协会（NBA）纽约尼克斯和国家冰球联盟（NHL）纽约游骑兵队之主场。\n麦迪逊广场花园始建于1879年，因原址位于麦迪逊广场而得名，其后虽然于1925年和1968年两次迁往新址，但是名称并未改变。\n目前的麦迪逊广场花园是1968年2月11日开幕，被认同是纽约大都会区最悠久也是最活跃的运动场地之一，其地位一向被世界诸多各国表演者视为演唱会最高舞台，能够在麦迪逊广场花园表演视为终身荣幸。\n麦迪逊同时也是NHL和NBA最悠久的主场馆，另外由售票纪录来看，也是世界第三大的娱乐表演场地，仅次于英格兰的曼彻斯特竞技场与O2体育馆。\n在2013年，由售票纪录来看麦迪逊为世界第23名的娱乐表演场地",
  "lang": "zh",
  "page": "麦迪逊广场花园"
 },
 "Macy's Herald Square": {
  "title": "Macy's Herald Square",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/NYC-manhattan-macys.jpg/960px-NYC-manhattan-macys.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7503,
  "lng": -73.9883,
  "site": "https://l.macys.com/new-york-ny",
  "about": "Macy's Herald Square (originally named the R. H. Macy and Company Store) is a department store building on West 34th Street at Herald Square in New York City, New York, United States. It was designed by A. W. Cordes and Theodore de Lemos for Isidor and Nathan Straus, and opened in 1902; expansions designed by Robert D. Kohn opened in 1924, 1928, and 1931, and completed the present-day building. It is the flagship store of the Macy's department store chain, and the headquarters of its holding company Macy's, Inc.",
  "lang": "en",
  "page": "Macy's Herald Square"
 },
 "Morgan Library & Museum": {
  "title": "Morgan Library & Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Morgan_Library_%26_Museum%2C_New_York_2017_02.jpg/960px-Morgan_Library_%26_Museum%2C_New_York_2017_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7492,
  "lng": -73.9814,
  "site": "https://www.themorgan.org/",
  "about": "摩根图书馆与博物馆位于纽约麦迪逊大道上，是著名银行家约翰·皮尔庞特·摩根的儿子小摩根成立的图书馆。\n图书馆由数个建筑组成。主楼是知名建筑师查尔斯·麦格金（Charles McKim）设计的，副楼的建筑师是本杰明·莫里斯（Benjamin Wistar Morris）。图书馆还包括一栋19世纪建造的意大利风格褐石建筑。这座建筑位于麦迪逊大道231号，先于图书馆落成，由建筑师艾萨克·菲尔普斯（Isaac Newton Phelps）设计。以上建筑由一个中庭连接。访客可以通过玻璃大门进入中庭。图书馆主楼和内部结构均为纽约市保护地标建筑和美国国家历史名胜。麦迪逊大道231号的大楼是纽约市保护地标建筑。\n摩根图书馆收藏大量插画手稿、作者原稿、图书和乐谱，同时也包括了绘画、摄影、地图和其他艺术品。除了固定展览之外，图书馆还不定期举办临时展览。",
  "lang": "zh",
  "page": "摩根圖書館與博物館"
 },
 "Bryant Park": {
  "title": "Bryant Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/New-York_-_Bryant_Park.jpg/960px-New-York_-_Bryant_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7539,
  "lng": -73.9839,
  "site": "http://www.bryantpark.org/",
  "about": "布莱恩特公园（英语：Bryant Park）是美国纽约市曼哈顿区一个私营公园，9.603-英亩（38,860-平方米），位于曼哈顿中城的第五大道、第六大道、40街和42街之间。\n纽约公共图书馆主馆虽然理论上位于公园内，实际上行使了公园东部边界的功能，使第六大道成为公园的主入口。布莱恩特公园地下为图书馆的藏书区。",
  "lang": "zh",
  "page": "布莱恩特公园"
 },
 "New York Public Library Main Branch": {
  "title": "New York Public Library Main Branch",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/New_York_Public_Library_-_Main_Branch_%2851396225599%29.jpg/960px-New_York_Public_Library_-_Main_Branch_%2851396225599%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7531,
  "lng": -73.9819,
  "site": "https://www.nypl.org/locations/schwarzman",
  "about": "苏世民大楼（Stephen A. Schwarzman Building）通称为纽约公共图书馆总部（New York Public Library Main Branch）是美国纽约市的一个历史地标，位于曼哈顿中城第五大道40-42街之间，建于1897-1911年，目前面积 646,680平方英尺（60,079平方米）。2008年以犹太富商苏世民命名。\n著名的主阅览室（315号房间）面积78乘297英尺（24乘91米），天花板高52-英尺（16-米），有华丽的窗户和大吊灯。有许多著名作家和学者在图书馆进行研究和写作。\n该建筑于1965年列为美国国家历史地标，1966年列为国家史迹名录，1967年列为纽约市地标。",
  "lang": "zh",
  "page": "紐約公共圖書館總部"
 },
 "Grand Central Terminal": {
  "title": "Grand Central Terminal",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Image-Grand_central_Station_Outside_Night_2.jpg/960px-Image-Grand_central_Station_Outside_Night_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7528,
  "lng": -73.9772,
  "site": "https://www.grandcentralterminal.com",
  "about": "大中央总站（英语：Grand Central Terminal），又译为大中央火车总站，中文惯称为大中央车站、中央车站，位于美国纽约市曼哈顿中城，为大都会北方铁路的地下化铁路车站，可换乘长岛铁路的麦迪逊大中央车站、纽约地铁大中央-42街车站的7号线、莱辛顿大道线（4号、5号、6号线）及S线。该站占地面积48英亩（19公顷），与宾夕法尼亚车站同为大纽约地区重要的交通枢纽，也是美国最繁忙的铁路车站之一。\n大中央总站座落于纽约市42街89号，42街与公园大道路口。如果按站台的数量来说，大中央总站是世界上公共建筑空间最大的铁路车站。",
  "lang": "zh",
  "page": "大中央總站"
 },
 "One Vanderbilt": {
  "title": "One Vanderbilt",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/One_Vanderbilt_April_2023.jpg/960px-One_Vanderbilt_April_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.753,
  "lng": -73.9785,
  "site": "http://onevanderbilt.com/",
  "about": "范德比尔特一号（One Vanderbilt），是一栋座落于纽约曼哈顿中城区的摩天大楼。由KPF建筑事务所设计。范德比尔特一号共有93层楼，为办公大楼，楼高397米；若含顶楼尖塔则为427米。这使它成为全纽约第四高楼，仅次于世界贸易中心一号、中央公园塔和西57街111号。\n范德比尔特一号顶部有SUMMIT One玻璃观景平台，使用镜子贴满地板和天花板。",
  "lang": "zh",
  "page": "范德比爾特一號"
 },
 "Chrysler Building": {
  "title": "Chrysler Building",
  "img": "",
  "lat": 40.7517,
  "lng": -73.9753,
  "about": "克莱斯勒大厦（英语：Chrysler Building）是一座位于美国纽约市曼哈顿东中城社区的装饰风艺术风格摩天大楼。建筑位于42街与莱克星顿大道交会处，是世界上最高的砖造结构建筑，内部则使用钢骨结构支撑。它不仅是世界上第一座超高层摩天大楼，也是自1930年落成起，于当年成为世界最高建筑，但仅保持11个月的纪录。截至截至2025年 (2025-Missing required parameter 1=month!)，克莱斯勒大厦与纽约时报大厦并列为纽约市最高建筑列表中的第12高建筑。\n克莱斯勒大厦最初是由房地产开发商、前纽约州参议员威廉·H·雷诺兹所提案，最终由沃尔特·克莱斯勒，即克莱斯勒公司的创办人出资建造。这栋作为早期摩天大楼之一的建筑，其建设过程与华尔街40号及帝国大厦展开一场“世界最高建筑”的激烈竞争。虽然克莱斯勒大厦由沃尔特·克莱斯勒私人出资，并作为子女的房地产投资，但它并非克莱斯勒公司的总部（公司总部自1934年至1996年位于底特律的高地公园克莱斯勒厂）。该建筑于1952年增建附属楼，次年即由克莱斯勒家族出售，后来历经多位业主转手。",
  "lang": "zh",
  "page": "克萊斯勒大廈"
 },
 "Headquarters of the United Nations": {
  "title": "Headquarters of the United Nations",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Midtown_Manhattan_Skyline_004_%28cropped%29.jpg/960px-Midtown_Manhattan_Skyline_004_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7494,
  "lng": -73.9681,
  "about": "联合国总部大楼（亦称联合国大厦）是联合国总部的所在地，位于美国纽约曼哈顿东侧，属于国际领土，因此只要是会员国国民持有护照就可以进入，包括与美国无邦交的联合国会员国。联合国总部大楼位于纽约市，其西侧边界为第一大道、南侧边界为东42街、北侧边界为东48街、东侧边界为东河，从联合国总部大楼可以俯瞰东河。此大楼于1949年和1950年间兴建，土地购自于当时的纽约房地产家威廉·杰肯多夫，面积达17至18英亩（6.9至7.3公顷）。在此之前，洛克菲勒家族有意提供其在纽约州威斯特彻斯特郡洛克菲勒庄园的土地，但因距离曼哈顿遥远而作罢；之后，纳尔逊·洛克菲勒便协助新的土地的购买，其父小约翰·戴维森·洛克菲勒则捐助了850万美元协助兴建大楼。\n联合国总部拥有包括联合国大会和联合国安全理事会在内的联合国主要机构，但不包括设在海牙的国际法院。联合国还有三个附属区域总部：1946年启用的日内瓦办事处，1980年启用的维也纳办事处，与1996年启用的内罗毕办事处开业。这些附属办事处有助于代表联合国的利益，促进外交活动，并享有某些域外特权，但不包含主要机构。\n联合国总部虽然位于纽约市，但它使用的土地及其租用的建筑物空间完全由联合国管理，而不是美国政府。",
  "lang": "zh",
  "page": "联合国总部大楼"
 },
 "Times Square": {
  "title": "Times Square",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/New_york_times_square-terabass.jpg/960px-New_york_times_square-terabass.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7575,
  "lng": -73.9858,
  "site": "https://www.timessquarenyc.org/",
  "about": "时报广场（英语：Times Square），又译为时代广场，是美国纽约曼哈顿中城标志性商业中心和旅游目的地，位于百老汇大道与第七大道会合处，范围由西42街延至西47街。与相邻的达菲广场一起，时报广场是一个弓形的空间，特指百老汇大道和第42街的交叉口，也是林肯公路的东部终点站，这是第一条横跨美国的机动道路。\n时报广场的前身是朗格尔广场（英语：Longacre Square），1904年《纽约时报》将其总部迁至当时新建成的时报大厦，即现在的时报广场一号后，时报广场被重新命名。自1907年12月31日起，每年除夕夜都会举办降球活动庆祝新年，每年持续吸引超过一百万游客到访时报广场。此外，在各种数字媒体平台上，全球观众达十亿以上。\n时报广场在任何时候都有大量的发光广告牌以及提供24小时服务的商家，夜间也灯火通明，亦被称为“世界的十字路口”、“宇宙的中心”和“世界的中心”。时报广场也是世界上最繁忙的步行区之一，也是百老汇剧院区的中心和世界娱乐产业中心。 时报广场是世界上访问量最大的旅游景点之一，估计每年吸引5000万游客。时报广场-42街站一直是纽约市地铁系统中最繁忙的车站，每天运送超过20万名乘客。",
  "lang": "zh",
  "page": "時代廣場"
 },
 "Broadway theatre": {
  "title": "Broadway theatre",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Various_Pictures_from_New_York_City_-_September%2C_2025.jpg/960px-Various_Pictures_from_New_York_City_-_September%2C_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "百老汇剧院（英语：Broadway theatre），简称百老汇，是指包括在美国纽约曼哈顿剧院区域以及林肯中心一带的剧院，其中有41间拥有超过500座位的大型专业剧院。百老汇与伦敦西区剧院共同代表了英语世界中最高水准的商业现场剧院。\n虽然百老汇剧院本身就是该区域及其41个剧院的集合名称，并且与纽约时代广场紧密相连，但是只有四个剧院实际位于百老汇大道，分别是百老汇剧院、皇宫剧院和冬季花园剧院 ，其余的则位于从荷兰人剧院延伸到时代广场南边一个街区的西41街、以百老汇大道两侧向北延伸至53街的区域，以及西65街林肯中心的 维维安·贝尔蒙剧院。“百老汇剧院”一词通常只适用于拥有超过500个座位的剧院，无关乎剧院地点，介于100至499座位之间的剧院被称为“外百老汇”，少于100个座位的剧院则被称为“外外百老汇”。\n百老汇剧院区域是纽约市的重要旅游景点。据百老汇联盟统计，百老汇在2018年到2019年的剧季的票房收益大约是18.2亿美金，总入场人数超过1,476万人。历史学家马丁-谢夫特认为“百老汇音乐剧在理查·罗杰斯和奥斯卡·汉默斯坦二世的作品中达到巅峰，成为一种影响美国流行文化的形式，为纽约市成为世界文化之都做出了贡献”。",
  "lang": "zh",
  "page": "百老匯劇院"
 },
 "Rockefeller Center": {
  "title": "Rockefeller Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Rockefeller_Center_logo.svg/960px-Rockefeller_Center_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7586,
  "lng": -73.9792,
  "site": "http://www.rockefellercenter.com",
  "about": "洛克菲勒中心（英语：Rockefeller Center）是座落于美国纽约州纽约市第五大道的一个由数个摩天大楼组成的城中城，由洛克菲勒家族出资建造，设计者为Raymond M. Hood。由十九栋大楼组成，各大楼底层相通。1987年被美国政府认定为国家历史地标。",
  "lang": "zh",
  "page": "洛克斐勒中心"
 },
 "30 Rockefeller Plaza": {
  "title": "30 Rockefeller Plaza",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/GE_Building_by_David_Shankbone.JPG/960px-GE_Building_by_David_Shankbone.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7589,
  "lng": -73.9792,
  "about": "康卡斯特大厦（英语：Comcast Building，俗称洛克菲勒广场30号），是一座装饰艺术风格的摩天大楼，是位于曼哈顿市中心的洛克菲勒中心建筑群的中央组成部分，是NBC电视网总部及其纽约演播室所在地。该大楼在1988年之前的名称是RCA大楼，1988至2015年间名为通用电气大楼。大楼地上共70层，高259米（850英尺），是纽约第23高的建筑物。",
  "lang": "zh",
  "page": "康卡斯特大厦"
 },
 "Radio City Music Hall": {
  "title": "Radio City Music Hall",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Radio_City_Music_Hall_%2851395756913%29.jpg/960px-Radio_City_Music_Hall_%2851395756913%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7597,
  "lng": -73.9792,
  "site": "https://www.msg.com/radio-city-music-hall/",
  "about": "无线电城音乐厅（英语：Radio City Music Hall）位于美国纽约州纽约市的第六大道上。",
  "lang": "zh",
  "page": "无线电城音乐厅"
 },
 "St. Patrick's Cathedral (New York City)": {
  "title": "St. Patrick's Cathedral (New York City)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/St._Patrick%27s_Cathedral_-_2026_%2855284018525%29.jpg/960px-St._Patrick%27s_Cathedral_-_2026_%2855284018525%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7586,
  "lng": -73.9764,
  "site": "https://saintpatrickscathedral.org/",
  "about": "纽约圣巴德利爵主教座堂（St. Patrick's Cathedral, New York City），或译圣派翠克大教堂，是美国纽约市的一座新哥特式天主教教堂，天主教纽约总教区的主教座堂以及本堂区圣堂，位于曼哈顿中城50街和51街之间的第五大道东侧，面对洛克菲勒中心。教堂为哥德复兴式建筑，是纽约主要观光景点之一。纽约每年圣派翠克节的游行也在教堂前的街道进行。",
  "lang": "zh",
  "page": "圣巴德利爵主教座堂 (纽约)"
 },
 "Museum of Modern Art": {
  "title": "Museum of Modern Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/MoMa_NY_USA_1.jpg/960px-MoMa_NY_USA_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7617,
  "lng": -73.9775,
  "site": "https://www.moma.org/",
  "about": "现代艺术博物馆（英语：The Museum of Modern Art，缩写MoMA）是位于美国纽约市曼哈顿中城西53街11号的美术馆，1929年11月7日开馆，为世界上最早专门收藏并展出现代艺术的机构之一。\n博物馆由三位收藏家艾比·奥尔德里奇·洛克菲勒、莉莉·P·布利斯与玛丽·奎因·沙利文发起创办。首任馆长阿尔弗雷德·H·巴尔在1929年提出的多部门方案，把版画、素描、摄影、电影、建筑与工业设计与绘画雕塑并列纳入收藏，这一构想至今仍是博物馆的组织基础，也使其编目藏品中纸本与设计类作品的数量远多于架上绘画。\n馆舍历经五次大工程：1939年的古德温－斯通楼、1964年的菲利普·约翰逊扩建、1984年的西萨·佩里扩建、2004年的谷口吉生扩建，以及2019年由迪勒·斯科菲迪奥+伦弗罗完成的改建与扩建。2002年至2004年重建期间，博物馆迁至皇后区长岛市一处旧订书机厂房改建的临时馆址MoMA QNS运作；这一临时馆址与2000年起同博物馆结盟的MoMA PS1并非同一机构。\n博物馆藏品接近20万件，另有约200万幅电影剧照。2024年接待观众270万人次，在美国艺术博物馆中位居第三。",
  "lang": "zh",
  "page": "現代藝術博物館"
 },
 "Fifth Avenue": {
  "title": "Fifth Avenue",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Photograph_of_Fifth_Avenue_from_the_Metropolitan%E2%80%94New_York_City.jpg/960px-Photograph_of_Fifth_Avenue_from_the_Metropolitan%E2%80%94New_York_City.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "第五大道（英语：Fifth Avenue），是美国纽约市曼哈顿一条南北向道路，南起华盛顿广场公园，北抵第138街。由于第五大道位于曼哈顿岛的中心地带，因此曼哈顿岛上东西走向的街道有时会以这条街道为界而加以东西的称呼（例如第五大道以西的十街就称为西十街）。\n第五大道上景点众多，由南至北有帝国大厦、纽约公共图书馆、洛克菲勒中心、特朗普大厦、圣帕特里克教堂以及中央公园等。此外，由于中央公园附近有大都会艺术博物馆、惠特尼美术馆、索罗门·古根汉美术馆、库珀·休伊特设计博物馆等著名的美术博物馆等，因此被称为“艺术馆大道”（Museum Mile）。\n在第60街到第49街之间的第五大道，则被称为“梦之街”，因为这里聚集了许多著名的品牌商店，是高级购物街区。据统计，第五大道的租金在世界上可以算是数一数二的昂贵。\n第五大道也是纽约市民举行庆祝活动的传统途径路线，在夏季的星期日是禁止汽车通行的步行街。",
  "lang": "zh",
  "page": "第五大道"
 },
 "Intrepid Museum": {
  "title": "Intrepid Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Intrepid_Museum_%2849052290092%29.jpg/960px-Intrepid_Museum_%2849052290092%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7646,
  "lng": -73.9996,
  "site": "https://www.intrepidmuseum.org/",
  "about": "无畏号海、空暨太空博物馆（英语：The Intrepid Sea, Air & Space Museum）是美国纽约市的军事和航海史博物馆。位于曼哈顿地狱厨房46街的86号码头。该博物馆展示了无畏号航空母舰、USS Growler潜艇、协和飞机和洛克希德A-12超音速侦察机。2011年4月12日，企业号航天飞机成为该博物馆馆藏。\n该博物馆始建于1982年，并为改造设施于2006年关闭了两年。在2008年11月8日重开。",
  "lang": "zh",
  "page": "無畏號海、空暨太空博物館"
 },
 "Circle Line Sightseeing Cruises": {
  "title": "Circle Line Sightseeing Cruises",
  "img": "https://upload.wikimedia.org/wikipedia/commons/f/f9/CL_Classic_Logo_80_Yrs.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "about": "Circle Line Sightseeing Cruises is a boat-based sightseeing and entertainment company in Manhattan, New York. Its principal business is operating guided tours of New York City from its base at Pier 83 in the Hell's Kitchen neighborhood.",
  "lang": "en",
  "page": "Circle Line Sightseeing Cruises"
 },
 "Roosevelt Island Tramway": {
  "title": "Roosevelt Island Tramway",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Roosevelt_Island_tramcar_2010.jpg/960px-Roosevelt_Island_tramcar_2010.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7574,
  "lng": -73.9541,
  "site": "http://rioc.ny.gov/tramtransportation.htm",
  "about": "罗斯福岛空中缆车 （英语：Roosevelt Island Tramway）是一条横跨纽约市东河，连接曼哈顿岛和罗斯福岛的往复式索道，启用于1976年，由罗斯福岛营运公司（the Roosevelt Island Operate Corp, RIOC）营运，每个车厢至多可载客125名，自岛上到曼哈顿大约5分钟可达，每日平均运行115次。费用也相当于纽约地铁的票价。\n在2006年12月波特兰空中缆车开通前，该系统是北美洲唯一用于通勤的架空索道。",
  "lang": "zh",
  "page": "羅斯福島空中纜車"
 },
 "Central Park": {
  "title": "Central Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Global_Citizen_Festival_Central_Park_New_York_City_from_NYonAir_%2815351915006%29.jpg/960px-Global_Citizen_Festival_Central_Park_New_York_City_from_NYonAir_%2815351915006%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7822,
  "lng": -73.9653,
  "site": "http://www.nycgovparks.org/parks/central-park",
  "about": "中央公园（英语：Central Park）是美国纽约市曼哈顿上西城和上东城之间的一座大型城市公园，也是美国第一座城市公园。其占地341公顷（843英亩），是纽约市第六大的公园。截至2016年，中央公园每年接待4200万游客，是美国造访人数最多的城市公园。\n1840年，纽约市市民开始提议在曼哈顿新建一座大型公园1853年7月，纽约州立法机构通过了《中央公园法》，授权将一片占地315公顷的土地用作公园。1858年，景观设计师弗雷德里克·奥姆斯特德以“草坪计划”（Greensward Plan）在中央公园的设计竞赛中获胜。同年，公园开工建设。1858年底，公园西南部的湖泊作为首个完工区域向公众开放。1859年，中央公园继续向北扩建，直到1876年公园才最后完工。20世纪初，由于维护经费不足和大萧条的影响，公园的环境和设施条件不断恶化。1930年代，纽约市公园专员罗伯·摩斯对中央公园进行了一系列修复和改造。20世纪后期，管理的疏忽导致公园环境品质再度下降，部分建筑遭到破坏。 1980年，非营利组织中央公园保护协会成立并开始对公园进行修整和翻新。",
  "lang": "zh",
  "page": "中央公園"
 },
 "Central Park Zoo": {
  "title": "Central Park Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Central_Park_Zoo_area.jpg/960px-Central_Park_Zoo_area.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7678,
  "lng": -73.9717,
  "site": "https://centralparkzoo.com/",
  "about": "中央公园动物园（英语：Central Park Zoo）是一座位于美国纽约市中央公园的小型动物园，面积约2.6公顷（6.4英亩）。它由国际野生动物保护学会管理，并被动物园和水族馆协会认可。中央公园动物园是美国第二个公共动物园。\n该动物园始建于1860年代，最早只是一个动物展览，1934年修缮，增添了一些新建筑。1980年代中期再次翻新，1988年重新开张，并用原生态环境代替了笼子。",
  "lang": "zh",
  "page": "中央公園動物園"
 },
 "Lincoln Center": {
  "title": "Lincoln Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Lincoln_Center_Overview_%2848047495362%29.jpg/960px-Lincoln_Center_Overview_%2848047495362%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7725,
  "lng": -73.9839,
  "site": "https://www.lincolncenter.org/",
  "about": "林肯表演艺术中心（英语：Lincoln Center for the Performing Arts），简称林肯中心（Lincoln Center），是位于美国纽约市占地61,000 m²的综合艺术表演中心，总共有12个表演团体以此为驻扎地。\n林肯中心主要以环绕喷泉广场的3栋剧院为主——包含纽约州立剧院（New York State Theater）、大都会歌剧院（Metropolitan Opera House）、大卫·格芬厅（David Geffen Hall）。东部有纽约表演艺术公共图书馆（New York Public Library for the Performing Arts）、艾莉丝·塔利厅（Alice Tully Hall），以及世界上最顶尖的表演艺术学校之一的朱利亚德学院（Juilliard School）。",
  "lang": "zh",
  "page": "林肯表演藝術中心"
 },
 "Frick Collection": {
  "title": "Frick Collection",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Frick_Collection_New_York_cour.jpg/960px-Frick_Collection_New_York_cour.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7711,
  "lng": -73.9672,
  "site": "https://www.frick.org",
  "about": "弗里克收藏馆（英语：The Frick Collection）是美国纽约曼哈顿上东区第五大道上的一座艺术博物馆，位于原亨利·克莱·弗里克住宅（ Henry Clay Frick House）内。弗里克收藏以其卓越的西方艺术大师作品及欧洲雕塑和装饰艺术闻名，其中包括有意大利文艺复兴大师乔瓦尼·贝利尼、荷兰十七世纪大师伦勃朗和维梅尔、西班牙浪漫主义画派画家弗朗西斯科·戈雅等等。\n匹茨堡工业大亨亨利·弗里克（Henry Clay Frick)的大量藏品收集在曼哈顿弗里克收藏美术馆中。亨利.弗里克在其财富增长的同时开始收藏艺术，其艺术收藏一部分存于他的匹兹堡故居克莱顿（Clayton),现在组成了弗里克匹兹堡博物馆的一部分，一部分藏品由他的女儿和继承人海伦赠与匹兹堡大学收藏在大学的弗里克艺术大楼中。1905年，亨利.弗里克举家从匹兹堡搬到纽约，一开始是租住范德比尔德（Vanderbilt）位于第五大街的房子，1912年弗里克请建筑师Thomas Hastings为其设计建造了位于曼哈顿第五大道的70街的住宅，历时两年建成。这栋建筑是纽约市内仅存的几座美国镀金时代豪宅之一。",
  "lang": "zh",
  "page": "弗里克收藏館"
 },
 "Metropolitan Museum of Art": {
  "title": "Metropolitan Museum of Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Metropolitan_Museum_of_Art_%28The_Met%29_-_Central_Park%2C_NYC.jpg/960px-Metropolitan_Museum_of_Art_%28The_Met%29_-_Central_Park%2C_NYC.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7794,
  "lng": -73.9631,
  "site": "https://www.metmuseum.org/",
  "about": "大都会艺术博物馆（英语：Metropolitan Museum of Art，昵称The Met）位于美国纽约州纽约市曼哈顿中央公园旁，坐标 40°46′46″N，73°57′48″W，是世界上最大的、参观人数最多的艺术博物馆之一。主建筑物面积约有8公顷，展出面积有20多公顷。馆藏超过二百万件艺术品，整个博物馆被划分为十七个馆部。除了主馆外，还有位于曼哈顿上城区的修道院博物馆分馆，那里主要展出中世纪的艺术品，以及于2016年3月开放的布劳尔分馆，用于展出现当代艺术。\n在众多永久艺术收藏品中，包括许多出众的古典艺术品、古埃及艺术品、几乎所有欧洲大师的油画及大量美国视觉艺术和现代艺术作品。博物馆还收藏有大量的非洲、亚洲、大洋洲、拜占庭和伊斯兰艺术品。博物馆同时也是世界乐器、服装、饰物、武器、盔甲的大总汇。博物馆的室内设计模仿不同历史时期的风格，从1世纪的罗马风格延续至现代美国。\n大都会艺术博物馆由一群美国公民于1870年发起构建。当时的发起人包括了商人、理财家、卓越的艺术家与思想家。他们期望博物馆能够给予美国公民有关艺术与艺术教育的熏陶。最后大都会艺术博物馆于1872年2月20日开幕，当时的博物馆位于第五大道681号。",
  "lang": "zh",
  "page": "大都會藝術博物館"
 },
 "Solomon R. Guggenheim Museum": {
  "title": "Solomon R. Guggenheim Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Solomon_R._Guggenheim_Museum_%2848059131351%29.jpg/960px-Solomon_R._Guggenheim_Museum_%2848059131351%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7831,
  "lng": -73.9589,
  "site": "https://www.guggenheim.org/",
  "about": "所罗门·R·古根海姆美术馆（英语：The Solomon R. Guggenheim Museum）是美国纽约市曼哈顿上东城的现代美术馆，成立于1937年。它是古根海姆基金会（Solomon R. Guggenheim Foundation）名下所持有的几间美术馆之中最著名的一间，而且通常简称古根海姆，它是纽约市最著名的美术馆之一。原先称作“The Museum of Non-Objective Painting”，古根海姆成立以来展示了许多早期现代派艺术家如康定斯基和皮特·蒙德里安的前卫艺术品。\n1943年著名建筑师弗兰克·劳埃德·赖特收到古根海姆基金会创办人古根海姆先生的邀请设计这座美术馆，至1944年，莱特已经提出美术馆的建筑具体方案，但碍于第二次世界大战刚刚结束，以及古根海姆先生的逝世，工程一直被拖延到1956年才动工，在1959年时，莱特已将目前建地的设计案完成，莱特却于同年四月去世，至同年十月，古根海姆才搬到了它位在第五大道和第89街路口的现址，对街即为中央公园。\n2019年作为弗兰克·劳埃德·赖特的20世纪建筑作品8座建筑之一被评为世界文化遗产。",
  "lang": "zh",
  "page": "所羅門·古根漢美術館"
 },
 "Museum of the City of New York": {
  "title": "Museum of the City of New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Museum_of_the_City_of_New_York_logo.svg/960px-Museum_of_the_City_of_New_York_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7925,
  "lng": -73.9519,
  "site": "http://www.mcny.org/",
  "about": "纽约市博物馆（Museum of the City of New York）是位于美国纽约市的一座历史和美术博物馆。",
  "lang": "zh",
  "page": "纽约市博物馆"
 },
 "American Museum of Natural History": {
  "title": "American Museum of Natural History",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/USA-NYC-American_Museum_of_Natural_History.JPG/960px-USA-NYC-American_Museum_of_Natural_History.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7808,
  "lng": -73.9744,
  "site": "http://www.amnh.org/",
  "about": "美国自然历史博物馆（英语：American Museum of Natural History）位于美国纽约曼哈顿上西城第八大道及第79街交界，是专注于天文学、地球科学、人类学、古生物学、生物学等的博物馆。建馆于1869年，现有馆员超过1200人，每年承办超过100场特别展览。该馆的主要收藏项目包括于各大洲哺乳动物的收集，以及人类学的馆藏。其人类起源馆（Hall of Human Origin）是全美唯一此领域的专项展览，展示了人类进化过程中的各个阶段。除了展览各种展品外，这家博物馆还有各种培养中学生探索科学的兴趣的教育活动，还会给教师们提供培训。美国自然历史博物馆是世界上浏览人数最多的博物馆之一，2010年时有超过500万人参观过这个博物馆。",
  "lang": "zh",
  "page": "美國自然史博物館"
 },
 "New York Historical": {
  "title": "New York Historical",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/New_York_Historical_Society_%2848269593386%29.jpg/960px-New_York_Historical_Society_%2848269593386%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7792,
  "lng": -73.9742,
  "site": "http://www.nyhistory.org/",
  "about": "The New York Historical (known as the New-York Historical Society until 2024) is an American history museum and library on the Upper West Side of Manhattan in New York City. The society was founded in 1804 as New York's first museum. It presents exhibitions, public programs, and research that explore the history of New York and the nation. The New York Historical Museum & Library has been at its present location since 1908. The granite building was designed by York & Sawyer in a classic Roman Eclectic style.",
  "lang": "en",
  "page": "New York Historical"
 },
 "Children's Museum of Manhattan": {
  "title": "Children's Museum of Manhattan",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/WTM_NewYorkDolls_041.jpg/960px-WTM_NewYorkDolls_041.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7859,
  "lng": -73.9772,
  "site": "http://cmom.org/",
  "about": "曼哈顿儿童博物馆（英语：Children’s Museum of Manhattan）是一座美国纽约市的儿童博物馆。",
  "lang": "zh",
  "page": "曼哈顿儿童博物馆"
 },
 "Columbia University": {
  "title": "Columbia University",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Coat_of_Arms_of_Columbia_University.svg/960px-Coat_of_Arms_of_Columbia_University.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8075,
  "lng": -73.9619,
  "site": "https://columbia.edu",
  "about": "纽约市哥伦比亚大学（英语：Columbia University in the City of New York），通称哥伦比亚大学（英语：Columbia University），是一所坐落于美国纽约曼哈顿上城晨边高地的私立研究型大学，是美洲大学协会创始校之一以及国家大学体育协会赛事联盟常春藤盟校成员。该校是纽约州最古老的高等教育学府，也是美国历史第五悠久的高等教育机构。\n哥伦比亚大学最初名为国王学院（King's College），于1754年根据英国国王乔治二世颁布的英廷敕书成立。在美国独立战争之后，国王学院于1784年更名为哥伦比亚学院（Columbia College）。一份在1787年起草的章程将学校置于一个私人董事会的管理之下。1896年，学校从麦迪逊大道搬迁至位于晨边高地，占地32英亩的校址，同时改名为哥伦比亚大学。\n目前哥伦比亚大学共设有20个学院，包括4个大学部学院以及16个研究所学院，商学院、国际暨公共事务学院、新闻学院、法学院、医学院和教育学院等研究所及专业学院在国际上享负盛名。",
  "lang": "zh",
  "page": "哥伦比亚大学"
 },
 "Cathedral of St. John the Divine": {
  "title": "Cathedral of St. John the Divine",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Cathedral_of_St._John_the_Divine_%2852009407636%29.jpg/960px-Cathedral_of_St._John_the_Divine_%2852009407636%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8039,
  "lng": -73.9621,
  "site": "http://www.stjohndivine.org/",
  "about": "圣者约翰座堂（The Cathedral Church of Saint John the Divine），是圣公会纽约教区的座堂，位于曼哈顿晨边高地的阿姆斯特丹大道1047号（介于又名座堂街的西110街与113街之间），是纽约著名的游览胜地，号称世界最大的圣公会座堂（与利物浦座堂有争议）、世界前五大基督教堂。\n此座堂于1888年设计完成，1892年开工建设。建设过程中，经历风格的彻底改变和两次世界大战的中断，至今尚未完成，仍在持续建造中。",
  "lang": "zh",
  "page": "聖者約翰座堂"
 },
 "Harlem": {
  "title": "Harlem",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Harlem_04.jpg/960px-Harlem_04.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8089,
  "lng": -73.9483,
  "about": "哈莱姆（英语：Harlem），又译哈林，是位于美国纽约市曼哈顿的社区，原名来自一个荷兰的村庄。曾经长期是20世纪美国黑人文化与商业中心，也是犯罪与贫困的主要中心，目前正在经历一场社会和经济复兴。1873年，哈莱姆区纳入纽约市的部分。",
  "lang": "zh",
  "page": "哈莱姆"
 },
 "The Cloisters": {
  "title": "The Cloisters",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/The_Met_Cloisters.jpg/960px-The_Met_Cloisters.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8648,
  "lng": -73.9319,
  "site": "https://www.metmuseum.org/plan-your-visit/met-cloisters",
  "about": "修道院博物馆（The Cloisters）是美国纽约市的一座博物馆，位于曼哈顿的华盛顿高地地区的崔恩堡公园。修道院博物馆是大都会美术馆的分馆。",
  "lang": "zh",
  "page": "修道院博物館"
 },
 "Dumbo, Brooklyn": {
  "title": "Dumbo, Brooklyn",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/DUMBO_Brooklyn%2C_as_seen_from_the_viewing_gallery_of_One_World_Trade_Center.jpg/960px-DUMBO_Brooklyn%2C_as_seen_from_the_viewing_gallery_of_One_World_Trade_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.703,
  "lng": -73.99,
  "about": "丹波区（英语：Dumbo或DUMBO，为Down Under the Manhattan Bridge Overpass的缩略写法）是美国纽约州纽约市布鲁克林区的一个社区。丹波的北面是布鲁克林大桥公园，西面是布鲁克林大桥，南面是布鲁克林高地，东面是醋山。丹波区最开始是一个渡轮码头，现在当地有许多科技初创企业。丹波也是电子商务零售商Etsy和家居商店公司West Elm的公司总部所在地。",
  "lang": "zh",
  "page": "丹波区"
 },
 "Brooklyn Bridge Park": {
  "title": "Brooklyn Bridge Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/View_of_Brooklyn_Bridge_Park_from_Manhattan_Bridge.jpg/960px-View_of_Brooklyn_Bridge_Park_from_Manhattan_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6978,
  "lng": -73.9983,
  "site": "http://www.brooklynbridgeparknyc.org",
  "about": "布鲁克林大桥公园（英语：Brooklyn Bridge Park）是位于美国纽约州纽约市东河的布鲁克林一侧的一个占地34公顷的公园。该公园南起大西洋大道，途径布鲁克林大桥，北至曼哈顿大桥以北的杰街（Jay Street）。该公园于2010年对外开放。",
  "lang": "zh",
  "page": "布鲁克林大桥公园"
 },
 "Brooklyn Heights Promenade": {
  "title": "Brooklyn Heights Promenade",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Brooklyn_Heights_Promenade_%2855268460453%29.jpg/960px-Brooklyn_Heights_Promenade_%2855268460453%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6975,
  "lng": -73.9973,
  "site": "http://www.nycgovparks.org/parks/brooklyn-heights-promenade",
  "about": "The Brooklyn Heights Promenade, also called the Esplanade, is a 1,826-foot-long (557 m) platform and pedestrian walkway cantilevered over the Brooklyn-Queens Expressway (Interstate 278) in Brooklyn Heights, Brooklyn, New York City, United States. With views of Lower Manhattan's skyline and the New York Harbor, it came about as the byproduct of competing proposals for the highway's route that were resolved in the midst of World War II. Actual construction came after the war.",
  "lang": "en",
  "page": "Brooklyn Heights Promenade"
 },
 "New York Transit Museum": {
  "title": "New York Transit Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/New_York_Transit_Museum_logo.svg/960px-New_York_Transit_Museum_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6904,
  "lng": -73.99,
  "site": "http://www.mta.info/mta/museum/",
  "about": "纽约交通博物馆（英语：New York Transit Museum）是美国纽约市布鲁克林区一座展示纽约地铁、巴士、铁路、桥隧的交通博物馆，在大中央车站设有分馆。",
  "lang": "zh",
  "page": "紐約交通博物館"
 },
 "Williamsburg, Brooklyn": {
  "title": "Williamsburg, Brooklyn",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/WilliamsburgBK.jpg/960px-WilliamsburgBK.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.71,
  "lng": -73.96,
  "about": "威廉斯堡（Williamsburg）是美国纽约市布鲁克林中的一个区域，北侧邻近绿点（Greenpoint），南边与贝德福德-斯图佛逊（Bedford–Stuyvesant）相邻，东侧则与布希维克（Bushwick）和皇后区瑞吉伍德（Ridgewood）相接，西侧则紧临着东河。\n许多人种族群在威廉斯堡都有属于自己的聚集地，包括意大利人、波多黎各人和多米尼加人。同时这里也是独立摇滚、Hipster文化和时髦艺术社群的交流中心与朝圣地。近些年，不停增长的人口和快速发展的住房与商业空间重新定义了威廉斯堡，吸引了以前不属于这个区域的富裕族群。\n威廉斯堡原名为Bushwick Shore, 始建于1661年。至140年后, 为纪念一个著名的工兵 Colonel Jonathan Williams, 该地被重新命名为Williamsburgh。但第一任市长上任后将“h”去掉，成为如今的Williamsburg。",
  "lang": "zh",
  "page": "威廉斯堡 (布魯克林)"
 },
 "Peter Luger Steak House": {
  "title": "Peter Luger Steak House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Peter_Luger_Steak_House_%28Brooklyn%2C_New_York%29_001_crop.jpg/960px-Peter_Luger_Steak_House_%28Brooklyn%2C_New_York%29_001_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7099,
  "lng": -73.9626,
  "site": "http://www.peterluger.com",
  "about": "Peter Luger Steak House is a steakhouse located in the Williamsburg section of Brooklyn, New York City, with a second location in Great Neck, New York, in the western part of Long Island. It was named to the James Beard Foundation's list of \"America's Classics\" in 2002 and is the third oldest operating steakhouse in New York City, after Keens and Old Homestead Steakhouse.",
  "lang": "en",
  "page": "Peter Luger Steak House"
 },
 "Barclays Center": {
  "title": "Barclays Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Barclays_Center_-_2026_%2855268559424%29.jpg/960px-Barclays_Center_-_2026_%2855268559424%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6827,
  "lng": -73.9752,
  "site": "http://www.barclayscenter.com",
  "about": "巴克莱中心（英语：Barclays Center）是一座位于纽约州布鲁克林的多功能室内体育竞赛场。部分建筑座落于大都会运输局（MTA）位于亚特兰提大道的检车段土地上。巴克莱中心属于“Atlantic Yards”计划的一部分，该计划包含了体育场馆和住商混合设施，总预算约为49亿美元。\n巴克莱中心是国家篮球协会(NBA)旗下的布鲁克林篮网队主场馆，也用作举办演唱会、大型会议以及其他体育赛事。同样位在纽约都会区的同类设施包括纽约市的麦迪逊广场花园、纳苏县的纳苏竞技场、纽华克的保诚中心，以及博根县的IZOD中心。从2015年开始，巴克莱中心将会成为国家冰球联盟旗下纽约岛人队的主场。\n体育场的建设计划最早是在2004年提出，当时地产开发商人布鲁斯·瑞纳买下篮网队后希望能为队伍建设一座新的主场，。起初由于当地居民的反弹，建造计划进行的并不顺利。土地征收的过程、都市衰退的议题、华德烘培大楼的拆除、多起的官司诉讼，以及财政上的困难都造成了开发计划数年的延迟。体育场最后终于在2010年3月11日动土开工，并于2012年9月21日正式对外开放。巴克莱中心的第一场活动伴随着Jay-Z的演唱会在2012年9月28日举行。",
  "lang": "zh",
  "page": "巴克萊中心"
 },
 "Brooklyn Museum": {
  "title": "Brooklyn Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Brooklyn_Museum_-_Entrance_%2852302265063%29.jpg/960px-Brooklyn_Museum_-_Entrance_%2852302265063%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6713,
  "lng": -73.9638,
  "site": "https://www.brooklynmuseum.org/",
  "about": "布鲁克林博物馆（英语：Brooklyn Museum）位于美国纽约布鲁克林区，是一座综合性的艺术、历史博物馆。占地560,000平方英尺（52,000平方米），本博物馆的实际容量是纽约市第三大，大约收藏一百五十万件艺术品。其著名藏品包括古埃及艺术品和许多现代艺术品，其建筑风格为布杂艺术。",
  "lang": "zh",
  "page": "布鲁克林博物馆"
 },
 "Brooklyn Botanic Garden": {
  "title": "Brooklyn Botanic Garden",
  "img": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Brooklyn_botanic_garden_fragrance_garden_gate.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.67,
  "lng": -73.9625,
  "site": "http://www.bbg.org",
  "about": "布鲁克林植物园（Brooklyn Botanic Garden，BBG）是美国纽约市布鲁克林区的一个植物园，成立于1910年，占地21公顷，园内有超过14000种的植物类群以及包括樱花园、日花园、芳香园、格兰弗德玫瑰园、莎士比亚园、儿童园及岩石园等在内的20多个分类园。",
  "lang": "zh",
  "page": "布魯克林植物園"
 },
 "Prospect Park (Brooklyn)": {
  "title": "Prospect Park (Brooklyn)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Prospect_Park_New_York_October_2015_003.jpg/960px-Prospect_Park_New_York_October_2015_003.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6617,
  "lng": -73.9708,
  "site": "https://www.prospectpark.org/",
  "about": "展望公园（英语：Prospect Park）是纽约市布鲁克林区的一个公园，面积2.37平方公里，位于公园斜坡（Park Slope）、展望莱弗茨花园（Prospect-Lefferts Gardens）、肯辛顿（Kensington）、温莎露台（Windsor Terrace）、Flatbush大道（Flatbush Avenue）、大军团广场和布鲁克林植物园之间。\n该公园是由奥姆斯特德和沃克斯在完成曼哈顿的中央公园后设计的，景点包括占地90英亩（36公顷）的草地，利奇菲尔德别墅，公园南部原业主，展望公园动物园，船屋，布鲁克林唯一的湖泊。园内还设有体育设施，包括棒球场，网球中心，篮球场，橄榄球场和纽约法式滚球俱乐部。还有贵格会墓地。",
  "lang": "zh",
  "page": "展望公园 (布鲁克林)"
 },
 "Brooklyn Children's Museum": {
  "title": "Brooklyn Children's Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Brooklyn_Children%27s_Museum_logo.svg/960px-Brooklyn_Children%27s_Museum_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6745,
  "lng": -73.9439,
  "site": "https://www.brooklynkids.org",
  "about": "布鲁克林儿童博物馆（英语：Brooklyn Children's Museum）是一家坐落于美国纽约市布鲁克林区冠冕岭 (布碌仑)街区的儿童博物馆。它成立于1899年，是美国第一家儿童博物馆。而据一些资料显示，它也是世界上第一家儿童博物馆。\n它坐落的位置不同寻常，因为周边都是住宅区。这座博物馆位于一个多层地下画廊内，经过扩建和翻新，空间扩大了一倍，于2008年9月20日重新开放，成为纽约市第一座绿色博物馆。",
  "lang": "zh",
  "page": "布鲁克林儿童博物馆"
 },
 "Coney Island": {
  "title": "Coney Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Coney_Island_beach_and_amusement_parks_%28June_2016%29.jpg/960px-Coney_Island_beach_and_amusement_parks_%28June_2016%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.575,
  "lng": -73.9825,
  "about": "康尼岛（英语：Coney Island），又译科尼岛，是位于美国纽约市布鲁克林区的半岛，原本为一座海岛，其面向大西洋的海滩是美国知名的休闲娱乐区域。居民大多集中位于半岛的西侧，约有六万人左右，范围西至希捷社区，东至布莱登海滩和曼哈顿海滩，而北至葛瑞福山德社区。\n二十世纪前叶在美国极为知名的太空星际乐园即是以康尼岛作为主要的腹地，该乐园在二次大战后开始衰退，并持续荒废了许久。在最近几年，康尼岛因为凯斯班公园的开幕而重新繁荣起来，凯斯班公园是职棒小联盟球队布鲁克林旋风的主要球场。旋风队在当地十分受到欢迎，每季开赛时都会吸引许多球迷到场观战。",
  "lang": "zh",
  "page": "康尼島"
 },
 "Luna Park (Coney Island, 2010)": {
  "title": "Luna Park (Coney Island, 2010)",
  "img": "",
  "lat": 40.574,
  "lng": -73.9785,
  "site": "http://lunaparknyc.com/",
  "about": "月亮公园（Luna Park）是位于美国纽约布鲁克林区康尼岛的一座游乐园。它于2010年5月29日开业。该游乐园开业时内有19个游乐设施。此外园内还设有互动游戏、餐饮摊位和现场娱乐表演 。",
  "lang": "zh",
  "page": "月亮公園 (康尼島，2010年)"
 },
 "New York Aquarium": {
  "title": "New York Aquarium",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Coney_Island_Brooklyn_Sep_2019_38.jpg/960px-Coney_Island_Brooklyn_Sep_2019_38.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.5743,
  "lng": -73.9751,
  "site": "http://www.nyaquarium.com/",
  "about": "The New York Aquarium is the oldest continually operating aquarium in the United States, located on the Riegelmann Boardwalk in Coney Island, Brooklyn, New York City. It was founded at Castle Garden in Battery Park, Manhattan, in 1896, and moved to Coney Island in 1957. The aquarium is operated by the Wildlife Conservation Society (WCS) as part of its integrated system of four zoos and one aquarium, most notably the Bronx Zoo. It is accredited by the Association of Zoos and Aquariums (AZA).",
  "lang": "en",
  "page": "New York Aquarium"
 },
 "Chinatowns in Queens": {
  "title": "Chinatowns in Queens",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Main_St_Northern_Bl_td_%282022-04-22%29_01.jpg/960px-Main_St_Northern_Bl_td_%282022-04-22%29_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7422,
  "lng": -73.8786,
  "about": "美国纽约市皇后区境内存在多个唐人街。皇后区的第一个唐人街出现在法拉盛，最初作为曼哈顿华埠的卫星唐人街，但随着日后的发展，今天反过来又形成了自己的卫星唐人街：埃姆赫斯特（艾浒）、可乐娜以及皇后区东部。",
  "lang": "zh",
  "page": "皇后區唐人街"
 },
 "Flushing Meadows–Corona Park": {
  "title": "Flushing Meadows–Corona Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Flushing_Meadows%E2%80%93Corona_Park.jpg/960px-Flushing_Meadows%E2%80%93Corona_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7458,
  "lng": -73.8447,
  "site": "http://www.nycgovparks.org/parks/fmcp/",
  "about": "法拉盛草原可乐娜公园（英语：Flushing Meadows–Corona Park），或称法拉盛草坪公园、法拉盛草原公园，简称法拉盛草原，是美国纽约市皇后区北部一个公共公园。其东边是I-678（范·威克高速公路），西边是大中央快速路，北边是法拉盛湾，南边是联盟大道。法拉盛草原可乐娜公园是纽约市第四大公共公园，总面积897英亩（363公顷）。\n公园的所在地曾经是哈得孙河的地质组成部分。从20世纪的头十年开始，那里是垃圾倾倒处，因为当时这片土地距离纽约市建成区非常远，以至于几乎毫无价值。纽约市公园专员罗伯特·摩西最初于1920年代构思了在法拉盛草原开发大型公园的想法，这是整个皇后区东部公园系统的一部分。法拉盛草原可乐娜公园作为1939年纽约世界博览会的举办地而进行开发，并主办了1964年世界博览会。在1964年世博会之后，公园陷入失修状态，但自1990年代、2000年代以来已经取得了一些改善。 \n法拉盛草原可乐娜公园基本保留了1939年世博会的格局。",
  "lang": "zh",
  "page": "法拉盛草原可乐娜公园"
 },
 "New York Hall of Science": {
  "title": "New York Hall of Science",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/New_York_Hall_of_Science_Logo.svg/960px-New_York_Hall_of_Science_Logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7472,
  "lng": -73.8517,
  "site": "https://nysci.org/",
  "about": "纽约科学馆（英语：New York Hall of Science）坐落于美国纽约皇后区的法拉盛草原可乐娜公园，曾作为1964年纽约世界博览会的展览用地。纽约科学馆是现今纽约市内唯一的科学技术中心，拥有超过400件关于化学、物理学和生物学的展品 。",
  "lang": "zh",
  "page": "纽约科学馆"
 },
 "Queens Zoo": {
  "title": "Queens Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Andean_Bear_at_Queens_Zoo.jpg/960px-Andean_Bear_at_Queens_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.745,
  "lng": -73.8483,
  "site": "http://www.queenszoo.com",
  "about": "The Queens Zoo (formerly the Flushing Meadows Zoo and Queens Wildlife Center) is an 11-acre (4.5 ha) zoo at Flushing Meadows–Corona Park in Queens, New York City, between Grand Central Parkway and 111th Street. The zoo is managed by the Wildlife Conservation Society and is accredited by the Association of Zoos and Aquariums (AZA). Built along with the Queens Zoo is a children's zoo, which was originally called the Heckscher Children's Farm.",
  "lang": "en",
  "page": "Queens Zoo"
 },
 "Queens Museum": {
  "title": "Queens Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Queens_Museum-1.jpg/960px-Queens_Museum-1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7458,
  "lng": -73.8467,
  "site": "http://www.queensmuseum.org/",
  "about": "皇后博物馆（英语：Queens Museum），旧称皇后艺术博物馆（英语：Queens Museum of Art）是在美国纽约市皇后区的主要博物馆。1972年成立，常简称为QMA。在纽约华人经常简称其为“皇后美术馆”或“皇后区美术馆”。",
  "lang": "zh",
  "page": "皇后博物馆"
 },
 "USTA Billie Jean King National Tennis Center": {
  "title": "USTA Billie Jean King National Tennis Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/USTA_Billie_Jean_King_National_Tennis_Center_%2848613535076%29.jpg/960px-USTA_Billie_Jean_King_National_Tennis_Center_%2848613535076%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.75,
  "lng": -73.8475,
  "site": "https://ustanew2.gotennissource.com/",
  "about": "美国网球协会比利·简·金网球中心（USTA Billie Jean King National Tennis Center）是美国网球公开赛的主场馆，位于法拉盛草原可乐娜公园。世界最大的网球专用球场阿瑟·阿什体育场也位于美国网球协会比利·简·金网球中心。美国网球协会比利·简·金网球中心修建于1978年，2008年改为现名。",
  "lang": "zh",
  "page": "美國網球協會比莉·珍·金網球中心"
 },
 "Citi Field": {
  "title": "Citi Field",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Citi_Field.svg/960px-Citi_Field.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7569,
  "lng": -73.8458,
  "site": "https://www.mlb.com/mets/ballpark",
  "about": "花旗球场（英语: Citi Field）是一座位于美国纽约市皇后区的棒球场，现在为美国职棒大联盟（MLB）纽约大都会队的主场。这座体育场启用于2009年，取代了1964年启用的谢亚球场。体育场的外观设计模拟自曾经在纽约的布鲁克林道奇队主场艾比兹球场（Ebbets Field）。由花旗集团（Citigroup）取得冠名权，每年2000万美元。\n球场启用之初，因本垒打墙距离较远，让大都会队的本垒打数下滑，因此球团在2013年特地修正了本垒打墙的距离，将左外野从371英尺下修到358，右中外野415到398，右外野则自378小降至375英尺。\n2013年球季，美国职棒大联盟明星赛于花旗球场举行，是大都会队自1964年以来再次举办明星赛。",
  "lang": "zh",
  "page": "花旗球場"
 },
 "Museum of the Moving Image": {
  "title": "Museum of the Moving Image",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Museum_of_Moving_Image_logo.svg/960px-Museum_of_Moving_Image_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7562,
  "lng": -73.924,
  "site": "http://www.movingimage.us",
  "about": "The Museum of the Moving Image (MoMI) is a time-based media museum located in a former building of the historic Astoria Studios (now Kaufman Astoria Studios), in the Astoria neighborhood of Queens in New York City. The museum originally opened in 1988 as the American Museum of the Moving Image, and in 1996, opened its permanent exhibition, \"Behind the Screen\", designed by Ali Höcek of AC Höcek Architecture LLC. The museum began a $67 million expansion in March 2008 and reopened in January 2011.",
  "lang": "en",
  "page": "Museum of the Moving Image"
 },
 "Gantry Plaza State Park": {
  "title": "Gantry Plaza State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Gantry_Plaza_State_Park_Long_Island_City_01_%289431668991%29.jpg/960px-Gantry_Plaza_State_Park_Long_Island_City_01_%289431668991%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7453,
  "lng": -73.9589,
  "site": "https://parks.ny.gov/parks/gantryplaza/details.aspx",
  "about": "Gantry Plaza State Park is a 12-acre (4.9 ha) state park on the East River in the Hunters Point section of Long Island City, in the New York City borough of Queens. The park is located in a former dockyard and manufacturing district, and includes remnants of facilities from the area's past. The most prominent feature of the park is a collection of gantries with car float transfer bridges, which in turn were served by barges that carried freight railcars between Queens and Manhattan.",
  "lang": "en",
  "page": "Gantry Plaza State Park"
 },
 "MoMA PS1": {
  "title": "MoMA PS1",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/MoMA_PS1_logo.svg/960px-MoMA_PS1_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7454,
  "lng": -73.948,
  "site": "http://www.ps1.org",
  "about": "MoMA PS1 is a contemporary art museum at 22-01 Jackson Avenue in the Long Island City neighborhood of Queens, in New York City, United States. In addition to its exhibitions, the institution organizes the Sunday Sessions performance series, the Warm Up summer music series, and the Young Architects Program with the Museum of Modern Art. MoMA PS1 has been affiliated with the Museum of Modern Art since January 2000 and, as of 2013, had about 200,000 visitors a year.",
  "lang": "en",
  "page": "MoMA PS1"
 },
 "Rockaway Beach and Boardwalk": {
  "title": "Rockaway Beach and Boardwalk",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Sunset_on_the_boardwalk_%2848067690428%29.jpg/960px-Sunset_on_the_boardwalk_%2848067690428%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.5856,
  "lng": -73.8059,
  "about": "The Rockaway Beach and Boardwalk is a public park in Rockaway, Queens, New York, composed of the 170-acre (69 ha) Rockaway Beach and the adjacent 5.5-mile (8.9 km) Rockaway Boardwalk. The beach runs from Beach 9th Street in Far Rockaway to Beach 149th Street in Neponsit, a distance of 7 miles (11 km). The boardwalk, a concrete deck, runs from Beach 9th Street to Beach 126th Street in Rockaway Park, at the edge of Belle Harbor.",
  "lang": "en",
  "page": "Rockaway Beach and Boardwalk"
 },
 "Bronx Zoo": {
  "title": "Bronx Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Bronx_Zoo_001.jpg/960px-Bronx_Zoo_001.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8503,
  "lng": -73.8783,
  "site": "http://www.bronxzoo.com/",
  "about": "布朗克斯动物园（Bronx Zoo）是位于美国纽约市布朗克斯公园中、横跨布朗克斯河的一个动物园，它是美国面积最大的动物园之一，达265英亩（107公顷）。它是国际野生生物保护学会的总部所在地，动物园与水族馆协会成员。",
  "lang": "zh",
  "page": "布朗克斯動物園"
 },
 "New York Botanical Garden": {
  "title": "New York Botanical Garden",
  "img": "https://upload.wikimedia.org/wikipedia/commons/8/8a/The_New_York_Botanical_Garden_Visitor_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.8636,
  "lng": -73.8783,
  "site": "http://www.nybg.org/",
  "about": "纽约植物园（New York Botanical Garden）是美国重要的植物园之一，位于纽约布朗克斯布朗克斯公园。其占地约100公顷，拥有一些世界领先的植物实验室。其全年提供大型花展等大型展览，参观游客每年可达八十万人。",
  "lang": "zh",
  "page": "纽约植物园"
 },
 "Arthur Avenue": {
  "title": "Arthur Avenue",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Arthur_Avenue_between_184th_and_186th_Street_in_the_Bronx%2C_New_York_City_001_crop.jpg/960px-Arthur_Avenue_between_184th_and_186th_Street_in_the_Bronx%2C_New_York_City_001_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "Arthur Avenue is a street in the Belmont neighborhood of the Bronx, New York City, which serves as the center of the Bronx's \"Little Italy\". Although the historical and commercial center of Little Italy is Arthur Avenue itself, the area stretches across East 187th Street from Arthur Avenue to Beaumont Avenue, and is similarly lined with delis, bakeries, cafes and various Italian merchants.\nThe Bronx's Little Italy has an Italian immigrant heritage that dates back to around the 1910s or 1920s.",
  "lang": "en",
  "page": "Arthur Avenue"
 },
 "Yankee Stadium": {
  "title": "Yankee Stadium",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Yankee_Stadium_overhead_2010.jpg/960px-Yankee_Stadium_overhead_2010.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8292,
  "lng": -73.9264,
  "site": "https://www.mlb.com/es/yankees/ballpark",
  "about": "扬基体育场（英语：Yankee Stadium）是一座位于美国纽约州纽约市布朗克斯的棒球场，为美国职棒大联盟纽约扬基队的主场。它取代1923年启用的旧扬基体育场。新旧球场之间仅相隔一条街，地点位于麦康柏斯丹公园（Macombs Dam Park）旧址。\n新的扬基体育场在2009年4月4日启用，同年4月16日举行的开幕战由扬基队对战克里夫兰印地安人队。",
  "lang": "zh",
  "page": "洋基體育場"
 },
 "Wave Hill": {
  "title": "Wave Hill",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Wave_hill_house%2C_August_2019.jpg/960px-Wave_hill_house%2C_August_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8986,
  "lng": -73.9131,
  "site": "http://www.wavehill.org/",
  "about": "Wave Hill is a 28-acre (11 ha) estate in the Hudson Hill section of Riverdale in the Bronx, New York City. Wave Hill currently consists of public horticultural gardens and a cultural center, all situated on the slopes overlooking the Hudson River, with expansive views across the river to the New Jersey Palisades. The estate includes two houses and a botanical garden. The oldest part of the main house, Wave Hill House, dates to 1843; Glyndor House dates from 1927 and contains a multi-room art gallery.",
  "lang": "en",
  "page": "Wave Hill"
 },
 "City Island, Bronx": {
  "title": "City Island, Bronx",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/City_Island_and_Hart_Island%2C_Bronx_NY.jpg/960px-City_Island_and_Hart_Island%2C_Bronx_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.848,
  "lng": -73.786,
  "about": "City Island is a neighborhood in the northeastern Bronx, New York City, located on an island of the same name approximately 1.5 miles (2.4 km) long by 0.5 miles (0.80 km) wide. City Island is located at the extreme western end of Long Island Sound, south of Pelham Bay Park and east of Eastchester Bay.\nAt one time the island was incorporated within the boundaries of the town of Pelham in Westchester County, New York, but the island has been part of New York City since the late 19th century.",
  "lang": "en",
  "page": "City Island, Bronx"
 },
 "Empire Outlets": {
  "title": "Empire Outlets",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Bay_St_Richmond_Terr_Borough_Pl_td_%282022-06-19%29_09.jpg/960px-Bay_St_Richmond_Terr_Borough_Pl_td_%282022-06-19%29_09.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6446,
  "lng": -74.0747,
  "site": "http://www.empireoutlets.nyc",
  "about": "Empire Outlets New York City is a 350,000-square-foot (33,000 m2) retail complex in the St. George neighborhood of Staten Island in New York City. Construction on Empire Outlets started in 2015, and the complex opened on May 15, 2019. Tentative plans called for 100 stores, but there is only space for about 70 stores, less than half of which are currently occupied. \nIt is the first outlet mall in New York City. The mall is located next to the St. George Terminal, a major ferry, train, and bus hub.",
  "lang": "en",
  "page": "Empire Outlets"
 },
 "Snug Harbor": {
  "title": "Snug Harbor",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Sailors-snug-harbor.jpg/960px-Sailors-snug-harbor.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6425,
  "lng": -74.1028,
  "site": "http://snug-harbor.org/",
  "about": "水手温暖港湾（Sailors' Snug Harbor）是纽约市斯塔滕岛的一组重要的19世纪建筑。这些建筑曾经是老年水手的养老院，坐落在斯塔滕岛北岸沿着范库尔水道的一个83-英亩（34-公顷）的公园内。一些建筑和场地由温暖港湾文化中心和植物园的艺术机构使用。\n水手温暖港湾包括26座希腊复兴式建筑、布杂艺术、意大利建筑以及维多利亚式建筑，被认为是斯塔滕岛的“皇冠上的宝石”，以及“纽约19世纪航海历史无可比拟的遗迹”。这是一个国家历史地标区。",
  "lang": "zh",
  "page": "水手温暖港湾"
 },
 "Staten Island Children's Museum": {
  "title": "Staten Island Children's Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Staten_Island_Children%27s_Museum.jpg/960px-Staten_Island_Children%27s_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6427,
  "lng": -74.1019,
  "site": "http://www.statenislandkids.org/",
  "about": "The Staten Island Children's Museum is a children's museum on the grounds of Sailors' Snug Harbor on Staten Island, New York City. The museum opened in 1976 following community and government support for the project. The museum stresses a hands-on interactive approach to its exhibits  A large metal sculpture of a Praying Mantis, named Francis the Praying Mantis, is located in front of the museum.",
  "lang": "en",
  "page": "Staten Island Children's Museum"
 },
 "Staten Island Zoo": {
  "title": "Staten Island Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Staten_Island_Zoo_Logo.jpg/960px-Staten_Island_Zoo_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.625,
  "lng": -74.115,
  "site": "http://www.statenislandzoo.org/",
  "about": "The Staten Island Zoo is an 8-acre (3.2 ha) urban zoo in West New Brighton, Staten Island, New York City. The zoo is open year-round except on Thanksgiving, Christmas, and New Year's Day. It has been accredited by the Association of Zoos and Aquariums (AZA) since 1988.",
  "lang": "en",
  "page": "Staten Island Zoo"
 },
 "Fort Wadsworth": {
  "title": "Fort Wadsworth",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Fort_Wadsworth_01.jpg/960px-Fort_Wadsworth_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.605,
  "lng": -74.0567,
  "site": "http://www.nps.gov/gate/historyculture/fort-wadsworth.htm",
  "about": "瓦兹沃思堡（英语：Fort Wadsworth）是位于纽约市斯塔滕岛上的一座前美国军方设施，地处纽约湾的纳罗斯海峡之上，该海峡将纽约湾分为上纽约湾与下纽约湾，为防御上纽约湾、曼哈顿及其周边地区的天然要地。在1994年关闭之前，该堡垒被认为是美国境内持续驻军时间最长的军事设施。瓦兹沃思堡包括多座防御工事，如汤普金斯堡与威德炮台。其现名于1865年确立，以纪念在美国内战期间莽原之役中阵亡的准将詹姆斯·瓦兹沃思。如今瓦兹沃思堡为门户国家休闲区斯塔滕岛辖区的一部分，由国家公园管理局管理。",
  "lang": "zh",
  "page": "瓦兹沃思堡"
 },
 "Historic Richmond Town": {
  "title": "Historic Richmond Town",
  "img": "https://upload.wikimedia.org/wikipedia/commons/8/87/Third_County_Courthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.5713,
  "lng": -74.1458,
  "site": "http://www.historicrichmondtown.org/",
  "about": "里士满历史小镇（英语：Historic Richmond Town），是位于纽约市史泰登岛里士满镇邻近的一个地道小镇和农场博物馆建筑群。它位于该岛的里士满路和Arthur Kill路的交界处，地理中心附近。史泰登岛历史协会和里士满历史小镇是同一个组织的两个不同名称，反映了其悠久的历史和演变。\n里士满小镇最初定居在1690年代时被称为Cocclestown，原因是盛产牡蛎壳。在18世纪初，该小镇被命名为里士满小镇，当时它曾是县政府所在地和商业中心，包括有里士满县的前法院大楼，而且与史泰登岛行政区相邻。居住在里士满小镇的人大多是有荷兰人、英国人或法国人血统，最常见的职业是铁匠、鞋匠和其他工匠。在美国革命期间，英国军队曾在里士满小镇驻扎。\n里士满历史小镇是由30多个历史建筑和遗址组成，这些建筑和遗址可追溯到17世纪末至20世纪初。德克农场（Decker Farm）位于离里士满历史小镇中心约一英里处，有一个农场摊位和南瓜采摘等的季节性活动。该地块也包含其他前商业和政府建筑，还有农场建筑和住宅，其中一些是从史泰登岛其他地区搬迁过来的。",
  "lang": "zh",
  "page": "列治文歷史小鎮"
 },
 "Hempstead House": {
  "title": "Hempstead House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Hempstead_House%2C_southern_fa%C3%A7ade.jpg/960px-Hempstead_House%2C_southern_fa%C3%A7ade.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8594,
  "lng": -73.6964,
  "about": "汉普斯德宅邸（Hempstead House），又名古尔德-古根海姆庄园（Gould-Guggenheim Estate），是美国纽约州长岛拿骚县沙点保护区的一个大型庄园，由霍华德·古尔德建于1912年。\n\n庄园内有两座城堡建筑：较大的汉普斯德宅邸和较小的古尔德城堡。汉普斯德宅邸长225英尺（69米），宽135英尺（41米），高三层，有四十个房间。整个庄园占地300-英亩（1.2-平方千米），曾经雇佣17名仆人和200名农民。汉普斯德宅邸在20世纪20年代的全盛时期，被视为黄金海岸（长岛北海岸）最豪华的庄园之一。",
  "lang": "zh",
  "page": "汉普斯德宅邸"
 },
 "Old Westbury Gardens": {
  "title": "Old Westbury Gardens",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Old_Westbury_Gardens_in_winter_2025.jpg/960px-Old_Westbury_Gardens_in_winter_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7739,
  "lng": -73.5964,
  "about": "老韦斯特伯里花园（Old Westbury Gardens）位于美国纽约州长岛北海岸拿骚县老韦斯特伯里村老韦斯特伯里路71号，原为钢铁大王约翰‧菲利普斯的庄园，1959年菲利普斯去世后向公众开放。",
  "lang": "zh",
  "page": "老韦斯特伯里花园"
 },
 "Cradle of Aviation Museum": {
  "title": "Cradle of Aviation Museum",
  "img": "https://upload.wikimedia.org/wikipedia/commons/6/61/Cradle_of_Aviation_Museum_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.7286,
  "lng": -73.5976,
  "site": "https://www.cradleofaviation.org/",
  "about": "The Cradle of Aviation Museum is an aerospace museum located in the East Garden City section of Uniondale, New York on Long Island, established to commemorate Long Island's part in the history of aviation.  It is located on land once part of Mitchel Air Force Base which, together with nearby Roosevelt Field and other airfields on the Hempstead Plains, was the site of many historic flights.",
  "lang": "en",
  "page": "Cradle of Aviation Museum"
 },
 "Long Island Children's Museum": {
  "title": "Long Island Children's Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/LICM.jpg/960px-LICM.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.728,
  "lng": -73.6004,
  "site": "https://www.licm.org/",
  "about": "The Long Island Children’s Museum (LICM) is a Children's museum located on the campus of Mitchel Field in the East Garden City section of Uniondale, New York, United States.",
  "lang": "en",
  "page": "Long Island Children's Museum"
 },
 "Long Beach, New York": {
  "title": "Long Beach, New York",
  "img": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Aerial_photograph_of_Long_Beach%2C_NY_and_environs_from_the_WSW.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.5881,
  "lng": -73.6881,
  "site": "http://www.longbeachny.org",
  "about": "长滩（Long Beach）是美国纽约州纳苏县的一座城市，位于长岛南部，长岛的南海岸外的隔离岛西北部的长滩砂岛。 截至2010年美国人口普查，城市人口为33,275人，于1922年建市。被称为“海上城市”（拉丁语以公章形式）。\n长滩市被北部、东部和西部的雷诺兹海峡以及南部的大西洋包围。\n截至2012年，由市议会任命[1] （页面存档备份，存于互联网档案馆）杰克·施尼尔曼（Jack Schnirman）为市长。",
  "lang": "zh",
  "page": "長灘 (紐約州)"
 },
 "Jones Beach State Park": {
  "title": "Jones Beach State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/NY_Long_Island_with_East_Bay_and_Jones_Beach_State_Park_IMG_1956.JPG/960px-NY_Long_Island_with_East_Bay_and_Jones_Beach_State_Park_IMG_1956.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.5958,
  "lng": -73.5153,
  "site": "https://parks.ny.gov/parks/jonesbeach/details.aspx",
  "about": "Jones Beach State Park (colloquially \"Jones Beach\") is a state park in the U.S. state of New York. It is located in southern Nassau County on Jones Beach Island, a barrier island linked to Long Island by the Meadowbrook State Parkway, Wantagh State Parkway, and Ocean Parkway. The park was created during Robert Moses' administration as President of the Long Island State Park Commission as part of the development of parkways on Long Island.\nThe park, 6.5 miles (10.",
  "lang": "en",
  "page": "Jones Beach State Park"
 },
 "Planting Fields Arboretum State Historic Park": {
  "title": "Planting Fields Arboretum State Historic Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/CoeHall5579.JPG/960px-CoeHall5579.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8608,
  "lng": -73.5572,
  "about": "种植场植物园州立历史公园（Planting Fields Arboretum State Historic Park）是一个植物园和州立公园，面积400英亩（160公顷），位于牡蛎湾镇上布鲁克维尔村。\n种植场植物园原为保险和铁路大亨威廉·寇与夫人麦·寇（实业家亨利·罗杰斯的小女儿）夫妇的庄园。庄园内有67个房间的寇宅（Coe Hall），以及温室、花园等。",
  "lang": "zh",
  "page": "种植场植物园州立历史公园"
 },
 "Sagamore Hill": {
  "title": "Sagamore Hill",
  "img": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Sagamore_Hill.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.8856,
  "lng": -73.4975,
  "about": "萨加莫尔坡（Sagamore Hill）是第26任美国总统西奥多·罗斯福从1885年到1919年去世的故居。 它位于美国纽约州长岛拿骚县北岸的Cove Neck村，靠近牡蛎湾，在曼哈顿以东25英里（40千米）。它现在是萨加莫尔坡国家历史遗迹，其中包括西奥多·罗斯福博物馆。",
  "lang": "zh",
  "page": "萨加莫尔坡"
 },
 "Cold Spring Harbor, New York": {
  "title": "Cold Spring Harbor, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Cold_Spring_Harbor%2C_NY_Post_Office%3B_11724.jpg/960px-Cold_Spring_Harbor%2C_NY_Post_Office%3B_11724.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8667,
  "lng": -73.45,
  "about": "冷泉港（Cold Spring Harbor）是美国纽约州苏福克县 (纽约州)的一处村镇，是国家指定的“普查设计地点”（census-designated place）。位于长岛北岸。为冷泉港实验室与冷泉港捕鲸博物馆（Cold Spring Harbor Whaling Museum）的所在地。2000年的人口有4975人。",
  "lang": "zh",
  "page": "冷泉港"
 },
 "Oheka Castle": {
  "title": "Oheka Castle",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/OHEKA_CASTLE_exterior_view_2.jpg/960px-OHEKA_CASTLE_exterior_view_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8289,
  "lng": -73.4483,
  "site": "https://www.oheka.com/",
  "about": "奥赫卡城堡（Oheka Castle）又名奥托卡恩庄园，位于纽约州长岛北海岸的亨廷顿。是投资金融家和慈善家奥托·赫尔曼·卡恩和他的家人的乡村豪宅，建于1914年至1919年间。奥赫卡（Oheka）的名称是原始所有者奥托·赫尔曼·卡恩（Otto Hermann Kahn）的名字的缩写。包括127个房间，面积109,000平方英尺（10,100平方米），是美国的第三大私人住宅。\n该城堡目前是一间酒店，设有32间客房和套房，是受社交名流、名人和政要欢迎的婚礼场所，许多好莱坞电影在此取景。酒店还提供庄园和花园的旅游服务。\n2004年，奥赫卡城堡列入国家史迹名录。奥赫卡城堡是全国历史保护信托的美国历史酒店的成员。\n2014年，美国创作型歌手泰勒丝的热门歌曲《空格》的音乐录影带在此地拍摄。",
  "lang": "zh",
  "page": "奥赫卡城堡"
 },
 "Old Bethpage Village Restoration": {
  "title": "Old Bethpage Village Restoration",
  "img": "",
  "lat": 40.7684,
  "lng": -73.4466,
  "about": "The Old Bethpage Village Restoration is a  209-acre (0.85 km2) recreated living museum village in Old Bethpage, New York. The village opened in 1970 with dozens of historic structures that had been saved from demolition by Nassau County. Costumed actors provide demonstrations of 19th-century life. It is the site of the annual Long Island Fair.\nThe village came into existence in 1963, when Nassau County acquired the Powell property, a 165-acre (0.67 km2) farm located on the Nassau–Suffolk border.",
  "lang": "en",
  "page": "Old Bethpage Village Restoration"
 },
 "Adventureland (New York)": {
  "title": "Adventureland (New York)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Adventureland_from_NB_NY_110.JPG/960px-Adventureland_from_NB_NY_110.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7524,
  "lng": -73.4207,
  "site": "http://www.adventureland.us/",
  "about": "Adventureland is an amusement park in East Farmingdale, New York, located on Route 110 (Broad Hollow Road). Adventureland has been operating since 1962 and is a popular attraction for children, schools, and day camps on Long Island.\nThere are more than 30 rides, including three roller coasters and two water rides. Adventureland is open seasonally: weekends in March, April, May, September and October and all days in June, July, and August.",
  "lang": "en",
  "page": "Adventureland (New York)"
 },
 "Vanderbilt Museum": {
  "title": "Vanderbilt Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Vanderbilt_Museum.png/960px-Vanderbilt_Museum.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.905,
  "lng": -73.3678,
  "about": "范德比尔特博物馆（英语：Vanderbilt Museum）位于美国纽约州长岛北海岸纽约州的Centerport，以威廉·范德比尔特二世(1878–1944)命名，占地43-英亩（17-公顷），原为范德比尔特庄园，鹰巢（Eagle's Nest）。",
  "lang": "zh",
  "page": "范德比尔特博物馆"
 },
 "Fire Island Lighthouse": {
  "title": "Fire Island Lighthouse",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Fire_Island_Light_Station_1.jpg/960px-Fire_Island_Light_Station_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6324,
  "lng": -73.2186,
  "site": "http://www.fireislandlighthouse.com/",
  "about": "The Fire Island Lighthouse is a visible landmark on the Great South Bay, in southern Suffolk County, New York, on the western end of Fire Island, a barrier island off the southern coast of Long Island. The lighthouse is located within Fire Island National Seashore and just to the east of Robert Moses State Park. It is part of the Fire Island Light Station which contains the light, keepers quarters, the lens building containing the original first-order Fresnel lens, and a boat house.",
  "lang": "en",
  "page": "Fire Island Lighthouse"
 },
 "Fire Island": {
  "title": "Fire Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Fire_Island-NY-USA-Location_Map-01.svg/960px-Fire_Island-NY-USA-Location_Map-01.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.653,
  "lng": -73.126,
  "about": "火岛（英语：Fire Island），是平行于纽约长岛南岸的外围屏障岛屿中的一个大中心岛。\n\n偶尔，这个名字不仅用来统称中心岛，而且还指长滩屏障岛、琼斯海滩岛和韦斯特安普顿岛，因为分隔这些岛屿的海峡是瞬息万变的。2012年，飓风桑迪再次将火岛分为两个岛屿。这两个岛屿加起来大约有31英里（50公里）长，宽度在520至1310英尺（160至400米）之间。火岛的土地面积为9.6平方英里（24.9平方公里）。\n火岛是萨福克县的一部分。它位于巴比伦、艾斯利普和布鲁克海文镇内，包含两个村和一些小村庄 (纽约)。岛上所有不在村庄范围内的地方都是火岛普查规定居民点的一部分。(CDP)，在2010年人口普查时，该地区的常住人口为292人。尽管在夏季的几个月里，这个数字会扩大到成千上万，包括居民和游客。\n自1920年代起，同性恋社群开始在火岛聚集，是知名的同性恋友好旅游地点。",
  "lang": "zh",
  "page": "火岛"
 },
 "Stony Brook University": {
  "title": "Stony Brook University",
  "img": "",
  "lat": 40.917,
  "lng": -73.124,
  "site": "https://www.stonybrook.edu/",
  "about": "石溪大学（英语：Stony Brook University，缩写：SBU），全称纽约州立大学石溪分校（State University of New York at Stony Brook，缩写：SUNY SB），是一所成立于1957年的公立研究型大学，坐落于美国纽约州长岛东部苏福克县的石溪，属于纽约州立大学系统，被诸多公开出版物列于纽约州最顶尖的公立大学之一。",
  "lang": "zh",
  "page": "石溪大学"
 },
 "Port Jefferson, New York": {
  "title": "Port Jefferson, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Port_Jefferson_montage.png/960px-Port_Jefferson_montage.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.9461,
  "lng": -73.0622,
  "site": "https://www.portjeff.com/",
  "about": "杰斐逊港（英语:：Port Jefferson）是一个非建制村，位于纽约北岸长岛的苏福克县布鲁克黑文镇 。截至2010年美国人口普查，人口为7,750。村里有一些独特的餐厅和商店，有许多来自纽约市的人到此旅游。\n杰斐逊港交通便利，它位于长岛铁路杰斐逊港支线的终点，同时有轮渡和长岛湾北部康涅狄格州桥港相连，进而可以到达纽黑文以及波士顿。",
  "lang": "zh",
  "page": "杰斐遜港"
 },
 "Splish Splash (water park)": {
  "title": "Splish Splash (water park)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/SplishSplashMainEntrance.jpg/960px-SplishSplashMainEntrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.9207,
  "lng": -72.7282,
  "about": "Splish Splash is a 96-acre (390,000 m2) water park located in Calverton, New York. It has 30 rides and is open for visitors from May to September. Travel Channel ranked Splish Splash as the third-best water park in the United States in the year 2009.",
  "lang": "en",
  "page": "Splish Splash (water park)"
 },
 "Long Island Aquarium": {
  "title": "Long Island Aquarium",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Long_Island_Aquarium_2018_106.jpg/960px-Long_Island_Aquarium_2018_106.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.9179,
  "lng": -72.6564,
  "site": "http://www.longislandaquarium.com/",
  "about": "Long Island Aquarium (formerly Atlantis Marine World) is an aquarium that opened in 2000 on Long Island in Riverhead, New York, United States.\nOne of its biggest attractions is a 20,000-US-gallon (76,000 L) coral reef display tank, which is one of the largest all-living coral displays in the Western Hemisphere.\nThe classical theme of the aquarium's entrance, along with many areas inside, draw inspiration from the lost city of Atlantis.",
  "lang": "en",
  "page": "Long Island Aquarium"
 },
 "Big Duck": {
  "title": "Big Duck",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Big_Duck_2018_05.jpg/960px-Big_Duck_2018_05.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.9072,
  "lng": -72.6224,
  "about": "The Big Duck is a 20-foot-tall (6.1 m) ferrocement building in the shape of a duck: a canonical example of novelty architecture. Built in 1931 in Riverhead, New York, United States, it was moved several times to various locations on eastern Long Island, ending up in Flanders in 2007.",
  "lang": "en",
  "page": "Big Duck"
 },
 "North Fork of Long Island AVA": {
  "title": "North Fork of Long Island AVA",
  "img": "https://upload.wikimedia.org/wikipedia/commons/7/79/TTB_Map_Long_Island_AVA.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.0364,
  "lng": -72.5043,
  "about": "North Fork of Long Island is an American Viticultural Area (AVA) located in eastern Suffolk County, New York.",
  "lang": "en",
  "page": "North Fork of Long Island AVA"
 },
 "Greenport, Suffolk County, New York": {
  "title": "Greenport, Suffolk County, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Greenport%2C_New_York.jpg/960px-Greenport%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.1031,
  "lng": -72.3639,
  "about": "格林波特（英语：Greenport）是位于美国纽约州萨福克县的村。",
  "lang": "zh",
  "page": "格林波特 (紐約州薩福克縣)"
 },
 "Southampton (village), New York": {
  "title": "Southampton (village), New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Southampton_%28village%29%2C_New_York.jpg/960px-Southampton_%28village%29%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8853,
  "lng": -72.3953,
  "about": "南安普敦（英语：Southampton）是位于美国纽约州萨福克县的村。",
  "lang": "zh",
  "page": "南安普敦 (紐約州村)"
 },
 "Parrish Art Museum": {
  "title": "Parrish Art Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Parrish_Art_Museum.jpg/960px-Parrish_Art_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.parrishart.org/",
  "about": "The Parrish Art Museum is an art museum designed by Herzog & de Meuron Architects and located in Water Mill, New York, whereto it moved in 2012 from Southampton Village. The museum focuses extensively on work by artists from the artist colony of the South Shore (Long Island) and North Shore (Long Island).\nThe Parrish Art Museum was founded in 1898.",
  "lang": "en",
  "page": "Parrish Art Museum"
 },
 "Sag Harbor, New York": {
  "title": "Sag Harbor, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Sag_Harbor%2C_New_York_in_2025.jpg/960px-Sag_Harbor%2C_New_York_in_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41,
  "lng": -72.3,
  "site": "http://www.sagharborny.gov/",
  "about": "萨格港是美国纽约州萨福克县东汉普顿的一个村庄，根据2010年的人口普查其人口数为2169人。\n萨格港的捕鲸村和作家村被列入国家史迹名录。",
  "lang": "zh",
  "page": "薩格港"
 },
 "East Hampton (village), New York": {
  "title": "East Hampton (village), New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/East_Hampton%2C_New_York.jpg/960px-East_Hampton%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.9525,
  "lng": -72.1961,
  "about": "东汉普顿（英语：East Hampton）是位于美国纽约州萨福克县的村。",
  "lang": "zh",
  "page": "東漢普頓 (紐約州村)"
 },
 "Pollock-Krasner House and Study Center": {
  "title": "Pollock-Krasner House and Study Center",
  "img": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Pollock-barn.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.0236,
  "lng": -72.1553,
  "about": "The Pollock-Krasner House and Studio is located in Springs in the town of East Hampton on Long Island, New York, United States. It was occupied by husband-and-wife painters Jackson Pollock and Lee Krasner from November 1945 to their respective deaths in 1956 and 1984. The wood-frame house occupies 1.56 acres (0.63 ha) on Accobonac Creek, with a nearby barn.",
  "lang": "en",
  "page": "Pollock-Krasner House and Study Center"
 },
 "Hither Hills State Park": {
  "title": "Hither Hills State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Walking_Dunes_at_Hither_Hills_State_Park.jpg/960px-Walking_Dunes_at_Hither_Hills_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.01,
  "lng": -72.01,
  "site": "https://parks.ny.gov/parks/hitherhills/details.aspx",
  "about": "Hither Hills State Park is a 7.1-square-kilometre (2.7 sq mi) state park located on the eastern end of the South Fork of Long Island near the hamlet of Montauk, New York.",
  "lang": "en",
  "page": "Hither Hills State Park"
 },
 "Montauk, New York": {
  "title": "Montauk, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Montauk%2C_New_York.jpg/960px-Montauk%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.0358,
  "lng": -71.9544,
  "site": "http://ehamptonny.gov/333/Montauk",
  "about": "蒙托克（英语：Montauk，/ˈmɒntɔːk/ MON-tawk；或译蒙淘克）是一个位在美国纽约州长岛南岸东端的小村庄与人口普查指定地区（CDP）。行政上，蒙托克是萨福克县东汉普顿镇（Town of East Hampton, NY）的一部分。根据2010年的普查，此地有3,326名居民。\n由于蒙托克所在的南叉半岛（South Fork）是长岛最东端的突出点，以往美国陆海空军与海岸防卫队都曾在此地驻扎。位在蒙托克最东端的蒙托克角灯塔（Montauk Point Light）是纽约州最早设置、也是全美历史第四悠久的灯塔。",
  "lang": "zh",
  "page": "蒙托克"
 },
 "Montauk Point Light": {
  "title": "Montauk Point Light",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Montauk_Lighthouse%2C_New_York.png/960px-Montauk_Lighthouse%2C_New_York.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.071,
  "lng": -71.8571,
  "about": "蒙托克角灯塔（英语：Montauk Point Light）是位于长岛最东端的蒙托克角州立公园附近的一座灯塔，位于纽约州萨福克县东汉普顿镇的一个叫蒙托克的小村庄中。该灯塔是在纽约州内置造的第一座灯塔，并且是美国独立后建造的第一个公共工程项目。它是美国第四古老的仍在使用的灯塔。它在2012年列入国家史迹名录中，由于其对联邦早期的纽约和国际航运的重要意义，它后被列为国家历史地标。\n该灯塔位于长岛最东端蒙托克高速公路附近的龟山（Turtle Hill）上，是一家私人博物馆，不属于蒙托克角州立公园。进入灯塔的费用为：成人10美元，老年人8美元，儿童5美元。",
  "lang": "zh",
  "page": "蒙托克角燈塔"
 },
 "United States Military Academy": {
  "title": "United States Military Academy",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/U.S._Military_Academy_Coat_of_Arms.svg/960px-U.S._Military_Academy_Coat_of_Arms.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3925,
  "lng": -73.9575,
  "site": "https://www.westpoint.edu",
  "about": "美国军事学院（英语：United States Military Academy），常称为西点军校（英语：West Point），是美国第一所军校，位于纽约州上州奥兰治县西点（哈得孙河西岸），距离纽约市约80公里，学校占地1万6千英亩（约647500公亩）。\n从该军事学校毕业的学生将获得理学学士，毕业后的军衔是陆军少尉。毕业生必须在军队中至少服役5年和退伍后至少3年的后备役。\n西点军校的美式橄榄球队历史上一直称为“哈得孙黑骑士”（The Black Knights of the Hudson），不过现在已经缩写为“黑骑士”（Black Knights）。美国的媒体有时也将西点军校的美式橄榄球队称为“陆军”（Army），这种叫法也已经成为正式的称谓。\n西点军校的校训是“责任、荣誉、国家”，该校是美国历史最悠久的军事学院之一，曾与英国桑赫斯特皇家军事学院、俄罗斯伏龙芝军事学院以及法国圣西尔军事专科学校并称世界“四大军校”。美国民间流传北方有西点军校，南方有弗吉尼亚军校。西点军校是美国爱国者联盟盟校之一。",
  "lang": "zh",
  "page": "西点军校"
 },
 "Bear Mountain State Park": {
  "title": "Bear Mountain State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Bear_Mountain_State_Park_as_seen_from_Anthony%E2%80%99s_Nose.jpg/960px-Bear_Mountain_State_Park_as_seen_from_Anthony%E2%80%99s_Nose.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3128,
  "lng": -74.0058,
  "site": "https://parks.ny.gov/parks/bearmountain/details.aspx",
  "about": "熊山州立公园（Bear Mountain State Park）是美国纽约州罗克兰县和奥兰治县境内、哈德逊河西岸的一个州立公园，面积约5,205英亩（21.06平方千米）。公园内有路边博物馆和动物园（Trailside Museums and Zoo）、部分阿帕拉契小径等设施。帕利塞兹州际公路（Palisades Interstate Parkway）和熊山大桥在此交汇。它由纽约州政府监管的帕利塞兹州际公园委员会（Palisades Interstate Park Commission）管理。",
  "lang": "zh",
  "page": "熊山州立公园"
 },
 "Woodbury Common Premium Outlets": {
  "title": "Woodbury Common Premium Outlets",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Woodbury_Common_Premium_Outlets_Hudson_Valley_District.jpg/960px-Woodbury_Common_Premium_Outlets_Hudson_Valley_District.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3147,
  "lng": -74.1246,
  "site": "http://www.premiumoutlets.com/",
  "about": "伍德伯里名牌折扣购物中心（英语：Woodbury Common Premium Outlets，又名伍德伯里奥特莱斯或纽约奥特莱斯）是一座位于纽约州中央谷地 的奥特莱斯购物中心。购物中心为西蒙地产集团旗下的名牌折扣购物中心品牌所拥有，并以购物中心所在县市为名。购物中心于1985年开业，并分别于1993年和1998年扩建。如今的伍德伯里奥特莱斯总占地面积超过72,000平方米，共有220家零售店，是世界上最大的畅货中心。由于购物中心面积大，其地图按主营业务用不同颜色标注不同区域。周末客流量大时，商场班堵车往返于停车场和购物中心。\n由于购物中心靠近纽约市，伍德伯里奥特莱斯也被称作纽约奥特莱斯，是外国游客来纽约旅游的重要景点之一。近年来，来自中国的游客数量依旧超过日本旅客，成为光顾购物中心最多的外国旅客。\n从纽约市有前往购物中心当日往返的旅游大巴和摆渡车，购物中心也有翻译、货币兑换及外国邮递服务。购物中心广播除了英语以外，还以普通话、日语、西班牙语、法语和葡萄牙语进行播报。",
  "lang": "zh",
  "page": "伍德伯里名牌折扣购物中心"
 },
 "Legoland New York": {
  "title": "Legoland New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/LEGOLAND_New_York.jpg/960px-LEGOLAND_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3781,
  "lng": -74.3133,
  "site": "https://www.legoland.com/new-york/",
  "about": "Legoland New York Resort is a theme park in Goshen, New York, owned by Merlin Entertainments. Consisting 150 acres (61 ha) of seven Lego themed lands on a property of 500 acres (200 ha). The park contains numerous structures and attractions made of Lego or designed to resemble Lego.\nThe park initially cost $500 million and took five years to construct. The theme park opened on May 20, 2021, as a soft launch for people who purchased exclusive \"1st to play\" passes.",
  "lang": "en",
  "page": "Legoland New York"
 },
 "Storm King Art Center": {
  "title": "Storm King Art Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Storm_King_Art_Center_views_08.jpg/960px-Storm_King_Art_Center_views_08.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4251,
  "lng": -74.0593,
  "site": "https://stormking.org/",
  "about": "Storm King Art Center, commonly called Storm King and named for nearby Storm King Mountain, is an open-air museum near New Windsor, New York. It contains perhaps the largest collection of contemporary outdoor sculptures in the United States. Founded in 1960 by Ralph E. Ogden as a museum for Hudson River School paintings, it soon became a major sculpture venue with works from some of the most acclaimed artists of the 20th century. The site covers about 500 acres (200 ha; 0.",
  "lang": "en",
  "page": "Storm King Art Center"
 },
 "Dia Beacon": {
  "title": "Dia Beacon",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Diabeacon_2006.jpg/960px-Diabeacon_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4997,
  "lng": -73.9825,
  "site": "https://www.diaart.org/visit/visit-our-locations-sites/dia-beacon-beacon-united-states",
  "about": "Dia Beacon is the museum for the Dia Art Foundation's collection of art from the 1960s to the present and is one of the 12 locations and sites they manage. The museum, which opened in 2003, is situated near the banks of the Hudson River in Beacon, New York. Dia Beacon's facility, the Riggio Galleries, is a former Nabisco box-printing facility that was renovated by Dia with artist Robert Irwin and architects Alan Koch, Lyn Rice, Galia Solomonoff, and Linda Taalman, then of OpenOffice.",
  "lang": "en",
  "page": "Dia Beacon"
 },
 "Cold Spring, New York": {
  "title": "Cold Spring, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Cold_Spring_New_York_2025.jpg/960px-Cold_Spring_New_York_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4189,
  "lng": -73.9544,
  "about": "科尔德斯普林（英语：Cold Spring）是位于美国纽约州帕特南县的村。",
  "lang": "zh",
  "page": "科爾德斯普林 (紐約州)"
 },
 "Boscobel (mansion)": {
  "title": "Boscobel (mansion)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Boscobel%2C_Garrison%2C_NY_-_front_facade.jpg/960px-Boscobel%2C_Garrison%2C_NY_-_front_facade.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4111,
  "lng": -73.9392,
  "site": "http://www.boscobel.org/",
  "about": "Boscobel House and Gardens is a historic house museum in Garrison, New York, overlooking the Hudson River. The house was built in the early 19th century for States Dyckman. It is considered a significant example of the Federal style of American architecture, augmented indoors by a scheme of decorative elements and a collection of furniture, which, while not original to the house, are considered to be representative of the Federal period.\nDyckman built the house in the Westchester County hamlet of Montrose.",
  "lang": "en",
  "page": "Boscobel (mansion)"
 },
 "Breakneck Ridge": {
  "title": "Breakneck Ridge",
  "img": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Breakneck_Ridge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.4597,
  "lng": -73.9589,
  "about": "Breakneck Ridge is a mountain along the Hudson River between Beacon and Cold Spring, New York, straddling the boundary between Dutchess and Putnam counties. Its distinctive rocky cliffs are visible for a long distance when approached from the south, and together with Storm King Mountain on the opposite bank of the river forms Wey-Gat, or Wind Gate, the picturesque northern gateway to the Hudson Highlands.",
  "lang": "en",
  "page": "Breakneck Ridge"
 },
 "Pollepel Island": {
  "title": "Pollepel Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Bannerman_Castle_on_Pollepel_Island_viewed_from_atop_Breakneck_Ridge.JPG/960px-Bannerman_Castle_on_Pollepel_Island_viewed_from_atop_Breakneck_Ridge.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4553,
  "lng": -73.9889,
  "about": "Pollepel Island  is a 6.5-acre (26,000 m2) uninhabited island in the Hudson River in New York, United States. The principal feature on the island is Bannerman's Castle, an abandoned military surplus warehouse.",
  "lang": "en",
  "page": "Pollepel Island"
 },
 "Washington's Headquarters State Historic Site": {
  "title": "Washington's Headquarters State Historic Site",
  "img": "https://upload.wikimedia.org/wikipedia/commons/9/93/Washington%27s_Headquarters%2C_Newburgh.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.4978,
  "lng": -74.01,
  "about": "Washington's Headquarters State Historic Site, also called Hasbrouck House, is located in Newburgh, New York, United States, overlooking the Hudson River. George Washington and his staff were headquartered in the house while commanding the Continental Army during the final year and a half of the American Revolutionary War; at 16 months and 19 days it was his longest tenure at any of his headquarters during the war.\nPurchased by New York State in 1850, it is the first property acquired and preserved by any U.S.",
  "lang": "en",
  "page": "Washington's Headquarters State Historic Site"
 },
 "Brotherhood Winery": {
  "title": "Brotherhood Winery",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Brotherhood_Winery_sign.jpg/960px-Brotherhood_Winery_sign.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4283,
  "lng": -74.1614,
  "site": "https://www.brotherhoodwinery.com",
  "about": "Brotherhood Winery is a winery located in Washingtonville, New York, in the Hudson River Valley approximately 50 miles northwest of New York City. It was founded in 1816 by a French immigrant, Jean Jacques, and produced its first commercial vintage in 1839; as such, it is commonly acknowledged to be the oldest operating winery in the United States. In 2000 it was added to the National Register of Historic Places.",
  "lang": "en",
  "page": "Brotherhood Winery"
 },
 "Sleepy Hollow Cemetery": {
  "title": "Sleepy Hollow Cemetery",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Sleepy_Hollow_Cemetery_collage.png/960px-Sleepy_Hollow_Cemetery_collage.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.0966,
  "lng": -73.8614,
  "site": "http://sleepyhollowcemetery.org",
  "about": "沉睡谷公墓（Sleepy Hollow Cemetery）是美国纽约州沉睡谷的一个公墓。《沉睡谷传奇》作者华盛顿·欧文也安葬于此，但其小说中的墓地并不是这里，而是附近的沉睡谷老荷兰教堂（Old Dutch Church of Sleepy Hollow）墓园。公墓修造于1849年，本名是柏油村公墓（Tarrytown Cemetery），后为纪念欧文而更名为沉睡谷公墓。它于2009年列入美国国家史迹名录。",
  "lang": "zh",
  "page": "沉睡谷公墓"
 },
 "Kykuit": {
  "title": "Kykuit",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Kykuit%2C_Tarrytown%2C_NY_-_front_facade.JPG/960px-Kykuit%2C_Tarrytown%2C_NY_-_front_facade.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.0896,
  "lng": -73.8444,
  "about": "洛克菲勒庄园（英语：John D. Rockefeller Estate），其主楼名为卡伊卡特（英语：Kykuit），是一个坐落在美国纽约州威切斯特占地超过3400英亩的庄园。由著名的石油大亨、慈善家和显赫的洛克菲勒家族家主约翰·D·洛克菲勒兴建。约翰·D·洛克菲勒和他唯一的儿子小约翰·D·洛克菲勒一起监督兴建的整个庄园，并且家族三代人一起丰富了其中的艺术收藏品。现在庄园内的大量的近现代和中国艺术品则主要是由第三代的当时美国副总统尼尔森·A·洛克菲勒收藏。在其家族捐赠该庄园给国家托管之前，这个有40间房间的庄园曾经是四代人的居所。\n“Kykuit”是一个荷兰词语，其荷兰语含义是“远眺”。因其坐落在纽约上州的一座名为波坎尼克（Pocantico）的小山丘上，这个山丘是附近的最高点，可以俯瞰哈德逊河并远眺纽约市的天际线（但近年由于树木的繁茂生长已经无法看到纽约市）。其位置临近因小说闻名的断头谷，在纽约市以北1小时车程。\n这个浩大的庄园坐落在纽约市以北25英里（40千米），原本占地3,400英亩（13.8平方千米）并且以该山区的名字命名为“Pocantico”。其最大面积曾达到3500英亩。",
  "lang": "zh",
  "page": "洛克菲勒庄园"
 },
 "Philipsburg Manor House": {
  "title": "Philipsburg Manor House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Philipsburg_Manor%2C_Sleepy_Hollow%2C_New_York.JPG/960px-Philipsburg_Manor%2C_Sleepy_Hollow%2C_New_York.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.0885,
  "lng": -73.8636,
  "site": "http://www.hudsonvalley.org/historic-sites/philipsburg-manor",
  "about": "Philipsburg Manor House is a historic site in the Upper Mills section of the former sprawling Colonial-era estate known as Philipsburg Manor. Together with a water mill and trading site, the house is operated as a non-profit museum by Historic Hudson Valley. It is located on US Route 9 in the village of Sleepy Hollow, New York.",
  "lang": "en",
  "page": "Philipsburg Manor House"
 },
 "Union Church of Pocantico Hills": {
  "title": "Union Church of Pocantico Hills",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/UnionPocantico.tif/lossy-page1-960px-UnionPocantico.tif.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.0956,
  "lng": -73.8328,
  "site": "http://www.hudsonvalley.org",
  "about": "Union Church of Pocantico Hills is a historic, nondenominational church in Pocantico Hills, New York, listed on the National Register of Historic Places\n\nConstruction of the church was funded primarily by John D. Rockefeller Jr. in 1921, as part of his plans to develop the community of Pocantico Hills, which was below the Rockefeller family estate, Kykuit.",
  "lang": "en",
  "page": "Union Church of Pocantico Hills"
 },
 "Stone Barns Center for Food & Agriculture": {
  "title": "Stone Barns Center for Food & Agriculture",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Stone_Barns_and_Blue_Hill_2017_06.jpg/960px-Stone_Barns_and_Blue_Hill_2017_06.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.1039,
  "lng": -73.8288,
  "about": "Stone Barns Center for Food & Agriculture is a non-profit farm as well as an agricultural education and research center located in Pocantico Hills, New York. The center was created on 80 acres (320,000 m2) formerly belonging to Pocantico, the Rockefeller estate. It is surrounded on three sides by the Rockefeller State Park Preserve. Stone Barns promotes sustainable agriculture, local food, and community-supported agriculture. It is a four-season operation.",
  "lang": "en",
  "page": "Stone Barns Center for Food & Agriculture"
 },
 "Lyndhurst (estate)": {
  "title": "Lyndhurst (estate)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Lyndhurst_%28mansion%29.jpg/960px-Lyndhurst_%28mansion%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.054,
  "lng": -73.8673,
  "about": "Lyndhurst, also known as the Jay Gould estate, is a Gothic Revival country house that sits in its own 67-acre (27 ha) park beside the Hudson River in Tarrytown, New York, about a half mile south of the Tappan Zee Bridge on US 9. The estate was designated a National Historic Landmark in 1966. One of the best-preserved examples of 19th-century American decorative arts, architecture, and landscaping, it is part of Westchester County's historical Millionaires' Row.",
  "lang": "en",
  "page": "Lyndhurst (estate)"
 },
 "New Croton Dam": {
  "title": "New Croton Dam",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/New_York_-_Croton_Dam_and_Reservoir_-_NARA_-_68144937_%28cropped%29.jpg/960px-New_York_-_Croton_Dam_and_Reservoir_-_NARA_-_68144937_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.2264,
  "lng": -73.8553,
  "about": "新克罗顿大坝是构成美国纽约市供水系统的砌石重力坝，其拦截水体形成了一个水库。大坝横跨哈德逊河畔克罗顿附近的一条河流，并地处纽约市北约35公里。该工程于1892年动工，1906年竣工。砌石坝体基座宽81米，从基座至坝顶高91米，落成时曾是全球最高水坝。",
  "lang": "zh",
  "page": "新克罗顿大坝"
 },
 "Untermyer Park and Gardens": {
  "title": "Untermyer Park and Gardens",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Sphinx_Columns_in_the_Amphitheater_of_Walled_Garden_%28Untermyer_Park_and_Gardens_-_June_23%2C_2026%29.jpg/960px-Sphinx_Columns_in_the_Amphitheater_of_Walled_Garden_%28Untermyer_Park_and_Gardens_-_June_23%2C_2026%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.9667,
  "lng": -73.8878,
  "site": "https://www.untermyergardens.org/",
  "about": "Untermyer Park and Gardens is a historic 43-acre (17 ha) city public park, located in Yonkers, New York in Westchester County, just north of New York City.  The park is a remnant of Samuel Untermyer's 150-acre (61 ha) estate \"Greystone\".",
  "lang": "en",
  "page": "Untermyer Park and Gardens"
 },
 "Home of Franklin D. Roosevelt National Historic Site": {
  "title": "Home of Franklin D. Roosevelt National Historic Site",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/East_facade_of_the_President%27s_house%2C_Home_of_Franklin_D._Roosevelt_National_Historic_Site_%28edited%29.jpg/960px-East_facade_of_the_President%27s_house%2C_Home_of_Franklin_D._Roosevelt_National_Historic_Site_%28edited%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7672,
  "lng": -73.9356,
  "site": "https://www.nps.gov/hofr/index.htm",
  "about": "富兰克林·D·罗斯福故居（英语：Home of Franklin D. Roosevelt National Historic Site）也称斯普林伍德庄园（英语：Springwood Estate）位于美国纽约州海德公园，是第32任美国总统富兰克林·D·罗斯福出生、长期居住和安葬的地方。",
  "lang": "zh",
  "page": "富兰克林·D·罗斯福故居"
 },
 "Vanderbilt Mansion National Historic Site": {
  "title": "Vanderbilt Mansion National Historic Site",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Vanderbilt_Mansion_-_IMG_7939.JPG/960px-Vanderbilt_Mansion_-_IMG_7939.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7961,
  "lng": -73.9419,
  "site": "https://www.nps.gov/vama/index.htm",
  "about": "Vanderbilt Mansion National Historic Site is a historic house museum in Hyde Park, New York, United States. Designated a National Historic Site in 1940, it is owned and operated by the National Park Service.\nThe property, historically known as Hyde Park, was one of several homes owned by Frederick William Vanderbilt and his wife Louise Holmes Anthony. The 54-room Vanderbilt mansion was designed by the architectural firm McKim, Mead & White. It was built between 1896 and 1899.",
  "lang": "en",
  "page": "Vanderbilt Mansion National Historic Site"
 },
 "The Culinary Institute of America": {
  "title": "The Culinary Institute of America",
  "img": "",
  "lat": 41.7458,
  "lng": -73.9333,
  "site": "https://www.ciachef.edu",
  "about": "美国烹饪学院（英语：Culinary Institute of America，缩写：CIA）是一家厨艺学院，校本部位于美国纽约州达奇斯县海德帕克，在加利福尼亚州圣海伦娜、纳帕、德克萨斯州圣安东尼奥市以及新加坡有分校，是一家非营利性学术机构，拥有世界最多的美国烹饪协会厨师。学院也提供专业咨询和继续教育。",
  "lang": "zh",
  "page": "美國烹飪學院"
 },
 "Walkway over the Hudson": {
  "title": "Walkway over the Hudson",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Walkway_over_the_Hudson_-_Highland_from_Poughkeepsie_%2855195110562%29.jpg/960px-Walkway_over_the_Hudson_-_Highland_from_Poughkeepsie_%2855195110562%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7106,
  "lng": -73.9444,
  "site": "http://walkway.org/",
  "about": "The Walkway Over the Hudson is a steel cantilever bridge crossing the Hudson River between Poughkeepsie and Highland in New York, United States. The structure was completed in 1889 as a double track railroad bridge, later known as the Poughkeepsie–Highland Railroad Bridge. Rail service ended in 1974 after a fire damaged part of the deck.\nThe bridge was listed on the National Register of Historic Places in 1979, with additional documentation recorded in 2008.",
  "lang": "en",
  "page": "Walkway over the Hudson"
 },
 "Vassar College": {
  "title": "Vassar College",
  "img": "",
  "lat": 41.6875,
  "lng": -73.8958,
  "site": "https://www.vassar.edu/",
  "about": "瓦萨学院（英语：Vassar College）是在美国纽约州波启浦夕市的一所私立，男女同校的文理学院，校园是由超过1,000亩（4.0平方公里）的土地和100多栋建筑组成，其中包括两个美国国家历史名胜，建筑风格迥异，由学院哥特式到国际样式不等，建筑的设计时间跨度超过了学院的历史，前后由一批优秀的建筑师完成，包括小詹姆斯·伦威克、埃罗·萨里宁、马塞尔·布鲁尔和西萨·佩里。瓦萨学院还是一个树木园，校园现存有200多个品种的树木，是原生植物的保留地和一个占地400英亩（1.6平方公里）的生态保护区。",
  "lang": "zh",
  "page": "瓦萨学院"
 },
 "Innisfree Garden": {
  "title": "Innisfree Garden",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Innisfree_Garden_2019-05-18_3.jpg/960px-Innisfree_Garden_2019-05-18_3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7583,
  "lng": -73.75,
  "site": "http://innisfreegarden.org",
  "about": "Innisfree Garden is a Chinese style-influenced public garden in Millbrook, New York, United States. It was developed between 1930 and 1960 as the private garden of Walter and Marion Beck, inspired by scroll paintings of the 8th-century Chinese poet and painter Wang Wei. With the help of landscape architect Lester Collins from Harvard University, individual garden scenes inspired by the Chinese paintings were connected to an overall landscape around a glacial lake, in keeping with the ecological surroundings.",
  "lang": "en",
  "page": "Innisfree Garden"
 },
 "Mohonk Mountain House": {
  "title": "Mohonk Mountain House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Mohonk_Mountain_House_2011_View_of_Mohonk_Guest_Rooms_from_One_Hiking_Trail_FRD_3205.jpg/960px-Mohonk_Mountain_House_2011_View_of_Mohonk_Guest_Rooms_from_One_Hiking_Trail_FRD_3205.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7686,
  "lng": -74.1556,
  "site": "https://www.mohonk.com/",
  "about": "莫宏克山庄（英语：Mohonk Mountain House，或称Lake Mohonk Mountain House）位于纽约州新帕尔茨，是个美国国家历史地标 兼旅游胜地。此地位于在卡兹奇山之南，哈德逊河之西。山顶有一湖，印地安人称其为“莫宏克”，英语中的意思是“天池”。",
  "lang": "zh",
  "page": "莫宏克山莊"
 },
 "Minnewaska State Park Preserve": {
  "title": "Minnewaska State Park Preserve",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Lake_Minnewaska_from_cliffs.jpg/960px-Lake_Minnewaska_from_cliffs.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.72,
  "lng": -74.284,
  "about": "The Minnewaska State Park Preserve is a 23,974-acre (97.02 km2) preserve located on the Shawangunk Ridge in Ulster County, New York on US 44/NY 55, five miles (8.0 km) west of New York State Route 299. The park, which features scenic overlooks of the nearby Catskill Mountains, is primarily used for picnicking, hiking, mountain biking, snowshoeing and swimming. The park is managed by the Palisades Interstate Park Commission and the New York State Office of Parks, Recreation and Historic Preservation.",
  "lang": "en",
  "page": "Minnewaska State Park Preserve"
 },
 "Huguenot Street Historic District": {
  "title": "Huguenot Street Historic District",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Huguenot_houses_in_New_Paltz.jpg/960px-Huguenot_houses_in_New_Paltz.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.75,
  "lng": -74.0892,
  "site": "http://www.huguenotstreet.org/",
  "about": "The Huguenot Street Historic District is located in New Paltz, New York, approximately 90 miles (140 km) north of New York City. The seven stone houses and several accompanying structures in the 10-acre National Landmark were likely built in the early 18th century by Huguenot settlers fleeing discrimination and religious persecution in France and modern-day southern Belgium. After negotiating with the Esopus Indians, this small group of Huguenots settled on a flat rise on the banks of the Wallkill River in 1678.",
  "lang": "en",
  "page": "Huguenot Street Historic District"
 },
 "Kingston Stockade District": {
  "title": "Kingston Stockade District",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Stockade_District%2C_Kingston%2C_NY.jpg/960px-Stockade_District%2C_Kingston%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.9336,
  "lng": -74.0194,
  "about": "The Kingston Stockade District is an eight-block area in the western section of Kingston, New York, United States, commonly referred to as Uptown Kingston. It is the original site of the mid-17th century Dutch settlement of Wiltwyck, which was later renamed Kingston when it passed to English control.\nIt is the only one of three original Dutch settlements in New York surrounded by stockades where the outline of the stockade is still evident due to the raised ground.",
  "lang": "en",
  "page": "Kingston Stockade District"
 },
 "Old Rhinebeck Aerodrome": {
  "title": "Old Rhinebeck Aerodrome",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Curtiss_JN-4H_Navy_trainer%2C_Old_Rhinebeck_Aerodrome.jpg/960px-Curtiss_JN-4H_Navy_trainer%2C_Old_Rhinebeck_Aerodrome.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.9698,
  "lng": -73.8643,
  "site": "http://www.oldrhinebeck.org/",
  "about": "The Old Rhinebeck Aerodrome is a living museum in Red Hook, New York, located on the Rhinebeck town border. Founded in 1958, it owns many examples of airworthy aircraft from the pioneer era of aviation, World War I, and the Golden Age of Aviation between the world wars. It also holds a collection of roadworthy antique automobiles.",
  "lang": "en",
  "page": "Old Rhinebeck Aerodrome"
 },
 "Olana State Historic Site": {
  "title": "Olana State Historic Site",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Olana_WLM_06.jpg/960px-Olana_WLM_06.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.2178,
  "lng": -73.8294,
  "site": "http://www.olana.org",
  "about": "Olana State Historic Site is a historic house museum and landscape in Greenport, New York, near the city of Hudson. The estate was home to Frederic Edwin Church (1826–1900), one of the major figures in the Hudson River School of landscape painting. The centerpiece of Olana is an eclectic villa which overlooks parkland and a working farm designed by the artist. The residence has a wide view of the Hudson River Valley, the Catskill Mountains and the Taconic Range.",
  "lang": "en",
  "page": "Olana State Historic Site"
 },
 "Hudson, New York": {
  "title": "Hudson, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Warren_Street_west_view%2C_Hudson%2C_NY.jpg/960px-Warren_Street_west_view%2C_Hudson%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.25,
  "lng": -73.7897,
  "site": "https://www.cityofhudson.org/",
  "about": "哈得孙（英语：Hudson）是美国纽约州哥伦比亚县的一座城市，地处哥伦比亚县西部，为该县县治。2010年美国人口普查时，该市有6713人。其名称来源于临近的哈得孙河。",
  "lang": "zh",
  "page": "哈得孙 (纽约州)"
 },
 "Kaaterskill Falls": {
  "title": "Kaaterskill Falls",
  "img": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Kaaterskill_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.1932,
  "lng": -74.063,
  "about": "Kaaterskill Falls is a two-stage waterfall on Spruce Creek in the eastern Catskill Mountains of New York, between the hamlets of Haines Falls and Palenville in Greene County. The two cascades total 260 feet (79 m) in height, making Kaaterskill Falls one of the highest waterfalls in New York, and one of the Eastern United States' tallest waterfalls.\nThe waterfalls are one of America's oldest tourist attractions, being depicted or described by many books, essays, poems and paintings of the early 19th century.",
  "lang": "en",
  "page": "Kaaterskill Falls"
 },
 "North–South Lake": {
  "title": "North–South Lake",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/2012_July_06_North-South_Lake_from_Sunset_Rocks.jpg/960px-2012_July_06_North-South_Lake_from_Sunset_Rocks.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.1991,
  "lng": -74.0411,
  "about": "North–South Lake is an 1,100-acre (4.4 km2) state campground in the Catskill Forest Preserve near Palenville, New York operated by the New York State Department of Environmental Conservation near the site of the historic Catskill Mountain House overlooking the Hudson River.  The escarpment on which the lakes are located is at 2,250 feet (685.8 m), 1,700 feet (518 m) above the valley floor, providing a view of five states in clear weather.\nThe area is rich in history.",
  "lang": "en",
  "page": "North–South Lake"
 },
 "Hunter Mountain (ski area)": {
  "title": "Hunter Mountain (ski area)",
  "img": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Hunter_Mountain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "about": "Hunter Mountain is a ski resort located in Greene County, New York about three hours northwest of New York City in the town of Hunter, New York. It features a 1,600-foot (488 m) vertical drop.\nFrom its inception in the late 1950s, the management of Hunter Mountain has employed extensive snowmaking facilities.\nThe resort offers snow tubing as well as skiing. Hunter Mountain also features four terrain parks and holds freestyle events throughout the ski season.",
  "lang": "en",
  "page": "Hunter Mountain (ski area)"
 },
 "Woodstock, New York": {
  "title": "Woodstock, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Town_Hall%2C_Woodstock.jpg/960px-Town_Hall%2C_Woodstock.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.0406,
  "lng": -74.1289,
  "site": "http://www.woodstockny.org/",
  "about": "伍德斯托克（Woodstock）是美国纽约州阿尔斯特郡的一个城市。据2010年人口普查，伍德斯托克人口有5,884人，比2000年的6,241人略有减少。",
  "lang": "zh",
  "page": "伍德斯托克 (紐約州)"
 },
 "Opus 40": {
  "title": "Opus 40",
  "img": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Opus-40.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.0502,
  "lng": -74.0315,
  "about": "Opus 40 is a large environmental sculpture in Saugerties, New York, created by sculptor Harvey Fite (1903—1976).  It comprises a sprawling series of dry-stone ramps, pedestals and platforms covering 6.5 acres (2.6 ha) of a bluestone quarry.",
  "lang": "en",
  "page": "Opus 40"
 },
 "Ashokan Reservoir": {
  "title": "Ashokan Reservoir",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Ashokan_Reservoir_and_Burroughs_Range.jpg/960px-Ashokan_Reservoir_and_Burroughs_Range.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.95,
  "lng": -74.2167,
  "about": "The Ashokan Reservoir (; Iroquois for \"place of fish\") is a reservoir in the New York City water supply system in Ulster County, New York. It receives the waters of Schoharie Reservoir, and together they provide the flow of the Catskill Aqueduct, which mixes with water from the Delaware Aqueduct at the Kensico Reservoir in Westchester County, New York, and after settling continues into the Hillview Reservoir in Yonkers for distribution in New York City.",
  "lang": "en",
  "page": "Ashokan Reservoir"
 },
 "Catskill Mountain Railroad": {
  "title": "Catskill Mountain Railroad",
  "img": "",
  "lat": 41.9354,
  "lng": -74.0151,
  "site": "http://catskillmtrailroad.com/",
  "about": "The Catskill Mountain Railroad (reporting mark CMRR) is a heritage tourist railroad based in Kingston, New York, that began operations in 1982. The railroad leases a 4.7-mile portion (MP 3.6 to MP 8.3) of the former New York Central Railroad Catskill Mountain branch from Kingston to Stony Hollow, New York. The tracks are owned by Ulster County, New York, which bought them in 1979 from the bankruptcy estate of the Penn Central Railroad. The railroad's current permit with Ulster County expires on December 31, 2028.",
  "lang": "en",
  "page": "Catskill Mountain Railroad"
 },
 "Bethel Woods Center for the Arts": {
  "title": "Bethel Woods Center for the Arts",
  "img": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Bethelwoods.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.6972,
  "lng": -74.8778,
  "site": "https://www.bethelwoodscenter.org/",
  "about": "The Bethel Woods Center for the Arts is an amphitheatre, performing arts center and museum located at the site of the 1969 Woodstock Music & Art Fair in Bethel, New York. Located approximately 90 miles (140 km) from New York City, the 800-acre (3.2 km2) site includes a 15,000-seat outdoor concert venue, a 1,000-seat outdoor terrace stage, an intimate 440-seat indoor hall, and the Museum at Bethel Woods. Concerts run June through September and feature many types of music genres.",
  "lang": "en",
  "page": "Bethel Woods Center for the Arts"
 },
 "New York State Capitol": {
  "title": "New York State Capitol",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/NYSCapitolPanorama.jpg/960px-NYSCapitolPanorama.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6526,
  "lng": -73.7573,
  "about": "纽约州议会大厦是美国纽约州的议会大厦，纽约州议会所在地，位于该州首府奥尔巴尼。1899年建成，耗资2500万美元，是当时最豪华的政府大厦。1979年列为国家历史地标。",
  "lang": "zh",
  "page": "纽约州议会大厦"
 },
 "Empire State Plaza": {
  "title": "Empire State Plaza",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Empire_State_Plaza_from_the_air.jpg/960px-Empire_State_Plaza_from_the_air.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6503,
  "lng": -73.7597,
  "site": "http://ogs.ny.gov/plaza/",
  "about": "The Governor Nelson A. Rockefeller Empire State Plaza (known commonly as the Empire State Plaza, and also as the South Mall or Albany Mall) is a complex of several state government buildings in downtown Albany, New York.\nThe complex was built between 1965 and 1976 at an estimated total cost of $2 billion. It houses several departments of the New York State administration and is integrated with the New York State Capitol, completed in 1899, which houses the state legislature.",
  "lang": "en",
  "page": "Empire State Plaza"
 },
 "New York State Museum": {
  "title": "New York State Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/NewYorkStateCulturalEducationCenter.JPG/960px-NewYorkStateCulturalEducationCenter.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6483,
  "lng": -73.7617,
  "site": "http://www.nysm.nysed.gov",
  "about": "The New York State Museum is a research-backed institution in Albany, New York, United States. It is located on Madison Avenue, attached to the south side of the Empire State Plaza, facing onto the plaza and towards the New York State Capitol. The museum houses art, artifacts (prehistoric and historic), and ecofacts that reflect New York’s cultural, natural, and geological development.",
  "lang": "en",
  "page": "New York State Museum"
 },
 "Schuyler Mansion": {
  "title": "Schuyler Mansion",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Schuyler_Mansion_Panorama_Left.jpg/960px-Schuyler_Mansion_Panorama_Left.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6397,
  "lng": -73.7606,
  "about": "Schuyler Mansion is a historic house at 32 Catherine Street in Albany, New York. The brick mansion is now a museum and an official National Historic Landmark. It was constructed from 1761 to 1765 for Philip Schuyler, later a general in the Continental Army and early U.S. Senator, who resided there from 1763 until his death in 1804. It was declared a National Historic Landmark on December 24, 1967.",
  "lang": "en",
  "page": "Schuyler Mansion"
 },
 "USS Slater": {
  "title": "USS Slater",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/USS_SLATER_DE-766_during_WWII.jpg/960px-USS_SLATER_DE-766_during_WWII.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6429,
  "lng": -73.7495,
  "about": "USS Slater (DE-766) is a Cannon-class destroyer escort that served in the United States Navy and later in the Hellenic (Greek) Navy. Following service during World War II, the ship was transferred to Greece and renamed Aetos. Decommissioned in 1991, the destroyer escort was returned to the United States.\nUSS Slater is now a museum ship on the Hudson River in Albany, New York.",
  "lang": "en",
  "page": "USS Slater"
 },
 "Washington Park Historic District (Albany, New York)": {
  "title": "Washington Park Historic District (Albany, New York)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/PhotographerWashingtonPark.JPG/960px-PhotographerWashingtonPark.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6569,
  "lng": -73.7717,
  "about": "Washington Park in Albany, New York is the city's premier park and the site of many festivals and gatherings. As public property it dates back to the city charter in 1686, and has seen many uses including that of gunpowder storage, square/parade grounds, and cemetery. The park is often mistaken as being designed by Frederick Law Olmsted, as it incorporates many of the philosophical ideals used by Olmsted when he designed Central Park in Manhattan.  The park is about 81 acres (33 ha) in size with the 5.2-acre (2.",
  "lang": "en",
  "page": "Washington Park Historic District (Albany, New York)"
 },
 "John Boyd Thacher State Park": {
  "title": "John Boyd Thacher State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/ThacherParkPano.jpg/960px-ThacherParkPano.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6558,
  "lng": -74.0192,
  "site": "https://parks.ny.gov/parks/128/",
  "about": "John Boyd Thacher State Park is a state park located 15 miles (24 km) southwest of Albany, New York, near Voorheesville, in Albany County on State Route 157. Located mostly atop the Helderberg Escarpment, the park has several hiking trails that offer panoramic views of the Green Mountains in Vermont and the Taconic Mountains of the Hudson Valley.",
  "lang": "en",
  "page": "John Boyd Thacher State Park"
 },
 "Saratoga Race Course": {
  "title": "Saratoga Race Course",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Saratoga_Race_Course_aerial_2025.jpg/960px-Saratoga_Race_Course_aerial_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0717,
  "lng": -73.7686,
  "about": "Saratoga Race Course is a Thoroughbred horse racing track located on Union Avenue in Saratoga Springs, New York, United States. Opened in 1863, it is often considered to be the oldest major sporting venue of any kind in the U.S. It is the fourth oldest racetrack after Pleasanton Fairgrounds Racetrack (1858), Freehold Raceway (1854, closed 2024) and Fair Grounds Race Course in New Orleans (1838).\nThe racetrack is operated by the New York Racing Association.\nThe Saratoga meet originally lasted only four days.",
  "lang": "en",
  "page": "Saratoga Race Course"
 },
 "Saratoga Spa State Park": {
  "title": "Saratoga Spa State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Saratoga_State_Park_Hall_of_Springs_01Aug2008.jpg/960px-Saratoga_State_Park_Hall_of_Springs_01Aug2008.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0511,
  "lng": -73.8039,
  "site": "https://parks.ny.gov/parks/saratogaspa/details.aspx",
  "about": "Saratoga Spa State Park is a 2,379-acre (9.63 km2) state park located in Saratoga County, New York in the United States. The park is in the City of Saratoga Springs, near US 9 and NY 50.\nThe grounds contain mineral springs, classical bath and spa houses, and the Saratoga Performing Arts Center.",
  "lang": "en",
  "page": "Saratoga Spa State Park"
 },
 "Canfield Casino and Congress Park": {
  "title": "Canfield Casino and Congress Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Canfield_Casino_main_building_and_east_wing%2C_Saratoga_Springs.jpg/960px-Canfield_Casino_main_building_and_east_wing%2C_Saratoga_Springs.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0791,
  "lng": -73.7823,
  "about": "Canfield Casino and Congress Park is a 17-acre (6.9 ha) site in Saratoga Springs, New York, United States.  It was formerly the site of the Congress Hotel (also called Congress Hall), a large resort hotel, and the Congress Spring Bottling Plant, as well as Canfield Casino, which together brought Saratoga Springs international fame as a health spa and gambling site. At the peak of its popularity it was a place where the wealthy, major gamblers and stars of the entertainment world mingled.",
  "lang": "en",
  "page": "Canfield Casino and Congress Park"
 },
 "National Museum of Racing and Hall of Fame": {
  "title": "National Museum of Racing and Hall of Fame",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/National_Museum_of_Racing.jpg/960px-National_Museum_of_Racing.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0763,
  "lng": -73.7734,
  "site": "http://www.racingmuseum.org",
  "about": "The National Museum of Racing and Hall of Fame was founded in 1950 in Saratoga Springs, New York, to honor the achievements of American Thoroughbred race horses, jockeys, and trainers. In 1955, the museum moved to its current location on Union Avenue near Saratoga Race Course, at which time inductions into the hall of fame began. Each spring, following the tabulation of the final votes, the announcement of new inductees is made, usually during Kentucky Derby Week in early May.",
  "lang": "en",
  "page": "National Museum of Racing and Hall of Fame"
 },
 "Yaddo": {
  "title": "Yaddo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Yaddo_Mansion_Saratoga_Springs_aerial_2025.jpg/960px-Yaddo_Mansion_Saratoga_Springs_aerial_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0685,
  "lng": -73.7581,
  "site": "http://www.yaddo.org",
  "about": "Yaddo is an artists' community located on a 400-acre (160-hectare) estate in Saratoga Springs, New York.  Its mission is \"to nurture the creative process by providing an opportunity for artists to work without interruption in a supportive environment.\" On March 11, 2013, it was designated a National Historic Landmark.\nIt offers residencies to artists working in choreography, film, literature, musical composition, painting, performance art, photography, printmaking, sculpture, and video.",
  "lang": "en",
  "page": "Yaddo"
 },
 "Saratoga National Battlefield Park": {
  "title": "Saratoga National Battlefield Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Saratoga_National_Historical_Park_entrance_sign%2C_New_York.jpg/960px-Saratoga_National_Historical_Park_entrance_sign%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9989,
  "lng": -73.6375,
  "site": "https://www.nps.gov/sara/index.htm",
  "about": "Saratoga National Battlefield Park preserves the site of the Battles of Saratoga in the Town of Stillwater in eastern New York, 30 miles (48 km) north of Albany. \nOriginally designated as a national historical park in 1938, it was redesignated as a national battlefield park in 2026. In 2015, the United States Mint released a commemorative quarter as part of the America the Beautiful series honoring the park.",
  "lang": "en",
  "page": "Saratoga National Battlefield Park"
 },
 "Lake George Steamboat Company": {
  "title": "Lake George Steamboat Company",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Lake_George_Steamboat_Company_Office.jpg/960px-Lake_George_Steamboat_Company_Office.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://lakegeorgesteamboat.com/",
  "about": "The Lake George Steamboat Company was incorporated in 1817 to operate steamboats on Lake George, New York. It is the oldest company in the Lake George region. The company operates steamboats that run the full length of Lake George between Ticonderoga at the north end of the lake and the village of Lake George at the south end of the lake.",
  "lang": "en",
  "page": "Lake George Steamboat Company"
 },
 "Fort William Henry": {
  "title": "Fort William Henry",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Fort_William_Henry_2026.jpg/960px-Fort_William_Henry_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.4203,
  "lng": -73.7111,
  "site": "https://www.fwhmuseum.com/",
  "about": "Fort William Henry was a British fort at the southern end of Lake George, in the province of New York.  The fort's construction was ordered by Sir William Johnson in September 1755, during the French and Indian War, as a staging ground for attacks against the French position at Fort St. Frédéric.  It was part of a chain of British and French forts along the important inland waterway from New York City to Montreal, and occupied a key forward location on the frontier between New York and New France.",
  "lang": "en",
  "page": "Fort William Henry"
 },
 "Lake George (village), New York": {
  "title": "Lake George (village), New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Lake_George_Village_aerial_2025.jpg/960px-Lake_George_Village_aerial_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.4258,
  "lng": -73.7119,
  "site": "http://www.lakegeorgevillage.com/",
  "about": "莱克乔治（英语：Lake George）是位于美国纽约州沃伦县的村。",
  "lang": "zh",
  "page": "萊克喬治 (紐約州村)"
 },
 "Prospect Mountain (Warren County, New York)": {
  "title": "Prospect Mountain (Warren County, New York)",
  "img": "",
  "lat": 43.4248,
  "lng": -73.7457,
  "about": "Prospect Mountain is a mountain located in the town of Lake George in Warren County, New York. New York State Route 917A, an unsigned reference route also known as Prospect Mountain Veterans Memorial Highway, is a toll road maintained by the New York State Department of Environmental Conservation and is the highway by which one reaches the summit at 5.88 miles (9.46 km), where a view for one hundred miles (160 km) can be seen.",
  "lang": "en",
  "page": "Prospect Mountain (Warren County, New York)"
 },
 "Great Escape (amusement park)": {
  "title": "Great Escape (amusement park)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Steamin%27_Demon_corkscrews_in_June_2015.jpg/960px-Steamin%27_Demon_corkscrews_in_June_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.351,
  "lng": -73.6901,
  "site": "http://www.sixflags.com/greatEscape/index.aspx",
  "about": "Great Escape by Enchanted Parks, also known as Great Escape Resort, is an amusement and water park located in Queensbury, New York. Operated by Enchanted Parks, the park features 34 attractions, a water park named Hurricane Harbor, and a hotel named Great Escape Lodge. \nThe park originally opened in 1954 as Storytown USA. It was acquired by Premier Parks (later Six Flags) in 1996 and adopted the Six Flags brand in 2019 when it was renamed Six Flags Great Escape and Hurricane Harbor.",
  "lang": "en",
  "page": "Great Escape (amusement park)"
 },
 "Bolton Landing, New York": {
  "title": "Bolton Landing, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Church_in_Bolton_Landing_NY.JPG/960px-Church_in_Bolton_Landing_NY.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.5572,
  "lng": -73.6547,
  "about": "博尔顿兰丁（英语：Bolton Landing）是位于美国纽约州沃伦县的普查规定居民点。",
  "lang": "zh",
  "page": "博爾頓蘭丁 (紐約州)"
 },
 "Fort Ticonderoga": {
  "title": "Fort Ticonderoga",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Fort_Ticonderoga%2C_Ticonderoga%2C_NY.jpg/960px-Fort_Ticonderoga%2C_Ticonderoga%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.8417,
  "lng": -73.3875,
  "site": "https://fortticonderoga.org/",
  "about": "提康德罗加堡（英语：Fort Ticonderoga）是一座位于美国境内的大型的18世纪堡垒，坐落于美国纽约州北部靠近尚普兰湖南端的峡谷中。在1754年到1757年间由法国修建，当时法国正在世界范围内与英国进行七年战争。它在18世纪法国与英国之间的殖民地冲突中具有战略意义。并且在美国独立战争中再次发挥了重要作用。",
  "lang": "zh",
  "page": "提康德罗加堡"
 },
 "Mirror Lake (New York)": {
  "title": "Mirror Lake (New York)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Mirror_Lake_%28NY%29_from_the_South_End.jpg/960px-Mirror_Lake_%28NY%29_from_the_South_End.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.2884,
  "lng": -73.9819,
  "site": "http://www.mirrorlake.net/",
  "about": "The oligotrophic, circumneutral body of water called Mirror Lake is in the Adirondack Mountains in northern New York in the United States. The lake is approximately 124 acres (0.50 km2), with a watershed area of 741 acres (3.00 km2). 27% of the watershed area is developed, 51% is forested, 2% is wetlands, and 20% is surface water. The lake has a maximum depth of 65 feet (20 m) and an average depth of 14 feet (4.3 m).",
  "lang": "en",
  "page": "Mirror Lake (New York)"
 },
 "Olympic Center": {
  "title": "Olympic Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/EmpireStateWinterGames2020OpeningCeremony.jpg/960px-EmpireStateWinterGames2020OpeningCeremony.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.2832,
  "lng": -73.9856,
  "about": "The Olympic Center is a sports complex in Lake Placid, New York that acted as the Olympic Park for both the 1932 and the 1980 Winter Olympics. The venues inside were the main complex for the 2023 Winter World University Games.",
  "lang": "en",
  "page": "Olympic Center"
 },
 "Lake Placid Olympic Ski Jumping Complex": {
  "title": "Lake Placid Olympic Ski Jumping Complex",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Lake_Placid_Olympic_Ski_Jumping_Complex_from_below.jpg/960px-Lake_Placid_Olympic_Ski_Jumping_Complex_from_below.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.2561,
  "lng": -73.964,
  "about": "The Lake Placid Olympic Ski Jumping Complex, also known as the MacKenzie Intervale Ski Jumping Complex, consists of HS100- and HS128-meter ski jump towers built for the 1980 Olympic Games in Lake Placid, New York, United States. Modernized and lengthened in 2021, they are the only jumps in North America homologated for winter and summer jumping competitions. The complex is operated by the Olympic Regional Development Authority.",
  "lang": "en",
  "page": "Lake Placid Olympic Ski Jumping Complex"
 },
 "Mt. Van Hoevenberg Olympic Bobsled Run": {
  "title": "Mt. Van Hoevenberg Olympic Bobsled Run",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/File_BobsleighrunLP.JPG/960px-File_BobsleighrunLP.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.217,
  "lng": -73.925,
  "about": "The Mt. Van Hoevenberg Olympic Bobsled Run is a venue for bobsleigh, luge and skeleton on Mount Van Hoevenberg, located at the Lake Placid Olympic Sports Complex in Lake Placid, New York, United States. This venue was used for the 1932 and 1980 Winter Olympics and for the only winter Goodwill Games in 2000. The track hosted both the first FIBT World Championships and FIL World Luge Championships held outside of Europe, doing so in 1949 and 1983. The third and most recent version of the track was completed in 2000.",
  "lang": "en",
  "page": "Mt. Van Hoevenberg Olympic Bobsled Run"
 },
 "John Brown Farm State Historic Site": {
  "title": "John Brown Farm State Historic Site",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/House_at_John_Brown%27s_Farm.jpg/960px-House_at_John_Brown%27s_Farm.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.252,
  "lng": -73.9714,
  "site": "http://nysparks.state.ny.us/historic-sites/29/details.aspx",
  "about": "The John Brown Farm State Historic Site includes the home and final resting place of abolitionist John Brown (1800–1859). It is located on John Brown Road in the town of North Elba, 3 miles (5 km) southeast of Lake Placid, New York, where John Brown moved in 1849 to teach farming to African Americans. It has been called the highest farm in the state, \"the highest arable spot of land in the State, if, indeed, soil so hard and sterile can be called arable.",
  "lang": "en",
  "page": "John Brown Farm State Historic Site"
 },
 "Mount Jo": {
  "title": "Mount Jo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Heart_Lake_from_Mount_Jo.jpg/960px-Heart_Lake_from_Mount_Jo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.1895,
  "lng": -73.9668,
  "about": "Mount Jo is a 2,832-foot-tall (863 m) mountain in the heart of the Adirondack Mountains of New York. It is in North Elba, New York on land owned by the Adirondack Mountain Club. The Adirondack Loj and Heart Lake are at the foot of Mount Jo. There are two trails that lead to its summit.\nThe Mountain offers great views of the High Peaks region, including Cascade Mountain, Mount Marcy, Algonquin Peak, Mount Colden and Indian Pass. It is near Heart Lake in North Elba. It is seven miles (11 km) south of Lake Placid.",
  "lang": "en",
  "page": "Mount Jo"
 },
 "Whiteface Mountain": {
  "title": "Whiteface Mountain",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Whiteface_Mountain_from_Lake_Placid_Airport.JPG/960px-Whiteface_Mountain_from_Lake_Placid_Airport.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.3658,
  "lng": -73.9028,
  "about": "Whiteface Mountain is the fifth-highest mountain in the U.S. state of New York, and one of the High Peaks of the Adirondack Mountains, located in the town of Wilmington in Essex County. Set apart from most of the other High Peaks, the summit offers a 360-degree view of the Adirondacks and clear-day glimpses of Vermont and Canada, where Montreal can be seen on a very clear day.",
  "lang": "en",
  "page": "Whiteface Mountain"
 },
 "Santa's Workshop (New York amusement park)": {
  "title": "Santa's Workshop (New York amusement park)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Santa%27s_Workshop_-_North_Pole_NY.jpg/960px-Santa%27s_Workshop_-_North_Pole_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.4,
  "lng": -73.8506,
  "about": "Santa's Workshop in North Pole, a hamlet in Wilmington, New York, is an amusement park that has been in operation since 1949. It was one of the first theme parks in the United States. It is open from June to December.\nThe idea for the village originated in a story that Lake Placid businessman Julian Reiss told his daughter about a baby bear who visits Santa Claus at the North Pole.",
  "lang": "en",
  "page": "Santa's Workshop (New York amusement park)"
 },
 "Ausable Chasm": {
  "title": "Ausable Chasm",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Ausable.jpg/960px-Ausable.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.5292,
  "lng": -73.4611,
  "site": "https://www.ausablechasm.com/",
  "about": "Ausable Chasm is a sandstone gorge and tourist attraction located near the hamlet of Keeseville, New York, United States, due west of Port Kent. The gorge is about two miles (3.2 km) long and is about 150 feet (46 m) deep. \nAusable Chasm is the namesake of the Ausable River, which runs through the gorge and empties into Lake Champlain about one mile (1.6 km) away.",
  "lang": "en",
  "page": "Ausable Chasm"
 },
 "Saranac Lake, New York": {
  "title": "Saranac Lake, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Saranac_Lake_-_Lake_Flower.jpg/960px-Saranac_Lake_-_Lake_Flower.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.3261,
  "lng": -74.1308,
  "about": "萨拉纳克莱克（英语：Saranac Lake）是位于美国纽约州艾塞克斯县及富兰克林县的村。",
  "lang": "zh",
  "page": "薩拉納克萊克 (紐約州村)"
 },
 "The Wild Center": {
  "title": "The Wild Center",
  "img": "https://upload.wikimedia.org/wikipedia/commons/0/00/Wild_center_main_building.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "site": "https://www.wildcenter.org/",
  "about": "The Wild Center, formerly known as the Natural History Museum of the Adirondacks, is a natural history center in Tupper Lake, New York, near the center of New York state's Adirondack Park.",
  "lang": "en",
  "page": "The Wild Center"
 },
 "Adirondack Experience": {
  "title": "Adirondack Experience",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Adirondack_Museum_entrance.jpg/960px-Adirondack_Museum_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.adkmuseum.org/",
  "about": "Adirondack Experience (formerly Adirondack Museum), located on NY-30 in the hamlet of Blue Mountain Lake in Hamilton County, New York, is a museum dedicated to preserving the history of the Adirondacks. The museum is located on the site of an historic summer resort hotel, the Blue Mountain House, built high above Blue Mountain Lake in 1876 by Miles Tyler Merwin, that operated until the late 1940s. The museum consists of 23 buildings, 121 acres, and 60,000 square feet of exhibition space.",
  "lang": "en",
  "page": "Adirondack Experience"
 },
 "Enchanted Forest Water Safari": {
  "title": "Enchanted Forest Water Safari",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Enchanted_Forest_Water_Safari_Gate.jpg/960px-Enchanted_Forest_Water_Safari_Gate.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.7178,
  "lng": -74.9662,
  "site": "https://www.watersafari.com",
  "about": "Enchanted Forest Water Safari (originally known as The Enchanted Forest of the Adirondacks and often called the Enchanted Forest and Water Safari) is an amusement park and water park. Operated by Enchanted Parks, it is the largest water park in New York, United States, and is located within Old Forge, in the Adirondack region. EPR Properties, a real estate investment trust, owns the park.",
  "lang": "en",
  "page": "Enchanted Forest Water Safari"
 },
 "Thendara station": {
  "title": "Thendara station",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Adirondack_Scenic_Railroad_Thendara.jpg/960px-Adirondack_Scenic_Railroad_Thendara.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6983,
  "lng": -75.0058,
  "about": "Thendara station is the Adirondack Scenic Railroad's longest-duration northern terminus, and is near Thendara, New York. It is served by trains heading south to Utica beginning around the month of May each year. Trains continue along the 57-mile route along the Moose River in Adirondack Park. In the Winter, the right-of-way is used as a major snowmobile trail in the area after trains stop running in October. The resort village of Old Forge is 1.9 miles northeast of Thendara.",
  "lang": "en",
  "page": "Thendara station"
 },
 "McCauley Mountain (New York)": {
  "title": "McCauley Mountain (New York)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/MCCAULEY_MOUNTAIN%2C_NEW_YORK%2C_CHAIR_LIFT_GIVES_TOURISTS_A_PANORAMIC_VIEW_IN_THE_ADIRONDACK_FOREST_PRESERVE_-_NARA_-_554490.jpg/960px-MCCAULEY_MOUNTAIN%2C_NEW_YORK%2C_CHAIR_LIFT_GIVES_TOURISTS_A_PANORAMIC_VIEW_IN_THE_ADIRONDACK_FOREST_PRESERVE_-_NARA_-_554490.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6926,
  "lng": -74.9613,
  "about": "McCauley Mountain is a summit and ski resort in the Town of Webb, Herkimer County, New York. It is located just outside the hamlet of Old Forge, in the south-western area of the Adirondack Mountains.\nOpened in 1958, it was the hometown hill of Olympic skier Hank Kashiwa.\nThe summit of McCauley Mountain is at an elevation of 2,280 feet (690 m). The hill features a 633-foot (193 m) vertical drop, 21 ski trails of between three and 5,000 feet (1,500 m), two T-bar tows, two rope tows, and one double chairlift.",
  "lang": "en",
  "page": "McCauley Mountain (New York)"
 },
 "National Baseball Hall of Fame and Museum": {
  "title": "National Baseball Hall of Fame and Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/National_Baseball_Hall_of_Fame_and_Museum%2C_Cooperstown%2C_NY.jpg/960px-National_Baseball_Hall_of_Fame_and_Museum%2C_Cooperstown%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.7,
  "lng": -74.9233,
  "site": "http://www.baseballhall.org/",
  "about": "美国国家棒球名人堂暨博物馆（英语：National Baseball Hall of Fame and Museum）简称棒球名人堂（缩写：HOF），是位于美国纽约州古柏镇的棒球博物馆，于1933年6月12日由胜家裁缝机公司的资金成立的克拉克基金会所设立。于1936年选入了首批名人堂成员，有贝比·鲁斯（Babe Ruth 41岁）、泰·柯布（Tyrus Cobb 50岁）、华特·强森（Walter Johnson 49岁）、克里斯提·马修森（Christopher Mathewson）与何那斯·华格纳（Honus Wagner 62岁）等五位球员，其中克里斯提·马修森已于1925年病逝，倘若他仍在世，该年他为56岁，他也成了首位获得追颁此殊荣的得奖者。至2019年为止，一共有329位被选入，包括230位球员、35名黑人联盟球员、22位教练、10位裁判与32位棒球先驱和行政人员。\n有时会以博物馆所在地“古柏镇”来代称名人堂。",
  "lang": "zh",
  "page": "美國國家棒球名人堂暨博物館"
 },
 "Doubleday Field": {
  "title": "Doubleday Field",
  "img": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Doubleday_Field_exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.6993,
  "lng": -74.9267,
  "about": "Doubleday Field is a baseball stadium in Cooperstown, New York named for Abner Doubleday and located two village blocks from the National Baseball Hall of Fame and Museum.\nThe grounds have been used for baseball since 1920, on what was Elihu Phinney's farm. A wooden grandstand was built in 1924, later replaced by a steel and concrete grandstand built in 1939 by the Works Progress\n Administration. Subsequent expansion has increased seating capacity to 9,791 spectators.",
  "lang": "en",
  "page": "Doubleday Field"
 },
 "Otsego Lake (New York)": {
  "title": "Otsego Lake (New York)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Lake_Otsego_-_tree_lawn_%28569771960%29.jpg/960px-Lake_Otsego_-_tree_lawn_%28569771960%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.7564,
  "lng": -74.8961,
  "about": "Otsego Lake is a 4,046-acre (16.37 km2) lake located in Otsego County in the U.S. state of New York. It is the source of the Susquehanna River and largest lake in Otsego County. The Village of Cooperstown is located at the lake's southern end. Glimmerglass State Park is located on the lake's northeastern shore, and includes Hyde Hall, a large mansion constructed in 1817, that overlooks the lake. The Glimmerglass Opera, opened in June 1987, is located on the western shore.",
  "lang": "en",
  "page": "Otsego Lake (New York)"
 },
 "Fenimore Farm & Country Village": {
  "title": "Fenimore Farm & Country Village",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Farmers_Museum_entrance.jpg/960px-Farmers_Museum_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.714,
  "lng": -74.929,
  "site": "https://www.farmersmuseum.org/",
  "about": "Fenimore Farm & Country Village, formerly The Farmers' Museum, is a museum located in Otsego, New York, just north of Cooperstown. It recreates rural life from the 19th century through exhibits and interactive workshops.  There are more than two dozen authentic, historic buildings on the grounds, including a tavern, a farmstead, a printing office, a pharmacy, a blacksmith's shop, a doctor's office and a general store.  There are also exhibits of nineteenth-century games, a children's barnyard and the Cardiff Giant.",
  "lang": "en",
  "page": "Fenimore Farm & Country Village"
 },
 "Fenimore Art Museum": {
  "title": "Fenimore Art Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Fenimore_Art_Museum%2C_front_elevation.jpg/960px-Fenimore_Art_Museum%2C_front_elevation.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.fenimoreartmuseum.org",
  "about": "The Fenimore Art Museum (formerly known as New York State Historical Association) is a museum located in Otsego, New York on the west side of Otsego Lake, near Cooperstown. Collection strengths include the Eugene and Clare Thaw Collection of American Indian Art, American fine and folk art, 19th and early 20th century photography, as well as rare books and manuscripts.",
  "lang": "en",
  "page": "Fenimore Art Museum"
 },
 "Brewery Ommegang": {
  "title": "Brewery Ommegang",
  "img": "",
  "lat": 42.6269,
  "lng": -74.9453,
  "site": "http://www.ommegang.com/",
  "about": "Brewery Ommegang is a brewery located near Cooperstown, New York, United States, that specializes in Belgian-style ales.",
  "lang": "en",
  "page": "Brewery Ommegang"
 },
 "Howe Caverns": {
  "title": "Howe Caverns",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Howe_Caverns_Passage_1.jpg/960px-Howe_Caverns_Passage_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6965,
  "lng": -74.3986,
  "about": "Howe Caverns is a limestone solutional cave, operated as a show cave, in the hamlet of Howes Cave, Schoharie County, New York. Howe Caverns is a popular tourist attraction, providing visitors with a sense of caving or spelunking, without needing the advanced equipment and training usually associated with such adventures.",
  "lang": "en",
  "page": "Howe Caverns"
 },
 "Rosamond Gifford Zoo": {
  "title": "Rosamond Gifford Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Rosamond_Gifford_Zoo.jpg/960px-Rosamond_Gifford_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0422,
  "lng": -76.1811,
  "site": "http://www.rosamondgiffordzoo.org",
  "about": "The Rosamond Gifford Zoo at Burnet Park is an AZA (Association of Zoos & Aquariums) zoo in Syracuse, New York. It is owned and operated by Onondaga County Parks with support from the Friends of the Rosamond Gifford Zoo. The zoo is home to more than 1300 animals representing nearly 300 species on 43 acres (17 ha). Some of the more popular animals include Asian elephants, Humboldt penguins, Amur tigers, and a Komodo dragon.",
  "lang": "en",
  "page": "Rosamond Gifford Zoo"
 },
 "Destiny USA": {
  "title": "Destiny USA",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Destiny_USA.png/960px-Destiny_USA.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0709,
  "lng": -76.1703,
  "site": "https://www.destinyusa.com/",
  "about": "Destiny USA (stylized as destiny usa and also known by its former name Carousel Center) is a six-story super-regional shopping, dining, and entertainment complex on the shore of Onondaga Lake in the city of Syracuse, New York, United States. It is the largest shopping mall in the state of New York and the 10th largest in the country. In 2021, Destiny USA was included among the top 20 most visited shopping centers in America, attracting over 26 million visitors a year.",
  "lang": "en",
  "page": "Destiny USA"
 },
 "Erie Canal Museum": {
  "title": "Erie Canal Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/ErieCanalMuseumSyracuse.JPG/960px-ErieCanalMuseumSyracuse.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0507,
  "lng": -76.1488,
  "site": "http://www.eriecanalmuseum.org/",
  "about": "The Erie Canal Museum is a historical museum about the Erie Canal located in Syracuse, New York. The museum was founded in 1962 and is a private, non-profit corporation. It is housed in the Syracuse Weighlock Building dating from 1850.  The Syracuse Weighlock Building was in operation as a weighlock from 1850 to 1883.  In 1883 the canal decided to stop charging tolls.  The  building served as a scale to weigh boats traveling on the Erie Canal and determine toll payment.",
  "lang": "en",
  "page": "Erie Canal Museum"
 },
 "Milton J. Rubenstein Museum of Science and Technology": {
  "title": "Milton J. Rubenstein Museum of Science and Technology",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Milton_J._Rubenstein_Museum_of_Science_%26_Technology.jpg/960px-Milton_J._Rubenstein_Museum_of_Science_%26_Technology.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.047,
  "lng": -76.1553,
  "site": "http://www.most.org/",
  "about": "The Milton J. Rubenstein Museum of Science and Technology (often referred to as the MOST) is a science and technology museum located in the Armory Square neighborhood of Downtown Syracuse, New York. The Museum includes 35,000 square feet of permanent and traveling exhibits, Science Shop, and several programs and events. The MOST is located in the former Syracuse Armory.\nPermanent exhibits include: Innovation Station, Dino Zone!",
  "lang": "en",
  "page": "Milton J. Rubenstein Museum of Science and Technology"
 },
 "Dinosaur Bar-B-Que": {
  "title": "Dinosaur Bar-B-Que",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Dinosaur_bar-b-que_syracuse.jpg/960px-Dinosaur_bar-b-que_syracuse.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.dinosaurbarbque.com/bbq-syracuse",
  "about": "Dinosaur Bar-B-Que is a restaurant, blues venue, and biker bar chain located mostly in upstate New York with branches in New York City, and formerly in New Jersey, Illinois, Connecticut and Maryland.",
  "lang": "en",
  "page": "Dinosaur Bar-B-Que"
 },
 "Everson Museum of Art": {
  "title": "Everson Museum of Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Everson_Museum_rear.jpg/960px-Everson_Museum_rear.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0447,
  "lng": -76.1468,
  "site": "https://everson.org/",
  "about": "The Everson Museum of Art ( EE-vər-sən) in Downtown Syracuse, New York, is a major Central New York museum focusing on American art.",
  "lang": "en",
  "page": "Everson Museum of Art"
 },
 "Syracuse University": {
  "title": "Syracuse University",
  "img": "",
  "lat": 43.0376,
  "lng": -76.134,
  "site": "https://www.syracuse.edu",
  "about": "雪城大学（英语：Syracuse University），简称“SU”或“Cuse”，是一所座位于美国纽约州锡拉丘兹的私立研究型大学。该大学的起源可以追溯到杰纳西循道宗神学院 (Genesee Wesleyan Seminary)，它由纽约的循道宗于1831年创立于纽约州利马市 (Lima) 。 后来经过几年迁校锡拉丘兹的争论，该大学于 1870 年正式在纽约州锡拉丘兹成立为独立的学院。 自 1920 年以来，雪城大学已将自己认定为无宗教派别学校。\n雪城大学被卡内基高等教育分类指标列为最高的第一级研究型大学外，亦被美国政府列为培育出最多傅尔布莱特学者的领先学府之一，校友和教职员包括三位诺贝尔奖得主、一位菲尔兹奖得主、36 位奥运奖牌得主、13 位普利策奖和奥斯卡奖得主、两位罗德学者、七位马歇尔学者、众多美国参、众议员和州长、美国第 46 任总统乔拜登，以及多名美国大学校长及副校长，拥美国政治家和大学校长之摇篮的美誉。\n雪城大学长年来被美国的流行媒体称为全美最美的校园之一，其校园拥有风格不拘一帜的建筑组合，从古典的罗马式和文艺复兴式建筑，到现代的前卫建筑。",
  "lang": "zh",
  "page": "雪城大學"
 },
 "Green Lakes State Park": {
  "title": "Green Lakes State Park",
  "img": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Greenlake.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.049,
  "lng": -75.973,
  "site": "https://parks.ny.gov/parks/172/details.aspx",
  "about": "Green Lakes State Park is a New York State Park located east of Syracuse in the town of Manlius. The park is centered on two small meromictic lakes, Green Lake and Round Lake, which have an unusual blue-green color, and preserves the largest stand of old growth forest in Central New York. The lakes lie at the base of a gorge just over a mile long, both of which are remnants of the ice ages and exemplify the unusual geology of upstate New York.",
  "lang": "en",
  "page": "Green Lakes State Park"
 },
 "Skaneateles (village), New York": {
  "title": "Skaneateles (village), New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/28_-_42_East_Genesee_Street_Skaneateles.jpg/960px-28_-_42_East_Genesee_Street_Skaneateles.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9467,
  "lng": -76.4283,
  "about": "斯卡尼阿特勒斯（英语：Skaneateles）是位于美国纽约州奥农达加县的村。",
  "lang": "zh",
  "page": "斯卡尼阿特勒斯 (紐約州村)"
 },
 "Women's Rights National Historical Park": {
  "title": "Women's Rights National Historical Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/WesleyanChapel.JPG/960px-WesleyanChapel.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9108,
  "lng": -76.8014,
  "site": "https://www.nps.gov/wori/index.htm",
  "about": "妇女权利国家历史公园（英语：Women’s Rights National Historical Park）又译女性权利国家历史公园，位于纽约州五指湖地区的塞内卡佛斯市（Seneca Falls）。\n妇女权利国家历史公园的面积不到3万平方米，是国家公园管理局管理的最小公园之一。这座公园于1980年建立，为的是纪念1848年在此地举行的第一次全国妇女大会以及美国历史上的妇女运动。\n妇女权利国家历史公园包括首次妇女权利大会召开时的威斯利卫理公会教堂、伊丽莎白·卡迪·斯坦顿的家、麦克林托克的家、简·亨特的家以及全国妇女名人堂、刻有“妇女权利宣言”全文的水墙等建筑。",
  "lang": "zh",
  "page": "妇女权利国家历史公园"
 },
 "Cornell University": {
  "title": "Cornell University",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Cornell_University_seal.svg/960px-Cornell_University_seal.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4492,
  "lng": -76.4839,
  "site": "https://cornell.edu",
  "about": "康奈尔大学（英语：Cornell University /kɔːrˈnɛl/ kor-NEL），简称康奈尔（英语：Cornell），是一所位于美国纽约州伊萨卡的私立研究型大学，为常春藤联盟和美国大学协会成员，由慈善家埃兹拉·康奈尔和历史学家安德鲁·迪克森·怀特于1865年建立。\n康奈尔大学在伊萨卡主校区设有八个本科学院和七个研究生院，各个学院和学术单位在招生和教学方面高度自治。除主校区外，康奈尔大学还管理位于纽约州纽约市的威尔康奈尔医学院与康奈尔科技校区，以及位于卡塔尔教育城的医学院。\n康奈尔大学是美国三所私立赠地大学之一。四所由纽约州立大学系统部分资助的法定学院——农业与生命科学学院、人类生态学院、工业与劳动关系学院以及兽医学院——由纽约州提供财政支持。康奈尔大学位于伊萨卡的主校区占地745英亩（约301公顷）。\n建校以来，康奈尔大学一直实行男女同校以及无宗教派别的办学传统。创始人“我将创办一所任何人在此都能获得所有学科教育的学府”的理念最终成为康奈尔大学校训。2024年秋季学期，该校共有来自美国50州和130国的学生，其中本科生16,128人，研究生10,665人。",
  "lang": "zh",
  "page": "康奈尔大学"
 },
 "Herbert F. Johnson Museum of Art": {
  "title": "Herbert F. Johnson Museum of Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Johnson-museum-of-art-cornell.JPG/960px-Johnson-museum-of-art-cornell.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4508,
  "lng": -76.4865,
  "site": "https://museum.cornell.edu/",
  "about": "赫伯特·F·约翰逊艺术博物馆（Herbert F. Johnson Museum of Art）是一座位于美国纽约州伊萨卡市康奈尔大学主校区的博物馆。该馆由建筑师贝聿铭设计，由康奈尔大学校友、时任庄臣公司荣誉董事长赫伯特·F·约翰逊捐赠，于1973年落成。",
  "lang": "zh",
  "page": "赫伯特·F·约翰逊艺术博物馆"
 },
 "Cornell Botanic Gardens": {
  "title": "Cornell Botanic Gardens",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Nevin_Welcome_Center_at_the_Cornell_Botanic_Gardens.jpg/960px-Nevin_Welcome_Center_at_the_Cornell_Botanic_Gardens.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4494,
  "lng": -76.4722,
  "site": "https://www.cornellbotanicgardens.org",
  "about": "康奈尔植物园位于纽约州伊萨卡市，毗邻康奈尔大学校园。植物园主体部分占地25英亩（10公顷），另有150英亩（61公顷）的F. R. Newman植物园。大康奈尔植物园还包括康奈尔大学及伊萨卡市周边40个不同的自然区域，总面积达4300英亩（1700公顷）。\n植物园的历史可以追溯到19世纪中叶康奈尔大学的创立之初，体现了该大学长期以来对农业、林业和自然科学的重视。20世纪30年代，植物园进行了大规模的种植，并于1944年正式更名为康奈尔种植园。此后，植物园及其设施不断扩建，并在21世纪初启动了一项建设项目。康奈尔大学植物园在康奈尔大学中心校区内维护着四个花园。植物园提供三门学分课程，也为其他课程提供教学资源，举办各种非正式讲座和参观活动，并在许多学术论文中有所涉及。截至2009年，植物园的年度运营预算为290万美元。2016年，植物园更名为现名。\n植物园以纽约州本土树木和灌木为特色，其中以主题草药园最为著名。多年来，植物园一直是多部书籍和电影的主题，每日免费开放，并被多家旅游书籍和报纸旅游版块推荐为必游之地。",
  "lang": "zh",
  "page": "康奈尔植物园"
 },
 "Ithaca Falls": {
  "title": "Ithaca Falls",
  "img": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Ithaca_Falls_Ithaca_New_York.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.4529,
  "lng": -76.4916,
  "about": "伊萨卡瀑布（英语：Ithaca Falls）是一座位于纽约州伊萨卡市内的瀑布。这是沿着垂悬山谷形成的一系列瀑布中的最后一座，瀑布溪与卡尤加湖的冰川槽在这里相交。瀑布处的地形像一个圆形剧场，这个“剧场”是由脆弱的页岩冻结和融化形成的，而页岩也是构成大部分峡谷壁的岩石。飞溅池和瀑布下的小河是飞蝇钓的热门场所。 \n以前的很多年，瀑布所在地周围区域都归康奈尔大学所有，后来在2000年出售给伊萨卡市，以便进行环境清理工作。该区域多年来一直是一个受欢迎的公园，即使其破败不堪；目前，它正在进行重大的重新设计和重建。2016年6月，伊萨卡市议会投票决定，拆除瀑布正北的一所房屋，并将该地块纳入到公园中。以前的业主未能缴纳财产税，因此该市已购得这所房子。\n在“伊萨卡是峡谷”（Ithaca is Gorges）的徽标中，该瀑布化身为“I”出现在其中。",
  "lang": "zh",
  "page": "伊萨卡瀑布"
 },
 "Ithaca Commons": {
  "title": "Ithaca Commons",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Ithaca_Commons_%28New_York%29.jpg/960px-Ithaca_Commons_%28New_York%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4395,
  "lng": -76.4972,
  "about": "The Ithaca Commons is a two-block pedestrian mall in the business improvement district known as Downtown Ithaca that serves as the city's cultural and economic center. The Commons is a popular regional destination, and is filled with upscale restaurants and shops, public art, and frequent community festivals.",
  "lang": "en",
  "page": "Ithaca Commons"
 },
 "Sciencenter": {
  "title": "Sciencenter",
  "img": "",
  "lat": 42.4501,
  "lng": -76.5044,
  "site": "http://www.sciencenter.org/",
  "about": "Sciencenter is a hands-on science museum in Ithaca, New York. It was founded on February 28, 1983, as a 501(c)(3) not-for-profit educational organization. The Sciencenter grew out of the volunteer-run hands-on science program run for 15 years at several elementary schools in the Ithaca City School District. The community-based tradition continued as the museum grew to be nationally known, despite not having a paid staff until the 1990s.",
  "lang": "en",
  "page": "Sciencenter"
 },
 "Cornell Lab of Ornithology": {
  "title": "Cornell Lab of Ornithology",
  "img": "",
  "lat": 42.48,
  "lng": -76.4511,
  "site": "http://www.birds.cornell.edu/",
  "about": "康奈尔大学鸟类学实验室位于纽约州伊萨卡，是康奈尔大学研究鸟类学和其他野生生物的成员支援单位。位在萨普萨克森林保护区（Sapsucker Woods Sanctuary）伊莫金约翰逊鸟类和生物多样性研究院中心（Imogene Powers Johnson Center）。约有250名科学家、教授、教职员与学生致力于各种实验，透过研究、教育和公民科学来讲解与保育地球的鸟类生物多样性。康奈尔研究室在康奈尔大学出版社发行季刊《Living Bird》，并管理许多公民科学的企划和网站，例如eBird和曾获得威比奖的All About Birds等网站。",
  "lang": "zh",
  "page": "康乃爾鳥類學實驗室"
 },
 "Museum of the Earth": {
  "title": "Museum of the Earth",
  "img": "https://upload.wikimedia.org/wikipedia/commons/0/04/Museum_of_the_Earth.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.4663,
  "lng": -76.5362,
  "site": "http://museumoftheearth.org",
  "about": "The Museum of the Earth is a natural history museum located in  Ithaca, New York. The museum was opened in 2003 as part of the Paleontological Research Institution (PRI), an independent organization pursuing research and education in the history of the Earth and its life. Both PRI and the Museum of the Earth are formally affiliated with Cornell University. The Museum of the Earth is home to Earth science exhibits and science-related art displays with a focus on the concurrent evolution of the Earth and life.",
  "lang": "en",
  "page": "Museum of the Earth"
 },
 "Buttermilk Falls State Park": {
  "title": "Buttermilk Falls State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Buttermilk_Falls%2C_June_2022.jpg/960px-Buttermilk_Falls%2C_June_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4,
  "lng": -76.53,
  "site": "https://parks.ny.gov/parks/buttermilkfalls/details.aspx",
  "about": "Buttermilk Falls State Park is a 811-acre (3.28 km2) state park located southwest of Ithaca, New York, United States. Like Robert H. Treman State Park, a portion of the land that was to become the state park came from Robert and Laura Treman in 1924.",
  "lang": "en",
  "page": "Buttermilk Falls State Park"
 },
 "Robert H. Treman State Park": {
  "title": "Robert H. Treman State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Lucifer_Falls%2C_Robert_Treman_State_Park.jpg/960px-Lucifer_Falls%2C_Robert_Treman_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4,
  "lng": -76.574,
  "site": "https://parks.ny.gov/parks/roberttreman/details.aspx",
  "about": "Robert H. Treman State Park is a 1,110-acre (4.5 km2) state park located in Tompkins County, in the Finger Lakes region of New York in the United States. The park is situated in the towns of Ithaca, Enfield and Newfield.",
  "lang": "en",
  "page": "Robert H. Treman State Park"
 },
 "Taughannock Falls State Park": {
  "title": "Taughannock Falls State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Taughannock_Falls.JPG/960px-Taughannock_Falls.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.545,
  "lng": -76.606,
  "site": "https://parks.ny.gov/parks/taughannockfalls/details.aspx",
  "about": "Taughannock Falls State Park ( tə-GAN-ək) is a 750-acre (3.0 km2) state park located in the town of Ulysses in Tompkins County, New York in the United States.  The park is northwest of Ithaca near Trumansburg.\nThe park's namesake, Taughannock Falls, is a 215-foot (66 m) plunge waterfall.",
  "lang": "en",
  "page": "Taughannock Falls State Park"
 },
 "Watkins Glen State Park": {
  "title": "Watkins Glen State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Watkins_Glen_by_Peter_Rivera.jpg/960px-Watkins_Glen_by_Peter_Rivera.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3771,
  "lng": -76.8717,
  "site": "https://parks.ny.gov/parks/watkinsglen/details.aspx",
  "about": "瓦特金斯格伦州立公园（英语：Watkins Glen State Park）位于美国纽约州五指湖区的塞内卡湖南方，斯凯勒县的瓦特金斯格伦村。本公园在1863年开放，时为私人营运的观光区，直到1906年纽约州政府将其购入。1924年，此公园划归纽约州公园、娱乐设施及古迹保存办公室五指湖地区分室管理，以迄于今。\n\n此公园的核心为格伦溪所侵蚀出来的峡谷，深达 400-英尺 （120-米） 。在冰河时期，冰河主流侵蚀出了塞内卡峡谷，而冰河支流形成的支流峡谷底部较高，在硬岩层上造成的落差形成了急流与瀑布。此处的岩石是泥盆纪形成的沉积岩，主要是较软的页岩，有些岩层则是较硬的砂岩与石灰岩。\n此公园里有三条步道，开放时间从五月中旬到十一月上旬。南缘步道与印第安步道行经峡谷的林地边缘，峡谷步道则最靠近溪流，有800多阶的阶梯与石造桥梁，可行经、跨越瀑布或由瀑布后方通过。这些步道与五指湖步道系统（于纽约州境内长达 800英里（1280公里）的步道系统）相连。",
  "lang": "zh",
  "page": "瓦特金斯格倫州立公園"
 },
 "Seneca Lake AVA": {
  "title": "Seneca Lake AVA",
  "img": "https://upload.wikimedia.org/wikipedia/commons/8/87/TTB_Map_Finger_Lakes_AVAs.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.5226,
  "lng": -76.878,
  "about": "Seneca Lake (  Se-ne-ca) is an American Viticultural Area (AVA) surrounding Seneca Lake, the largest of the eleven Finger Lakes in upstate New York, approximately 35 miles (56 km) south of Lake Ontario within portions of Seneca, Ontario, Schuyler and Yates counties. It was established as the nation's 149th and the state's seventh appellation on July 3, 2003 by the Alcohol and Tobacco Tax and Trade Bureau (TTB), Treasury after reviewing the petition submitted by Ms.",
  "lang": "en",
  "page": "Seneca Lake AVA"
 },
 "Watkins Glen International": {
  "title": "Watkins Glen International",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Watkins_Glen_International_Long_Circuit_2024.svg/960px-Watkins_Glen_International_Long_Circuit_2024.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.337,
  "lng": -76.927,
  "site": "http://www.theglen.com/",
  "about": "华金谷国际赛道（英语：Watkins Glen International），昵称“The Glen”，是一条位于美国东北部纽约州迪克斯的汽车赛车场，位于其得名村庄华金谷西南方、塞内卡湖南端。它曾是一级方程式赛车美国大奖赛的举办地，并连续20年举办该赛事（1961年－1980年）。此外，该场地也曾举办几乎所有级别的公路赛车赛事，包括世界跑车锦标赛、Trans-Am系列赛、Can-Am、NASCAR、国际汽车运动协会赛事和印第赛车系列赛。该设施目前由NASCAR拥有。\n赛道于1956年开放，用以承接此前在村庄及周边公共道路上举行的汽车比赛。自1971年以来，赛道现行布局大体保持不变，仅在弗朗索瓦·塞韦尔（1973年）、赫尔穆特·科因尼格（1974年）和J·D·麦克达菲（1991年）的致命事故后进行过小幅修改。\n该场地也举办过多场音乐会，包括1973年的华金谷夏季音乐节，演出阵容包括奥尔曼兄弟乐队、感恩至死和The Band，现场观众达60万人；以及Phish的两场音乐节：2011年的Super Ball IX和2015年的Magnaball。",
  "lang": "zh",
  "page": "華金谷國際賽道"
 },
 "Corning Museum of Glass": {
  "title": "Corning Museum of Glass",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Corning_Museum_of_Glass_-_20220212_-_01_-_Exterior_seen_from_Centerway.jpg/960px-Corning_Museum_of_Glass_-_20220212_-_01_-_Exterior_seen_from_Centerway.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.1498,
  "lng": -77.0543,
  "site": "http://www.cmog.org",
  "about": "The Corning Museum of Glass (CMoG) is a museum in Corning, New York, United States, dedicated to the art, history, and science of glass. It was founded in 1951 by Corning Glass Works (renamed Corning Incorporated in 1989) and currently has a collection of more than 50,000 glass objects, some over 3,500 years old.",
  "lang": "en",
  "page": "Corning Museum of Glass"
 },
 "Market Street Historic District (Corning, New York)": {
  "title": "Market Street Historic District (Corning, New York)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Market_Street_Historic_District_Corning_NY_Nov_10.JPG/960px-Market_Street_Historic_District_Corning_NY_Nov_10.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.1431,
  "lng": -77.0539,
  "about": "Market Street Historic District is a historic district located at Corning in Steuben County, New York.\nIt was originally listed on the National Register of Historic Places in 1974 and its boundaries were increased in 2000.",
  "lang": "en",
  "page": "Market Street Historic District (Corning, New York)"
 },
 "Rockwell Museum": {
  "title": "Rockwell Museum",
  "img": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Rockwell_Museum%2C_Corning%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.1428,
  "lng": -77.0529,
  "site": "https://rockwellmuseum.org/",
  "about": "The Rockwell Museum is a Smithsonian Affiliate museum of American art located in the Southern Tier region of New York in downtown Corning, New York. Frommer's describes it as \"one of the best-designed small museums in the Northeast.\" In 2015, The Rockwell Museum was named a Smithsonian Affiliate, the first in New York State outside of New York City.",
  "lang": "en",
  "page": "Rockwell Museum"
 },
 "Hammondsport, New York": {
  "title": "Hammondsport, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/The_Village_of_Hammondsport%2C_NY.jpg/960px-The_Village_of_Hammondsport%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4083,
  "lng": -77.2236,
  "site": "http://www.hammondsport.com/",
  "about": "哈蒙兹波特（英语：Hammondsport）是位于美国纽约州斯托本县的村。",
  "lang": "zh",
  "page": "哈蒙茲波特 (紐約州)"
 },
 "The Strong National Museum of Play": {
  "title": "The Strong National Museum of Play",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/External_view_of_Museum_of_Play.jpg/960px-External_view_of_Museum_of_Play.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.1525,
  "lng": -77.6017,
  "site": "https://www.museumofplay.org/",
  "about": "The Strong National Museum of Play (also known as just The Strong Museum or simply the Strong) is part of The Strong in Rochester, New York, United States. Established in 1969 and initially based on the personal collection of Rochester native Margaret Woodbury Strong, the museum opened to the public in 1982, after several years of planning, cataloguing, and exhibition development for the museum's new building in downtown Rochester.",
  "lang": "en",
  "page": "The Strong National Museum of Play"
 },
 "George Eastman Museum": {
  "title": "George Eastman Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/George-Eastman-House%3DExterior.JPG/960px-George-Eastman-House%3DExterior.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.1521,
  "lng": -77.5803,
  "site": "https://www.eastman.org/",
  "about": "The George Eastman Museum, also referred to as George Eastman House and the International Museum of Photography and Film, is a photography museum, located on the grounds of the George Eastman's estate in Rochester, New York. Opened to the public in 1949, it is the oldest museum dedicated to photography and one of the world's oldest film archives.",
  "lang": "en",
  "page": "George Eastman Museum"
 },
 "Rochester Museum and Science Center": {
  "title": "Rochester Museum and Science Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/RMSC.jpg/960px-RMSC.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.1526,
  "lng": -77.5874,
  "site": "http://www.rmsc.org/",
  "about": "The Rochester Museum & Science Center (RMSC) is a prominent educational institution and regional tourist attraction in Rochester, New York. The RMSC offers hands-on community education in science, technology, regional history, and natural culture, it serves as a primary destination for families, student groups, and tourists in Western New York. The museum is located at 657 East Ave. and houses a collection of 1.2 million artifacts.",
  "lang": "en",
  "page": "Rochester Museum and Science Center"
 },
 "Memorial Art Gallery": {
  "title": "Memorial Art Gallery",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Memorial_Art_Gallery_main_gallery_west_side.JPG/960px-Memorial_Art_Gallery_main_gallery_west_side.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://mag.rochester.edu/",
  "about": "纪念美术馆（Memorial Art Gallery）是美国纽约州罗切斯特的一座美术馆。这座美术馆设立于1913年，是罗切斯特大学的一部分。这座美术馆也是该地区美术活动的中心。美术馆为纪念James George Averell而设立。",
  "lang": "zh",
  "page": "紀念美術館"
 },
 "High Falls (Rochester, New York)": {
  "title": "High Falls (Rochester, New York)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/HighFallsRochesterNY_July_2010.JPG/960px-HighFallsRochesterNY_July_2010.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.1615,
  "lng": -77.6135,
  "about": "The High Falls or Upper Falls is a waterfall on the Genesee River in the city of Rochester, New York. They are one of three waterfalls within the city; the Middle and Lower Falls are about 2 miles (3.2 km) downstream. The High Falls area was the site of much of Rochester's early industrial development, where industry was powered by falling water. Brown's Race diverts water from above the falls and was used to feed various flour mills and industries; today the water is used to produce hydroelectric power.",
  "lang": "en",
  "page": "High Falls (Rochester, New York)"
 },
 "Rochester Public Market": {
  "title": "Rochester Public Market",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/RochesterPublicMarketChristmas2018B.jpg/960px-RochesterPublicMarketChristmas2018B.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.165,
  "lng": -77.589,
  "site": "http://www.cityofrochester.gov/publicmarket/",
  "about": "The Rochester Public Market is a public market located at 280 North Union Street in Rochester, New York, United States. Opened in 1905, it is one of the oldest continuously operating public markets in the northeastern United States. The nine-acre (3.6 ha) market hosts more than 300 vendors on peak Saturdays and draws an estimated 1.5 million visitors annually, making it the city's most visited public gathering place. In 2010, it was named \"America's Favorite Farmers Market\" by the American Farmland Trust.",
  "lang": "en",
  "page": "Rochester Public Market"
 },
 "Susan B. Anthony House": {
  "title": "Susan B. Anthony House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Susan_B_Anthony_House.jpg/960px-Susan_B_Anthony_House.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.1553,
  "lng": -77.6258,
  "site": "http://www.susanbanthonyhouse.org/",
  "about": "The Susan B. Anthony House is a historic house museum at 17 Madison Street in Rochester, New York, United States. The two-story Italianate brick house was the home of women's suffrage leader Susan B. Anthony from 1866 until her death in 1906, and is the site where she was arrested in 1872 for voting illegally in a federal election. The house was designated a National Historic Landmark on June 23, 1965, and was listed on the National Register of Historic Places on October 15, 1966.",
  "lang": "en",
  "page": "Susan B. Anthony House"
 },
 "Highland Park (Rochester, New York)": {
  "title": "Highland Park (Rochester, New York)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Stairshighlandparkrochester2001.JPG/960px-Stairshighlandparkrochester2001.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.1297,
  "lng": -77.6064,
  "site": "https://www.monroecounty.gov/parks-highland",
  "about": "Highland Park, also known as Highland Botanical Park, is an arboretum in Rochester, New York, United States. Its administrative office is located at 171 Reservoir Avenue in Rochester. The park is one of several in Rochester originally designed by Frederick Law Olmsted, including Genesee Valley Park, Maplewood Park, and Seneca Park, which is now a zoo.",
  "lang": "en",
  "page": "Highland Park (Rochester, New York)"
 },
 "University of Rochester": {
  "title": "University of Rochester",
  "img": "",
  "lat": 43.1283,
  "lng": -77.6283,
  "site": "https://www.rochester.edu/",
  "about": "罗彻斯特大学（英文：University of Rochester，缩写U of R 或 UR）是一所美国私立的研究型大学，座落在美国纽约州的罗彻斯特市。该校授予大学学士、研究生硕士、博士以及职业学位。\n罗切斯特大学招收约6,800名本科生和5,000名研究生。此外，罗切斯特大学更是大罗切斯特地区最大的雇主，及纽约州第六大雇主。根据国家科学基金会对研究与开发总支出的排名，罗切斯特大学在2016年的研发支出为3.46亿美元，在全国排名第66位。\n2021年该校《美国新闻与世界报导》全国排名34。该校教学以政治学和经济学为强项，两科都排名于全美前25名；此外还有许多高排名的专业，包括伊士曼音乐学院，西蒙商学院，光学研究所，以及医学院，其中音乐学院为全美顶尖学院，西蒙商学院的财金硕士专业为全美闻名，2020年Financial Times排名全美财金硕士专业第3名 。\n截止2020年，罗切斯特大学的校友、教授及研究人员共有13名诺贝尔奖得主、13名普利策奖得主、45名格莱美奖得主、20名古根海姆奖得主。",
  "lang": "zh",
  "page": "羅徹斯特大學"
 },
 "Seneca Park Zoo": {
  "title": "Seneca Park Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Seneca_Park_Zoo_Entrance.jpg/960px-Seneca_Park_Zoo_Entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.2065,
  "lng": -77.6238,
  "site": "http://www.senecaparkzoo.org",
  "about": "Seneca Park Zoo is a 20-acre (6.3 ha) zoo located in the city of Rochester, New York, US. The zoo is home to over 90 species including mammals, reptiles, birds, amphibians, fish, and arachnids. It is accredited by the Association of Zoos and Aquariums (AZA). The zoo is operated by Monroe County, with support from the Seneca Park Zoo Society. The zoo opened in 1894 in Seneca Park.",
  "lang": "en",
  "page": "Seneca Park Zoo"
 },
 "Seabreeze Amusement Park": {
  "title": "Seabreeze Amusement Park",
  "img": "",
  "lat": 43.233,
  "lng": -77.5432,
  "site": "http://seabreeze.com/",
  "about": "Seabreeze Amusement Park is an amusement park located in Irondequoit, New York. Seabreeze is the fourth-oldest operating amusement park in the United States and the thirteenth-oldest operating amusement park in the world, having opened in 1879. The park features roller coasters, smaller rides, a midway, and a water park. It is a trolley park.",
  "lang": "en",
  "page": "Seabreeze Amusement Park"
 },
 "Genesee Country Village and Museum": {
  "title": "Genesee Country Village and Museum",
  "img": "",
  "lat": 42.9927,
  "lng": -77.8801,
  "site": "http://www.gcv.org",
  "about": "The Genesee Country Village and Museum is a 19th-century living history museum covering more than 600 acres (2.4 km2) located in the town of Wheatland, New York, United States, in the small hamlet of Mumford, about 20 miles (32 km) from Rochester.  On the museum property is the 19th-century village (the Historic Village), the John L. Wehle Gallery of Sporting Art, the Genesee Country Nature Center, the Carriage Museum, the Silver Baseball Park and the Heirloom Gardens.",
  "lang": "en",
  "page": "Genesee Country Village and Museum"
 },
 "Sonnenberg Gardens": {
  "title": "Sonnenberg Gardens",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Sonnenberg_Mansion%2C_Canandaigua%2C_New_York.jpg/960px-Sonnenberg_Mansion%2C_Canandaigua%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9,
  "lng": -77.2725,
  "about": "Sonnenberg Gardens and Mansion State Historic Park is a 50-acre (20 ha) state park located at 151 Charlotte Street in Canandaigua, New York, at the north end of Canandaigua Lake, in the Finger Lakes region of Upstate New York. The house and gardens are open to the public every day, May through October.",
  "lang": "en",
  "page": "Sonnenberg Gardens"
 },
 "Letchworth State Park": {
  "title": "Letchworth State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Letchworth_State_Park_Upper_Falls_and_Genesee_Arch_Bridge_July_2022.jpeg/960px-Letchworth_State_Park_Upper_Falls_and_Genesee_Arch_Bridge_July_2022.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6347,
  "lng": -77.9833,
  "site": "https://parks.ny.gov/parks/letchworth/details.aspx",
  "about": "Letchworth State Park is a 14,427-acre (5,838 ha) New York State Park located in Livingston and Wyoming Counties in western Upstate New York. The park is roughly 17 miles (27 km) long, following the course of the Genesee River as it flows north through a deep gorge and over several large waterfalls.",
  "lang": "en",
  "page": "Letchworth State Park"
 },
 "Canalside": {
  "title": "Canalside",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Canalside_2015.jpg/960px-Canalside_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.8914,
  "lng": -78.8725,
  "about": "Canalside, formerly known as Canal Side and also referred to as Erie Canal Harbor, is a mixed-use recreational and entertainment district in downtown Buffalo, New York. It is the recreation of the western terminus of the Erie Canal, which was destroyed in the early 20th century. Canalside is situated on the Buffalo River, in an area that was historically home to the Seneca people.",
  "lang": "en",
  "page": "Canalside"
 },
 "Explore & More Children's Museum": {
  "title": "Explore & More Children's Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Explore_%26_More_Children%27s_Museum%2C_Buffalo%2C_New_York_-_20191014.jpg/960px-Explore_%26_More_Children%27s_Museum%2C_Buffalo%2C_New_York_-_20191014.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.8779,
  "lng": -78.8781,
  "site": "https://exploreandmore.org/",
  "about": "Explore & More - The Ralph C. Wilson, Jr. Children's Museum is a museum in Buffalo, New York. The museum is for and about Buffalo - with seven play zones and three educational studios that are used to tell the unique story of Western New York. Designed for children from toddlers to third grade, these hands-on play zones encourage children to explore their interests through the power of play. It was founded in 1994 in East Aurora, New York.",
  "lang": "en",
  "page": "Explore & More Children's Museum"
 },
 "Buffalo and Erie County Naval & Military Park": {
  "title": "Buffalo and Erie County Naval & Military Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/U.S.S._Little_Rock_6.jpg/960px-U.S.S._Little_Rock_6.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.8776,
  "lng": -78.881,
  "site": "http://www.buffalonavalpark.org",
  "about": "The Buffalo and Erie County Naval & Military Park, formerly known as The Buffalo Naval and Servicemen's Park, is a museum on the bank of the Buffalo River in Buffalo, New York.  It is home to several decommissioned US Naval vessels, including the Cleveland-class cruiser USS Little Rock, the Fletcher-class destroyer USS The Sullivans, and the submarine USS Croaker.  All three are open to the public for tours.",
  "lang": "en",
  "page": "Buffalo and Erie County Naval & Military Park"
 },
 "Buffalo City Hall": {
  "title": "Buffalo City Hall",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/View_of_Buffalo_City_Hall_%28cropped%29.jpg/960px-View_of_Buffalo_City_Hall_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.8866,
  "lng": -78.8793,
  "about": "布法罗市政厅（英语：Buffalo City Hall）是美国纽约州布法罗的市政厅，位于尼亚加拉广场60号。这座装饰风艺术建筑建成于1931年。\n依照不同的计算标准，其高度为378英尺（115米）或398英尺（121米），是美国最高的市政建筑之一，也是纽约州西部最高建筑之一。其设计者是约翰·韦德，其壁缘是由阿尔伯特·斯图尔特和雷内·保罗·尚博朗雕刻出来的。\n1999年1月15日，布法罗市政厅被录入《美国国家史迹名录》。",
  "lang": "zh",
  "page": "水牛城市政廳"
 },
 "Anchor Bar": {
  "title": "Anchor Bar",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/AnchorBar.jpg/960px-AnchorBar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9024,
  "lng": -78.8686,
  "site": "http://www.anchorbar.com/",
  "about": "The Anchor Bar is a bar and restaurant in Buffalo, New York, located north of Downtown Buffalo at the intersection of Main and North Streets. The restaurant was initially established in 1935. The bar is most famous for claiming to be the birthplace of spicy chicken wings known outside the Buffalo area as Buffalo wings. Beginning in 2012, additional locations of the Anchor Bar began opening in the Greater Buffalo area as well other cities. As of 2026, there are 18 locations in operation.",
  "lang": "en",
  "page": "Anchor Bar"
 },
 "Theodore Roosevelt Inaugural National Historic Site": {
  "title": "Theodore Roosevelt Inaugural National Historic Site",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Theodore_Roosevelt_Inaugural_National_Historic_Site.jpg/960px-Theodore_Roosevelt_Inaugural_National_Historic_Site.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9015,
  "lng": -78.8724,
  "site": "https://www.nps.gov/thri/index.htm",
  "about": "Theodore Roosevelt Inaugural National Historic Site preserves the Ansley Wilcox House, at 641 Delaware Avenue in Buffalo, New York.  Here, after the assassination of William McKinley, Theodore Roosevelt took the oath of office as President of the United States on September 14, 1901.  A New York historical marker outside the house indicates that it was the site of Theodore Roosevelt's Inauguration.",
  "lang": "en",
  "page": "Theodore Roosevelt Inaugural National Historic Site"
 },
 "Buffalo Museum of Science": {
  "title": "Buffalo Museum of Science",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Buffalo_Museum_of_Science_Dec_09.JPG/960px-Buffalo_Museum_of_Science_Dec_09.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9061,
  "lng": -78.8433,
  "site": "http://www.sciencebuff.org",
  "about": "The Buffalo Museum of Science is a science museum located at Martin Luther King Jr. Park in Buffalo, New York, United States, northeast of the downtown district, near the Kensington Expressway.  The historic building was designed by August Esenwein and James A. Johnson and was dedicated on January 19, 1929.",
  "lang": "en",
  "page": "Buffalo Museum of Science"
 },
 "Buffalo AKG Art Museum": {
  "title": "Buffalo AKG Art Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/2024.10.10_AKGCampusExteriorDronePhotos-1001.jpg/960px-2024.10.10_AKGCampusExteriorDronePhotos-1001.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9325,
  "lng": -78.8756,
  "site": "http://www.albrightknox.org/",
  "about": "奥尔布赖特-诺克斯美术馆 （英语：Albright–Knox Art Gallery，简称奥诺美术馆）是一个美术馆，位于美国纽约州布法罗埃尔姆伍德大道1285号，特拉华公园内，主要收藏现代艺术和当代艺术。美术馆在2014年暂时关闭进行改扩建，在新古典主义建筑旁边增加了Jeffrey E. Gundlach楼，并于2023年春季重新开放。",
  "lang": "zh",
  "page": "奥尔布赖特-诺克斯美术馆"
 },
 "Darwin D. Martin House": {
  "title": "Darwin D. Martin House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Darwin_D._Martin_House.jpg/960px-Darwin_D._Martin_House.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9361,
  "lng": -78.8481,
  "site": "https://martinhouse.org/",
  "about": "The Darwin D. Martin House is a historic house museum in the Parkside East Historic District of Buffalo, New York, United States. Built for businessman Darwin D. Martin and his wife Isabelle, it is the main house of a six-building estate designed by Frank Lloyd Wright. The main house is located at 125 Jewett Parkway, at the south end of the estate, and was built between 1903 and 1907.",
  "lang": "en",
  "page": "Darwin D. Martin House"
 },
 "Buffalo Zoo": {
  "title": "Buffalo Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Entrance_Court_at_Buffalo_Zoo_Correct_Apr_13.jpg/960px-Entrance_Court_at_Buffalo_Zoo_Correct_Apr_13.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9391,
  "lng": -78.8536,
  "site": "http://www.buffalozoo.org",
  "about": "Founded in 1875, the Buffalo Zoo, located at 300 Parkside Ave in Buffalo, New York, is the seventh oldest zoo in the United States. Each year, the Buffalo Zoo welcomes approximately 400,000 visitors and is the second largest tourist attraction in Western New York; second only to Niagara Falls. Located on 23.5 acres (9.5 ha) of Buffalo's Delaware Park, the zoo exhibits a diverse collection of wild and exotic animals, and more than 320 different species of plants. The zoo is open year-round.",
  "lang": "en",
  "page": "Buffalo Zoo"
 },
 "Buffalo and Erie County Botanical Gardens": {
  "title": "Buffalo and Erie County Botanical Gardens",
  "img": "",
  "lat": 42.8281,
  "lng": -78.8258,
  "about": "The Buffalo and Erie County Botanical Gardens are botanical gardens located within South Park in Buffalo, New York, United States. These gardens are the product of landscaping architect Frederick Law Olmsted, glass-house architects Lord & Burnham, and botanist and plant-explorer John F. Cowell.",
  "lang": "en",
  "page": "Buffalo and Erie County Botanical Gardens"
 },
 "Highmark Stadium": {
  "title": "Highmark Stadium",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Bills_Stadium_May26.jpg/960px-Bills_Stadium_May26.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.7731,
  "lng": -78.7922,
  "about": "Highmark Stadium (also referred to as New Highmark Stadium and colloquially as The Pit) is an American football stadium located in Orchard Park, New York, a suburb of Buffalo. It opened in 2026, serving as the home field of the Buffalo Bills of the National Football League (NFL). \nThe stadium was built adjacent to Erie Community College's south campus across the street from where Ralph Wilson Stadium stood. The stadium was designed by Populous.",
  "lang": "en",
  "page": "Highmark Stadium"
 },
 "East Aurora, New York": {
  "title": "East Aurora, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Aurora_Theatre_from_Main_Street.jpg/960px-Aurora_Theatre_from_Main_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.7669,
  "lng": -78.6172,
  "about": "东奥罗拉（英语：East Aurora）是位于美国纽约州伊利县的村。",
  "lang": "zh",
  "page": "東奧羅拉 (紐約州村)"
 },
 "Six Flags Darien Lake": {
  "title": "Six Flags Darien Lake",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Tantrum_%28roller_coaster%29.jpg/960px-Tantrum_%28roller_coaster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9285,
  "lng": -78.3849,
  "site": "https://www.sixflags.com/darienlake",
  "about": "Six Flags Darien Lake is a 953.2-acre (3.85-km2) amusement park and resort located in Darien Center, New York. Six Flags Darien Lake features an amusement park, a water park, a campground, and lodging. It is owned by EPR Properties and operated by Six Flags.",
  "lang": "en",
  "page": "Six Flags Darien Lake"
 },
 "Niagara Falls State Park": {
  "title": "Niagara Falls State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Niagara_Falls_2009.jpg/960px-Niagara_Falls_2009.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.08,
  "lng": -79.07,
  "site": "https://parks.ny.gov/parks/46/details.aspx",
  "about": "尼亚加拉瀑布州立公园（英语：Niagara Falls State Park）是位于美国纽约州尼亚加拉县尼亚加拉瀑布城的州立公园。它是美国最古老的州立公园之一，是尼亚加拉瀑布的主要所在地，具体包括美国瀑布、新娘面纱瀑布和部分的马蹄瀑布。",
  "lang": "zh",
  "page": "尼亞加拉瀑布州立公園"
 },
 "Maid of the Mist": {
  "title": "Maid of the Mist",
  "img": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Maid_of_the_Mist_8_1_20.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.0865,
  "lng": -79.0679,
  "site": "http://www.maidofthemist.com/",
  "about": "雾中少女是尼亚加拉瀑布的一个乘船游览项目，其起点和终点都位于美国一侧，但在行程中会短暂跨越到加拿大安大略省一侧。（实际使用的船只也被称为“雾中少女”，每艘船以不同的罗马数字来区分。）",
  "lang": "zh",
  "page": "雾中少女"
 },
 "Prospect Point Observation Tower": {
  "title": "Prospect Point Observation Tower",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Niagara_Falls_observatory_tower.JPG/960px-Niagara_Falls_observatory_tower.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0864,
  "lng": -79.0684,
  "site": "http://www.niagarafallsstatepark.com/observation-tower.aspx",
  "about": "The Prospect Point Observation Tower (also known as the Niagara Falls Observation Tower) is a tower in Niagara Falls, New York, United States just east of the American Falls.",
  "lang": "en",
  "page": "Prospect Point Observation Tower"
 },
 "Goat Island (New York)": {
  "title": "Goat Island (New York)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Goat_Island%2C_New_York_%282009%29.jpg/960px-Goat_Island%2C_New_York_%282009%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0808,
  "lng": -79.0675,
  "site": "http://nysparks.com/parks/46/details.aspx",
  "about": "山羊岛（Goat Island）是尼加拉河上的一个小岛，位于尼亚加拉瀑布城中部，布里达尔维尔瀑布和马蹄瀑布之间，是尼加拉瀑布州立公园的一部分。\n山羊岛无人居住，却是游客前往美国一侧瀑布的必游之地。岛上设有多个观景点，包括龟岛观景点。山羊岛透过两座桥梁与美国本土相连，两座桥梁可供行人、汽车和无轨小火车通行；此外，岛上还有一座人行桥与较小的月亮岛（毗邻美国瀑布）相连。山羊岛大部分地区树木茂盛，并遍布步行小径。风之洞观光电梯可通往瀑布底部。",
  "lang": "zh",
  "page": "山羊島"
 },
 "Cave of the Winds (New York)": {
  "title": "Cave of the Winds (New York)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Entrance_to_Cave_of_the_Winds%2C_winter_%28NYPL_b11708197-G91F069_077F%29.jpg/960px-Entrance_to_Cave_of_the_Winds%2C_winter_%28NYPL_b11708197-G91F069_077F%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0834,
  "lng": -79.071,
  "site": "http://www.niagarafallsstatepark.com/cave-of-the-winds.aspx",
  "about": "风之洞是尼亚加拉瀑布中新娘面纱瀑布后面的天然洞穴。洞穴高约130英尺（40米），宽约100英尺（30米），深约30英尺（9米）。它于1834年被发现，最初被称为埃俄罗斯之洞，埃俄罗斯是希腊神话中的风神。\n导游线路于1841年正式开始，穿过山羊岛，然后沿着接近瀑布的楼梯下去，进入山洞。1920年一次岩石崩塌导致该旅游线路被关闭。它于1924年正式重新开放，通过一系列平台和廊道，从后面将游客带到新娘面纱的前面。可以体验到类似热带风暴的情形，因为在瀑布下面风可以高达68英里每小时（109千米每小时）。1954年发生了岩石大崩塌，加上随后将危险的悬石炸毁，导致该洞穴被掩埋。",
  "lang": "zh",
  "page": "风之洞"
 },
 "Rainbow Bridge (Niagara Falls)": {
  "title": "Rainbow Bridge (Niagara Falls)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Rainbow_Bridge_from_Niagara_Falls_Observation_Tower.jpeg/960px-Rainbow_Bridge_from_Niagara_Falls_Observation_Tower.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0902,
  "lng": -79.0677,
  "about": "尼亚加拉瀑布国际彩虹桥（英语：Niagara Falls International Rainbow Bridge），常通称为彩虹桥（英语：Rainbow Bridge），是一座以钢建成的拱桥结构，横跨尼亚加拉河（即美加边境）连接美国纽约州尼亚加拉瀑布城及加拿大安大略省的尼亚加拉瀑布城。大桥共有4条行车线（每方向两条）及行人通道，桥跨为289.5米。在彩虹桥以北约16公里，另建有一座与彩虹桥设计接近的刘易斯顿-昆士顿桥。\n彩虹桥建于较早期的蜜月桥旧址附近，蜜月桥又名瀑布景观桥（Fallsview Bridge），官方名称则为上钢拱桥（Upper Steel Arch Bridge），于1938年1月27日因河上冰暴而倒塌。\n由美国及加拿大联合的组织，早已考虑重建一条新桥梁代替，倒塌事件加速了兴建工程。国王乔治六世及王后伊利沙伯·鲍斯-莱昂（即伊丽莎白二世的母亲）在1939年到访加拿大时，曾到尼亚加拉瀑布参观，并为桥梁进行奠基仪式，竖立了纪念牌匾。彩虹桥兴建工程在1940年5月开始，大桥在1941年11月1日进行启用仪式。\n从美国前往加拿大（即西行方向）的汽车需要缴付3.25美元/加元的过桥费，行人和骑单车人士则需每人缴付1.",
  "lang": "zh",
  "page": "彩虹橋 (尼亞加拉)"
 },
 "Aquarium of Niagara": {
  "title": "Aquarium of Niagara",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Aquarium_at_Niagara_Falls_IMG_1390.JPG/960px-Aquarium_at_Niagara_Falls_IMG_1390.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.aquariumofniagara.org/",
  "about": "The Aquarium of Niagara is a non-profit public aquarium in Niagara Falls, New York dedicated to education and conservation of aquatic life.  Founded as a private company by a group of researchers and chemists as a test site for a groundbreaking formula for artificial seawater, the Aquarium opened as \"The Aquarium of Niagara Falls\" on June 12, 1965 as the first inland aquarium in the world to exclusively use this new technology to maintain thriving marine exhibits.",
  "lang": "en",
  "page": "Aquarium of Niagara"
 },
 "Niagara Falls Underground Railroad Heritage Center": {
  "title": "Niagara Falls Underground Railroad Heritage Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Niagara_Falls_Underground_Railroad_Heritage_Center_entrance.jpg/960px-Niagara_Falls_Underground_Railroad_Heritage_Center_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://www.niagarafallsundergroundrailroad.org",
  "about": "The Niagara Falls Underground Railroad Heritage Center is a museum in Niagara Falls, New York, based on the history and legacy of the Underground Railroad. Opened in 2018, it is located on the first floor of a historic former U.S. Customhouse built in 1863 at the Niagara Falls Station and Customhouse Interpretive Center.",
  "lang": "en",
  "page": "Niagara Falls Underground Railroad Heritage Center"
 },
 "Whirlpool State Park": {
  "title": "Whirlpool State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Whirlpool_State_Park.jpg/960px-Whirlpool_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.117,
  "lng": -79.061,
  "site": "https://parks.ny.gov/parks/whirlpool/details.aspx",
  "about": "Whirlpool State Park is a 109-acre (0.44 km2) state park located in Niagara County, New York, north of the city of Niagara Falls.  The park overlooks the Niagara Whirlpool on the Niagara River and the lower Niagara Gorge.",
  "lang": "en",
  "page": "Whirlpool State Park"
 },
 "Fashion Outlets of Niagara Falls": {
  "title": "Fashion Outlets of Niagara Falls",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Niagra_Falls_Factory_Outlet_Mall.JPG/960px-Niagra_Falls_Factory_Outlet_Mall.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0977,
  "lng": -78.9797,
  "site": "http://www.fashionoutletsniagara.com/",
  "about": "Fashion Outlets of Niagara Falls is an outlet mall in Niagara Falls, New York.",
  "lang": "en",
  "page": "Fashion Outlets of Niagara Falls"
 },
 "Flight of Five Locks": {
  "title": "Flight of Five Locks",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Flight_of_five_at_Lockport.JPG/960px-Flight_of_five_at_Lockport.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "The Flight of Five Locks on the Erie Canal in Lockport, New York is a staircase lock constructed to lift or lower a canal boat over the Niagara Escarpment in five stages.\nThe locks are part of the Erie Canalway National Heritage Corridor.\nIn Stairway to Empire: Lockport, the Erie Canal, and the Shaping of America, (SUNY Press, 2009), historian Patrick McGreevy details the construction of the locks.  The \"Stairway\" of McGreeevy's title is the Flight of Five Locks.",
  "lang": "en",
  "page": "Flight of Five Locks"
 },
 "Boldt Castle": {
  "title": "Boldt Castle",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Ch%C3%A2teau_de_Boldt.jpg/960px-Ch%C3%A2teau_de_Boldt.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.3445,
  "lng": -75.9226,
  "site": "http://www.boldtcastle.com/",
  "about": "博尔特城堡（英语：Boldt Castle）是坐落位于美加边境千岛群岛地区心岛之上的一座城堡。该城堡由美国旅店业大亨乔治·博尔特于1900年起兴建，但未能完工。该城堡现由美国的千岛桥梁管理局修缮和管理。",
  "lang": "zh",
  "page": "博尔特城堡"
 },
 "Alexandria Bay, New York": {
  "title": "Alexandria Bay, New York",
  "img": "",
  "lat": 44.3358,
  "lng": -75.9147,
  "about": "亚历山德里亚贝（英语：Alexandria Bay）是位于美国纽约州杰斐逊县的村。",
  "lang": "zh",
  "page": "亞歷山德里亞貝 (紐約州)"
 },
 "Dark Island": {
  "title": "Dark Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Singer_Castle.JPG/960px-Singer_Castle.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.4519,
  "lng": -75.8122,
  "site": "http://www.singercastle.com",
  "about": "Dark Island, a prominent feature of the  Saint Lawrence Seaway, is located in the lower (eastern)  Thousand Islands region, near Chippewa Bay. It is a part of the Town of Hammond, in St. Lawrence County, New York.\nA historic landmark on the island, \"The Towers\", was long known as  \"Dark Island Castle\" until recently renamed \"Singer Castle\". The island is situated only a few yards south of the Canada-United States border that runs along the river.",
  "lang": "en",
  "page": "Dark Island"
 },
 "Wellesley Island State Park": {
  "title": "Wellesley Island State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Gfp-new-york-wellesley-island-state-park-lake-and-shore.jpg/960px-Gfp-new-york-wellesley-island-state-park-lake-and-shore.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.3166,
  "lng": -76.0205,
  "site": "https://parks.ny.gov/parks/wellesleyisland/details.aspx",
  "about": "Wellesley Island State Park is a 2,636-acre (10.67 km2) state park located on Wellesley Island in the St. Lawrence River in the Town of Orleans in Jefferson County, New York. The park is divided into sections that are on different parts of the island. It has the largest camping complex in the Thousand Islands region, including wilderness campsites on the banks of the St. Lawrence accessible only by foot or boat.  The park is open year-round.",
  "lang": "en",
  "page": "Wellesley Island State Park"
 },
 "Clayton (village), New York": {
  "title": "Clayton (village), New York",
  "img": "",
  "lat": 44.2364,
  "lng": -76.0853,
  "about": "克莱顿（英语：Clayton）是位于美国纽约州杰斐逊县的村。",
  "lang": "zh",
  "page": "克萊頓 (紐約州村)"
 },
 "Antique Boat Museum": {
  "title": "Antique Boat Museum",
  "img": "",
  "lat": 44.2381,
  "lng": -76.0892,
  "site": "http://www.abm.org/",
  "about": "The Antique Boat Museum is a located in the 1000 Islands on the St. Lawrence River, in Clayton, New York, United States. The Antique Boat Museum is the premier freshwater boating museum in North America. The ABM's collections hold over 320 unique boats and thousands of related artifacts and archives. The 4.5-acre campus comes alive with speedboat rides, a working skiff livery, and educational programs. It is the site for the country's longest, continuously running annual Antique Boat Show and Auction.",
  "lang": "en",
  "page": "Antique Boat Museum"
 },
 "Sackets Harbor Battlefield State Historic Site": {
  "title": "Sackets Harbor Battlefield State Historic Site",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/SACKETTS_HARBOR_BATTLEFIELD.jpg/960px-SACKETTS_HARBOR_BATTLEFIELD.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.9453,
  "lng": -76.1331,
  "site": "https://parks.ny.gov/historic-sites/7/details.aspx",
  "about": "Sackets Harbor Battlefield State Historic Site is a historically important location in Jefferson County, New York, United States.  The historic site is south of the Village of Sackets Harbor, bordering Lake Ontario in the Town of Hounsfield. Two battles were fought near this location during the War of 1812. Some 3,000 men worked at the shipyard building warships, and the village was fortified and garrisoned with thousands of troops.",
  "lang": "en",
  "page": "Sackets Harbor Battlefield State Historic Site"
 },
 "Liberty State Park": {
  "title": "Liberty State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Central_Railroad_of_New_Jersey_Terminal_-_22_Sept._2012.jpg/960px-Central_Railroad_of_New_Jersey_Terminal_-_22_Sept._2012.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7042,
  "lng": -74.0492,
  "site": "http://www.state.nj.us/dep/parksandforests/parks/liberty.html",
  "about": "Liberty State Park (LSP) is a 1,212 acres (490 ha) state park in the U.S. state of New Jersey, located on Upper New York Bay in Jersey City opposite Liberty Island and Ellis Island. The park opened in 1976 to coincide with bicentennial celebrations and is operated and maintained by the New Jersey Division of Parks and Forestry. Statue City Cruises provides ferry service from the Central Railroad of New Jersey Terminal to Liberty Island and Ellis Island.",
  "lang": "en",
  "page": "Liberty State Park"
 },
 "Central Railroad of New Jersey Terminal": {
  "title": "Central Railroad of New Jersey Terminal",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/USA-NYC-Jersey_Historic_Train_Station_crop.jpg/960px-USA-NYC-Jersey_Historic_Train_Station_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7072,
  "lng": -74.0353,
  "about": "The Central Railroad of New Jersey Terminal, also known as Communipaw Terminal and Jersey City Terminal, was the Central Railroad of New Jersey's waterfront passenger terminal in Jersey City, New Jersey. The terminal was built in 1889, replacing an earlier one that had been in use since 1864.  It operated until April 30, 1967.",
  "lang": "en",
  "page": "Central Railroad of New Jersey Terminal"
 },
 "Liberty Science Center": {
  "title": "Liberty Science Center",
  "img": "https://upload.wikimedia.org/wikipedia/commons/1/15/Liberty_science_center_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "site": "http://www.lsc.org/",
  "about": "Liberty Science Center (LSC) is an interactive science museum and learning center located in Liberty State Park in Jersey City, New Jersey, United States. At its opening, it was the largest such planetarium in the Western Hemisphere and the world's fourth largest.\nThe center, which opened in 1993 as New Jersey's first major state science museum, has science exhibits, numerous educational resources, and the original Hoberman sphere, a silver, computer-driven engineering artwork designed by Chuck Hoberman.",
  "lang": "en",
  "page": "Liberty Science Center"
 },
 "Exchange Place, Jersey City": {
  "title": "Exchange Place, Jersey City",
  "img": "",
  "lat": 40.7161,
  "lng": -74.0331,
  "about": "Exchange Place is a district of  Downtown Jersey City, New Jersey that is sometimes referred to as Wall Street West due to the concentration of financial companies that have offices there. The namesake is a square, about 200 feet long, at the foot of Montgomery Street at the waterfront of the Hudson River. This square was created by landfilling the shore at Paulus Hook, and has been a major transportation hub since the colonial era.",
  "lang": "en",
  "page": "Exchange Place, Jersey City"
 },
 "Carlo's Bake Shop": {
  "title": "Carlo's Bake Shop",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Carlo%27s_Bake_Shop_%2855191652475%29.jpg/960px-Carlo%27s_Bake_Shop_%2855191652475%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7371,
  "lng": -74.0308,
  "site": "https://carlosbakery.com/",
  "about": "卡洛斯烘焙坊（英语：Carlo's Bake Shop），是一间位于美国新泽西州霍博肯市的百年烘焙坊。经营者是巴迪·瓦拉索。该店亦为旅游生活频道（TLC）所播出的真人实境秀《蛋糕天王》的主要拍摄地。",
  "lang": "zh",
  "page": "卡洛斯烘焙坊"
 },
 "American Dream (shopping mall)": {
  "title": "American Dream (shopping mall)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/American_Dream_Mall%2C_Drone_Aerial_at_NJ-3_%28May_2026%29.jpg/960px-American_Dream_Mall%2C_Drone_Aerial_at_NJ-3_%28May_2026%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.81,
  "lng": -74.0675,
  "site": "http://www.americandream.com",
  "about": "American Dream is a super-regional shopping mall and entertainment complex in the Meadowlands Sports Complex in East Rutherford, New Jersey, and is the second largest mall in the United States behind the Mall of America. Its four opening stages occurred on October 25, 2019; December 5, 2019; October 1, 2020; and September 17, 2021.\nThe project was first proposed in February 2003 by the Mills Corporation as the Meadowlands Xanadu, with construction beginning in September 2004.",
  "lang": "en",
  "page": "American Dream (shopping mall)"
 },
 "MetLife Stadium": {
  "title": "MetLife Stadium",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Metlife_stadium_%28Aerial_view%29.jpg/960px-Metlife_stadium_%28Aerial_view%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8136,
  "lng": -74.0744,
  "site": "https://www.metlifestadium.com/",
  "about": "大都会人寿体育场（MetLife Stadium）是位于美国新泽西州东拉瑟福德的一座开放式多用途体育场，属于梅多兰体育综合体。这座体育场于2010年启用，取代了旧有的巨人体育场（Giants Stadium），并成为国家橄榄球联盟（NFL）纽约巨人与纽约喷气机的主场馆。在2026年国际足联世界杯期间，因为国际足联关于商业赞助的规则，球场使用纽约新泽西体育场（New York New Jersey Stadium）的中性化名称。",
  "lang": "zh",
  "page": "大都會人壽體育場"
 },
 "The Mills at Jersey Gardens": {
  "title": "The Mills at Jersey Gardens",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Crowds_at_the_Mills_04.jpg/960px-Crowds_at_the_Mills_04.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6595,
  "lng": -74.1717,
  "site": "http://www.jerseygardens.com",
  "about": "The Mills at Jersey Gardens, originally and also still colloquially called Jersey Gardens, is a super-regional outlet mall in Elizabeth, New Jersey. The mall opened on October 21, 1999, and is the largest outlet mall in New Jersey, and much closer to New York City than its largest outlet mall competitor, Woodbury Common Premium Outlets. The shopping center has a gross leasable area of 1,292,611 square feet (120,087.5 m2). \nThe mall was developed by Glimcher Realty Trust and formerly operated by them.",
  "lang": "en",
  "page": "The Mills at Jersey Gardens"
 },
 "Branch Brook Park": {
  "title": "Branch Brook Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/2025-09-12_12_26_19_Aerial_view_of_Branch_Brook_Park_within_the_northern_portion_of_Newark%2C_Essex_County%2C_New_Jersey_from_an_aircraft_which_just_departed_from_Newark_Liberty_International_Airport.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7703,
  "lng": -74.1764,
  "about": "Branch Brook Park is a county park of Essex County, New Jersey. It is located in the North Ward of Newark, between the neighborhoods of Forest Hill and Roseville. A portion of the park is also located within the Township of Belleville.  At 360 acres (150 ha), Branch Brook Park is the largest public park in the city of Newark.",
  "lang": "en",
  "page": "Branch Brook Park"
 },
 "Thomas Edison National Historical Park": {
  "title": "Thomas Edison National Historical Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Edison_labs_Main_St_Lakeside_Av_jeh.jpg/960px-Edison_labs_Main_St_Lakeside_Av_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7836,
  "lng": -74.2336,
  "site": "https://www.nps.gov/edis/index.htm",
  "about": "Thomas Edison National Historical Park preserves Thomas Edison's laboratory and residence, Glenmont, in West Orange, New Jersey, United States. These were designed, in 1887, by architect Henry Hudson Holly. The Edison laboratories operated for more than 40 years. Out of the West Orange laboratories came the motion picture camera, improved phonographs, sound recordings, silent and sound movies and the nickel-iron alkaline electric storage battery.",
  "lang": "en",
  "page": "Thomas Edison National Historical Park"
 },
 "Turtle Back Zoo": {
  "title": "Turtle Back Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Turtle_Back_Zoo_Entrance_June_2019-02.jpg/960px-Turtle_Back_Zoo_Entrance_June_2019-02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7675,
  "lng": -74.2819,
  "site": "http://www.turtlebackzoo.org",
  "about": "Turtle Back Zoo is a zoo in West Orange, New Jersey. Situated on 20 acres (8.1 ha) in the South Mountain Reservation, it is part of the South Mountain Recreation Complex, which is managed as part of the Essex County Park System, the oldest county park system in the United States. Founded in 1963, the zoo was originally a showcase for animals indigenous to the New York metropolitan area but currently features species from every continent except Antarctica.",
  "lang": "en",
  "page": "Turtle Back Zoo"
 },
 "Great Falls (Passaic River)": {
  "title": "Great Falls (Passaic River)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Great_Falls_of_Paterson_2016.jpg/960px-Great_Falls_of_Paterson_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.9161,
  "lng": -74.1817,
  "about": "The Great Falls of the Passaic River is a 77-foot-high (23 m) waterfall on the Passaic River in the city of Paterson in Passaic County, New Jersey. One of the United States' largest waterfalls, it played a significant role in the early industrial development of New Jersey starting in the earliest days of the nation. The falls and surrounding area are protected as part of the Paterson Great Falls National Historical Park, administered by the National Park Service. Congress authorized its establishment in 2009.",
  "lang": "en",
  "page": "Great Falls (Passaic River)"
 },
 "Morristown National Historical Park": {
  "title": "Morristown National Historical Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Ford_Mansion%2C_Morristown%2C_NJ_-_looking_north.jpg/960px-Ford_Mansion%2C_Morristown%2C_NJ_-_looking_north.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7964,
  "lng": -74.4667,
  "site": "https://www.nps.gov/morr/index.htm",
  "about": "Morristown National Historical Park is a United States National Historical Park, headquartered in Morristown, New Jersey, consisting of four sites important during the American Revolutionary War: Jockey Hollow, Ford Mansion, Fort Nonsense, and Washington's Headquarters Museum.\nThe sites are located in Morristown and Harding Township, both in Morris County, and in Bernardsville in Somerset County.\nWith its establishment on March 2, 1933, Morristown became the country's first National Historical Park.",
  "lang": "en",
  "page": "Morristown National Historical Park"
 },
 "Mountain Creek": {
  "title": "Mountain Creek",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Mountain_Creek_from_Kittatinny_Mountain.jpg/960px-Mountain_Creek_from_Kittatinny_Mountain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.181,
  "lng": -74.513,
  "site": "https://mountaincreek.com/",
  "about": "Mountain Creek is a ski resort in Vernon Township, Sussex County, New Jersey, United States. It is located on New Jersey Route 94 in the New York Metropolitan Area, 47 miles (76 km) from the George Washington Bridge.\nMountain Creek contains 167 acres (68 ha) of land for skiing area, night skiing, snowboarding, and snowmaking activities. The mountain has 46 trails, 45 of which are lit for night skiing, and which is 100% covered by an automated snow-making system.",
  "lang": "en",
  "page": "Mountain Creek"
 },
 "High Point State Park": {
  "title": "High Point State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/High_point_monument.jpg/960px-High_point_monument.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.29,
  "lng": -74.69,
  "site": "http://www.state.nj.us/dep/parksandforests/parks/highpoint.html",
  "about": "High Point State Park is a state park straddling the border of Wantage Township and Montague Township in Sussex County, within the Skylands Region of northwestern New Jersey, United States, near the border with New York State and Pennsylvania. The park covers 15,413 acres (62.37 km2). Part of the Kittatinny Mountains, the highest point in the state of New Jersey, the aptly named High Point, sits in the northern reaches of the park, at elevation 1,803 feet (550 m).",
  "lang": "en",
  "page": "High Point State Park"
 },
 "Sterling Hill Mining Museum": {
  "title": "Sterling Hill Mining Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Sterling_Hill_Mining_Museum%2C_Visitor_Center%2C_Ogdensburg%2C_NJ_-_2025.jpg/960px-Sterling_Hill_Mining_Museum%2C_Visitor_Center%2C_Ogdensburg%2C_NJ_-_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.0831,
  "lng": -74.6067,
  "site": "https://www.sterlinghillminingmuseum.org",
  "about": "The Sterling Hill Mine, now known as the Sterling Hill Mining Museum, is a former zinc mine in the borough of Ogdensburg in Sussex County, New Jersey, United States.  It was the last working underground mine in New Jersey.  It closed in 1986, and became a museum in 1989.  Along with the nearby Franklin Mine, it is known for its variety of minerals, especially the fluorescent varieties.  It was added to the National Register of Historic Places on September 3, 1991, for its significance in industry.",
  "lang": "en",
  "page": "Sterling Hill Mining Museum"
 },
 "Land of Make Believe (amusement park)": {
  "title": "Land of Make Believe (amusement park)",
  "img": "",
  "lat": 40.902,
  "lng": -74.959,
  "about": "The Land of Make Believe is a family amusement park and water park catering mostly to families and children under 13 years of age. It is designed specifically for parents to participate with their children. Opened in 1954 by Hermann Maier, it is in Hope Township, in Warren County, New Jersey, United States, on County Route 611, 2 mi (3.2 km) from exit 12 off of Interstate 80.\nAs of 2022 the park is family-owned.",
  "lang": "en",
  "page": "Land of Make Believe (amusement park)"
 },
 "Princeton University": {
  "title": "Princeton University",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Princeton_seal.svg/960px-Princeton_seal.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.3453,
  "lng": -74.6561,
  "site": "https://princeton.edu",
  "about": "普林斯顿大学（英语：Princeton University），简称普林斯顿（英语：Princeton），位于美国新泽西州的普林斯顿市，是世界著名的私立研究型大学，也是与哈佛大学、耶鲁大学齐名的美国三大学府之一和常春藤盟校成员。从2001年到2026年，普林斯顿一直被美国新闻与世界报导排在全美大学排名的第一位。在2021年诺贝尔奖得奖者中，有五位是普林斯顿的校友和教授，该校囊括了物理学奖、化学奖、经济学奖及和平奖，打破了世界纪录。 2026年，三位普林斯顿校友荣获有数学界诺贝尔奖之称的菲尔兹奖，占该届四个获奖名额的三席，再创世界纪录。 在流行文化中，普林斯顿大学往往令人联想到阿尔伯特·爱因斯坦、艾伦·图灵、冯·诺伊曼、约翰·纳什等著名学者。\n普林斯顿大学成立于1746年，前身是新泽西学院（英语：College of New Jersey），是九所在美国革命前成立的殖民地学院之一，同时也是美国第五古老的高等教育机构。学校在1747年移至纽瓦克，最终在1756年搬到了现在的普林斯顿市，并于1896年正式更名为普林斯顿大学。",
  "lang": "zh",
  "page": "普林斯顿大学"
 },
 "Princeton University Art Museum": {
  "title": "Princeton University Art Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Princeton_University_Art_Museum.jpg/960px-Princeton_University_Art_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.3472,
  "lng": -74.658,
  "site": "http://artmuseum.princeton.edu",
  "about": "普林斯顿大学艺术博物馆 (英语：Princeton University Art Museum) 是一座位于美国普林斯顿大学的博物馆。",
  "lang": "zh",
  "page": "普林斯顿大学艺术博物馆"
 },
 "Princeton University Chapel": {
  "title": "Princeton University Chapel",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Princeton_University_Chapel_%2855143708212%29.jpg/960px-Princeton_University_Chapel_%2855143708212%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.3489,
  "lng": -74.6569,
  "site": "http://www.princeton.edu/religiouslife/chapel/",
  "about": "The Princeton University Chapel is a Collegiate Gothic chapel located on that university's main campus in Princeton, New Jersey, United States. It replaces an older chapel that burned down in 1920. Designed in 1921 by Ralph Adams Cram in his signature style, it was built by the university between 1924 and 1928 at a cost of $2.3 million. The chapel was rededicated in an interfaith ceremony in 2002 following a major two-year restoration.\nIts size and design evoke a small cathedral of the English Middle Ages.",
  "lang": "en",
  "page": "Princeton University Chapel"
 },
 "Palmer Square": {
  "title": "Palmer Square",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Palmer_Square_in_Princeton.jpg/960px-Palmer_Square_in_Princeton.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.3501,
  "lng": -74.6615,
  "about": "Palmer Square is a public square and planned development in the heart of Princeton, New Jersey across from Nassau Street and Princeton University that today forms a collection of shops, restaurants, offices and residential spaces.\nOriginally built from 1936 to 1939 by Edgar Palmer, heir to the New Jersey Zinc fortune, the Square was created by architect Thomas Stapleton in the Colonial Revival style as the town's complement to Princeton University, which sits directly across Nassau Street from the Square.",
  "lang": "en",
  "page": "Palmer Square"
 },
 "Albert Einstein House": {
  "title": "Albert Einstein House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Albert-einstein-house.JPG/960px-Albert-einstein-house.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.3434,
  "lng": -74.6668,
  "about": "The Albert Einstein House at 112 Mercer Street in Princeton, Mercer County, New Jersey, United States, was the home of Albert Einstein from 1935 until his death in 1955. His second wife, Elsa Einstein, died in 1936 while living in this house.",
  "lang": "en",
  "page": "Albert Einstein House"
 },
 "Princeton Battlefield": {
  "title": "Princeton Battlefield",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Princeton_Battlefield_State_Park_%28Princeton%2C_NJ%29.JPG/960px-Princeton_Battlefield_State_Park_%28Princeton%2C_NJ%29.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.3308,
  "lng": -74.6756,
  "site": "http://www.state.nj.us/dep/parksandforests/parks/princeton.html",
  "about": "The Princeton Battlefield in Princeton, Mercer County, New Jersey, United States, is where American and British troops fought each other on January 3, 1777, in the Battle of Princeton during the American Revolutionary War.  The battle ended when the British soldiers in Nassau Hall surrendered. This success, following those at the Battle of Trenton on December 26, 1776, and the  Battle of the Assunpink Creek the day before, helped improve American morale.",
  "lang": "en",
  "page": "Princeton Battlefield"
 },
 "Grounds For Sculpture": {
  "title": "Grounds For Sculpture",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/2024_Grounds_for_Sculpture_%E2%80%94_Gazebo.jpg/960px-2024_Grounds_for_Sculpture_%E2%80%94_Gazebo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.236,
  "lng": -74.717,
  "site": "http://www.groundsforsculpture.org/",
  "about": "Grounds For Sculpture (GFS) is a 42-acre (170,000 m2) sculpture park and museum located in Hamilton Township, New Jersey. It is located on the former site of Trenton Speedway. Founded in 1992 by John Seward Johnson II, the venue is dedicated to promoting an understanding of and appreciation for contemporary sculpture by organizing exhibitions, publishing catalogues, and offering a variety of educational programs and special community events. \nIn July 2000, GFS became a nonprofit organization open to the public.",
  "lang": "en",
  "page": "Grounds For Sculpture"
 },
 "New Jersey State Museum": {
  "title": "New Jersey State Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/New_Jersey_State_Museum_%2855142209994%29.jpg/960px-New_Jersey_State_Museum_%2855142209994%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.njstatemuseum.org",
  "about": "The New Jersey State Museum is located at 195-205 West State Street in Trenton, in the U.S. state of New Jersey. The museum's collections include natural history specimens, archaeological and ethnographic artifacts, and cultural history and fine art objects. Exhibitions, educational activities, research programs, and lectures are also offered. The museum, a division of the New Jersey Department of State, includes a 140-seat planetarium and a 384-seat auditorium.",
  "lang": "en",
  "page": "New Jersey State Museum"
 },
 "Sandy Hook": {
  "title": "Sandy Hook",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Sandy_Hook_Aerial_1_%2811022025%29.jpg/960px-Sandy_Hook_Aerial_1_%2811022025%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.453,
  "lng": -73.995,
  "about": "Sandy Hook is a barrier spit in Middletown Township, Monmouth County, New Jersey, United States. The barrier spit, approximately 6 miles (10 km) in length and varying from 0.1 to 1.0 mile (0.2 to 2 km) wide, is located at the north end of the Jersey Shore. It encloses the southern entrance of Lower New York Bay south of New York City, protecting it from the open waters of the Atlantic Ocean to the east.",
  "lang": "en",
  "page": "Sandy Hook"
 },
 "Asbury Park, New Jersey": {
  "title": "Asbury Park, New Jersey",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Paramount_Theatre_Asbury_Park_Convention_Hall_NJ2.jpg/960px-Paramount_Theatre_Asbury_Park_Convention_Hall_NJ2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.2229,
  "lng": -74.0102,
  "site": "https://www.cityofasburypark.com/",
  "about": "阿斯伯里帕克（Asbury Park）是美国新泽西州蒙茅斯县的一座城市，根据美国人口调查局2000年统计，共有人口16,930人，其中非裔美国人占62.11%、白人占24.77%。市内有阿斯伯里帕克高中等教育。",
  "lang": "zh",
  "page": "阿斯伯里帕克"
 },
 "Ocean Grove, New Jersey": {
  "title": "Ocean Grove, New Jersey",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Ocean_Grove_Welcome_Sign.jpg/960px-Ocean_Grove_Welcome_Sign.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.2118,
  "lng": -74.0069,
  "about": "欧申格罗夫（英语：Ocean Grove）是位于美国新泽西州蒙茅斯县的普查规定居民点。",
  "lang": "zh",
  "page": "歐申格羅夫 (新澤西州)"
 },
 "Jenkinson's Boardwalk": {
  "title": "Jenkinson's Boardwalk",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/2025-08-23_11_26_19_View_south_along_Jenkinson%27s_Boardwalk_at_Parkway_in_Point_Pleasant_Beach%2C_Ocean_County%2C_New_Jersey.jpg/960px-2025-08-23_11_26_19_View_south_along_Jenkinson%27s_Boardwalk_at_Parkway_in_Point_Pleasant_Beach%2C_Ocean_County%2C_New_Jersey.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0937,
  "lng": -74.0366,
  "about": "Jenkinson's Boardwalk (colloquially Jenk's) is a boardwalk in Point Pleasant Beach, New Jersey. It has been owned by the Storino family since 1976. Jenkinson's has a ropes course, four amusement arcades, boardwalk games, an amusement park, a beach, two mini golf courses, and an aquarium.",
  "lang": "en",
  "page": "Jenkinson's Boardwalk"
 },
 "Seaside Heights, New Jersey": {
  "title": "Seaside Heights, New Jersey",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Seaside_Heights_Casino_Pier_with_Hydrus_in_background.jpg/960px-Seaside_Heights_Casino_Pier_with_Hydrus_in_background.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9449,
  "lng": -74.0783,
  "site": "https://www.seaside-heightsnj.org/",
  "about": "锡赛德海茨（英语：Seaside Beach）是位于美国新泽西州海洋县的自治市镇。",
  "lang": "zh",
  "page": "錫賽德海茨 (新澤西州)"
 },
 "Island Beach State Park": {
  "title": "Island Beach State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/2013-08-21_12_34_24_Wetlands_along_Barnegat_Bay_near_the_southern_end_of_Island_Beach_State_Park%2C_New_Jersey.jpg/960px-2013-08-21_12_34_24_Wetlands_along_Barnegat_Bay_near_the_southern_end_of_Island_Beach_State_Park%2C_New_Jersey.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9053,
  "lng": -74.0814,
  "site": "http://www.state.nj.us/dep/parksandforests/parks/island.html",
  "about": "Island Beach State Park is a New Jersey state park located just south of Seaside Park on the Barnegat Peninsula in Berkeley Township, Ocean County, New Jersey, United States. The park is operated and maintained by the New Jersey Division of Parks and Forestry.  Most of the park encompasses the former borough of Island Beach.\nThe park is the largest reserve of undeveloped barrier island in New Jersey and one of the largest in the United States.  The park is divided into two areas.",
  "lang": "en",
  "page": "Island Beach State Park"
 },
 "Barnegat Lighthouse": {
  "title": "Barnegat Lighthouse",
  "img": "https://upload.wikimedia.org/wikipedia/commons/f/f5/NJ_LBI_Lighthouse_04.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.7643,
  "lng": -74.1062,
  "about": "Barnegat Lighthouse (or Barnegat Light, locally nicknamed Old Barney) is a historic lighthouse located in Barnegat Lighthouse State Park on the northern tip of Long Beach Island, in the borough of Barnegat Light, Ocean County, New Jersey, United States, on the south side of Barnegat Inlet.",
  "lang": "en",
  "page": "Barnegat Lighthouse"
 },
 "Six Flags Great Adventure": {
  "title": "Six Flags Great Adventure",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/El_Toro%2C_Kingda_Ka%2C_and_Sky_Ride_in_2023.jpg/960px-El_Toro%2C_Kingda_Ka%2C_and_Sky_Ride_in_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.1375,
  "lng": -74.44,
  "site": "https://www.sixflags.com/greatadventure",
  "about": "六旗大冒险（英语：Six Flags Great Adventure）现全称“六旗——大冒险 & 旅行”，是目前全球最大的综合主题公园之一。六旗大冒险乐园坐落于美国纽泽西州捷克逊镇，占地510英亩，内设十余个不同主题的游览区及数十家不同品牌的餐厅，现为六旗娱乐公司所有。",
  "lang": "zh",
  "page": "六旗大冒险乐园"
 },
 "Allaire Village": {
  "title": "Allaire Village",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Row_Homes.jpg/960px-Row_Homes.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.1586,
  "lng": -74.1289,
  "site": "https://allairevillage.org/",
  "about": "Allaire Village is a living history museum located within New Jersey's Allaire State Park in Wall Township, Monmouth County, New Jersey. The property was initially a Native American ceremonial ground prior to 1650, by 1750 a sawmill had been established on the property by Issac Palmer. The village was later established as a bog iron furnace originally known as Williamsburg Forge 'Monmouth Furnace' was then renamed the Howell Works by Benjamin B. Howell. In 1822, it was then purchased by philanthropist James P.",
  "lang": "en",
  "page": "Allaire Village"
 },
 "Atlantic City Boardwalk": {
  "title": "Atlantic City Boardwalk",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Atlantic_City_Boardwalk_view_south_from_Caesars_Atlantic_City_by_Silveira_Neto_June_24_2012.jpg/960px-Atlantic_City_Boardwalk_view_south_from_Caesars_Atlantic_City_by_Silveira_Neto_June_24_2012.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.3497,
  "lng": -74.4508,
  "about": "The Atlantic City Boardwalk is an oceanfront boardwalk in Atlantic City, New Jersey, United States. Opened in 1870, it is the oldest, longest, and busiest boardwalk in the world.\nThe Atlantic City Boardwalk is 5+1⁄2 to 5+3⁄4 miles (8.9 to 9.3 km) long, the world's longest. The Boardwalk starts at Absecon Inlet in the north and runs along the beach south-west to the city limit 4 mi (6.4 km) away then continues 1+1⁄2 mi (2.4 km) into Ventnor City.",
  "lang": "en",
  "page": "Atlantic City Boardwalk"
 },
 "Steel Pier": {
  "title": "Steel Pier",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Steel_Pier_1910s_edit.jpg/960px-Steel_Pier_1910s_edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.3575,
  "lng": -74.419,
  "site": "http://www.steelpier.com/",
  "about": "钢铁码头（英语：Steel Pier）是一个长1000英尺（300米）的游乐园，建造于美国新泽西州大西洋城的一个码头上，在大西洋城硬石赌场酒店（前身为特朗普泰姬陵赌场）对面的木板路。从1898年开幕，这已成为二十世纪的前七十年美国最受欢迎的娱乐场所之一，加上有音乐会、展览和游乐园。其自称为国家名胜（Showplace of the Nation），高峰时有2,298英尺（700米）长。\n该码头由Catanoso家族拥有，并在钢铁码头合伙有限公司（Steel Pier Associates，LLC）的名下经营。在码头被出售前，Catanosos在之前租用过码头来经营游乐园。钢铁码头继续作为游乐园码头运营，而且是该市最成功以家庭为方向的景点之一。",
  "lang": "zh",
  "page": "鋼鐵碼頭"
 },
 "Borgata": {
  "title": "Borgata",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Borgata_ac.jpg/960px-Borgata_ac.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.3775,
  "lng": -74.4351,
  "site": "http://www.theborgata.com/",
  "about": "Borgata Hotel Casino & Spa is a hotel, casino, and spa in Atlantic City, New Jersey. It is owned by Vici Properties and operated by MGM Resorts International. The casino hotel features 2,798 rooms and is the largest hotel in New Jersey. Borgata opened in July 2003 and is the top-grossing casino in Atlantic City.",
  "lang": "en",
  "page": "Borgata"
 },
 "Absecon Lighthouse": {
  "title": "Absecon Lighthouse",
  "img": "https://upload.wikimedia.org/wikipedia/commons/e/eb/ABSECON_72_500.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.3661,
  "lng": -74.4142,
  "site": "https://abseconlighthouse.org",
  "about": "The Absecon Lighthouse is a coastal lighthouse located in the north end of Atlantic City, New Jersey, overlooking Absecon Inlet.  At 171 feet (52 m) it is the tallest lighthouse in the state of New Jersey and the third-tallest masonry lighthouse in the United States.\nConstruction on Absecon Lighthouse began in 1854, with the light first lit on January 15, 1857. The lighthouse was deactivated in 1933 and, although the light still shines every night, it is no longer an active navigational aid.",
  "lang": "en",
  "page": "Absecon Lighthouse"
 },
 "Tanger Outlets Atlantic City": {
  "title": "Tanger Outlets Atlantic City",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Tanger_Outlets_The_Walk.jpg/960px-Tanger_Outlets_The_Walk.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.361,
  "lng": -74.437,
  "site": "http://www.acoutlets.com/",
  "about": "Tanger Outlets Atlantic City, formerly known as The Walk, is a 109-store open-air outlet mall in Atlantic City, New Jersey. It is the only outlet mall in Atlantic County. The mall opened in August 2003 and spans 3 city blocks, featuring a unique layout in outlet mall construction.",
  "lang": "en",
  "page": "Tanger Outlets Atlantic City"
 },
 "Lucy the Elephant": {
  "title": "Lucy the Elephant",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/2025-04-28_12_38_15_Right_and_front_side_of_Lucy_the_Elephant_in_Margate_City%2C_Atlantic_County%2C_New_Jersey.jpg/960px-2025-04-28_12_38_15_Right_and_front_side_of_Lucy_the_Elephant_in_Margate_City%2C_Atlantic_County%2C_New_Jersey.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.3206,
  "lng": -74.5119,
  "about": "大象露西（英语：Lucy the Elephant）是一座六层高的大象外形的新颖建筑，用木材和锡板构成，由詹姆斯·V·拉夫尔提在1881年于美国新泽西州的大西洋城以南约5英里（8公里）的马盖特城上建成的。露西最初被命名为“大象杂货店”（Elephant Bazaar），其宗旨是促进房地产销售并吸引游客。今天，露西是美国现存最古老的路边旅游景点。",
  "lang": "zh",
  "page": "大象露西"
 },
 "Ocean City, New Jersey": {
  "title": "Ocean City, New Jersey",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Ocean_City_NJ_beach_looking_south_from_Music_Pier.jpeg/960px-Ocean_City_NJ_beach_looking_south_from_Music_Pier.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2695,
  "lng": -74.5998,
  "site": "https://www.ocnj.us/",
  "about": "大洋城（英语：Ocean City）是一个位于美国新泽西州开普梅县的城市。",
  "lang": "zh",
  "page": "大洋城 (新澤西州)"
 },
 "Storybook Land": {
  "title": "Storybook Land",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/StorybookLand.jpg/960px-StorybookLand.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.4236,
  "lng": -74.5918,
  "site": "http://www.storybookland.com",
  "about": "Storybook Land is a 20-acre (8.1 ha) family amusement park located in Egg Harbor Township, in the U.S. state of New Jersey. Opened in 1955 by John and Esther Fricano, Storybook Land is located on U.S. Route 322 (Black Horse Pike), about 2 miles (3.2 km) west of exit 37 on the Garden State Parkway. The park is themed after many storybook characters such as Mother Goose, the Three Little Pigs, and Snow White.",
  "lang": "en",
  "page": "Storybook Land"
 },
 "Batsto Village, New Jersey": {
  "title": "Batsto Village, New Jersey",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/MansionBatstoNJ.jpg/960px-MansionBatstoNJ.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.6417,
  "lng": -74.6478,
  "about": "巴茨托（英语：Batsto）是位于美国新泽西州伯灵顿县的非建制地区。",
  "lang": "zh",
  "page": "巴茨托 (新澤西州)"
 },
 "Cape May Historic District": {
  "title": "Cape May Historic District",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Stockton_Place_Guerny_CMHD.jpg/960px-Stockton_Place_Guerny_CMHD.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.94,
  "lng": -74.9128,
  "about": "The Cape May Historic District is an area of 380 acres (1.5 km2) with over 600 buildings in the resort town of Cape May, Cape May County, New Jersey.  The city claims to be America's first seaside resort and has numerous buildings in the Late Victorian style, including the Eclectic, Stick, and Shingle styles, as well as the later Bungalow style, many with gingerbread trim.",
  "lang": "en",
  "page": "Cape May Historic District"
 },
 "Cape May Lighthouse": {
  "title": "Cape May Lighthouse",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Cape_May_Lighthouse_in_Cape_May%2C_New_Jersey%2C_USA.jpg/960px-Cape_May_Lighthouse_in_Cape_May%2C_New_Jersey%2C_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.933,
  "lng": -74.9604,
  "about": "The Cape May Lighthouse is a lighthouse located in the U.S. state of New Jersey at the tip of Cape May, in Lower Township's Cape May Point State Park. It was built in 1859 under the supervision of  U.S. Army engineer William F. Raynolds, was automated in 1946, and continues operation to this day.\nCape May Lighthouse is the third fully documented lighthouse to be built at Cape May Point.  The first was built in 1823 and the second in 1847.",
  "lang": "en",
  "page": "Cape May Lighthouse"
 },
 "Sunset Beach (New Jersey)": {
  "title": "Sunset Beach (New Jersey)",
  "img": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Cape_may.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 38.9444,
  "lng": -74.9705,
  "about": "Sunset Beach is a beach located on the Cape May Peninsula, in Lower Township, New Jersey, near Cape May Point,  along the Delaware Bay, in the U.S. state of New Jersey. It is a local tourist attraction due in part to its proximity to the SS Atlantus, also known as the Concrete Ship, and the Cape May Lighthouse.",
  "lang": "en",
  "page": "Sunset Beach (New Jersey)"
 },
 "Morey's Piers": {
  "title": "Morey's Piers",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Great_White.JPG/960px-Great_White.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9856,
  "lng": -74.8093,
  "site": "http://www.moreyspiers.com/",
  "about": "Morey's Piers & Beachfront Waterparks is a seaside amusement park located on The Wildwoods' boardwalk in Wildwood and North Wildwood, New Jersey. The park has been family owned and operated since 1969 and was run by second generation Morey Brothers, Will and Jack. Morey's Piers has more than 100 rides and attractions across its three amusement piers and two beachfront waterparks.",
  "lang": "en",
  "page": "Morey's Piers"
 },
 "Cape May County Park & Zoo": {
  "title": "Cape May County Park & Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Cape_May_County_Park_%26_Zoo_sign.jpg/960px-Cape_May_County_Park_%26_Zoo_sign.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.1025,
  "lng": -74.8154,
  "site": "https://www.capemaycountynj.gov/1008/Park-Zoo",
  "about": "The Cape May County Park & Zoo in the Cape May Court House section of Middle Township, New Jersey, provides free year-round admission to a collection of more than 550 animals representing 250 species in 85 acres (34 ha) of exhibits. The zoo is located at 707 U.S. Route 9 North, in the center of Cape May County's Central Park. Together, the zoo and the park cover about 220 acres (89 ha). The zoo began operation in 1978.",
  "lang": "en",
  "page": "Cape May County Park & Zoo"
 },
 "Cape May–Lewes Ferry": {
  "title": "Cape May–Lewes Ferry",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/MV_Delaware_DEE1.jpg/960px-MV_Delaware_DEE1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8776,
  "lng": -75.0623,
  "site": "http://www.cmlf.com/",
  "about": "The Cape May–Lewes Ferry is a ferry system on the East Coast of the United States that traverses a 17-mile (27 km) crossing of the Delaware Bay connecting North Cape May, New Jersey with Lewes, Delaware. The ferry constitutes a portion of U.S. Route 9 and is the final crossing of the Delaware River-Delaware Bay waterway before it meets the Atlantic Ocean. It is one of only two year-round direct crossings between Delaware and New Jersey, the other being the Delaware Memorial Bridge.",
  "lang": "en",
  "page": "Cape May–Lewes Ferry"
 },
 "Historic Cold Spring Village": {
  "title": "Historic Cold Spring Village",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Historic_Cold_Spring_Village%2C_NJ_-_entrance.jpg/960px-Historic_Cold_Spring_Village%2C_NJ_-_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://hcsv.org/",
  "about": "Historic Cold Spring Village is a non-profit living history museum in the Cold Spring section of Lower Township in Cape May County, New Jersey. The village was listed as the Historic Cold Spring Village Historic District on the New Jersey Register of Historic Places on September 27, 2016.\nThe Village consists of 27 historic buildings relocated from around Cape May County, several of which are listed on the National Register of Historic Places.",
  "lang": "en",
  "page": "Historic Cold Spring Village"
 },
 "Naval Air Station Wildwood Aviation Museum": {
  "title": "Naval Air Station Wildwood Aviation Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/NAS_Wildwood_Hangar_1_NRHP.jpg/960px-NAS_Wildwood_Hangar_1_NRHP.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.0051,
  "lng": -74.9097,
  "site": "http://usnasw.org/",
  "about": "The Naval Air Station Wildwood Aviation Museum is an aviation museum located at the Cape May Airport in Lower Township, in Cape May County, New Jersey, United States.",
  "lang": "en",
  "page": "Naval Air Station Wildwood Aviation Museum"
 },
 "Independence Hall": {
  "title": "Independence Hall",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Independence_Hall.jpg/960px-Independence_Hall.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9489,
  "lng": -75.15,
  "site": "https://www.nps.gov/inde/planyourvisit/independencehall.htm",
  "about": "美国独立纪念馆（又称独立厅，英语：Independence Hall）是位于美国宾夕法尼亚州费城的一栋乔治风格的红砖建筑物。美国国家历史地标。建于1732年到1753年之间，由埃德蒙·伍利和安德鲁·汉密尔顿设计，伍利主持修建。该建筑最高处距地面41m（135ft）。该建筑初由宾夕法尼亚殖民议会批准修建，作为宾夕法尼亚殖民当局的州议会的议场。另外两座小型建筑毗邻独立纪念馆：东侧的旧城厅（Old City Hall）和西侧的国会厅。1776年7月4日，来自英国殖民下的北美十三州的代表在这里签署了由托马斯·杰斐逊撰稿的美国独立宣言。1787年，美国宪法也在此地制定。在1790年到1800年费城作为美国首都的这段期间，该建筑是美国国会的所在地。\n1979年，被联合国教科文组织登录为世界文化遗产。今天也是美国独立国家历史公园的一部分。",
  "lang": "zh",
  "page": "美國獨立紀念館"
 },
 "Liberty Bell": {
  "title": "Liberty Bell",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Liberty_Bell_2017a.jpg/960px-Liberty_Bell_2017a.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9494,
  "lng": -75.1503,
  "site": "https://www.nps.gov/inde/learn/historyculture/stories-libertybell.htm",
  "about": "自由钟（英语：Liberty Bell），又称独立钟，过去称为州议会大厦钟（英语：State House Bell）或旧州议会大厦钟（英语：Old State House Bell），是美国独立的标志性象征，位于美国宾夕法尼亚州费城，象征着自由和公正。\n自由钟曾放置在宾夕法尼亚州议会大厦（现更名为美国独立纪念馆）的钟楼上，今天的钟陈列于街对面的自由钟中心，大钟是1752年由伦敦莱斯特和帕克公司（后被称为白教堂钟铸造厂）受宾夕法尼亚省议会委托制作，并且铸有“直到各方土地上所有的居民均宣告自由。”的字样，这段文字出自《圣经》的《旧约·利未记》25:10，大钟在抵达费城后第一次敲响，并由当地工人约翰·帕斯和约翰·斯托两次重铸，他们的姓氏也出现在大钟上。早年，大钟被用来召集立法者参加立法会议，并提醒公民注意会议时间和公告。\n传统上，人们认为大钟是在1776年7月8日，大陆会议的代表约翰·尼克松上校宣读《独立宣言》前敲响此钟来召集费城的市民而出名，但历史学家对此存有疑问，因为当时悬挂该钟的议会大厦尖塔存在严重的结构问题。",
  "lang": "zh",
  "page": "自由钟"
 },
 "Museum of the American Revolution": {
  "title": "Museum of the American Revolution",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Museum_of_the_American_Revolution_%2853590618560%29.jpg/960px-Museum_of_the_American_Revolution_%2853590618560%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9484,
  "lng": -75.1458,
  "site": "https://www.amrevmuseum.org/",
  "about": "美国革命博物馆（Museum of the American Revolution）是位于美国宾夕法尼亚州费城的一座博物馆，该博物馆主要展出与美国革命有关的内容。",
  "lang": "zh",
  "page": "美国革命博物馆"
 },
 "National Constitution Center": {
  "title": "National Constitution Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/National_Constitution_Center_-_2_%2853586570586%29.jpg/960px-National_Constitution_Center_-_2_%2853586570586%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9536,
  "lng": -75.1491,
  "site": "http://constitutioncenter.org",
  "about": "国家宪法中心（英语：National Constitution Center）位于美国宾夕法尼亚州费城，是美国一个以美国宪法历史为主题的博物馆。1988年开始建造，2000年9月17日奠基，2003年7月4日建成\n。不过该博物馆内并没有宪法原件，宪法原件存放在华盛顿哥伦比亚特区的国家档案馆大楼。",
  "lang": "zh",
  "page": "國家憲法中心"
 },
 "Franklin Court": {
  "title": "Franklin Court",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Independence_National_Historical_Park-064.jpg/960px-Independence_National_Historical_Park-064.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://www.nps.gov/inde/learn/historyculture/places-franklincourt.htm",
  "about": "Franklin Court is a complex of museums, structures, and historic sites within Independence National Historical Park in Philadelphia, Pennsylvania. It is located at the site which American printer, scientist, diplomat, and statesman Benjamin Franklin had his Philadelphia residence from 1763 to his death in 1790.\nThe complex was designed by the firm Venturi and Rauch, and opened in 1976 as part of the United States Bicentennial celebration.",
  "lang": "en",
  "page": "Franklin Court"
 },
 "Christ Church Burial Ground": {
  "title": "Christ Church Burial Ground",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Grabst%C3%A4tte_Franklin.jpg/960px-Grabst%C3%A4tte_Franklin.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9519,
  "lng": -75.1486,
  "site": "http://www.christchurchphila.org/about-the-burial-grounds/",
  "about": "基督堂公墓（英语：Christ Church Burial Ground）是美国费城一处重要的早期公墓。本杰明·富兰克林和他的事实婚姻配偶德博拉安葬于此。美国独立宣言的另外四位签署人也埋葬于此：本杰明·拉许、法兰西斯·霍普金斯、约瑟夫·希维斯和乔治·罗斯。还有两位签署人安葬在不远处的基督堂内。\n这个公墓属于基督堂，这是一座圣公会教堂，创建于1695年，包括乔治·华盛顿在内的许多著名美国革命领袖都曾在此礼拜。公墓位于第五街和拱门街，游客中心和国家宪法中心对面。公墓开辟于1719年，现在仍在使用中。每年有10万游客访问，许多人在富兰克林墓上留下零钞。",
  "lang": "zh",
  "page": "基督堂公墓"
 },
 "Elfreth's Alley": {
  "title": "Elfreth's Alley",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Elfreth%27s_Alley_%2853572700168%29.jpg/960px-Elfreth%27s_Alley_%2853572700168%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9528,
  "lng": -75.1425,
  "site": "http://www.elfrethsalley.org",
  "about": "Elfreth's Alley is a historic street in the Old City neighborhood of Philadelphia, dating back to 1703. The street has 32 houses, built between 1703 and 1836. The Elfreth's Alley Museum is located at #124 and 126. The alley, a National Historic Landmark District, runs from North Front to North 2nd streets, paralleling Arch and Quarry streets.",
  "lang": "en",
  "page": "Elfreth's Alley"
 },
 "Betsy Ross House": {
  "title": "Betsy Ross House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Betsy_Ross_House_%2853572939795%29.jpg/960px-Betsy_Ross_House_%2853572939795%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9522,
  "lng": -75.1446,
  "site": "http://historicphiladelphia.org/betsy-ross-house",
  "about": "The Betsy Ross House is a landmark in Philadelphia. It is purported to be the site where the upholsterer and flag-maker Betsy Ross (1752–1836) lived when she is said to have sewed the first American flag.",
  "lang": "en",
  "page": "Betsy Ross House"
 },
 "Carpenters' Hall": {
  "title": "Carpenters' Hall",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Carpenters%27_Hall%2C_Philadelphia%2C_U.S.%2C_May_2015.jpg/960px-Carpenters%27_Hall%2C_Philadelphia%2C_U.S.%2C_May_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9481,
  "lng": -75.1472,
  "site": "https://www.carpentershall.org/",
  "about": "木匠厅（Carpenters' Hall）是一座两层砖砌建筑，位于美国宾夕法尼亚州费城老城区的栗树街（Chestnut Street），是美国早期历史上的一个重要的会议厅。",
  "lang": "zh",
  "page": "木匠厅"
 },
 "Philadelphia Mint": {
  "title": "Philadelphia Mint",
  "img": "",
  "lat": 39.9536,
  "lng": -75.1474,
  "site": "https://www.usmint.gov/about/tours-and-locations/philadelphia",
  "about": "费城铸币局（英语：Philadelphia Mint）是美国铸币局在费城的分部。在1792年铸币法案立法后，美国政府创立了美国铸币局，而费城是当时美国的首都，因此在那建第一所的薄铸币厂。",
  "lang": "zh",
  "page": "费城铸币局"
 },
 "Franklin Square (Philadelphia)": {
  "title": "Franklin Square (Philadelphia)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/2013_Franklin_Square_Fountain.jpg/960px-2013_Franklin_Square_Fountain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9555,
  "lng": -75.1508,
  "about": "Franklin Square is one of the five original open-space parks planned by William Penn when he laid out the city of Philadelphia, Pennsylvania, in 1682. It is located in the Center City area, between North 6th and 7th streets, and between Race Street and the Vine Street Expressway (I-676). \nPenn included this piece of green space in his original city plan as one of five squares, although the park was slow to develop because it was a marshy land.",
  "lang": "en",
  "page": "Franklin Square (Philadelphia)"
 },
 "Chinatown, Philadelphia": {
  "title": "Chinatown, Philadelphia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Friendship_Gate_Chinatown_Philadelphia_from_east.jpg/960px-Friendship_Gate_Chinatown_Philadelphia_from_east.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9535,
  "lng": -75.1563,
  "about": "费城华埠（Chinatown）是费城的唐人街。 费城华埠发展会（Philadelphia Chinatown Development Corporation, PCDC）成立于1968年，致力于推动华埠的发展与保护。美华社（ChineseinUS） （页面存档备份，存于互联网档案馆）作为一家专注于华人社区新闻和公民参与的媒体机构，积极报道华埠相关事务，并促进华人社区与美国主流社会的交流。\n19世纪粤移民创造洗衣店和饭店。 1968年费城华埠发展会开设。因为费城华埠发展会开设了，所以社会团体组长和公司组长有打更权。",
  "lang": "zh",
  "page": "费城华埠"
 },
 "Reading Terminal Market": {
  "title": "Reading Terminal Market",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Reading_Terminal_Market_%2853587020195%29.jpg/960px-Reading_Terminal_Market_%2853587020195%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9534,
  "lng": -75.159,
  "about": "Reading Terminal Market is an enclosed public market located at 12th and Arch Streets in Center City Philadelphia, Pennsylvania. It opened originally in 1893 under the elevated train shed of the Reading Railroad Company after the city of Philadelphia advocated to move public markets from the streets into indoor facilities for both safety and sanitary reasons.",
  "lang": "en",
  "page": "Reading Terminal Market"
 },
 "Philadelphia City Hall": {
  "title": "Philadelphia City Hall",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Philadelphia_city_hall.jpg/960px-Philadelphia_city_hall.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9524,
  "lng": -75.1636,
  "site": "http://www.phila.gov/virtualch/",
  "about": "费城市政厅（英语：Philadelphia City Hall），位于美国宾夕法尼亚州的费城的宾州广场，是费城市政厅和费城市长办公室的所在地.，它也是一个法院，作为宾夕法尼亚州第一司法区的所在地，并设有费城县普通法院的民事审判和法院部门。\n费城市政厅建于1901年，有9层，楼高167米（548英尺），由砖、白色大理石和石灰石建成，是世界上最大的独立式砖石建筑，其顶上有费城建立者威廉·佩恩的雕像。建成后曾成为世界最高摩天大楼，7年后（1908年）被胜家大楼取代，但在1987年前仍然是费城最高建筑物。现为世界最高的砌体建筑，费城第16高的建筑，1976年，费城市政厅被指定为美国国家历史地标之一，2006年，市政厅被美国土木工程师协会命名为国家历史土木工程地标。",
  "lang": "zh",
  "page": "費城市政廳"
 },
 "Love Park": {
  "title": "Love Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Love_Statue%2C_Philadelphia.jpg/960px-Love_Statue%2C_Philadelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9542,
  "lng": -75.1657,
  "about": "Love Park, officially known as John F. Kennedy Plaza since 1967, is a public park located in Center City, Philadelphia, Pennsylvania, United States. The park is across from the Philadelphia City Hall and serves as a visual terminus for the Benjamin Franklin Parkway. The park is nicknamed Love Park for its reproduction of Robert Indiana's 1970 LOVE sculpture which overlooks the plaza, one of three located in Philadelphia.",
  "lang": "en",
  "page": "Love Park"
 },
 "Masonic Temple (Philadelphia, Pennsylvania)": {
  "title": "Masonic Temple (Philadelphia, Pennsylvania)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Masonic_Temple_in_Philadelphia.jpg/960px-Masonic_Temple_in_Philadelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9536,
  "lng": -75.1631,
  "about": "费城共济会会所（Masonic Temple）建于1873年，位于费城北宽街（North Broad Street）1号，费城市政厅对面，为共济会宾夕法尼亚总会所在地。每年有成千上万的游客前来参观这座华丽的建筑。",
  "lang": "zh",
  "page": "费城共济会会所"
 },
 "Rittenhouse Square": {
  "title": "Rittenhouse Square",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Rittenhouse_Square_-_autumn_-_IMG_6570.JPG/960px-Rittenhouse_Square_-_autumn_-_IMG_6570.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9495,
  "lng": -75.1719,
  "site": "http://friendsofrittenhouse.org/",
  "about": "里滕豪斯广场（Rittenhouse Square）是17世纪后期威廉·佩恩和托马斯·霍姆在费城市中心规划的五个开放空间公园之一。它在核桃街切断19街。公园的边界为：东为18街，北为核桃街，里滕豪斯广场西（南北向界限街）和里滕豪斯广场南（东 - 西界限街）。",
  "lang": "zh",
  "page": "里滕豪斯广场"
 },
 "Philadelphia Museum of Art": {
  "title": "Philadelphia Museum of Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/PhiladelphiaMuseumOfArt2017.jpg/960px-PhiladelphiaMuseumOfArt2017.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.966,
  "lng": -75.181,
  "site": "https://www.philamuseum.org/",
  "about": "费城艺术博物馆（英语：Philadelphia Museum of Art）是美国最大的美术馆之一，位于费城本杰明·富兰克林公园大道的西端。该博物馆成立于1876年，以配合同年举行的美国首届世界博览会，更有纪念美国百年诞辰的重大意义。建筑为新古典主义风格。建馆之初的宗旨则参考了位于英国伦敦的南肯辛顿博物馆（现在的维多利亚和阿尔伯特博物馆）。1877年5月10日正式向公众开放。",
  "lang": "zh",
  "page": "费城艺术博物馆"
 },
 "Rocky Steps": {
  "title": "Rocky Steps",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Philadelphia_Museum_of_Art_Pennsylvania_USA.jpg/960px-Philadelphia_Museum_of_Art_Pennsylvania_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9649,
  "lng": -75.1802,
  "about": "洛奇阶梯（英语：Rocky Steps），美国费城艺术博物馆前的72级阶梯，为1976年的电影《洛奇》中洛奇（史泰龙 饰）在出赛前跑到梯级顶振臂高呼的场景，此举经常被游客所仿效，意味着弱者遇到挑战时必胜的决心。《洛奇3》拍摄时曾短暂将洛奇的铜像放置在梯级顶，现已迁往梯级底的右方，此铜像亦是游客打卡的热点。",
  "lang": "zh",
  "page": "洛奇階梯"
 },
 "Franklin Institute": {
  "title": "Franklin Institute",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Franklin_Institute_%2853574514629%29.jpg/960px-Franklin_Institute_%2853574514629%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.fi.edu/",
  "about": "富兰克林研究所（英语：Franklin Institute）是位于美国费城的一个科学博物馆和科学教育研究中心。富兰克林研究所的名称来自于美国科学家、政治家本杰明·富兰克林。富兰克林研究所成立于1824年，是美国历史最悠久的科学教育和发展机构之一。",
  "lang": "zh",
  "page": "富蘭克林研究所"
 },
 "Academy of Natural Sciences of Drexel University": {
  "title": "Academy of Natural Sciences of Drexel University",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/The_Academy_of_Natural_Sciences_of_Drexel_University_%2853574189186%29.jpg/960px-The_Academy_of_Natural_Sciences_of_Drexel_University_%2853574189186%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.957,
  "lng": -75.1714,
  "site": "https://ansp.org/",
  "about": "The Academy of Natural Sciences of Drexel University is the oldest natural science research institution in the Americas. Formerly the Academy of Natural Sciences of Philadelphia, it was founded in 1812, by many of the leading naturalists of the young American republic with an expressed mission of \"the encouragement and cultivation of the sciences\".",
  "lang": "en",
  "page": "Academy of Natural Sciences of Drexel University"
 },
 "Barnes Foundation": {
  "title": "Barnes Foundation",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Barnes_Foundation_%2853574516274%29.jpg/960px-Barnes_Foundation_%2853574516274%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9605,
  "lng": -75.1727,
  "site": "https://www.barnesfoundation.org/",
  "about": "巴恩斯基金会（英语：Barnes Foundation）是美国的一个艺术教育机构和园艺机构，位于宾西法尼亚州费城市中心，由阿尔伯特·C·巴恩斯创办。现在巴恩斯基金会收藏有约2500多件美术品，其中包括800多幅画作，估价越250亿美元。巴恩斯基金会主要收藏印象派和现代主义的美术作品，包括众多欧美顶尖美术家的大作。巴恩斯基金会也收藏古代文化的艺术品。",
  "lang": "zh",
  "page": "巴恩斯基金會"
 },
 "Rodin Museum": {
  "title": "Rodin Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Rodin_Museum_-_Philadelphia_%2853574398988%29.jpg/960px-Rodin_Museum_-_Philadelphia_%2853574398988%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.962,
  "lng": -75.174,
  "site": "http://www.rodinmuseum.org/",
  "about": "罗丹博物馆（Rodin Museum）是位于美国宾夕法尼亚州费城的一座博物馆。罗丹博物馆是巴黎以外收藏雕塑家奥古斯特·罗丹数量最多的博物馆。",
  "lang": "zh",
  "page": "羅丹博物館"
 },
 "Eastern State Penitentiary": {
  "title": "Eastern State Penitentiary",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Eastern_State_Penitentiary%2C_Philadelphia%2C_Pennsylvania_LCCN2011632222.tif/lossy-page1-960px-Eastern_State_Penitentiary%2C_Philadelphia%2C_Pennsylvania_LCCN2011632222.tif.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9683,
  "lng": -75.1725,
  "site": "http://www.easternstate.org/",
  "about": "东州教养所（英语：Eastern State Penitentiary），是美国的一所监狱，位于宾夕法尼亚州的费城，现已停用。监狱建于1829年，建筑风格为哥特式城堡。监狱刚刚建成时，曾是规模最大、造价最高的公共建筑，并成为世界上三百余所监狱的样板。1966年10月15日，东州监狱获选进入美国国家史迹名录。1971年，监狱关闭。1994年，监狱整修后重新开放为观光景点。",
  "lang": "zh",
  "page": "东州教养所"
 },
 "Boathouse Row": {
  "title": "Boathouse Row",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Boathouse_Row-wide.JPG/960px-Boathouse_Row-wide.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9696,
  "lng": -75.1875,
  "about": "Boathouse Row is row of fifteen boathouses on the east bank of the Schuylkill River in Philadelphia, Pennsylvania, housing social and rowing clubs and their racing shells. A historic site just north of the Fairmount Water Works and the Philadelphia Museum of Art, each of the boathouses has its own history, and all have addresses on both Boathouse Row and Kelly Drive, named after Philadelphia oarsman John B. Kelly Jr.",
  "lang": "en",
  "page": "Boathouse Row"
 },
 "Please Touch Museum": {
  "title": "Please Touch Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/MemorialHallPhila03.jpg/960px-MemorialHallPhila03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9795,
  "lng": -75.2092,
  "site": "https://www.pleasetouchmuseum.org/",
  "about": "The Please Touch Museum is a children's museum located in the Centennial District of Philadelphia, Pennsylvania, United States.  The museum focuses on teaching children through interactive exhibits and special events, mostly aimed at children seven years old and younger.",
  "lang": "en",
  "page": "Please Touch Museum"
 },
 "Philadelphia Zoo": {
  "title": "Philadelphia Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Philadelphia_Zoo_Welcome_Gate_2832px.jpg/960px-Philadelphia_Zoo_Welcome_Gate_2832px.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9725,
  "lng": -75.1967,
  "site": "http://www.philadelphiazoo.org",
  "about": "费城动物园（Philadelphia Zoo）是美国费城百年纪念区（Centennial District）、斯库尔基尔河西岸的一座动物园，是美国第一个真正意义上的动物园。",
  "lang": "zh",
  "page": "费城动物园"
 },
 "Shofuso Japanese House and Garden": {
  "title": "Shofuso Japanese House and Garden",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Shofuso_Spring.jpg/960px-Shofuso_Spring.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9814,
  "lng": -75.213,
  "about": "Shofuso (Japanese: 松風荘, lit. 'pine breeze villa'), also known as Japanese House and Garden, is a 17th century-style Japanese house and garden in Philadelphia, Pennsylvania, United States. It was originally exhibited at the Museum of Modern Art (MoMA) in New York in 1954, designed by the famed modernist Japanese architect Junzō Yoshimura. In 1958 it was relocated to Philadelphia's West Fairmount Park on the site of the Centennial Exposition of 1876.",
  "lang": "en",
  "page": "Shofuso Japanese House and Garden"
 },
 "University of Pennsylvania": {
  "title": "University of Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/UPenn_shield_with_banner.svg/960px-UPenn_shield_with_banner.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9519,
  "lng": -75.1936,
  "site": "https://upenn.edu",
  "about": "宾夕法尼亚大学（英语：University of Pennsylvania），简称宾大或宾州大学（Penn或UPenn），是一所位于美国宾夕法尼亚州费城的世界著名私立研究型大学。宾大是享誉国际的常春藤盟校之一，美洲大学协会的12所创始校之一，全球大学校长论坛成员。宾大创建于1740年，是美国第五古老的高等教育机构，也是美国第一所从事科学技术和人文教育的现代高等学校。该校的创建者是美利坚合众国著名开国元勋之一的本杰明·富兰克林。\n宾夕法尼亚大学在商学、工程、医学、建筑、法学、艺术、人文、社会科学和教育学等诸多学科中处于世界领先地位。学校拥有约4,500名教授，近10,000名全日制大学生与10,000多名研究生。2006年学校获得的科研经费达到6千6百多万美元，从事研究的人员包括约4,200名教职工，870名博士后，3,800名研究生与5,400多名技术人员。同时，学校每年的建设投入达到4亿美元以上，在常春藤盟校中名列前茅。\n宾夕法尼亚大学自成立以来共有36位校友、教职工及研究人员获得过诺贝尔奖。校友、教职工及研究人员中还包括了8位独立宣言的签署人、7位美国宪法的签署人、3位美国总统、46位州长以及9位外国国家元首。",
  "lang": "zh",
  "page": "宾夕法尼亚大学"
 },
 "Penn Museum": {
  "title": "Penn Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Penn_Museum_-_UPenn_%2853590175396%29.jpg/960px-Penn_Museum_-_UPenn_%2853590175396%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.949,
  "lng": -75.1911,
  "site": "http://www.penn.museum",
  "about": "宾夕法尼亚大学考古学与人类学博物馆（英语：University of Pennsylvania Museum of Archaeology and Anthropology，常称Penn State Museum），或称宾夕法尼亚大学考古与人类学博物馆、宾夕法尼亚大学博物馆，简称宾大博物馆、宾博，美国宾夕法尼亚大学所属的一所大型考古学与人类学博物馆，坐落在费城大学城宾大校园内。宾大博物馆是一座综合类博物馆，馆藏文物约100万件，主要展出来自希腊、罗马及亚洲、非洲、美洲的文物。",
  "lang": "zh",
  "page": "宾夕法尼亚大学考古学与人类学博物馆"
 },
 "Mütter Museum": {
  "title": "Mütter Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/The_Mutter_Museum_%2853586792843%29.jpg/960px-The_Mutter_Museum_%2853586792843%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9533,
  "lng": -75.1767,
  "site": "http://muttermuseum.org/",
  "about": "马特博物馆（英语：Mütter Museum）是美国费城的一家医学博物馆。隶属于费城医学院。",
  "lang": "zh",
  "page": "马特博物馆"
 },
 "Philadelphia's Magic Gardens": {
  "title": "Philadelphia's Magic Gardens",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Magic_Garden-Philadelphia.jpg/960px-Magic_Garden-Philadelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9428,
  "lng": -75.1593,
  "site": "http://www.phillymagicgardens.org/",
  "about": "Philadelphia's Magic Gardens is a non-profit organization, folk art environment, and gallery space on South Street in Philadelphia, Pennsylvania. It is the largest work created by mosaic artist Isaiah Zagar. The Magic Gardens spans three city lots, and includes indoor galleries and a large outdoor labyrinth. The mosaics are made up of everything from kitchen tiles and mirror shards to bike wheels, Latin-American art, and china plates.",
  "lang": "en",
  "page": "Philadelphia's Magic Gardens"
 },
 "Italian Market, Philadelphia": {
  "title": "Italian Market, Philadelphia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Phila-dibrunobros.jpg/960px-Phila-dibrunobros.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.939,
  "lng": -75.1578,
  "site": "http://www.italianmarketphilly.org/",
  "about": "The Italian Market is the popular name for the South 9th Street Curb Market, an area of South Philadelphia featuring awning covered sidewalks, curb carts, grocery shops, cafes, restaurants, bakeries, cheese shops, butcher shops, etc., many with an Italian influence.",
  "lang": "en",
  "page": "Italian Market, Philadelphia"
 },
 "Pat's King of Steaks": {
  "title": "Pat's King of Steaks",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Philly041907-002-PatsKingofSteaks.jpg/960px-Philly041907-002-PatsKingofSteaks.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9332,
  "lng": -75.1592,
  "site": "http://www.patskingofsteaks.com/",
  "about": "Pat's King of Steaks (also known as Pat's Steaks) is a restaurant that specializes in cheesesteaks. It is located at the intersection of South 9th Street, Wharton Street and East Passyunk Avenue in the Passyunk Square section of South Philadelphia, directly across the street from rival Geno's Steaks.\nIt was founded in 1930 by Italian American brothers Pat and Harry Olivieri, who are credited with the invention of the cheesesteak.",
  "lang": "en",
  "page": "Pat's King of Steaks"
 },
 "Penn's Landing": {
  "title": "Penn's Landing",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Penn%27s_Landing_%2853572824144%29.jpg/960px-Penn%27s_Landing_%2853572824144%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9458,
  "lng": -75.1411,
  "about": "Penn's Landing is a waterfront area of Center City Philadelphia, Pennsylvania, situated along the Delaware River. Its name commemorates the landing of William Penn, the founder of Pennsylvania, in 1682. The actual landing site is farther south, in Chester. The city of Philadelphia purchased the right to use the name.",
  "lang": "en",
  "page": "Penn's Landing"
 },
 "Independence Seaport Museum": {
  "title": "Independence Seaport Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Seaport_museum_penns_landing.jpg/960px-Seaport_museum_penns_landing.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9463,
  "lng": -75.1402,
  "site": "http://www.phillyseaport.org",
  "about": "The Independence Seaport Museum (formerly the Philadelphia Maritime Museum) was founded in 1961 and is located in the Penn's Landing complex along the Delaware River in Philadelphia, Pennsylvania. The collections at the Independence Seaport Museum document maritime history and culture along the Delaware River. At the museum are two National Historic Landmark ships and the J. Welles Henderson Archives and Library.",
  "lang": "en",
  "page": "Independence Seaport Museum"
 },
 "Adventure Aquarium": {
  "title": "Adventure Aquarium",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Adventure_Aquarium_%2853572702368%29.jpg/960px-Adventure_Aquarium_%2853572702368%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.945,
  "lng": -75.131,
  "site": "https://www.adventureaquarium.com/",
  "about": "The Adventure Aquarium, formerly the Thomas H. Kean New Jersey State Aquarium, is a for-profit educational entertainment attraction operated in Camden, New Jersey on the Delaware River Camden Waterfront by Herschend. Originally opened in 1992, the facility re-opened in its current form on May 25, 2005 featuring about 8,000 animals living in varied forms of semi-aquatic, freshwater, and marine habitats.",
  "lang": "en",
  "page": "Adventure Aquarium"
 },
 "USS New Jersey (BB-62)": {
  "title": "USS New Jersey (BB-62)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/New_Jersey_Sails.jpg/960px-New_Jersey_Sails.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9392,
  "lng": -75.1328,
  "site": "https://www.battleshipnewjersey.org/",
  "about": "“新泽西”号战列舰（英语：USS New Jersey，舷号BB-62）是一艘隶属于美国海军的战列舰，为衣阿华级战列舰的二号舰。该舰是美军第二艘以新泽西州为名的军舰。水兵们常亲昵地称她为“大J”（Big J）。在四艘建成服役的衣阿华级战列舰中，“新泽西”号获得的战斗之星数量居首；她亦是越南战争期间美军唯一投入实战提供舰炮火力支援的战列舰。\n二战期间，“新泽西”号曾炮击关岛与冲绳的军事目标，并护卫进攻马绍尔群岛的航空母舰。朝鲜战争时期，该舰参与了对朝鲜沿岸的袭击作战，战后随即退役并编入美国海军预备舰队，即俗称的“封存舰队”。1968年该舰曾短暂重新服役，赴越南支援美军作战，次年再度封存。至1980年代，为配合“六百舰队”计划，“新泽西”号接受了导弹化现代化改装并重新入列。1983年，该舰参与了美国在黎巴嫩内战中的介入作战。\n“新泽西”号于1991年完成最终退役，累计在现役舰队服役21年。其服役生涯中，因越南战场的表现荣获海军单位表彰，并因参与第二次世界大战、朝鲜战争、越南战争、黎巴嫩内战及波斯湾军事行动而获得19枚战斗之星勋章。",
  "lang": "zh",
  "page": "新澤西號戰艦 (BB-62)"
 },
 "Citizens Bank Park": {
  "title": "Citizens Bank Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Citizens_Bank_Park_2021.jpg/960px-Citizens_Bank_Park_2021.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9058,
  "lng": -75.1664,
  "about": "市民银行球场（英语：Citizens Bank Park），是位于美国宾夕法尼亚州费城的一座棒球场，2004年启用，现为美国职棒大联盟的费城费城人队的主场。其名来自美国东部的大型银行——公民金融集团（Citizens Financial Group, Inc.），该银行以9500万美元取得25年冠名权。",
  "lang": "zh",
  "page": "市民銀行球場"
 },
 "Morris Arboretum": {
  "title": "Morris Arboretum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Morris_Arboretum_-_DSC00540.JPG/960px-Morris_Arboretum_-_DSC00540.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0897,
  "lng": -75.2242,
  "site": "http://www.business-services.upenn.edu/arboretum",
  "about": "The Morris Arboretum & Gardens of the University of Pennsylvania (37 ha / 92 acres) is the official arboretum of the Commonwealth of Pennsylvania. The Arboretum is open daily except for major holidays. It is located at 100 East Northwestern Avenue, Chestnut Hill, Philadelphia, Pennsylvania.",
  "lang": "en",
  "page": "Morris Arboretum"
 },
 "Valley Forge National Historical Park": {
  "title": "Valley Forge National Historical Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/War_Memorial_At_Valley_Forge_PA.JPG/960px-War_Memorial_At_Valley_Forge_PA.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0969,
  "lng": -75.4389,
  "site": "https://www.nps.gov/vafo/index.htm",
  "about": "Valley Forge National Historical Park is the site of the third winter encampment of the Continental Army during the American Revolutionary War from December 19, 1777 to June 19, 1778. The National Park Service (NPS) preserves the site and interprets the history of the Valley Forge encampment. The park contains historical buildings, recreated encampment structures, memorials, museums, and recreation facilities.\nThe park occupies 3,500 acres (1,400 ha) and is visited by nearly 2 million people each year.",
  "lang": "en",
  "page": "Valley Forge National Historical Park"
 },
 "King of Prussia Mall": {
  "title": "King of Prussia Mall",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/King_of_Prussia_Mall_entrance_between_Neiman_Marcus_and_Macy%27s.jpg/960px-King_of_Prussia_Mall_entrance_between_Neiman_Marcus_and_Macy%27s.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0883,
  "lng": -75.3903,
  "site": "http://www.simon.com/mall/king-of-prussia",
  "about": "The King of Prussia Mall, officially known as simply King of Prussia and sometimes shortened to K.O.P., is a shopping mall located in the community of King of Prussia in Upper Merion Township, Pennsylvania. It is the largest shopping mall in Pennsylvania and the fourth-largest shopping mall in the United States in terms of gross leasable area. It is an upscale mall with 450 retailers.\nThe mall opened in 1963, with a complex that became known as The Plaza at King of Prussia.",
  "lang": "en",
  "page": "King of Prussia Mall"
 },
 "Longwood Gardens": {
  "title": "Longwood Gardens",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Longwood_fountains.jpg/960px-Longwood_fountains.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.8712,
  "lng": -75.6747,
  "about": "Longwood Gardens is a public garden that consists of more than 1,100 acres (445 hectares; 4.45 km2) of gardens, woodlands, and meadows in the Brandywine Creek Valley in Kennett Square, Pennsylvania, United States. It is one of the premier horticultural display gardens in the United States and is open to visitors year-round to enjoy native and exotic plants and horticulture (both indoor and outdoor), events and performances, seasonal and themed attractions, as well as educational lectures, courses, and workshops.",
  "lang": "en",
  "page": "Longwood Gardens"
 },
 "Brandywine Museum of Art": {
  "title": "Brandywine Museum of Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Brandywine_River_Museum_of_Art_along_the_river.jpg/960px-Brandywine_River_Museum_of_Art_along_the_river.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.8699,
  "lng": -75.593,
  "site": "http://www.brandywinemuseum.org/",
  "about": "The Brandywine Museum of Art (formerly the Brandywine River Museum) is a museum of regional and American art located on U.S. Route 1 in Chadds Ford, Pennsylvania on the banks of the Brandywine Creek. The museum showcases the work of Andrew Wyeth, a major American realist painter, and his family: his father N.C. Wyeth, illustrator of many children's classics; his sister Ann Wyeth McCoy, a composer and painter; and his son Jamie Wyeth, a contemporary American realist painter.",
  "lang": "en",
  "page": "Brandywine Museum of Art"
 },
 "Philadelphia Premium Outlets": {
  "title": "Philadelphia Premium Outlets",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Philadelphia_Premium_Outlets_entrance_from_southwest.jpeg/960px-Philadelphia_Premium_Outlets_entrance_from_southwest.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.2362,
  "lng": -75.5707,
  "site": "http://www.premiumoutlets.com/outlets/outlet.asp?id=75",
  "about": "The Philadelphia Premium Outlets is a 553,000-square-foot (51,400 m2) open-air shopping mall located in Limerick Township, Montgomery County, Pennsylvania, 35 miles northwest of Philadelphia. It is located off an interchange of U.S. Route 422 near the Limerick Nuclear Power Plant. It is owned by the Premium Outlets division of Simon Property Group.",
  "lang": "en",
  "page": "Philadelphia Premium Outlets"
 },
 "Elmwood Park Zoo": {
  "title": "Elmwood Park Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Elmwood_Park_Zoo_Sloth.jpg/960px-Elmwood_Park_Zoo_Sloth.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.1332,
  "lng": -75.3375,
  "site": "http://www.elmwoodparkzoo.org",
  "about": "Elmwood Park Zoo is a zoo located in Norristown, Pennsylvania.",
  "lang": "en",
  "page": "Elmwood Park Zoo"
 },
 "Chanticleer Garden": {
  "title": "Chanticleer Garden",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Chanticleer_Gardens_Main_House_Springtime_2892px.jpg/960px-Chanticleer_Gardens_Main_House_Springtime_2892px.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0305,
  "lng": -75.3866,
  "about": "Chanticleer Garden is a 48 acres (19 ha) botanical garden built on the grounds of the Rosengarten estate at 786 Church Road in Wayne, Pennsylvania. Located on Philadelphia's historic Main Line, Chanticleer retains a domestic scale and welcomes visitors for relaxation, walking, and picnics. The grounds became open to the public in 1993. Visitors are welcome to tour the estate seasonally, from April through October. The house and grounds were added to the National Register of Historic Places in 1984.",
  "lang": "en",
  "page": "Chanticleer Garden"
 },
 "Swarthmore College": {
  "title": "Swarthmore College",
  "img": "",
  "lat": 39.905,
  "lng": -75.3539,
  "site": "https://swarthmore.edu",
  "about": "斯沃斯莫尔学院（英语：Swarthmore College）是一所私立的美国文理学院。斯沃斯莫尔学院坐落于宾夕法尼亚州费城西部约11英里的斯沃斯莫尔小镇里。学校拥有注册学生约1,500名。\n成立于1864年，是三校联盟的成员之一。",
  "lang": "zh",
  "page": "斯沃斯莫爾學院"
 },
 "New Hope, Pennsylvania": {
  "title": "New Hope, Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/PA_32_NB_past_Ferry_Street_New_Hope.jpeg/960px-PA_32_NB_past_Ferry_Street_New_Hope.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.3642,
  "lng": -74.9514,
  "site": "http://www.newhopeborough.org/index.html",
  "about": "纽霍普（英语：New Hope）是一个位于美国宾夕法尼亚州巴克斯县的自治市镇。",
  "lang": "zh",
  "page": "紐霍普 (賓夕法尼亞州)"
 },
 "New Hope Railroad": {
  "title": "New Hope Railroad",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/NHRR_40_at_New_Hope_Station.jpg/960px-NHRR_40_at_New_Hope_Station.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "The New Hope Railroad (reporting mark NHRR), formerly and colloquially known as the New Hope and Ivyland Railroad and the New Hope Steam Railway and Museum, is a shortline and heritage railroad located in New Hope, Pennsylvania. Today, the railroad operates both steam and diesel powered locomotives and is an associate member of Northeast Operating Rules Advisory Committee.",
  "lang": "en",
  "page": "New Hope Railroad"
 },
 "Sesame Place Philadelphia": {
  "title": "Sesame Place Philadelphia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Sesame_Place_%2854062957549%29.jpg/960px-Sesame_Place_%2854062957549%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.185,
  "lng": -74.8719,
  "site": "https://sesameplace.com/en/langhorne",
  "about": "Sesame Place Philadelphia is a children's theme park and water park based on the children's educational television program Sesame Street. It is one of the two Sesame Place theme parks owned and operated by United Parks & Resorts under an exclusive license from Sesame Workshop, the non-profit owner of Sesame Street.",
  "lang": "en",
  "page": "Sesame Place Philadelphia"
 },
 "Peddler's Village": {
  "title": "Peddler's Village",
  "img": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Tree_decorated_with_Christmas_lights_in_Peddler%27s_Village%2C_Lahaska%2C_Pennsylvania_%282251714238%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.3477,
  "lng": -75.0327,
  "about": "Peddler's Village is a 42-acre countryside property in Bucks County, Pennsylvania, featuring 60+ retail shops and boutiques, full and quick-service restaurants, a 66-room hotel and an indoor family entertainment center.",
  "lang": "en",
  "page": "Peddler's Village"
 },
 "Washington Crossing Historic Park": {
  "title": "Washington Crossing Historic Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Sign_of_Washington_Crossing_Historic_Park_-_Dec_2024.jpg/960px-Sign_of_Washington_Crossing_Historic_Park_-_Dec_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.2975,
  "lng": -74.8764,
  "site": "https://www.washingtoncrossingpark.org/",
  "about": "Washington Crossing Historic Park is a 500-acre (2 km2) state park in Washington Crossing, Pennsylvania and Solebury Township, Pennsylvania. \nThe park's two locations represent its two sections. One section of the park, the \"lower park,\" is headquartered in the village of Washington Crossing located in Upper Makefield Township in Bucks County, Pennsylvania. It marks the location of George Washington's crossing of the Delaware River during the American Revolutionary War.",
  "lang": "en",
  "page": "Washington Crossing Historic Park"
 },
 "Mercer Museum": {
  "title": "Mercer Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/MercerMuseum.jpg/960px-MercerMuseum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.3078,
  "lng": -75.1272,
  "site": "http://www.mercermuseum.org/",
  "about": "The Mercer Museum is a museum located in Doylestown, Pennsylvania. The Bucks County Historical Society operates the Mercer Museum, the Research Library, and Fonthill Castle, the former home of the museum's founder, archeologist Henry Chapman Mercer.\nThe museum was individually listed on the National Register of Historic Places in 1972, and was later included in a National Historic Landmark District along with the Moravian Pottery and Tile Works and Fonthill.",
  "lang": "en",
  "page": "Mercer Museum"
 },
 "Fonthill (house)": {
  "title": "Fonthill (house)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Fonthill_Castle_%28Doylestown%29_20241023.jpg/960px-Fonthill_Castle_%28Doylestown%29_20241023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.3212,
  "lng": -75.1229,
  "site": "https://www.mercermuseum.org/",
  "about": "Fonthill, also known as Fonthill Castle, was the home of the American archaeologist and tile maker Henry Chapman Mercer, in Doylestown Township, Pennsylvania.",
  "lang": "en",
  "page": "Fonthill (house)"
 },
 "Strasburg Rail Road": {
  "title": "Strasburg Rail Road",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Strasburg_Rail_Road_90_Inbound.JPG/960px-Strasburg_Rail_Road_90_Inbound.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9831,
  "lng": -76.1599,
  "site": "https://www.strasburgrailroad.com/",
  "about": "The Strasburg Rail Road (reporting mark SRC) is a heritage railroad and the oldest continuously operating standard-gauge railroad in the western hemisphere, as well as the oldest public utility in the Commonwealth of Pennsylvania. Chartered in 1832, the Strasburg Rail Road Company is today a heritage railroad offering excursion trains hauled by steam locomotives on 4.02 mi (6.",
  "lang": "en",
  "page": "Strasburg Rail Road"
 },
 "Railroad Museum of Pennsylvania": {
  "title": "Railroad Museum of Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Railroad_Museum_of_Pennsylvania_Entrance_-_September_2025.jpg/960px-Railroad_Museum_of_Pennsylvania_Entrance_-_September_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9825,
  "lng": -76.1603,
  "site": "http://www.rrmuseumpa.org/",
  "about": "The Railroad Museum of Pennsylvania (RRMPA) is a railroad museum in Strasburg, Lancaster County, Pennsylvania.\nThe museum is located on the east side of Strasburg along Pennsylvania Route 741.  It is administered by the Pennsylvania Historical and Museum Commission with the active support of the Friends of the Railroad Museum of Pennsylvania (FRM).\nThe museum's collection has more than 100 historic locomotives and railroad cars that chronicle American railroad history.",
  "lang": "en",
  "page": "Railroad Museum of Pennsylvania"
 },
 "National Toy Train Museum": {
  "title": "National Toy Train Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Strasburg%2C_Pennsylvania_-_National_Toy_Train_Museum.jpg/960px-Strasburg%2C_Pennsylvania_-_National_Toy_Train_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9876,
  "lng": -76.1519,
  "site": "http://www.nttmuseum.org",
  "about": "The National Toy Train Museum (NTTM), at 300 Paradise Lane, in Strasburg, Pennsylvania, USA, is focused on creating an interactive display of toy trains. Its collection dates from the early 1800s through current production. The building houses the Toy Train Reference Library and the National Business Office of the Train Collectors Association. It is located just around the corner from the Railroad Museum of Pennsylvania.",
  "lang": "en",
  "page": "National Toy Train Museum"
 },
 "Bird-in-Hand, Pennsylvania": {
  "title": "Bird-in-Hand, Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Bird-in-Hand_PA_Keystone_Marker_on_PA_340_EB.jpeg/960px-Bird-in-Hand_PA_Keystone_Marker_on_PA_340_EB.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.039,
  "lng": -76.1898,
  "about": "伯丁汉德（英语：Bird-in-Hand）是一个位于美国宾夕法尼亚州兰开斯特县的普查规定居民点。",
  "lang": "zh",
  "page": "伯丁漢德 (賓夕法尼亞州)"
 },
 "Intercourse, Pennsylvania": {
  "title": "Intercourse, Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Intercourse%2C_PA_Keystone_Marker_3.jpg/960px-Intercourse%2C_PA_Keystone_Marker_3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0383,
  "lng": -76.1075,
  "about": "因特考斯（英语：Intercourse）是一个位于美国宾夕法尼亚州兰开斯特县利科克乡的未组成社团的小镇及普查规定居民点。此镇于兰开斯特以东10英里（16千米）。\n此镇并非这一带唯一一个拥有奇特名称的地方。附近的手中鸟、布卢博尔（英语为Blue Ball，意译“蓝球”）和天堂均为名称奇特的地方。",
  "lang": "zh",
  "page": "因特考斯 (賓夕法尼亞州)"
 },
 "Central Market (Lancaster)": {
  "title": "Central Market (Lancaster)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Central_Market%2C_Lancaster%2C_PA_-_IMG_7734.JPG/960px-Central_Market%2C_Lancaster%2C_PA_-_IMG_7734.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0333,
  "lng": -76.3,
  "site": "https://centralmarketlancaster.com",
  "about": "Central Market, also known as Lancaster Central Market, is a historic public market located in Penn Square, in downtown Lancaster, Pennsylvania.  Until 2005, when it was transferred to a trust, the market was the oldest municipally-operated market in the United States.\nThe Central Market comprises approximately 60 vendors who principally sell foodstuffs – fresh fruits and produce, meats, cheeses, fish and seafood and baked goods – and flowers.",
  "lang": "en",
  "page": "Central Market (Lancaster)"
 },
 "Dutch Wonderland": {
  "title": "Dutch Wonderland",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Dutch_Wonderland_w_spider_LanCo.jpg/960px-Dutch_Wonderland_w_spider_LanCo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0277,
  "lng": -76.2184,
  "site": "http://www.dutchwonderland.com/index.asp",
  "about": "Dutch Wonderland is a 48-acre (19 ha) theme park just east of Lancaster, Pennsylvania in East Lampeter Township, appealing primarily to families with small children.\nThe park's theme is a \"Kingdom for Kids\". Its entrance has a stone imitation castle façade, which was built by Earl Clark, a potato farmer, before he opened the park in 1963.",
  "lang": "en",
  "page": "Dutch Wonderland"
 },
 "Sight & Sound Theatres": {
  "title": "Sight & Sound Theatres",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Sight_and_Sound_Millenium_Theatres_-_panoramio.jpg/960px-Sight_and_Sound_Millenium_Theatres_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "Sight & Sound Theatres is an entertainment company that produces Bible stories live on stage. Based in Lancaster County, Pennsylvania, Sight & Sound operates two theaters: one in Ronks, Pennsylvania (formerly known as the Millennium Theatre) and the second in Branson, Missouri. Each year, more than a million people from around the world attend performances at the theatres.",
  "lang": "en",
  "page": "Sight & Sound Theatres"
 },
 "Shady Maple Smorgasbord": {
  "title": "Shady Maple Smorgasbord",
  "img": "https://upload.wikimedia.org/wikipedia/commons/3/3f/ShadyMaple-footer-logo.webp?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.1186,
  "lng": -76.0323,
  "about": "The Shady Maple Smorgasbord is a buffet restaurant located in East Earl, Pennsylvania. It is the largest buffet in North America.",
  "lang": "en",
  "page": "Shady Maple Smorgasbord"
 },
 "Lititz, Pennsylvania": {
  "title": "Lititz, Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/125_E_Main_Lititz_PA.JPG/960px-125_E_Main_Lititz_PA.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.1547,
  "lng": -76.3033,
  "site": "http://www.lititzpa.com",
  "about": "利蒂茨（英语：Lititz）是一个位于美国宾夕法尼亚州兰开斯特县的自治市镇。",
  "lang": "zh",
  "page": "利蒂茨"
 },
 "Hershey's Chocolate World": {
  "title": "Hershey's Chocolate World",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Chocolate_World.jpg/960px-Chocolate_World.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.2881,
  "lng": -76.6611,
  "site": "http://www.hersheys.com/chocolateworld/",
  "about": "Hershey's Chocolate World is the name of five visitor centers that started in Hershey, Pennsylvania, United States. Open year-round, Hershey's Chocolate World offers marketplace shops and restaurants, specializing in Hershey's chocolate products. Attractions include Hershey's Great Candy Expedition, the Hershey Trolley Works, Create Your Own Candy Bar, Hershey's Unwrapped: A Chocolate Tasting Journey, and a free Hershey’s Chocolate Tour ride.",
  "lang": "en",
  "page": "Hershey's Chocolate World"
 },
 "Hersheypark": {
  "title": "Hersheypark",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Hersheypark_Entrance_10-2-2022.jpg/960px-Hersheypark_Entrance_10-2-2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.2881,
  "lng": -76.6569,
  "site": "https://www.hersheypark.com/",
  "about": "Hersheypark (known as Hershey Park until 1970) is a family theme park in Hershey, Pennsylvania, United States, about fifteen miles (25 km) east of Harrisburg, and 95 miles (155 km) west of Philadelphia. The park was founded in 1906 by Milton S. Hershey as a leisure park for the employees of the Hershey Chocolate Company.  It is wholly and privately owned by Hershey Entertainment and Resorts Company. Hersheypark has won several awards, including the Applause Award.",
  "lang": "en",
  "page": "Hersheypark"
 },
 "The Hershey Story": {
  "title": "The Hershey Story",
  "img": "https://upload.wikimedia.org/wikipedia/commons/2/22/Hershey_story_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.2879,
  "lng": -76.6576,
  "site": "https://hersheystory.org/",
  "about": "The Hershey Story, The Museum on Chocolate Avenue is devoted to the history and legacy of Milton S. Hershey and the chocolate candy confections he invented. It is located at 63 West Chocolate Avenue in downtown Hershey, Pennsylvania, United States, and opened in January 2009.\nThe museum includes interactive exhibits including a Chocolate Lab, where visitors can pour and decorate their own chocolate bar, and exhibits about Milton Hershey, the Hershey business, and chocolate.",
  "lang": "en",
  "page": "The Hershey Story"
 },
 "Hershey Gardens": {
  "title": "Hershey Gardens",
  "img": "https://upload.wikimedia.org/wikipedia/commons/2/22/Hershey_gardens_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.2987,
  "lng": -76.657,
  "site": "https://www.hersheygardens.org/",
  "about": "Hershey Gardens is a 23-acre (9.3 ha) botanical garden and arboretum located at 170 Hotel Road, Hershey, near Harrisburg, Pennsylvania. They are set atop a hill overlooking Hersheypark. It was built as a gift from chocolate magnate Milton S. Hershey for his community and to honor his wife, Catherine.",
  "lang": "en",
  "page": "Hershey Gardens"
 },
 "AACA Museum": {
  "title": "AACA Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/AACA_Museum_front_2012-01-16.jpg/960px-AACA_Museum_front_2012-01-16.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.2983,
  "lng": -76.69,
  "about": "The AACA Museum is a transportation museum located in Hershey, Pennsylvania, in the United States. It is a 501(c)(3) non-profit museum dedicated to the preservation of American automobile history. Despite its name the museum is not affiliated with the Antique Automobile Club of America.\nThe 71,000 square feet (6,600 m2) museum displays over 130 cars, buses, motorcycles, and automobile collectibles in themed settings from the 1890s–1980s.",
  "lang": "en",
  "page": "AACA Museum"
 },
 "Indian Echo Caverns": {
  "title": "Indian Echo Caverns",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Indianechocaverns.jpg/960px-Indianechocaverns.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.2529,
  "lng": -76.7168,
  "about": "Indian Echo Caverns is a historic show cave in Derry Township, Dauphin County near Hershey and Hummelstown, Pennsylvania in the United States. The caverns were mentioned in an article by the Philadelphia Philosophical Society as early as the 1700s.\nThe limestone cave tourist destination has been considered \"a living cave\" because its formations continue to grow. It is open for the public to visit daily via guided tour, except for Thanksgiving, Christmas and New Year's Day.",
  "lang": "en",
  "page": "Indian Echo Caverns"
 },
 "Pennsylvania State Capitol": {
  "title": "Pennsylvania State Capitol",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Flying_the_Pride_Flag_over_the_Capitol_%2850035197647%29.jpg/960px-Flying_the_Pride_Flag_over_the_Capitol_%2850035197647%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.2644,
  "lng": -76.8836,
  "site": "https://www.pacapitol.com/",
  "about": "宾夕法尼亚州议会大厦（英语：Pennsylvania State Capitol）为宾夕法尼亚州政府的所在地，建筑坐落于哈里斯堡市中心，由乔瑟夫·米勒·休斯敦于1902年设计，竣工于1906年8月15日，建筑整体以布杂艺术风格为主轴，并在各处佐以新文艺复兴风格作点缀。议会大厦中有供宾夕法尼亚州议会参众两院使用的立法厅、最高法院和高等法院使用的哈里斯堡厅（Harrisburg chambers），以及州长和副州长的办公室。这栋大厦同时也是宾夕法尼亚州议会大厦建筑群中的主要建筑物。\n该州政府最先位于费城，1799年曾迁移至兰开斯特，最终于1812年迁至哈里斯堡。目前的议会大厦，是宾夕法尼亚州政府迁移至哈里斯堡后的第三座州议会大厦，也被称为休斯敦议会大厦（英语：Huston Capitol），最早的州议会大厦被称为希尔斯州议会大厦（Hills Capitol），1897年被火灾所毁，第二座州议会大厦被称为科布州议会大厦（Cobb Capitol），1899年因为资金短缺而未全部完工。\n1906年落成典礼时，美国总统西奥多·罗斯福曾代表致词。",
  "lang": "zh",
  "page": "賓夕法尼亞州議會大廈"
 },
 "National Civil War Museum": {
  "title": "National Civil War Museum",
  "img": "",
  "lat": 40.272,
  "lng": -76.8553,
  "site": "http://www.nationalcivilwarmuseum.org",
  "about": "The National Civil War Museum, located at One Lincoln Circle at Reservoir Park in Harrisburg, Pennsylvania, is a private 501c(3) nonprofit promoting the preservation of material culture and sources of information that are directly relevant to the American Civil War and the postwar period as related to veterans' service organizations, including the Grand Army of the Republic and the United Confederate Veterans. The museum serves as the National Headquarters for the Sons of Union Veterans of the Civil War (SUVCW).",
  "lang": "en",
  "page": "National Civil War Museum"
 },
 "Knoebels Amusement Resort": {
  "title": "Knoebels Amusement Resort",
  "img": "",
  "lat": 40.879,
  "lng": -76.505,
  "site": "http://www.knoebels.com/",
  "about": "Knoebels Amusement Resort () (oftened shortened to just Knoebels) is a family-owned and operated amusement park, picnic grove, and campground in Elysburg, Pennsylvania. Opened in 1926, it is the United States' largest free-admission park. Visitors are able to ride the park's attractions by purchasing unlimited-access wristbands, limited-access hand stamps, or books of tickets.\nThe amusement park is owned and operated by the Knoebel family.",
  "lang": "en",
  "page": "Knoebels Amusement Resort"
 },
 "Gettysburg National Military Park": {
  "title": "Gettysburg National Military Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/15-23-0291%2C_artillery_on_seminary_ridge_-_panoramio.jpg/960px-15-23-0291%2C_artillery_on_seminary_ridge_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.8086,
  "lng": -77.2367,
  "site": "https://www.nps.gov/gett/index.htm",
  "about": "Gettysburg National Military Park protects and interprets the landscape of the Battle of Gettysburg, fought over three days between July 1 and July 3, 1863, during the American Civil War. The park, in the Gettysburg, Pennsylvania, area, is managed by the National Park Service. Totaling 3,785 acres (1,532 ha) of area, it is mostly located in Cumberland Township, Adams County, Pennsylvania, where it takes up almost 20% of the municipality's area.",
  "lang": "en",
  "page": "Gettysburg National Military Park"
 },
 "Gettysburg Museum and Visitor Center": {
  "title": "Gettysburg Museum and Visitor Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Gettysburg1.JPG/960px-Gettysburg1.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.8114,
  "lng": -77.2258,
  "about": "The Gettysburg Museum and Visitor Center is a Gettysburg National Military Park facility, with a museum about the American Civil War, the 1884 Gettysburg Cyclorama, and the tour center for licensed Battlefield Guides and for buses to see the Gettysburg Battlefield and Eisenhower National Historic Site.\nThe museum displays artifacts, including cannon, firearms, and uniforms, and includes an exhibit gallery and theater. Additional facilities are a \"computer resource room\", a bookstore with gifts, and a restaurant.",
  "lang": "en",
  "page": "Gettysburg Museum and Visitor Center"
 },
 "Little Round Top": {
  "title": "Little Round Top",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/The_Twentieth_Maine.jpg/960px-The_Twentieth_Maine.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.792,
  "lng": -77.2363,
  "about": "小圆顶（Little Round Top）是位于盖茨堡南部两个岩石山较小的一个，在1863年7月2日、即盖茨堡之役次日战事中，南军于此发动了一次不成功的突击。",
  "lang": "zh",
  "page": "小圓頂"
 },
 "Devil's Den": {
  "title": "Devil's Den",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Struggle_for_Devil%27s_Den.jpg/960px-Struggle_for_Devil%27s_Den.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.7915,
  "lng": -77.2424,
  "about": "Devil's Den is a boulder-strewn hill on the south end of Houck's Ridge at Gettysburg Battlefield, used by artillery and sharpshooters on the second day of the 1863 Battle of Gettysburg during the American Civil War.  A tourist attraction since the memorial association era, several boulders are worn from foot traffic and the site includes numerous cannons, memorials, and walkways, including a bridge spanning two boulders.",
  "lang": "en",
  "page": "Devil's Den"
 },
 "Gettysburg National Cemetery": {
  "title": "Gettysburg National Cemetery",
  "img": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Gettysburg_national_cemetery_img_4164.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.8172,
  "lng": -77.2319,
  "site": "https://www.nps.gov/nr/travel/national_cemeteries/pennsylvania/gettysburg_national_cemetery.html",
  "about": "葛底斯堡国家公墓（Gettysburg National Cemetery），最初名为国家军人公墓（Soldiers' National Cemetery），是位于宾夕法尼亚州葛底斯堡的一处美国国家公墓，专门为美国内战期间葛底斯堡战役中阵亡的联邦军士兵而设立。\n葛底斯堡战役于1863年7月1日至3日进行了三天的激战，最终被证明是美国内战中最为惨烈且意义最为重大的一场战役。这场战役造成了超过50,000人伤亡，其伤亡人数之高，不仅在美国内战中，甚至在美国军事史上所有的战役中都居于首位。这场战役也被视为内战的转折点，使战局决定性地转向有利于联邦一方，并最终促成了国家的统一与存续。\n在葛底斯堡战役结束四个半月之后的1863年11月19日，时任美国第16任总统亚伯拉罕·林肯亲赴葛底斯堡国家公墓，参与了公墓的正式落成典礼，并发表了著名的葛底斯堡演说。这篇演说如今被公认为美国历史上最著名、最具历史意义的演讲之一。\n林肯发表葛底斯堡演说之日，每年都会在公墓及葛底斯堡当地以“悼念日”（Remembrance Day）进行纪念。",
  "lang": "zh",
  "page": "葛底斯堡国家公墓"
 },
 "Eisenhower National Historic Site": {
  "title": "Eisenhower National Historic Site",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/HABS_Eisenhower_Farm.jpg/960px-HABS_Eisenhower_Farm.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.7933,
  "lng": -77.2633,
  "site": "https://www.nps.gov/eise/index.htm",
  "about": "Eisenhower National Historic Site preserves the home and farm of Dwight D. Eisenhower, the 34th president of the United States, and its surrounding property of 690.5 acres (279.4 ha). It is primarily located in Cumberland Township, Adams County, Pennsylvania, just outside Gettysburg.",
  "lang": "en",
  "page": "Eisenhower National Historic Site"
 },
 "Delaware Water Gap": {
  "title": "Delaware Water Gap",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Delaware_Water_Gap_aerial_view.jpg/960px-Delaware_Water_Gap_aerial_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.9677,
  "lng": -75.1199,
  "about": "The Delaware Water Gap is a water gap on the border between the U.S. states of New Jersey and Pennsylvania, southeast of Stroudsburg, where the Delaware River cuts through a large ridge of the Appalachian Mountains.\nThe gap is at the southern end of the Delaware Water Gap National Recreation Area, which offers canoeing, fishing, hiking, and rock climbing.",
  "lang": "en",
  "page": "Delaware Water Gap"
 },
 "Bushkill Falls": {
  "title": "Bushkill Falls",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Bushkill_Falls_-_Main_Fall_20200620_132512.jpg/960px-Bushkill_Falls_-_Main_Fall_20200620_132512.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.1174,
  "lng": -75.01,
  "about": "Bushkill Falls is a series of eight privately owned waterfalls, the tallest of which cascades over 100 feet (30 m), located in Lehman Township, Pennsylvania in the Pocono Mountains. Water of the Little Bush Kill and Pond Run Creek descends the mountain, toward the Delaware River, forming Bushkill Falls, Bridal Veil Falls, Bridesmaid Falls, Laurel Glen Falls, Pennell Falls, and three additional, unnamed falls.\nBushkill Falls is a popular spot for hiking and birdwatching.",
  "lang": "en",
  "page": "Bushkill Falls"
 },
 "Camelback Mountain Resort": {
  "title": "Camelback Mountain Resort",
  "img": "https://upload.wikimedia.org/wikipedia/commons/5/55/Camelback_Resort.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "about": "Camelback Resort is a four season resort located in Monroe County, Pennsylvania in the Pocono Mountains in Northeastern Pennsylvania. The resort opened in December 1963. It is the largest ski resort in the Poconos.",
  "lang": "en",
  "page": "Camelback Mountain Resort"
 },
 "Big Pocono State Park": {
  "title": "Big Pocono State Park",
  "img": "https://upload.wikimedia.org/wikipedia/commons/3/38/Bigpocono.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.0442,
  "lng": -75.3692,
  "site": "https://www.pa.gov/agencies/dcnr/recreation/where-to-go/state-parks/find-a-park/big-pocono-state-park",
  "about": "Big Pocono State Park is a 1,305.6-acre (528.4 ha) Pennsylvania state park in Jackson and Pocono townships in Monroe County, Pennsylvania in Northeastern Pennsylvania. The park is located on Camelback Mountain and is maintained jointly by the Pennsylvania Department of Conservation and Natural Resources and Camelback Ski Corporation.\nFrom the summit of the mountain, one has a view of vast portions of eastern Pennsylvania as well as parts of New Jersey and New York. A paved drive, 1.4 miles (2.",
  "lang": "en",
  "page": "Big Pocono State Park"
 },
 "Hickory Run State Park": {
  "title": "Hickory Run State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/HickoryRunBoulderField2007.jpg/960px-HickoryRunBoulderField2007.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.0247,
  "lng": -75.6873,
  "site": "https://www.dcnr.pa.gov/StateParks/FindAPark/HickoryRunStatePark",
  "about": "Hickory Run State Park is a 15,990-acre (6,471 ha) Pennsylvania state park in the Kidder and Penn Forest townships in Carbon County, Pennsylvania in the United States. The park is spread across the Pocono Mountains. The park is easily accessible from Interstate 476 and Interstate 80.\nHickory Run State Park was chosen by the Pennsylvania Department of Conservation and Natural Resources (DCNR) and its Bureau of Parks as one of \"25 Must-See Pennsylvania State Parks\".",
  "lang": "en",
  "page": "Hickory Run State Park"
 },
 "Jim Thorpe, Pennsylvania": {
  "title": "Jim Thorpe, Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Jim_Thorpe_Skyline.jpg/960px-Jim_Thorpe_Skyline.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8731,
  "lng": -75.7364,
  "about": "吉姆索普（英语：Jim Thorpe）是位于美国宾夕法尼亚州的一座市镇，坐落在波科诺山脉和利哈伊峡谷之间，是卡本郡的郡治，人口约4,700人。名称是纪念美国传奇运动员吉姆·索普。",
  "lang": "zh",
  "page": "吉姆索普 (賓夕法尼亞州)"
 },
 "Steamtown National Historic Site": {
  "title": "Steamtown National Historic Site",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Steamtown_Roundhouse.jpg/960px-Steamtown_Roundhouse.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4073,
  "lng": -75.6713,
  "site": "https://www.nps.gov/stea/index.htm",
  "about": "Steamtown National Historic Site (NHS) is a railroad museum and heritage railroad located on 62.48 acres (25.3 ha) in downtown Scranton, Pennsylvania, at the site of the former Scranton yards of the Delaware, Lackawanna and Western Railroad (DL&W). The museum is built around a working turntable and a roundhouse that are largely replications of the original DL&W facilities; the roundhouse, for example, was reconstructed from remnants of a 1932 structure.",
  "lang": "en",
  "page": "Steamtown National Historic Site"
 },
 "Lackawanna Coal Mine Tour": {
  "title": "Lackawanna Coal Mine Tour",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Lackawanna_Coal_Mine_Tour_sign_IMG_1553.JPG/960px-Lackawanna_Coal_Mine_Tour_sign_IMG_1553.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4167,
  "lng": -75.7152,
  "site": "http://www.lackawannacounty.org/attractions_coal.asp",
  "about": "Lackawanna Coal Mine is a museum and retired coal mine that is located in McDade Park in Scranton, Pennsylvania. It opened in 1903.",
  "lang": "en",
  "page": "Lackawanna Coal Mine Tour"
 },
 "Lake Wallenpaupack": {
  "title": "Lake Wallenpaupack",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Lake-Wallenpaupack.jpg/960px-Lake-Wallenpaupack.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4131,
  "lng": -75.2403,
  "about": "Lake Wallenpaupack () is a reservoir in Northeastern Pennsylvania. After Raystown Lake, it is the second-largest lake contained entirely in Pennsylvania. It comprises 52 mi (84 km) of shoreline, with a length of 13 mi (21 km) and a maximum depth of 60 ft (18 m), and has a surface area in excess of 5,700 acres (2,300 ha). It was created in 1926 by the PPL Corporation for hydroelectric purposes, as well as flood control, but it is best known as one of several major recreational destinations in the Pocono Mountains.",
  "lang": "en",
  "page": "Lake Wallenpaupack"
 },
 "Ricketts Glen State Park": {
  "title": "Ricketts Glen State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Rglenn05.jpg/960px-Rglenn05.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3352,
  "lng": -76.3015,
  "site": "https://www.dcnr.pa.gov/StateParks/FindAPark/RickettsGlenStatePark",
  "about": "Ricketts Glen State Park is a 13,193-acre (5,280 ha) state park situated primarily within Luzerne County, Pennsylvania, United States, with its remaining territory extending into neighboring Columbia and Sullivan counties. Ricketts Glen is a National Natural Landmark known for its old-growth forest and 24 named waterfalls along Kitchen Creek, which flows down the Allegheny Front escarpment from the Allegheny Plateau to the Ridge-and-Valley Appalachians.",
  "lang": "en",
  "page": "Ricketts Glen State Park"
 },
 "Historic Moravian Bethlehem District": {
  "title": "Historic Moravian Bethlehem District",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Snow_Over_Colonial_Industrial_Quarter_in_Bethlehem_Pennsylvania.jpg/960px-Snow_Over_Colonial_Industrial_Quarter_in_Bethlehem_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6189,
  "lng": -75.3808,
  "about": "The Historic Moravian Bethlehem Historic District encompasses a complex of the oldest surviving buildings in Bethlehem, Pennsylvania. The National Historic Landmark District is a subset of the larger Central Bethlehem Historic District which is specifically focused on the early buildings constructed by the Moravians, who settled the city in the 18th century.",
  "lang": "en",
  "page": "Historic Moravian Bethlehem District"
 },
 "Lehigh University": {
  "title": "Lehigh University",
  "img": "",
  "lat": 40.6061,
  "lng": -75.3772,
  "site": "https://www2.lehigh.edu/",
  "about": "理海大学（Lehigh University，又称利哈伊大学或里海大学）是一所以工程科学著称的美国私立研究型大学，1865年由企业家艾萨·帕克创建，位于美国宾夕法尼亚州伯利恒。\n自十九世纪建校以来，学校发展始终以工科为重点，其工程学在全美享誉盛名。至今，该校仍有50%的学生主修工程学科。该校先后有680名教授及校友被授予诺贝尔奖，普利策奖，富布赖特奖学金，及成为美国艺术与科学院院士和美国国家科学院院士等殊荣。",
  "lang": "zh",
  "page": "理海大學"
 },
 "Dorney Park & Wildwater Kingdom": {
  "title": "Dorney Park & Wildwater Kingdom",
  "img": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Dorney_Park_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.5779,
  "lng": -75.5315,
  "site": "http://www.sixflags.com/dorneypark",
  "about": "Dorney Park & Wildwater Kingdom is an amusement and water park located in Dorneyville, Pennsylvania, outside Allentown, in the United States. Owned and operated by Six Flags, the park features 64 rides, including eight roller coasters, several thrill rides and children's rides, and a water park, Wildwater Kingdom, with 26 water slides.\nDorney Park features some of the world's most prominent roller coasters, including Steel Force, the ninth-longest steel roller coaster in the world and the second-longest on the U.S.",
  "lang": "en",
  "page": "Dorney Park & Wildwater Kingdom"
 },
 "National Canal Museum": {
  "title": "National Canal Museum",
  "img": "",
  "lat": 40.6622,
  "lng": -75.239,
  "site": "https://canals.org/",
  "about": "The National Canal Museum, officially the Hugh Moore Historical Park & Museums, is a museum in Easton, Pennsylvania, and part of the Delaware and Lehigh National Heritage Corridor.\nAfter a three-year transition during which the Delaware & Lehigh National Heritage Corridor operated the canal museum under a management agreement, the two merged. The D&L is now responsible for the National Canal Museum, Hugh Moore Park, the Emrick Technology Center, the Locktender's House Museum and the canal boat, Josiah White II.",
  "lang": "en",
  "page": "National Canal Museum"
 },
 "Hawk Mountain Sanctuary": {
  "title": "Hawk Mountain Sanctuary",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Hawk_Mountain_Sanctuary%2C_PA_-_North_Lookout.jpg/960px-Hawk_Mountain_Sanctuary%2C_PA_-_North_Lookout.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.6408,
  "lng": -75.9922,
  "site": "https://www.hawkmountain.org/",
  "about": "Hawk Mountain Sanctuary is a wild bird sanctuary in Albany Township and East Brunswick Township, located along the Appalachian flyway in eastern Pennsylvania. The sanctuary is a prime location for the viewing of kettling and migrating raptors, known as hawkwatching, with an average of 20,000 hawks, eagles and falcons passing the lookouts during the late summer and fall every year.",
  "lang": "en",
  "page": "Hawk Mountain Sanctuary"
 },
 "Pennsylvania State University": {
  "title": "Pennsylvania State University",
  "img": "",
  "lat": 40.7983,
  "lng": -77.86,
  "site": "https://www.psu.edu/",
  "about": "宾夕法尼亚州立大学（英语：Pennsylvania State University），简称宾州州立大学（Penn State或PSU），是位于美国宾夕法尼亚州大学城州学院市的一所公立研究型大学，创立于1855年，最初为农学院。该校是十大联盟、十大学术联盟及美国大学协会成员，被誉为公立常春藤之一。",
  "lang": "zh",
  "page": "宾夕法尼亚州立大学"
 },
 "Penn's Cave and Hotel": {
  "title": "Penn's Cave and Hotel",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Penn%27s_Cave%2C_Centre_Hall%2C_PA_-_034.jpg/960px-Penn%27s_Cave%2C_Centre_Hall%2C_PA_-_034.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8828,
  "lng": -77.61,
  "about": "Penn's Cave House is a historic, American structure. Used as a hotel from 1885 into the early 1900s, it is part of the Penn's Cave & Wildlife Park that is located in Gregg Township, Centre County, Pennsylvania. Now used strictly for the offices of Penn's Cave, Inc., it has not offered overnight or hotel accommodations since 1919.\nThis property was added to the National Register of Historic Places in 1978.",
  "lang": "en",
  "page": "Penn's Cave and Hotel"
 },
 "Horseshoe Curve (Pennsylvania)": {
  "title": "Horseshoe Curve (Pennsylvania)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Horseshoe_Curve_aerial_photo%2C_March_2006.jpg/960px-Horseshoe_Curve_aerial_photo%2C_March_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.4976,
  "lng": -78.4842,
  "about": "蹄铁曲线是诺福克南方铁路之匹兹堡线路在美国宾州布莱尔县洛根镇（Logan Township）的一段长3,485-英尺（1,062-米）的三路铁轨路段。它直径接近1,300英尺（400米），几乎有2%的坡度。当一列火车自阿尔图纳向西行驶时，它在这部分长0.66-英里（1.06-千米），旋转220度的曲线路段大约爬升60英尺（20米）。\n这段曲线由宾夕法尼亚铁路在1854年建成，借此通过增加路程来减缓到达阿利根尼山脉山峰的坡度。它被建为耗费时间的阿勒格尼转运铁路（Allegheny Portage Railroad）的替代物，而那条铁路为除此之外唯一穿越山脉的方式。它自开放以来，就担任此地区的交通基础设施的重要部分，而且二战期间，1942年被纳粹德国作为Pastorius行动的一部分而定为目标。这段曲线后来被宾夕法尼亚铁路的继承者——宾州中央运输公司（Penn Central Transportation Company），联合铁路公司（Conrail），诺福克南方铁路公司持有并使用。蹄铁曲线在1966年被加入到国家史迹名录中，并被命为国家历史名胜。2004年，它又被命为国家历史土木工程名胜。",
  "lang": "zh",
  "page": "蹄铁曲线 (宾夕法尼亚州)"
 },
 "Pine Creek Gorge": {
  "title": "Pine Creek Gorge",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/PA-grandcanyon-autumn.JPG/960px-PA-grandcanyon-autumn.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.2717,
  "lng": -77.3269,
  "about": "松溪峡谷（英语：Pine Creek Gorge），有时也称为宾夕法尼亚大峡谷（The Grand Canyon of Pennsylvania），是美国宾夕法尼亚州中北部松溪切入亚利加尼高原的一条47英里（76公里）长的峡谷。\n松溪峡谷位于占地约160000英亩（650平方公里）的泰奥加国家森林中。峡谷始于安索尼亚以南，靠近韦尔斯伯勒，沿着6号美国国道一直向南延伸。其最深点位于靠近南端的沃特维尔以南，深1450英尺(440米)。在伦纳德·哈里森州立公园和科尔顿点州立公园，水深超过800英尺（240米）。",
  "lang": "zh",
  "page": "松溪峡谷"
 },
 "Wellsboro, Pennsylvania": {
  "title": "Wellsboro, Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Wellsboro_Diner_exterior.jpg/960px-Wellsboro_Diner_exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7475,
  "lng": -77.2981,
  "site": "http://www.wellsboroborough.com",
  "about": "韦尔斯伯勒（Wellsboro）是美国宾夕法尼亚州泰奥加县的一个自治市镇，位于威廉斯波特西北84公里。20世纪初，韦尔斯伯勒是一大区域的航运点和贸易中心。 它有水果蒸发器，面粉和羊毛厂，挤奶厂，大理石厂，锯木厂，铸造厂和机械厂，以及切割玻璃，化学品，地毯，螺栓，雪茄，车厢和家具的制造商。 1900年，有2,945人住在这里; 在1910年，3,183人住在这里。 2000年人口普查的人口为3,328人。 它是泰奥加县的县城，也是宾夕法尼亚大峡谷的所在地。",
  "lang": "zh",
  "page": "韦尔斯伯勒 (宾夕法尼亚州)"
 },
 "Cherry Springs State Park": {
  "title": "Cherry Springs State Park",
  "img": "https://upload.wikimedia.org/wikipedia/commons/e/e4/CSSP_Sagittarius_Combine1C.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.6638,
  "lng": -77.8232,
  "site": "https://www.pa.gov/agencies/dcnr/recreation/where-to-go/state-parks/find-a-park/cherry-springs-state-park",
  "about": "樱桃泉州立公园（英语：Cherry Springs State Park）位于美国宾夕法尼亚州波特县，占地82英亩(33公顷)。 [a]该公园建在西布兰奇镇的宾夕法尼亚44号公路上，萨斯奎汉诺克州立森林内。樱桃泉因园内有大片黑樱桃树而得名，位于切割高原阿勒格尼高原，海拔2300英尺（701米）。樱桃泉公园因其拥有“美国东海岸最暗夜空”之称而受到天文学家和天文爱好者的欢迎，并被宾夕法尼亚自然资源保护部（DCNR）及当地园林局选为“宾夕法尼亚州立公园25个必看景点”之一。 \n这里最早记载的居民是萨斯奎汉诺克人，之后以打猎为生的塞内卡民族来到这里。1818年，一条小路旁建起了一个酒馆，这是公园里第一个有人落脚的地方；这条小路到1834年变成了收费高速公路，酒馆在1874年改成了酒店，而在1897年毁于一场大火。到了19世纪末20世纪初，这里的原始森林被砍伐殆尽；1901年州立森林成立，为次生林地。1922年，“樱桃泉景观公路”建成，民间资源保护队在大萧条时期修建了一部分樱桃泉州立公园，其中一处野餐亭被列入了《国家史迹名录》(NRHP)。自1952年以来，每年8月，公园都会举办一年一度的“樵夫表演”。",
  "lang": "zh",
  "page": "樱桃泉州立公园"
 },
 "Kinzua Bridge": {
  "title": "Kinzua Bridge",
  "img": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Phot_kinzuabridge2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.7611,
  "lng": -78.5886,
  "about": "The Kinzua Bridge or the Kinzua Viaduct (, ) was a railroad trestle that spanned Kinzua Creek in McKean County in the U.S. state of Pennsylvania. The bridge was 301 feet (92 m) tall and 2,052 feet (625 m) long. Most of its structure collapsed during a tornado in July 2003.\nBilled as the \"Eighth Wonder of the World\", the wrought iron original 1882 structure held the record for the tallest railroad bridge in the world for two years.",
  "lang": "en",
  "page": "Kinzua Bridge"
 },
 "Fallingwater": {
  "title": "Fallingwater",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Fallingwater3.jpg/960px-Fallingwater3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9063,
  "lng": -79.4678,
  "site": "http://www.fallingwater.org/",
  "about": "落水山庄（英语：Fallingwater），也称流水别墅，是坐落于宾夕法尼亚州西南部乡村、匹兹堡东南方50英里处的住宅，1934年由美国建筑师弗兰克·劳埃德·赖特所设计。房舍建于费耶特县史都华镇、阿利根尼山脉的月桂高地，横跨在熊奔溪的瀑布之上。\n落水山庄在完工后不久便被《时代》杂志称颂是“赖特最美的杰作”。同时也名列《史密森尼》杂志28个“一生中一定得造访一次的地点”。\n1963年，小卡夫曼把流水别墅捐赠给了西宾州保护委员会。1964年，它作为博物馆向公众开放。其中。1976年，落水山庄被定为国家历史地标。1991年，美国建筑师学会将之名为“美国建筑史上最伟大之作”，2007年并跻身美国最喜爱建筑列表第29名。这座房子和其他七座赖特建筑于2019年被列为世界遗产，标题为“弗兰克·劳埃德·赖特的20世纪建筑作品”。",
  "lang": "zh",
  "page": "落水山莊"
 },
 "Kentuck Knob": {
  "title": "Kentuck Knob",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Kentuck_Knob_20190516_%2824%29_-_%22Courtyard-Carport%22.jpg/960px-Kentuck_Knob_20190516_%2824%29_-_%22Courtyard-Carport%22.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.8694,
  "lng": -79.52,
  "site": "https://kentuckknob.com/",
  "about": "Kentuck Knob (also known as the Hagan House) is a house in Stewart Township within Fayette County, Pennsylvania, United States. Designed by the architect Frank Lloyd Wright in the Usonian style, the residence was built for Isaac Newton \"I. N.\" Hagan, the owner of a local ice-cream firm, along with his wife, Bernardine. It is built on the southern slope of a knoll known as Kentuck Knob, overlooking the Youghiogheny River gorge.",
  "lang": "en",
  "page": "Kentuck Knob"
 },
 "Ohiopyle State Park": {
  "title": "Ohiopyle State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Jonathan%27s_Run_Falls.jpg/960px-Jonathan%27s_Run_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.8681,
  "lng": -79.4943,
  "site": "https://www.dcnr.pa.gov/StateParks/FindAPark/OhiopyleStatePark",
  "about": "俄亥俄派尔州立公园（Ohiopyle State Park）是美国宾夕法尼亚州的一个州立公园，面积为19,052英亩，位于费耶特县的邓巴镇区（Dunbar Township）、亨利·克莱镇区（Henry Clay Township）和斯图尔德镇区（Stewart Township）。约克加尼河（Youghiogheny River）穿园而过，其在公园内的长度超过23公里，是公园主要的风景，还提供了美国东部最佳的漂流地点之一。381号宾夕法尼亚州州道将俄亥俄派尔州立公园一分为二。1965年，公园开始对外开放，但是直到1971年才正式成立。\n俄亥俄派尔州立公园被宾夕法尼亚州公园管理局列为“宾夕法尼亚州最值得看的20个公园”之一。",
  "lang": "zh",
  "page": "俄亥俄派尔州立公园"
 },
 "Fort Necessity National Battlefield": {
  "title": "Fort Necessity National Battlefield",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Fort_Necessity_101114.jpg/960px-Fort_Necessity_101114.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.8153,
  "lng": -79.5894,
  "site": "https://www.nps.gov/fone/index.htm",
  "about": "Fort Necessity National Battlefield is a National Battlefield in Fayette County, Pennsylvania, United States, which preserves the site of the Battle of Fort Necessity.  The battle, which took place on July 3, 1754, was an early battle of the French and Indian War, and resulted in the surrender of British colonial forces under Colonel George Washington, to the French and Indians, under Louis Coulon de Villiers.",
  "lang": "en",
  "page": "Fort Necessity National Battlefield"
 },
 "Seven Springs Mountain Resort": {
  "title": "Seven Springs Mountain Resort",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Seven_Springs_Resort_during_summer.jpg/960px-Seven_Springs_Resort_during_summer.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0231,
  "lng": -79.2928,
  "site": "https://www.7springs.com/",
  "about": "Seven Springs Mountain Resort is an all-season resort located in the borough of Seven Springs, Pennsylvania. It has a high elevation for a Pennsylvania ski area, at 2,994 feet (913 m) above sea level. Activities include biking, canopy touring, ziplining, sporting clays, fishing, hiking and golfing in the summer and skiing, snowboarding and snow tubing in the winter. The ski season at Seven Springs typically begins in late November and continues to mid-April, depending on the weather.",
  "lang": "en",
  "page": "Seven Springs Mountain Resort"
 },
 "Flight 93 National Memorial": {
  "title": "Flight 93 National Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/A_tour_of_the_Flight_93_National_Memorial_-_13.jpg/960px-A_tour_of_the_Flight_93_National_Memorial_-_13.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0567,
  "lng": -78.9058,
  "site": "https://www.nps.gov/flni/index.htm",
  "about": "联合航空93号国家纪念馆（英语：Flight 93 National Memorial）是位于美国东部宾夕法尼亚州的一处国家纪念景区，园区实际位置是在桑莫塞郡石溪镇（Stonycreek Township, PA）范围内，位在因坠机事件而闻名的尚克斯维尔（Shanksville）北方约3.2公里处。\n纪念馆的设计是保罗和米莱娜·默多克 (Milena Murdoch)的作品《拥抱新月》的修改版本，纪念馆于 2015年9月10日开放，位于一道小山丘上，能够俯瞰坠机现场和刻有遇难者姓名的白色大理石墙。",
  "lang": "zh",
  "page": "聯合航空93號國家紀念館"
 },
 "Idlewild and Soak Zone": {
  "title": "Idlewild and Soak Zone",
  "img": "",
  "lat": 40.2611,
  "lng": -79.2814,
  "site": "http://www.idlewild.com/",
  "about": "Idlewild and Soak Zone, also known as Idlewild Park or simply Idlewild, is an amusement park in the Laurel Highlands near Ligonier, Pennsylvania, United States, about 50 miles (80 km) east of Pittsburgh. It has won several awards, including from industry publication Amusement Today, as the best children's park in the world.",
  "lang": "en",
  "page": "Idlewild and Soak Zone"
 },
 "Johnstown Flood National Memorial": {
  "title": "Johnstown Flood National Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/What_remains_of_the_South_Fork_Dam_%2811717678065%29.jpg/960px-What_remains_of_the_South_Fork_Dam_%2811717678065%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.3456,
  "lng": -78.7786,
  "site": "https://www.nps.gov/jofl/index.htm",
  "about": "The Johnstown Flood National Memorial is a unit of the United States National Park Service in Cambria County, Pennsylvania, United States. Established in 1964 through legislation signed by President Lyndon B. Johnson, it pays tribute to the thousands of victims of the Johnstown Flood, who were injured or killed on May 31, 1889 when the South Fork Dam ruptured.",
  "lang": "en",
  "page": "Johnstown Flood National Memorial"
 },
 "Yale University": {
  "title": "Yale University",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Yale_University_Shield_1.svg/960px-Yale_University_Shield_1.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3164,
  "lng": -72.9222,
  "site": "https://yale.edu",
  "about": "耶鲁大学（英语：Yale University），简称耶鲁（英语：Yale），是一所坐落于美国康涅狄格州纽黑文市的私立研究型大学，是美洲大学协会的十二个创始校成员之一，及NCAA体育赛事联盟常春藤盟校的成员。学校最初于1701年10月9日，以“大学学院”之名成立，是全美第三古老的高等学府。校方为了感谢伊利胡·耶鲁（英属东印度公司总裁）的捐助，而在1718年改名为“耶鲁学院”。学院最初旨在为公理会培养神学与圣典语言学人才，其后自1777年起加入了人文与科学教育课程。19世纪期间，学校增设了多所研究生与专业学院，更于1861年颁发了美国第一个博士学位。1886年，耶鲁正式以现代大学的运作模式办学。\n耶鲁大学的各个学术单位被归入12所学院里：最原始的本科学院、文理研究院及10所专业学科学院。尽管大学是由耶鲁校董会所管理，但每个学院都有权编制、修改及监察自己的学位课程。除了纽黑文市中心的中央（本部）校园外，耶鲁还在该市的西部建设了多个体育场所（包括了耶鲁体育场）及西黑文校园，亦在新英格兰地区拥有多个森林与自然保育区。截至2015年6月30日，耶鲁的捐款回赠达到256亿美元，金额在全球教育机构中位列第二。",
  "lang": "zh",
  "page": "耶鲁大学"
 },
 "Yale University Art Gallery": {
  "title": "Yale University Art Gallery",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Yale_University_Art_Gallery_exterior.jpg/960px-Yale_University_Art_Gallery_exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3085,
  "lng": -72.931,
  "site": "http://artgallery.yale.edu",
  "about": "耶鲁大学美术馆（英语：Yale University Art Gallery）位于美国康涅狄格州纽黑文耶鲁大学校园的几栋建筑中，以收藏意大利早期绘画、非洲雕塑，和现代艺术著称。",
  "lang": "zh",
  "page": "耶鲁大学美术馆"
 },
 "Peabody Museum of Natural History": {
  "title": "Peabody Museum of Natural History",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Yale_Peabody_Museum_%2854106346944%29.jpg/960px-Yale_Peabody_Museum_%2854106346944%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3158,
  "lng": -72.921,
  "site": "http://www.peabody.yale.edu",
  "about": "皮博迪自然史博物馆（英语：Peabody Museum of Natural History）位于美国康涅狄格州纽黑文惠特尼大道170号，属于耶鲁大学，是世界上历史最悠久，规模最大，藏品最丰富的大学自然史博物馆之一。",
  "lang": "zh",
  "page": "皮博迪自然史博物館"
 },
 "Beinecke Rare Book and Manuscript Library": {
  "title": "Beinecke Rare Book and Manuscript Library",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Beinecke_Rare_Book_%26_Manuscript_Library_%2854106261813%29.jpg/960px-Beinecke_Rare_Book_%26_Manuscript_Library_%2854106261813%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3116,
  "lng": -72.9272,
  "site": "http://beinecke.library.yale.edu/",
  "about": "拜内克古籍善本图书馆（Beinecke Rare Book and Manuscript Library）是1963年拜内克家族的礼物，由普利兹克奖建筑师戈登·邦沙夫特设计，位于纽黑文耶鲁校园中心的华尔街121号休伊特方庭（Hewitt Quadrangle），又名“拜内克广场”（Beinecke Plaza）。，是世界上最大的专为保存珍贵书籍和手稿的建筑。",
  "lang": "zh",
  "page": "拜内克古籍善本图书馆"
 },
 "Yale Center for British Art": {
  "title": "Yale Center for British Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Yale_Center_for_British_Art_%2854106458295%29.jpg/960px-Yale_Center_for_British_Art_%2854106458295%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3079,
  "lng": -72.9309,
  "site": "http://britishart.yale.edu",
  "about": "耶鲁大学英国艺术中心（Yale Center for British Art）位于美国康涅狄格州纽黑文市中心，是英国以外规模最大，最全面的英国艺术收藏地点。收藏的绘画，雕塑，素描，版画，手稿，反映了从伊丽莎白时期起，英国的艺术和文化的发展。",
  "lang": "zh",
  "page": "耶鲁大学英国艺术中心"
 },
 "Frank Pepe Pizzeria Napoletana": {
  "title": "Frank Pepe Pizzeria Napoletana",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Frank_Pepe_%2820663%29.jpg/960px-Frank_Pepe_%2820663%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3029,
  "lng": -72.9169,
  "site": "http://www.pepespizzeria.com/",
  "about": "Frank Pepe Pizzeria Napoletana, commonly known as Frank Pepe's or simply Pepe's (), is a New Haven style pizzeria chain based in Connecticut, with their flagship restaurant in the Wooster Square neighborhood of New Haven, Connecticut, at 163 Wooster Street and originator of New Haven-style pizza. Opened in 1925, it is one of the oldest and best known pizzerias in the United States.",
  "lang": "en",
  "page": "Frank Pepe Pizzeria Napoletana"
 },
 "Louis' Lunch": {
  "title": "Louis' Lunch",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Louis%27_Lunch%27s_Front.jpg/960px-Louis%27_Lunch%27s_Front.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3064,
  "lng": -72.9303,
  "site": "http://louislunch.com",
  "about": "Louis' Lunch is a hamburger restaurant in New Haven, Connecticut, that claims to be the first restaurant to serve hamburgers and the oldest continuously operated hamburger restaurant in the United States. It was opened as a small lunch wagon in 1895 by Louis Lassen, and was one of the first places in the U.S. to serve steak sandwiches. According to Louis' Lunch, the hamburger was created in 1900 in response to a customer's hurried request for a lunch to go.",
  "lang": "en",
  "page": "Louis' Lunch"
 },
 "East Rock Park": {
  "title": "East Rock Park",
  "img": "",
  "lat": 41.33,
  "lng": -72.9044,
  "about": "East Rock Park is a park in the city of New Haven and the town of Hamden, Connecticut, that is operated as a New Haven city park. The park surrounds and includes the mountainous ridge named East Rock and was developed with naturalistic landscaping. The entire 427-acre (173 ha) park is listed on the National Register of Historic Places.",
  "lang": "en",
  "page": "East Rock Park"
 },
 "Lighthouse Point Park": {
  "title": "Lighthouse Point Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Five_Mile_Point_Light_and_Lighthouse_Point_Park%2C_New_Haven.jpg/960px-Five_Mile_Point_Light_and_Lighthouse_Point_Park%2C_New_Haven.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.25,
  "lng": -72.9025,
  "site": "https://www.newhavenct.gov/gov/depts/parks/our_parks/lighthouse_point.htm",
  "about": "Lighthouse Point Park is a park in the city of New Haven, Connecticut, that is operated as a New Haven city park. The 82-acre park is located at the eastern point of New Haven Harbor in the East Shore neighborhood, and affords a view of Downtown New Haven.\nThe park features the deactivated Five Mile Point Light, which is open for tours on special events, and the Lighthouse Point Carousel, which is operated seasonally.",
  "lang": "en",
  "page": "Lighthouse Point Park"
 },
 "Mystic Seaport": {
  "title": "Mystic Seaport",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Mystic_Shipyard_aerial_by_Don_Ramey_Logan.jpg/960px-Mystic_Shipyard_aerial_by_Don_Ramey_Logan.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3614,
  "lng": -71.9644,
  "site": "http://www.mysticseaport.org/",
  "about": "Mystic Seaport Museum (founded as Marine Historical Association) is a maritime museum in Mystic, Connecticut, and the largest  in the United States. Its 19-acre (7.7 ha) site holds a collection of ships and boats and a re-creation of a 19th-century seaport village consisting of more than 60 historic buildings, including many rare commercial structures that were moved to the site and meticulously restored. As of 2016, the museum received about 250,000 visitors each year.",
  "lang": "en",
  "page": "Mystic Seaport"
 },
 "Mystic Aquarium": {
  "title": "Mystic Aquarium",
  "img": "",
  "lat": 41.3736,
  "lng": -71.9528,
  "site": "http://www.mysticaquarium.org",
  "about": "Mystic Aquarium is a marine aquarium in Mystic, Connecticut. It is one of only three U.S. facilities holding Steller sea lions, and it has the only beluga whales in New England. Special exhibits include the largest outdoor beluga whale habitat in the United States, a ray and shark touch pool, an African penguin exhibit, a jelly gallery, and the new World of Wonders (W.O.W.",
  "lang": "en",
  "page": "Mystic Aquarium"
 },
 "Mystic River Bascule Bridge": {
  "title": "Mystic River Bascule Bridge",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Mystic_River_Bascule_Bridge_closing.JPG/960px-Mystic_River_Bascule_Bridge_closing.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3547,
  "lng": -71.9686,
  "about": "The Mystic River Bascule Bridge is a bascule bridge spanning the Mystic River in Mystic, Connecticut in the United States. It carries vehicle and foot traffic directly into the tourist district of town via 33 ft-wide (10 m) Main Street (U.S. Route 1).",
  "lang": "en",
  "page": "Mystic River Bascule Bridge"
 },
 "Submarine Force Library and Museum": {
  "title": "Submarine Force Library and Museum",
  "img": "https://upload.wikimedia.org/wikipedia/commons/b/ba/UGM-84_Harpoon_at_Submarine_Force_Museum_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.3897,
  "lng": -72.0892,
  "site": "http://www.ussnautilus.org",
  "about": "The United States Navy Submarine Force Library and Museum is located on the Thames River in Groton, Connecticut. It is the only submarine museum managed exclusively by the Naval History & Heritage Command division of the Navy, and this makes it a repository for many special submarine items of national significance, including USS Nautilus (SSN-571). Visitors may take a 30-minute self-guided audio tour of the Nautilus.",
  "lang": "en",
  "page": "Submarine Force Library and Museum"
 },
 "Valley Railroad (Connecticut)": {
  "title": "Valley Railroad (Connecticut)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Valley_Railroad_%28Connecticut%29_2.jpg/960px-Valley_Railroad_%28Connecticut%29_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.essexsteamtrain.com/",
  "about": "The Valley Railroad (reporting mark VALE), operating under the name Essex Steam Train and Riverboat, is a heritage railroad based in Essex, Connecticut on tracks of the Connecticut Valley Railroad, which was founded in 1868. The company began operations in 1971 between Deep River and Essex, and has since reopened additional parts of the former Connecticut Valley Railroad line. It operates the Essex Steam Train and the Essex Clipper Dinner Train.",
  "lang": "en",
  "page": "Valley Railroad (Connecticut)"
 },
 "Foxwoods Resort Casino": {
  "title": "Foxwoods Resort Casino",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Foxwood_Casino.JPG/960px-Foxwood_Casino.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4739,
  "lng": -71.9581,
  "site": "http://www.foxwoods.com",
  "about": "Foxwoods Resort Casino is an integrated resort owned and operated by the Mashantucket Pequot Tribal Nation on their reservation located in Ledyard, Connecticut. Including six casinos, the resort covers an area of 9,000,000 sq ft (840,000 m2). The casinos have more than 250 gaming tables for blackjack, craps, roulette, and poker, and have more than 5,500 slot machines. The casinos also have several restaurants, among them a Hard Rock Cafe.",
  "lang": "en",
  "page": "Foxwoods Resort Casino"
 },
 "Mohegan Sun": {
  "title": "Mohegan Sun",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Mohegan_Sun_3.jpg/960px-Mohegan_Sun_3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4922,
  "lng": -72.0914,
  "site": "https://mohegansun.com/",
  "about": "Mohegan Sun is a large casino and entertainment complex located on 240 acres (97 ha) of the Mohegan Indian Reservation in Uncasville, Connecticut, United States, along the banks of the Thames River. It is owned and operated by the federally recognized Mohegan Tribe. The resort first opened on October 12, 1996 and has since become one of the largest casinos in the United States by gaming space.",
  "lang": "en",
  "page": "Mohegan Sun"
 },
 "Mashantucket Pequot Museum and Research Center": {
  "title": "Mashantucket Pequot Museum and Research Center",
  "img": "https://upload.wikimedia.org/wikipedia/commons/6/66/StudioEIS_Mashantucket_Pequot_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "site": "https://www.pequotmuseum.org",
  "about": "The Mashantucket Pequot Museum and Research Center is a museum of Native American culture in Mashantucket, Connecticut, owned and operated by the Mashantucket Pequot Tribal Nation.",
  "lang": "en",
  "page": "Mashantucket Pequot Museum and Research Center"
 },
 "Stonington (borough), Connecticut": {
  "title": "Stonington (borough), Connecticut",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Stonington_light.png/960px-Stonington_light.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3344,
  "lng": -71.9058,
  "about": "斯托宁顿（英语：Stonington）是位于美国康涅狄格州新伦敦县的一个自治市。",
  "lang": "zh",
  "page": "斯托寧頓 (康乃狄克州自治市)"
 },
 "Watch Hill, Rhode Island": {
  "title": "Watch Hill, Rhode Island",
  "img": "",
  "lat": 41.3136,
  "lng": -71.8497,
  "about": "Watch Hill is an affluent coastal neighborhood and census-designated place in the town of Westerly, Rhode Island. As of the 2020 census, Watch Hill had a population of 212. It sits at the most-southwestern point in Rhode Island. It came to prominence in the late 19th and early 20th century as an exclusive summer resort, with wealthy families building sprawling Victorian-style \"cottages\" along the peninsula.",
  "lang": "en",
  "page": "Watch Hill, Rhode Island"
 },
 "Mark Twain House": {
  "title": "Mark Twain House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Mark_Twain_House_%26_Museum_%2855618783510%29.jpg/960px-Mark_Twain_House_%26_Museum_%2855618783510%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7671,
  "lng": -72.7014,
  "site": "http://www.marktwainhouse.org/",
  "about": "The Mark Twain House and Museum in Hartford, Connecticut, was the home of Samuel Langhorne Clemens (Mark Twain) and his family from 1874 to 1891. The Clemens family had it designed by Edward Tuckerman Potter and built in the America High Gothic style. Clemens biographer Justin Kaplan has called it \"part steamboat, part medieval fortress and part cuckoo clock.",
  "lang": "en",
  "page": "Mark Twain House"
 },
 "Harriet Beecher Stowe House (Hartford, Connecticut)": {
  "title": "Harriet Beecher Stowe House (Hartford, Connecticut)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Stowe_Center_for_Literary_Activism_%2855618577734%29.jpg/960px-Stowe_Center_for_Literary_Activism_%2855618577734%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.767,
  "lng": -72.7008,
  "site": "https://www.harrietbeecherstowecenter.org/",
  "about": "Edit\n\nThe Stowe Center for Literary Activism  is a history museum and National Historic Landmark at 73 Forest Street in Hartford, Connecticut that was once the home of Harriet Beecher Stowe, author of the 1852 novel Uncle Tom's Cabin. Stowe lived in this house for the last 23 years of her life. It was her family's second home in Hartford. The 5,000 sq ft (460 m2) cottage-style house is located adjacent to the Mark Twain House and is open to the public.",
  "lang": "en",
  "page": "Harriet Beecher Stowe House (Hartford, Connecticut)"
 },
 "Wadsworth Atheneum": {
  "title": "Wadsworth Atheneum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Wadsworth_Atheneum_%2855614502701%29.jpg/960px-Wadsworth_Atheneum_%2855614502701%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7633,
  "lng": -72.6739,
  "site": "https://www.thewadsworth.org/",
  "about": "沃兹沃思学会（英文：Wadsworth Atheneum）是美国康涅狄格州首府哈特福德市中心一座城堡般的建筑，它是全美国最古老的公共艺术博物馆，康涅狄格州最大的艺术博物馆，广泛收藏法国和美国印象派绘画，哈得逊河学派风景画，现代主义杰作和当代艺术作品，以及美国早期家具和装饰艺术。",
  "lang": "zh",
  "page": "沃兹沃思学会"
 },
 "Connecticut State Capitol": {
  "title": "Connecticut State Capitol",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Connecticut_State_Capitol_%2855617356712%29.jpg/960px-Connecticut_State_Capitol_%2855617356712%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7642,
  "lng": -72.6822,
  "about": "康涅狄格州议会大厦（英语：Connecticut State Capitol）为康涅狄格州议会参众两院，以及州长办公室所在地，位于美国康涅狄格州首府哈特福德的议会大道以北，布什内尔公园以南。\n1971年，康涅狄格州议会大厦被列为国家历史地标。",
  "lang": "zh",
  "page": "康涅狄格州议会大厦"
 },
 "Connecticut Science Center": {
  "title": "Connecticut Science Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Connecticut_Science_Center_from_the_Riverfront_%2855622268714%29.jpg/960px-Connecticut_Science_Center_from_the_Riverfront_%2855622268714%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7644,
  "lng": -72.6697,
  "site": "https://ctsciencecenter.org/",
  "about": "The Connecticut Science Center is a nine-story museum located on the Connecticut River in Hartford, Connecticut designed by César Pelli & Associates, which opened on June 12, 2009. The building measures a total of 154,000 square feet (14,300 m2), including 40,000 square feet (3,700 m2) of interactive exhibits consisting of videos, audios, visuals, tactile components, programs, and live demonstrations.",
  "lang": "en",
  "page": "Connecticut Science Center"
 },
 "Gillette Castle State Park": {
  "title": "Gillette Castle State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/GilletteCastleCT%284%29_AM_1504_Vibrant.jpg/960px-GilletteCastleCT%284%29_AM_1504_Vibrant.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4222,
  "lng": -72.4286,
  "site": "https://www.ct.gov/deep/cwp/view.asp?A=2716&Q=325204",
  "about": "Gillette Castle State Park straddles the towns of East Haddam and Lyme, Connecticut in the United States, sitting high above the Connecticut River. The mansion was designed and built by William Gillette (1853–1937), an American actor most famous for his portrayal of Sherlock Holmes on stage. Gillette lived here from 1919 until his death in 1937. The State of Connecticut purchased the property in 1943 for $29,000.",
  "lang": "en",
  "page": "Gillette Castle State Park"
 },
 "Dinosaur State Park and Arboretum": {
  "title": "Dinosaur State Park and Arboretum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Dinosaur_State_Park_%28Rocky_Hill%2C_CT%29_-_dome.JPG/960px-Dinosaur_State_Park_%28Rocky_Hill%2C_CT%29_-_dome.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.6508,
  "lng": -72.6578,
  "site": "https://portal.ct.gov/DEEP/State-Parks/Parks/Dinosaur-State-Park",
  "about": "Dinosaur State Park and Arboretum is a state-owned natural history preserve occupying 80 acres (32 ha) in the town of Rocky Hill, Connecticut. The state park protects one of the largest dinosaur track sites in North America. The park was created in recognition of fossil trackways embedded in sandstone from the beginning of the Jurassic period, about 200 million years ago. The facility is managed by the Connecticut Department of Energy and Environmental Protection.",
  "lang": "en",
  "page": "Dinosaur State Park and Arboretum"
 },
 "Lake Compounce": {
  "title": "Lake Compounce",
  "img": "https://upload.wikimedia.org/wikipedia/commons/0/04/Lake_Compounce_Main_Gate.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.6417,
  "lng": -72.9233,
  "site": "http://www.lakecompounce.com/",
  "about": "Lake Compounce is an amusement park located in Bristol and Southington, Connecticut that opened in 1846. It is the oldest continuously operating amusement park in the United States.\nIt spans 332 acres (134 ha), which includes a beach and a water park called Crocodile Cove, both included in the price of admission.",
  "lang": "en",
  "page": "Lake Compounce"
 },
 "Elizabeth Park (Connecticut)": {
  "title": "Elizabeth Park (Connecticut)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Elizabeth_Park_greenhouse_and_herb_garden%2C_August_10%2C_2008.jpg/960px-Elizabeth_Park_greenhouse_and_herb_garden%2C_August_10%2C_2008.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7761,
  "lng": -72.7189,
  "about": "Elizabeth Park is a city park located in Hartford and West Hartford, Connecticut. It covers 102 acres and is listed on the National Register of Historic Places. The park is owned by the City of Hartford, and jointly maintained by the City and the Elizabeth Park Conservancy. Located on land formerly owned by financier Charles M. Pond, it was taken over by the City of Hartford in 1897.",
  "lang": "en",
  "page": "Elizabeth Park (Connecticut)"
 },
 "New England Air Museum": {
  "title": "New England Air Museum",
  "img": "",
  "lat": 41.9471,
  "lng": -72.6915,
  "site": "http://www.neam.org/",
  "about": "The New England Air Museum (NEAM) is an American aerospace museum located adjacent to Bradley International Airport in Windsor Locks, Connecticut. The museum consists of three display hangars with additional storage and restoration hangars. Its collections include aircraft ranging from early flying machines to supersonic jets, as well as engines, and other pieces of flight-related equipment.",
  "lang": "en",
  "page": "New England Air Museum"
 },
 "Brown University": {
  "title": "Brown University",
  "img": "",
  "lat": 41.826,
  "lng": -71.403,
  "site": "https://www.brown.edu/",
  "about": "布朗大学（英语：Brown University），简称布朗（英语：Brown），位于美国罗德岛州普罗维登斯市，是美国八所著名常春藤盟校之一，布朗大学也是美国第一所接受任何宗教背景的学生入学的学府，前身为1764年创立的美洲新英格兰英属罗德岛和普罗维登斯殖民地学院（英语：College in the English Colony of Rhode Island and Providence Plantations, In New England, In America）。\n布朗大学的入学竞争极为激烈，是全美所有具有博士授予权的机构中列于第6最低的录取率。截止2017年，共有7位校友及教职工曾获得诺贝尔奖（其中1位校友）。",
  "lang": "zh",
  "page": "布朗大学"
 },
 "Rhode Island School of Design Museum": {
  "title": "Rhode Island School of Design Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/RISD_Museum_of_Art_Chace_Center_entrance.jpg/960px-RISD_Museum_of_Art_Chace_Center_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.8268,
  "lng": -71.4072,
  "site": "http://www.risdmuseum.org/",
  "about": "The Museum of Art, Rhode Island School of Design, commonly known as the Rhode Island School of Design Museum (RISD Museum), is the art museum of the Rhode Island School of Design, a private art school in Providence, Rhode Island, United States. The museum was co-founded with the school in 1877. It is the 20th-largest art museum in the United States, and has seven curatorial departments.",
  "lang": "en",
  "page": "Rhode Island School of Design Museum"
 },
 "WaterFire": {
  "title": "WaterFire",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Waterfire_flicker_image_4.jpg/960px-Waterfire_flicker_image_4.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "WaterFire is an immersive public art event by Barnaby Evans presented on the rivers of downtown Providence, Rhode Island. It was first created by Evans in 1994 to celebrate the tenth anniversary of First Night Providence, and has since become a free public art installation.",
  "lang": "en",
  "page": "WaterFire"
 },
 "Rhode Island State House": {
  "title": "Rhode Island State House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/2021_Rhode_Island_State_House_from_east.jpg/960px-2021_Rhode_Island_State_House_from_east.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.8308,
  "lng": -71.415,
  "site": "http://sos.ri.gov/divisions/Civics-And-Education/State-House-Tour/",
  "about": "罗德岛州议会大厦（Rhode Island State House）位于美国罗德岛州首府普罗维登斯的市中心与史密斯山交界处，新古典主义建筑，罗德岛州议会、州长办公室所在地。",
  "lang": "zh",
  "page": "罗德岛州议会大厦"
 },
 "College Hill Historic District (Providence, Rhode Island)": {
  "title": "College Hill Historic District (Providence, Rhode Island)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/309_Benefit_and_First_Unitarian_Church_Providence%2C_Rhode_Island%2C_2_April_2011_-_Flickr_-_PhillipC_%281%29.jpg/960px-309_Benefit_and_First_Unitarian_Church_Providence%2C_Rhode_Island%2C_2_April_2011_-_Flickr_-_PhillipC_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.8264,
  "lng": -71.4033,
  "about": "The College Hill Historic District is located in the College Hill neighborhood of Providence, Rhode Island. It was designated a National Historic Landmark District on December 30, 1970. The College Hill local historic district, established in 1960 (and expanded in 1990), partially overlaps the national landmark district.",
  "lang": "en",
  "page": "College Hill Historic District (Providence, Rhode Island)"
 },
 "Federal Hill, Providence, Rhode Island": {
  "title": "Federal Hill, Providence, Rhode Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/DePasquale_Fountain%2C_Providence.jpg/960px-DePasquale_Fountain%2C_Providence.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.82,
  "lng": -71.43,
  "about": "Federal Hill is a neighborhood in Providence, Rhode Island. It lies immediately west of the city's Downtown, across Interstate 95. Since the late 19th century, Federal Hill has been an enclave of Providence's Italian American community; today the neighborhood is noted for its abundance of Italian restaurants, markets, and cultural establishments.",
  "lang": "en",
  "page": "Federal Hill, Providence, Rhode Island"
 },
 "Roger Williams Park Zoo": {
  "title": "Roger Williams Park Zoo",
  "img": "",
  "lat": 41.7899,
  "lng": -71.4163,
  "site": "https://www.rwpzoo.org/",
  "about": "The Roger Williams Park Zoo of Providence, Rhode Island, contains more than 800 animals in natural settings from more than 100 species from around the world. In 1986, the zoo became the first zoo in New England to earn accreditation from the Association of Zoos and Aquariums. Founded in 1872, the zoo is the third oldest zoo in the nation. The zoo and the nearby Carousel Village are some of the main attractions of Roger Williams Park.",
  "lang": "en",
  "page": "Roger Williams Park Zoo"
 },
 "Providence Children's Museum": {
  "title": "Providence Children's Museum",
  "img": "",
  "about": "The Providence Children's Museum (PCM) is a non-profit children's museum in Providence, Rhode Island. The museum is located at 100 South Street in the city's Jewelry District. It occupied the historic Pitcher-Goff House in Pawtucket prior to moving to its current location in 1997.",
  "lang": "en",
  "page": "Providence Children's Museum"
 },
 "Battleship Cove": {
  "title": "Battleship Cove",
  "img": "https://upload.wikimedia.org/wikipedia/commons/2/2a/ParkCoveBattleship.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.7061,
  "lng": -71.1633,
  "site": "https://www.battleshipcove.org/",
  "about": "Battleship Cove is a nonprofit maritime museum and war memorial in Fall River, Massachusetts, United States.  Featuring the world's largest collection of World War II-era naval vessels, it is home to the highly-decorated battleship USS Massachusetts. It is located at the heart of the waterfront at the confluence of the Taunton River and Mount Hope Bay and lies partially beneath the Braga Bridge and adjacent to Fall River Heritage State Park.",
  "lang": "en",
  "page": "Battleship Cove"
 },
 "The Breakers": {
  "title": "The Breakers",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Breakers_01.jpg/960px-Breakers_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4697,
  "lng": -71.2986,
  "about": "听涛山庄（英语：The Breakers）是范德比尔特家族所有的豪宅之一，是美国镀金时代（Gilded Age）最具代表性的宏伟庄园，位于美国罗得岛州新港。这座建筑现在对公众开放。听涛山庄是科尼利厄斯范德比尔特的夏季别墅，外观是意大利文艺复兴式风格，修建于1893年至1895年。",
  "lang": "zh",
  "page": "聽濤山莊"
 },
 "Marble House": {
  "title": "Marble House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Marble_House%2C_Newport_RI.jpg/960px-Marble_House%2C_Newport_RI.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4621,
  "lng": -71.3056,
  "about": "大理石屋（英语：Marble House）是美国镀金时代庄园之一，位于罗德岛州新港。这座建筑是奥尔瓦·贝尔蒙特和威廉·基萨姆·范德比尔特的住宅，由建筑家理察·莫里斯·亨特设计，在1892年竣工。这座建筑是美国的国家史迹名录和美国国家历史名胜。",
  "lang": "zh",
  "page": "大理石屋"
 },
 "The Elms (Newport, Rhode Island)": {
  "title": "The Elms (Newport, Rhode Island)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/The_Elms_-_Rhode_Island.jpg/960px-The_Elms_-_Rhode_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4778,
  "lng": -71.3089,
  "site": "http://www.newportmansions.org/explore/the-elms",
  "about": "The Elms is a large mansion (sometimes facetiously called a \"summer cottage\") located at 367 Bellevue Avenue, Newport, Rhode Island, completed in 1901. The architect Horace Trumbauer (1868–1938) designed it for the coal baron Edward Julius Berwind (1848–1936), taking inspiration from the 18th century Château d'Asnières in Asnières-sur-Seine, France. C. H. Miller and E. W. Bowditch, working closely with Trumbauer, designed the gardens and landscape.",
  "lang": "en",
  "page": "The Elms (Newport, Rhode Island)"
 },
 "Rosecliff": {
  "title": "Rosecliff",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Rosecliff_%281308020662%29.jpg/960px-Rosecliff_%281308020662%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4653,
  "lng": -71.3056,
  "about": "Rosecliff is a Gilded Age mansion of Newport, Rhode Island, now open to the public as a historic house museum.  The house has also been known as the Hermann Oelrichs House or the J. Edgar Monroe House.\nIt was built 1898–1902 by Theresa Fair Oelrichs, a silver heiress from Nevada, whose father James Graham Fair was one of the four partners in the Comstock Lode. She was the wife of Hermann Oelrichs, American agent for Norddeutscher Lloyd steamship line.",
  "lang": "en",
  "page": "Rosecliff"
 },
 "Newport Cliff Walk": {
  "title": "Newport Cliff Walk",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Cliff_Walk_-_Newport%2C_Rhode_Island%2C_USA_-_August_15%2C_2015_03.jpg/960px-Cliff_Walk_-_Newport%2C_Rhode_Island%2C_USA_-_August_15%2C_2015_03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4672,
  "lng": -71.3021,
  "about": "The Newport Cliff Walk is considered one of the top attractions in Newport, Rhode Island, in the United States. It is a 3.5-mile (5.6 km) public access walkway that borders the shore line. It has been designated a National Recreation Trail, the first in New England.\nThe Cliff Walk starts from the east end of Bailey's Beach to the western end of First Beach.",
  "lang": "en",
  "page": "Newport Cliff Walk"
 },
 "Brenton Point State Park": {
  "title": "Brenton Point State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Brenton_Point_State_Park_building%2C_Newport_Rhode_Island.jpg/960px-Brenton_Point_State_Park_building%2C_Newport_Rhode_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4486,
  "lng": -71.355,
  "site": "https://riparks.ri.gov/parks/brenton-point-state-park",
  "about": "Brenton Point State Park is a public recreation area occupying 89 acres (36 ha) at the southwestern tip of Aquidneck Island in the city of Newport, Rhode Island. The state park offers wide vistas of the Atlantic Ocean where it meets Narragansett Bay. The park lies adjacent to the Newport Country Club, part of Newport's Ocean Drive Historic District.",
  "lang": "en",
  "page": "Brenton Point State Park"
 },
 "International Tennis Hall of Fame": {
  "title": "International Tennis Hall of Fame",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/ITHF_V_Gray%2BYellow.jpg/960px-ITHF_V_Gray%2BYellow.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4828,
  "lng": -71.3082,
  "site": "http://www.tennisfame.com/",
  "about": "国际网球名人堂（英语：International Tennis Hall of Fame），位在美国罗德岛州纽波特的纽波特赌场，其成立目的是为了荣耀对网球运动具有杰出贡献的球员和人士。国际网球名人堂园区中包括一座博物馆、一个草地网球场，及一座室内网球场。",
  "lang": "zh",
  "page": "国际网球名人堂"
 },
 "Fort Adams": {
  "title": "Fort Adams",
  "img": "https://upload.wikimedia.org/wikipedia/commons/2/20/FortAdamsNewportRI.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.4787,
  "lng": -71.3379,
  "site": "https://fortadams.org/",
  "about": "Fort Adams is a former United States Army post in Newport, Rhode Island, that was established on July 4, 1799, as a First System coastal fortification, named for the American Founding Father and president John Adams, who was in office at the time. Its first commanding officer was Captain John Henry, who was later instrumental in starting the War of 1812. The current Fort Adams was built between 1824 and 1857 under the Third System of coastal forts; it is part of Fort Adams State Park today.",
  "lang": "en",
  "page": "Fort Adams"
 },
 "Green Animals Topiary Garden": {
  "title": "Green Animals Topiary Garden",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/IMG_3915_-_panoramio.jpg/960px-IMG_3915_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.6,
  "lng": -71.2746,
  "about": "The Green Animals Topiary Garden, located in Portsmouth, Rhode Island, is the oldest and most northern topiary garden in the United States. The 7-acre (28,000 m2) estate overlooks the Narragansett Bay. It contains a large collection of topiaries including eighty sculptured trees. Favorites include teddy bears, a camel, a giraffe, an ostrich, an elephant and two bears made from sculptured California privet, yew, and English boxwood.",
  "lang": "en",
  "page": "Green Animals Topiary Garden"
 },
 "Block Island": {
  "title": "Block Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/HiRes_BlockIsland_Aerial_7-23-2015.jpg/960px-HiRes_BlockIsland_Aerial_7-23-2015.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.1697,
  "lng": -71.58,
  "site": "http://www.new-shoreham.com/",
  "about": "布洛克岛（Block Island）是美国的一座岛屿，位于罗德岛州华盛顿郡，行政上称为纽索尔罕（New Shoreham）。岛屿面积约25平方公里，距离罗德岛州本土约14公里、纽约长岛东端的蒙托克约23公里。岛屿名称来自于荷兰航行家阿德里安·布洛克。",
  "lang": "zh",
  "page": "布洛克島"
 },
 "Mohegan Bluffs": {
  "title": "Mohegan Bluffs",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Mohegan_Bluffs.jpg/960px-Mohegan_Bluffs.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.1523,
  "lng": -71.5546,
  "about": "The Mohegan Bluffs are large clay cliffs about 150 feet (46 m) high, located on the southern shore of Block Island. They got their name because the battle of the Niantic and the Mohegan took place here in the mid 16th century. The battle was over supremacy of the island, and the Mohegans were forced over the cliffs to their death by the native Niantic.",
  "lang": "en",
  "page": "Mohegan Bluffs"
 },
 "Freedom Trail": {
  "title": "Freedom Trail",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/USA-The_Freedom_Trail.JPG/960px-USA-The_Freedom_Trail.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.36,
  "lng": -71.0567,
  "site": "http://www.thefreedomtrail.org/",
  "about": "自由之路（英语：Freedom Trail）是一条红色（大部分是砖）标出的线路，经过波士顿市中心的16处重要的历史古迹。这条路长约4公里（2.5英里），从波士顿公园到查尔斯顿（Charlestown）的邦克山纪念碑（Bunker Hill Monument），颇受游客喜爱。其上会在沿线历史遗迹放置标记，除老南聚会所、老州议会大厦及保罗·热维尔故居需支付低额门票外，沿途的大部分景点均可免费或自愿捐款参观。自由之路是波士顿国家历史公园（Boston National Historical Park）的一部分，由自由之路基金会管理，其中的一部分已被列入较长的“波士顿港区步道”。\n自由之路最初是当地记者威廉·斯科菲尔德（William Schofield）的设想，自1951年起他便提议用一条步行道来连接这些地标。波士顿市长约翰·海因斯决定采纳斯科菲尔德的建议。1953年时已有每年4万名游客沿着自由之路参观沿途古迹。\n1974年在波士顿国家历史公园成立后，国家公园管理局在法尼尔厅一层设置了游客中心为参观者提供免费地图以及讲解服务。众多游客通过沿自由之路步行以了解美国从英国独立的历史。",
  "lang": "zh",
  "page": "自由之路"
 },
 "Boston Common": {
  "title": "Boston Common",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Aerial_View_Parkman_Bandstand_at_Boston_Common_2.jpg/960px-Aerial_View_Parkman_Bandstand_at_Boston_Common_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.355,
  "lng": -71.0656,
  "about": "波士顿公园（英语：Boston Common）是美国波士顿市中心的一个公园，创建于1634年，是美国最古老的城市公园之一。波士顿公园占地20公顷，周围是特莱蒙街（Tremont Street）、公园街（Park Street）、灯塔街（Beacon Street）、查尔斯街（Charles Street）和博伊尔斯顿街（Boylston Street），北侧为灯塔山。波士顿公园是绿宝石项链的一部分，绿宝石项链从波士顿公园向南延伸到罗克斯伯（Roxbury）的富兰克林公园（Franklin Park）。\n中央墓地位于波士顿公园得博伊尔斯顿街一侧。埋葬在此的塞缪尔·斯普拉格参与了波士顿茶叶事件和美国独立战争，他的儿子查尔斯·斯普拉格则是美国最早的诗人之一。",
  "lang": "zh",
  "page": "波士顿公园"
 },
 "Boston Public Garden": {
  "title": "Boston Public Garden",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Boston_Common_Lake_April_2025.jpg/960px-Boston_Common_Lake_April_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3542,
  "lng": -71.07,
  "about": "波士顿公共花园（Boston Public Garden）是波士顿市中心的一个大型公园，毗邻波士顿公园。",
  "lang": "zh",
  "page": "波士顿公共花园"
 },
 "Quincy Market": {
  "title": "Quincy Market",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Quincy_Market_%286226181026%29.jpg/960px-Quincy_Market_%286226181026%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.36,
  "lng": -71.055,
  "about": "昆西市场（Quincy Market）是一个历史悠久的市场建筑，位于美国波士顿市中心法尼尔厅附近。它建于1824-26年，以时任市长约西亚·昆西三世命名，他在没有征税或举债的情况下组织了该市场的建造。昆西市场是19世纪上半叶美国最大的市场建筑之一。\n\n昆西市场由亚历山大·帕里斯设计，是一座长方形建筑，高二层，长535英尺（163米），占地面积27,000平方英尺（2,500平方米）。主楼两侧为四层半的砖石建筑，称为北市场和南市场。 1966年，整个建筑群列为国家历史地标，并列入国家史迹名录。\n如今，昆西市场每年吸引着大量游客前往。其主楼内主要为各类小吃摊。两翼有外建的玻璃长廊，里面有一些纪念品店。",
  "lang": "zh",
  "page": "昆西市场"
 },
 "New England Aquarium": {
  "title": "New England Aquarium",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/New_England_Aquarium_%2854960820818%29.jpg/960px-New_England_Aquarium_%2854960820818%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3592,
  "lng": -71.0494,
  "site": "http://www.neaq.org",
  "about": "新英格兰水族馆位于美国马萨诸塞州波士顿的中央码头，始建于1969年，除了主展馆以外，还有一个西蒙斯IMAX影厅和新英格兰水族馆观鲸游轮。水族馆观鲸船每年4月至11月运行。新英格兰水族馆拥有超过22000名会员，每年超过130万游客参观。",
  "lang": "zh",
  "page": "新英格兰水族馆"
 },
 "Boston Children's Museum": {
  "title": "Boston Children's Museum",
  "img": "https://upload.wikimedia.org/wikipedia/en/a/a6/BCM_logo_FINAL_Horiz.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.3516,
  "lng": -71.0498,
  "site": "https://bostonchildrensmuseum.org",
  "about": "波士顿儿童博物馆（英语：Boston Children's Museum）是位于美国马萨诸塞州波士顿的一座儿童博物馆。",
  "lang": "zh",
  "page": "波士頓兒童博物館"
 },
 "Museum of Science (Boston)": {
  "title": "Museum of Science (Boston)",
  "img": "https://upload.wikimedia.org/wikipedia/commons/d/d9/The_Museum_of_Science_Boston_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.3675,
  "lng": -71.0711,
  "site": "https://www.mos.org/",
  "about": "科学博物馆（英语：Museum of Science），位于波士顿。美国较早的科学技术博物馆，",
  "lang": "zh",
  "page": "科学博物馆 (波士顿)"
 },
 "Museum of Fine Arts, Boston": {
  "title": "Museum of Fine Arts, Boston",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Museum_of_Fine_Arts%2C_Boston_%2854954248311%29.jpg/960px-Museum_of_Fine_Arts%2C_Boston_%2854954248311%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3394,
  "lng": -71.0942,
  "site": "http://www.mfa.org/",
  "about": "波士顿美术馆（英语：Museum of Fine Arts, Boston，简称MFA），位于美国马萨诸塞州波士顿，是全美最大综合性博物馆之一。\n其成立于1870年，最初设立于波士顿科普利广场，后于1909年迁至今处。波士顿美术馆收藏了超过50万件艺术品，涵盖不同文明和艺术门类。2025年共接待105万名参观者。",
  "lang": "zh",
  "page": "波士頓美術館"
 },
 "Isabella Stewart Gardner Museum": {
  "title": "Isabella Stewart Gardner Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/IsabellaStewartGardenerMuseumMainLobby.jpg/960px-IsabellaStewartGardenerMuseumMainLobby.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://www.gardnermuseum.org/",
  "about": "伊莎贝拉·斯图尔特·加德纳艺术博物馆（英语：Isabella Stewart Gardner Museum），是位于美国波士顿的私人艺术博物馆，其收藏包括绘画、雕塑、挂毯和装饰艺术。由艺术收藏家伊莎贝拉·斯图尔特·加德纳创立，她的遗嘱要求永久展出她收藏的艺术收藏品，以供公众永远教育和享受艺术。",
  "lang": "zh",
  "page": "伊莎貝拉·史都華·嘉納藝術博物館"
 },
 "Fenway Park": {
  "title": "Fenway Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/131023-F-PR861-033_Hanscom_participates_in_World_Series_pregame_events.jpg/960px-131023-F-PR861-033_Hanscom_participates_in_World_Series_pregame_events.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3464,
  "lng": -71.0978,
  "site": "http://mlb.mlb.com/bos/ballpark/index.jsp",
  "about": "芬威球场（英语：Fenway Park），是美国一座棒球场，座落于马萨诸塞州首府波士顿，目前为美国职棒大联盟波士顿红袜队的主场。此球场落成于1912年，为现今大联盟所使用中的最古老场地。",
  "lang": "zh",
  "page": "芬威球場"
 },
 "USS Constitution": {
  "title": "USS Constitution",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/USS_Constitution_fires_a_17-gun_salute.jpg/960px-USS_Constitution_fires_a_17-gun_salute.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3725,
  "lng": -71.0566,
  "site": "http://www.navy.mil/local/constitution/",
  "about": "宪法号轻型护卫舰（英语：USS Constitution，舷号IX-21）是美国海军创立时建造的首批军舰之一，也是目前美国海军舰龄最长的现役军舰。她是根据美国战争部长蒂莫西·皮克林草拟的命名指引命名，纪念美国宪法。\n宪法号在1794年动工建造，并在1797年下水服役，随即参与美法准战争和第一次巴巴里战争，保护遭受私掠的美国商船。1812年战争初期，宪法号立下显赫战功，先后在三场海战单独击毁或俘获四艘英国皇家海军军舰，且没有受到严重伤害。这为宪法号赢得“老铁壳”（Old Ironsides）的称号。\n1812年战争结束后，宪法号曾经派驻地中海和太平洋地区，并且在1843年进行环球航行。随着风帆战列舰逐渐落伍，宪法号在1855年改装为非战斗军舰，直至1881年退役为止。由于宪法号舰体严重腐朽，维修费用高昂，海军曾经考虑将宪法号用作靶舰击沉，但消息曝光后引起美国公众强烈反弹。经过数次公众筹款和义卖，宪法号先在1907年改为博物馆舰，再在1925年进入船坞全面翻修。1931年宪法号重新服役，并持续至今。\n宪法号自1934年起就在波士顿对外开放。目前宪法号停泊于旧查尔斯顿海军造船厂，也是“自由之路”的地标之一。",
  "lang": "zh",
  "page": "憲法號巡防艦"
 },
 "Bunker Hill Monument": {
  "title": "Bunker Hill Monument",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Bunker_hill_2009.JPG/960px-Bunker_hill_2009.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3764,
  "lng": -71.0608,
  "about": "邦克山纪念碑（英语：Bunker Hill Monument）是美国最早的纪念碑之一，用以纪念1775年6月17日在此发生的邦克山战役，英军与北美殖民地民兵之间的第一次重大冲突。高221英尺（67米）的花岗岩石碑竖立于1827年至1843年之间，座落在波士顿的查尔斯顿区（英语：Charlestown）。",
  "lang": "zh",
  "page": "邦克山纪念碑"
 },
 "Old State House (Boston)": {
  "title": "Old State House (Boston)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Old_State_House%2C_Washington_St%2C_Boston_%28493457%29_%2810773321993%29.jpg/960px-Old_State_House%2C_Washington_St%2C_Boston_%28493457%29_%2810773321993%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3588,
  "lng": -71.0575,
  "site": "http://www.bostonhistory.org",
  "about": "老州议会大厦（Old State House）是美国波士顿的一座古老的红砖建筑，兴建于1712-1713年，1711年第一座木质的市政厅（建于1657年）毁于火灾之后。老州议会大厦位于华盛顿街（Washington Street）和州街（State Street）的路口。这是波士顿最古老的公共建筑，也是自由之路的一站。",
  "lang": "zh",
  "page": "老州议会大厦"
 },
 "Massachusetts State House": {
  "title": "Massachusetts State House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Massachusetts_State_House_Boston_November_2016.jpg/960px-Massachusetts_State_House_Boston_November_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3582,
  "lng": -71.0637,
  "about": "马萨诸塞州议会大厦（Massachusetts State House）是马萨诸塞州议会和马萨诸塞州政府所在地，座落在波士顿的灯塔山山顶。",
  "lang": "zh",
  "page": "马萨诸塞州议会大厦"
 },
 "Old North Church": {
  "title": "Old North Church",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Old_North_Church%2C_Boston_%282025%29.jpg/960px-Old_North_Church%2C_Boston_%282025%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3664,
  "lng": -71.0544,
  "site": "https://www.oldnorth.com/",
  "about": "老北教堂（Old North Church），正式名称为波士顿市基督教堂（Christ Church in the City of Boston），位于美国波士顿北区（North End）的撒冷街（Salem Street）193号，在美国革命期间，著名的信号“如果从陆路来，点一盏灯；如果从海路来，点两盏灯”据说就是从此发送。这句话与1775年4月18日保罗·里维尔的午夜快马报信有关，发生在列克星敦和康科德战役之前。\n老北教堂是美国圣公会马萨诸塞教区的一个堂区。这座教堂是波士顿仍在使用的最古老的教堂建筑，被列为国家历史地标。这座教堂内有一尊乔治·华盛顿的半身像，拉法叶侯爵说这是他最好的肖像。\n老北教堂兴建于1723年，灵感来自英国建筑师雷恩（Christopher Wren）的作品，他在伦敦大火之后负责重建伦敦。",
  "lang": "zh",
  "page": "老北教堂"
 },
 "North End, Boston": {
  "title": "North End, Boston",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Boston_-_North_End_%2848718567143%29.jpg/960px-Boston_-_North_End_%2848718567143%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.365,
  "lng": -71.0544,
  "about": "北区（North End）是美国马萨诸塞州城市波士顿的一片街区。此地正是波士顿最早的居民区，自1630年代波士顿辟为殖民地以来，欧洲人即不断迁入。本区虽仅有0.36平方英里（0.93平方千米）之小，却有各类组织近百家，名胜遍布，其意大利裔居民与意大利主题餐馆名声在外。北区整体也正申报列入波士顿地标。",
  "lang": "zh",
  "page": "北区 (波士顿)"
 },
 "Beacon Hill, Boston": {
  "title": "Beacon Hill, Boston",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Park_Street_Boston.jpg/960px-Park_Street_Boston.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3583,
  "lng": -71.0661,
  "about": "灯塔山（英语：Beacon Hill）是美国波士顿一个古老的街区，连同后湾（Back Bay）共有约26,000人。这是一个由联邦式联排住宅组成的街区，以其煤气灯照明的狭窄街道和砖砌人行道著称。灯塔山被视为波士顿最好、最昂贵的街区。\n灯塔山地区位于波士顿公园（Boston Common）和波士顿公共花园（Boston Public Garden）以北，大致南到灯塔街（Beacon Street），东到街（Somerset Street），北到剑桥街（Cambridge Street），西到查尔斯河河畔的 Storrow Drive。查尔斯街以西平坦的填海区，当地人称为 \"Flat of the Hill.\"\n由于马萨诸塞州议会大厦位于山顶，“灯塔山”一词也常被当地新闻媒体用作州政府的代名词。\n1962年12月19日，灯塔山被列入美国国家史迹名录。",
  "lang": "zh",
  "page": "灯塔山"
 },
 "Newbury Street": {
  "title": "Newbury Street",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Newbury_Street_Boston_May_2018.jpg/960px-Newbury_Street_Boston_May_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3492,
  "lng": -71.0842,
  "about": "纽伯里街（Newbury Street）是波士顿后湾街区的一条街道，东西走向，从公共花园到马萨诸塞州大道，沿线与多条主干道交叉。 \n纽伯里街是波士顿的最好的购物街之一，东段一英里长的街道两旁是历史悠久的19世纪石砌建筑，开设数以百计的商店和餐馆，使其成为游客和当地居民一个热门的目的地。最高端的奢侈品店位于纽伯里街末端波士顿公共花园附近（讽刺的是由于门牌号码被称为“低纽伯里”）。随着门牌号码改变，商店变得稍微便宜一些，也更波西米亚。街道的西段北侧主要是联邦大道上建筑物的停车场和后勤区域。",
  "lang": "zh",
  "page": "纽伯里街"
 },
 "Copley Square": {
  "title": "Copley Square",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/USA-Boston-Copley_Square0.JPG/960px-USA-Boston-Copley_Square0.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.35,
  "lng": -71.076,
  "about": "科普利广场（英文：Copley Square），得名于画家约翰·辛格顿·科普利，是美国马萨诸塞州波士顿后湾地区的一个广场，周围是博伊尔斯顿街、克拉伦登街，圣詹姆斯大道，和达特茅斯街。",
  "lang": "zh",
  "page": "科普利广场"
 },
 "Boston Central Library": {
  "title": "Boston Central Library",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Boston_Library_eb1.jpg/960px-Boston_Library_eb1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3494,
  "lng": -71.0781,
  "site": "https://www.bpl.org/",
  "about": "波士顿公共图书馆麦金楼（Boston Public Library McKim Building）建于1895年，位于科普利广场，包含图书馆的研究部、展览室和行政办公室。该建筑于1895年开业时，被宣布为“人民的宫殿”。该建筑包括豪华的装饰，全国第一个儿童室，一个中央庭院和环绕周围的文艺复兴风格回廊。图书馆定期显示其罕见的珍本书籍和艺术品。",
  "lang": "zh",
  "page": "波士顿公共图书馆麦金楼"
 },
 "Prudential Tower": {
  "title": "Prudential Tower",
  "img": "",
  "lat": 42.3472,
  "lng": -71.0825,
  "site": "http://www.prudentialcenter.com",
  "about": "保德信大厦（英语：Prudential Tower，简称The Pru）是美国波士顿的一座摩天大楼，高749英尺（228米），52层，为该市高度第二的建筑物，仅次于约翰·汉考克大厦。\n保德信大厦是由美国保德信金融公司兴建的。由于保德信金融与英国保诚公司名字相近，均含有Prudential，此楼有时也被误译为保诚大厦。",
  "lang": "zh",
  "page": "保德信大厦"
 },
 "Boston Duck Tours": {
  "title": "Boston Duck Tours",
  "img": "",
  "site": "http://www.bostonducktours.com",
  "about": "Boston Duck Tours is a privately owned company that operates historical tours of the city of Boston using replica World War II amphibious DUKW vehicles. Boston Duck Tours first started running tours in Boston, Massachusetts on October 5, 1994. The company has three departure locations throughout the city of Boston: the Prudential Center, the Museum of Science and the New England Aquarium.",
  "lang": "en",
  "page": "Boston Duck Tours"
 },
 "Harvard University": {
  "title": "Harvard University",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Harvard_University_coat_of_arms.svg/960px-Harvard_University_coat_of_arms.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3744,
  "lng": -71.1169,
  "site": "https://harvard.edu",
  "about": "哈佛大学（英语：Harvard University）为一所本部坐落于美国马萨诸塞州剑桥市的私立研究型大学。其因历史、学术影响力、财富等因素而获评为世上最享负盛名的学府之一。\n哈佛于1636年由当地的殖民地立法机关立案成立，迄今为全美历史最悠久的高等学府，并拥有北美最古老的校董委员会。其最初称之为“新学院”，该机构为了感谢一名年轻的加尔文宗牧师约翰·哈佛所作出的捐赠，而改名为“哈佛学院”。虽然从没有与任何宗教派别有正式的联系，然而早期的学院还是以培养公理会及一位论派神职者为主要职责。但自18世纪起，其课程与学生群体的宗教性质渐渐淡化，而19世纪的哈佛则进一步成为波士顿菁英的文化起源地。美国南北战争后，当时的校长查尔斯·埃利奥特将哈佛各个学术机构综合成一所研究型大学，并增添小班授课以及入学考试，而这些模式同时也影响国家的中高等教育政策。此校亦为美洲大学协会12个创始成员之一，并在经济大萧条及二次大战后进一步修改课程及收生政策，后与拉德克利夫学院合并成为男女校。",
  "lang": "zh",
  "page": "哈佛大学"
 },
 "Harvard Museum of Natural History": {
  "title": "Harvard Museum of Natural History",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Harvard_Museum_of_Natural_History_%2854940853196%29.jpg/960px-Harvard_Museum_of_Natural_History_%2854940853196%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3784,
  "lng": -71.1156,
  "site": "http://www.hmnh.harvard.edu/",
  "about": "哈佛自然史博物馆（英语：Harvard Museum of Natural History）是一座位于哈佛大学内的自然史博物馆，由三个博物馆组成，分别是哈佛大学标本馆、哈佛动物学博物馆、哈佛矿物学博物馆。",
  "lang": "zh",
  "page": "哈佛自然历史博物馆"
 },
 "Harvard Art Museums": {
  "title": "Harvard Art Museums",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Fogg_Art_Museum_-_Harvard_Art_Museums_%2854941056523%29.jpg/960px-Fogg_Art_Museum_-_Harvard_Art_Museums_%2854941056523%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3742,
  "lng": -71.1147,
  "site": "http://www.harvardartmuseums.org",
  "about": "哈佛艺术博物馆（英语：Harvard Art Museums）是一座隶属于哈佛大学的艺术博物馆，由三座博物馆及四座研究中心所组成，其中三座博物馆为：福格艺术博物馆（建立于1895年）、莱辛格博物馆（建立于1903年）及萨克勒博物馆（建立于1985年）；另四座研究中心为：萨第斯考古勘探研究中心（成立于1958）、现代艺术技术研究中心（成立于2002年）、哈佛艺术博物馆档案库及斯特劳斯保护技术研究中心（成立于1928年）。这三座博物馆于1983年时整合为一个机构，最初命名为哈佛大学艺术博物馆。在2008年时，将大学二字从机构名称中移除而成现在的名称：哈佛艺术博物馆。博物馆内藏有来自欧洲、北美洲、北非、中东、南亚、东亚及东南亚等等各地区从古至今的藏品约25万件。",
  "lang": "zh",
  "page": "哈佛藝術博物館"
 },
 "Harvard Square": {
  "title": "Harvard Square",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Harvard_Square_in_Cambridge%2C_Massachusetts.jpg/960px-Harvard_Square_in_Cambridge%2C_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3736,
  "lng": -71.1189,
  "about": "哈佛广场(英语：Harvard Square) 是一个位于剑桥的三角型广场，毗邻剑桥的中心。同时也可以指代哈佛大学旁边的商业街。在其附近有哈佛大学的诸多建筑物，包括其历史中心哈佛园等。该处有波士顿地铁哈佛站 (马萨诸塞州)以及充当公共运输交汇处。",
  "lang": "zh",
  "page": "哈佛广场"
 },
 "Massachusetts Institute of Technology": {
  "title": "Massachusetts Institute of Technology",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/MIT_2023_red_logo.svg/960px-MIT_2023_red_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3597,
  "lng": -71.0919,
  "site": "https://mit.edu",
  "about": "麻省理工学院（英语：Massachusetts Institute of Technology，缩写为MIT）是位于美国马萨诸塞州剑桥市的私立研究型大学，成立于1861年。主校区沿查尔斯河而建，当时目的是为了响应美国与日俱增的工业化需求。学校采用了欧洲理工大学的模式办学，早期着力于应用科学与工程学的实验教学。学校的研究人员在第二次世界大战及冷战期间，致力于开发电脑、雷达及惯性导航系统技术；战后的防御性科技研究使学校得以进一步发展，教职员人数及校园面积在詹姆斯·赖恩基利安的带领下有所上升。大学于1916年迁往现在位于查尔斯河北岸的校址，沿岸伸延逾1英里（1.6千米），占地168英亩（68公顷）。\n麻省理工学院拥有6间学术学院、32个学系部门，常获纳入全球最佳学府之列。学校一直闻名于物理科学与工程学的教研，但在近代亦大力发展诸如生命科学、经济学、管理学、语言学等其他学术范畴。别名“工程师”的麻省理工体育校队合计31支，涵盖不同项目，学生因此可参与不同类型的跨校体育联赛。\n麻省理工学院在2021年QS世界大学排名中位列全球第一。",
  "lang": "zh",
  "page": "麻省理工学院"
 },
 "MIT Museum": {
  "title": "MIT Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/%28USA-Massachusetts%29_MIT_Museum_Entrance_2024-06-11.jpg/960px-%28USA-Massachusetts%29_MIT_Museum_Entrance_2024-06-11.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3621,
  "lng": -71.0867,
  "site": "https://mitmuseum.mit.edu/",
  "about": "The MIT Museum, founded in 1971, is part of the Massachusetts Institute of Technology in Cambridge, Massachusetts. It hosts collections of holography, technology-related artworks, artificial intelligence, architecture, robotics, maritime history, and the history of MIT. Its holography collection of 1800 pieces is the largest in the world, though only a few selections from it are usually exhibited.",
  "lang": "en",
  "page": "MIT Museum"
 },
 "Charles River Esplanade": {
  "title": "Charles River Esplanade",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Charles_River_Esplanade_-_IMG_3777.jpg/960px-Charles_River_Esplanade_-_IMG_3777.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3562,
  "lng": -71.076,
  "about": "The Charles River Esplanade is a park in the Back Bay neighborhood of Boston, Massachusetts, United States. Owned by the Commonwealth of Massachusetts, it is located on the south bank of the Charles River Basin and comprises part of the Charles River Reservation. The park was dedicated in 1910 as the Boston Embankment. The Esplanade went through a major expansion from 1928 to 1936.",
  "lang": "en",
  "page": "Charles River Esplanade"
 },
 "Chinatown, Boston": {
  "title": "Chinatown, Boston",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Boston_Chinatown_Paifang.jpg/960px-Boston_Chinatown_Paifang.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3501,
  "lng": -71.0601,
  "about": "波士顿唐人街是新英格兰地区唯一现存的唐人街，位于波士顿市中心，占地5亩左右，有近百家店铺。正门华埠牌楼上刻择自孙文墨宝的四个大字“天下为公”，背面则刻着择自蒋中正墨宝“礼义廉耻”，由中华民国政府于1980年代捐赠材料。波士顿是目前华人集聚地之一，有近10万华人定居在大波士顿地区。",
  "lang": "zh",
  "page": "波士顿唐人街"
 },
 "Seaport, Boston": {
  "title": "Seaport, Boston",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/BostonConventionAndExhibitionCenter.jpg/960px-BostonConventionAndExhibitionCenter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.346,
  "lng": -71.042,
  "about": "The Seaport (officially the South Boston Waterfront) is a neighborhood in Boston, Massachusetts. It is part of the larger neighborhood of South Boston, and is also sometimes called the Innovation District. The Seaport is a formerly industrial area that has undergone an extensive redevelopment effort in recent years. It is bordered by the Fort Point Channel to the west, Boston Harbor to the north and east, and the historic residential neighborhood of South Boston to the south.",
  "lang": "en",
  "page": "Seaport, Boston"
 },
 "John F. Kennedy Presidential Library and Museum": {
  "title": "John F. Kennedy Presidential Library and Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/JFK_library_Stitch_Crop.jpg/960px-JFK_library_Stitch_Crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3159,
  "lng": -71.0341,
  "site": "https://www.jfklibrary.org/",
  "about": "约翰·F·肯尼迪总统图书馆暨博物馆（英语：John F. Kennedy Presidential Library and Museum）是第35任美国总统（1961年—1963年）约翰·F·肯尼迪（1917年—1963年）的总统图书馆与博物馆，位于马萨诸塞州波士顿多切斯特社区的哥伦比亚角，毗邻麻州大学波士顿分校、爱德华·M·肯尼迪美国参议院学院以及马萨诸塞州档案馆暨英联邦博物馆。建筑师贝聿铭设计了这座建筑。馆内收藏肯尼迪政府的原始文件与信件，也藏有大量特殊出版品与未出版资料，例如作家欧内斯特·海明威的著作及相关文献。\n该图书馆与博物馆属于总统图书馆系统，隶属美国国家档案和记录管理局辖下的总统图书馆办公室。\n1979年，总统吉米·卡特与肯尼迪家族成员共同主持了图书馆与博物馆的落成典礼。",
  "lang": "zh",
  "page": "肯尼迪总统图书馆暨博物馆"
 },
 "Franklin Park Zoo": {
  "title": "Franklin Park Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Franklyn_Park_Zoo_Entrance.jpg/960px-Franklyn_Park_Zoo_Entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3052,
  "lng": -71.0891,
  "site": "http://www.zoonewengland.org/franklin-park-zoo",
  "about": "The Franklin Park Zoo is a 72-acre (290,000 m2) zoo located in Boston, Massachusetts. It is currently operated by Zoo New England, which also operates the Stone Zoo in Stoneham, Massachusetts. The zoo is located in the northeast portion of Franklin Park, Boston's largest park and the last component of the city's famed Emerald Necklace.\nThe zoo was opened to the public in 1912, and managed by the City of Boston until 1958, when the Metropolitan District Commission (MDC) began management.",
  "lang": "en",
  "page": "Franklin Park Zoo"
 },
 "Arnold Arboretum": {
  "title": "Arnold Arboretum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Arnold_Arboretum_-_Aug_2005_%28b%29.JPG/960px-Arnold_Arboretum_-_Aug_2005_%28b%29.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.2978,
  "lng": -71.1228,
  "site": "http://arboretum.harvard.edu",
  "about": "The Arnold Arboretum is a botanical research institution and free public park affiliated with Harvard University and located in the Jamaica Plain and Roslindale neighborhoods of Boston.\nEstablished in 1872, it is the oldest public arboretum in North America. The landscape was designed by Charles Sprague Sargent and Frederick Law Olmsted and is the second largest \"link\" in the Emerald Necklace.",
  "lang": "en",
  "page": "Arnold Arboretum"
 },
 "Georges Island (Massachusetts)": {
  "title": "Georges Island (Massachusetts)",
  "img": "https://upload.wikimedia.org/wikipedia/en/7/72/Georgesisland.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.3194,
  "lng": -70.9278,
  "about": "Georges Island is one of the islands in the Boston Harbor, situated just over 7 miles (11 km) from downtown Boston. The island has a permanent size of 39 acres (160,000 m2), plus an intertidal zone of a further 14 acres (57,000 m2), and rises to a height of 50 feet (15 m) above sea level. Historic Fort Warren is on the island.",
  "lang": "en",
  "page": "Georges Island (Massachusetts)"
 },
 "Mapparium": {
  "title": "Mapparium",
  "img": "",
  "lat": 42.3452,
  "lng": -71.0864,
  "about": "The Mapparium is a three-story-tall globe made of stained glass that is viewed from a 30-foot-long (9.1 m) bridge through its interior.  As of August 2021, it was part of the \"How Do You See the World?\" exhibit of the Christian Science Publishing Society in Boston, Massachusetts.",
  "lang": "en",
  "page": "Mapparium"
 },
 "TD Garden": {
  "title": "TD Garden",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/TD_Garden_%2854960947755%29.jpg/960px-TD_Garden_%2854960947755%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3664,
  "lng": -71.0622,
  "site": "http://www.tdgarden.com/",
  "about": "多伦多道明银行花园（英语：TD Garden）是一座位于美国马萨诸塞州波士顿的市中心的体育馆，由多伦多道明银行冠名赞助。TD花园是国家冰球联盟（NHL）波士顿棕熊队、NBA波士顿凯尔特人队的主场，亦是年度豆盅(Beanpot)大学冰球比赛及年度大学冰球Hockey East联盟冠军赛的比赛场地。",
  "lang": "zh",
  "page": "TD花园"
 },
 "Union Oyster House": {
  "title": "Union Oyster House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Union_Oyster_House_2025.jpg/960px-Union_Oyster_House_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3614,
  "lng": -71.0569,
  "about": "Union Oyster House (previously known as The Old Oyster House and Ye Olde Oyster House) is a restaurant at 41–43 Union Street in Downtown Boston, Massachusetts. Now part of the Blackstone Block Historic District, it has been open to diners since 1826, making it among the oldest operating restaurants in the United States. It is the oldest known to have been continuously operating. The central building was listed as a National Historic Landmark in 2003.",
  "lang": "en",
  "page": "Union Oyster House"
 },
 "Castle Island (Massachusetts)": {
  "title": "Castle Island (Massachusetts)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Fort_Independence_on_Castle_Island.JPG/960px-Fort_Independence_on_Castle_Island.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3376,
  "lng": -71.0106,
  "site": "https://www.mass.gov/locations/castle-island-pleasure-bay-m-street-beach-and-carson-beach",
  "about": "Castle Island is a peninsula in South Boston on the shore of Boston Harbor. The landmass was an island until 1928, when it was connected to the mainland by a narrow strip of land. Castle Island has been the site of a fortification since 1634, and is currently a recreation site and the location of Fort Independence.",
  "lang": "en",
  "page": "Castle Island (Massachusetts)"
 },
 "Wrentham Village Premium Outlets": {
  "title": "Wrentham Village Premium Outlets",
  "img": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Logo_of_the_Wrentham_Village_Premium_Outlets.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.0383,
  "lng": -71.3527,
  "site": "http://www.premiumoutlets.com/outlets/outlet.asp?id=10",
  "about": "The Wrentham Village Premium Outlets is an open-air outlet power center owned by the Simon Property Group. It is located off I-495 and Route 1A in Wrentham, Massachusetts. The facility opened in 1997, and was expanded in 1998, 1999, and 2000. With 616,000 ft2 (57,200 m2) and 170 retailers, it has been credited as the reason for the downfall of the nearby, smaller Worcester Common Outlets, which closed in 2006, as well as the Cape Cod Factory Outlet Mall, which closed in 2011.",
  "lang": "en",
  "page": "Wrentham Village Premium Outlets"
 },
 "Wellesley College": {
  "title": "Wellesley College",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Formal_Logo_of_Wellesley_College%2C_Wellesley%2C_MA%2C_USA.svg/960px-Formal_Logo_of_Wellesley_College%2C_Wellesley%2C_MA%2C_USA.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.2925,
  "lng": -71.3075,
  "site": "https://www.wellesley.edu",
  "about": "维斯理学院（英语：Wellesley College，台湾作卫斯理学院，威尔斯利学院），美国女子文理学院，成立于1875年。学院位于马萨诸塞州波士顿城西的小镇威尔斯利，为美国七姐妹学院之一。据《美国新闻与世界报道》杂志的大学排名，威尔斯利学院是全美排名最高的文理学院之一，稳定位列前五名。",
  "lang": "zh",
  "page": "维斯理学院"
 },
 "Southwick's Zoo": {
  "title": "Southwick's Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Southwicks_Zoo_-sign-2Sept2007.jpg/960px-Southwicks_Zoo_-sign-2Sept2007.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.0646,
  "lng": -71.5849,
  "site": "http://www.southwickszoo.com",
  "about": "Southwick's Zoo, is a 300-acre zoological park in Mendon, Massachusetts, United States. Established in 1963, it is the largest zoo in New England. The Southwick and Brewer families have operated the zoo since its inception.  The zoo is home to more than 850 animals from various regions of the world, offering visitors a chance to observe over 165 species of exotic animals.",
  "lang": "en",
  "page": "Southwick's Zoo"
 },
 "Salem Witch Museum": {
  "title": "Salem Witch Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Salem_Witch_Museum%2C_January_2021.jpg/960px-Salem_Witch_Museum%2C_January_2021.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "The Salem Witch Museum is a history museum located at 19 1/2 Washington Square North in downtown Salem, Massachusetts across from Salem Common. Founded in 1972, this non-traditional museum has told the story of the Salem witch trials for more than 50 years to millions of visitors from around the world. The museum features two multimedia exhibits along with artifacts and archived information pertaining to the history of witchcraft and Salem Witch Trials of 1692.",
  "lang": "en",
  "page": "Salem Witch Museum"
 },
 "Peabody Essex Museum": {
  "title": "Peabody Essex Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/The_Peabody_Essex_Museum_in_Salem%2C_MA.jpg/960px-The_Peabody_Essex_Museum_in_Salem%2C_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://www.pem.org/",
  "about": "The Peabody Essex Museum (PEM) in Salem, Massachusetts, US, is a successor to the East India Marine Society, established in 1799.  It combines the collections of the former Peabody Museum of Salem (which acquired the Society's collection) and the Essex Institute. PEM is one of the oldest continuously operating museums in the United States  and holds one of the major collections of Asian art in the United States. Its total holdings include about 1.3 million pieces, as well as twenty-two historic buildings.",
  "lang": "en",
  "page": "Peabody Essex Museum"
 },
 "House of the Seven Gables": {
  "title": "House of the Seven Gables",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/House_of_Seven_Gables%2C_Salem_MA_1.jpg/960px-House_of_Seven_Gables%2C_Salem_MA_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.5218,
  "lng": -70.8835,
  "site": "http://www.7gables.org/",
  "about": "The House of the Seven Gables (also known as the Turner House or Turner-Ingersoll Mansion) is a 1668 colonial mansion in Salem, Massachusetts, named for its gables. It was made famous by Nathaniel Hawthorne's 1851 novel The House of the Seven Gables. The house is now a non-profit museum, with an admission fee charged for tours, as well as an active settlement house with programs for the local immigrant community including ESL and citizenship classes.",
  "lang": "en",
  "page": "House of the Seven Gables"
 },
 "Salem Maritime National Historical Park": {
  "title": "Salem Maritime National Historical Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Salem_Customs_House.jpg/960px-Salem_Customs_House.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.5206,
  "lng": -70.8872,
  "site": "https://www.nps.gov/sama/index.htm",
  "about": "The Salem Maritime National Historical Park is a national historical park consisting of 12 historic structures, one replica tall-ship, and about 9 acres (36,000 m2) of land along the waterfront of Salem Harbor in Salem, Massachusetts, United States.\nThe park was created on March 17, 1938 as Salem Maritime National Historic Site, the first to be established in the United States.",
  "lang": "en",
  "page": "Salem Maritime National Historical Park"
 },
 "Marblehead, Massachusetts": {
  "title": "Marblehead, Massachusetts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Marbleheadma1649.jpg/960px-Marbleheadma1649.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.5,
  "lng": -70.8583,
  "site": "https://www.marblehead.org/",
  "about": "马布尔黑德（英语：Marblehead）是一个位于美国马萨诸塞州艾塞克斯县的镇。",
  "lang": "zh",
  "page": "馬布爾黑德 (麻薩諸塞州)"
 },
 "Gloucester Fisherman's Memorial": {
  "title": "Gloucester Fisherman's Memorial",
  "img": "https://upload.wikimedia.org/wikipedia/commons/c/cb/GloucFishMem.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.6101,
  "lng": -70.6704,
  "about": "Gloucester Fisherman's Memorial (also known as: Man at the Wheel or Fishermen's Memorial Cenotaph) is a historic memorial cenotaph sculpture on South Stacy Boulevard, near entrance of Stacy Esplanade in Gloucester, Massachusetts, erected in 1925.",
  "lang": "en",
  "page": "Gloucester Fisherman's Memorial"
 },
 "Rockport, Massachusetts": {
  "title": "Rockport, Massachusetts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Rockport_Mass_harbour_and_Motif_1.JPG/960px-Rockport_Mass_harbour_and_Motif_1.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6556,
  "lng": -70.6208,
  "site": "http://www.town.rockport.ma.us/",
  "about": "罗克波特（英语：Rockport）是一个位于美国马萨诸塞州艾塞克斯县的镇。",
  "lang": "zh",
  "page": "羅克波特 (麻薩諸塞州)"
 },
 "Hammond Castle": {
  "title": "Hammond Castle",
  "img": "",
  "lat": 42.585,
  "lng": -70.6931,
  "site": "http://www.hammondcastle.org",
  "about": "Hammond Castle is located on the Atlantic coast in the Magnolia area of Gloucester, Massachusetts. The castle, which was constructed between 1926 and 1929, was the home, laboratory, and museum of John Hays Hammond Jr., an inventor and pioneer in the study of remote control who held over four hundred patents. The building is composed of modern and 15th-, 16th-, and 18th-century architectural elements and sits on a rocky cliff overlooking Gloucester Harbor.",
  "lang": "en",
  "page": "Hammond Castle"
 },
 "Crane Beach": {
  "title": "Crane Beach",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Crane_Beach_-_Panoramic_view..JPG/960px-Crane_Beach_-_Panoramic_view..JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6874,
  "lng": -70.7696,
  "about": "Crane Beach is a 1,234-acre (4.99 km2) conservation and recreation property located in Ipswich, Massachusetts, immediately north of Cape Ann. It consists of a four-mile-long (6 km) sandy beachfront, dunes, and a maritime pitch pine forest. Five and a half miles of hiking trails through the dunes and forest are accessible from the beachfront.\nCrane Beach is open year-round, and is free to Ipswich residents with the purchase of a yearly beach parking sticker.",
  "lang": "en",
  "page": "Crane Beach"
 },
 "Woodman's of Essex": {
  "title": "Woodman's of Essex",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Woodmans_of_essex.jpg/960px-Woodmans_of_essex.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6303,
  "lng": -70.7746,
  "site": "http://woodmans.com",
  "about": "Woodman's of Essex is a seafood restaurant in Essex, Massachusetts (approximately 26 miles (42 km) north of Boston). A local favorite, it is also known internationally for its fried clams and New England clam bakes. Woodman's has been a family business since its founding in 1914, and is a large employer in the area with over 200 staff during the summer months.",
  "lang": "en",
  "page": "Woodman's of Essex"
 },
 "Lexington Battle Green": {
  "title": "Lexington Battle Green",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Monument_-_Lexington%2C_MA.JPG/960px-Monument_-_Lexington%2C_MA.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4494,
  "lng": -71.2314,
  "about": "The Lexington Battle Green, also known as Lexington Common, is the historic town common of Lexington, Massachusetts, United States. It was at this site that the opening shots of the Battles of Lexington and Concord were fired on April 19, 1775, starting the American Revolutionary War. Now a public park, the common is a National Historic Landmark.",
  "lang": "en",
  "page": "Lexington Battle Green"
 },
 "Minute Man National Historical Park": {
  "title": "Minute Man National Historical Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Hartwell_Tavern_2.jpeg/960px-Hartwell_Tavern_2.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4531,
  "lng": -71.2986,
  "site": "https://www.nps.gov/mima/index.htm",
  "about": "Minute Man National Historical Park is a National Historical Park commemorating the opening battle in the American Revolutionary War, located in and around the Massachusetts towns of Lexington, Lincoln, and Concord. It includes the Old North Bridge, where the Battle of Concord began on April 19, 1775, and the Wayside, home in turn to three noted American authors. Operated under the jurisdiction of the National Park Service, the park protects 970 acres (392.5 ha).",
  "lang": "en",
  "page": "Minute Man National Historical Park"
 },
 "Old North Bridge": {
  "title": "Old North Bridge",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Minute_Man_National_Historical_Park_MIMA0070.jpg/960px-Minute_Man_National_Historical_Park_MIMA0070.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "The North Bridge, often colloquially called the Old North Bridge, is a historic site in Concord, Massachusetts, spanning the Concord River. On April 19, 1775, the first day of the American Revolutionary War, provincial minutemen and militia companies numbering approximately 400 engaged roughly 90 British Army troops at this location. The battle was the first instance in which American forces advanced in formation on the British regulars, inflicted casualties, and routed their opponents.",
  "lang": "en",
  "page": "Old North Bridge"
 },
 "Walden Pond": {
  "title": "Walden Pond",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Walden_Pond_outlook.jpg/960px-Walden_Pond_outlook.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4392,
  "lng": -71.3397,
  "about": "瓦尔登湖（英语：Walden Pond，台湾常译华尔腾湖）是美国马萨诸塞州康科特的一个湖泊，也是一个锅穴，是由10000-12000年前的冰川退缩形成的。瓦尔登湖作为瓦尔登湖州立保留地（Walden Pond State Reservation）的一部分而受到保护。瓦尔登湖州立保留地是一个335英亩（136公顷）的州立公园和娱乐场所，由马萨诸塞州保护和娱乐部负责管理。瓦尔登湖州立保留地于1962年被评为美国国家历史名胜，因为瓦尔登湖与作家亨利·戴维·梭罗有关，他曾在湖边的小木屋里生活了两年，这段经历成为他1854年出版的作品《瓦尔登湖》的素材。1966年的《国家历史保护法》确立了美国联邦政府保护瓦尔登湖的责任。",
  "lang": "zh",
  "page": "瓦爾登湖 (麻薩諸塞州)"
 },
 "Orchard House": {
  "title": "Orchard House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Orchard_House_from_Little_Women.jpeg/960px-Orchard_House_from_Little_Women.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4589,
  "lng": -71.3351,
  "about": "Orchard House is a historic house museum in Concord, Massachusetts, United States, opened to the public on May 27, 1912. It was the longtime home of Amos Bronson Alcott (1799–1888) and his family, including his daughter Louisa May Alcott (1832–1888), who wrote and set her novel Little Women (1868–69) there.",
  "lang": "en",
  "page": "Orchard House"
 },
 "Sleepy Hollow Cemetery (Concord, Massachusetts)": {
  "title": "Sleepy Hollow Cemetery (Concord, Massachusetts)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Thoreau-gravesite.jpg/960px-Thoreau-gravesite.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4639,
  "lng": -71.3439,
  "about": "Sleepy Hollow Cemetery is a rural cemetery located on Bedford Street near the center of Concord, Massachusetts. The cemetery is the burial site of a number of famous Concordians, including some of the United States' greatest authors and thinkers, especially on a hill known as \"Author's Ridge.\"",
  "lang": "en",
  "page": "Sleepy Hollow Cemetery (Concord, Massachusetts)"
 },
 "Concord Museum": {
  "title": "Concord Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Concord_Museum_Logo.png/960px-Concord_Museum_Logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4577,
  "lng": -71.3421,
  "site": "http://www.concordmuseum.org/",
  "about": "The Concord Museum is a museum dedicated to the history of Concord, Massachusetts, and its influence on American cultural, political, environmental, and literary life. Founded in 1886, the Museum houses a collection of American material culture and decorative arts in the country, consisting of over 45,000 objects.",
  "lang": "en",
  "page": "Concord Museum"
 },
 "DeCordova Sculpture Park and Museum": {
  "title": "DeCordova Sculpture Park and Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/DeCordova_01.jpg/960px-DeCordova_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.decordova.org/",
  "about": "The deCordova Sculpture Park and Museum is a sculpture park and contemporary art museum on the southern shore of Flint's Pond in Lincoln, Massachusetts, 20 miles northwest of Boston. It was established in 1950 and encompasses 30 acres.\nProviding a constantly changing landscape of large-scale, outdoor, modern and contemporary sculpture and site-specific installations, the Sculpture Park displays more than 60 works, most on loan to the museum. Inside, the museum features rotating exhibitions.",
  "lang": "en",
  "page": "DeCordova Sculpture Park and Museum"
 },
 "Drumlin Farm": {
  "title": "Drumlin Farm",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Red_Barn_for_cattle_at_Drumlin_Farm_Wildlife_Sanctuary_of_Audubon_Society_in_Lincoln_Massachusetts.jpg/960px-Red_Barn_for_cattle_at_Drumlin_Farm_Wildlife_Sanctuary_of_Audubon_Society_in_Lincoln_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4081,
  "lng": -71.3297,
  "site": "http://www.massaudubon.org/get-outdoors/wildlife-sanctuaries/drumlin-farm",
  "about": "Drumlin Farm is a 291-acre farm and wildlife sanctuary which is also the site of the headquarters of the Massachusetts Audubon Society. It is located at 208 South Great Road (Route 117) in Lincoln, Massachusetts.\nDrumlin Farm is a working farm with animals and sustainably grown crops. The sanctuary has trails through \"field, forest, and wetland habitat.\" The sanctuary was founded in 1956 when Louise Ayer Hatheway of Lowell bequeathed her estate to the Massachusetts Audubon Society.",
  "lang": "en",
  "page": "Drumlin Farm"
 },
 "Discovery Museum (Acton, Massachusetts)": {
  "title": "Discovery Museum (Acton, Massachusetts)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Discovery_Museum_-_Acton_MA.jpg/960px-Discovery_Museum_-_Acton_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4648,
  "lng": -71.4562,
  "site": "https://www.discoveryacton.org/",
  "about": "Discovery Museum is a hands-on museum for families that blends science, nature, and play, located in Acton, Massachusetts, United States. After an $8.8M expansion and renovation, the museum reopened in March 2018 as a 16,000 ft2 (1,500 m2), accessible, single-building museum; a 550 ft2 (51 m2) tree house and accessible nature playscape were added to the campus in July 2016. The museum was originally founded in 1982.",
  "lang": "en",
  "page": "Discovery Museum (Acton, Massachusetts)"
 },
 "Lowell National Historical Park": {
  "title": "Lowell National Historical Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Boott_mill_rooftop_view.jpg/960px-Boott_mill_rooftop_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6467,
  "lng": -71.3103,
  "site": "https://www.nps.gov/lowe/index.htm",
  "about": "洛厄尔国家历史公园（Lowell National Historical Park）是美国的一个国家历史公园，位于马萨诸塞州洛厄尔。它于1978年紧随洛厄尔遗产州立公园（Lowell Heritage State Park）成立，由国家公园管理局运营。公园包括洛厄尔市内及周边的多个地点，它们与第一次工业革命时期该市的纺织业有关。2019年，该公园作为马萨诸塞州的代表被刻上美国美丽国家公园25美分纪念币。",
  "lang": "zh",
  "page": "洛厄尔国家历史公园"
 },
 "Plymouth Rock": {
  "title": "Plymouth Rock",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Plymouth_Rock%2C_Plymouth%2C_MA%2C_jjron_03.05.2012.jpg/960px-Plymouth_Rock%2C_Plymouth%2C_MA%2C_jjron_03.05.2012.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.9581,
  "lng": -70.6621,
  "about": "普利茅斯岩（英语：Plymouth Rock）是位于美国马萨诸塞州普利茅斯的一块巨石，据传是1620年12月乘坐“五月花号”抵达的朝圣先辈建立普利茅斯殖民地时的登陆地点。清教徒在其文献中并未提及普利茅斯岩；目前已知最早提及该岩石的文字记载可追溯至1715年，当时镇界的记录将其描述为“一颗大石头”。 第一份将普利茅斯岩记录为清教徒登陆地的主张，是由94岁高龄的托马斯·丰斯（Thomas Faunce）于1741年提出的，这是在清教徒抵达普利茅斯121年之后。\n自1620年以来，普利茅斯岩曾被多次搬迁。1774年，人们试图将其搬运至普利茅斯的镇广场，过程中岩石裂成两半。其中一部分留在了镇广场，并于1834年被移至朝圣先辈纪念馆。 多年来，民众不断削下残留在海岸边的岩石碎块，挖走数百磅重的石块作为纪念品。 岩石顶部区域于1880年被移回普利茅斯港的海岸边，当时岩石上被刻上了“1620”这个年份。1920年，该岩石被完整挖掘出来并移至海岸边的新位置，上方还建有一坐标志性的花岗岩柱廊。",
  "lang": "zh",
  "page": "普利茅斯岩"
 },
 "Mayflower II": {
  "title": "Mayflower II",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Mayflower_II.jpg/960px-Mayflower_II.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.plimoth.org/what-see-do/mayflower-ii",
  "about": "Mayflower II is a reproduction of the 17th-century ship Mayflower, celebrated for transporting the Pilgrims to the New World in 1620.\nThe reproduction was built in Devon, England during 1955–1956, in a collaboration between Englishman Warwick Charlton and Plimoth Patuxet (at the time known as Plimoth Plantation), a living history museum. The work drew upon reconstructed ship blueprints held by the American museum, along with hand construction by English shipbuilders using traditional methods.",
  "lang": "en",
  "page": "Mayflower II"
 },
 "Plimoth Patuxet": {
  "title": "Plimoth Patuxet",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Plimoth_Plantation_view.jpg/960px-Plimoth_Plantation_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.9391,
  "lng": -70.626,
  "site": "http://www.plimoth.org/",
  "about": "Plimoth Patuxet is a complex of living history museums in Plymouth, Massachusetts founded in 1947, formerly Plimoth Plantation. It replicates the original settlement of the Plymouth Colony established in the 17th century by the English colonists who became known as the Pilgrims. They were among the first people who emigrated to America to seek religious separation from the Church of England. It is a not-for-profit museum supported by administrations, contributions, grants, and volunteers.",
  "lang": "en",
  "page": "Plimoth Patuxet"
 },
 "Pilgrim Hall Museum": {
  "title": "Pilgrim Hall Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Pilgrim_Hall_Museum_-_Plymouth%2C_Massachusetts%2C_USA_-_August_13%2C_2015.jpg/960px-Pilgrim_Hall_Museum_-_Plymouth%2C_Massachusetts%2C_USA_-_August_13%2C_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.9589,
  "lng": -70.6678,
  "site": "https://www.pilgrimhall.org/",
  "about": "The Pilgrim Hall Museum at 75 Court Street in Plymouth, Massachusetts is the oldest public museum in the United States in continuous operation, having opened in 1824.",
  "lang": "en",
  "page": "Pilgrim Hall Museum"
 },
 "National Monument to the Forefathers": {
  "title": "National Monument to the Forefathers",
  "img": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Monument_to_the_Forefathers_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.96,
  "lng": -70.6761,
  "about": "The National Monument to the Forefathers, formerly known as the Pilgrim Monument, commemorates the Mayflower Pilgrims.  Dedicated on August 1, 1889, it honors their ideals as later generally embraced by the United States. It is thought to be the world's largest solid granite monument.",
  "lang": "en",
  "page": "National Monument to the Forefathers"
 },
 "New Bedford Whaling Museum": {
  "title": "New Bedford Whaling Museum",
  "img": "https://upload.wikimedia.org/wikipedia/commons/d/d6/NB_Whaling_Museum_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.6353,
  "lng": -70.9232,
  "site": "http://www.whalingmuseum.org/",
  "about": "The New Bedford Whaling Museum is a museum in New Bedford, Massachusetts, United States that focuses on the history, science, art, and culture of the international whaling industry, and the colonial region of Old Dartmouth (now the city of New Bedford and towns of Acushnet, Dartmouth, Fairhaven, and Westport) in the South Coast of Massachusetts. The museum is governed by the Old Dartmouth Historical Society (ODHS), which was established in 1903 \"to create and foster an interest in the history of Old Dartmouth.",
  "lang": "en",
  "page": "New Bedford Whaling Museum"
 },
 "Cape Cod National Seashore": {
  "title": "Cape Cod National Seashore",
  "img": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Cape_Cod_National_Seashore_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.8372,
  "lng": -69.9728,
  "site": "https://www.nps.gov/caco/index.htm",
  "about": "The Cape Cod National Seashore (CCNS) is a 43,607-acre (68.1 sq mi; 176.5 km2) US national seashore on Cape Cod, in the state of Massachusetts. CCNS was created on August 7, 1961, by President John F. Kennedy, when he signed a bill enacting the legislation he first co-sponsored as a Senator a few years prior. It includes ponds, woods and beachfront of the Atlantic coastal pine barrens ecoregion.",
  "lang": "en",
  "page": "Cape Cod National Seashore"
 },
 "Nauset Light": {
  "title": "Nauset Light",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Nauset_Light%2C_Eastham%2C_MA%2C_Cape_Cod.jpg/960px-Nauset_Light%2C_Eastham%2C_MA%2C_Cape_Cod.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.8601,
  "lng": -69.9529,
  "about": "Nauset Light, officially Nauset Beach Light, is a restored lighthouse on the Cape Cod National Seashore near Eastham, Massachusetts, erected in 1923 using the 1877 tower that was moved here from the Chatham Light. It is listed on the National Register of Historic Places. The tower is a cast-iron plate shell lined with brick and stands 48 feet (15 m) high. The adjacent oil house (where fuel was stored in the early days) is made of brick and has also been restored.",
  "lang": "en",
  "page": "Nauset Light"
 },
 "Highland Light": {
  "title": "Highland Light",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Highland_Lighthouse.jpg/960px-Highland_Lighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.0395,
  "lng": -70.0609,
  "about": "The Highland Light (previously known as Cape Cod Light) is an active lighthouse on the Cape Cod National Seashore in North Truro, Massachusetts. The current tower was erected in 1857, replacing two earlier towers that had been built in 1797 and 1831. It is the oldest and tallest lighthouse on Cape Cod.\nThe grounds are open year-round, while the light is open to the public from May until late October, with guided tours available.",
  "lang": "en",
  "page": "Highland Light"
 },
 "Provincetown, Massachusetts": {
  "title": "Provincetown, Massachusetts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/View_of_Provincetown_from_Pilgrim_Monument_looking_east%2C_MA%2C_USA_-_Sept%2C_2013.jpg/960px-View_of_Provincetown_from_Pilgrim_Monument_looking_east%2C_MA%2C_USA_-_Sept%2C_2013.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.058,
  "lng": -70.179,
  "site": "http://www.provincetown-ma.gov/",
  "about": "普罗温斯敦（英语：Provincetown）是美国马萨诸塞州的一个新英格兰镇，位于马萨诸塞巴恩斯特布尔县鳕鱼角。该镇是一个度假地，平时居住人口只有不到3,000人，但夏季人口可以多达60,000人  常被称为“P-town”或“P'town”。该镇是著名的LGBTQ社群度假区，也成为LGBTQ+婚礼的热门目的地。",
  "lang": "zh",
  "page": "普羅溫斯敦"
 },
 "Pilgrim Monument": {
  "title": "Pilgrim Monument",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/PilgrimMonumentbasrelief.jpg/960px-PilgrimMonumentbasrelief.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.0522,
  "lng": -70.1892,
  "about": "The Pilgrim Monument in Provincetown, Massachusetts, was built between 1907 and 1910 to commemorate the first landfall of the Pilgrims in 1620 and the signing of the Mayflower Compact in Provincetown Harbor. This 252-foot-7+1⁄2-inch-tall (77.0 m) campanile is the tallest all-granite structure in the United States and is part of the Provincetown Historic District.",
  "lang": "en",
  "page": "Pilgrim Monument"
 },
 "John F. Kennedy Hyannis Museum": {
  "title": "John F. Kennedy Hyannis Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/John_F._Kennedy_Hyannis_Museum%2C_Hyannis_MA.jpg/960px-John_F._Kennedy_Hyannis_Museum%2C_Hyannis_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://jfkhyannismuseum.org/",
  "about": "The John F. Kennedy Hyannis Museum is a historical museum located at 397 Main Street Hyannis, Massachusetts. The museum includes a thematic panorama of photographs, archival films, artifacts, text panels, and oral histories of John F. Kennedy and his family.\nThe museum is housed in the former Hyannis Town Hall building. The building was occupied by the town until the 1980s, when the town offices were moved to the building that once housed Hyannis State Normal School.",
  "lang": "en",
  "page": "John F. Kennedy Hyannis Museum"
 },
 "Cape Cod Central Railroad": {
  "title": "Cape Cod Central Railroad",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Cape_Cod_Central_Railroad_No_._1501.jpg/960px-Cape_Cod_Central_Railroad_No_._1501.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7069,
  "lng": -70.3742,
  "site": "http://www.capetrain.com/",
  "about": "The Cape Cod Central Railroad is a heritage railroad located on Cape Cod, Massachusetts.  It operates on a rail line known as the Cape Main Line, which is owned by the Massachusetts Department of Transportation.  The line was previously owned and operated by the Cape Cod Railroad, the Old Colony Railroad, and later the New Haven Railroad, each of which operated passenger trains on the line from 1854 to 1959.  Although its namesake is the former Cape Cod Central Railroad (1861–1868), the two companies are unrelated.",
  "lang": "en",
  "page": "Cape Cod Central Railroad"
 },
 "Chatham Light": {
  "title": "Chatham Light",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Chatham_Light_MA.jpg/960px-Chatham_Light_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.6713,
  "lng": -69.9502,
  "about": "Chatham Lighthouse, known as Twin Lights prior to 1923, is a lighthouse in Chatham, Massachusetts, near the \"elbow\" of Cape Cod. The original station, close to the shore, was built in 1808 with two wooden towers, which were both replaced in 1841. In 1877, two new towers, made of cast iron rings, replaced those. One of the towers was moved to the Eastham area, where it became known as Nauset Light in 1923.",
  "lang": "en",
  "page": "Chatham Light"
 },
 "Heritage Museums and Gardens": {
  "title": "Heritage Museums and Gardens",
  "img": "https://upload.wikimedia.org/wikipedia/commons/9/92/Heritage_Museum_and_Gardens_%283789207677%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 41.7477,
  "lng": -70.5055,
  "site": "http://heritagemuseumsandgardens.org/",
  "about": "Heritage Museums and Gardens (100 acres), formerly the Heritage Plantation of Sandwich, is located at 67 Grove Street, Sandwich, Massachusetts. The public garden, with its nationally significant collection of rhododendrons hybridized by Charles Dexter, over 1,000 varieties of daylilies and extensive hosta collection, is complemented by three gallery buildings containing a world-class collection of American automobiles, American folk art and a working 1919 carousel and rare carousel figures.",
  "lang": "en",
  "page": "Heritage Museums and Gardens"
 },
 "Sandwich Glass Museum": {
  "title": "Sandwich Glass Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Glass_Museum_in_Sandwich%2C_Massachusetts.jpg/960px-Glass_Museum_in_Sandwich%2C_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7586,
  "lng": -70.5006,
  "site": "http://www.sandwichglassmuseum.org/",
  "about": "Sandwich Glass Museum is a town history museum in Sandwich, Massachusetts, featuring a wide range of rare glass, including Victorian era glass manufactured by the now defunct local Boston & Sandwich Glass Factory, founded in Sandwich by Deming Jarves in 1825. The Sandwich Glass Works primarily manufactured pressed lead-based glass, and was known for its use of color.",
  "lang": "en",
  "page": "Sandwich Glass Museum"
 },
 "Cape Cod Rail Trail": {
  "title": "Cape Cod Rail Trail",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Cape_Cod_Rail_Trail_2014.jpg/960px-Cape_Cod_Rail_Trail_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.mass.gov/eea/agencies/dcr/massparks/region-south/cape-cod-rail-trail.html",
  "about": "The Cape Cod Rail Trail (CCRT) is a 25.5-mile (41.0 km) paved rail trail located on Cape Cod in Massachusetts. The trail route passes through the towns of Yarmouth, Dennis, Harwich, Brewster, Orleans, Eastham, and Wellfleet. It connects to the 6-plus mile (10 km) Old Colony Rail Trail leading to Chatham, the 2 mile Yarmouth multi-use trail, and 8 miles (13 km) of trails within Nickerson State Park.",
  "lang": "en",
  "page": "Cape Cod Rail Trail"
 },
 "Woods Hole, Massachusetts": {
  "title": "Woods Hole, Massachusetts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Marine_Biological_Laboratory%2C_Woods_Hole_by_Pam_Wilmot.jpg/960px-Marine_Biological_Laboratory%2C_Woods_Hole_by_Pam_Wilmot.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.5267,
  "lng": -70.6631,
  "about": "伍兹霍尔（英语：Woods Hole）是美国马萨诸塞州巴恩斯特布尔县的一个普查规定居民点（CDP），位于鳕鱼角南岸，与马萨葡萄园岛、伊丽莎白群岛隔海相望。2010年有人口781人，是海洋生物学实验室、伍兹霍尔海洋研究所、美国国家海洋和大气管理局等多个海洋学研究所的所在地。",
  "lang": "zh",
  "page": "伍兹霍尔"
 },
 "Wesleyan Grove": {
  "title": "Wesleyan Grove",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Marthasvineyard-OakBluffs-Cottages.jpg/960px-Marthasvineyard-OakBluffs-Cottages.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4553,
  "lng": -70.5614,
  "about": "Wesleyan Grove is a 34-acre (14 ha) National Historic Landmark District in Oak Bluffs, Massachusetts on the island of Martha's Vineyard. Named after John Wesley, the founder of the Methodist Church. Also known as the Martha's Vineyard Campmeeting Association (MVCMA), the Campgrounds, or the Gingerbread Houses, it was the first summer religious camp established in the United States.  It is famous for its approximately 300 colorful cottages in a style now described as Carpenter Gothic.",
  "lang": "en",
  "page": "Wesleyan Grove"
 },
 "Flying Horses Carousel": {
  "title": "Flying Horses Carousel",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Flying_horses_carousel.JPG/960px-Flying_horses_carousel.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4572,
  "lng": -70.5578,
  "about": "The Flying Horses Carousel is the oldest operating platform carousel in the United States.  Located in the historic resort community of Oak Bluffs, Massachusetts, on Martha's Vineyard, the carousel was apparently first located in New York City before being moved to the island in the 1880s.\nThe carousel was listed on the National Register of Historic Places in 1979 and designated a National Historic Landmark in 1987.",
  "lang": "en",
  "page": "Flying Horses Carousel"
 },
 "Edgartown, Massachusetts": {
  "title": "Edgartown, Massachusetts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Edgartown_Harbor_by_Don_Ramey_Logan.jpg/960px-Edgartown_Harbor_by_Don_Ramey_Logan.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3889,
  "lng": -70.5139,
  "site": "http://www.edgartown-ma.us/cms/",
  "about": "埃德加敦（英语：Edgartown）位于美国马萨诸塞州东南部杜克斯县，面积317.9平方公里。根据2000年美国人口普查，共有3,779人，其中白人占93.33%、非裔美国人占1.77%。",
  "lang": "zh",
  "page": "埃德加敦 (马萨诸塞州)"
 },
 "Menemsha, Massachusetts": {
  "title": "Menemsha, Massachusetts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Marthasvineyard-Chilmark-Menemsha.jpg/960px-Marthasvineyard-Chilmark-Menemsha.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3525,
  "lng": -70.7653,
  "about": "梅内姆沙（英语：Menemsha）是位于美国马萨诸塞州杜克斯县的一个非建制地区。",
  "lang": "zh",
  "page": "梅內姆沙 (麻薩諸塞州)"
 },
 "Nantucket": {
  "title": "Nantucket",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Nantucket-08-2004.jpg/960px-Nantucket-08-2004.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.2828,
  "lng": -70.0994,
  "site": "http://www.nantucket-ma.gov/",
  "about": "楠塔基特岛（英语：Nantucket，/ˌnænˈtʌkɪt/）是美国马萨诸塞州南部的一个岛屿，与塔克纳克岛（Tuckernuck）和木斯基格岛（Muskeget Island）组成楠塔基特镇（其范围与楠塔基特县同，且为县治所在）。面积272.6平方公里，2020年共有人口14,255人。\n该县成立于1695年6月22日（1691年自纽约州划入马萨诸塞州）。县名来自纳拉甘西特语（Narragansett）或万帕诺亚格语（Wampanoag），意思是“尖岬周围的潮水”。另一个意思是“遥远的岛屿”。\n楠塔基特是捕鲸业早期的世界中心之一，赫尔曼·梅尔维尔的名著《白鲸记》开篇即以此地为背景，捕鲸船“裴廓德”号从此处出发开始了捕鲸之旅。",
  "lang": "zh",
  "page": "南塔克特"
 },
 "Nantucket Whaling Museum": {
  "title": "Nantucket Whaling Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Nantucket_Whaling_Museum_exterior.jpg/960px-Nantucket_Whaling_Museum_exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.nha.org/sites/",
  "about": "The Nantucket Whaling Museum is a museum located in Nantucket, Massachusetts, United States. It is run by the Nantucket Historical Association. The Whaling Museum is the flagship site of the Nantucket Historical Association’s fleet of properties.\nRestored in 2005, the Nantucket Whaling Museum has an expanded exhibit and program space that connects the 1847 Hadwen & Barney Oil and Candle Factory and the 1971 Peter Foulger Museum.",
  "lang": "en",
  "page": "Nantucket Whaling Museum"
 },
 "Brant Point Light": {
  "title": "Brant Point Light",
  "img": "https://upload.wikimedia.org/wikipedia/commons/7/77/Brant_Point_Light%2C_oblique.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "about": "Brant Point Light is a lighthouse located on Nantucket Island. The station was established in 1746, automated in 1965, and is still in operation. The current tower was added to the National Register of Historic Places on October 28, 1987; it has the distinction of being the tenth light on the point, in addition to several range lights. Four of the others burned or blew down, two were condemned, two were unsatisfactory, and the remaining one stands unused.",
  "lang": "en",
  "page": "Brant Point Light"
 },
 "Siasconset, Massachusetts": {
  "title": "Siasconset, Massachusetts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Post_Office%2C_Siasconset_MA.jpg/960px-Post_Office%2C_Siasconset_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.2625,
  "lng": -69.9661,
  "about": "塞厄斯康西特（英语：Siasconset）是位于美国马萨诸塞州南塔克特县的一个普查规定居民点。",
  "lang": "zh",
  "page": "塞厄斯康西特 (麻薩諸塞州)"
 },
 "Naismith Basketball Hall of Fame": {
  "title": "Naismith Basketball Hall of Fame",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Naismith_Memorial_Basketball_Hall_of_Fame_%28Springfield%2C_MA%29.jpg/960px-Naismith_Memorial_Basketball_Hall_of_Fame_%28Springfield%2C_MA%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.0938,
  "lng": -72.5847,
  "site": "https://www.hoophall.com/",
  "about": "奈史密斯篮球名人堂（英语：Naismith Basketball Hall of Fame）位于美国马萨诸塞州斯普林菲尔德，以纪念为篮球运动作出卓越贡献的球员、教练、裁判及其他贡献者，又或者是特殊的球队。成立于1959年，冠加的人名是为了纪念篮球发明人詹姆斯·奈史密斯。",
  "lang": "zh",
  "page": "奈史密斯籃球名人堂"
 },
 "The Amazing World of Dr. Seuss Museum": {
  "title": "The Amazing World of Dr. Seuss Museum",
  "img": "",
  "lat": 42.104,
  "lng": -72.587,
  "about": "The Amazing World of Dr. Seuss Museum is a museum in Springfield, Massachusetts, United States located in the William Pynchon Memorial Building, which until 2009 housed the Connecticut Valley Historical Museum. The museum opened in June 2017. It is located on the Quadrangle along with the Dr. Seuss National Memorial Sculpture Garden and other museums.",
  "lang": "en",
  "page": "The Amazing World of Dr. Seuss Museum"
 },
 "Six Flags New England": {
  "title": "Six Flags New England",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Riddler_Revenge_%28Six_Flags_New_England%29_1.jpg/960px-Riddler_Revenge_%28Six_Flags_New_England%29_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.0377,
  "lng": -72.6157,
  "site": "https://www.sixflags.com/newengland",
  "about": "Six Flags New England is an amusement park located in Agawam, Massachusetts. Opening in the late 19th century, it is the oldest amusement park in the Six Flags chain, acquired by Premier Parks in 1996 and rebranded Six Flags New England in 2000. Superman The Ride is among the park's most notable rides, having appeared as a highly ranked roller coaster in the annual Golden Ticket Awards from Amusement Today since the ride opened in 2000.",
  "lang": "en",
  "page": "Six Flags New England"
 },
 "Old Sturbridge Village": {
  "title": "Old Sturbridge Village",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Center_Meetinghouse%2C_Old_Sturbridge_Village%2C_Massachusetts_%2854221596305%29.jpg/960px-Center_Meetinghouse%2C_Old_Sturbridge_Village%2C_Massachusetts_%2854221596305%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.1089,
  "lng": -72.0987,
  "site": "https://www.osv.org/",
  "about": "Old Sturbridge Village is a living museum located in Sturbridge, Massachusetts, which recreates life in rural New England during the 1790s through 1830s. It is the largest living museum in New England, covering more than 200 acres (80 ha). The Village includes 59 antique buildings, three water-powered mills, and a working farm. Third-person costumed interpreters demonstrate and interpret 19th-century arts, crafts, and agricultural work. The museum is popular among tourists and for educational field trips.",
  "lang": "en",
  "page": "Old Sturbridge Village"
 },
 "Historic Deerfield": {
  "title": "Historic Deerfield",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Dwight_House%2C_Historic_Deerfield.jpg/960px-Dwight_House%2C_Historic_Deerfield.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.547,
  "lng": -72.6041,
  "site": "https://www.historic-deerfield.org/",
  "about": "Historic Deerfield is a museum dedicated to the heritage and preservation of Deerfield, Massachusetts, and history of the Connecticut River Valley. Its historic houses, museums, and programs provide visitors with an understanding of New England's historic villages and countryside.  It is located in the village of Old Deerfield which has been designated a National Historic Landmark District (as the Old Deerfield Historic District), and is listed on the National Register of Historic Places.",
  "lang": "en",
  "page": "Historic Deerfield"
 },
 "Eric Carle Museum of Picture Book Art": {
  "title": "Eric Carle Museum of Picture Book Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Eric_Carle_Museum_of_Picture_Book_Art%2C_September_2016%2C_Amherst_MA.jpg/960px-Eric_Carle_Museum_of_Picture_Book_Art%2C_September_2016%2C_Amherst_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3211,
  "lng": -72.533,
  "site": "https://www.carlemuseum.org/",
  "about": "The Eric Carle Museum of Picture Book Art is a museum devoted to the art of the picture book and especially the children's book. It is a member of Museums10 and is located within the campus of Hampshire College in Amherst, Massachusetts. The Carle was founded in 2002 by Eric and Barbara Carle, and designed by Juster Pope Frazier Architects.",
  "lang": "en",
  "page": "Eric Carle Museum of Picture Book Art"
 },
 "Amherst College": {
  "title": "Amherst College",
  "img": "",
  "lat": 42.3708,
  "lng": -72.5169,
  "site": "https://www.amherst.edu/",
  "about": "阿默斯特学院（Amherst College，发音：/ˈæmərst/）位于美国马萨诸塞州，是马萨诸塞第三古老的高等教育机构，也是全美排名最高的文理学院之一。美国总统卡尔文·柯立芝、美国国务卿罗伯特·兰辛、经济学家埃德蒙·费尔普斯（现任美国哥伦比亚大学政治经济学教授）都是阿默斯特学院大学校友。",
  "lang": "zh",
  "page": "阿默斯特學院"
 },
 "Emily Dickinson Museum": {
  "title": "Emily Dickinson Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Emily_Dickinson_Museum%2C_Amherst%2C_MA_-_front.JPG/960px-Emily_Dickinson_Museum%2C_Amherst%2C_MA_-_front.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3761,
  "lng": -72.5144,
  "site": "https://www.emilydickinsonmuseum.org/",
  "about": "The Emily Dickinson Museum is a historic house museum consisting of two houses: the Dickinson Homestead (also known as Emily Dickinson Home or Emily Dickinson House) and the Evergreens.  The Dickinson Homestead was the birthplace and home from 1855 to 1886 of 19th-century American poet Emily Dickinson (1830–1886), whose poems were discovered in her bedroom there after her death.",
  "lang": "en",
  "page": "Emily Dickinson Museum"
 },
 "Springfield Armory": {
  "title": "Springfield Armory",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Springfield_Armory_National_Historic_Site.jpg/960px-Springfield_Armory_National_Historic_Site.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.1081,
  "lng": -72.5817,
  "about": "斯普林菲尔德兵工厂（英语：Springfield Armory）始创于1794年，位于美国马萨诸塞州斯普林菲尔德市，关闭于1968年，曾经是美国政府的主要的国营轻兵器生产和研发中心。该厂厂址已成为美国政府登记的国家史迹名录之中。\n在1974年，罗伯特·里斯（Robert Reese）以“斯普林菲尔德兵工厂”之名成立私人军火生产公司，公司总部位于伊利诺伊州杰纳西奥（Geneseo）市，虽然该公司与之前关闭掉的国营兵工厂毫无关系，但商品有部分是过去该厂所生产的兵器。",
  "lang": "zh",
  "page": "春田兵工廠"
 },
 "Mount Sugarloaf State Reservation": {
  "title": "Mount Sugarloaf State Reservation",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/LoafObservatory.jpg/960px-LoafObservatory.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.47,
  "lng": -72.5922,
  "site": "https://www.mass.gov/locations/mount-sugarloaf-state-reservation",
  "about": "Mount Sugarloaf State Reservation is a state-owned public recreation area managed by the Massachusetts Department of Conservation and Recreation located in South Deerfield, just west of the Connecticut River. The state park includes the summits of North Sugarloaf Mountain and South Sugarloaf Mountain, as well as 1.75 miles of frontage on the Connecticut River and two river islands. The park is part of a larger park designation called the Connecticut River Greenway State Park.",
  "lang": "en",
  "page": "Mount Sugarloaf State Reservation"
 },
 "Bridge of Flowers (bridge)": {
  "title": "Bridge of Flowers (bridge)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Bridge_of_Flowers_and_Iron_Bridge%2C_Shelburne_Falls%2C_MA_%28June_2026%29.jpg/960px-Bridge_of_Flowers_and_Iron_Bridge%2C_Shelburne_Falls%2C_MA_%28June_2026%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6041,
  "lng": -72.7405,
  "site": "http://bridgeofflowersmass.org",
  "about": "The Bridge of Flowers is in Shelburne Falls, Massachusetts, connecting the towns of Shelburne and Buckland. The seasonal footbridge – once a trolley bridge – has a garden of flowers covering it.",
  "lang": "en",
  "page": "Bridge of Flowers (bridge)"
 },
 "Norman Rockwell Museum": {
  "title": "Norman Rockwell Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Rockwell_museum.jpg/960px-Rockwell_museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.2879,
  "lng": -73.3359,
  "site": "https://www.nrm.org",
  "about": "诺曼·洛克威尔博物馆（英语：Norman Rockwell Museum）是一座位于美国马萨诸塞州斯托克布里奇，纪念艺术家诺曼·洛克威尔的艺术博物馆，也是世界收藏最多洛克威尔原作的藏馆。",
  "lang": "zh",
  "page": "諾曼·洛克威爾博物館"
 },
 "Red Lion Inn (Stockbridge, Massachusetts)": {
  "title": "Red Lion Inn (Stockbridge, Massachusetts)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Stockbridge%2C_MA_-_Red_Lion_Inn_02.jpg/960px-Stockbridge%2C_MA_-_Red_Lion_Inn_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.2819,
  "lng": -73.3119,
  "about": "The Red Lion Inn in Stockbridge, Massachusetts is one of the Historic Hotels of America of the National Trust for Historic Preservation.\nThe main building of the inn offers 82 guest rooms.  In addition to the inn itself, the hotel operates nearby guest houses and other properties as alternative lodging options.",
  "lang": "en",
  "page": "Red Lion Inn (Stockbridge, Massachusetts)"
 },
 "Naumkeag": {
  "title": "Naumkeag",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Naumkeag_%28Stockbridge%2C_MA%29_-_general_view.JPG/960px-Naumkeag_%28Stockbridge%2C_MA%29_-_general_view.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.2897,
  "lng": -73.3159,
  "site": "http://www.thetrustees.org/places-to-visit/berkshires/naumkeag.html",
  "about": "Naumkeag is the former country estate of noted New York City lawyer Joseph Hodges Choate and Caroline Dutcher Sterling Choate, located at 5 Prospect Hill Road, Stockbridge, Massachusetts.  The estate's centerpiece is a 44-room, Shingle Style country house designed principally by Stanford White of McKim, Mead & White, and constructed in 1885 and 1886.\nThe estate is noted for its large gardens, which were designed in the mid-20th century by noted landscape designer Fletcher Steele in conjunction with Mabel Choate.",
  "lang": "en",
  "page": "Naumkeag"
 },
 "Tanglewood": {
  "title": "Tanglewood",
  "img": "",
  "lat": 42.3492,
  "lng": -73.31,
  "site": "https://www.tanglewood.org",
  "about": "坦格活德（英文：Tanglewood），或译唐格尔伍德，是美国马萨诸塞州亚特兰大莱诺克斯（Lenox）和史托布列治（Stockbridge）的音乐表演场地 。它坦格活德音乐节、坦格活德爵士音乐节每年的夏季演出的地点，也是波士顿交响乐团自1937年来的夏季演出场地。",
  "lang": "zh",
  "page": "坦格活德"
 },
 "The Mount (Lenox, Massachusetts)": {
  "title": "The Mount (Lenox, Massachusetts)",
  "img": "https://upload.wikimedia.org/wikipedia/commons/c/c5/The_Mount_from_the_Walled_Garden_by_David_Dashiell.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.3311,
  "lng": -73.282,
  "about": "The Mount (1902) is a country house in Lenox, Massachusetts, the home of noted American author Edith Wharton, who designed the house and its grounds and considered it her \"first real home.\" The estate, located in The Berkshires, is open to the public. The property was declared a National Historic Landmark in 1971.\nToday, The Mount is a cultural center and historic house museum, welcoming over 50,000 visitors each year.",
  "lang": "en",
  "page": "The Mount (Lenox, Massachusetts)"
 },
 "Hancock Shaker Village": {
  "title": "Hancock Shaker Village",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Round_Stone_Barn_with_%22House_form%22_in_the_foreground.jpg/960px-Round_Stone_Barn_with_%22House_form%22_in_the_foreground.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.43,
  "lng": -73.339,
  "site": "http://www.hancockshakervillage.org/",
  "about": "Hancock Shaker Village is a former Shaker commune in Hancock and Pittsfield, Massachusetts. It emerged in the towns of Hancock, Pittsfield, and Richmond in the 1780s, organized in 1790, and was active until 1960. It was the third of nineteen major Shaker villages established between 1774 and 1836 in New York, New England, Kentucky, Ohio and Indiana. From 1790 until 1893, Hancock was the seat of the Hancock Bishopric, which oversaw two additional Shaker communes in Tyringham, Massachusetts, and Enfield, Connecticut.",
  "lang": "en",
  "page": "Hancock Shaker Village"
 },
 "Mount Greylock": {
  "title": "Mount Greylock",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/2025-09-09_16_23_18_View_southeast_towards_Mount_Greylock_from_the_summit_of_Berlin_Mountain_in_Berlin%2C_Rensselaer_County%2C_New_York.jpg/960px-2025-09-09_16_23_18_View_southeast_towards_Mount_Greylock_from_the_summit_of_Berlin_Mountain_in_Berlin%2C_Rensselaer_County%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6373,
  "lng": -73.166,
  "about": "格雷洛克山（英语：Mount Greylock）位于美国马萨诸塞州西北部，是该州的最高点，海拔3,489英尺（1,063米）。这座山峰在美国早期文学中发挥了重要作用，是塔科尼克山脉的一部分，该山脉在地质上与附近的伯克希尔山脉和绿山不同。一条季节性汽车道路穿过山顶区域，经过三座1930年代的建筑物附近，它们共同构成了一个小型的“国家历史区”。包括阿巴拉契亚小径在内的多条远足路径穿过该地区，该地区是较大的格雷洛克山州立保护区的一部分。",
  "lang": "zh",
  "page": "格雷洛克山"
 },
 "Massachusetts Museum of Contemporary Art": {
  "title": "Massachusetts Museum of Contemporary Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/MASS_MoCA_1.jpg/960px-MASS_MoCA_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.7014,
  "lng": -73.1164,
  "site": "http://www.massmoca.org",
  "about": "The Massachusetts Museum of Contemporary Art (MASS MoCA) is a museum within the converted Arnold Print Works factory building complex in North Adams, Massachusetts. It is one of the largest centers for contemporary visual art and performing arts in the United States.\nBuilt by the Arnold Print Works, which operated on the site from 1860 to 1942, the complex was used by the Sprague Electric company before its conversion.",
  "lang": "en",
  "page": "Massachusetts Museum of Contemporary Art"
 },
 "Clark Art Institute": {
  "title": "Clark Art Institute",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Clark_Logo_2.jpg/960px-Clark_Logo_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.7078,
  "lng": -73.2137,
  "site": "http://www.clarkart.edu/",
  "about": "克拉克艺术中心（英语：Clark Art Institute），即斯特林和弗朗辛·克拉克艺术中心（the Sterling and Francine Clark Art Institute）位于马萨诸塞州伯克希尔县的威廉姆斯敦，占地140英亩。1955年，由罗伯特·斯特林·克拉克（ Robert Sterling Clark）与其妻子弗朗辛·克拉克所创立，克拉克艺术中心是世界上为数不多的集艺术博物馆、高等教育、艺术研究与批评于一身的国际艺术中心。 克拉克艺术中心的藏品包括从文艺复兴至二十世纪早期的欧美绘画，版画，雕塑，照片，装饰艺术品等，中心还拥有一座图书馆，馆内藏有大量艺术历史类书籍。此外，克拉克艺术中心与威廉姆斯学院一起合作开办了全美顶尖的艺术史研究生课程。 由克拉克艺术中心创建的研究和学术计划（Research and Academic Program, 简称RAP）每年吸引了世界各地的艺术领军人物，他们在中心里开展多样的国际研究项目、常规会议、学术讨论会和座谈会。克拉克艺术中心与马萨诸塞州当代艺术博物馆（MassMoCA）和威廉姆斯学院艺术博物馆（WCMA）组成了马萨诸塞州伯克希尔郡艺术三角，每年参观量超过20万人。",
  "lang": "zh",
  "page": "克拉克艺术中心"
 },
 "Williams College": {
  "title": "Williams College",
  "img": "",
  "lat": 42.7125,
  "lng": -73.205,
  "site": "https://www.williams.edu/",
  "about": "威廉姆斯学院（英语：Williams College）是一所位于美国马萨诸塞州威廉姆斯镇的私立文理学院，为全美排名最佳的文理大学之一，校友不乏政商名流。学校于1793年建立。威廉姆斯学院与同位于新英格兰的阿默斯特学院及维思大学组成“小三强”（Little Three）。",
  "lang": "zh",
  "page": "威廉姆斯学院"
 },
 "Mohawk Trail": {
  "title": "Mohawk Trail",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Charlemont-Mohawk_Trail.JPG/960px-Charlemont-Mohawk_Trail.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6408,
  "lng": -72.9536,
  "about": "The Mohawk Trail is a trail in Northern Massachusetts. The trail began as a Native American trade route which connected Atlantic tribes with tribes in Upstate New York and beyond. It followed the Millers River, Deerfield River and crossed the Hoosac Range, in the area that is now northwestern Massachusetts.",
  "lang": "en",
  "page": "Mohawk Trail"
 },
 "Bash Bish Falls": {
  "title": "Bash Bish Falls",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Bash_Bish_Falls.jpg/960px-Bash_Bish_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.1131,
  "lng": -73.4953,
  "site": "http://www.mass.gov/eea/agencies/dcr/massparks/region-west/bash-bish-falls-state-park.html",
  "about": "Bash Bish Falls, a waterfall in Bash Bish Falls State Park in the Taconic Mountains of southwestern Massachusetts (Berkshire County), is the highest waterfall in the state. The falls are made up of a series of cascades, nearly 200 feet (61 m) in total. The final cascade is split into twin falls by a jutting rock, dropping in a 59-foot (18 m) \"V\" over boulders to a serene pool below.",
  "lang": "en",
  "page": "Bash Bish Falls"
 },
 "Jiminy Peak": {
  "title": "Jiminy Peak",
  "img": "",
  "about": "Jiminy Peak may refer to:\n\nJiminy Peak, the southern high point of Potter Mountain (Taconic Mountains) in western Massachusetts\nJiminy Peak (ski area), a ski area located on that peak.",
  "lang": "en",
  "page": "Jiminy Peak"
 },
 "Berkshire Scenic Railway Museum": {
  "title": "Berkshire Scenic Railway Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/RDC_6126_at_Adams_station_%281%29%2C_September_2022.jpg/960px-RDC_6126_at_Adams_station_%281%29%2C_September_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6252,
  "lng": -73.1171,
  "site": "http://www.berkshirescenicrailroad.org",
  "about": "The Berkshire Scenic Railway Museum (reporting mark BRMX) is a railroad museum located in Lenox, Massachusetts, United States that offers historical exhibits. The museum was founded in 1984 as a not-for-profit organization. During the 1980s and 2003–2011, it offered tourist train rides between Lenox and Stockbridge on the Housatonic Railroad right-of-way. In 2016 the museum began tourist train service in North Adams, Massachusetts.",
  "lang": "en",
  "page": "Berkshire Scenic Railway Museum"
 },
 "Church Street Marketplace": {
  "title": "Church Street Marketplace",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Church_Street_Marketplace_Burlington_Vermont_looking_south_from_Bank_Street.jpg/960px-Church_Street_Marketplace_Burlington_Vermont_looking_south_from_Bank_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.4782,
  "lng": -73.2127,
  "about": "The Church Street Marketplace is an uncovered outdoor pedestrian shopping and dining mall in Burlington, Vermont, consisting of the four blocks of Church Street between Main and Pearl Streets. The mall was initially conceived in 1958 and was built in 1980–81 to a design by Carr, Lynch Associates of Cambridge, Massachusetts.  It encompasses about 86 storefronts and is managed by the Church Street Marketplace Commission.",
  "lang": "en",
  "page": "Church Street Marketplace"
 },
 "ECHO, Leahy Center for Lake Champlain": {
  "title": "ECHO, Leahy Center for Lake Champlain",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Exterior_of_ECHO%2C_Leahy_Center_for_Lake_Champlain.jpg/960px-Exterior_of_ECHO%2C_Leahy_Center_for_Lake_Champlain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.4765,
  "lng": -73.2211,
  "site": "http://www.echovermont.org",
  "about": "ECHO, Leahy Center for Lake Champlain, formerly the Lake Champlain Basin Science Center, is a science and nature museum located on the Burlington waterfront in northern Vermont. This hands-on museum is home to several interactive exhibits such as Engineert It! and Awesome Forces; a 30-foot, 3D plesiosaur model of Champ, America's legendary lake monster in Lake Champlain; more than 70 species of fish, amphibians, invertebrates, and reptiles; special traveling exhibitions; and an immersive 3D Theater.",
  "lang": "en",
  "page": "ECHO, Leahy Center for Lake Champlain"
 },
 "Island Line Trail": {
  "title": "Island Line Trail",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Island_Line_Trail.jpeg/960px-Island_Line_Trail.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.5506,
  "lng": -73.2955,
  "site": "http://www.islandlinetrail.org/",
  "about": "The Island Line Trail, also known as the Island Line Rail Trail or Colchester Causeway, is a 14.4-mile (23.2 km) rail trail located in northwest Vermont. It starts near Oakledge Park (Burlington) and comprises the Burlington Bike Path (Burlington), Airport Park and Causeway Park (Colchester), and the Allen Point Access Area (South Hero). The causeway portion of the trail extends out into Lake Champlain.",
  "lang": "en",
  "page": "Island Line Trail"
 },
 "Shelburne Museum": {
  "title": "Shelburne Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Shelburne_Museum_Round_Barn_2019.jpg/960px-Shelburne_Museum_Round_Barn_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.3709,
  "lng": -73.2315,
  "site": "http://www.shelburnemuseum.org/",
  "about": "Shelburne Museum is a museum of art, design, and Americana located in Shelburne, Vermont, United States. Over 150,000 works are exhibited in 39 exhibition buildings, 25 of which are historic and were relocated to the museum grounds. It is located on 45 acres (18 ha) near Lake Champlain.\nImpressionist paintings, folk art, quilts and textiles, decorative arts, furniture, American paintings, and an array of 17th- to 20th-century artifacts are on view.",
  "lang": "en",
  "page": "Shelburne Museum"
 },
 "Shelburne Farms": {
  "title": "Shelburne Farms",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Shelburne_Farm_VT.jpg/960px-Shelburne_Farm_VT.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.3921,
  "lng": -73.2572,
  "site": "https://shelburnefarms.org/",
  "about": "Shelburne Farms is a nonprofit education center for sustainability, 1,400-acre (570 ha) working farm, and National Historic Landmark on the shores of Lake Champlain in Shelburne, Vermont.  The property is nationally significant as a well-preserved example of a Gilded Age \"ornamental farm\", developed in the late 19th century with architecture by Robert Henderson Robertson and landscaping by Frederick Law Olmsted.",
  "lang": "en",
  "page": "Shelburne Farms"
 },
 "Vermont Teddy Bear Company": {
  "title": "Vermont Teddy Bear Company",
  "img": "",
  "lat": 44.3614,
  "lng": -73.23,
  "site": "http://www.vermontteddybear.com/",
  "about": "The Vermont Teddy Bear Company (VTB) is one of the largest producers of teddy bears and the largest seller of teddy bears by mail order and Internet.  The company handcrafts each of its teddy bears and produces almost 500,000 teddy bears each year.  The company was formerly traded on the NASDAQ stock exchange under the ticker symbol BEAR, but was taken private by The Mustang Group, a Boston-based private equity firm, on September 30, 2005, partially to avoid the reporting requirements of the Sarbanes-Oxley Act.",
  "lang": "en",
  "page": "Vermont Teddy Bear Company"
 },
 "Ethan Allen Homestead": {
  "title": "Ethan Allen Homestead",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/EthanAllenHomestead_crop.JPG/960px-EthanAllenHomestead_crop.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.5081,
  "lng": -73.23,
  "about": "The Ethan Allen Homestead is a historic house museum at 1 Ethan Allen Homestead in Burlington, Vermont.  It was built about 1787 by Ethan Allen, and is the only surviving residence of his in the state.  It is open to the public annually from May to October.  It was listed on the National Register of Historic Places in 1986.",
  "lang": "en",
  "page": "Ethan Allen Homestead"
 },
 "University of Vermont": {
  "title": "University of Vermont",
  "img": "",
  "lat": 44.4778,
  "lng": -73.1964,
  "site": "https://www.uvm.edu/",
  "about": "佛蒙特大学（英语：The University of Vermont）是位于美国佛蒙特州伯灵顿的一所研究型公立大学，成立于1791年，于1862年成为赠地大学，是该州唯一一所研究型大学。\n佛蒙特大学是最初的八所公立常春藤大学之一，是美国创办的第23所大学，也是新英格兰地区创建的第五所大学。",
  "lang": "zh",
  "page": "佛蒙特大學"
 },
 "Sand Bar State Park": {
  "title": "Sand Bar State Park",
  "img": "",
  "lat": 44.6271,
  "lng": -73.2399,
  "site": "https://www.vtstateparks.com/parks/sand-bar",
  "about": "Sand Bar State Park is a 15-acre (6.1 ha) state park in Milton, Vermont on the shore of Lake Champlain. The park was established in 1933.",
  "lang": "en",
  "page": "Sand Bar State Park"
 },
 "Middlebury College": {
  "title": "Middlebury College",
  "img": "",
  "lat": 44.0089,
  "lng": -73.1772,
  "site": "https://www.middlebury.edu/",
  "about": "明德大学（英语：Middlebury College，又译作米德尔伯里学院）是美国佛蒙特州米德尔伯里的一所私立美国文理学院。它始建于1800年。学院有来自美国的50个州和超过70个国家2500名本科生，提供44门主修课程，包含：艺术、人文、文学、外语、社会科学和自然科学。\n明德大学是美国第一个授予非裔美国人学士学位的学院，他名叫“亚历山大·特怀莱特”，1823年毕业。它也是美国新英格兰第一个男女同校的学院，1883年它就开始接受女学生。\n除了核心本科课程，学院本科生和研究生课程包含：现代语言、英语文学和写作。学院使用包含10种语言授课。蒙特雷国际研究学院是学院的研究所，招收国际环境政策、国际关系、国际商务、语言教学、笔译和口译专业的学生。",
  "lang": "zh",
  "page": "明德大学"
 },
 "Stowe Recreation Path": {
  "title": "Stowe Recreation Path",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Stowe_Recreation_Path.jpg/960px-Stowe_Recreation_Path.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.4972,
  "lng": -72.745,
  "about": "The Stowe Recreation Path, also called the Stowe Bike Path,  is a greenway located in Stowe, Vermont, United States The 5.3-mile (8.5 km) recreation trail was built in two phases, 1981–84 and 1986–89, at a total cost of US$680,000. The Stowe Recreation Path has received several awards and honors, and many people consider it a great improvement to the town.",
  "lang": "en",
  "page": "Stowe Recreation Path"
 },
 "Stowe Mountain Resort": {
  "title": "Stowe Mountain Resort",
  "img": "https://upload.wikimedia.org/wikipedia/commons/6/63/Stowe_Mountain_Resort_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 44.5319,
  "lng": -72.7875,
  "site": "http://www.stowe.com",
  "about": "Stowe Mountain Resort is a ski resort in the northeastern United States, near the town of Stowe in northern Vermont, comprising two separate mountains: Mount Mansfield and Spruce Peak. The lift-served vertical drop of Mount Mansfield is 2,360 feet (719 m), the fifth largest in New England and the fourth largest in Vermont.",
  "lang": "en",
  "page": "Stowe Mountain Resort"
 },
 "Mount Mansfield": {
  "title": "Mount Mansfield",
  "img": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Mount_mansfield_20040926.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 44.5439,
  "lng": -72.8143,
  "about": "Mount Mansfield is the highest mountain in Vermont, reaching an elevation of 4,393 feet (1,339 m) above sea level. Located in the northwest of the state, it is also the highest  peak in the Green Mountains. Its summit is located within the town of Underhill in Chittenden County; the ridgeline, including some secondary peaks, extends into the town of Stowe in Lamoille County, and the mountain's flanks also reach into the town of Cambridge. The majority of the ridgeline is owned by the University of Vermont.",
  "lang": "en",
  "page": "Mount Mansfield"
 },
 "Smugglers Notch": {
  "title": "Smugglers Notch",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Smugglers_Notch%28fromSouth%29.jpg/960px-Smugglers_Notch%28fromSouth%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.5553,
  "lng": -72.7957,
  "about": "Smugglers Notch (alternatively Smugglers' , Smuggler's or Smuggs) is a mountain pass in Lamoille County, Vermont. The notch separates Mount Mansfield, the highest peak of the Green Mountains, from Spruce Peak and the Sterling Range. Most of the notch is in Mount Mansfield State Forest.\nNorth of the height of land, Smugglers Notch is drained by the Brewster River, which drains into the Lamoille River, and into Lake Champlain.",
  "lang": "en",
  "page": "Smugglers Notch"
 },
 "Trapp Family Lodge": {
  "title": "Trapp Family Lodge",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Trapp_Family_Lodge_2014.jpg/960px-Trapp_Family_Lodge_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.4655,
  "lng": -72.7452,
  "site": "http://www.trappfamily.com/index.php",
  "about": "The von Trapp Family Lodge & Resort, formerly the Trapp Family Lodge, is a 2,600-acre (4.1 mi2; 11 km2) resort located in Stowe, Vermont. It was also formerly known as Cor Unum (Latin for \"One Heart\").",
  "lang": "en",
  "page": "Trapp Family Lodge"
 },
 "Ben & Jerry's": {
  "title": "Ben & Jerry's",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Ben_%26_Jerry%27s_factory.jpg/960px-Ben_%26_Jerry%27s_factory.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://www.benjerry.com/",
  "about": "班杰利自制控股公司（英语：Ben ＆ Jerry's Homemade Holdings Inc，简称Ben＆Jerry's），是一家生产冰淇淋和果汁冰糕的公司。成立于1978年，现为联合利华在全球运营的子公司。其总部位于佛蒙特州南伯灵顿，其主要工厂位于佛蒙特州沃特伯里。",
  "lang": "zh",
  "page": "班傑利公司"
 },
 "Vermont State House": {
  "title": "Vermont State House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/The_Vermont_State_House_in_Montpelier_is_the_state_capitol_building_03.jpg/960px-The_Vermont_State_House_in_Montpelier_is_the_state_capitol_building_03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.2625,
  "lng": -72.5806,
  "site": "http://www.leg.state.vt.us/sthouse/sthouse.htm",
  "about": "佛蒙特州议会大厦（Vermont State House）是美国佛蒙特州议会的开会地点和佛蒙特州长的办公场所，位于佛蒙特州首府蒙特佩利尔。现在的州议会大厦是第三代议会大厦。1980年代佛蒙特州议会大厦进行了大规模修缮。",
  "lang": "zh",
  "page": "佛蒙特州議會大廈"
 },
 "Rock of Ages Corporation": {
  "title": "Rock of Ages Corporation",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/ROACQuarry.JPG/960px-ROACQuarry.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.rockofages.com/",
  "about": "Rock of Ages Corporation is a granite quarrying and finishing company located in Graniteville, Vermont. It was founded in 1885.\nThe company employs around 230 people, and made a profit of around $800,000 in 2009 on revenues of $21.6 million, up from a loss of more than $2 million in 2008.\nOn 19 October 2010, Swenson Granite, based in Concord, New Hampshire, announced that it and Rock of Ages had agreed to merge. Swenson paid Rock of Ages shareholders a total of $39 million.\nOn 16 September 2016, Polycor inc.",
  "lang": "en",
  "page": "Rock of Ages Corporation"
 },
 "Dog Mountain (dog park)": {
  "title": "Dog Mountain (dog park)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Dog_chapel_in_Saint_Johnsbury%2C_Vermont-_side.jpeg/960px-Dog_chapel_in_Saint_Johnsbury%2C_Vermont-_side.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.4353,
  "lng": -71.9814,
  "about": "Dog Mountain is a 150-acre (61 ha) property in St. Johnsbury, Vermont, with trails, a pond, and fields open for off-leash roaming by dogs and their people. Dog Mountain began as the home and studio of Vermont folk artists Stephen Huneck and Gwen Huneck, and the site includes an art gallery featuring Stephen's art. It is also home to The Dog Chapel (2000), a replica of a classic white New England country church built by Stephen and featuring his dog sculptures, stained-glass, and paintings.",
  "lang": "en",
  "page": "Dog Mountain (dog park)"
 },
 "Woodstock (village), Vermont": {
  "title": "Woodstock (village), Vermont",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/WOODSTOCK_VILLAGE_HISTORIC_DISTRICT.jpg/960px-WOODSTOCK_VILLAGE_HISTORIC_DISTRICT.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6261,
  "lng": -72.5153,
  "about": "Woodstock is an incorporated village located within the town of Woodstock in Windsor County, Vermont, United States. As of the 2020 census, the village population was 900.",
  "lang": "en",
  "page": "Woodstock (village), Vermont"
 },
 "George Perkins Marsh Boyhood Home": {
  "title": "George Perkins Marsh Boyhood Home",
  "img": "https://upload.wikimedia.org/wikipedia/commons/b/bb/George_Marsh_Home%2C_Woodstock%2C_Vermont_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.6312,
  "lng": -72.5294,
  "about": "The George Perkins Marsh Boyhood Home, also known as the Marsh-Billings House or Marsh-Billings-Rockefeller Mansion, is the architectural centerpiece of Marsh-Billings-Rockefeller National Historical Park, a National Historical Park in Woodstock, Vermont, United States. The house, built in 1805 and enlarged several times, is historically significant as the boyhood home of George Perkins Marsh (1801–1882), an early conservationist, and as the home later in the 19th century of Frederick H.",
  "lang": "en",
  "page": "George Perkins Marsh Boyhood Home"
 },
 "Quechee Gorge": {
  "title": "Quechee Gorge",
  "img": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Quechee_Gorge%2C_Vermont.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.636,
  "lng": -72.409,
  "site": "http://www.vtstateparks.com/htm/quechee.htm",
  "about": "The Quechee Gorge is located in Quechee, Vermont along U.S. Route 4. The gorge is 165 feet deep and is the deepest gorge in Vermont. It serves as a popular tourist attraction in Quechee State Park and can be viewed from the U.S. Route 4 bridge and from trails on both sides of the gorge.  Many people from around New England flock to the gorge for the views.  The Ottauquechee River flows through the bottom of the gorge and is a popular whitewater kayak run.",
  "lang": "en",
  "page": "Quechee Gorge"
 },
 "Simon Pearce": {
  "title": "Simon Pearce",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Thundering_Falls_at_Simon_Pearce.jpg/960px-Thundering_Falls_at_Simon_Pearce.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "Simon Pearce (born 1946 in London) is an Irish-American entrepreneur in glassblowing and pottery, who learned his trade in Italy and Kilkenny, Ireland.",
  "lang": "en",
  "page": "Simon Pearce"
 },
 "Vermont Institute of Natural Science": {
  "title": "Vermont Institute of Natural Science",
  "img": "",
  "lat": 43.6431,
  "lng": -72.4117,
  "site": "http://www.vinsweb.org/",
  "about": "The Vermont Institute of Natural Science (VINS) is a non-profit environmental education organization based in Quechee, Vermont. Its mission is to motivate individuals and communities to care for the environment through education, research, and avian wildlife rehabilitation.",
  "lang": "en",
  "page": "Vermont Institute of Natural Science"
 },
 "Killington Ski Resort": {
  "title": "Killington Ski Resort",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Killington_Resort_2018-03-18.jpg/960px-Killington_Resort_2018-03-18.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.626,
  "lng": -72.798,
  "site": "http://www.killington.com",
  "about": "Killington Mountain Resort & Ski Area is a ski resort in Rutland County, Vermont, United States, near the town of Killington. It is the largest ski area in the eastern U.S., and has the largest vertical drop in New England at 3,050 feet (930 meters). The mountain has been nicknamed the \"Beast of the East.\"",
  "lang": "en",
  "page": "Killington Ski Resort"
 },
 "Coolidge Homestead": {
  "title": "Coolidge Homestead",
  "img": "https://upload.wikimedia.org/wikipedia/commons/9/92/Coolhouse.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.5358,
  "lng": -72.7222,
  "about": "The Coolidge Homestead, also known as Calvin Coolidge Homestead District or President Calvin Coolidge State Historic Site, was the childhood home of the 30th president of the United States, Calvin Coolidge and the place where he first took the presidential oath of office. Located in Plymouth Notch, Vermont, Coolidge lived there from age four in 1876 to 1887, when he departed for Black River Academy for education. He is buried in Plymouth Notch Cemetery not far from the home.",
  "lang": "en",
  "page": "Coolidge Homestead"
 },
 "Vermont Route 100": {
  "title": "Vermont Route 100",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Vermont_100.svg/960px-Vermont_100.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "Vermont Route 100 (VT 100) is a north–south state highway in Vermont in the United States. Running through the center of the state, it travels nearly the entire length of Vermont and is 216.666 miles (349 km) long. VT 100 is the state's longest numbered highway of any type.",
  "lang": "en",
  "page": "Vermont Route 100"
 },
 "Vermont Country Store": {
  "title": "Vermont Country Store",
  "img": "",
  "site": "https://www.vermontcountrystore.com/",
  "about": "The Vermont Country Store, Inc., is an American catalog, retail, and e-commerce business based in Vermont. The company was established in 1946 and is operated by the Orton family.",
  "lang": "en",
  "page": "Vermont Country Store"
 },
 "Hildene": {
  "title": "Hildene",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Hildene_manchester_vermont_2006.jpg/960px-Hildene_manchester_vermont_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.1403,
  "lng": -73.0794,
  "about": "Hildene, the Lincoln Family Home is the former summer home of Robert Todd Lincoln and his wife Mary Harlan Lincoln, located at 1005 Hildene Road in Manchester Center, Vermont.",
  "lang": "en",
  "page": "Hildene"
 },
 "Equinox Mountain": {
  "title": "Equinox Mountain",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/2025-09-16_14_15_58_View_west_towards_Equinox_Mountain_from_the_overpass_carrying_U.S._Route_7_over_Vermont_State_Route_11_and_Vermont_State_Route_30_%28Depot_Street%29_in_Manchester%2C_Bennington_County%2C_Vermont.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.166,
  "lng": -73.1176,
  "about": "Equinox Mountain is the highest peak of the Taconic Range and  the second-highest point in southern Vermont, after Stratton Mountain. It rises nearly 3,000 feet (914 meters) above its eastern footings in  Manchester, giving Equinox the third-greatest topographic prominence among the state's mountains (after Mansfield and Killington). A summit observation building is reached via a privately operated toll road, which passes near various towers used for broadcast and other purposes.",
  "lang": "en",
  "page": "Equinox Mountain"
 },
 "Dartmouth College": {
  "title": "Dartmouth College",
  "img": "",
  "lat": 43.7033,
  "lng": -72.2883,
  "site": "https://home.dartmouth.edu",
  "about": "达特茅斯学院（英语：Dartmouth College /ˈdɑːrtməθ/ DART-məth），是一座位于美国东北部新罕布什尔州汉诺威镇的一所私立大学，是常春藤联盟成员。该校建于1769年，是美国的9所殖民地学院之一。\n它的校区坐落在康涅狄格河河谷之中。数百年来培育了许多知名校友，其中包括62位罗德学者、100多位美国参议院和众议院议员、22位美国州长、3位诺贝尔奖得主以及其他许多学界、政界和商界领军人物。",
  "lang": "zh",
  "page": "达特茅斯学院"
 },
 "Montshire Museum of Science": {
  "title": "Montshire Museum of Science",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Entrance_to_the_Montshire_Museum_of_Science_in_Norwich%2C_Vermont%2C_USA.jpg/960px-Entrance_to_the_Montshire_Museum_of_Science_in_Norwich%2C_Vermont%2C_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.7002,
  "lng": -72.305,
  "site": "http://www.montshire.org",
  "about": "The Montshire Museum of Science is a hands-on science museum located in Norwich, Vermont, United States.",
  "lang": "en",
  "page": "Montshire Museum of Science"
 },
 "King Arthur Baking": {
  "title": "King Arthur Baking",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/King_Arthur_Baking_Logo.svg/960px-King_Arthur_Baking_Logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.7028,
  "lng": -72.3114,
  "site": "https://www.kingarthurbaking.com/visit",
  "about": "The King Arthur Baking Company, formerly the King Arthur Flour Company, is an American supplier of flour, ingredients, baking mixes, cookbooks, and baked goods. It also runs two baking schools, one at its Norwich, Vermont, bakery and the other in Burlington, Washington. \nThe company was founded in Boston, Massachusetts, in 1790 before the headquarters was moved to Norwich, Vermont. It is the oldest flour company in the United States. King Arthur Baking is employee-owned and a B Lab-certified benefit corporation.",
  "lang": "en",
  "page": "King Arthur Baking"
 },
 "Cornish–Windsor Covered Bridge": {
  "title": "Cornish–Windsor Covered Bridge",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Cornish_Windsor_Covered_Bridge_7-19-2025.jpg/960px-Cornish_Windsor_Covered_Bridge_7-19-2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "The Cornish–Windsor Covered Bridge is a 160-year-old, two-span, timber Town lattice-truss, interstate, covered bridge that crosses the Connecticut River between Cornish, New Hampshire (on the east), and Windsor, Vermont (on the west). Until 2008, when the Smolen–Gulf Bridge opened in Ohio, it had been the longest covered bridge (still standing) in the United States.",
  "lang": "en",
  "page": "Cornish–Windsor Covered Bridge"
 },
 "Bennington Battle Monument": {
  "title": "Bennington Battle Monument",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Bennington_Battle_Monument_in_2026.jpg/960px-Bennington_Battle_Monument_in_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.8892,
  "lng": -73.2156,
  "about": "The Bennington Battle Monument is a 306-foot-high (93 m) stone obelisk located at 15 Monument Circle, in Bennington, Vermont, United States.  The monument commemorates the Battle of Bennington during the American Revolutionary War.",
  "lang": "en",
  "page": "Bennington Battle Monument"
 },
 "First Congregational Church of Bennington": {
  "title": "First Congregational Church of Bennington",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/FirstCongregationalChurchofBennington.jpg/960px-FirstCongregationalChurchofBennington.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.8833,
  "lng": -73.2133,
  "about": "The First Congregational Church of Bennington, also known as the Old First Church, is a historic church in Old Bennington, Vermont.   The congregation was organized in 1762 and the current meeting house was built in 1805.  The building, one of the state's best examples of Federal period religious architecture, was added to the National Register of Historic Places in 1973.",
  "lang": "en",
  "page": "First Congregational Church of Bennington"
 },
 "Bennington Museum": {
  "title": "Bennington Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Bennington_Museum_-_Bennington%2C_VT_-_DSC08487.JPG/960px-Bennington_Museum_-_Bennington%2C_VT_-_DSC08487.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.8831,
  "lng": -73.21,
  "site": "http://www.benningtonmuseum.org",
  "about": "The Bennington Museum is an accredited museum with notable collections of art and regional history. It is located at 75 Main Street, Bennington, Vermont, USA.\nThe museum's history dates to 1852 when the Bennington Historical Association was first incorporated. In 1923 the association acquired a former church, which it renovated and opened to the public in 1928 as the Bennington Historical Museum. The building was subsequently expanded in 1938, 1960, 1974, and 1999.",
  "lang": "en",
  "page": "Bennington Museum"
 },
 "Silk Covered Bridge": {
  "title": "Silk Covered Bridge",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/2020-10-17_16_50_02_View_of_the_east_side_of_the_Silk_Road_Covered_Bridge_from_the_south_bank_of_the_Walloomsac_River_in_Bennington%2C_Bennington_County%2C_Vermont.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9094,
  "lng": -73.2258,
  "about": "The Silk Covered Bridge is a covered bridge, carrying Silk Road across the Walloomsac River between downtown Bennington, Vermont and the village of North Bennington, United States.  A Town lattice truss bridge, it was built in 1840, and is one of three covered bridges across the river in fairly close proximity.  It was added to the National Register of Historic Places in 1973.",
  "lang": "en",
  "page": "Silk Covered Bridge"
 },
 "Mount Washington": {
  "title": "Mount Washington",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/White_Mountains_12_30_09_81.jpg/960px-White_Mountains_12_30_09_81.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.2705,
  "lng": -71.3033,
  "about": "华盛顿山位于美国东北部的新罕布什尔州库斯县，海拔高度1,917米，人类在1642年首次登顶。该山峰是美国东北部的最高峰，曾于1934年4月12日录得每小时372公里的风速，创下了世界纪录（直至1996年）。若排除龙卷风或热带气旋的相关数据，华盛顿山至今仍保持着最高风速记录。",
  "lang": "zh",
  "page": "華盛頓山 (新罕布什爾州)"
 },
 "Mount Washington Cog Railway": {
  "title": "Mount Washington Cog Railway",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Mount_Washington_Cog_Railway_October_2021_015_edit.jpg/960px-Mount_Washington_Cog_Railway_October_2021_015_edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.2739,
  "lng": -71.3319,
  "site": "http://www.thecog.com/",
  "about": "华盛顿山齿轨铁路（英语：Mount Washington Cog Railway）是世界第一条登山齿轨铁路。这条铁路位于美国新罕布夏州，是华盛顿山的登山铁路。采用Marsh式齿条系统，并使用蒸汽机车和生物柴油动力机车将游客送往山顶。其轨距是4英尺8英寸（1422毫米），在技术上属于窄轨。\n华盛顿山齿轨铁路是世界第二陡峭的齿轨铁路，仅次于瑞士皮拉图斯铁路。其平均坡度超过25%，最大坡度达到37%。线路全长约3英里（5千米），沿华盛顿山西坡攀登，起点海拔约2,700英尺（820米），终点海拔约6,288英尺（1,917米）。列车上山时的速度是2.8英里每小时（4.5千米每小时），下山时是每小时4.6 mph（7.4 km/h）。蒸汽机车上山用约65分钟，下山用约40分钟。生物柴油动力机车上山最快仅需36分钟。",
  "lang": "zh",
  "page": "華盛頓山齒軌鐵路"
 },
 "Mount Washington Auto Road": {
  "title": "Mount Washington Auto Road",
  "img": "",
  "lat": 44.2881,
  "lng": -71.2793,
  "about": "The Mount Washington Auto Road—originally the Mount Washington Carriage Road—is a 7.6 mi (12.2 km) private toll road in southern Coos County, New Hampshire that extends from New Hampshire Route 16 in Green's Grant, just north of Pinkham Notch, westward across Pinkham's Grant and Thompson and Meserve's Purchase to the summit of Mount Washington in the White Mountains of the US state of New Hampshire.",
  "lang": "en",
  "page": "Mount Washington Auto Road"
 },
 "Franconia Notch State Park": {
  "title": "Franconia Notch State Park",
  "img": "https://upload.wikimedia.org/wikipedia/commons/2/28/Old_Man_of_the_Mountain_overlay_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 44.1494,
  "lng": -71.6867,
  "site": "https://www.nhstateparks.org/visit/state-parks/franconia-notch-state-park",
  "about": "Franconia Notch State Park is a public recreation area and nature preserve that straddles eight miles (13 km) of Interstate 93 as it passes through Franconia Notch, a mountain pass between the Kinsman Range and Franconia Range in the White Mountains of northern New Hampshire, United States. The northern part of the park, including Cannon Mountain and Echo and Profile lakes, is in the town of Franconia, and the southern part, including Lonesome Lake and the Flume, is in Lincoln.",
  "lang": "en",
  "page": "Franconia Notch State Park"
 },
 "Flume Gorge": {
  "title": "Flume Gorge",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Flume_Gorge_July_2023.jpg/960px-Flume_Gorge_July_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.0997,
  "lng": -71.67,
  "about": "The Flume Gorge (locally, just The Flume) is a natural gorge in Franconia Notch State Park, New Hampshire, United States. The Flume is now a paid attraction that allows visitors to walk through it from May 10 to October 20.",
  "lang": "en",
  "page": "Flume Gorge"
 },
 "Cannon Mountain Ski Area": {
  "title": "Cannon Mountain Ski Area",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/View_from_Bald_Mountain%2C_New_Hampshire_2.jpg/960px-View_from_Bald_Mountain%2C_New_Hampshire_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.1578,
  "lng": -71.6989,
  "about": "Cannon Mountain Ski Area is a state-owned ski resort located on Cannon Mountain in the White Mountains of New Hampshire, United States. Cannon is located within Franconia Notch State Park and offers ten lifts servicing 265 acres (1.07 km2) of skiing (168 with snowmaking). Cannon has 23 miles (37 km) of trails and a north-northeast exposure and has the only aerial tram in New Hampshire.",
  "lang": "en",
  "page": "Cannon Mountain Ski Area"
 },
 "Old Man of the Mountain": {
  "title": "Old Man of the Mountain",
  "img": "https://upload.wikimedia.org/wikipedia/commons/6/63/Old_Man_of_the_Mountain_4-26-03_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 44.1606,
  "lng": -71.6834,
  "about": "The Old Man of the Mountain, also called the Great Stone Face and the Profile, was a series of five granite cliff ledges on Cannon Mountain in Franconia, New Hampshire, United States, that appeared to be the jagged profile of a human face when viewed from the north. The rock formation, 1,200 feet (370 m) above Profile Lake, was 40 feet (12 m) tall and 25 feet (7.6 m) wide.\nThe Old Man of the Mountain is called \"Stone Face\" by the Abenaki and is a symbol within their culture.",
  "lang": "en",
  "page": "Old Man of the Mountain"
 },
 "New Hampshire Route 112": {
  "title": "New Hampshire Route 112",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/NH_Route_112.svg/960px-NH_Route_112.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "New Hampshire Route 112 (NH 112) is a 56.39-mile-long (90.75 km) east–west state highway in northern New Hampshire. The highway winds across the state, connecting Bath to Conway through the heart of the scenic and mountainous White Mountain National Forest.\nThe eastern portion of NH 112 is known as the  Kancamagus Highway, running 32 miles (51 km) through the White Mountains from Lincoln to Conway. 26.5 miles (42.",
  "lang": "en",
  "page": "New Hampshire Route 112"
 },
 "North Conway, New Hampshire": {
  "title": "North Conway, New Hampshire",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/North_Conway_Main_Street_5.JPG/960px-North_Conway_Main_Street_5.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.0536,
  "lng": -71.1283,
  "about": "北康韦（英语：North Conway）是位于美国新罕布什尔州卡罗尔县的普查规定居民点。",
  "lang": "zh",
  "page": "北康韋 (新罕布什爾州)"
 },
 "Conway Scenic Railroad": {
  "title": "Conway Scenic Railroad",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/20120916_40_Conway_Scenic_Railroad.jpg/960px-20120916_40_Conway_Scenic_Railroad.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "The Conway Scenic Railroad (reporting mark CSRX) is a heritage railroad located in North Conway, New Hampshire, owned by Profile Mountain Holdings Corp. The railroad operates over two historic railway routes: a line from North Conway to Conway that was formerly part of the Conway Branch of the Boston and Maine Railroad, and a line from North Conway through Crawford Notch to Fabyan that was once part of the Mountain Division of the Maine Central Railroad.",
  "lang": "en",
  "page": "Conway Scenic Railroad"
 },
 "Settlers Green": {
  "title": "Settlers Green",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/SettlersGreenMay2023.jpg/960px-SettlersGreenMay2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.0247,
  "lng": -71.1098,
  "site": "https://www.settlersgreen.com/",
  "about": "Settlers Green (formerly Settlers' Green) is an outlet shopping center in North Conway, New Hampshire, United States. The center was built on the location of the former White Mountain Airport and opened in February 1988. It has since expanded to a former industrial site and a former competing shopping center.",
  "lang": "en",
  "page": "Settlers Green"
 },
 "Echo Lake State Park": {
  "title": "Echo Lake State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Echo_Lake_from_Cathedral_Ledge_2015.jpg/960px-Echo_Lake_from_Cathedral_Ledge_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.053,
  "lng": -71.157,
  "site": "https://www.nhstateparks.org/visit/state-parks/echo-lakes-state-park",
  "about": "Echo Lake State Park is a public recreation area in North Conway, New Hampshire, that features 15.7-acre (6.4 ha) Echo Lake and two rock ledges with scenic views, Cathedral Ledge and White Horse Ledge. Activities include swimming, hiking, non-motorized boating, picnicking and fishing. There is a one-mile trail around the lake.",
  "lang": "en",
  "page": "Echo Lake State Park"
 },
 "Diana's Baths": {
  "title": "Diana's Baths",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Diana%27s_Baths_in_the_fall.jpg/960px-Diana%27s_Baths_in_the_fall.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.0711,
  "lng": -71.1706,
  "about": "Diana's Baths is a series of small waterfalls located in the southeastern corner of the town of Bartlett, New Hampshire, near the village of North Conway in the White Mountains of New Hampshire, United States. This historic site is within the White Mountain National Forest. The stream that flows into this waterfall is called Lucy Brook. The waterfalls were once the location of an old sawmill operation in the 1800s.",
  "lang": "en",
  "page": "Diana's Baths"
 },
 "Story Land": {
  "title": "Story Land",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Cinderella%27s_Castle%2C_Story_Land_theme_park_in_Glen%2C_NH.jpg/960px-Cinderella%27s_Castle%2C_Story_Land_theme_park_in_Glen%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.1161,
  "lng": -71.1828,
  "site": "https://www.storylandnh.com/",
  "about": "Story Land is a fairy tale theme park in Glen, New Hampshire. Opened in 1954, the 35-acre (14 ha) park is meant to appeal to children up to the pre-teen ages.",
  "lang": "en",
  "page": "Story Land"
 },
 "Santa's Village (Jefferson, New Hampshire)": {
  "title": "Santa's Village (Jefferson, New Hampshire)",
  "img": "https://upload.wikimedia.org/wikipedia/commons/6/62/Santa%27s_Village_Jefferson_welcome_sign.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 44.4264,
  "lng": -71.4958,
  "site": "http://www.santasvillage.com/",
  "about": "Santa's Village is a Christmas-themed amusement park located in Jefferson, New Hampshire.\nMost of the 23 rides have Christmas or winter-themed names, such as \"Midnight Flyer\" and \"The Great Humbug Adventure\".  The rides are designed for families with children under age 13.  There are also three theatres, two of which present live shows and a third that features a 3-D film called A Tinkerdoodle Christmas. Visitors can visit Santa's home, sit in his rocking chair, and have a picture taken with Santa.",
  "lang": "en",
  "page": "Santa's Village (Jefferson, New Hampshire)"
 },
 "Crawford Notch State Park": {
  "title": "Crawford Notch State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/View_from_Mount_Willard.jpg/960px-View_from_Mount_Willard.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.178,
  "lng": -71.4,
  "site": "https://www.nhstateparks.org/visit/state-parks/crawford-notch-state-park/",
  "about": "Crawford Notch State Park is located on U.S. Highway 302, in northern New Hampshire, between Bretton Woods and Bartlett. The 5,775-acre (2,337 ha) park occupies the center of Crawford Notch, a major pass through the White Mountains.\nThe park includes the Willey House historical site and the Dry River Campground with 36 sites. Hiking trails in the park lead to popular destinations such as Ripley Falls and Arethusa Falls.",
  "lang": "en",
  "page": "Crawford Notch State Park"
 },
 "Mount Washington Hotel": {
  "title": "Mount Washington Hotel",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Mount_Washington_Hotel%2C_Bretton_Woods%2C_NH.jpg/960px-Mount_Washington_Hotel%2C_Bretton_Woods%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.2572,
  "lng": -71.4394,
  "site": "https://www.omnihotels.com/hotels/bretton-woods-mount-washington",
  "about": "The Omni Mount Washington Resort is a historic luxury resort hotel in Bretton Woods, New Hampshire, United States, near Mount Washington. It was designed by Charles Alling Gifford. In 1944, it hosted the Bretton Woods Conference, which established the International Monetary Fund and the World Bank. It is a member of Historic Hotels of America, the official program of the National Trust for Historic Preservation.\nThe area, part of the town of Carroll, New Hampshire, includes the Bretton Woods ski resort nearby.",
  "lang": "en",
  "page": "Mount Washington Hotel"
 },
 "Bretton Woods Mountain Resort": {
  "title": "Bretton Woods Mountain Resort",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Bretton_Woods_Resort.jpg/960px-Bretton_Woods_Resort.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.2597,
  "lng": -71.4622,
  "about": "Bretton Woods Mountain Resort is a ski area located in Bretton Woods, New Hampshire, across from the Mount Washington Hotel, which owns it.",
  "lang": "en",
  "page": "Bretton Woods Mountain Resort"
 },
 "Lost River Reservation": {
  "title": "Lost River Reservation",
  "img": "https://upload.wikimedia.org/wikipedia/commons/0/04/Cave_of_Lost_Souls%2C_Lost_River.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 44.0378,
  "lng": -71.7839,
  "site": "http://www.findlostriver.com",
  "about": "The Lost River Reservation (also known as the Lost River Gorge & Boulder Caves) is a protected area with a series of boulder caves along a gorge in the White Mountains in Woodstock, New Hampshire, United States. Located 5 miles (8 km) west of the village of North Woodstock on New Hampshire Route 112, Lost River Reservation is set in Kinsman Notch.  One of the White Mountains' major passes, Kinsman Notch lies between Mount Moosilauke and Kinsman Ridge at just under 2,000 feet (600 m) above sea level.",
  "lang": "en",
  "page": "Lost River Reservation"
 },
 "Polar Caves Park": {
  "title": "Polar Caves Park",
  "img": "",
  "lat": 43.7808,
  "lng": -71.7822,
  "about": "Polar Caves Park is a set of glacially-formed talus caves located in New Hampshire's White Mountains region, in the United States. The caves were formed during the last ice age from granite boulders and are so named because the deepest cave is cold enough to allow snow to linger long into the summer.\nThe caves are a popular tourist destination. The park contains nine granite boulder caves connected by a series of boardwalks. Additional attractions have also been added.",
  "lang": "en",
  "page": "Polar Caves Park"
 },
 "Clark's Bears": {
  "title": "Clark's Bears",
  "img": "",
  "lat": 44.0483,
  "lng": -71.6856,
  "site": "http://www.clarksbears.com",
  "about": "Clark's Bears, named Clark's Trading Post until 2019, is a visitor attraction in Lincoln, New Hampshire, United States, in the White Mountains. It is known for its trained bears and for the White Mountain Central Railroad, a 30-minute, 2.5-mile (4.0 km) steam-powered train ride. The attraction is located along U.S. Route 3, one mile (1.6 km) north of the village of North Woodstock and 9 miles (14 km) south of Franconia Notch.",
  "lang": "en",
  "page": "Clark's Bears"
 },
 "Plymouth & Lincoln Railroad": {
  "title": "Plymouth & Lincoln Railroad",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/HoboRailRoad.JPG/960px-HoboRailRoad.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "The Plymouth & Lincoln Railroad is a class III shortline railroad operating on the Concord-Lincoln rail line in central New Hampshire, United States. The railroad consists of two distinct passenger operations, the Granite State Scenic Railway, which offers passenger excursion trains in the White Mountains, and the Winnipesaukee Scenic Railroad, which operates passenger excursion trains along the shore of Lake Winnipesaukee in the Lakes Region of New Hampshire.",
  "lang": "en",
  "page": "Plymouth & Lincoln Railroad"
 },
 "Whale's Tale Water Park": {
  "title": "Whale's Tale Water Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Whales_Tale_Lincoln_NH_2018.jpg/960px-Whales_Tale_Lincoln_NH_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.0717,
  "lng": -71.6867,
  "site": "https://www.whalestalewaterpark.net/",
  "about": "Whale's Tale Water Park is a 17-acre (6.9 ha) water park located in Lincoln, New Hampshire, United States. It has been in operation for more than 30 years.",
  "lang": "en",
  "page": "Whale's Tale Water Park"
 },
 "Loon Mountain Ski Resort": {
  "title": "Loon Mountain Ski Resort",
  "img": "https://upload.wikimedia.org/wikipedia/commons/0/04/Loon_Mountain_Logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 44.0361,
  "lng": -71.6217,
  "site": "http://www.loonmtn.com",
  "about": "Loon Mountain Ski Resort is a ski resort in Lincoln, Grafton County, New Hampshire, United States. It is located on Loon Mountain and sits within the White Mountain National Forest. Its vertical drop of 2,190 feet (670 m) is the eighth largest in New England and has three peaks.",
  "lang": "en",
  "page": "Loon Mountain Ski Resort"
 },
 "Ice Castles": {
  "title": "Ice Castles",
  "img": "",
  "about": "Ice Castles is a 1978 American romantic sports drama film directed by Donald Wrye and starring Lynn-Holly Johnson, Robby Benson, Colleen Dewhurst, Tom Skerritt, and Jennifer Warren. It follows Lexie Winston, a young figure skater, and her rise and fall from super stardom alongside her boyfriend, an aspiring professional ice hockey player. Tragedy strikes when, following a freak accident, Lexie loses her sight, leaving her to hide away in the privacy of her own despair.",
  "lang": "en",
  "page": "Ice Castles"
 },
 "Polly's Pancake Parlor": {
  "title": "Polly's Pancake Parlor",
  "img": "",
  "lat": 44.2208,
  "lng": -71.775,
  "site": "http://pollyspancakeparlor.com",
  "about": "Polly's Pancake Parlor is a restaurant and gift shop in Sugar Hill, New Hampshire, United States. Polly's has been featured in regional and national publications, garnering \"glowing reviews\" in Road Food, Every Day with Rachael Ray, Cooking with Paula Deen, the Food Network Magazine, New Hampshire Magazine, and Yankee magazine.",
  "lang": "en",
  "page": "Polly's Pancake Parlor"
 },
 "MS Mount Washington": {
  "title": "MS Mount Washington",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/MS_Mount_Washington_02.jpg/960px-MS_Mount_Washington_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "The MS Mount Washington is the flagship vessel of the Winnipesaukee Flagship Corporation.  Her home port is on Lake Winnipesaukee in Laconia, New Hampshire, in the United States.  The historic ship makes several ports of call around the lake during her scenic cruises in the spring, summer and fall months. Ice-Out is declared when the Mount Washington can get to all of her ports of call.",
  "lang": "en",
  "page": "MS Mount Washington"
 },
 "Weirs Beach, New Hampshire": {
  "title": "Weirs Beach, New Hampshire",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Weirs_Beach.jpg/960px-Weirs_Beach.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6089,
  "lng": -71.4606,
  "about": "韦尔斯比奇（英语：Weirs Beach）是位于美国新罕布什尔州贝尔纳普县的非建制地区。",
  "lang": "zh",
  "page": "韋爾斯比奇 (新罕布什爾州)"
 },
 "Funspot": {
  "title": "Funspot",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/FunspotNH2016.JPG/960px-FunspotNH2016.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6139,
  "lng": -71.4769,
  "site": "https://www.funspotnh.com/",
  "about": "Funspot is an arcade which features one of the largest collections of early-1970s to late-2000s games in the world. It is located in the village of Weirs Beach in Laconia, New Hampshire, United States. Founded in 1952 by Robert M. Lawton, Funspot includes over 600 video games (both retro and modern), pinball machines, and ticket redemption machines; an indoor miniature golf course; 20-lane ten-pin and candlepin bowling; cash bingo; a restaurant; a tavern; kiddie rides; and several other attractions on its grounds.",
  "lang": "en",
  "page": "Funspot"
 },
 "Castle in the Clouds": {
  "title": "Castle in the Clouds",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Castle_in_the_Clouds.jpg/960px-Castle_in_the_Clouds.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.7283,
  "lng": -71.3219,
  "about": "Castle in the Clouds (or Lucknow) is a 16-room mansion and 5,294-acre (2,142 ha) mountaintop estate in Moultonborough, New Hampshire, opened seasonally to the public by the Castle Preservation Society. It overlooks Lake Winnipesaukee and the Ossipee Mountains from a rocky outcropping of Lee Mountain formerly known as \"The Crow's Nest\". The surrounding woodlands are protected by the Lakes Region Conservation Trust's, Castle in the Clouds Conservation Area.",
  "lang": "en",
  "page": "Castle in the Clouds"
 },
 "Wolfeboro, New Hampshire": {
  "title": "Wolfeboro, New Hampshire",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Wolfeboro_Docks.jpg/960px-Wolfeboro_Docks.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6147,
  "lng": -71.1733,
  "site": "http://www.wolfeboronh.us/",
  "about": "沃尔夫伯勒（英语：Wolfeboro）是一个位于美国新罕布什尔州卡罗尔县的镇。",
  "lang": "zh",
  "page": "沃爾夫伯勒 (新罕布什爾州)"
 },
 "Squam Lakes Natural Science Center": {
  "title": "Squam Lakes Natural Science Center",
  "img": "",
  "lat": 43.7339,
  "lng": -71.5894,
  "site": "http://www.nhnature.org",
  "about": "Squam Lakes Natural Science Center (SLNSC) is an environmental education center and zoo founded in 1966 and opened to the public on July 1, 1969. The science center is located in Holderness, New Hampshire, United States. The mission of the science center is to advance understanding of ecology by exploring New Hampshire's natural world.\nThe science center uses live animal exhibits, natural science education programs, and lake cruises to educate visitors about the natural world.",
  "lang": "en",
  "page": "Squam Lakes Natural Science Center"
 },
 "Ellacoya State Park": {
  "title": "Ellacoya State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Ellacoya_State_Park.jpg/960px-Ellacoya_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://www.nhstateparks.org/visit/state-parks/ellacoya-state-park",
  "about": "Ellacoya State Park is a public recreation area located on the southwest shore of Lake Winnipesaukee in Gilford, New Hampshire. The state park has 600 feet (180 m) of beachfront, swimming, boating, picnicking, and campground.",
  "lang": "en",
  "page": "Ellacoya State Park"
 },
 "Gunstock Mountain Resort": {
  "title": "Gunstock Mountain Resort",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Gunstock_0152As.jpg/960px-Gunstock_0152As.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "about": "Gunstock Mountain Resort, originally known as Belknap Mountain Recreation Area, is an outdoor recreation complex located on Gunstock Mountain in Gilford, New Hampshire. Constructed by the Works Progress Administration, it was completed in 1937 and is owned by Belknap County. Activities include alpine and cross-country skiing, snow tubing, ski jumping, snowshoeing, hiking, and swimming.",
  "lang": "en",
  "page": "Gunstock Mountain Resort"
 },
 "Mount Major": {
  "title": "Mount Major",
  "img": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Mtmajorsummitbig-2007-1022a.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.5135,
  "lng": -71.2873,
  "about": "Mount Major is a mountain located in Alton, New Hampshire, south of Lake Winnipesaukee and northeast of Straightback Mountain in the Belknap Range.\nThe scenic, rocky summit is a popular hiking destination, accessible by multiple trails including the Mount Major Trail, the Brook Trail, and the Boulder Loop.\nThe north, east and south faces of Mount Major drain into Lake Winnipesaukee, thence via the Winnipesaukee River into the Merrimack River and finally into the Gulf of Maine in Massachusetts.",
  "lang": "en",
  "page": "Mount Major"
 },
 "Canterbury Shaker Village": {
  "title": "Canterbury Shaker Village",
  "img": "https://upload.wikimedia.org/wikipedia/commons/d/d6/General_View_of_Canterbury_Shaker_Village.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.3589,
  "lng": -71.49,
  "site": "http://www.shakers.org/",
  "about": "Canterbury Shaker Village is a historic site and museum in Canterbury, New Hampshire, United States. It was one of a number of Shaker communities founded in the 19th century.\nIt is one of the most intact and authentic surviving Shaker community sites, and was declared a National Historic Landmark in 1993.\nThe site is operated by a non-profit organization established in 1969 to preserve the heritage of the Canterbury Shakers.",
  "lang": "en",
  "page": "Canterbury Shaker Village"
 },
 "Strawbery Banke": {
  "title": "Strawbery Banke",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/JeffersonSt.jpg/960px-JeffersonSt.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0761,
  "lng": -70.7533,
  "site": "http://www.strawberybanke.org/",
  "about": "Strawbery Banke is an outdoor history museum located in the South End historic district of Portsmouth, New Hampshire. It is the oldest neighborhood in New Hampshire to be settled by Europeans, and the earliest neighborhood remaining in the present-day city of Portsmouth. It features more than 37 restored buildings built between the 17th and 19th centuries in the Colonial, Georgian, and Federal style architectures. The buildings once clustered around a waterway known as Puddle Dock, which was filled in around 1900.",
  "lang": "en",
  "page": "Strawbery Banke"
 },
 "Prescott Park (New Hampshire)": {
  "title": "Prescott Park (New Hampshire)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Prescott_Park.jpg/960px-Prescott_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0772,
  "lng": -70.7519,
  "about": "Prescott Park is a ten-plus acre waterfront park in Portsmouth, New Hampshire, United States. The land was purchased in the 1930s by two sisters, Josie and Mary Prescott. The sisters, public school teachers, had used an inheritance to systematically purchase and clear properties along the Piscataqua River. The sisters' goal was to create a public waterfront park, free and accessible to all, replacing what had become a run-down and seedy industrial area.",
  "lang": "en",
  "page": "Prescott Park (New Hampshire)"
 },
 "USS Albacore (AGSS-569)": {
  "title": "USS Albacore (AGSS-569)",
  "img": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Uss_albacore_patch.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.0824,
  "lng": -70.7667,
  "about": "青花鱼号潜艇（USS Albacore，AGSS-569）为美国海军研究用潜舰、实验平台，也是第三艘使用青花鱼命名的潜舰。她也是美国海军中首度采用“泪滴型”潜艇船体的先驱，对日后美国潜舰设技发展影响极大。",
  "lang": "zh",
  "page": "青花魚號潛艇 (AGSS-569)"
 },
 "John Paul Jones House": {
  "title": "John Paul Jones House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Portsmouth%2C_NH_-_John_Paul_Jones_House.JPG/960px-Portsmouth%2C_NH_-_John_Paul_Jones_House.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0752,
  "lng": -70.7603,
  "about": "The John Paul Jones House is a historic house at 43 Middle Street in Portsmouth, New Hampshire.  Now a historic house museum and a National Historic Landmark, it is where American Revolutionary War naval hero John Paul Jones, resided from 1781 to 1782 when it was operated as a boarding house. He also lived in a home in Fredericksburg, Virginia, on Caroline Street, owned by his brother.",
  "lang": "en",
  "page": "John Paul Jones House"
 },
 "Odiorne Point State Park": {
  "title": "Odiorne Point State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Odiorne_Seacoast_Science_Center_March_2019.jpg/960px-Odiorne_Seacoast_Science_Center_March_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0436,
  "lng": -70.7144,
  "site": "https://www.nhstateparks.org/visit/state-parks/odiorne-point-state-park",
  "about": "Odiorne Point State Park is a public recreation area located on the Atlantic seacoast in the town of Rye near Portsmouth, New Hampshire, in the United States. Among the park's features are the Seacoast Science Center and the remains of the World War II Fort Dearborn. The park offers opportunities for hiking, cycling, picnicking, fishing, and boating.",
  "lang": "en",
  "page": "Odiorne Point State Park"
 },
 "Wallis Sands State Beach": {
  "title": "Wallis Sands State Beach",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Wallis_Sands_State_Beach%2C_New_Hampshire_-_panoramio.jpg/960px-Wallis_Sands_State_Beach%2C_New_Hampshire_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0278,
  "lng": -70.7289,
  "site": "https://www.nhstateparks.org/visit/state-parks/wallis-sands-state-park",
  "about": "Wallis Sands State Park (also called Wallis Sands State Beach) is a public recreation area located on the Atlantic Ocean in the town of Rye, New Hampshire. The state park offers a sandy beach with bathhouse, picnicking, and 500-car pay-parking lot.",
  "lang": "en",
  "page": "Wallis Sands State Beach"
 },
 "Hampton Beach, New Hampshire": {
  "title": "Hampton Beach, New Hampshire",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Hampton_Beach%2C_New_Hampshire.jpg/960px-Hampton_Beach%2C_New_Hampshire.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.9144,
  "lng": -70.8117,
  "site": "http://www.hamptonbeach.org/",
  "about": "汉普顿比奇（英语：Hampton Beach）是位于美国新罕布什尔州罗京安县的普查规定居民点。",
  "lang": "zh",
  "page": "漢普頓比奇 (新罕布什爾州)"
 },
 "Water Country": {
  "title": "Water Country",
  "img": "",
  "lat": 43.0361,
  "lng": -70.7817,
  "site": "https://www.watercountry.com/",
  "about": "Water Country is a water park located in Portsmouth, New Hampshire, United States.",
  "lang": "en",
  "page": "Water Country"
 },
 "Phillips Exeter Academy": {
  "title": "Phillips Exeter Academy",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Phillips_Exeter_Academy.jpg/960px-Phillips_Exeter_Academy.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://www.exeter.edu",
  "about": "菲利普斯埃克塞特学院（英语：Phillips Exeter Academy，简称PEA，又称埃克塞特），是一所私立预科学校，提供9-12年级及毕业后一年（PG）的教育。学院位于美国新罕布什尔州埃克塞特镇，是十校联盟成员之一。学院建校久远，因其历史、影响力、财富和学术声誉，被诸多媒体称为美国的精英学校之一。",
  "lang": "zh",
  "page": "菲利普斯埃克塞特学院"
 },
 "Portland Head Light": {
  "title": "Portland Head Light",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Portland_Head_Light_-_Cape_Elizabeth_-_Maine_-_USA.jpg/960px-Portland_Head_Light_-_Cape_Elizabeth_-_Maine_-_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6231,
  "lng": -70.2078,
  "about": "波特兰灯塔（英语：Portland Head Light）是美国缅因州开普伊丽莎白的一座历史灯塔。波特兰灯塔位于波特兰港，在1787年开始建设，竣工于1791年1月10日，是缅因州历史最古老的灯塔。现在波特兰灯塔已经实现全自动化。",
  "lang": "zh",
  "page": "波特蘭燈塔"
 },
 "Old Port of Portland, Maine": {
  "title": "Old Port of Portland, Maine",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Exchange_Street_from_Fore_Street.jpg/960px-Exchange_Street_from_Fore_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6577,
  "lng": -70.2547,
  "about": "The Old Port (sometimes known as the Old Port Exchange) is a district of Portland, Maine, known for its cobblestone streets, 19th-century brick buildings and fishing piers. The district contains boutiques, restaurants and bars.",
  "lang": "en",
  "page": "Old Port of Portland, Maine"
 },
 "Spring Point Ledge Light": {
  "title": "Spring Point Ledge Light",
  "img": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Spring_Point_Light-LOC.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.6521,
  "lng": -70.2239,
  "about": "春点礁壁灯塔（Spring Point Ledge Light）是位于美国缅因州南波特兰的一座火花塞灯塔。",
  "lang": "zh",
  "page": "春點礁壁燈塔"
 },
 "Portland Breakwater Light": {
  "title": "Portland Breakwater Light",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Portland_ME_-_Bug_Light.jpg/960px-Portland_ME_-_Bug_Light.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6555,
  "lng": -70.2349,
  "about": "The Portland Breakwater Light (also called Bug Light) is a small lighthouse in South Portland, Maine, United States.",
  "lang": "en",
  "page": "Portland Breakwater Light"
 },
 "Portland Observatory": {
  "title": "Portland Observatory",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Portland_Observatory_2024.jpg/960px-Portland_Observatory_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6653,
  "lng": -70.2483,
  "about": "The Portland Observatory is a historic maritime signal tower at 138 Congress Street in the Munjoy Hill section of Portland, Maine.  Built in 1807, it is the only known surviving tower of its type in the United States.  Using both a telescope and signal flags, two-way communication between ship and shore was possible several hours before an incoming vessel reached the docks.",
  "lang": "en",
  "page": "Portland Observatory"
 },
 "Eastern Promenade": {
  "title": "Eastern Promenade",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Eastern_promenade_portland.jpg/960px-Eastern_promenade_portland.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6722,
  "lng": -70.2472,
  "about": "The Eastern Promenade (Eastern Prom) is a historic promenade, 68.2-acre (27.6 ha) public park and recreation area in Portland, Maine. Construction of the Promenade began in 1836 and continued periodically until 1934. The 1.5-mile (2.4 km) park was designed by the Olmsted Brothers design firm and experienced its greatest expansion from the 1880s to the 1910s. The Promenade rings around the Munjoy Hill neighborhood and occupies the farthest eastern portion of Portland's peninsula.",
  "lang": "en",
  "page": "Eastern Promenade"
 },
 "Maine Narrow Gauge Railroad Museum": {
  "title": "Maine Narrow Gauge Railroad Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/No._1_at_the_Maine_Narrow_Gauge_Railroad%2C_Portland_-_July_2016.jpg/960px-No._1_at_the_Maine_Narrow_Gauge_Railroad%2C_Portland_-_July_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6625,
  "lng": -70.245,
  "site": "https://mainenarrowgauge.org/",
  "about": "The Maine Narrow Gauge Railroad Co. & Museum (reporting mark MNGX) is a 2 ft (610 mm) narrow gauge railway, located in Portland, Maine, United States.",
  "lang": "en",
  "page": "Maine Narrow Gauge Railroad Museum"
 },
 "Portland Museum of Art": {
  "title": "Portland Museum of Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/McLellan_House%2C_Portland_ME.jpg/960px-McLellan_House%2C_Portland_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6536,
  "lng": -70.2622,
  "site": "http://www.portlandmuseum.org/",
  "about": "The Portland Museum of Art, or PMA, is the largest and oldest public art institution in Maine. Founded as the Portland Society of Art in 1882. It is located in the downtown area known as The Arts District in Portland, Maine.",
  "lang": "en",
  "page": "Portland Museum of Art"
 },
 "Victoria Mansion": {
  "title": "Victoria Mansion",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Victoria_Mansion%2C_Portland%2C_Maine_USA.jpg/960px-Victoria_Mansion%2C_Portland%2C_Maine_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6515,
  "lng": -70.2607,
  "about": "Victoria Mansion, also known as the Morse-Libby House or Morse-Libby Mansion, is a historic house in downtown Portland, Maine, United States. The brownstone exterior, elaborate interior design, opulent furnishings and early technological conveniences provide a detailed portrait of lavish living in nineteenth-century America.  It was declared a National Historic Landmark in 1971 for its architectural significance as a particularly well-preserved Italianate mansion.",
  "lang": "en",
  "page": "Victoria Mansion"
 },
 "Wadsworth-Longfellow House": {
  "title": "Wadsworth-Longfellow House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Wadsworth-Longfellow_House_2024.jpg/960px-Wadsworth-Longfellow_House_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6569,
  "lng": -70.2602,
  "site": "https://www.hwlongfellow.org/house_wlh_overview.shtml",
  "about": "The Wadsworth-Longfellow House is a historic house and museum in Portland, Maine, United States. It is located at 489 Congress Street and is operated by the Maine Historical Society. It was designated a National Historic Landmark in 1962, and administratively added to the National Register of Historic Places in 1966. The house is open daily to public from May through October (half days on Sundays). An admission fee is charged.",
  "lang": "en",
  "page": "Wadsworth-Longfellow House"
 },
 "Casco Bay Lines": {
  "title": "Casco Bay Lines",
  "img": "https://upload.wikimedia.org/wikipedia/commons/0/04/Casco_Bay_Lines_Ferry_Maquoit_II_passing_Peaks_Island%2C_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "site": "https://www.cascobaylines.com/",
  "about": "Casco Bay Lines (also known as the Casco Bay Island Transit District; abbreviated to CBITD) is a publicly run transportation company that services the residents of the islands of Casco Bay, Maine. The seven islands are Peaks Island, Little Diamond Island, Great Diamond Island, Diamond Cove, Long Island, Chebeague Island and Cliff Island.\nThe company has a fleet of five vessels. Schedules to the islands vary seasonally.",
  "lang": "en",
  "page": "Casco Bay Lines"
 },
 "Children's Museum & Theatre of Maine": {
  "title": "Children's Museum & Theatre of Maine",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Thompson%E2%80%99s_Point%2C_Maine_2023_2.jpg/960px-Thompson%E2%80%99s_Point%2C_Maine_2023_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6508,
  "lng": -70.2908,
  "site": "http://www.kitetails.org/",
  "about": "Children's Museum & Theatre of Maine is located on Thompson's Point in Portland, Maine, and features a wide variety of interactive exhibits and activities for children and families.",
  "lang": "en",
  "page": "Children's Museum & Theatre of Maine"
 },
 "Allagash Brewing Company": {
  "title": "Allagash Brewing Company",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Allagash_Brewing_Company_main_entrance.jpg/960px-Allagash_Brewing_Company_main_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.7031,
  "lng": -70.3178,
  "site": "http://allagash.com/",
  "about": "Allagash Brewing Company is a brewery in Portland, Maine. The brewery specializes in Belgian-style beers, and was the Maine craft brewery with the highest beer sales volume during 2024.\nThe brewery has tasting rooms at two Maine locations: 50 Industrial Way in the Riverton neighborhood of Portland, and The Allagash Bungalow, at 10 Market Street in Scarborough. In 2026, USA Today recognized Allagash as one of the 10 best U.S. breweries for beer lovers to visit.",
  "lang": "en",
  "page": "Allagash Brewing Company"
 },
 "L.L.Bean": {
  "title": "L.L.Bean",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/L.L._Bean_entrance_and_boot.jpg/960px-L.L._Bean_entrance_and_boot.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.85,
  "lng": -70.109,
  "site": "https://www.llbean.com/",
  "about": "L.L.Bean is an American privately held retail company that was founded in 1912 by Leon Leonwood Bean. The company, headquartered in Freeport, Maine (where it was founded), specializes in clothing and outdoor recreation equipment. L.L.Bean sells a variety of hiking, weather, and other utility products.",
  "lang": "en",
  "page": "L.L.Bean"
 },
 "Desert of Maine": {
  "title": "Desert of Maine",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Desert_of_Maine_-_Freeport%2C_ME_-_IMG_8012.JPG/960px-Desert_of_Maine_-_Freeport%2C_ME_-_IMG_8012.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.8575,
  "lng": -70.1561,
  "about": "The Desert of Maine is a natural curiosity and privately owned tourist attraction whose main feature is a 20-acre (8.1 ha) expanse of barren glacial sand in the town of Freeport, Maine, United States. The area was de‑vegetated by poor farming practices in the 19th century. Despite the name, it is not an actual desert due to the location's high annual precipitation.",
  "lang": "en",
  "page": "Desert of Maine"
 },
 "Wolfe's Neck Woods State Park": {
  "title": "Wolfe's Neck Woods State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Wolfe%27s_Neck_Woods_State_Park_21.jpg/960px-Wolfe%27s_Neck_Woods_State_Park_21.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.8258,
  "lng": -70.0856,
  "site": "http://www.maine.gov/cgi-bin/doc/parks/find_one_name.pl?park_id=31",
  "about": "沃尔夫之颈疏林州立公园（英语：Wolfe's Neck Woods State Park）是一个位于缅因州弗里波特东南侧卡斯科湾的州立公园。公园占地244英亩（99公顷），位于一个名叫沃尔夫之颈（Wolfe's Neck）的狭长半岛上，在卡斯科湾和哈拉塞克特河之间延伸。州立公园包括白皮松和铁杉林、盐碱滩河口和岩石海岸。公园由缅因州农业、自然保护和林业部（Maine Department of Agriculture, Conservation and Forestry）管理。",
  "lang": "zh",
  "page": "沃尔夫之颈疏林州立公园"
 },
 "Crescent Beach State Park": {
  "title": "Crescent Beach State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Crescent_Beach_State_Park_Entry_Sign.jpg/960px-Crescent_Beach_State_Park_Entry_Sign.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.5647,
  "lng": -70.2242,
  "site": "https://apps.web.maine.gov/cgi-bin/online/doc/parksearch/details.pl?park_id=4",
  "about": "Crescent Beach State Park is public recreation area on the Atlantic Ocean in Cape Elizabeth, Maine, United States. The state park features a mile-long, crescent-shaped beach for swimming and sunbathing, fishing, sea kayaking, and trails for hiking and cross-country skiing.",
  "lang": "en",
  "page": "Crescent Beach State Park"
 },
 "Old Orchard Beach, Maine": {
  "title": "Old Orchard Beach, Maine",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Old_Orchard_Beach_Pier_%2810535487133%29.jpg/960px-Old_Orchard_Beach_Pier_%2810535487133%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.5175,
  "lng": -70.3775,
  "site": "http://www.oobmaine.com/",
  "about": "旧奥查德比奇（英语：Old Orchard Beach）是一个位于美国缅因州约克县的镇。",
  "lang": "zh",
  "page": "舊奧查德比奇 (緬因州)"
 },
 "Palace Playland": {
  "title": "Palace Playland",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Galaxi_Coaster_%2833514421022%29.jpg/960px-Galaxi_Coaster_%2833514421022%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.5147,
  "lng": -70.3747,
  "site": "http://www.palaceplayland.com/",
  "about": "Palace Playland is a seasonal amusement park located in Old Orchard Beach, Maine. It has operated on the same site since 1902.",
  "lang": "en",
  "page": "Palace Playland"
 },
 "Funtown Splashtown USA": {
  "title": "Funtown Splashtown USA",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Funtown-Splashtown_USA.jpg/960px-Funtown-Splashtown_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.5273,
  "lng": -70.4276,
  "site": "http://www.funtownsplashtownusa.com",
  "about": "Funtown Splashtown USA, often referred to as simply Funtown, is a family-owned amusement park and water park located in Saco, Maine.",
  "lang": "en",
  "page": "Funtown Splashtown USA"
 },
 "Maine Maritime Museum": {
  "title": "Maine Maritime Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Wyoming_June2023-1.jpg/960px-Wyoming_June2023-1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "https://www.mainemaritimemuseum.org/",
  "about": "Maine Maritime Museum, formerly the Bath Marine Museum, offers exhibits about Maine's maritime heritage, culture and the role Maine has played in regional and global maritime activities. Maine Maritime Museum has a large and diverse collection, made up of millions of documents, artifacts and pieces of artwork and includes an extensive research library.",
  "lang": "en",
  "page": "Maine Maritime Museum"
 },
 "Bowdoin College": {
  "title": "Bowdoin College",
  "img": "",
  "lat": 43.9086,
  "lng": -69.9628,
  "site": "https://www.bowdoin.edu/",
  "about": "鲍登学院（英语：Bowdoin College /ˈboʊdɪn/ BOH-din）是位于美国缅因州的一所私立文理学院。在鲍登1794年获特许状成立之时，缅因州仍然是马萨诸塞州的一部分。该学院提供的34门主修专业和36门辅修专业，并拥有与哥伦比亚大学、加州理工学院、达特茅斯学院和缅因大学的联合工程学院项目。\n该学院是新英格兰小学院体育联盟的创始院之一，亦有创办科尔比-贝茨-鲍登联合体育联盟、以及与这两位学校保持图书馆共享关系。鲍登有超过30个大学体育队，学校吉祥物在1913年因纪念罗伯特·皮里而定为北极熊；皮里为第一个成功的远征北极的极地探险家。 在1821年和1921年之间，鲍登同时亦有开办缅因州医学院。\n主鲍登校园位于靠近缅因州卡斯湾和安德罗斯科河。除了其位于不伦瑞克的校园，鲍登还拥有一块在奥尔岛占地118英亩的沿海研究中心和一个在海芬的肯特岛占地200英亩的科学研究基地。 在2019年，学院在《美国新闻与世界报告》（U.S. World and News Report）被评为全美第五的文理学院。",
  "lang": "zh",
  "page": "鲍登学院"
 },
 "The Clam Shack": {
  "title": "The Clam Shack",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/The_Clam_Shack_-_Kennebunk_ME.jpg/960px-The_Clam_Shack_-_Kennebunk_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.3608,
  "lng": -70.4784,
  "about": "The Clam Shack is a seafood restaurant in Kennebunkport, Maine, which serves its food for take-out. It has been in operation since 1968 and serves dishes from New England's cuisine. It is especially known for its lobster rolls. The shack has won accolades from magazines like Gourmet and Travel + Leisure. It is only open from May to October. Many celebrities have been spotted at the restaurant.",
  "lang": "en",
  "page": "The Clam Shack"
 },
 "Walker's Point Estate": {
  "title": "Walker's Point Estate",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Bushhaus1.JPG/960px-Bushhaus1.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.3433,
  "lng": -70.4594,
  "about": "Walker's Point Estate (also known as the Bush compound) is a private family estate and former Summer White House located in Kennebunkport, Maine. The estate has served as the summer retreat of the Bush family for over a century, beginning with George Herbert Walker in the early 1900s. It gained national prominence as the Summer White House during the presidency of George H. W. Bush (1989–1993), commonly called simply Kennebunkport during that period.",
  "lang": "en",
  "page": "Walker's Point Estate"
 },
 "Seashore Trolley Museum": {
  "title": "Seashore Trolley Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Manchester_%26_Nashua_St._Ry._car_38_at_Seashore_Trolley_Museum.jpg/960px-Manchester_%26_Nashua_St._Ry._car_38_at_Seashore_Trolley_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.4091,
  "lng": -70.4894,
  "site": "http://www.trolleymuseum.org",
  "about": "The Seashore Trolley Museum, located in Kennebunkport, Maine, United States, is the world's first and largest museum of mass transit vehicles. While the main focus of the collection is trolley cars (trams), it also includes rapid transit trains, Interurban cars, trolley buses, and motor buses. The Seashore Trolley Museum is owned and operated by the New England Electric Railway Historical Society (NEERHS).",
  "lang": "en",
  "page": "Seashore Trolley Museum"
 },
 "Cape Porpoise, Maine": {
  "title": "Cape Porpoise, Maine",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Goat-island-light.jpg/960px-Goat-island-light.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.3725,
  "lng": -70.4381,
  "about": "鼠海豚号角（英语：Cape Porpoise）是位于美国缅因州约克县的一个非建制地区。",
  "lang": "zh",
  "page": "鼠海豚號角 (緬因州)"
 },
 "Wedding Cake House (Kennebunk, Maine)": {
  "title": "Wedding Cake House (Kennebunk, Maine)",
  "img": "https://upload.wikimedia.org/wikipedia/commons/1/18/Wedding_Cake_House%2C_Kennebunk_Landing%2C_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.3817,
  "lng": -70.5169,
  "site": "https://weddingcakehouse.com/",
  "about": "Once called the \"most photographed house in the state\" of Maine, the Wedding Cake House, known formally as the George W. Bourne House,  is a historic house located at 104 Summer Street in Kennebunk, Maine. The home was built in 1825 by shipbuilder George W. Bourne (1801–1856), who later built a frame barn which he connected to the main house with a carriage house. In 1852, the barn caught fire and the carriage house was demolished to keep the fire from spreading to the house.",
  "lang": "en",
  "page": "Wedding Cake House (Kennebunk, Maine)"
 },
 "Perkins Cove": {
  "title": "Perkins Cove",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Perkins_Cove_2.JPG/960px-Perkins_Cove_2.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.2368,
  "lng": -70.5902,
  "about": "珀金斯科夫（英语：Perkins Cove）是位于美国缅因州约克县的一个非建制地区。",
  "lang": "zh",
  "page": "珀金斯科夫 (緬因州)"
 },
 "Ogunquit Museum of American Art": {
  "title": "Ogunquit Museum of American Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Exterior%2C_Ogunquit_Museum_of_American_Art%2C_Ogunquit_ME.jpg/960px-Exterior%2C_Ogunquit_Museum_of_American_Art%2C_Ogunquit_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.ogunquitmuseum.org",
  "about": "The Ogunquit Museum of American Art (OMAA) is an art museum located in Ogunquit, Maine. The Museum officially opened in 1953 and was founded by Lost Generation artist Henry Strater. Situated near Perkins Cove, the Museum and its three acres of sculpture gardens overlook Narrow Cove with views directly over the Atlantic Ocean. OMAA houses a permanent collection of over 3,000 paintings, sculptures, drawings, prints, and photographs spanning from the late 1800s to the present.",
  "lang": "en",
  "page": "Ogunquit Museum of American Art"
 },
 "Cape Neddick Light": {
  "title": "Cape Neddick Light",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Cape_Neddick_Light_-_Nubble_Light.jpg/960px-Cape_Neddick_Light_-_Nubble_Light.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.1652,
  "lng": -70.5911,
  "about": "The Cape Neddick Light is a lighthouse in Cape Neddick, York, Maine. In 1874 Congress appropriated $15,000 to build a light station at the \"Nubble\" and in 1879 construction began. Cape Neddick Light Station was dedicated by the U.S. Lighthouse Service and put into use in 1879. It is still in use today.\nPlans had been in the works to build a lighthouse on the site since 1837. The tower is lined with brick and sheathed with cast iron.",
  "lang": "en",
  "page": "Cape Neddick Light"
 },
 "Old York Gaol": {
  "title": "Old York Gaol",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/The_Old_York_Gaol%2C_York%2C_Maine.jpg/960px-The_Old_York_Gaol%2C_York%2C_Maine.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.1437,
  "lng": -70.6517,
  "about": "The Old York Gaol is a former colonial prison at Lindsay Road and Main Street (United States Route 1A) in York, Maine.  Its oldest portion dating to about 1720, it is one of the oldest prison buildings in the United States, and one of the oldest public buildings in the state of Maine.  It was designated a National Historic Landmark in 1968.  It is owned by the Museums of Old York and is open for tours between May and October.",
  "lang": "en",
  "page": "Old York Gaol"
 },
 "Stonewall Kitchen": {
  "title": "Stonewall Kitchen",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Stonewall_Kitchen%2C_York_ME.jpg/960px-Stonewall_Kitchen%2C_York_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.1547,
  "lng": -70.6572,
  "about": "Stonewall Kitchen is a specialty food producer based in York, Maine, United States. The company was founded as a homemade products stall at a local farmers market in 1991 and today sells in 42 countries. They make items such as jam, chutney, jellies, grill sauce, cooking oil and mustard.\nOn March 14, 2022, the company was acquired by TA Associates.",
  "lang": "en",
  "page": "Stonewall Kitchen"
 },
 "Mount Agamenticus": {
  "title": "Mount Agamenticus",
  "img": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Snadoun_Hill.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.2231,
  "lng": -70.692,
  "about": "Mount Agamenticus is a 692 ft (211 m) high monadnock in the town of York, Maine.  The area surrounding the summit is a park reservation which provides habitat for wildlife and a venue for recreation. The greater Agamenticus region covers nearly 30,000 acres (12,000 ha) in the southern Maine towns of Eliot, Ogunquit, South Berwick, Wells and York.\n\nThough under 700 ft (210 m) high, Mount Agamenticus was historically a noted landmark for sailors.",
  "lang": "en",
  "page": "Mount Agamenticus"
 },
 "Winterthur Museum, Garden and Library": {
  "title": "Winterthur Museum, Garden and Library",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Winterthur_Museum_Building_Wide_Angle_2969px.jpg/960px-Winterthur_Museum_Building_Wide_Angle_2969px.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.8058,
  "lng": -75.6008,
  "site": "https://www.winterthur.org/",
  "about": "Winterthur Museum, Garden and Library is an American estate and museum in Winterthur, Delaware. Winterthur houses one of the richest collections of Americana in the United States. The museum and estate were the home of Henry Francis du Pont (1880–1969), Winterthur's founder and a prominent antiques collector and horticulturist. Part of the natural area is old-growth forest and recognized by the Old-Growth Forest Network.",
  "lang": "en",
  "page": "Winterthur Museum, Garden and Library"
 },
 "Hagley Museum and Library": {
  "title": "Hagley Museum and Library",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Hagley_museum.JPG/960px-Hagley_museum.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.7806,
  "lng": -75.575,
  "site": "http://www.hagley.org/",
  "about": "The Hagley Museum and Library is a nonprofit educational institution in unincorporated New Castle County, Delaware, United States, near Wilmington. Covering more than 235 acres (95 ha) along the banks of the Brandywine Creek, the museum and grounds include the first du Pont family home and garden in the United States, the powder yards, and a 19th-century machine shop.",
  "lang": "en",
  "page": "Hagley Museum and Library"
 },
 "Nemours Estate": {
  "title": "Nemours Estate",
  "img": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Nemours_Mansion.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.7766,
  "lng": -75.558,
  "about": "The Nemours Estate is a 200-acre (81 ha) country estate with jardin à la française formal gardens and a French neoclassical mansion in Wilmington, Delaware, United States. Built to resemble a French château, its 105 rooms on four floors occupy nearly 47,000 sq ft (4,400 m2). It shares the grounds at 1600 Rockland Road with the Nemours Children's Hospital, Delaware, and both are owned by the Nemours Foundation.",
  "lang": "en",
  "page": "Nemours Estate"
 },
 "New Castle, Delaware": {
  "title": "New Castle, Delaware",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/New_Castle_Court_House_Museum.jpg/960px-New_Castle_Court_House_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.6619,
  "lng": -75.5664,
  "site": "http://newcastlecity.delaware.gov",
  "about": "纽卡斯尔（英语：New Castle）是美国特拉华州的一座城市，位于特拉华河注入特拉华湾处，面积8.3平方公里。根据2000年美国人口普查，共有4,862人，其中白人占77.48%、非裔美国人占20.20%。",
  "lang": "zh",
  "page": "纽卡斯尔 (特拉华州)"
 },
 "Brandywine Zoo": {
  "title": "Brandywine Zoo",
  "img": "",
  "lat": 39.7555,
  "lng": -75.5487,
  "site": "http://www.brandywinezoo.org",
  "about": "Brandywine Zoo is a small 4.7-acre (1.9 ha) zoo that opened in 1905 in Brandywine Park in Wilmington, Delaware, United States. It is located on the banks of the Brandywine River. The zoo is managed by the Delaware Division of Parks and Recreation and supported by the Delaware Zoological Society. It is usually open every day, 10AM – 4PM, weather permitting.\nThe Brandywine Zoo has been a member of the Association of Zoos and Aquariums (AZA) since 1981.",
  "lang": "en",
  "page": "Brandywine Zoo"
 },
 "Christiana Mall": {
  "title": "Christiana Mall",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Christiana_Mall_food_court_entrance.jpg/960px-Christiana_Mall_food_court_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.6786,
  "lng": -75.6528,
  "site": "http://christianamall.com/",
  "about": "Christiana Mall is a shopping mall located in Christiana, Delaware between the cities of Newark and Wilmington. The one-level, enclosed super-regional mall is situated at the intersection of Interstate 95 (exit 4A) and Delaware Route 1/Delaware Route 7 (DE 1 exit 164) near the center of the Northeast megalopolis.\nChristiana Mall has three anchor stores - Macy's, JCPenney, and Target - along with Barnes & Noble as a junior anchor and Cabela's and Cinemark Theatres as outparcels.",
  "lang": "en",
  "page": "Christiana Mall"
 },
 "Funland, Rehoboth Beach": {
  "title": "Funland, Rehoboth Beach",
  "img": "",
  "lat": 38.7148,
  "lng": -75.0762,
  "site": "https://funlandrehoboth.com/",
  "about": "Funland is a small family owned amusement park in Rehoboth Beach, Delaware. It has 18 rides, as well as midway games, and an arcade. It is located right off the Rehoboth Beach boardwalk. The park opened in 1939 as the Rehoboth Beach Sports Center. It was purchased by the Fasnacht family in 1962, and was renamed Funland. Today, it is still owned and operated by the Fasnacht family. Funland still has some rides that were there when it was purchased. The two oldest rides are The Boats and The Fire Engines.",
  "lang": "en",
  "page": "Funland, Rehoboth Beach"
 },
 "Cape Henlopen State Park": {
  "title": "Cape Henlopen State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Cape_Henlopen_State_Park_beach_looking_north_July_2022.jpeg/960px-Cape_Henlopen_State_Park_beach_looking_north_July_2022.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8032,
  "lng": -75.0946,
  "site": "https://www.destateparks.com/park/cape-henlopen/",
  "about": "Cape Henlopen State Park is a Delaware state park on 5,450 acres (2,210 ha) on Cape Henlopen in Sussex County, Delaware, United States. William Penn made the beaches of Cape Henlopen one of the first public lands established in what has become the United States in 1682 with the declaration that Cape Henlopen would be for \"the usage of the citizens of Lewes and Sussex County.\" Cape Henlopen State Park has a 24-hour and year-round fishing pier as well as campgrounds.",
  "lang": "en",
  "page": "Cape Henlopen State Park"
 },
 "Lewes, Delaware": {
  "title": "Lewes, Delaware",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Second_Street_in_downtown_Lewes%2C_Delaware.jpg/960px-Second_Street_in_downtown_Lewes%2C_Delaware.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.7744,
  "lng": -75.1394,
  "site": "http://www.ci.lewes.de.us/",
  "about": "刘易斯（英语：Lewes），是美国特拉华州苏塞克斯县的一个城市，东临特拉华湾。面积为11.1平方公里。根据2010年美国人口普查，人口共有2,747人。\n1631年6月3日由荷兰人建立，是新尼德兰的一部分，时称Zwaanendael（天鹅谷）。",
  "lang": "zh",
  "page": "刘易斯 (特拉华州)"
 },
 "Bethany Beach, Delaware": {
  "title": "Bethany Beach, Delaware",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Bethany_Beach.JPG/960px-Bethany_Beach.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.5394,
  "lng": -75.0553,
  "site": "http://www.townofbethanybeach.com",
  "about": "贝瑟尼滩（英语：Bethany Beach）是美国德拉瓦州苏塞克斯县（Sussex）下属的一座城镇，面积为3.01平方公里，其中2.97平方公里为陆地，0.04平方公里为水域。2011年的数据显示该地有人口1,077人。论人口在本州排行第30。",
  "lang": "zh",
  "page": "貝瑟尼灘"
 },
 "Air Mobility Command Museum": {
  "title": "Air Mobility Command Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/AMCMuseum_Aerial.JPG/960px-AMCMuseum_Aerial.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.1187,
  "lng": -75.4566,
  "site": "http://amcmuseum.org",
  "about": "The Air Mobility Command Museum is a military aviation museum located at Dover Air Force Base in Dover, Delaware, dedicated to the history of the Air Transport Command, Military Air Transport Service, Military Airlift Command and Air Mobility Command.",
  "lang": "en",
  "page": "Air Mobility Command Museum"
 },
 "Inner Harbor": {
  "title": "Inner Harbor",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Inner_Harbor_2020.jpg/960px-Inner_Harbor_2020.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2833,
  "lng": -76.61,
  "about": "内港（英语：Inner Harbor），是美国马利兰州巴尔的摩的一处具历史意义的海港，亦是该市的观光点和地标。它于2009年被城市土地研究所评为“全球后工业时期滨水区重建的典范”。",
  "lang": "zh",
  "page": "內港 (巴爾的摩)"
 },
 "National Aquarium (Baltimore)": {
  "title": "National Aquarium (Baltimore)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/National_Aquarium_Night_Aerial_2022.jpg/960px-National_Aquarium_Night_Aerial_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2844,
  "lng": -76.6069,
  "site": "http://www.aqua.org",
  "about": "国家水族馆巴尔的摩分馆（National Aquarium in Baltimore）是一座公立水族馆，位于美国马里兰州巴尔的摩内港地区东普拉特街501号。建于1981年。水族馆有每年160万人光临水族馆，馆内有560种物种，10,500只动物。水族馆特色包括海豚表演、屋顶的热带雨林、和中央光芒水池，和多层鲨鱼水箱。2005年， 水族馆是马里兰州最大旅游胜地。",
  "lang": "zh",
  "page": "国家水族馆巴尔的摩分馆"
 },
 "Fort McHenry": {
  "title": "Fort McHenry",
  "img": "https://upload.wikimedia.org/wikipedia/commons/b/b7/FortMcHenryAerialView.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.2633,
  "lng": -76.58,
  "site": "http://www.nps.gov/fomc",
  "about": "麦克亨利堡国家纪念地及历史圣地（英语：Fort McHenry National Monument and Historic Shrine）是位于美国马里兰州巴尔的摩的一座沿海星形要塞，以在1812年战争中发挥重大作用而闻名。1814年，英国皇家海军从切萨皮克湾袭击巴尔的摩港，但美国凭借该堡垒成功防御巴尔的摩。该堡垒最初建于1798年，在一战和二战期间一度由海岸警卫队使用。1939年，该建筑被列入国家纪念地。1814年，律师弗朗西斯·斯科特·基在目睹了英军炮击麦克亨利堡后创作了《保卫麦克亨利堡》（Defence of Fort M'Henry），成为美国国歌《星条旗》歌词。",
  "lang": "zh",
  "page": "麥克亨利堡"
 },
 "Maryland Science Center": {
  "title": "Maryland Science Center",
  "img": "https://upload.wikimedia.org/wikipedia/commons/2/23/Maryland_Science_Center_logo_2026.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.2814,
  "lng": -76.6119,
  "site": "http://www.marylandsciencecenter.org",
  "about": "The Maryland Science Center (MSC), located in Baltimore's Inner Harbor, opened to the public in 1976. It includes three levels of exhibits, a planetarium, and an observatory. It was one of the original structures that drove the revitalization of the Baltimore Inner Harbor from its industrial roots to a thriving downtown destination. In 1987, an IMAX theater was added, but the museum continued to show its age as the end of the 20th century approached.",
  "lang": "en",
  "page": "Maryland Science Center"
 },
 "Historic Ships in Baltimore": {
  "title": "Historic Ships in Baltimore",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/USS_Constellation_Inner_Harbor.JPG/960px-USS_Constellation_Inner_Harbor.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2861,
  "lng": -76.6124,
  "site": "http://www.historicships.org",
  "about": "Historic Ships in Baltimore, created as a result of the merger of the USS Constellation Museum and the Baltimore Maritime Museum, is a maritime museum located in the  Inner Harbor of Baltimore, Maryland in the United States.",
  "lang": "en",
  "page": "Historic Ships in Baltimore"
 },
 "Port Discovery (museum)": {
  "title": "Port Discovery (museum)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Port-Discovery_0083.jpg/960px-Port-Discovery_0083.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2889,
  "lng": -76.6064,
  "site": "http://www.portdiscovery.org/",
  "about": "Port Discovery Children's Museum is a non-profit institution located in the historic Wholesale Fish Market building in Baltimore's Inner Harbor. It has 80,000 square feet (7,400 m2) and three floors of exhibits and programs designed to be interactive and educational. It receives more than 265,000 visitors annually. The museum's focus is on children ages birth through 10 and their caregivers.",
  "lang": "en",
  "page": "Port Discovery (museum)"
 },
 "Fells Point": {
  "title": "Fells Point",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Fell%27s_Point_Aerial_2022.jpg/960px-Fell%27s_Point_Aerial_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2831,
  "lng": -76.5928,
  "about": "Fells Point is a historic waterfront neighborhood in southeastern Baltimore, Maryland, established around 1763 along the north shore of the Baltimore Harbor and the Northwest Branch of the Patapsco River. Located 1.5 miles east of Baltimore's downtown central business district, Fells Point is known for its maritime history and character.\nThe neighborhood has numerous antique, music, and other stores, restaurants, coffee bars, a municipal markethouse with individual stalls, and over 120 pubs.",
  "lang": "en",
  "page": "Fells Point"
 },
 "National Museum of Railroad History & Innovation": {
  "title": "National Museum of Railroad History & Innovation",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/B%26O_Mount_Clare_Station_%28Baltimore%29.jpg/960px-B%26O_Mount_Clare_Station_%28Baltimore%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2854,
  "lng": -76.6324,
  "site": "http://www.borail.org/",
  "about": "The National Museum of Railroad History & Innovation (formerly and still often referred to as the B&O Railroad Museum) is a museum and historic railway station exhibiting historic railroad equipment in Baltimore, Maryland. The Baltimore and Ohio Railroad (B&O) company originally opened the museum on July 4, 1953, with the name of the Baltimore & Ohio Transportation Museum.",
  "lang": "en",
  "page": "National Museum of Railroad History & Innovation"
 },
 "George Peabody Library": {
  "title": "George Peabody Library",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/George-peabody-library.jpg/960px-George-peabody-library.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2974,
  "lng": -76.615,
  "site": "https://www.library.jhu.edu/library-hours/george-peabody-library/",
  "about": "乔治皮博迪图书馆位于巴尔的摩约翰·霍普金斯大学内，因其宽广的空间又被称为书本大教堂。",
  "lang": "zh",
  "page": "喬治皮博迪圖書館"
 },
 "Washington Monument (Baltimore)": {
  "title": "Washington Monument (Baltimore)",
  "img": "https://upload.wikimedia.org/wikipedia/commons/0/07/Washington_Monument_%28Baltimore%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.2976,
  "lng": -76.6157,
  "about": "华盛顿纪念碑（Washington Monument）位于美国马里兰州巴尔的摩市中心以北的弗农山-贝尔维迪尔街区（Mount Vernon-Belvedere），弗农山广场（Mount Vernon Place）和华盛顿广场 （Washington Place）十字中心的城市广场。这是第一个纪念乔治·华盛顿 (1732–1799)的重要纪念碑，用白色大理石建造，高178英尺8英寸（54.46米）。",
  "lang": "zh",
  "page": "华盛顿纪念碑 (巴尔的摩)"
 },
 "Walters Art Museum": {
  "title": "Walters Art Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Walters-museum-building_1.jpg/960px-Walters-museum-building_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2964,
  "lng": -76.6165,
  "site": "https://thewalters.org/",
  "about": "The Walters Art Museum is a public art museum located in the Mount Vernon neighborhood of Baltimore, Maryland. Founded and opened in 1934, it holds collections from the mid-19th century that were  amassed substantially by major American art and sculpture collectors, including William Thompson Walters and his son Henry Walters.",
  "lang": "en",
  "page": "Walters Art Museum"
 },
 "Baltimore Museum of Art": {
  "title": "Baltimore Museum of Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Baltimore_Museum_of_Art_%281929%3B_John_Russell_Pope%2C_architect%29%2C_10_Art_Museum_Drive%2C_Baltimore%2C_MD_21218_%2840330853244%29.jpg/960px-Baltimore_Museum_of_Art_%281929%3B_John_Russell_Pope%2C_architect%29%2C_10_Art_Museum_Drive%2C_Baltimore%2C_MD_21218_%2840330853244%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.3261,
  "lng": -76.6192,
  "site": "https://artbma.org",
  "about": "The Baltimore Museum of Art (BMA) is an art museum in Baltimore, Maryland, United States. Founded in 1914, the BMA's collection of 95,000 objects encompasses more than 1,000 works by Henri Matisse anchored by the Cone Collection of modern art, as well as one of the nation's finest holdings of prints, drawings, and photographs.",
  "lang": "en",
  "page": "Baltimore Museum of Art"
 },
 "Johns Hopkins University": {
  "title": "Johns Hopkins University",
  "img": "",
  "lat": 39.3289,
  "lng": -76.6203,
  "site": "https://jhu.edu",
  "about": "约翰斯·霍普金斯大学（英语：The Johns Hopkins University），简称霍普金斯（英语：Johns Hopkins、Hopkins或JHU），是一所主校区位于美国马里兰州巴尔的摩的研究型私立大学，1876年依据富商和慈善家约翰斯·霍普金斯的遗嘱用其遗产建立。约翰斯·霍普金斯大学附设10个学院及主要分支机构，并在美国马里兰州、华府、意大利和中国设有校区或国际中心。\n约翰斯·霍普金斯大学采用德国古老的海德堡大学研究所的概念，被认为是美国第一所研究型大学，是美洲大学协会的12个创始会员之一。它的成功引发了美国其它大学向研究型大学转型。美国国家科学基金会连续31年将该校列为全美科研经费开支最高的大学。约翰斯·霍普金斯大学在医学、公共卫生、生物学、统计学、历史学与国际关系等相关学术领域闻名世界，也是哈勃空间望远镜和詹姆斯·韦伯空间望远镜的地面控制中心所在地。\n截至2020年4月，共有39名校友、教职工及研究人员获诺贝尔奖。",
  "lang": "zh",
  "page": "约翰斯·霍普金斯大学"
 },
 "The Maryland Zoo in Baltimore": {
  "title": "The Maryland Zoo in Baltimore",
  "img": "https://upload.wikimedia.org/wikipedia/commons/5/5f/PXL_20221023_141059445.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.3233,
  "lng": -76.6494,
  "site": "http://www.marylandzoo.org",
  "about": "巴尔的摩动物园（英语：The Maryland Zoo in Baltimore，旧称：The Baltimore Zoo）位在美国马里兰州巴尔的摩的德鲁伊山公园（Druid Hill Park），拥有超过两千只动物，为动物园与水族馆协会（Association of Zoos and Aquariums (AZA)）的成员。",
  "lang": "zh",
  "page": "巴爾的摩動物園"
 },
 "Oriole Park at Camden Yards": {
  "title": "Oriole Park at Camden Yards",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/OrioleParkatCamdenYardsSummer2025.jpg/960px-OrioleParkatCamdenYardsSummer2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2839,
  "lng": -76.6217,
  "site": "https://www.mlb.com/orioles/ballpark",
  "about": "金莺球场（英语：Oriole Park）是一座位于美国马里兰州巴尔的摩的棒球场，1992年4月6日正式成为美国职棒大联盟巴尔的摩金莺（Baltimore Orioles）的主场。",
  "lang": "zh",
  "page": "金鶯公園"
 },
 "American Visionary Art Museum": {
  "title": "American Visionary Art Museum",
  "img": "https://upload.wikimedia.org/wikipedia/commons/0/02/American_Visionary_Arts_Museum%2C_Baltimore_%28ca._2005%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.2803,
  "lng": -76.6069,
  "site": "http://www.avam.org",
  "about": "The American Visionary Art Museum (AVAM) is an art museum located in Baltimore, Maryland's Federal Hill neighborhood at 800 Key Highway. The museum specializes in the preservation and display of outsider art (also known as \"intuitive art,\" \"raw art,\" or \"art brut\"). The city agreed to give the museum a piece of land on the south shore of the Inner Harbor under the condition that its organizers would clean up residual pollution from a copper paint factory and a whiskey warehouse that formerly occupied the site.",
  "lang": "en",
  "page": "American Visionary Art Museum"
 },
 "Federal Hill Park": {
  "title": "Federal Hill Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Federal_Hill_Park.jpg/960px-Federal_Hill_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2798,
  "lng": -76.6086,
  "about": "Federal Hill Park is a 10.3 acres park located in Baltimore, Maryland, on the south shore of the city's Inner Harbor. The park is a signature Baltimore landmark and offers visitors prominent views of the city, which is often photographed from the park, looking north to the downtown skyline of skyscrapers, across the Inner Harbor of the Northwest Branch of the Patapsco River / Baltimore Harbor. The Federal Hill neighborhood surrounds the park, to the west and south, and is named for the prominent hill.",
  "lang": "en",
  "page": "Federal Hill Park"
 },
 "Lexington Market": {
  "title": "Lexington Market",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Lexington_Market%2C_West_Side_Walking_Tour_%285375036993%29.jpg/960px-Lexington_Market%2C_West_Side_Walking_Tour_%285375036993%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2919,
  "lng": -76.6218,
  "site": "http://www.lexingtonmarket.com",
  "about": "Lexington Market (originally, Western Precincts Market) is a historic market in Downtown Baltimore, Maryland. Established in 1782, the market is now housed in a 60,000-square-foot market shed building completed in 2022 that is home to 50 merchants and kiosks. Lexington Market is located near the Baltimore Light Rail and Baltimore Metro Subway stops of the same name, about six blocks north of Oriole Park at Camden Yards.",
  "lang": "en",
  "page": "Lexington Market"
 },
 "Westminster Hall and Burying Ground": {
  "title": "Westminster Hall and Burying Ground",
  "img": "https://upload.wikimedia.org/wikipedia/commons/f/fb/WestminsterChurch1857.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.29,
  "lng": -76.6239,
  "site": "https://www.westminsterhall.org/",
  "about": "Westminster Hall and Burying Ground is a graveyard and former church located at 519 West Fayette Street (at North Greene Street) in Baltimore, Maryland, United States. It is currently part of the grounds of the University of Maryland's School of Law. It occupies the southeast corner of West Fayette and North Greene Street on the west side of downtown Baltimore. It sits across from the Baltimore VA hospital and is the burial site of Edgar Allan Poe (1809–1849) and several politicians and military officials.",
  "lang": "en",
  "page": "Westminster Hall and Burying Ground"
 },
 "Arundel Mills": {
  "title": "Arundel Mills",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Arundel_Mills_Interior.jpg/960px-Arundel_Mills_Interior.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.1583,
  "lng": -76.7248,
  "site": "http://www.simon.com/mall/arundel-mills",
  "about": "Arundel Mills is a super-regional outlet mall in Hanover, Maryland, United States. It is managed by Simon Property Group, which owns 59.3% of the mall. The remaining shares are owned by the KanAm Group. With 1,930,820 square feet (179,379 m2) of gross leasable area (GLA), it is the largest shopping mall in Maryland.",
  "lang": "en",
  "page": "Arundel Mills"
 },
 "National Cryptologic Museum": {
  "title": "National Cryptologic Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/NCM_Sign-crop2.jpg/960px-NCM_Sign-crop2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.1148,
  "lng": -76.7748,
  "site": "https://museum.nsa.gov/",
  "about": "The National Cryptologic Museum (NCM) is an American museum of cryptologic history that is affiliated with the National Security Agency (NSA).  The first public museum in the U.S. Intelligence Community, NCM is located in the former Colony Seven Motel, just two blocks from the NSA headquarters at Fort George G. Meade in Maryland. The motel was purchased, creating a buffer zone between the high security main buildings of the NSA and an adjacent highway.",
  "lang": "en",
  "page": "National Cryptologic Museum"
 },
 "United States Naval Academy": {
  "title": "United States Naval Academy",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Logo_of_the_United_States_Naval_Academy.svg/960px-Logo_of_the_United_States_Naval_Academy.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9828,
  "lng": -76.4851,
  "site": "http://www.usna.edu",
  "about": "美国海军学院（英文：United States Naval Academy；缩写：USNA），又称美国海军军官学校、安纳波利斯海军学院，是美国海军和美国海军陆战队的军官基础本科教育学校，位于马里兰州的安那波利斯。\n学院的格言是“ex scientia tridens”，字面上来翻译这句拉丁文的意思是“知识铸造三叉戟”；“三叉戟”是希腊神话－海神波赛顿的武器，是海军力量的标志；因此，意译这句话的意思是“制海权来自于知识”。学院也使用海军“荣誉、勇气和奉献”以及“卓越但不高傲”等格言。",
  "lang": "zh",
  "page": "美国海军学院"
 },
 "Colonial Annapolis Historic District": {
  "title": "Colonial Annapolis Historic District",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Shiplap_House_Jul_09.JPG/960px-Shiplap_House_Jul_09.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9781,
  "lng": -76.4914,
  "about": "The Colonial Annapolis Historic District is a historic district in the City of Annapolis, the state capital of Maryland, that was designated a National Historic Landmark District in 1965 and was geographically further expanded in 1984.",
  "lang": "en",
  "page": "Colonial Annapolis Historic District"
 },
 "Maryland State House": {
  "title": "Maryland State House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Maryland_State_House_from_College_Ave.JPG/960px-Maryland_State_House_from_College_Ave.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9789,
  "lng": -76.4911,
  "site": "http://www.msa.md.gov/msa/mdstatehouse/html/visitor.html",
  "about": "马里兰州议会大厦（英语：Maryland State House）位于美国马里兰州首府安那波利斯。这栋建筑物是全美连续作为议会大厦中历史最长久的一栋，可追溯到1772年，是马里兰州议会，以及马里兰州州长和副州长的办公室的所在地。其木制圆顶亦是全美最大且未使用一个钉子的穹顶。现存的建筑物于1968年被列为美国国家历史地标之一。这是在同一地点上的第三座州议会大厦。\n自1783年11月26日至1784年6月3日之间，安纳波利斯是美国的首府所在处。邦联议会本来打算永远的定都于安纳波利斯，但在后来才改至华盛顿特区。\n在1783年12月23日时，乔治·华盛顿在马里兰州议会参议院内光荣的辞去他美国大陆军队总指挥官的职位，而结束美国独立战争的巴黎条约 (1783年)也是在此处由当时的国会于1784年1月14日正式通过。\n马里兰州议会大厦是在1772年开始建造，但是因为革命战争的关系，一直拖到1779年才完工。它是由乔瑟夫·安德森所设计的，其巨大的圆顶上有着依照避雷针的发明者本杰明·富兰克林的原本设计所造的避雷针。\n州议会大厦是由州议会信托基金会所管理，这是一个于1969年创立的基金会，其主要管理者为前任马里兰州副州长Michael S.",
  "lang": "zh",
  "page": "馬里蘭州議會大廈"
 },
 "Chesapeake Bay Maritime Museum": {
  "title": "Chesapeake Bay Maritime Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/en/thumb/6/62/HooperStraitLighthouse.jpg/960px-HooperStraitLighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.7873,
  "lng": -76.2202,
  "site": "http://www.cbmm.org/",
  "about": "The Chesapeake Bay Maritime Museum is located in St. \nMichaels, Maryland, United States and is home to a collection of Chesapeake Bay artifacts, exhibitions, and vessels. This 18-acre (73,000 m2) interactive museum was founded in 1965 on Navy Point, once a site of seafood packing houses, docks, and work boats. Today, the museum houses the world's largest collection of Chesapeake Bay boats and provides interactive exhibits in and around the 35 buildings which dot the campus.",
  "lang": "en",
  "page": "Chesapeake Bay Maritime Museum"
 },
 "Sandy Point State Park": {
  "title": "Sandy Point State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Sandy_Point_from_Bay_Bridge.jpg/960px-Sandy_Point_from_Bay_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.0114,
  "lng": -76.3942,
  "site": "http://dnr.maryland.gov/publiclands/Pages/southern/sandypoint.aspx",
  "about": "Sandy Point State Park is a Maryland state park on the Chesapeake Bay, located at the western end of the Chesapeake Bay Bridge in Anne Arundel County, Maryland. The park is known for the popularity of its swimming beach, with annual attendance exceeding one million visitors. The park grounds include the Sandy Point Farmhouse, which is listed on the National Register of Historic Places. The historic Sandy Point Shoal Lighthouse stands in about five feet of water some 1,000 yards (910 m) east of the park's beach.",
  "lang": "en",
  "page": "Sandy Point State Park"
 },
 "Trimper's Rides": {
  "title": "Trimper's Rides",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Ocean_City_MD_Boardwalk_August_2009_2.jpg/960px-Ocean_City_MD_Boardwalk_August_2009_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.3267,
  "lng": -75.088,
  "site": "http://www.trimpersrides.com/",
  "about": "Trimper Rides Of Ocean City is an amusement park located near the inlet at South First Street and the boardwalk in Ocean City, Maryland, United States. It was founded in 1893 as The Windsor Resort. It is located at the south end of the boardwalk and consists of three outdoor lots and an indoor section.",
  "lang": "en",
  "page": "Trimper's Rides"
 },
 "Assateague Island National Seashore": {
  "title": "Assateague Island National Seashore",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Assateague_Island%2C_MD-04_%287001453353%29.jpg/960px-Assateague_Island%2C_MD-04_%287001453353%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.0833,
  "lng": -75.2083,
  "site": "https://www.nps.gov/asis/index.htm",
  "about": "Assateague Island National Seashore is a unit of the National Park Service system of the U.S. Department of the Interior. Located on the East Coast along the Atlantic Ocean in Maryland and Virginia, Assateague Island is the largest natural barrier island ecosystem in the Middle Atlantic states region that remains predominantly unaffected by human development.",
  "lang": "en",
  "page": "Assateague Island National Seashore"
 },
 "Jolly Roger Amusement Park": {
  "title": "Jolly Roger Amusement Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Oceancitymd_inlet.JPG/960px-Oceancitymd_inlet.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.3599,
  "lng": -75.0765,
  "site": "http://jollyrogerpark.com/ocean-city-amusement-parks/Jolly-Roger-at-the-Pier",
  "about": "Jolly Roger Amusement Park is an amusement park located in Ocean City, Maryland. The park features two locations in Ocean City: one at the pier on the Ocean City boardwalk and one further uptown at 30th Street. Both locations feature numerous thrill rides, including a looping roller coaster at the pier, bumper cars, a ferris wheel, a carousel, and kiddie rides, among others. The parks also contain typical carnival-like games and eateries.",
  "lang": "en",
  "page": "Jolly Roger Amusement Park"
 },
 "Berlin, Maryland": {
  "title": "Berlin, Maryland",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Berlin%2C_MD.jpg/960px-Berlin%2C_MD.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.3333,
  "lng": -75.2167,
  "site": "http://www.townofberlinmd.com/",
  "about": "柏林（英语：Berlin）是一个位于美国马里兰州伍斯特县的市镇。",
  "lang": "zh",
  "page": "柏林 (馬里蘭州)"
 },
 "Ocean City Life-Saving Station": {
  "title": "Ocean City Life-Saving Station",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Ocean_City_Life_Saving_Station_MD2.jpg/960px-Ocean_City_Life_Saving_Station_MD2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.3256,
  "lng": -75.0881,
  "site": "https://www.ocmuseum.org/",
  "about": "The  Ocean City Life-Saving Station is located on the Boardwalk at the Inlet, Ocean City, Maryland, United States.  The Ocean City Life-Saving Station was built in 1891 and was originally located at Caroline Street on the boardwalk until it moved to its current location in 1977. It currently serves as the Ocean City Life-Saving Station Museum since 1978.",
  "lang": "en",
  "page": "Ocean City Life-Saving Station"
 },
 "Frederick Historic District": {
  "title": "Frederick Historic District",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Trinity_Chapel_spire_Frederick_MD1.jpg/960px-Trinity_Chapel_spire_Frederick_MD1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.4147,
  "lng": -77.4119,
  "about": "The Frederick Historic District  is a national historic district in Frederick, Maryland. The district encompasses the core of the city and contains a variety of  residential, commercial, ecclesiastical, and industrial buildings dating from the late 18th century to 1941.",
  "lang": "en",
  "page": "Frederick Historic District"
 },
 "Antietam National Battlefield": {
  "title": "Antietam National Battlefield",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Antietam_Bloody_Lane.JPG/960px-Antietam_Bloody_Lane.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.4703,
  "lng": -77.7381,
  "site": "https://www.nps.gov/anti/index.htm",
  "about": "Antietam National Battlefield is a National Park Service-protected area along Antietam Creek in Sharpsburg, Washington County, northwestern Maryland. It commemorates the American Civil War Battle of Antietam that occurred on September 17, 1862.\nThe area, situated on fields among the Appalachian foothills near the Potomac River, features the battlefield site and visitor center, a national military cemetery, stone arch Burnside's Bridge, and a field hospital museum.",
  "lang": "en",
  "page": "Antietam National Battlefield"
 },
 "National Museum of Civil War Medicine": {
  "title": "National Museum of Civil War Medicine",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/National_Museum_of_Civil_War_Medicine_front_doors_after_logo_change.jpg/960px-National_Museum_of_Civil_War_Medicine_front_doors_after_logo_change.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.civilwarmed.org/",
  "about": "The National Museum of Civil War Medicine is a U.S. historic education institution located in Frederick, Maryland. Its focus involves the medical, surgical and nursing practices during the American Civil War (1861–1865).",
  "lang": "en",
  "page": "National Museum of Civil War Medicine"
 },
 "Cunningham Falls State Park": {
  "title": "Cunningham Falls State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Cunningham_Falls_State_Park_-_lower_falls_-_4.JPG/960px-Cunningham_Falls_State_Park_-_lower_falls_-_4.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.6314,
  "lng": -77.4711,
  "site": "http://dnr.maryland.gov/publiclands/pages/western/cunningham.aspx",
  "about": "Cunningham Falls State Park is a Maryland state park located west of Thurmont, Maryland, in the United States. The state park is the home of Cunningham Falls, the largest cascading waterfall in Maryland, a 43-acre (17 ha) man-made lake, and the remains of a historic iron furnace. The park is one of several protected areas occupying 50-mile-long Catoctin Mountain; it is bordered on its north by Catoctin Mountain Park and on its south by Frederick Municipal Forest.",
  "lang": "en",
  "page": "Cunningham Falls State Park"
 },
 "Catoctin Wildlife Preserve and Zoo": {
  "title": "Catoctin Wildlife Preserve and Zoo",
  "img": "",
  "lat": 39.5906,
  "lng": -77.4307,
  "site": "http://www.cwpzoo.com/",
  "about": "The Catoctin Wildlife Preserve is a 100-acre (40 ha) zoo and wildlife preserve (25 acres (10 ha) are accessible to the public) located on Maryland Route 806 in Thurmont, Maryland, United States.\nThe preserve features safari truck rides that let visitors touch and feed large herbivores in a wooded setting.",
  "lang": "en",
  "page": "Catoctin Wildlife Preserve and Zoo"
 },
 "Capital Wheel": {
  "title": "Capital Wheel",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Capital_Wheel_at_National_Harbor%2C_Maryland%2C_USA.jpg/960px-Capital_Wheel_at_National_Harbor%2C_Maryland%2C_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.7856,
  "lng": -77.0192,
  "site": "http://www.thecapitalwheel.com/",
  "about": "The Capital Wheel is a Ferris wheel at National Harbor, Maryland, just outside Washington, D.C., in the United States. It opened on May 23, 2014.\n\nThe wheel was conceived by National Harbor developer Milton Peterson and inspired by the Roue de Paris. Built by Chance Rides of Wichita, Kansas, it has an overall height of 180 feet (54.9 m) and sits on a 770-foot-long (230 m) pier extending into the adjacent Potomac River, easily visible to passengers on flights to or from National Airport.",
  "lang": "en",
  "page": "Capital Wheel"
 },
 "Western Maryland Scenic Railroad": {
  "title": "Western Maryland Scenic Railroad",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/WMSR_Fireball_Logo.webp/960px-WMSR_Fireball_Logo.webp?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.6786,
  "lng": -78.8071,
  "about": "西马里兰观光铁路（Western Maryland Scenic Railroad） 是美国马里兰州坎伯兰的一条观光铁路，使用蒸汽机车与柴电机车，营运于坎伯兰至弗罗斯特堡之间，前西马里兰铁路的路线。一般列车编组有头等与二等车厢，有时还有守车之旅（需预约）以及特别主题列车（如列车谋杀场景与节日特别列车）。\n西马里兰观光铁路的坎伯兰车站乃是兴建于1913年的前西马里兰铁路的坎伯兰车站，该车站一楼有切萨皮克和俄亥俄运河国家史迹公园的坎伯兰游客中心，展示运河的兴建过程以及以运河维生的人们的生活展品。",
  "lang": "zh",
  "page": "西馬里蘭觀光鐵路"
 },
 "Deep Creek Lake": {
  "title": "Deep Creek Lake",
  "img": "https://upload.wikimedia.org/wikipedia/commons/1/15/DCL-May2008.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.5095,
  "lng": -79.3912,
  "about": "Deep Creek Lake is an artificial reservoir in the U.S. state of Maryland. It has an area of 3,900 acres (16 km2), a shoreline length of 69 miles (111 km), and a volume of 106,000 acre⋅ft (0.131 km3). The lake is home to a wide variety of aquatic life, such as freshwater fish and aquatic birds. Along with the nearby Wisp Ski Resort, the lake is a popular regional vacation and tourism destination. Deep Creek Lake State Park is on the northeast side. There is also the Deep Creek Lake Natural Resources Management Area.",
  "lang": "en",
  "page": "Deep Creek Lake"
 },
 "Swallow Falls State Park": {
  "title": "Swallow Falls State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Swallow_Falls_State_Park_-_Maryland_%2814798707232%29.jpg/960px-Swallow_Falls_State_Park_-_Maryland_%2814798707232%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.5011,
  "lng": -79.4178,
  "site": "https://dnr.maryland.gov/publiclands/Pages/western/swallowfalls.aspx",
  "about": "Swallow Falls State Park is a Maryland state park located on the west bank of the Youghiogheny River nine miles (14 km) northwest of Oakland in Garrett County, Maryland, in the United States. The state park features Maryland's highest free-falling waterfall, the 53-foot (16 m) Muddy Creek Falls, as well as smaller waterfalls on the Youghiogheny River and Tolivar Creek. The park is notable for its stand of old hemlock trees, some more than 300 years old, \"the last stand of its kind in Maryland.\"",
  "lang": "en",
  "page": "Swallow Falls State Park"
 },
 "National Mall": {
  "title": "National Mall",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/National_Mall%2C_Washington%2C_D.C._%2820100325-DSC01310%29.jpg/960px-National_Mall%2C_Washington%2C_D.C._%2820100325-DSC01310%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.89,
  "lng": -77.0236,
  "about": "国家广场（英语：National Mall）是位于美国首都华盛顿特区的一处开放型国家公园。由美国国家公园管理局（NPS）直接管理。该广场由数片绿地组成，一直从林肯纪念堂延伸到国会大厦，这里美国国家庆典和仪式的首选，同时也是美国历史上重大示威游行、民权演说的重要场地。",
  "lang": "zh",
  "page": "国家广场"
 },
 "Lincoln Memorial": {
  "title": "Lincoln Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Lincoln_Memorial_east_side.JPG/960px-Lincoln_Memorial_east_side.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8893,
  "lng": -77.0501,
  "site": "https://www.nps.gov/linc/index.htm",
  "about": "林肯纪念堂（英语：Lincoln Memorial）是为纪念美国第16任总统亚伯拉罕·林肯而设立的国家纪念建筑，位于华盛顿哥伦比亚特区国家广场西侧，阿灵顿纪念大桥引道前，与国会和华盛顿纪念碑成一直线。在纪念堂和华盛顿纪念碑之间，有两座一共2,292尺长的倒影池。\n林肯纪念堂是一座新古典主义建筑，建筑采用希腊多立克柱式神庙的形式为主立面装饰，由亨利·培根设计。纪念馆中央展示着亚伯拉罕·林肯的大型坐姿雕塑，由设计师丹尼尔·切斯特·弗伦奇和皮奇里利兄弟于1920年雕刻而成。内部壁画由壁画家儒勒·盖林负责，雕像上方的墓志则是由罗亚尔·科蒂索斯所题。刻有包括《葛底斯堡演说》和林肯第二次就职演说的铭文。纪念堂于1922年5月正式启用，成为纪念美国总统而建造的几个纪念碑之一。自1930年代以来，纪念堂经常是许多著名演讲的所在地，其中最著名事件则为1963年8月28日向华盛顿进军中，马丁·路德·金 的《我有一个梦想》演讲，纪念馆也被视为专注于种族平等共存关系的重要象征。\n与国家广场上的其他纪念碑（越战纪念碑、韩战纪念碑和二战纪念碑）一样，林肯纪念堂现由美国国家公园管理局在其国家广场纪念公园管理。",
  "lang": "zh",
  "page": "林肯纪念堂"
 },
 "Washington Monument": {
  "title": "Washington Monument",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Washington_Monument_2022.jpg/960px-Washington_Monument_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8894,
  "lng": -77.0353,
  "site": "http://www.nps.gov/wamo/index.htm",
  "about": "华盛顿纪念碑（英语：Washington Monument），是位于美国首都华盛顿哥伦比亚特区的地标，为纪念美国总统乔治·华盛顿而建造，石碑建筑物由大理石、花岗岩和青石片麻岩制成，其内部中空，是世界最高的石制建筑，也是世界上最高的方尖碑。根据美国国家大地测量局于2013-14年的测量，纪念碑高554英尺11/32英寸（169.046米），而国家公园管理局1884年测量的碑高数据是555英尺51⁄8 英寸 (169.294米）。纪念碑超越科隆大教堂，成为1884年至1889年间世界上最高的建筑，之后被巴黎的埃菲尔铁塔超越。1966 年列入国家史迹名录，NRHP 编号 66000035。\n纪念碑的存在自1833年美国国会通过建案，建筑费用由全民乐捐，每人捐款上限为一美元，蓝图由米尔斯（Robert Mills）设计，其建造始于1848年，由于缺乏资金、争夺对华盛顿国家纪念碑协会的控制权以及美国内战影响，建筑因经费告罄停摆了22年，1876年又重新复工，由美国陆军工兵队负责，经费由政府负担。整个工程于1884年12月6日竣工，并四年后开放观光。",
  "lang": "zh",
  "page": "華盛頓紀念碑"
 },
 "United States Capitol": {
  "title": "United States Capitol",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/US_Capitol_east_side.JPG/960px-US_Capitol_east_side.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8897,
  "lng": -77.0089,
  "site": "http://www.aoc.gov/cc/capitol/index.cfm",
  "about": "美国国会大厦（英语：United States Capitol），中文又译为国会山庄，是美国国会所在地，位于美国首都华盛顿特区的国会山，坐落在华盛顿特区国家广场东端。在地理上，美国国会大厦位于华盛顿特区偏东处，但常被看作华盛顿特区及美国的政治中心。因为是国家最重要的建筑，华盛顿特区建筑物地址的东西南北，都是以国会大厦作为基准。",
  "lang": "zh",
  "page": "美國國會大廈"
 },
 "White House": {
  "title": "White House",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/White_House_north_and_south_sides.jpg/960px-White_House_north_and_south_sides.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8978,
  "lng": -77.0364,
  "site": "https://www.whitehouse.gov",
  "about": "白宫（英语：White House）是美国总统的官邸，总统行政办公室也设址于此，位于美国华盛顿特区西北区。自1800年第二任总统约翰·亚当斯入住以来，白宫就是美国历任总统在任时的官方居所。\n白宫由爱尔兰裔建筑师詹姆斯·霍本设计，工程期为1792年至1800年，建材使用阿维亚溪砂岩，并在1798 年首次由工匠刷上以石灰为基础的白色涂料，以保护其砂岩外墙免受冬季霜冻造成的潮湿和开裂，风格则是新古典主义式样。第三任总统托马斯·杰斐逊于1801年搬入白宫后，他和建筑师本杰明·亨利·拉特罗布为了隐蔽白宫马厩与储藏室，而在白宫每侧增添少许列柱。到了1814年，英军在1812年战争中纵火摧毁华盛顿特区，白宫内部遭受火焚，外观也被烧黑。待美军收复华盛顿特区后，美国政府便立刻在1817年重建白宫，并在1818年将用来保护外墙的石灰涂料改为白色的含铅油漆，第五任总统詹姆斯·门罗于1817年10月搬进部分重建完成的白宫行政官邸。其后白宫建筑工事仍持续进行，美国政府分别于1824年和1829年完成增建白宫南、北面的门廊。\n随着美国政府逐渐扩大，白宫作为办公场所显得越来越拥挤。",
  "lang": "zh",
  "page": "白宮"
 },
 "National Air and Space Museum": {
  "title": "National Air and Space Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/National_Air_and_Space_Museum_%2855256212753%29.jpg/960px-National_Air_and_Space_Museum_%2855256212753%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8883,
  "lng": -77.02,
  "site": "https://airandspace.si.edu/",
  "about": "国家航空和航天博物馆（英语：National Air and Space Museum）于1976年7月开馆，是全世界首屈一指的有关飞行的专题博物馆。座落在美国首都华盛顿特区的东南方，每月接待观众达10万之多，第一年的参观人数超过1000万人次，创美国各博物馆最高纪录。它是目前世界上最大的飞行博物馆，是由玻璃、大理石和钢材构成的现代化建筑。国家航空和航天博物馆另下设史蒂文·乌德沃尔哈齐中心（Steven F. Udvar-Hazy Center），位于弗吉尼亚州尚蒂伊。",
  "lang": "zh",
  "page": "美国国家航空航天博物馆"
 },
 "National Museum of Natural History": {
  "title": "National Museum of Natural History",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/National_Museum_of_Natural_History_-_2026_%2855255088887%29.jpg/960px-National_Museum_of_Natural_History_-_2026_%2855255088887%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8913,
  "lng": -77.0259,
  "site": "https://naturalhistory.si.edu/",
  "about": "美国国立自然历史博物馆（英语：National Museum of Natural History）是一家位于美国华盛顿哥伦比亚特区的博物馆，由国立博物馆机构史密森尼学会管理；免费入场，一年开放364天。在2016年计有710万人次的游客，是世界上的参观人次第11大的博物馆，也是世界上参观人次最大的自然博物馆。在国家广场中心的博物馆于1910年启用，是第一批专为保存国家藏品和研究设施而建造的史密森尼建筑之一。主楼的总面积为1.5 × 106平方英尺（140,000平方米），拥有325,000平方英尺（30,200平方米）的展览和公共空间，并能容纳1千多名员工。\n博物馆的藏品包含超过1.45亿个标本，包括植物、动物、化石、矿物、岩石、陨石、人类遗骸和人类文化文物，是世界上最大的自然历史收藏品。约有185名专业自然史科学家以此为家－他们是世界上专门致力于研究自然和文化历史的最大科学家群体。",
  "lang": "zh",
  "page": "美国国立自然历史博物馆"
 },
 "National Museum of American History": {
  "title": "National Museum of American History",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Aerial_view_of_National_Museum_of_American_History.jpg/960px-Aerial_view_of_National_Museum_of_American_History.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8911,
  "lng": -77.03,
  "site": "http://americanhistory.si.edu/",
  "about": "美国国家历史博物馆（英语：National Museum of American History）是美国华盛顿哥伦比亚特区国家广场上的一座博物馆，该馆收藏有美国与社会、政治、文化、科学和军事史有关的展品。比较著名的展品有美国国歌《星条旗》作者所看到的美国国旗原件和阿尔奇·邦克的椅子。这个博物馆属于史密森尼学会管理，位于华盛顿哥伦比亚特区国家广场宪法大道西北和14街的交汇处。\n该博物馆于1964年作为历史和技术博物馆开放。是麦金米德与怀特建筑师事务所最后设计的建筑之一。1980年，该博物馆更名为美国国家历史博物馆。",
  "lang": "zh",
  "page": "美国国家历史博物馆"
 },
 "National Gallery of Art": {
  "title": "National Gallery of Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/National_Gallery_of_Art_-_2026_%2855255088792%29.jpg/960px-National_Gallery_of_Art_-_2026_%2855255088792%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8914,
  "lng": -77.02,
  "site": "http://www.nga.gov/",
  "about": "国家美术馆（英语：National Gallery of Art），是一座位于美国华盛顿特区的艺术博物馆，常缩写为NGA，隶属于美国政府。建筑物本身分为东西两栋，靠地下通道相通。尽管该馆周边有多个史密森尼学会名下的博物馆和美术馆，但该馆与史密森尼学会并没有隶属关系。馆内主要收藏14-18世纪的意大利、荷兰、法兰德斯及英国绘画作品，以及19世纪印象派及后印象派画作为主，亦有收藏部分20世纪的绘画及雕塑作品，是全美对于文艺复兴及巴洛克绘画收藏最完善的博物馆。",
  "lang": "zh",
  "page": "国家美术馆 (华盛顿)"
 },
 "National Archives Building": {
  "title": "National Archives Building",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/US_National_Archives_Building.jpg/960px-US_National_Archives_Building.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8928,
  "lng": -77.0231,
  "site": "https://www.archives.gov/dc",
  "about": "国家档案馆大楼（英语：National Archives Building）是美国国家档案和记录管理局总部，位于华盛顿哥伦比亚特区西北区国家广场以北，宾夕法尼亚大道700号。入口分别在宪法大道和宾夕法尼亚大道。美国独立宣言、美国宪法和人权法案的原件都收藏于此。",
  "lang": "zh",
  "page": "国家档案馆大楼"
 },
 "Library of Congress": {
  "title": "Library of Congress",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/LOC_Main_Reading_Room_Highsmith.jpg/960px-LOC_Main_Reading_Room_Highsmith.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8886,
  "lng": -77.0047,
  "site": "https://loc.gov/",
  "about": "国会图书馆（英语：Library of Congress，简称LOC），位于美国华盛顿特区，是附属于美国国会的研究型图书馆，美国五个国立图书馆之一，也是美国事实上的国家图书馆。\n整个馆舍由托马斯·杰斐逊大楼、约翰·亚当斯大楼、詹姆斯·麦迪逊大楼三座建筑组成，均坐落于华盛顿哥伦比亚特区。其书籍收藏量有3000万种，涵盖了470种语言，超过5800万份手稿，是美国最大的稀有书籍珍藏地点，当中包括了《古登堡圣经》、\n超过一百万份美国政府刊物、一百万份跨越三个世纪的来自世界各地的报纸、3万3千份报刊合订本、50万个微缩胶片卷轴、12万本漫画书；除此之外，还保存了很多法律文献、电影、480万张地图、270万首音乐，馆藏量为全球最大。",
  "lang": "zh",
  "page": "國會圖書館 (美國)"
 },
 "United States Supreme Court Building": {
  "title": "United States Supreme Court Building",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Panorama_of_United_States_Supreme_Court_Building_at_Dusk.jpg/960px-Panorama_of_United_States_Supreme_Court_Building_at_Dusk.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8906,
  "lng": -77.0044,
  "site": "https://www.supremecourt.gov/visiting/visiting.aspx",
  "about": "美国最高法院大楼（英语：Supreme Court Building）是美国最高法院的办公场所。",
  "lang": "zh",
  "page": "美國最高法院大樓"
 },
 "Tidal Basin": {
  "title": "Tidal Basin",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Tidal_Basin_Glow.jpg/960px-Tidal_Basin_Glow.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8842,
  "lng": -77.0392,
  "about": "潮汐湖（Tidal Basin）是位于美国华盛顿特区波托马克河和华盛顿水道之间的水库，是西波托马克公园的一部分，它位于国家广场附近。每年春天国家樱花节举办时，潮汐湖就会引人注目。杰斐逊纪念堂、马丁·路德·金纪念堂、富兰克林·德拉诺·罗斯福纪念堂和乔治·梅森纪念堂都位于潮汐湖附近。潮汐湖面积约43公顷，深度为3米。",
  "lang": "zh",
  "page": "潮汐湖"
 },
 "Jefferson Memorial": {
  "title": "Jefferson Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/JeffersonMemorialNightFB.jpg/960px-JeffersonMemorialNightFB.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8814,
  "lng": -77.0365,
  "site": "https://www.nps.gov/thje/index.htm",
  "about": "杰斐逊纪念堂（英语：Thomas Jefferson Memorial）是一座总统纪念馆，位于美国华盛顿哥伦比亚特区，为纪念美国开国元勋之一、美国独立宣言主要起草人兼主笔、大陆会议成员、独立后的弗吉尼亚州的第二任州长、第一任国务卿、第二任副总统、第三任美国总统(1801-1809)的托马斯·杰斐逊(1743-1826)。他同时也是弗吉尼亚大学的创始人。\n这座新古典主义建筑坐落于波多马克河畔的西波托马克公园内，地处白宫正南轴线，与林肯纪念堂、华盛顿纪念碑形成华盛顿核心纪念区三角格局，由约翰·罗素·波普设计、费城营造商约翰·麦克沙恩建造，始建于1939年，完成于1943年，1947年增加了杰斐逊铜像。\n2007年，杰斐逊纪念堂排名美国建筑师学会评选的美国最受喜爱建筑第四名。",
  "lang": "zh",
  "page": "杰斐逊纪念堂"
 },
 "World War II Memorial": {
  "title": "World War II Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Aerial_view_of_National_World_War_II_Memorial.jpg/960px-Aerial_view_of_National_World_War_II_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8894,
  "lng": -77.0406,
  "site": "https://www.nps.gov/wwii/index.htm",
  "about": "国家二战纪念碑（National World War II Memorial）是美国的一座纪念碑，位于华盛顿哥伦比亚特区市中心的国家广场，林肯纪念堂和华盛顿纪念碑之间。国家二战纪念碑于2004年4月29日公开。国家二战纪念碑于1993年获国会认可兴建，大部分修建资金由筹资获得。纪念碑于2001年9月动工兴建，于2004年4月底完工。2004年5月正式举行了竣工典礼 。从国会通过法案，到纪念碑最终建成，历经11年。",
  "lang": "zh",
  "page": "國家二戰紀念碑"
 },
 "Vietnam Veterans Memorial": {
  "title": "Vietnam Veterans Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Vietnam_Veterans_Memorial_reflection_in_low_light.jpg/960px-Vietnam_Veterans_Memorial_reflection_in_low_light.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8911,
  "lng": -77.0478,
  "site": "https://www.nps.gov/vive/index.htm",
  "about": "越战纪念碑（英语：Vietnam War Memorial），正式名称为越南退伍军人纪念碑（英语：Vietnam Veterans Memorial），位于美国首都华盛顿，是一个纪念在越南战争中服役的美国士兵的国家战争纪念碑。纪念碑包括三个部分：越南阵亡军人纪念墙、三位（男）战士雕像和三位女兵（及一名男伤员）雕像，其中以纪念墙最为出名。纪念碑普遍地被称为“越战纪念碑”、“越战墙”或简称为“墙”。\n越南退伍军人纪念碑在宪法花园中，位于林肯纪念堂的东北，附近是国家广场。越南退伍军人纪念墙是由美国华裔建筑师林璎设计，主要部分于1982年完工。纪念碑由美国国家公园管理局维护，每年大约有3百万个访客。",
  "lang": "zh",
  "page": "越战纪念碑"
 },
 "Korean War Veterans Memorial": {
  "title": "Korean War Veterans Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Aerial_view_of_Korean_War_Veterans_Memorial.jpg/960px-Aerial_view_of_Korean_War_Veterans_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8878,
  "lng": -77.0472,
  "site": "https://www.nps.gov/kowa/index.htm",
  "about": "朝鲜战争老兵（阵亡将士）纪念碑（英语：Korean War Veterans Memorial）于1995年建于华盛顿特区，为纪念朝鲜战争中阵亡的美军和联合国军士兵。",
  "lang": "zh",
  "page": "朝鲜战争老兵纪念碑"
 },
 "Martin Luther King Jr. Memorial": {
  "title": "Martin Luther King Jr. Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Martin_Luther_King_Jr._Memorial_%28b0cee633-6c18-4bf7-86c9-d830a55373f9%29.jpg/960px-Martin_Luther_King_Jr._Memorial_%28b0cee633-6c18-4bf7-86c9-d830a55373f9%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8861,
  "lng": -77.0442,
  "site": "http://www.nps.gov/mlkm",
  "about": "Martin Luther King, Jr. Memorial is a national memorial located in West Potomac Park next to the National Mall in Washington, D.C., United States. It covers four acres (1.6 ha) and includes the Stone of Hope, a granite statue of civil rights movement leader Martin Luther King Jr. carved by sculptor Lei Yixin.  The inspiration for the memorial design is a line from King's \"I Have a Dream\" speech: \"Out of the mountain of despair, a stone of hope.",
  "lang": "en",
  "page": "Martin Luther King Jr. Memorial"
 },
 "Franklin Delano Roosevelt Memorial": {
  "title": "Franklin Delano Roosevelt Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Aerial_view_of_the_Franklin_Delano_Roosevelt_Memorial%2C_15635v.jpg/960px-Aerial_view_of_the_Franklin_Delano_Roosevelt_Memorial%2C_15635v.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8839,
  "lng": -77.0444,
  "site": "https://www.nps.gov/frde/index.htm",
  "about": "The Franklin Delano Roosevelt Memorial is a presidential memorial in Washington, D.C., dedicated to the memory of the 32nd president of the United States, Franklin D. Roosevelt. Dedicated on May 2, 1997, by President Bill Clinton, the national memorial is spread over 7.5 acres (3.0 ha) adjacent to the southwest side of the Tidal Basin along the Cherry Tree Walk in West Potomac Park.",
  "lang": "en",
  "page": "Franklin Delano Roosevelt Memorial"
 },
 "Albert Einstein Memorial": {
  "title": "Albert Einstein Memorial",
  "img": "",
  "lat": 38.8924,
  "lng": -77.0483,
  "site": "http://www.nasonline.org/site/PageServer?pagename=ABOUT_building_einstein_memorial",
  "about": "The Albert Einstein Memorial is a monumental bronze statue by sculptor Robert Berks, depicting Albert Einstein seated with manuscript papers in hand. It is located in central Washington, D.C., United States, in a grove of trees at the southwest corner of the grounds of the National Academy of Sciences at 2101 Constitution Avenue N.W., near the Vietnam Veterans Memorial. Two replicas exist at the Israel Academy of Sciences and Humanities and the Georgia Institute of Technology.",
  "lang": "en",
  "page": "Albert Einstein Memorial"
 },
 "National Museum of African American History and Culture": {
  "title": "National Museum of African American History and Culture",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/National_Museum_of_African_American_History_and_Culture_logo.png/960px-National_Museum_of_African_American_History_and_Culture_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8911,
  "lng": -77.0328,
  "site": "http://nmaahc.si.edu",
  "about": "非裔美国人历史和文化国家博物馆（英语：National Museum of African American History and Culture，简称NMAAHC）为史密森尼学会旗下的一家博物馆，其位于美国华盛顿哥伦比亚特区的国家广场上。\n最早倡议建立以非裔美国人历史和文化为特色的联邦所有的博物馆的可以追溯到 1915 年，但数十年收效甚微;1988 年开始了更大力度的立法推动，并于 2003 年获得了建立博物馆的授权。2012年开工建设，2016年博物馆竣工，奥巴马总统主持开幕仪式。\nNMAAHC 是世界上最大的致力于展示非裔美国人历史和文化的博物馆。 在其运营的第一年，它被列为第四大访问量的史密森尼博物馆。 该博物馆收藏了 40,000 多件物品，但展出的物品只有约 3,500 件。 这座10 层建筑（地上五层和地下五层）占地 350,000 平方英尺（33,000 m 2 ）。",
  "lang": "zh",
  "page": "非裔美國人歷史和文化國家博物館"
 },
 "United States Holocaust Memorial Museum": {
  "title": "United States Holocaust Memorial Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/United_States_Holocaust_Memorial_Museum_logo.svg/960px-United_States_Holocaust_Memorial_Museum_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8867,
  "lng": -77.0325,
  "site": "https://www.ushmm.org/",
  "about": "美国大屠杀纪念博物馆（英语：United States Holocaust Memorial Museum，USHMM）是美国纪念犹太人大屠杀的官方机构，毗邻华盛顿特区的国家广场。美国犹太大屠杀纪念博物馆提供犹太人大屠杀历史的文件、研究和解释。它致力于帮助世界敌对双方的领袖和公民，防止种族灭绝加强民主。\n截至2018年9月，该博物馆的营运预算为1.206亿美元。2008年，美国犹太大屠杀纪念博物馆的预算只有不到7,870万美元（4,730万美元来自联邦拨款，私人捐款3,140万美元），工作人员包括大约2名雇员，650名志愿者，91位大屠杀的幸存者，和17.5万名成员。它在纽约、波士顿、博卡拉顿、芝加哥、洛杉矶和达拉斯设有地方办事处。\n美国大屠杀纪念博物馆自1993年4月22日成立以来，已经接待了将近3,000万访客，包括超过800万学生、91位国家元首和来自132个国家的3,500多名外国官员。博物馆的访客来自世界各地，其中不到十分之一是犹太人博物馆的馆藏包含超过12,750件文物、4,900万页的档案文件、80,000张历史照片、1000小时的档案影片等。",
  "lang": "zh",
  "page": "美国大屠杀纪念博物馆"
 },
 "International Spy Museum": {
  "title": "International Spy Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/International_Spy_Museum_Logo.svg/960px-International_Spy_Museum_Logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.884,
  "lng": -77.026,
  "site": "https://www.spymuseum.org/",
  "about": "国际间谍博物馆（英语：International Spy Museum），是美国一家展示各种间谍装备和间谍活动史的私人博物馆。",
  "lang": "zh",
  "page": "华盛顿间谍博物馆"
 },
 "Smithsonian Institution Building": {
  "title": "Smithsonian Institution Building",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Smithsonian_Institution_Building_%2853831938398%29.jpg/960px-Smithsonian_Institution_Building_%2853831938398%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8887,
  "lng": -77.026,
  "site": "http://www.si.edu/Museums/smithsonian-institution-building",
  "about": "史密森学会总部大楼（英语：Smithsonian Institution Building）是美国史密森学会总部办公大楼，位于美国华盛顿特区国家广场南侧，邻近国立非洲艺术博物馆和塞克勒画廊。该建筑采用深红色砂岩为外墙的罗曼式建筑风格，也被熟悉它的人们称作“古堡”（The Castle）。1965年，这座大楼列入美国国家历史名胜 。",
  "lang": "zh",
  "page": "史密森学会大楼"
 },
 "National Museum of Asian Art": {
  "title": "National Museum of Asian Art",
  "img": "https://upload.wikimedia.org/wikipedia/commons/1/13/NMAA_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 38.888,
  "lng": -77.0268,
  "site": "https://asia.si.edu/",
  "about": "The National Museum of Asian Art consists of the Smithsonian Institution’s two Asian art galleries, the Freer Gallery of Art and the Arthur M. Sackler Gallery, which are situated in connecting buildings on the National Mall in Washington, D.C. The galleries are operated by the same board of trustees and share a budget. Both institutions are run by the same management, curatorial and other staff. The two galleries feature 45,000 works of Asian art.",
  "lang": "en",
  "page": "National Museum of Asian Art"
 },
 "Hirshhorn Museum and Sculpture Garden": {
  "title": "Hirshhorn Museum and Sculpture Garden",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Hirshhorn_Museum_DC_2007.jpg/960px-Hirshhorn_Museum_DC_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8882,
  "lng": -77.023,
  "site": "http://hirshhorn.si.edu/",
  "about": "赫尚博物馆和雕塑园（Hirshhorn Museum and Sculpture Garden）是位于美国华盛顿特区的一座博物馆，位于国家广场。博物馆建筑由戈登·邦沙夫特设计，收藏企业家约瑟·赫尚Joseph Hirshhorn收藏的艺术品。博物馆是史密森尼学会的一部分。2013年，该博物馆吸引约64.5万人游客。",
  "lang": "zh",
  "page": "赫尚博物馆和雕塑园"
 },
 "National Museum of the American Indian": {
  "title": "National Museum of the American Indian",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/National_Museum_of_the_American_Indian%2C_Washington%2C_D.C_LCCN2011630892.jpg/960px-National_Museum_of_the_American_Indian%2C_Washington%2C_D.C_LCCN2011630892.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8883,
  "lng": -77.0166,
  "site": "http://www.nmai.si.edu",
  "about": "国立美国印第安人博物馆（英语：National Museum of the American Indian）是美国华盛顿特区的一家博物馆，收藏展示有关美洲原住民的展品。博物馆是史密森尼学会的一部分 。博物馆拥有三个分馆：一是美国印第安人国家博物馆位于华盛顿特区国家广场，于2004年9月21日开幕。 二是乔治·古斯塔夫·海伊中心，位于纽约市亚历山大·汉密尔顿海关大楼。 三是文化资源中心，是一个研究和收藏机构，位于马里兰州苏特兰。",
  "lang": "zh",
  "page": "國立美國印第安人博物館"
 },
 "United States Botanic Garden": {
  "title": "United States Botanic Garden",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2017_United_States_Botanic_Garden.jpg/960px-2017_United_States_Botanic_Garden.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.888,
  "lng": -77.013,
  "site": "http://www.usbg.gov/",
  "about": "美国植物园（United States Botanic Garden）位于美国华盛顿特区国会大厦附近，由美国国会于1820年建立的，是美国最古老的连续运营的植物园。园区由国会监管，管理者是国会建筑师。它分为三个部分：温室、室外花园、巴托尔迪喷泉和公园。温室内设有多个房间，模拟不同的植物栖息地，包括珍稀和濒危植物、药用植物、沙漠植物和热带雨林植物等。美国植物园向游客展示植物的重要性、基本价值和多样性，以及它们的美学、文化、经济、治疗和生态意义。每年有超过一百万的游客，致力于展示和促进可持续的实践。",
  "lang": "zh",
  "page": "美国植物园"
 },
 "National Portrait Gallery (United States)": {
  "title": "National Portrait Gallery (United States)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/National_Portrait_Gallery_%28United_States%29_logo.svg/960px-National_Portrait_Gallery_%28United_States%29_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8978,
  "lng": -77.0231,
  "site": "http://www.npg.si.edu/",
  "about": "美国国家肖像画廊（英语：National Portrait Gallery）位于美国华盛顿特区第8街和F街路口，成立于1962年，1968年向公众开放，属于史密森尼学会，美国名人肖像。\n国家肖像画廊和史密森尼美国艺术博物馆共享一座建筑（旧专利局大楼），附近的地铁画廊站以其命名。",
  "lang": "zh",
  "page": "美國國家肖像畫廊"
 },
 "Ford's Theatre": {
  "title": "Ford's Theatre",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Ford%27s_Theatre_-_2026_%2855266858418%29.jpg/960px-Ford%27s_Theatre_-_2026_%2855266858418%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8967,
  "lng": -77.0258,
  "site": "https://www.fords.org/",
  "about": "福特剧院（英语：Ford's Theatre）是美国华盛顿哥伦比亚特区的一个历史悠久的剧院，位于西北区10街511号。1865年在4月14日美国总统亚伯拉罕·林肯在此遇刺，在街对面的彼得森住所去世。\n此处原为第一浸信会教堂，建于1833年。1861年教堂迁往新址后，此处改为剧院，但次年就毁于火灾。1863年重建。林肯遇刺后剧院被封，禁止演出。该剧院后来被用作仓库和办公楼，在1893年6月9日部分坍塌，造成22人死亡。1968年修复后重新开放。21世纪初再次修复，于2009年2月12日林肯诞辰二百周年时开业。\n彼得森住所和剧院现在作为“福特剧院国家历史遗址”加以保护。",
  "lang": "zh",
  "page": "福特剧院"
 },
 "Old Post Office (Washington, D.C.)": {
  "title": "Old Post Office (Washington, D.C.)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Waldorf_Astoria_Washington_DC_-_Old_Post_Office_%2853840296568%29.jpg/960px-Waldorf_Astoria_Washington_DC_-_Old_Post_Office_%2853840296568%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8942,
  "lng": -77.0275,
  "site": "https://www.nps.gov/nama/learn/historyculture/old-post-office-tower.htm",
  "about": "旧邮政局大厦（Old Post Office Pavilion）, 1983年更名为南希·汉克斯中心（Nancy Hanks Center），是一座历史建筑，位于华盛顿哥伦比亚特区宾夕法尼亚大道1100号，是宾夕法尼亚大道国家历史区的一部分。它建成于1899年，是理查森罗马式建筑（Richardsonian Romanesque），是19世纪美国罗马式复兴建筑的一部分。它的钟楼是华盛顿特区不包括无线电塔的第三高的建筑，次于华盛顿纪念碑和圣母无玷始胎国家朝圣地圣殿。1914年以前为该市邮政总局，此后主要用作联邦办公楼，在1920年代兴建联邦三角建筑群时和1970年代完成联邦三角时两度几乎拆除，1976-1983年间大修，增添了美食广场和零售空间。\n\n2013年，美国总务管理局将该房产租赁川普集团租赁此物业60年。美食广场和商店在2014年1月关闭，其余办公室和钟楼在2014年5月1日关闭，开始改造。唐纳德·特朗普将该物业开发成豪华酒店，即华盛顿特区特朗普国际酒店，该酒店于2016年9月开业，并于2022年5月11日在出售给CGI 商业集团后关闭。2022年6月1日以华盛顿特区华尔道夫酒店重新开业。",
  "lang": "zh",
  "page": "旧邮政局大厦"
 },
 "National Children's Museum": {
  "title": "National Children's Museum",
  "img": "https://upload.wikimedia.org/wikipedia/commons/6/6b/National_Children%E2%80%99s_Museum_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 38.8939,
  "lng": -77.0308,
  "site": "https://www.ncm.museum/",
  "about": "The National Children's Museum is a children's museum and science center in downtown Washington, D.C. It is intended to serve children up to age 12 and their families through interactive exhibits exploring science, technology, engineering, art, and math.\nThe museum aims to inspire children to care about and change the world. The museum received a U.S. Congressional designation in 2003 when Congress identified a need for a nationally recognized cultural and educational institution specifically for children.",
  "lang": "en",
  "page": "National Children's Museum"
 },
 "National Building Museum": {
  "title": "National Building Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/National_Building_Museum_-_November_2023_-_2.jpg/960px-National_Building_Museum_-_November_2023_-_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8975,
  "lng": -77.0181,
  "site": "http://www.nbm.org/",
  "about": "国立建筑博物馆（英语：National Building Museum）是位于美国华盛顿哥伦比亚特区的一家以建筑、设计、工程、建筑技术、城市规划为主题的博物馆。",
  "lang": "zh",
  "page": "國立建築博物館"
 },
 "National Postal Museum": {
  "title": "National Postal Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/National_Postal_Museum_%2855266859203%29.jpg/960px-National_Postal_Museum_%2855266859203%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8981,
  "lng": -77.0083,
  "site": "https://postalmuseum.si.edu/",
  "about": "国家邮政博物馆（英语：National Postal Museum）是美国一座以邮政为展示主题的博物馆，位于华盛顿哥伦比亚特区、联合车站的对面。",
  "lang": "zh",
  "page": "國家郵政博物館"
 },
 "Washington Union Station": {
  "title": "Washington Union Station",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Union_Station_Washington_DC.jpg/960px-Union_Station_Washington_DC.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8973,
  "lng": -77.0063,
  "site": "https://www.unionstationdc.com/",
  "about": "联合车站（Union Station，IATA代码：ZWU）为美国华盛顿特区的铁路车站，也是交通枢纽和休闲用地。联合车站于1907年投入使用，现在是美铁的总部所在地、第二繁忙的车站，这里每年接待5百万人次乘车；这里也是全美第九繁忙的车站。联合车站是美国客运业务最繁忙的铁路、通往包括巴尔的摩、费城、纽约、波士顿的电气化铁路——美国东北走廊铁路线南端的终点站。\n作为交通枢纽，联合车站的业务也包括马里兰区域通勤铁路（英语：MARC）、弗吉尼亚铁路快线（英语：VRE）的通勤服务，华盛顿地铁、哥伦比亚特区电车、长途客运和本地的公交Metrobus。\n在二战期间，联合车站曾创下一天的客流量高达20万人的记录。1988年，联合车站新建了站房建筑，原有的车站建筑则被改建为购物中心。如今，联合车站作为最繁忙的铁路设施和购物中心，每年接待超过4千万人。",
  "lang": "zh",
  "page": "華盛頓聯合車站"
 },
 "National Zoological Park (United States)": {
  "title": "National Zoological Park (United States)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Washington_Zoo_entrance.jpg/960px-Washington_Zoo_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9311,
  "lng": -77.0497,
  "site": "http://nationalzoo.si.edu",
  "about": "国家动物园（英语：National Zoological Park），是美国历史最久的动物园之一。该园设立于1889年，现由史密森尼学会运营，对公众免费开放，其宗旨在于“提供有关动物的有趣体验，并分享关于拯救野生动物及生物的知识”。\n国家动物园共有两片园区。其一位于华盛顿特区西北部的岩溪公园，占地面积为163英亩，从国家广场乘坐地铁的交通时间是20分钟 。另一片园区即史密森尼生物保护研究所（简称为SCBI），位于弗吉尼亚州弗兰特罗亚尔，占地面积为3200英亩。该园区内有180种乔木，850种灌木及草本植物，40种草类植物，36种竹类。SCBI为私立机构，用于培养野生动物保护领域的研究人员以及珍稀野生动植物的繁殖培育。国家动物园也是动物园和水族馆协会的会员单位。\n上述两个园区内共有300个种类的1800只动物，其中约有五分之一为濒危动物，且绝大多数都饲养在岩溪公园园区内。动物园内重要的动物品种包括中国的大熊猫以及多种珍稀鸟类、大型猫科动物、亚洲象、两栖动物、爬行动物和小型哺乳动物等。SCBI则收养了30-40种濒危动物品种，并随时根据动物园及生物保护研究会的建议调整动物的种类。",
  "lang": "zh",
  "page": "国家动物园 (美国)"
 },
 "Washington National Cathedral": {
  "title": "Washington National Cathedral",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/WashNatCathedralx1.jpg/960px-WashNatCathedralx1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9306,
  "lng": -77.0708,
  "site": "http://www.cathedral.org/",
  "about": "华盛顿国家座堂（英语：Washington National Cathedral），正式名称是圣彼得与圣保罗座堂（英语：Cathedral Church of Saint Peter and Saint Paul in the City and Diocese of Washington），是美国圣公会华盛顿教区的主教座堂。\n该座堂位于美国首都华盛顿西北区的马萨诸塞大道与威斯康星大道路口，是世界上第六大和美国第二大教堂，也是华盛顿第四高建筑物。",
  "lang": "zh",
  "page": "华盛顿国家座堂"
 },
 "Georgetown (Washington, D.C.)": {
  "title": "Georgetown (Washington, D.C.)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Riggs_Bank%2C_Georgetown.jpg/960px-Riggs_Bank%2C_Georgetown.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9094,
  "lng": -77.065,
  "about": "乔治敦（英语：Georgetown）是华盛顿哥伦比亚特区西北区的一个社区，位于波托马克河沿岸，是著名的乔治敦大学的所在地。乔治敦于1751年在马里兰州成立，比哥伦比亚特区成立早了40年。乔治敦一直是一个独立的直辖市，直到1871年美国国会为整个哥伦比亚特区建立了一个新的联合政府。\n乔治敦的主要商业走廊是威斯康星大道和M街的交汇处，其中包括高档商店、酒吧、餐馆和购物中心。\n乔治敦是乔治敦大学主校区和许多其他地标的所在地。喀麦隆、法国、冰岛、列支敦士登、蒙古、瑞典、泰国、乌克兰和委内瑞拉大使馆设在乔治敦。\n1967年，乔治敦历史区被列入美国国家史迹名录。",
  "lang": "zh",
  "page": "乔治敦 (华盛顿哥伦比亚特区)"
 },
 "Georgetown University": {
  "title": "Georgetown University",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Georgetown_University_seal.svg/960px-Georgetown_University_seal.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9072,
  "lng": -77.0728,
  "site": "https://www.georgetown.edu",
  "about": "乔治敦大学（英语：Georgetown University）位于美国首都华盛顿特区，是一所著名的私立综合研究型大学，建立于1789年，是美国最古老的以天主教耶稣会立校的大学，也是美国历史上第一所被授予国会特许状的大学。\n乔治敦大学的主校区位于华盛顿特区波多马克河岸的乔治敦社区，以古罗马式建筑风格的美国国家历史名胜希利堂为著称。另外，在华盛顿特区的国会山庄设有法学院和公共政策学院，在意大利、土耳其、卡塔尔则设有校区，另于英国伦敦设立跨国法律研究中心，主校区建有一座美德星乔治敦医院。\n乔治敦大学是由美国首位天主教主教若望·卡罗尔建立的，在此之前，天主教教徒曾经致力于在马里兰省建立一所罗马天主教大学，但受到了宗教迫害的阻止。美国内战之后，该校在帕特里克·弗朗西斯·希利的领导下得到进一步发展，尽管希利在法律上具有奴隶身份，他对乔治敦大学的贡献仍使其以“再造之父”为人所熟知。从1805年起，耶稣会会士进入学校管理层，乔治敦大学便持续秉持着这项传统；然而，学校的治理一直独立于耶稣会和教会当局。",
  "lang": "zh",
  "page": "喬治城大學"
 },
 "Dumbarton Oaks": {
  "title": "Dumbarton Oaks",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Dumbarton_Oaks_-_house_photo_with_snow.jpg/960px-Dumbarton_Oaks_-_house_photo_with_snow.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9142,
  "lng": -77.0633,
  "site": "https://www.doaks.org/",
  "about": "敦巴顿橡树园（英语：Dumbarton Oaks）是一座位于美国首都华盛顿哥伦比亚特区市郊的历史建筑。庄园建于1920年，曾为罗伯特·布利斯（Robert Bliss, 1875-1962）及其妻子米尔德里德·布利斯（Mildred Bliss, 1879-1969）的宅邸。1940年，布利斯夫妇将庄园赠予哈佛大学，成立敦巴顿橡树园研究图书馆及收藏库（英语：The Dumbarton Oaks Research Library and Collection）。1944年，著名的敦巴顿橡树园会议即是在此召开。\n现时该学会专注于拜占庭、前哥伦布时期历史研究，以及园艺设计与园林建筑研究。并通过研究团体、研讨会、展览与出版物展示其研究成果。敦巴顿橡树园的馆藏与花园向公众开放，园内亦会举办公共讲座与音乐会。",
  "lang": "zh",
  "page": "敦巴頓橡樹園"
 },
 "Kennedy Center": {
  "title": "Kennedy Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Kennedy_Center_for_the_Performing_Arts%2C_Washington%2C_D.C.%2C_LCCN2011632175_%28cropped%29.jpg/960px-Kennedy_Center_for_the_Performing_Arts%2C_Washington%2C_D.C.%2C_LCCN2011632175_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8957,
  "lng": -77.0559,
  "site": "https://www.kennedy-center.org/",
  "about": "约翰·F·肯尼迪表演艺术中心（英语：John F. Kennedy Center for the Performing Arts），建筑本身称为约翰·F·肯尼迪表演艺术纪念中心（英语：John F. Kennedy Memorial Center for the Performing Arts），是一座位于美国华盛顿特区波多马克河岸的艺术表演场地，于1971年9月8日开幕，邻近水门综合大厦。它向所有年龄层的观众展现包括戏剧、舞蹈、芭蕾、管弦乐、爵士乐、流行音乐和民谣在内的各种表演。肯尼迪中心是美国最为繁忙的艺术中心，平均每年为超过200万观众举办超过2,000场演出。",
  "lang": "zh",
  "page": "约翰·肯尼迪表演艺术中心"
 },
 "The Wharf (Washington, D.C.)": {
  "title": "The Wharf (Washington, D.C.)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Wharf_Marina.jpg/960px-Wharf_Marina.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8794,
  "lng": -77.0247,
  "site": "https://www.wharfdc.com/",
  "about": "The District Wharf, commonly known simply as The Wharf, is a multi-billion dollar mixed-use development on the Southwest Waterfront in Washington, D.C. It contains the city's historic Maine Avenue Fish Market, hotels, residential buildings, restaurants, shops, parks, piers, docks and marinas, and live music venues. The first phase of The Wharf opened in October 2017 and the second and final phase was completed in October 2022. The neighborhood encompasses 24 acres (9.",
  "lang": "en",
  "page": "The Wharf (Washington, D.C.)"
 },
 "Eastern Market, Washington, D.C.": {
  "title": "Eastern Market, Washington, D.C.",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Eastern_Market_-_facade.JPG/960px-Eastern_Market_-_facade.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8864,
  "lng": -76.9967,
  "site": "https://easternmarket-dc.org/",
  "about": "The Eastern Market is a public market in the Capitol Hill neighborhood of Washington, D.C., housed in a 19th-century brick building. Eastern Market was listed on the National Register of Historic Places in 1971. It is located on 7th Street, S.E., a few blocks east of the U.S. Capitol between North Carolina Avenue SE and C Street SE. Badly damaged by an early-morning fire in 2007, the market building reopened in the summer of 2009 following an extensive renovation.",
  "lang": "en",
  "page": "Eastern Market, Washington, D.C."
 },
 "Ben's Chili Bowl": {
  "title": "Ben's Chili Bowl",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Ben%27s_Chili_Bowl.jpg/960px-Ben%27s_Chili_Bowl.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9172,
  "lng": -77.0288,
  "site": "https://benschilibowl.com/",
  "about": "本氏辣酱热狗店（英语：Ben's Chill Bowl）是华盛顿特区的地标式餐饮店。该店位于西北区的U街走廊1213号，紧邻林肯剧院。餐厅里供应的辣酱热狗，双拼烟熏热狗和奶昔是当地家喻户晓的美食。这家餐厅自1958年开业后就载入史册。在1968年华盛顿特区大暴动期间，警察和抗议者经常光顾此地，安东尼·波登（Anthony Bourdain）和克里斯·塔克（Chris Tucker）等名人也来过这里品尝美味。\n2009年1月，华盛顿特区市长艾德里安·芬提还带着当时的候任总统贝拉克·奥巴马来到餐厅用餐，欢迎奥巴马来到华盛顿特区。",
  "lang": "zh",
  "page": "本氏辣酱热狗店"
 },
 "Nationals Park": {
  "title": "Nationals Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Nationals_Park_8.16.19_-_7.jpg/960px-Nationals_Park_8.16.19_-_7.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8728,
  "lng": -77.0075,
  "site": "http://washington.nationals.mlb.com/was/ballpark/",
  "about": "国民球场（英语：Nationals Park）是美国华盛顿特区的一座棒球场。现为美国职棒大联盟（MLB）华盛顿国民队之主场。落成于2008年，可容纳41,487人。国民球场为美国第一个获LEED认证的绿色职业体育场和少数没有被企业冠名的球场，除了屋顶的多重绿化设计概念外、球场外观也以减少向空气排放过多热量为主。",
  "lang": "zh",
  "page": "國民球場"
 },
 "United States National Arboretum": {
  "title": "United States National Arboretum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/National_Capitol_Columns_-_Washington%2C_D.C..jpg/960px-National_Capitol_Columns_-_Washington%2C_D.C..jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9103,
  "lng": -76.9672,
  "site": "https://www.usna.usda.gov/",
  "about": "美国国家植物园（英语：United States National Arboretum），是美国华盛顿特区东北区的一个植物园，由美国农业部农业研究局（Agricultural Research Service）经营。它是在美国农业部首席植物学家弗雷德里克·弗农·科维尔（Frederick Vernon Coville）提议设立后，根据美国国会法案于1927年建立的。国会大厦廊柱也位于国家植物园之中。\n国家植物园占地446英亩（1.80平方千米），位于国会大厦的东北方2.2英里（3.5千米），入口处在纽约大道和R街。农业研究局现有2200多名科学家及研究人员，研究项目超过千余项，其下的亨利•华莱士贝尔茨维尔农业研究中心（Henry A. Wallace Beltsville Agricultural Research Center）是全球最大的农业研究机构，研究项目包括空气质量、动物卫生、作物生产、保护和检疫、食品生产、食品安全、全球变化、人类营养、综合养殖系统，植物病害、植物遗传及改良、农产品质量和利用、土壤资源管理等。而国家植物园就是亨利•华莱士贝尔茨维尔农业研究中心的一个分支机构。",
  "lang": "zh",
  "page": "美国国家植物园"
 },
 "Dupont Circle": {
  "title": "Dupont Circle",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Dupont_Circle_fountain_-_facing_southwest.JPG/960px-Dupont_Circle_fountain_-_facing_southwest.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9094,
  "lng": -77.0433,
  "about": "杜邦圆环（Dupont Circle）是华盛顿哥伦比亚特区西北区的一个交通环岛、公园、社区和历史街区，位于马萨诸塞大道、康涅狄格大道、新罕布什尔大道、P街和19街的交汇处。杜邦圆环社区的边界大致为东到16街，西到22街，南到M街、N街和罗得岛大道，北到佛罗里达大道。大部分街区都被列入国家历史名胜名录。当地政府咨询委员会和杜邦圆环历史街区的边界略有不同。\n该社区以其高度集中的大使馆和智库而闻名。",
  "lang": "zh",
  "page": "杜邦圆环"
 },
 "Friendship Archway": {
  "title": "Friendship Archway",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Friendship_Arch_in_Washington%2C_D.C.%27s_Chinatown_LCCN2011630572.tif/lossy-page1-960px-Friendship_Arch_in_Washington%2C_D.C.%27s_Chinatown_LCCN2011630572.tif.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8998,
  "lng": -77.0217,
  "about": "友谊牌坊（英语：Friendship Archway）是一座设置于美国华盛顿特区唐人街入口处的中式牌坊建筑。该牌坊是中国以外所建造的最大牌坊式建筑之一。",
  "lang": "zh",
  "page": "友谊牌坊 (华盛顿哥伦比亚特区)"
 },
 "Arlington National Cemetery": {
  "title": "Arlington National Cemetery",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Arlington_National_Cemetery_Seal.png/960px-Arlington_National_Cemetery_Seal.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8792,
  "lng": -77.0722,
  "site": "http://www.arlingtoncemetery.mil/",
  "about": "阿灵顿国家公墓（英语：Arlington National Cemetery），位于美利坚合众国弗吉尼亚州阿灵顿，美国国防部五角大楼旁边，1864年6月15日开始作为军人公墓使用。\n占地624英亩（2.53平方公里），在美国南北战争期间建立，由阿灵顿宫周边的土地划出来。在其中安葬了美国国家战争中牺牲的美国军人，包括南北战争、朝鲜战争、越南战争以至于最近的伊拉克战争与阿富汗战争。\n它临近波多马克河，在河对岸就是林肯纪念堂。搭乘华盛顿地铁在阿灵顿公墓站（Arlington Cemetery）下车就可以到达。它是美国陆军部直接管辖的两座国家级公墓之一。两名美国总统威廉·霍华德·塔夫脱与约翰·肯尼迪安葬于此。另安葬有约翰·潘兴特级上将1人，乔治·卡特莱特·马歇尔、奥马尔·布拉德利、威廉·D·李海、小威廉·哈尔西、亨利·阿诺德等五星上将5人。园内唯一刻有中文字的墓碑属于“飞虎将军”陈纳德中将的墓。其他安葬于墓园内的知名人士见安葬于阿灵顿国家公墓的名人列表。而无名战士墓亦位于阿灵顿国家公墓之中，闻名于其特有的卫兵交接仪式。",
  "lang": "zh",
  "page": "阿灵顿国家公墓"
 },
 "Marine Corps War Memorial": {
  "title": "Marine Corps War Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/2018-10-31_15_25_21_The_west_side_of_the_Marine_Corps_War_Memorial_in_Arlington_County%2C_Virginia.jpg/960px-2018-10-31_15_25_21_The_west_side_of_the_Marine_Corps_War_Memorial_in_Arlington_County%2C_Virginia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8904,
  "lng": -77.0697,
  "site": "https://www.nps.gov/gwmp/planyourvisit/usmc_memorial.htm",
  "about": "美国海军陆战队战争纪念雕像（硫磺岛纪念雕像）是位于美国弗吉尼亚州阿灵顿县的一座国家纪念雕像。该纪念雕像于 1954 年献给所有自 1775 年以来为保卫美国而献出生命的海军陆战队员。 它位于乔治华盛顿纪念公园大道内的阿灵顿岭公园内， 靠近通往阿灵顿国家公墓和荷兰钟琴。纪念雕像于1955年移交给美国国家公园管理局。\n战争纪念雕像的灵感来自 1945 年标志性的照片，照片是 6 名海军陆战队员在二战硫磺岛战役期间在折钵山山顶升起美国国旗 ，由美联社战斗摄影师乔·罗森塔尔 (Joe Rosenthal ) 拍摄。在第一次看到这张照片时，雕塑家费利克斯·德·韦尔登（Felix de Weldon ）在一个周末在马里兰州帕图森河海军航空站（他在海军服役的地方）根据这张照片制作了一个雕塑模型。他和建筑师 Horace W. Peaslee 设计了纪念雕像。他们的提案已提交给国会，但在战争期间无法获得资金。 1947年，一个联邦基金会成立，为纪念雕像筹集资金。",
  "lang": "zh",
  "page": "美國海軍陸戰隊戰爭紀念雕像"
 },
 "Pentagon Memorial": {
  "title": "Pentagon Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/US_Navy_080904-N-5319A-008_The_Pentagon_Memorial_honoring_the_184_people_killed_at_the_Pentagon_and_on_American_Airlines_flight_77.jpg/960px-US_Navy_080904-N-5319A-008_The_Pentagon_Memorial_honoring_the_184_people_killed_at_the_Pentagon_and_on_American_Airlines_flight_77.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8706,
  "lng": -77.0592,
  "site": "http://pentagonmemorial.org/",
  "about": "The National 9/11 Pentagon Memorial, or simply the Pentagon Memorial, located just southwest of the Pentagon in Arlington County, Virginia, across the Potomac River from Washington, D.C., is a permanent outdoor memorial to the 184 people who died as victims in the building and on American Airlines Flight 77 during the September 11 attacks.",
  "lang": "en",
  "page": "Pentagon Memorial"
 },
 "United States Air Force Memorial": {
  "title": "United States Air Force Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/United_States_Air_Force_Memorial_-_February_2022_-_5.jpg/960px-United_States_Air_Force_Memorial_-_February_2022_-_5.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8686,
  "lng": -77.0663,
  "about": "The United States Air Force Memorial honors the service of the personnel of the United States Air Force and its heritage organizations.  The Memorial is located in Arlington County, Virginia, on the former grounds of the Navy Annex near the Pentagon and Arlington National Cemetery. The Memorial is southwest of the intersection of Columbia Pike and South Joyce Street and is accessible from the north side of Columbia Pike.",
  "lang": "en",
  "page": "United States Air Force Memorial"
 },
 "Gravelly Point": {
  "title": "Gravelly Point",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/AERIAL_VIEW_OF_GRAVELLY_POINT_AND_WATERFOWL_SANCTUARY_LOOKING_NORTHEAST_-_cropped_and_recolored.tif/lossy-page1-960px-AERIAL_VIEW_OF_GRAVELLY_POINT_AND_WATERFOWL_SANCTUARY_LOOKING_NORTHEAST_-_cropped_and_recolored.tif.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8651,
  "lng": -77.0391,
  "about": "Gravelly Point is an area within the National Park Service's George Washington Memorial Parkway in Arlington County, Virginia. It is located on the west side of the Potomac River, immediately north of Roaches Run and Ronald Reagan Washington National Airport.\n\nGravelly Point has served as an iconic spot for plane spotters, picnickers and others to watch planes take off and land from National Airport for more than half a century.",
  "lang": "en",
  "page": "Gravelly Point"
 },
 "Old Town Alexandria": {
  "title": "Old Town Alexandria",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Alexandria_City_Hall_-_south_fa%C3%A7ade.jpg/960px-Alexandria_City_Hall_-_south_fa%C3%A7ade.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8028,
  "lng": -77.0444,
  "about": "Old Town Alexandria is one of the original settlements of the city of Alexandria, Virginia, and is located about 8 miles (13 km) from the United States Capitol.  It lies across the Potomac River from Washington, D.C., of which it used to make up the far southern part. It was the oldest district of D.C. until it was ceded back to Virginia in 1846. Old Town is situated in the eastern and southeastern area of Alexandria along the Potomac River and is laid out on a grid plan of substantially square blocks.",
  "lang": "en",
  "page": "Old Town Alexandria"
 },
 "George Washington Masonic National Memorial": {
  "title": "George Washington Masonic National Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Front_View_of_George_Washington_Masonic_National_Memorial.jpg/960px-Front_View_of_George_Washington_Masonic_National_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8075,
  "lng": -77.066,
  "site": "https://gwmemorial.org/",
  "about": "乔治·华盛顿共济会国家纪念堂（英语：George Washington Masonic National Memorial），是一座共济会建筑，位于华盛顿哥伦比亚特区郊区，弗吉尼亚州的亚历山德里亚。纪念第一任美国总统、共济会会员乔治·华盛顿。塔楼模仿古代埃及的亚历山大灯塔。纪念堂高333-英尺（101-米），座落在射手山山顶， Callahan Drive 101号。始建于1922年，1932年开幕，内部在1970年最终完成。\n华盛顿地铁蓝线和黄线的国王街站距离此纪念堂四个街块。",
  "lang": "zh",
  "page": "乔治·华盛顿共济会国家纪念堂"
 },
 "Mount Vernon": {
  "title": "Mount Vernon",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/West_Face_of_Mansion%2C_Mount_Vernon%2C_Near_Alexandria%2C_Virginia_%282731038734%29.jpg/960px-West_Face_of_Mansion%2C_Mount_Vernon%2C_Near_Alexandria%2C_Virginia_%282731038734%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.708,
  "lng": -77.0861,
  "site": "https://www.mountvernon.org/",
  "about": "弗农山庄（英语：Mount Vernon）是乔治·华盛顿的故居，位于美国弗吉尼亚州北部的费尔法克斯县，离亚历山德里亚市很近。其名来自爱德华·弗农。\n乔治·华盛顿从22岁直到逝世都居住在弗农山庄，共长达45年。他将宅邸扩大了三倍、重新设计了庭院与附属建筑物、以及扩充耕地为一个8,000英亩（3,200公顷）的农场。今日弗农山庄从外观看起来与华盛顿生命的最后一年也就是1799年时几乎没多大变化。华盛顿于1799年12月14日在弗农山庄去世。\n乔治·华盛顿的弗农山庄园（George Washington's Mount Vernon Estate and Gardens）现在属于“弗农山庄妇女会”（Mount Vernon Ladies' Association），这是一个私人非营利组织，他们在1858年由华盛顿家族手中购得。\n乔治·华盛顿将宅邸盖在他庄园的正中心。他把工作房沿着北道和南道安置并创造了东西走向的开放式草坪以便能将波托马克河和弗吉尼亚州林地的风景尽收眼底。",
  "lang": "zh",
  "page": "維農山莊"
 },
 "Steven F. Udvar-Hazy Center": {
  "title": "Steven F. Udvar-Hazy Center",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/StevenFUdvarHazy.png/960px-StevenFUdvarHazy.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9114,
  "lng": -77.4442,
  "site": "http://airandspace.si.edu/visit/udvar-hazy-center/",
  "about": "史蒂文·乌德沃尔哈齐中心（英语：Steven F. Udvar-Hazy Center，以下简称史蒂文中心）属于史密森尼国立航空航天博物馆的一部分。位于美国弗吉尼亚州费尔法克斯县尚蒂伊（Chantilly, VA）的华盛顿杜勒斯国际机场。该中心拥有众多展品，包括发现号航天飞机、艾诺拉·盖号轰炸机和波音367-80。\n这座占地760,000平方米（71,000平方米；17英亩；7.1公顷）的设施，是在1999年10月由来自匈牙利的移民兼航空租赁联合航空创始人、国际租赁金融公司的合作创立者史蒂文·乌德沃尔哈齐，向史密森尼学会所捐赠6500万美元而建成的。并将位于华盛顿特区国家广场的航空航天博物馆主楼存储在该中心与位于马里兰州银山的存储设施使用。史蒂文中心由HOK设计，准备了15年后，由亨泽尔菲尔普斯建筑公司承建。土木工程设计由当地的巴顿哈里斯联营公司完成。\n2010年，该中心完成了包括修复、保护和存储设施在内的大量扩建设施。",
  "lang": "zh",
  "page": "史蒂文·乌德沃尔哈齐中心"
 },
 "Great Falls Park": {
  "title": "Great Falls Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Falls_timelapse.jpg/960px-Falls_timelapse.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9975,
  "lng": -77.255,
  "site": "https://www.nps.gov/grfa/index.htm",
  "about": "波托马克河大瀑布公园，常称大瀑布公园（英语：Great Falls Park），是位于美国弗吉尼亚州的一处小型国家公园，由美国国家公园管理局管理。 该公园面积达800英亩（3.65平方千米），位于费尔法克斯县北部的波托马克河上，附近公路有乔治·华盛顿纪念公路。在波托马克河大瀑布公园的北部边界附近，有帕托马克运河遗迹，这是美国第一条使用船闸升降船只的运河。",
  "lang": "zh",
  "page": "波托马克河大瀑布公园"
 },
 "Potomac Mills": {
  "title": "Potomac Mills",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/PotomacMillsInterior2.jpg/960px-PotomacMillsInterior2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.6434,
  "lng": -77.2953,
  "site": "https://www.simon.com/mall/potomac-mills",
  "about": "Potomac Mills is a super-regional outlet mall in Woodbridge, Virginia, part of the Washington, D.C. metropolitan area. As the first Landmark Mills mall developed by the Western Development Corporation (which completed a corporate spin-off as the Mills Corporation in April 1994), the company and the mall were acquired by Simon Property Group in April 2007. The mall has its own census-designated place (CDP), called Potomac Mills, Prince William County, Virginia.",
  "lang": "en",
  "page": "Potomac Mills"
 },
 "Manassas National Battlefield Park": {
  "title": "Manassas National Battlefield Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Fence_at_Manassas_Battlefield%2C_VA_IMG_4330.JPG/960px-Fence_at_Manassas_Battlefield%2C_VA_IMG_4330.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8128,
  "lng": -77.5217,
  "site": "https://www.nps.gov/mana/index.htm",
  "about": "Manassas National Battlefield Park is a unit of the National Park Service located in Prince William County, Virginia, United States, north of Manassas. The park preserves the site of two major American Civil War battles: the First Battle of Bull Run, also called the Battle of First Manassas, and the Second Battle of Bull Run, or Battle of Second Manassas. This was where Confederate General Thomas J. Jackson acquired his nickname \"Stonewall\".",
  "lang": "en",
  "page": "Manassas National Battlefield Park"
 },
 "National Museum of the Marine Corps": {
  "title": "National Museum of the Marine Corps",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/US_National_Museum_of_the_Marine_Corps_seal.png/960px-US_National_Museum_of_the_Marine_Corps_seal.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.5441,
  "lng": -77.3434,
  "site": "http://www.usmcmuseum.org",
  "about": "The National Museum of the Marine Corps is the historical museum of the United States Marine Corps. Located in Triangle, Virginia near Marine Corps Base Quantico, the museum opened on November 10, 2006, and is now one of the top tourist attractions in the state, drawing over 500,000 people annually.",
  "lang": "en",
  "page": "National Museum of the Marine Corps"
 },
 "Fredericksburg, Virginia": {
  "title": "Fredericksburg, Virginia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/HistoricDowntownFredericksburgVA.jpg/960px-HistoricDowntownFredericksburgVA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.3018,
  "lng": -77.4708,
  "site": "https://www.fredericksburgva.gov",
  "about": "弗雷德里克斯堡（英语：Fredericksburg）是位于美国弗吉尼亚州东北部的独立城市，地处华盛顿哥伦比亚特区以南约79公里，人口19279（2000年），其中白人占73.18%、非裔美国人占20.41%、亚裔美国人占1.51%。",
  "lang": "zh",
  "page": "弗雷德里克斯堡 (弗吉尼亚州)"
 },
 "Shenandoah National Park": {
  "title": "Shenandoah National Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Skyline_Drive_in_the_Fall_%2821852619608%29.jpg/960px-Skyline_Drive_in_the_Fall_%2821852619608%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.5333,
  "lng": -78.35,
  "site": "https://www.nps.gov/shen/index.htm",
  "about": "仙纳度国家公园，或称仙纳度国家公园、谢南多厄国家公园（英语：Shenandoah National Park）是位于美国弗吉尼亚州西部蓝岭山脉的一座国家公园，距离首都华盛顿特区约112公里。仙纳度国家公园的形状狭长，公园内40%的地区被指定为原野自然保护区。仙纳度国家公园的最高点是玳瑁峰，海拔高度4,051英尺（1,235米）。仙纳度国家公园成立于1935年，在成为国家公园之前公园内的大部分土地是农地。公园内有着极为丰富的生态系统。2011年，有超过120万游客参观仙纳度国家公园。",
  "lang": "zh",
  "page": "仙納度國家公園"
 },
 "Luray Caverns": {
  "title": "Luray Caverns",
  "img": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Luray.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 38.6643,
  "lng": -78.4838,
  "about": "Luray Caverns, previously Luray Cave, is a cave just west of Luray, Virginia, United States, which has drawn many visitors since its discovery in 1878.  The cavern system is adorned with speleothems such as columns, stalactites, stalagmites, flowstone, and mirrored pools.  The caverns host the Great Stalacpipe Organ, a lithophone made from solenoid-fired strikers that tap stalactites of varied sizes to produce tones similar to those of xylophones, tuning forks, or bells.",
  "lang": "en",
  "page": "Luray Caverns"
 },
 "Big Meadows": {
  "title": "Big Meadows",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Bigmeadow.jpg/960px-Bigmeadow.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.5222,
  "lng": -78.4369,
  "about": "Big Meadows is a recreational area of the Shenandoah National Park in Madison County and Page County, in the US state of Virginia. The meadow is located on the Skyline Drive at Milepost 51 and contains the park's Harry F. Byrd Visitor Center, a lodge, camp store, and camping area.",
  "lang": "en",
  "page": "Big Meadows"
 },
 "Stony Man Mountain": {
  "title": "Stony Man Mountain",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Stony_Man_Mountain_from_Hawksbill_-_panoramio.jpg/960px-Stony_Man_Mountain_from_Hawksbill_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.5978,
  "lng": -78.3717,
  "about": "Stony Man Mountain, also known as Stony Man, is a mountain in Shenandoah National Park, Virginia and is the most northerly 4,000 foot peak in the Blue Ridge Mountains. Its maximum elevation is 4,011 feet or 1,223 meters above sea level with a clean prominence of 651 feet. The mountain is co-located in Madison and Page counties and is easily accessed from Skyline Drive by hiking trails. Along with Hawksbill Mountain (4,051 feet), it is one of only two peaks in the park higher than 4,000 feet.",
  "lang": "en",
  "page": "Stony Man Mountain"
 },
 "Dark Hollow Falls": {
  "title": "Dark Hollow Falls",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Dark_Hollow_Falls_I.jpg/960px-Dark_Hollow_Falls_I.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.519,
  "lng": -78.4233,
  "about": "Dark Hollow Falls is a waterfall in Shenandoah National Park in the US state of Virginia.  It is the closest waterfall to Skyline Drive and is the most-traveled trail in the park. The falls are at an elevation of 3,429 feet and cascade 70 feet. The trail is a 1.4-mile loop from the parking lot on Skyline Drive.",
  "lang": "en",
  "page": "Dark Hollow Falls"
 },
 "Hawksbill Mountain": {
  "title": "Hawksbill Mountain",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Hawksbill_crop.jpg/960px-Hawksbill_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.5553,
  "lng": -78.395,
  "about": "Hawksbill Mountain is a mountain with an elevation of 4,050 feet (1,234 m). Marking the border between Madison County and Page County in Virginia, the summit of Hawksbill Mountain is the highest point in Shenandoah National Park as well as the highest point in both Madison and Page Counties.\nThe north face of Hawksbill Peak is a 2,500-foot (760 m) drop into Timber Hollow, which is the largest elevation change in the park.",
  "lang": "en",
  "page": "Hawksbill Mountain"
 },
 "Old Rag Mountain": {
  "title": "Old Rag Mountain",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Old_Rag_from_Skyline_Drive_VA1.jpg/960px-Old_Rag_from_Skyline_Drive_VA1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.5518,
  "lng": -78.3145,
  "about": "老抹布山（英语：Old Rag Mountian）是一座弗吉尼亚州麦迪逊县高3,284英尺（1,001米）的山。该山是蓝岭山脉的一部分，位于仙纳度国家公园内，是公园内最受欢迎的远足目的地。 \n与蓝岭山脉的大多数山形成鲜明对比的是，老抹布山有一个裸露的岩石山顶。",
  "lang": "zh",
  "page": "老抹布山"
 },
 "Shenandoah Caverns": {
  "title": "Shenandoah Caverns",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Caverns.JPG/960px-Caverns.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.7156,
  "lng": -78.6693,
  "site": "http://www.shenandoahcaverns.com",
  "about": "Shenandoah Caverns is a commercial show cave located near Mount Jackson, Virginia, in the Shenandoah Valley. It is the only cavern in Virginia that has elevator access.\nThe Shenandoah Caverns has a mile-long guided tour, and its temperature naturally remains at 54 degrees year-round. Seventeen \"rooms\" of connecting chambers are traveled through during this time.",
  "lang": "en",
  "page": "Shenandoah Caverns"
 },
 "Monticello": {
  "title": "Monticello",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Monticello_reflected.JPG/960px-Monticello_reflected.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.0103,
  "lng": -78.4523,
  "site": "http://www.monticello.org/",
  "about": "蒙蒂塞洛（英语：Monticello）位于美国弗吉尼亚州阿尔伯马尔县的夏洛茨维尔郊外的皮埃蒙特地区，曾经是美国第三任总统托马斯·杰斐逊的住所。他在26岁时继承他父亲的土地后开始设计蒙蒂塞洛，该种植园最初占地5,000 英亩，杰斐逊利用黑奴广泛种植烟草，后来转向种植小麦以应对不断变化的市场。由于其建筑和历史意义，蒙蒂塞洛已被指定为国家历史地标。目前使用的美国5美分硬币（又叫镍币），背面刻有蒙蒂塞洛的图案。蒙蒂塞洛和附近同样由杰斐逊设计的弗吉尼亚大学于1987年入选联合国教科文组织世界遗产名录。\n\n蒙蒂塞洛 (Monticello) 这个名字源自意大利语，意思是“小山”。全称为托马斯・杰斐逊的蒙蒂塞洛庄园。杰斐逊的其他设计包括弗吉尼亚大学和里士满弗吉尼亚州议会大厦等。",
  "lang": "zh",
  "page": "蒙蒂塞洛"
 },
 "University of Virginia": {
  "title": "University of Virginia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/University_of_Virginia_seal.svg/960px-University_of_Virginia_seal.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.0356,
  "lng": -78.5033,
  "site": "https://virginia.edu",
  "about": "弗吉尼亚大学（英文：University of Virginia，简称U.Va.或UVA）是由托马斯·杰斐逊于美国弗吉尼亚州的夏洛茨维尔创建的一所公立研究型大学。三位美国总统（杰斐逊、麦迪逊和门罗）为其最初校董会成员。该校为最初的八所公立常春藤成员，其校区曾是北美唯一名列联合国教育科学文化组织世界遗产名单的高等院校校区。\n在美国历史上，弗吉尼亚大学以其首创建筑、天文和哲学等学术领域而著称，同时也是第一所将教育独立于教会的高校。该校工程和应用科学学院为全美第一所附属于大学的工程学院。",
  "lang": "zh",
  "page": "弗吉尼亚大学"
 },
 "Downtown Mall": {
  "title": "Downtown Mall",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/2008-0830-Charlottesville-DowntownMall.jpg/960px-2008-0830-Charlottesville-DowntownMall.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.0303,
  "lng": -78.48,
  "site": "https://friendsofcville.org/",
  "about": "The Downtown Mall in Charlottesville, Virginia, is one of the longest pedestrian malls in the United States.  Located on Main Street, it runs from 6th St. N.E. to Old Preston Ave., where it extends to Water St., for total length of eight blocks. It is laid with brick and concrete, and home to an array of restaurants, shops, offices and art galleries.  On Fridays in the spring, summer and fall, the Downtown Mall is host to Fridays After Five, a weekly concert series.",
  "lang": "en",
  "page": "Downtown Mall"
 },
 "Michie Tavern": {
  "title": "Michie Tavern",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Vacation05_053.jpg/960px-Vacation05_053.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.0087,
  "lng": -78.4652,
  "site": "http://www.michietavern.com/",
  "about": "Michie Tavern (pronounced ), located in Albemarle County, Virginia, is a Virginia Historic Landmark that was established November 11, 1784 by Scotsman William Michie, though in Earlysville. The Tavern served as the social center of its community and provided travelers with food, drink and lodging. While ceasing operation as a tavern sometime between 1830 and 1850, it remained in the Michie family as a private home until, in 1910, it came to be owned by the Commonwealth of Virginia.",
  "lang": "en",
  "page": "Michie Tavern"
 },
 "Montpelier (Orange, Virginia)": {
  "title": "Montpelier (Orange, Virginia)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/James_Madison%27s_Montpelier_June_2018_front_exterior.jpg/960px-James_Madison%27s_Montpelier_June_2018_front_exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.2197,
  "lng": -78.1694,
  "site": "https://www.montpelier.org/",
  "about": "James Madison's Montpelier, located in Orange County, Virginia, was the plantation house of the Madison family, including Founding Father and fourth president of the United States James Madison and his wife, Dolley. The 2,650-acre (1,070 ha) property is open seven days a week.\nMontpelier was declared a National Historic Landmark and listed on the National Register of Historic Places in 1966. It was included in the Madison-Barbour Rural Historic District in 1991.",
  "lang": "en",
  "page": "Montpelier (Orange, Virginia)"
 },
 "Virginia Museum of Fine Arts": {
  "title": "Virginia Museum of Fine Arts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/E201001_0049_03.jpg/960px-E201001_0049_03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.5564,
  "lng": -77.4747,
  "site": "https://www.vmfa.museum/",
  "about": "弗吉尼亚美术馆（Virginia Museum of Fine Arts），又称VMFA，是美国里士满的一座美术馆。这座美术馆开业于1936年。弗吉尼亚美术馆也是北美展示区域最大的美术馆。在经过整修之后，弗吉尼亚美术馆在2011年重新开业。",
  "lang": "zh",
  "page": "維吉尼亞美術館"
 },
 "Maymont": {
  "title": "Maymont",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Dooley_Mansion_Front_%283579565929%29.jpg/960px-Dooley_Mansion_Front_%283579565929%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.5353,
  "lng": -77.4778,
  "about": "Maymont is a 100-acre (40 ha) Victorian estate and public park in Richmond, Virginia. It contains Maymont Mansion, now a historic house museum, an arboretum, an Italian and Japanese garden, a carriage collection, native wildlife exhibits, a nature center, and a petting zoo.\nIn 1893, James H. Dooley, a wealthy Richmond lawyer and philanthropist, and his wife, Sallie, completed their elaborate Gilded Age estate on a site high above the James River.",
  "lang": "en",
  "page": "Maymont"
 },
 "Lewis Ginter Botanical Garden": {
  "title": "Lewis Ginter Botanical Garden",
  "img": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Botanicalgarden.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 37.6212,
  "lng": -77.4711,
  "site": "http://www.lewisginter.org",
  "about": "Lewis Ginter Botanical Garden is a 50-acre (20 ha) botanical garden in Henrico County, just outside of Richmond, Virginia. It features over a dozen themed gardens, a conservatory, a library, and a café.\nLewis Ginter Botanical Garden also hosts select days, typically July 4 and Labor Day, where admission is free to the community. Lewis Ginter Botanical Garden offers seasonal exhibitions, art exhibitions, special events and seasonal evening hours with live music.",
  "lang": "en",
  "page": "Lewis Ginter Botanical Garden"
 },
 "Virginia State Capitol": {
  "title": "Virginia State Capitol",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/MJK50147_Virginia_State_Capitol.jpg/960px-MJK50147_Virginia_State_Capitol.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.5388,
  "lng": -77.4336,
  "site": "http://legis.state.va.us",
  "about": "弗吉尼亚州议会大厦（英语：Virginia State Capitol）是弗吉尼亚州州政府与州议会的所在地，位于州府里奇蒙。该建筑最初由托马斯·杰斐逊与Charles-Louis Clérisseau在法国构想。1788年，大厦完工。由于多次火灾，现行建筑经历8次重建与翻修。20世纪初，大厦两侧增加了两座裙房。1960年，列入美国国家历史名胜。",
  "lang": "zh",
  "page": "弗吉尼亚州议会大厦"
 },
 "St. John's Episcopal Church (Richmond, Virginia)": {
  "title": "St. John's Episcopal Church (Richmond, Virginia)",
  "img": "https://upload.wikimedia.org/wikipedia/commons/e/e3/StJohnsRichmond.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 37.5314,
  "lng": -77.4197,
  "site": "https://www.historicstjohnschurch.org/",
  "about": "St. John's Church is an Episcopal church located at 2401 East Broad Street in Richmond, Virginia, United States. Formed from several earlier parishes, St. John's is the oldest church in the city of Richmond, Virginia. It was built in 1741 by William Randolph's son, Colonel Richard Randolph; the Church Hill district was named for it.",
  "lang": "en",
  "page": "St. John's Episcopal Church (Richmond, Virginia)"
 },
 "Science Museum of Virginia": {
  "title": "Science Museum of Virginia",
  "img": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Richmond_Science_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 37.5611,
  "lng": -77.4658,
  "site": "http://www.smv.org/",
  "about": "The Science Museum of Virginia is a science museum located in Richmond, Virginia. Established in 1970, it is an agency of the Commonwealth of Virginia. It is housed in the former Broad Street Station, built in 1917.",
  "lang": "en",
  "page": "Science Museum of Virginia"
 },
 "American Civil War Museum": {
  "title": "American Civil War Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/American_Civil_War_Museum_at_Tredegar_Ironworks.jpg/960px-American_Civil_War_Museum_at_Tredegar_Ironworks.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.5404,
  "lng": -77.4295,
  "site": "http://acwm.org",
  "about": "The American Civil War Museum is a multi-site museum in the Greater Richmond Region of central Virginia, dedicated to the history of the American Civil War. The museum operates three sites: The White House of the Confederacy, the American Civil War Museum at Historic Tredegar in Richmond, and the American Civil War Museum at Appomattox. It maintains a comprehensive collection of artifacts, manuscripts, Confederate books and pamphlets, and photographs.",
  "lang": "en",
  "page": "American Civil War Museum"
 },
 "Kings Dominion": {
  "title": "Kings Dominion",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Kings_Dominion_-_Eiffel_Tower_replica.jpg/960px-Kings_Dominion_-_Eiffel_Tower_replica.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.84,
  "lng": -77.445,
  "site": "https://www.sixflags.com/kingsdominion",
  "about": "Kings Dominion is an amusement park in Doswell, Virginia, United States, twenty miles (30 km) north of Richmond and 75 miles (120 km) south of Washington, D.C. Owned and operated by Six Flags, the 280-acre (1.1 km2) park opened to the public on May 3, 1975, featuring over 60 rides, shows and attractions including 13 roller coasters and a 20-acre (8.1 ha) water park. Its name is derived from its sister park, Kings Island near Cincinnati, and the nickname for the Commonwealth of Virginia, \"Old Dominion.\"",
  "lang": "en",
  "page": "Kings Dominion"
 },
 "Metro Richmond Zoo": {
  "title": "Metro Richmond Zoo",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Metro_Richmond_Zoo.jpg/960px-Metro_Richmond_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.3818,
  "lng": -77.7674,
  "site": "http://www.metrorichmondzoo.com",
  "about": "Metro Richmond Zoo is a privately owned, for-profit zoo in Chesterfield County, Virginia. It is located in the central Virginia area, off of U.S. Route 360 (Hull Street Road), about 20 miles southwest of Richmond. Metro Richmond Zoo encompasses about 70 acres (28 ha) and houses around 2,000 animals representing over 190 species, including reticulated giraffe, white rhinoceros, snow leopard, cheetah and Grant's zebra.",
  "lang": "en",
  "page": "Metro Richmond Zoo"
 },
 "Colonial Williamsburg": {
  "title": "Colonial Williamsburg",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Colonial_Williamsburg_%283205781804%29.jpg/960px-Colonial_Williamsburg_%283205781804%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.2714,
  "lng": -76.7,
  "site": "http://www.history.org",
  "about": "殖民地威廉斯堡（英语：Colonial Williamsburg）是美国弗吉尼亚州威廉斯堡市的一个历史保护区域。18世纪时，威廉斯堡曾是弗吉尼亚州的首府。但至美国革命战争后，威廉斯堡失去其重要的地位。直到20世纪早期， 牧师博士古德温与一些人和组织一起致力保存有历史价值的殖民地时代的建筑。在工程里，被重建的有威廉斯堡，詹姆斯镇和约克镇，这三城镇由殖民地大路相连，并被称为弗吉尼亚历史三角。但在这三个重建的城镇当中，最著名的就是殖民地威廉斯堡。",
  "lang": "zh",
  "page": "殖民地威廉斯堡"
 },
 "College of William & Mary": {
  "title": "College of William & Mary",
  "img": "",
  "lat": 37.2708,
  "lng": -76.7083,
  "site": "https://www.wm.edu/",
  "about": "威廉与玛丽学院（英语：College of William & Mary，W&M，或威廉玛丽学院）是一所位于美国弗吉尼亚州威廉斯堡的著名小型公立大学，创立于1693年，是美国历史第二悠久的大学，校史仅次于哈佛大学，同时是最古老的公立大学之一，校园极具历史价值，更是公立常春藤之一，也是唯一的一所由伦敦纹章院颁发纹章的美国大学。\n校园所在地威廉斯堡是历史名城，位于美国首都华盛顿特区以南150英里，距州府里士满和美国最大军港诺福克均50英里，距北美最早的英国人定居地詹姆斯镇只有几分钟的车程。",
  "lang": "zh",
  "page": "威廉與瑪麗學院"
 },
 "Jamestown Settlement": {
  "title": "Jamestown Settlement",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Jamestown_Settlement_fort_interior.jpg/960px-Jamestown_Settlement_fort_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.2227,
  "lng": -76.7862,
  "site": "http://www.historyisfun.org/jamestown-settlement.htm",
  "about": "Jamestown Settlement is a living history museum operated by the Commonwealth of Virginia, created in 1957 as Jamestown Festival Park for the 350th anniversary celebration. Today it includes a recreation of James Fort, a Powhatan Native American town, indoor and outdoor displays, and replicas of the original settlers' ships: the Susan Constant, Godspeed, and Discovery.",
  "lang": "en",
  "page": "Jamestown Settlement"
 },
 "Historic Jamestown": {
  "title": "Historic Jamestown",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/View_of_James_Town_Island%2C_Captain_John_Smith_Statue.jpg/960px-View_of_James_Town_Island%2C_Captain_John_Smith_Statue.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.2097,
  "lng": -76.7789,
  "site": "https://www.nps.gov/jame/index.htm",
  "about": "Historic Jamestowne is the cultural heritage site that was the location of the 1607 James Fort and the later 17th-century town of Jamestown in America. It is located on Jamestown Island, on the James River at Jamestown, Virginia, and operated as a partnership between Preservation Virginia (formerly known as the Association for the Preservation of Virginia Antiquities) and the U.S. National Park Service as part of Colonial National Historical Park.",
  "lang": "en",
  "page": "Historic Jamestown"
 },
 "Jamestown Ferry": {
  "title": "Jamestown Ferry",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Pocahontas_on_the_James_%2818136663010%29.jpg/960px-Pocahontas_on_the_James_%2818136663010%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.2009,
  "lng": -76.7844,
  "about": "The Jamestown Ferry (also known as the Jamestown-Scotland Ferry) is a free automobile and bus ferry service across a navigable portion of the James River in Virginia. It carries State Route 31, connecting Jamestown in James City County with Scotland Wharf in Surry County.\nThe service provides the only vehicle crossing of the river between the James River Bridge downstream at Newport News and the Benjamin Harrison Memorial Bridge upriver near Hopewell.",
  "lang": "en",
  "page": "Jamestown Ferry"
 },
 "Colonial National Historical Park": {
  "title": "Colonial National Historical Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Yorktown_monument1.jpg/960px-Yorktown_monument1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.2192,
  "lng": -76.5172,
  "site": "https://www.nps.gov/colo/index.htm",
  "about": "Colonial National Historical Park is a large national historical park located in the Hampton Roads region of Virginia operated by the National Park Service. It protects and interprets several sites relating to the Colony of Virginia and the history of the United States more broadly. These range from the site of the first English settlement at Jamestown, to the battlefields of Yorktown where the British Army was defeated in the American Revolutionary War. Over 3 million people visit the park each year.",
  "lang": "en",
  "page": "Colonial National Historical Park"
 },
 "Busch Gardens Williamsburg": {
  "title": "Busch Gardens Williamsburg",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Busch_Gardens_Williamsburg_Main_Gate.jpg/960px-Busch_Gardens_Williamsburg_Main_Gate.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.2347,
  "lng": -76.6444,
  "site": "http://seaworldparks.com/buschgardens-williamsburg",
  "about": "Busch Gardens Williamsburg (formerly Busch Gardens Europe and Busch Gardens: The Old Country) is a 422-acre (1.71 km2) amusement park in James City County near Williamsburg, Virginia, United States, located approximately 60 miles (100 km) northwest of Virginia Beach. The park was developed by Anheuser-Busch (A-B) and is owned by United Parks & Resorts as one of the two currently operating Busch Gardens parks.",
  "lang": "en",
  "page": "Busch Gardens Williamsburg"
 },
 "Water Country USA": {
  "title": "Water Country USA",
  "img": "",
  "lat": 37.2625,
  "lng": -76.6356,
  "about": "水世界（英语：Water Country USA）是一个以水为主题的主题乐园，位于美国弗吉尼亚州的威廉斯堡。这是中大西洋州份最大的水上乐园，它有不少娱乐、商店和餐馆，更有50年代或60年代的冲浪题材。",
  "lang": "zh",
  "page": "水世界"
 },
 "Williamsburg Premium Outlets": {
  "title": "Williamsburg Premium Outlets",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Williamsburg_Premium_Outlets.jpg/960px-Williamsburg_Premium_Outlets.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.3194,
  "lng": -76.7368,
  "about": "Williamsburg Premium Outlets, formerly Prime Outlets and Berkeley Commons, is an outlet shopping complex located in James City County, Virginia, United States, near Williamsburg. It was built in 1988 by McArthur/Glen Group of Washington, D.C. The shopping center has 135 stores, and it is owned and operated by Premium Outlets, a division of Simon Property Group. The mall was renovated in 2008.\nOn November 23, 2024, a fire started under the back overflow parking lot, which caused part of the lot to collapse.",
  "lang": "en",
  "page": "Williamsburg Premium Outlets"
 },
 "Virginia Beach Oceanfront": {
  "title": "Virginia Beach Oceanfront",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/VB_Oceanfront.jpg/960px-VB_Oceanfront.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 36.8425,
  "lng": -75.9725,
  "about": "Virginia Beach Oceanfront refers to the three mile (4.8 km) long (8.2 m [27 ft] wide) boardwalk and North End residential areas in eastern Virginia Beach on the Atlantic Coast. It is located North of the Rudee Inlet Bridge and directly southeast of First Landing State Park, which includes pathways of the boardwalk itself, Atlantic Avenue, and Pacific Avenue. Virginia Beach is a resort city, and the Oceanfront is a primary tourist attraction.",
  "lang": "en",
  "page": "Virginia Beach Oceanfront"
 },
 "Virginia Aquarium": {
  "title": "Virginia Aquarium",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/VirginiaAquariumEntrance.jpg/960px-VirginiaAquariumEntrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 36.821,
  "lng": -75.9838,
  "site": "http://www.virginiaaquarium.com/",
  "about": "The Virginia Aquarium & Marine Science Center, formerly known as the Virginia Marine Science Museum, is an aquarium and marine science museum located in Virginia Beach, Virginia, just south of Rudee Inlet.  The exhibits at the museum are contained in over 800,000 US gallons (3,028,000 L) of fresh and saltwater displays.",
  "lang": "en",
  "page": "Virginia Aquarium"
 },
 "First Landing State Park": {
  "title": "First Landing State Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/First-landing-swamp-medabpan.com_%287352136860%29.jpg/960px-First-landing-swamp-medabpan.com_%287352136860%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 36.9061,
  "lng": -76.0153,
  "site": "https://www.dcr.virginia.gov/state-parks/first-landing",
  "about": "First Landing State Park (formerly Seashore State Park) offers recreational opportunities at Cape Henry in the independent city of Virginia Beach, Virginia.  As the first planned state park of Virginia, First Landing is listed on the National Register of Historic Places as Seashore State Park Historic District. A portion of the park is listed as a National Natural Landmark as part of the Seashore Natural Area.",
  "lang": "en",
  "page": "First Landing State Park"
 },
 "Cape Henry Lighthouses": {
  "title": "Cape Henry Lighthouses",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Fort_Story_lighthouses.jpg/960px-Fort_Story_lighthouses.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 36.9256,
  "lng": -76.0083,
  "about": "The Cape Henry Lighthouses are a pair of lighthouses at Cape Henry, the landform marking the southern entrance to the Chesapeake Bay in the U.S. state of Virginia.  The location has long been important for the large amount of ocean-going shipping traffic for the harbors, its rivers, and shipping headed to ports on the bay. The original lighthouse was the first authorized by the U.S. government, dating from 1792.",
  "lang": "en",
  "page": "Cape Henry Lighthouses"
 },
 "Military Aviation Museum": {
  "title": "Military Aviation Museum",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/MAMUSAirForceHangar.jpg/960px-MAMUSAirForceHangar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 36.6788,
  "lng": -76.0281,
  "site": "https://www.militaryaviationmuseum.org/",
  "about": "The Military Aviation Museum is located in Virginia Beach, Virginia, and houses one of the world's largest private collections of warbirds in flying condition. It includes examples from Germany, France, Italy, Russia, the United Kingdom, and the United States, from both World War I and World War II. The collection contains aircraft ranging from the 1910s to the early 1950s.",
  "lang": "en",
  "page": "Military Aviation Museum"
 },
 "Chesapeake Bay Bridge–Tunnel": {
  "title": "Chesapeake Bay Bridge–Tunnel",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/2017-07-12_11_23_10_View_south_along_U.S._Route_13_%28Chesapeake_Bay_Bridge-Tunnel%29_crossing_the_North_Channel_of_the_Chesapeake_Bay_in_Northampton_County%2C_Virginia.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.cbbt.com",
  "about": "切萨皮克湾隧桥 （Chesapeake Bay Bridge–Tunnel，CBBT）为全长23-英里（37-千米）的隧桥，穿过切萨皮克湾，并将德玛瓦半岛的弗吉尼亚东海岸，连接到弗吉尼亚海滩与弗吉尼亚汉普顿锚地的大都会区。车辆轮渡服务在20世纪30年代开始运载来自南汉普顿锚地与弗吉尼亚半岛的车辆，直到1964年隧桥完工，它才被取代。\n隧桥起初由12英里（19千米）栈桥，两个1-英里（1.6-千米）长隧道，四个人工岛，两个高架桥，大约2英里（3.2千米）堤道，和5.5英里（8.9千米）引道组成——横过切萨皮克湾并维持了顶针浅滩（Thimble Shoals）和切萨皮克航道上的交通。该系统是世界上仅有的12个隧桥系统中的一个，其中有三个在汉普顿锚地。\n自开放以后，切萨皮克湾隧桥已经通过超过了1亿辆车。 大桥设施承载着13号美国国道——弗吉尼亚州东海岸南北向的主要公路，而且，作为东海岸长期的海洋公路，大桥也提供着给弗吉尼亚州东海岸及南汉普顿锚地之间连接的道路，同时也是另一条连接东北区域与诺福克和卡罗来纳中间区域的公路。",
  "lang": "zh",
  "page": "切萨皮克湾隧桥"
 },
 "Nauticus": {
  "title": "Nauticus",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Nauticuscampus2.jpg/960px-Nauticuscampus2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 36.8474,
  "lng": -76.2944,
  "site": "http://www.nauticus.org",
  "about": "Nauticus is a maritime-themed science center and museum located on the downtown waterfront in Norfolk, Virginia, also known as the National Maritime Center.",
  "lang": "en",
  "page": "Nauticus"
 },
 "MacArthur Memorial": {
  "title": "MacArthur Memorial",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/MacArthur_Memorial.jpg/960px-MacArthur_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "site": "http://www.macarthurmemorial.org",
  "about": "The MacArthur Memorial is a memorial, museum, and research center about the life of General Douglas MacArthur. It consists of three buildings on MacArthur Square in Norfolk, Virginia.\nMacArthur never lived in Norfolk but his mother, Mary Pinkney \"Pinky\" Hardy MacArthur, was born and raised in Norfolk and he had fond memories of visiting her family home, Riveredge, as a boy.",
  "lang": "en",
  "page": "MacArthur Memorial"
 },
 "Chrysler Museum of Art": {
  "title": "Chrysler Museum of Art",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Chryslermuseum.jpg/960px-Chryslermuseum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 36.857,
  "lng": -76.292,
  "site": "http://www.chrysler.org",
  "about": "The Chrysler Museum of Art is an art museum on the border between downtown and the Ghent district of Norfolk, Virginia. The museum was founded in 1933 as the Norfolk Museum of Arts and Sciences.  In 1971, automotive heir Walter P. Chrysler Jr. (whose wife, Jean Outland Chrysler, was a native of Norfolk) donated most of his extensive collection to the museum. This single gift significantly expanded the museum's collection, making it one of the major art museums in the Southeastern United States.",
  "lang": "en",
  "page": "Chrysler Museum of Art"
 },
 "Norfolk Botanical Garden": {
  "title": "Norfolk Botanical Garden",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Rose_Garden_-_NATO_Vista_Bridge_3_NBG_LR.jpg/960px-Rose_Garden_-_NATO_Vista_Bridge_3_NBG_LR.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 36.9028,
  "lng": -76.2061,
  "site": "http://www.norfolkbotanicalgarden.org",
  "about": "The Norfolk Botanical Garden (158 acres) is a botanical garden with arboretum located at 6700 Azalea Garden Road, Norfolk, Virginia.",
  "lang": "en",
  "page": "Norfolk Botanical Garden"
 },
 "Virginia Zoological Park": {
  "title": "Virginia Zoological Park",
  "img": "https://upload.wikimedia.org/wikipedia/commons/0/09/Norfolk_Zoo_Entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 36.8786,
  "lng": -76.2774,
  "site": "http://www.virginiazoo.org",
  "about": "The Virginia Zoological Park, commonly known as the Virginia Zoo, is a 53-acre (21 ha) zoo located adjacent to Lafayette Park in Norfolk, Virginia, United States. The zoo opened in 1900, and was accredited by the Association of Zoos and Aquariums (AZA) in 1987.",
  "lang": "en",
  "page": "Virginia Zoological Park"
 },
 "Mariners' Museum and Park": {
  "title": "Mariners' Museum and Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/The_Mariners%27_Museum_-_Newport_News%2C_Virginia.jpg/960px-The_Mariners%27_Museum_-_Newport_News%2C_Virginia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.055,
  "lng": -76.4878,
  "site": "https://www.marinersmuseum.org/",
  "about": "The Mariners' Museum and Park is located in Newport News, Virginia, United States. Designated as America's National Maritime Museum by Congress, it is one of the largest maritime museums in North America. The Mariners' Museum Library contains the largest maritime history collection in the Western Hemisphere.",
  "lang": "en",
  "page": "Mariners' Museum and Park"
 },
 "Virginia Air and Space Science Center": {
  "title": "Virginia Air and Space Science Center",
  "img": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Virginia_Air_and_Space_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 37.0239,
  "lng": -76.3445,
  "site": "http://www.vasc.org",
  "about": "The Virginia Air and Space Science Center is a museum and educational facility in Hampton, Virginia that also serves as the visitors center for NASA's Langley Research Center and Langley Air Force Base. The museum also features an IMAX digital theater and offers summer aeronautic- and space-themed camps for children.\nThe museum includes the Apollo 12 Command Module Yankee Clipper.",
  "lang": "en",
  "page": "Virginia Air and Space Science Center"
 },
 "Fort Monroe": {
  "title": "Fort Monroe",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Fort_Monroe_Aerial.jpg/960px-Fort_Monroe_Aerial.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.0036,
  "lng": -76.3075,
  "site": "https://fortmonroe.org/",
  "about": "门罗堡（英语：Fort Monroe）位于美国的弗吉尼亚半岛的老波因特康弗特,附近是汉普顿锚地和切塞皮克湾的河口。 1634年,门罗堡成为了伊丽莎白河郡的一部分,1643年和伊丽莎白河郡形成伊丽莎白市县。\n门罗堡是用以纪念美国的詹姆斯·门罗总统。\n门罗堡是美国内战有非常重要地位。1860年12月20日,南卡罗来纳州第一个脱离联邦。四个月以后,1861年4月12日,查尔斯顿 (南卡罗来纳州)(Charleston)的萨姆特堡引爆美国内战。五天以后,弗吉尼亚成了第八个脱离联邦的州。\n1861年5月27日,联邦攻占了门罗堡,使门罗堡获得\"自由之堡\"的绰号,因为任何一名奴隶到达门罗堡就会是自由的。\n在汉普顿锚地海战时,联邦以门罗堡为基地,使他们有足够的军人援助他们。",
  "lang": "zh",
  "page": "門羅堡"
 },
 "Chincoteague National Wildlife Refuge": {
  "title": "Chincoteague National Wildlife Refuge",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Chincoteague_National_Wildlife_Refuge_1.jpg/960px-Chincoteague_National_Wildlife_Refuge_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.9542,
  "lng": -75.3167,
  "site": "https://www.fws.gov/refuge/chincoteague",
  "about": "The Chincoteague National Wildlife Refuge is a 14,000-acre (57 km2) wildlife preserve operated by the U.S. Fish & Wildlife Service. It is primarily located on the Virginia half of Assateague Island with portions (only about 3%) located on the Maryland side of the island, as well as Morris Island and Wildcat Marsh. Mostly composed of beach, dunes, marsh, and maritime forest, the refuge contains a large variety of wildlife, including the Chincoteague pony.",
  "lang": "en",
  "page": "Chincoteague National Wildlife Refuge"
 },
 "Wallops Flight Facility": {
  "title": "Wallops Flight Facility",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/NASA_logo_%282023_colors%29.svg/960px-NASA_logo_%282023_colors%29.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.9333,
  "lng": -75.4678,
  "site": "https://www.nasa.gov/centers/wallops/",
  "about": "瓦洛普斯飞行设施（Wallops Flight Facility）是一座位于美国弗吉尼亚州东岸瓦勒普斯岛的火箭发射场，位于德玛瓦半岛以东，距诺福克东北偏北约100英里（160公里）。\n瓦洛普斯飞行设施由位于马里兰州格林贝尔特的戈达德太空飞行中心运营，主要用于支援美国国家航空航天局和其他联邦机构的科学和探索任务。 WFF 拥有广泛的仪器设备，可支援发射十几种类型的探空火箭；小型消耗性亚轨道和轨道火箭；携带用于大气和天文研究的科学仪器的高空气球飞行；并利用其研究机场进行航空研究飞机（包括无人机）的飞行测试。",
  "lang": "zh",
  "page": "瓦洛普斯飛行設施"
 },
 "Harpers Ferry National Historical Park": {
  "title": "Harpers Ferry National Historical Park",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/2010-09-02-Harpers-Ferry-From-Maryland-Heights-Panorama-Crop.jpg/960px-2010-09-02-Harpers-Ferry-From-Maryland-Heights-Panorama-Crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.3228,
  "lng": -77.7297,
  "site": "https://www.nps.gov/hafe/index.htm",
  "about": "Harpers Ferry National Historical Park, originally Harpers Ferry National Monument, is located at the confluence of the Potomac and Shenandoah rivers in and around Harpers Ferry, West Virginia. The park includes the historic center of Harpers Ferry, notable as a key 19th-century industrial area and as the scene of John Brown's failed abolitionist uprising. It contains the most visited historic site in the state of West Virginia, John Brown's Fort.",
  "lang": "en",
  "page": "Harpers Ferry National Historical Park"
 },
 "Jefferson Rock": {
  "title": "Jefferson Rock",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Jefferson_Rock%2C_Harpers_Ferry%2C_WV_-_looking_east.jpg/960px-Jefferson_Rock%2C_Harpers_Ferry%2C_WV_-_looking_east.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.3226,
  "lng": -77.7333,
  "about": "Jefferson Rock is a rock formation on the Appalachian Trail in Harpers Ferry, West Virginia. It consists of several large masses of Harpers shale, piled one upon the other, that overlook the Shenandoah River just prior to its confluence with the Potomac River. It was added to the National Register of Historic Places as a contributing property of the Harpers Ferry National Historical Park on October 15, 1966.",
  "lang": "en",
  "page": "Jefferson Rock"
 },
 "Berkeley Springs State Park": {
  "title": "Berkeley Springs State Park",
  "img": "https://upload.wikimedia.org/wikipedia/commons/9/96/BerkeleySpringsSP_WestVirginia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 39.6267,
  "lng": -78.2278,
  "site": "https://wvstateparks.com/park/berkeley-springs-state-park/",
  "about": "Berkeley Springs State Park is a state park situated in Berkeley Springs, West Virginia, United States. The centerpiece of the Park is its historic mineral spa. These waters were celebrated for their medicinal or restorative powers and were generally taken internally for digestive disorders, or bathed in for stress relief. Native Americans visited these springs as did George Washington.",
  "lang": "en",
  "page": "Berkeley Springs State Park"
 },
 "Manhattan": {
  "title": "Manhattan",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg/960px-View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7127,
  "lng": -74.0059,
  "site": "http://manhattanbp.nyc.gov/html/home/home.shtml",
  "about": "曼哈顿（英语：Manhattan，/mænˈhætən, mən-/）是美国纽约市五个行政区之中人口最稠密的一个区，范围与纽约县（New York County）相同。这个行政区主要由曼哈顿岛组成，并由东河、哈得孙河以及哈莱姆河包围，并同时包括邻近的一些小岛屿和唯一在北美本土大陆上的飞地大理石山。曼哈顿被形容为整个美国的经济和文化中心，也是联合国总部大楼的所在地。下曼哈顿的华尔街是世上其中一个最重要的金融中心，有高达1.2万亿的本地生产总值，并拥有纽约证券交易所与纳斯达克这两个证券交易所。它的房地产市场也是全世界最昂贵之一，此外有许多跨国企业在此设立总部。\n纽约县是美国全国人口最稠密的县。根据2010年的美国人口调查，它拥有1,585,873的居民，面积22.96平方英里（59.5平方千米），即平均每平方英里有69,071的人口（26,668人/km²），也使它成为世界上人口最稠密的地方之一。它也是全国其中一个最富有的地方，在2005年便有近$100,000的PCI。它是纽约市仅次于布鲁克林和皇后区后人口最多的行政区，却是面积最小的。\n由于每年有高达5,000万的游客到访纽约市，故曼哈顿的不少景点都是世界知名的。",
  "lang": "zh",
  "page": "曼哈頓"
 },
 "Brooklyn": {
  "title": "Brooklyn",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Brooklyn_skyline.jpg/960px-Brooklyn_skyline.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.65,
  "lng": -73.95,
  "site": "http://www.brooklyn-usa.org",
  "about": "布鲁克林（英语：Brooklyn，当地汉语人士又称布碌仑或布禄仑，源自荷兰语“Breuckelen”（布勒克伦），意即湖沼）为美国纽约市的五个行政区之一，也就是纽约州的“国王县”（Kings County），也译作“金斯县”，为纽约州人口最多的县份。布鲁克林位于曼哈顿东南部，东连皇后区。在纽约市五大区中，为人口最多的一区，有250万居民。若将每个行政区划为一座城市，单以人口比较，布鲁克林将为美国第三大城，次于洛杉矶和芝加哥。\n布鲁克林市是一座独立法人城市（以前是纽约州宪法规定的授权镇），直到1898年1月1日。1898年，布鲁克林根据《大纽约宪章》与其他城市，行政区和县合并，形成了现代的纽约市。布鲁克林的官方座右铭是自治市镇的印章和旗帜上的Eendraght Maeckt Maght，该词源于早期的现代荷兰语。\n布鲁克林在19世纪时有许多昵称，其中有“树之城”（City of Trees）、“家之城”（City of Homes）和“教堂之城”（City of Churches），今日则综合称为“家与教会的自治市”（Borough of Homes and Churches）。",
  "lang": "zh",
  "page": "布鲁克林区"
 },
 "Queens": {
  "title": "Queens",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Flushing_Meadows_May_2024_64.jpg/960px-Flushing_Meadows_May_2024_64.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7136,
  "lng": -73.8281,
  "site": "http://www.queensbp.org/",
  "about": "皇后区（英语：Queens），又译作昆斯区，是美国纽约市的五个行政区之一，也是其中面积最大、人口第二多的行政区。其范围和纽约州皇后县或昆斯县（英语：Queens County）相同。区名的“皇后”指英格兰国王查理二世的王后布拉干萨的凯瑟琳。\n皇后区位于长岛的西半部。纽约市主要的三个机场中，两个就坐落于皇后区，分别是肯尼迪国际机场和拉瓜地亚机场。这些机场在世界上是数一数二的忙碌，让皇后区的上空成为全国最拥塞的空域。皇后区的法拉盛草原可乐娜公园是1939年世界博览会和1964年世界博览会的举办场地，公园内有大地球仪、美国网球公开赛的主场馆美国网球协会比莉·珍·金网球中心和纽约大都会棒球队的主场花旗球场。",
  "lang": "zh",
  "page": "皇后區"
 },
 "The Bronx": {
  "title": "The Bronx",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Yankee_Stadium_overhead_2010.jpg/960px-Yankee_Stadium_overhead_2010.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8372,
  "lng": -73.8861,
  "site": "http://bronxboropres.nyc.gov/",
  "about": "布朗克斯（英语：The Bronx，发音：/brɒŋks/；又译勃朗市、布朗士）为美国纽约市五个行政区之中最北的一个，与纽约州下五个县之一的布朗克斯县（Bronx County）边界线相同，后者是纽约州62个县之一。\n布朗克斯区拥有最多公园用地，纽约洋基队的主场位于此。居民主要以非洲和拉丁美洲后裔居民为主，是纽约有名的贫民区，犯罪率在全国乃属前列。1970至1980年代时布朗克斯区住宅区常发生纵火案，直到1990年代初纽约市政府大力打击后才有所改善。自2000年起，随着纽约市犯罪率下降，布朗克斯的犯罪率也降至了多年以来的低点。\n布朗克斯的社区也是差异巨大。即有贫民窟，也有中产阶级以及富人社区。布朗克斯南部是巨大的贫民窟，主要都是以政府楼构成。不过近年来，该地区有许多发展，包括新洋基球场。中产阶级的社区有Riverdale, Fieldston, Spuyten Duyvil, Schuylerville, Pelham Bay, Pelham Gardens, Morris Park, and Country Club。",
  "lang": "zh",
  "page": "布朗克斯"
 },
 "Staten Island": {
  "title": "Staten Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Look_out_point_%28cropped%29.jpg/960px-Look_out_point_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.5719,
  "lng": -74.1469,
  "site": "https://www.statenislandusa.com/",
  "about": "斯塔滕岛（英语：Staten Island，/ˈstætən/ STAT-ən），美国华侨侨界称史丹顿岛或史德顿岛，是纽约市下辖的五个行政区之一，并与纽约州下辖的里士满县行政范围完全重叠。相对于纽约市其他四个区，斯塔滕为纽约市位置较遥远、人口最稀疏，且呈现较多自然景观、开发程度也较低的一区。",
  "lang": "zh",
  "page": "史泰登岛"
 },
 "Long Island": {
  "title": "Long Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Montauk_01.jpg/960px-Montauk_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8,
  "lng": -73.3,
  "about": "长岛（英语：Long Island）是位于北美洲大西洋岸的岛屿，行政上隶属美国纽约州；长190公里，宽约20-30公里，从纽约港伸入北大西洋；向北，隔长岛海湾与康涅狄格州、罗德岛州相望；向南是北大西洋在北美洲边上的大海湾；长岛东端分为南北两个叉，分别称为南叉和北叉。",
  "lang": "zh",
  "page": "長島"
 },
 "The Hamptons": {
  "title": "The Hamptons",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Locator_map_of_the_Hamptons.png/960px-Locator_map_of_the_Hamptons.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.8849,
  "lng": -72.5011,
  "about": "汉普顿地区（英语：The Hamptons）是纽约市长岛东端的一部分，由南安普敦镇和东汉普顿镇组成，它们共同构成长岛在纽约州萨福克县南叉半岛部分。汉普顿地区是受欢迎的海滨度假胜地，并且是美国东北部历史最悠久的夏季度假村之一。\n长岛铁路的蒙托克支线、蒙托克高速公路途经此处，而渡轮则可到达加德纳斯岛、纽约市和康涅狄格州新伦敦。",
  "lang": "zh",
  "page": "漢普頓地區"
 },
 "Hudson Valley": {
  "title": "Hudson Valley",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/BrunswickAutumn.JPG/960px-BrunswickAutumn.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42,
  "lng": -74,
  "about": "哈德逊河谷（Hudson Valley）或译哈德逊谷是美国纽约州哈德逊河周围形成的一条河谷，此谷北起奥尔巴尼和特洛伊，南至扬克斯。",
  "lang": "zh",
  "page": "哈德遜河谷"
 },
 "Catskill Mountains": {
  "title": "Catskill Mountains",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Central_Catskills_from_Twin_south_summit.jpg/960px-Central_Catskills_from_Twin_south_summit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.9986,
  "lng": -74.3864,
  "about": "卡茨基尔山（英语：Catskills Mountains或the Catskills）是美国纽约州哈得孙河以西、奥本尼西南方的一处高原，是阿利根尼高原的最东部。东部陡峭，向西渐见平缓。最高点斯莱德山海拔1,274米（4,180英尺）。\n由于保留着自然风光，而且距离纽约市不远，自20世纪初开始东欧移民逢假期都在这里，避开都市生活的压力，因而这里又被称作罗宋汤带（Borscht Belt，又译波希特带）。",
  "lang": "zh",
  "page": "卡茨基尔山"
 },
 "Albany, New York": {
  "title": "Albany, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Albany%2C_New_York.jpg/960px-Albany%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.6525,
  "lng": -73.7572,
  "site": "http://www.albanyny.gov/",
  "about": "奥尔巴尼（英语：Albany）是美国纽约州首府，1686年取得特许状，1797年成为州府。奥尔巴尼位于哈得孙河畔，距纽约、波士顿的路程几乎成一个等边三角形，乘巴士旅行的时间约二至三个多小时左右。",
  "lang": "zh",
  "page": "奥尔巴尼"
 },
 "Saratoga Springs, New York": {
  "title": "Saratoga Springs, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Downtown_Saratoga_Springs.jpg/960px-Downtown_Saratoga_Springs.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0831,
  "lng": -73.7844,
  "site": "http://www.saratoga-springs.org/",
  "about": "萨拉托加泉（Saratoga Springs）是美国纽约州萨拉托加郡的一个城市，常简称为萨拉托加（Saratoga）。2010年人口普查时，萨拉托加泉有人口26,586人。",
  "lang": "zh",
  "page": "薩拉托加泉"
 },
 "Lake George (New York)": {
  "title": "Lake George (New York)",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Lake_George_aerial_view_2025.jpg/960px-Lake_George_aerial_view_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6222,
  "lng": -73.5467,
  "about": "乔治湖 （英语：Lake George）是美国纽约州的一个湖泊，位于阿第伦达克山脉东南麓，呈西南东北走向。面积113平方公里。长54公里，阔1.7至5公里。湖水经一条小河连接到尚普兰湖，最终经圣罗伦斯河注入大西洋。\n1609年法国探险家山姆·德·尚普兰成为到访当地的第一个欧洲人，但未有为其命名。1646年法国传教士命名为Lac du Saint-Sacrement。1755年英国军队在湖的南岸建立堡垒并改湖名为乔治湖，以纪念英王乔治二世。\n自19世纪末以来，吸引了不少富有的旅客。",
  "lang": "zh",
  "page": "喬治湖 (紐約州)"
 },
 "Lake Placid, New York": {
  "title": "Lake Placid, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Lake_Placid_from_McKenzie_Mountain.jpg/960px-Lake_Placid_from_McKenzie_Mountain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.2856,
  "lng": -73.9853,
  "site": "http://www.lake-placid.ny.us/",
  "about": "普莱西德湖村（英语：Lake Placid），又译宁静湖村、静湖村，是美国纽约州艾塞克斯县阿迪朗达克山脉中一个村庄。根据2000年人口普查，普莱西德湖村有2,638人。村庄因附近的普莱西德湖而得名。\n普莱西德湖村靠近普拉茨堡（Plattsburgh）市西南40英里的北埃尔巴（North Elba）中心。普莱西德湖与附近的萨拉纳克湖（Saranac Lake）和塔珀湖（Tupper Lake）组成了所谓三湖区域。\n普莱西德湖村以举办1932年冬季奥林匹克运动会、1980年冬季奥林匹克运动会而闻名，不过美国人记得这个小村是因为1980年在这里进行的一场美国对苏联的冰球比赛，后来被称作冰上的奇迹（Miracle on Ice）。一群美国大学生和业余球员4-3击败了大热门苏联国家冰球队，并在两天后赢得了奥运会金牌。这次胜利经常被列为美国体育史上最伟大的胜利。埃里克·海登在这里夺得5块奥运会金牌。1972年冬季世界大学生运动会也在此举行。2023年该地也举办第三十一届冬季世界大学生运动会。",
  "lang": "zh",
  "page": "普莱西德湖村"
 },
 "Old Forge, New York": {
  "title": "Old Forge, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/TYPICAL_TOURIST-TYPE_SHOP%2C_IN_SOUVENIR_VILLAGE%2C_AT_OLD_FORGE_NEW_YORK%2C_IN_THE_ADIRONDACK_FOREST_PRESERVE_-_NARA_-_554458.jpg/960px-TYPICAL_TOURIST-TYPE_SHOP%2C_IN_SOUVENIR_VILLAGE%2C_AT_OLD_FORGE_NEW_YORK%2C_IN_THE_ADIRONDACK_FOREST_PRESERVE_-_NARA_-_554458.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.7064,
  "lng": -74.9692,
  "about": "旧福奇（英语：Old Forge）是位于美国纽约州赫基默县的普查规定居民点。",
  "lang": "zh",
  "page": "舊福奇 (紐約州)"
 },
 "Cooperstown, New York": {
  "title": "Cooperstown, New York",
  "img": "https://upload.wikimedia.org/wikipedia/commons/9/96/Cooperstown_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 42.6972,
  "lng": -74.9269,
  "site": "http://www.cooperstownny.org/",
  "about": "库珀斯敦（英语：Cooperstown）是美国纽约州奥齐戈县的一个村和县城。 村的大部分地区位于奥齐戈镇内，但东部部分地区则位于米德尔菲尔德镇。此镇的名称来自于1785年买下这地区土地的商人William Cooper。 \n库珀斯敦最着名的是美国国家棒球名人堂暨博物馆的建筑，于1939年开业，因此“库珀斯敦”也成为美国棒球名人堂的代称。 农民博物馆，芬尼莫尔艺术博物馆，Glimmerglass歌剧院和纽约州历史协会也在这里。除此以外，奥齐戈湖和精美的维多利亚式建筑也是该地特色。这个村历史悠久，1900年前核心大部分是1980年被列入国家史迹名录的库珀斯敦历史街区。 其边界在1997年增加，确定了更多的贡献财产。\n截至2010年人口普查，该村人口为1,852人。",
  "lang": "zh",
  "page": "库珀斯敦 (纽约州)"
 },
 "Syracuse, New York": {
  "title": "Syracuse, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Syracuse%2C_New_York_skyline_%28cropped%29.jpg/960px-Syracuse%2C_New_York_skyline_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0469,
  "lng": -76.1444,
  "site": "http://www.syracuse.ny.us",
  "about": "锡拉丘兹（英语：Syracuse，又译雪城）是位于美国纽约州中心的主要城市，由纽约州奥农多加县管辖。锡拉丘兹是纽约州人口第五大的城市，也是纽约州中部地区（拥有超过一百万居民）的经济和教育中心。当地位于纽约州重要的交通枢纽，东岸主要州际公路I-81及I-90于锡拉丘兹交会。2010年人口普查显示，当地人口为145,170，为美国第170大城市，其都会区人口则为742,603人。锡拉丘兹拥有大量会址，包括市中心的会议中心和城市以西的帝国展览中心，后者会举办每年一度的大纽约州集市。雪城一名为音意合译，因当地位于安大略湖畔且降雪丰沛，而英文名称取自意大利西西里岛的城市叙拉古，可能为早期抵达锡拉丘兹的意大利移民流传下来。\n锡拉丘兹在过去两个世纪中是重要的交通枢纽，先是成为伊利运河和其支流的枢纽，后来又成为铁路枢纽。今天，锡拉丘兹坐落于81号和90号州际公路的交汇处，并拥有本地区最大的机场。",
  "lang": "zh",
  "page": "锡拉丘兹 (纽约州)"
 },
 "Ithaca, New York": {
  "title": "Ithaca, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Ithaca_Commons_%28New_York%29.jpg/960px-Ithaca_Commons_%28New_York%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4433,
  "lng": -76.5,
  "site": "https://cityofithaca.org",
  "about": "伊萨卡（英语：Ithaca）是位于美国纽约州五指湖南部地区的一座城市，是汤普金斯县最大的都会区，距多伦多251英里。伊萨卡市坐落在卡尤加湖南岸，其地区包括伊萨卡镇，卡尤加海茨及其周边的汤普金斯县的一些其它村镇。它的名字起源于希腊的伊萨卡岛。\n伊萨卡是美国常春藤盟校康奈尔大学所在地，有20,000多名学生，其中大多数人在其当地校园学习。此外，伊萨卡学院是一所私立，非宗派的人文学院，有7,000多名学生，坐落在伊萨卡市南部，为该地区增添了“大学城”的氛围。附近是汤普金斯·科特兰社区学院（TC3）。这三所大学带来了成千上万的学生，他们在学年增加了伊萨卡州的季节性人口。与汤普金斯县其他地方或纽约州北部的选民相比，该市的选民明显更偏向自由派，他们通常支持民主党。\n在2010年，其常住人口为30,014人，都会区人口为100,135人，是纽约州人口最少的都会区。",
  "lang": "zh",
  "page": "伊萨卡 (纽约州)"
 },
 "Watkins Glen, New York": {
  "title": "Watkins Glen, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Franklin_Street%2C_Watkins_Glen%2C_New_York_-_20200625_-_02.jpg/960px-Franklin_Street%2C_Watkins_Glen%2C_New_York_-_20200625_-_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3811,
  "lng": -76.8711,
  "site": "https://www.watkinsglen.us/",
  "about": "华金谷（英语：Watkins Glen）是美国纽约州斯凯勒县的一个村，也是斯凯勒县的县城。根据2020年美国人口普查，当地人口为1,829人。华金谷位于迪克斯和雷丁两个镇之间。村庄西南方有华金谷国际赛道，该赛道曾举办NASCAR杯系列赛、美国大奖赛及印第赛车系列赛等赛事。",
  "lang": "zh",
  "page": "華金谷"
 },
 "Rochester, New York": {
  "title": "Rochester, New York",
  "img": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Downtown_Rochester%2C_NY_HDR_by_patrickashley.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.1656,
  "lng": -77.6161,
  "site": "https://www.cityofrochester.gov/",
  "about": "罗切斯特（英语：Rochester）位于美国纽约上州西部，安大略湖的南岸，属于门罗郡，也是郡政府所在。2004年市民人口为212,481人，是纽约州第三大城市。以之为中心的都会区2000年人口为1,037,831。",
  "lang": "zh",
  "page": "羅徹斯特 (紐約州)"
 },
 "Buffalo, New York": {
  "title": "Buffalo, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Buffalo%2C_NY_skyline.jpg/960px-Buffalo%2C_NY_skyline.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.8864,
  "lng": -78.8781,
  "site": "https://www.buffalony.gov/",
  "about": "布法罗（英语：Buffalo，/ˈbʌfəloʊ/，又被译为水牛城）是美国纽约州西部的一座城市，位于伊利湖东端、尼亚加拉河的源头。人口278,349（2020年人口普查，是美国第78大城市；布法罗-卡特罗格斯都会区人口合共有约121.6万人），是纽约州第二大城市（仅次于纽约市）、伊利县首府。对岸为加拿大安大略省伊利堡。布法罗以其冬季大雪、布法罗辣鸡翅和两支大联盟球队——全国橄榄球联盟（NFL）的布法罗比尔队和国家冰球联盟（NHL）的布法罗军刀队而闻名。",
  "lang": "zh",
  "page": "水牛城"
 },
 "Niagara Falls, New York": {
  "title": "Niagara Falls, New York",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Niagara_Falls_001.JPG/960px-Niagara_Falls_001.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.1,
  "lng": -79.0167,
  "site": "https://niagarafallsusa.org/",
  "about": "尼亚加拉瀑布城（Niagara Falls, New York）是美国纽约州尼亚加拉县的一座城市，位于尼亚加拉河东岸，与加拿大同名的城市相望。\n按2000年全国人口调查，全市人口为55,593人。",
  "lang": "zh",
  "page": "尼亞加拉瀑布城 (紐約州)"
 },
 "Thousand Islands": {
  "title": "Thousand Islands",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Thousand_Islands_1898_map.jpg/960px-Thousand_Islands_1898_map.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.3333,
  "lng": -76,
  "about": "千岛群岛（英语：Thousand Islands），又称千岛湖，位于北美洲圣劳伦斯河与安大略湖的交汇处，它们从京士顿向圣劳伦斯河下游延伸约80公里，是一个拥有1865个小岛的景点，分属加拿大、美国两国。美国部分属纽约州，加拿大部分则属于安大略省。\n湖中的小岛大的有100km²，小的只有几块礁石。有些岛上有建筑物，比较著名的是心岛上的博尔特城堡。",
  "lang": "zh",
  "page": "千島群島 (北美洲)"
 },
 "Jersey City, New Jersey": {
  "title": "Jersey City, New Jersey",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Journal_Square_Jersey_City_November_2021_003.jpg/960px-Journal_Square_Jersey_City_November_2021_003.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.71,
  "lng": -74.06,
  "site": "https://www.jerseycitynj.gov/",
  "about": "泽西市或泽西城（英语：Jersey City）是美国新泽西州哈得孙郡的一个城市。根据美国2000年人口普查，泽西市拥有人口240,055人，是继纽瓦克之后，新泽西州第二大城市。它是哈得孙县的行政中心。泽西城在哈得孙河的西岸，与纽约市隔水相望，并由荷兰隧道与纽约市曼哈顿相连接，其同时也是纽约大都会区的一部分。泽西市亦是哈得孙郡的县治。",
  "lang": "zh",
  "page": "泽西市"
 },
 "Sussex County, New Jersey": {
  "title": "Sussex County, New Jersey",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/2014-08-28_16_25_14_View_of_High_Point_Monument_from_the_base_in_High_Point_State_Park%2C_New_Jersey.JPG/960px-2014-08-28_16_25_14_View_of_High_Point_Monument_from_the_base_in_High_Point_State_Park%2C_New_Jersey.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.14,
  "lng": -74.69,
  "site": "https://www.sussex.nj.us/",
  "about": "苏塞克斯县（英语：Sussex County）是美国新泽西州北部的一个县，东北邻纽约州，西北邻宾夕法尼亚州相望。面积1,350平方公里，根据美国2000年人口普查，共有人口144,166人。县治牛顿。\n成立于1753年6月8日。县名来自英国同名的县。",
  "lang": "zh",
  "page": "蘇塞克斯縣 (新澤西州)"
 },
 "Princeton, New Jersey": {
  "title": "Princeton, New Jersey",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Princeton%2C_New_Jersey_%2855144921890%29.jpg/960px-Princeton%2C_New_Jersey_%2855144921890%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.3582,
  "lng": -74.6667,
  "site": "https://princetonnj.gov",
  "about": "普林斯顿（英语：Princeton）是美国东北部城市，位于新泽西州默瑟县。普林斯顿大学、普林斯顿高等研究院和普林斯顿神学院位于此市。\n普林斯顿地处纽约和费城之间，新泽西州西南的特拉华平原上，面积约为7平方公里，东濒卡内基湖，西临特拉华河。人口约为3万，大多市民生活富裕；小城交通方便，距离纽约和费城只需大约1小时车程。",
  "lang": "zh",
  "page": "普林斯頓 (新澤西州)"
 },
 "Jersey Shore": {
  "title": "Jersey Shore",
  "img": "https://upload.wikimedia.org/wikipedia/commons/f/f5/NJ_LBI_Lighthouse_04.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.04,
  "lng": -74.05,
  "about": "The Jersey Shore, commonly called the Shore by locals, is the coastal region of the U.S. state of New Jersey. The term encompasses about 141 miles (227 km) of oceanfront of the Atlantic Ocean, from Perth Amboy in the north to Cape May Point in the south. The region includes Monmouth, Ocean, Atlantic, and Cape May counties, which are in the central and southern parts of the state.",
  "lang": "en",
  "page": "Jersey Shore"
 },
 "Atlantic City, New Jersey": {
  "title": "Atlantic City, New Jersey",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/A_sunset_view_of_the_beach_in_Atlantic_City%2C_NJ.jpg/960px-A_sunset_view_of_the_beach_in_Atlantic_City%2C_NJ.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.3625,
  "lng": -74.425,
  "site": "https://www.cityofatlanticcity.org/",
  "about": "大西洋城（英语：Atlantic City，缩写A.C.）是美国新泽西州大西洋县的一座沿海度假城市，以木板路（海滨大道）、海滩和赌场著称，是美国东岸最大的赌城。2020年，城市共有38,497人口。城市成立于1854年5月1日，毗邻阿布西肯、布里根泰恩、普莱森特维尔、文特诺市、蛋港镇和大西洋。\n大西洋城启发了棋盘游戏《地产大亨》的美国版，特别是街名。自1921年以来，大西洋城一直是美利坚小姐比赛的所在地。1976年，新泽西洲的选民将大西洋城的赌场合法化，第一间赌场在1978年开张。",
  "lang": "zh",
  "page": "大西洋城"
 },
 "Cape May, New Jersey": {
  "title": "Cape May, New Jersey",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Cape_May_Beach_Ave_from_the_sea_3.JPG/960px-Cape_May_Beach_Ave_from_the_sea_3.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9333,
  "lng": -74.9214,
  "site": "https://www.capemaycity.com/",
  "about": "开普梅（英语：Cape May），又译五月岬，是美国新泽西州南部的一个城市，面积1,607平方公里。根据美国2000年人口普查，常住人口为4,034，季节性人口约100,000人。市名县名纪念荷兰探险家科内琉斯·梅 (Cornelius Mey)。\n本市以海滨旅游、维多利亚式建筑及观鸟闻名。",
  "lang": "zh",
  "page": "開普梅 (新澤西州)"
 },
 "Philadelphia": {
  "title": "Philadelphia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Philadelphia_skyline_20240528_%28cropped_2-1%29.jpg/960px-Philadelphia_skyline_20240528_%28cropped_2-1%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.9528,
  "lng": -75.1636,
  "site": "https://phila.gov/",
  "about": "费拉德尔菲亚（英语：Philadelphia）也简称费城（英语：Philly），是美国宾夕法尼亚州人口最多、面积最大的都市（但不是该州州府），以及美国第六大城，在19世纪之前曾是美国第一大城市。根据2020年人口普查数据，全市人口为1,603,797人，市中心的人口在全美国排名第六，仅次于纽约、洛杉矶、芝加哥、休斯敦和菲尼克斯。以现在美国官方的定义而言，费城都会区的面积大小排名全美第四，共约624万人居住其中，但若以其他定义来衡量，排名第七，次于旧金山湾区与华盛顿-巴尔的摩都会区。费城是特拉华河谷都会区的中心城市。\n费拉即希腊文“友爱”的意思，是传教士命名的。费城是美国最老、最具历史意义的城市，是《独立宣言》的发布地，它在美国史上有非常重要的地位。在18世纪时，费城是美国第二大城与人口最多的城市，在当时，它的政治与社会重要性超过纽约与波士顿。本杰明·富兰克林对费城的兴起贡献良多。从1854年起，费城市和费城县为两个并行的地方政府，而从1952年起，市与县共有一个政府组织，但费城县仍属宾州州政府下的一个独立的县份。\n自从1854年通过“合并法案”（Act of Consolidation）后，费城市的边界就与费城县相同。",
  "lang": "zh",
  "page": "費城"
 },
 "Valley Forge": {
  "title": "Valley Forge",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Washington_and_Lafayette_at_Valley_Forge.jpg/960px-Washington_and_Lafayette_at_Valley_Forge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0969,
  "lng": -75.4389,
  "about": "福吉谷（英语：Valley Forge），美国独立战争期间的大陆军的宿营根据地，现为美国国家历史公园。位于美国宾夕法尼亚州切斯特县，斯库尔基尔河畔的菲尼克斯维尔东南方7公里，费城西北29公里处。",
  "lang": "zh",
  "page": "福吉谷"
 },
 "Bucks County, Pennsylvania": {
  "title": "Bucks County, Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Bucks_Courthouse.JPG/960px-Bucks_Courthouse.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.34,
  "lng": -75.11,
  "site": "http://www.buckscounty.org",
  "about": "巴克斯县（英语：Bucks County）是美国宾夕法尼亚州东南部的一个县，东隔特拉华河与新泽西州相望，面积1,611平方公里。根据2020年美国人口普查，共有人口64万6,538人。县治多伊尔斯敦。本县成立于1682年11月，是本州最早的三个县之一（另外两个为费城县和切斯特县）县名来自英国的白金汉县。\n由于南部临近费城，该县属于费城都会区的一部分，其南部地区居民大多是费城市区上班的城市居民；北部则是农业区，主要向费城市区提供农产品。由于费城市区人口向郊区迁移（白人群飞和郊区化），加上外国和美国其他地区移民的迁入，该县人口持续增长，住宅区面积逐年扩大。",
  "lang": "zh",
  "page": "巴克斯縣"
 },
 "Lancaster, Pennsylvania": {
  "title": "Lancaster, Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Lancaster_Pennsylvania_downtown.jpg/960px-Lancaster_Pennsylvania_downtown.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.0397,
  "lng": -76.3044,
  "site": "http://www.cityoflancasterpa.com/",
  "about": "兰开斯特（英语：Lancaster）是美国宾夕法尼亚州兰开斯特县的县治。2003年人口55,351人，是该州第八大城市。当地人对城名的读音为LANK-i-stir。\n建于1734年，1742年建镇，1818年建市。城名是来自英格兰的兰开斯特，城市的绰号是“红蔷薇城市”。",
  "lang": "zh",
  "page": "兰开斯特 (宾夕法尼亚州)"
 },
 "Hershey, Pennsylvania": {
  "title": "Hershey, Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Hershey%2C_Pennsylvania_%28cropped%29.JPG/960px-Hershey%2C_Pennsylvania_%28cropped%29.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.2783,
  "lng": -76.6511,
  "site": "http://www.hersheypa.com/",
  "about": "赫希（英语：Hershey）是美国宾夕法尼亚州道芬县德里镇区（Derry Township）的一个非建制社区和普查规定居民点，其所有市政服务均由德里镇区提供。它因好时公司的诞生地和好时乐园而闻名，并因此得名“巧克力小镇”。根据2020年的全美人口普查结果，该镇人口为 13,858 人。",
  "lang": "zh",
  "page": "赫希 (賓夕法尼亞州)"
 },
 "Gettysburg, Pennsylvania": {
  "title": "Gettysburg, Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Gettysburg_Battlefield%2C_Pennsylvania%2C_US_%2898%29.jpg/960px-Gettysburg_Battlefield%2C_Pennsylvania%2C_US_%2898%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.8283,
  "lng": -77.2322,
  "site": "http://www.gettysburgpa.gov",
  "about": "葛底斯堡（英语：Gettysburg，当地 /ˈɡɛtɪsbɜːrɡ/）是美国宾夕法尼亚州亚当斯县的自治市和县政府所在地。葛底斯堡战役和亚伯拉罕·林肯总统的葛底斯堡演说都以这个小镇命名。在葛底斯堡国家军事公园里，小镇接待着前来参观葛底斯堡国家战场的游客。根据2010年的人口普查，该行政区有7,620人。",
  "lang": "zh",
  "page": "葛底斯堡"
 },
 "Pocono Mountains": {
  "title": "Pocono Mountains",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/2025-08-15_16_44_31_View_northwest_from_the_Tank_Hollow_Overlook_above_the_Lehigh_Gorge_within_State_Game_Lands_141_in_Penn_Forest_Township%2C_Carbon_County%2C_Pennsylvania.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.229,
  "lng": -75.3734,
  "site": "http://www.800poconos.com/",
  "about": "The Pocono Mountains, commonly referred to as the Poconos (), are a geographical, geological, and cultural region in Northeastern Pennsylvania. They overlook the Delaware River and Delaware Water Gap to the east, Lake Wallenpaupack to the north, the Wyoming Valley and the Coal Region to the west and the Lehigh Valley to the south. The name Pocono is derived from the Munsee word Pokawachne, which means \"Creek Between Two Hills\".",
  "lang": "en",
  "page": "Pocono Mountains"
 },
 "Lehigh Valley": {
  "title": "Lehigh Valley",
  "img": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Greatvalley-map.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 40.7,
  "lng": -75.5,
  "about": "The Lehigh Valley () is a geographic and metropolitan region formed by the Lehigh River in Lehigh and Northampton counties in eastern Pennsylvania. It is a component valley of the Great Appalachian Valley bounded to its north by Blue Mountain, to its south by South Mountain, to its west by Lebanon Valley, and to its east by the Delaware River and Warren County, New Jersey. The Lehigh Valley is about 40 miles (64 km) long and 20 miles (32 km) wide.",
  "lang": "en",
  "page": "Lehigh Valley"
 },
 "State College, Pennsylvania": {
  "title": "State College, Pennsylvania",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Downtown_sc.jpg/960px-Downtown_sc.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.7937,
  "lng": -77.8627,
  "site": "https://www.statecollegepa.us/",
  "about": "州学院（英语：State College，音译斯泰特科利奇）是美国宾夕法尼亚州的一个城市，行政级别为自治镇，隶属于中央县，整个城市实际都是宾州州立大学的主校园区，绰号为“幸福谷”（Happy Valley）。",
  "lang": "zh",
  "page": "州学院"
 },
 "Pennsylvania Wilds": {
  "title": "Pennsylvania Wilds",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Hyner_View_in_Pennsylvania_Wilds.jpg/960px-Hyner_View_in_Pennsylvania_Wilds.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4167,
  "lng": -78,
  "about": "宾夕法尼亚荒野地带，或称宾夕法尼亚荒野保护景观，是宾夕法尼亚州中北部的一个以乡村和森林为主的地区，大部分位于阿勒格尼高原内。它覆盖了宾州约四分之一的地区，但仅居住着该州 4%的人口。它是宾夕法尼亚州指定的11个旅游区之一。  \n宾夕法尼亚荒野包括以下12个县：沃伦县、麦基恩县、波特县、泰奥加县、莱康明县、克林顿县、埃尔克县、卡梅伦县、福里斯特县、克利尔菲尔德县、克拉里昂县、杰斐逊县以及中心县的西北部。 \n该地区包括多个州立公园和其他旅游目的地，包括Hyner View州立公园、 Cherry Springs州立公园、 Kinzua Bridge州立公园、 Leonard Harrison州立公园、 Colton Point州立公园、 Susquehannock州立森林公园、宾夕法尼亚大峡谷和Pine Creek Rail Trail 。 宾夕法尼亚荒野中的两条河流——阿勒格尼河和克拉里昂河——被指定为美国国家野生和风景河流系统的一部分。萨斯奎哈纳河西支流流经该地区。",
  "lang": "zh",
  "page": "宾夕法尼亚荒野"
 },
 "Laurel Highlands": {
  "title": "Laurel Highlands",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/LaurelMTS2.jpg/960px-LaurelMTS2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 40.241,
  "lng": -79.239,
  "site": "http://www.laurelhighlands.org",
  "about": "The Laurel Highlands is a region in southwestern Pennsylvania made up of Fayette County, Somerset County, Westmoreland County, and parts of Cambria and Bedford Counties. It has a population of about 600,000 people.\nThe region is approximately 55 miles southeast of Pittsburgh; the Laurel Highlands center on Laurel Hill and Chestnut Ridge of the Allegheny Mountains.",
  "lang": "en",
  "page": "Laurel Highlands"
 },
 "New Haven, Connecticut": {
  "title": "New Haven, Connecticut",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/New_Haven%2C_Connecticut_skyline_%28cropped%29.jpg/960px-New_Haven%2C_Connecticut_skyline_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3083,
  "lng": -72.925,
  "site": "https://www.newhavenct.gov/",
  "about": "纽黑文（英语：New Haven），又称新哈芬、纽海文、纽哈芬，是美国康涅狄格州的一座沿海城市，位于纽黑文县长岛湾北岸的纽黑文港。纽黑文市地处新英格兰和纽约两大都会区的中间，因此其文化和价值观也分别与这两大都会区都有相似之处。根据2020年美国人口普查，纽黑文的人口为134,023人， 是州内继布里奇波特之后的第二大城市。纽黑文是大纽黑文的主要自治市，截至2020年，该市的总人口为864,835人。\n纽黑文被认为是在美国境内的第一个规划城市，在1638 年英国清教徒创立后，八条街道以四乘四的网格布置，形成了俗称的“九宫格计划”。 中央公共街区是纽黑文绿地，这是一个占地约6 公顷的广场，位于纽黑文市中心。纽黑文绿地是国家历史地标，“九宫格计划”被美国规划协会认定为国家规划的地标。 \n纽黑文是知名学府耶鲁大学的所在地，该大学是当地经济不可或缺的一部分，也是纽黑文最大的纳税人和劳动雇用者。在医疗保健（医院和生物技术）、专业服务（法律、建筑、营销和工程）、金融服务和零售贸易，贡献该市经济活动甚多。",
  "lang": "zh",
  "page": "纽黑文"
 },
 "Mystic, Connecticut": {
  "title": "Mystic, Connecticut",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Mystic%2C_Connecticut_aerial_view.jpg/960px-Mystic%2C_Connecticut_aerial_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.3542,
  "lng": -71.9664,
  "site": "https://mystic.org/",
  "about": "米斯蒂克（英语：Mystic）是位于美国康涅狄格州新伦敦县的一个人口普查指定地区，坐落在‌Mystic River‌河口。",
  "lang": "zh",
  "page": "米斯蒂克 (康乃狄克州)"
 },
 "Hartford, Connecticut": {
  "title": "Hartford, Connecticut",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Hartford%2C_CT_skyline_%28cropped%29.jpg/960px-Hartford%2C_CT_skyline_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.7625,
  "lng": -72.6742,
  "site": "http://www.hartford.gov",
  "about": "哈特福德（英语：Hartford）是美国康涅狄格州的首府，在州内的中部偏北，依康涅狄格河而立。市内设有许多保险公司，是世界保险业的大本营。据2000年普查，当地人口为12万1578人。2005年的最新普查结果，人口增长至12万4397人，是康州在布里奇波特和纽黑文之后的第三大城市。大哈特福德地区有人口118万4241人，是州内最大（也是全美排名44位）的都市圈。84号州际公路与91号州际公路在此交会。",
  "lang": "zh",
  "page": "哈特福"
 },
 "Providence, Rhode Island": {
  "title": "Providence, Rhode Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Providence_RI_skyline.jpg/960px-Providence_RI_skyline.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.8236,
  "lng": -71.4222,
  "site": "https://www.providenceri.gov/",
  "about": "普罗维登斯（英语：Providence，发音：/ˈprɒvɪdəns/ ），旧译作榄城，是美国罗得岛州首府、同名县的县治（该州各县皆无县政府建制）。位于普罗维登斯河河口、纳拉甘西特湾畔。普罗维登斯创始于1636年，是州内人口最多的城市，也是美国最古老的城市之一。著名的布朗大学和罗德岛设计学院坐落于市内。",
  "lang": "zh",
  "page": "普罗维登斯"
 },
 "Newport, Rhode Island": {
  "title": "Newport, Rhode Island",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Newport_Rhode_Island_Aerial_View.jpg/960px-Newport_Rhode_Island_Aerial_View.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4917,
  "lng": -71.3119,
  "site": "https://www.cityofnewport.com",
  "about": "纽波特（英语：Newport），中文别称新港，位于美国罗得岛州南部，是纽波特县县治，距离州首府普罗维登斯37公里，距离波士顿98公里。面积29.7平方公里。根据美国2010年人口普查，共有24,672人，其中白人占84.12%、非裔美国人占7.75%、亚裔美国人占1.33%。\n纽波特是新英格兰的避暑胜地，以豪宅著称，亦是沙尔瓦·瑞金纳大学和纽波特海军基地（包括海军战争学院、海军水下战中心和一处美国海军培训中心）的所在地。新港是18世纪的重要港口城市，现在拥有美国所有城市中数量最多的保存下来的殖民时期建筑。在总统德怀特·D·艾森豪威尔和约翰·F·肯尼迪任期内，新港被称为“夏季白宫”之城。",
  "lang": "zh",
  "page": "纽波特 (罗得岛州)"
 },
 "Boston": {
  "title": "Boston",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Boston_-Massachusetts_State_House_%2848718911666%29.jpg/960px-Boston_-Massachusetts_State_House_%2848718911666%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.3603,
  "lng": -71.0578,
  "site": "http://www.cityofboston.gov/",
  "about": "波士顿（英语：Boston）是美国马萨诸塞州首府及最大城市，占地面积48.4平方英里（125平方千米），2018年居民总数为694,583人，是马萨诸塞乃至新英格兰地区人口最多的城市，也是全美第24大城市。其为大波士顿（大都市统计区）的经济与文化中心，并于1999年7月1日前，为沙福克县县政府的代表议席。2016年的人口普查结果显示，以波士顿领衔的大波士顿拥有480万人口，是全美第十大的大都会区；以波士顿为中心的联合统计区则拥有820万人口，乃全美第六大。\n波士顿为美国最古老的都市之一，于1630年由迁移美洲的清教徒在邵马特半岛上建立。美国独立战争前夕及期间，多场重要事件均发生于此，如波士顿大屠杀、波士顿倾茶事件、邦克山战役及波士顿之围等。美国脱离大不列颠王国独立后，波士顿继续作为其不可或缺的港口、制造业基地以及教育文化中心。该市后来以填海及市区吞并的形式扩张土地，范围不再规限于半岛本身。波士顿深厚的历史底蕴吸引不少旅客慕名而来，仅法尼尔厅每年便有2千万人次到访。",
  "lang": "zh",
  "page": "波士顿"
 },
 "Salem, Massachusetts": {
  "title": "Salem, Massachusetts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Federal_Street_District.jpg/960px-Federal_Street_District.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.5194,
  "lng": -70.8972,
  "site": "https://salem.com",
  "about": "塞勒姆（英语：Salem；发音：/ˈseɪləm/；又译沙连）是位于美国马萨诸塞州北岸波士顿近郊的一座历史悠久的沿海都市，是埃塞克斯县的县治所在。塞勒姆被认为是新英格兰历史的基石，是美国喀尔文宗清教徒历史上最重要的海港之一。\n身为1692年塞勒姆审巫案的舞台之一，在这座城市中可以看到许多和巫术有关的文化特色，例如警车上装饰著女巫的标志，公立国小被命名为“巫术高地国小”（Witchcraft Heights Elementary School），塞勒姆高中运动队以“女巫”为名。被认为曾是当年处决许多女巫的地点“绞刑丘”（Gallows Hill）目前也被用来当作各种体育项目的运动场地。\n每年都有超过100万名来自世界各地的游客拜访塞勒姆，为塞勒姆带来至少一亿美元的消费额。在2016年的万圣节周末，有超过二十五万人拜访塞勒姆。2012年，马萨诸塞州零售商协会（Retailers Association of Massachusetts）宣布塞勒姆获得首届“最佳购物区”（Best Shopping District）奖。2013年10月，总统奥巴马签署了行政命令，将塞勒姆定名为美国国民警卫队的发源地。\n塞勒姆面积47.4平方公里。",
  "lang": "zh",
  "page": "塞勒姆 (马萨诸塞州)"
 },
 "Concord, Massachusetts": {
  "title": "Concord, Massachusetts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Middlesex_County_Massachusetts_incorporated_and_unincorporated_areas_Concord_highlighted.svg/960px-Middlesex_County_Massachusetts_incorporated_and_unincorporated_areas_Concord_highlighted.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.4603,
  "lng": -71.3494,
  "site": "https://www.concordma.gov/",
  "about": "康科德（英语：Concord）是美国马萨诸塞州米德尔塞克斯县的一个镇。根据2010年美国人口普查，该镇人口为17,668人。美国人口调查局将康科德归为大波士顿的一部分。康科德在美国历史与文学上扮演着重要的角色。",
  "lang": "zh",
  "page": "康科德 (麻薩諸塞州)"
 },
 "Plymouth, Massachusetts": {
  "title": "Plymouth, Massachusetts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Plymouth_Rock_Monument_2.jpg/960px-Plymouth_Rock_Monument_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.9583,
  "lng": -70.6678,
  "site": "http://www.plymouth-ma.gov/",
  "about": "普利茅斯（英语：Plymouth）是美国马萨诸塞州普利茅斯县境内的一个城镇，历史上它曾是普利茅斯殖民地的首府。\n在1620年11月，一群不满英国迫害统治的清教徒来到了现在的马萨诸塞州开始了新的殖民地。普利茅斯是继弗吉尼亚州詹姆斯镇后的第二个成功进入美国的英国殖民地。\n五月花号抵达普利茅斯港，共同签署《五月花号公约》，决定按照多数人的意愿进行管理，建立民治的政府。",
  "lang": "zh",
  "page": "普利茅斯 (麻薩諸塞州)"
 },
 "Cape Cod": {
  "title": "Cape Cod",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/White_Crest_Beach_Wellfleet.jpg/960px-White_Crest_Beach_Wellfleet.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.68,
  "lng": -70.2,
  "about": "科德角（英语：Cape Cod；又译鳕鱼角）是美国东北岸马萨诸塞州东南部伸入大西洋的一个海岬半岛，面积1033平方公里，邻近波士顿。当地的历史、海洋特色以及迷人的海滩在夏季吸引了大量游客。\n1914年，美国在该半岛与大陆连接处开掘科德角运河，连接了北边的科德角湾和南边的巴泽兹湾，使科德角实际上成为了一个岛屿。",
  "lang": "zh",
  "page": "科德角"
 },
 "Martha's Vineyard": {
  "title": "Martha's Vineyard",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Marthasvineyard-Aquinnah-cliffs-summer.jpeg/960px-Marthasvineyard-Aquinnah-cliffs-summer.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 41.4,
  "lng": -70.6167,
  "site": "https://www.mvy.com",
  "about": "马萨葡萄园岛（英语：Martha's Vineyard），常被简称为“葡萄园岛”，是美国马萨诸塞州外海一岛屿，位于鳕鱼角（Cape Cod）以南，面积231.75平方公里，属马萨诸塞州杜克斯郡（Dukes county）管辖。该岛是美国著名的度假胜地，许多富豪在岛上拥有豪宅，由美国最早的殖民者之一托马斯·梅耶立。",
  "lang": "zh",
  "page": "马萨葡萄园岛"
 },
 "Springfield, Massachusetts": {
  "title": "Springfield, Massachusetts",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Springfield%2C_MA.jpg/960px-Springfield%2C_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.1014,
  "lng": -72.5903,
  "site": "https://www.springfield-ma.gov",
  "about": "斯普林菲尔德（英语：Springfield），位于美国马萨诸塞州汉普登县，是康涅狄格河沿岸最大的城市，且为该州第三大城市、新英格兰第四大城市和汉普登县第二大城市及其县治所在，90号州际公路与91号州际公路在此交会。根据美国人口调查局2000年统计，该市人口总数为152,082人，其中高加索裔、非裔和亚裔分别占总人口数的56.11%、21.01%和1.92%。\n这座城市是美国最早命名为斯普林菲尔德的城市。该市历史名人有篮球发明者詹姆斯·奈史密斯，美国国家历史遗址则有军事界闻名的斯普林菲尔德兵工厂。",
  "lang": "zh",
  "page": "斯普林菲尔德 (马萨诸塞州)"
 },
 "Berkshires": {
  "title": "Berkshires",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Berkshires_in_Winter.jpg/960px-Berkshires_in_Winter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.1668,
  "lng": -73.1496,
  "about": "The Berkshires (locally ) are highlands located in western Massachusetts and northwestern Connecticut in the United States. Generally, \"Berkshires\" may refer to the range of hills in Massachusetts that lie between the Housatonic and Connecticut Rivers. Highlands of northwest Connecticut may be seen as part of the Berkshires and sometimes called the Northwest Hills or Litchfield Hills.",
  "lang": "en",
  "page": "Berkshires"
 },
 "Burlington, Vermont": {
  "title": "Burlington, Vermont",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/View_of_the_Burlington_Marketplace_2017-10-01.jpg/960px-View_of_the_Burlington_Marketplace_2017-10-01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.4761,
  "lng": -73.2131,
  "site": "https://www.burlingtonvt.gov/",
  "about": "伯灵顿（英语：Burlington）是美国佛蒙特州最大的城市，也是奇滕登县的县治所在。该市位于尚普兰湖湖畔，遥望纽约州，往西可达绿山山脉，北面距离加拿大约50公里。根据美国2017年人口普查，人口为42,239人。",
  "lang": "zh",
  "page": "伯靈頓 (佛蒙特州)"
 },
 "Stowe, Vermont": {
  "title": "Stowe, Vermont",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Stowe_VT_1-30-2026a.jpg/960px-Stowe_VT_1-30-2026a.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 44.5006,
  "lng": -72.7183,
  "site": "http://www.townofstowevt.org/",
  "about": "Stowe is a town in Lamoille County, Vermont, United States. The population was 5,223 at the 2020 census. The town lies on Vermont Routes 108 and 100. It is nicknamed \"The Ski Capital of the East\" and is home to Stowe Mountain Resort, a ski facility with terrain on Mount Mansfield,  the highest peak in Vermont, and Spruce Peak.",
  "lang": "en",
  "page": "Stowe, Vermont"
 },
 "Woodstock, Vermont": {
  "title": "Woodstock, Vermont",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Woodstock_foliage1920.jpg/960px-Woodstock_foliage1920.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6069,
  "lng": -72.5472,
  "site": "http://www.townofwoodstock.org/",
  "about": "伍德斯托克（Woodstock）位于美国佛蒙特州中部，该镇建于1761年，是温莎县的县治所在，面积115.6平方公里。根据2000年美国人口普查，共有3,232人，其中白人占98.08%。",
  "lang": "zh",
  "page": "伍德斯托克 (佛蒙特州)"
 },
 "Bennington, Vermont": {
  "title": "Bennington, Vermont",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Bennington%2C_Vermont.jpg/960px-Bennington%2C_Vermont.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 42.88,
  "lng": -73.2422,
  "site": "http://www.bennington.com/",
  "about": "本宁顿（英语：Bennington）位于美国佛蒙特州西南部，是本宁顿县的县治所在，面积110.1平方公里。根据2000年美国人口普查，共有15,737人，其中白人占96.96%。",
  "lang": "zh",
  "page": "本宁顿 (佛蒙特州)"
 },
 "White Mountains (New England)": {
  "title": "White Mountains (New England)",
  "img": "https://upload.wikimedia.org/wikipedia/commons/7/7e/NortheastAppalachiansMap.gif?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 44.271,
  "lng": -71.305,
  "about": "怀特山脉 （英语：White Mountains）是美国新罕布什尔州的一座山脉 （小部分伸入缅因州），地质上是阿巴拉契亚山脉的一部分。海拔1,917米的华盛顿山是该州、新英格兰、乃至美国东北部的最高点。\n2003年倒塌的著名的景观山中老人位于本山。",
  "lang": "zh",
  "page": "白山山脈 (新罕布夏州)"
 },
 "Lake Winnipesaukee": {
  "title": "Lake Winnipesaukee",
  "img": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Mtmajorsummitbig-2007-1022a.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lat": 43.6,
  "lng": -71.3333,
  "about": "温尼珀索基湖（英语：Lake Winnipesaukee）也称温尼佩绍基湖，位于美国新罕布什尔州中东部，是该州最大的湖泊。湖泊长约32公里，宽约19公里，形状不规则，湖中有约275座岛屿，以长岛（Long Island）最大。湖区为著名的夏季度假胜地。湖名源自印第安人的称呼，意为“‘灵’的微笑”或“高地上的美丽湖泊”。",
  "lang": "zh",
  "page": "温尼珀索基湖"
 },
 "Portsmouth, New Hampshire": {
  "title": "Portsmouth, New Hampshire",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Portsmouth%2C_NH.jpg/960px-Portsmouth%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.0581,
  "lng": -70.7825,
  "site": "http://www.cityofportsmouth.com/",
  "about": "朴次茅斯（英语：Portsmouth）是美国新罕布什尔州罗京安县的一个城市，位于皮斯特奎河南岸。面积43.5平方公里。根据美国2010年人口普查，该市人口为21,233人。\n建于1630年，原称皮斯特奎，后又改称草莓岸（Strawbery Banke）。1653年设镇时以殖民地的建立者约翰·梅森曾经任职的英国港口朴次茅斯命名。1849年建市。是结束日俄战争的《朴次茅斯和约》的签署地。",
  "lang": "zh",
  "page": "朴茨茅斯 (新罕布什尔州)"
 },
 "Portland, Maine": {
  "title": "Portland, Maine",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/TheOldPort.jpg/960px-TheOldPort.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.6472,
  "lng": -70.1717,
  "site": "https://www.portlandmaine.gov/",
  "about": "波特兰（英语：Portland）位于缅因湾岸，是美国缅因州最大的城市、坎伯兰县县治。根据美国2000年人口普查，人口为64,249人。这个数字于2020年上升至68,408人。\n1632年开埠，1786年改用现名。历史上曾经历四次大火，故其格言为“我将再起”（拉丁语：Resurgam）。俄勒冈州的波特兰即取名自此城。",
  "lang": "zh",
  "page": "波特蘭 (緬因州)"
 },
 "Kennebunkport, Maine": {
  "title": "Kennebunkport, Maine",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Kennebunkport_Dock_Square.jpg/960px-Kennebunkport_Dock_Square.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 43.3617,
  "lng": -70.4767,
  "site": "https://www.kennebunkport.org/",
  "about": "肯纳邦克波特（Kennebunkport）是位于美国缅因州约克县肯纳邦克河畔的一个镇，面积56.9平方公里。根据2000年美国人口普查，共有人口3,720人，其中白人占98.49%。\n美国前总统乔治·H·W·布什的夏季住宅就位于肯纳邦克波特。",
  "lang": "zh",
  "page": "肯纳邦克波特 (缅因州)"
 },
 "Wilmington, Delaware": {
  "title": "Wilmington, Delaware",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Wilmington%2C_Delaware%2C_USA.jpg/960px-Wilmington%2C_Delaware%2C_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.7458,
  "lng": -75.5467,
  "site": "http://www.ci.wilmington.de.us/",
  "about": "威尔明顿（又译维明顿或威明顿，英语：Wilmington）是美国特拉华州最大的城市、纽卡斯尔县县治。2019年人口70,166人。威尔明顿是由业主托马斯·佩恩以他的朋友威尔明顿伯爵斯宾塞·康普顿的名字命名的，康普顿是英国乔治二世统治时期的首相。\n有“世界化工之都”、“世界信用卡之都”等称号。该市于18世纪时是最早的瑞典在美国殖民地及“新瑞典”的行政中心。",
  "lang": "zh",
  "page": "威尔明顿 (特拉华州)"
 },
 "Rehoboth Beach, Delaware": {
  "title": "Rehoboth Beach, Delaware",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Rehoboth_Beach_boardwalk_looking_north_toward_Rehoboth_Avenue.jpg/960px-Rehoboth_Beach_boardwalk_looking_north_toward_Rehoboth_Avenue.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.7208,
  "lng": -75.0761,
  "site": "https://www.cityofrehoboth.com/",
  "about": "里霍博斯比奇（英语：Rehoboth Beach）是美国德拉瓦州苏塞克斯县的一个城市，东临大西洋。面积4.1平方公里。根据2000年美国人口普查，人口1,327人。 \n1873年建立，1891年设市。",
  "lang": "zh",
  "page": "里霍博斯比奇"
 },
 "Baltimore": {
  "title": "Baltimore",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Fell%27s_Point_Aerial_2022.jpg/960px-Fell%27s_Point_Aerial_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.2894,
  "lng": -76.6153,
  "site": "https://www.baltimorecity.gov/",
  "about": "巴尔的（dì）摩（英语：Baltimore，/ˈbɔːltɪmɔːr/；本地发音：ˈbɔɫ.mɔɻ），旧译保地磨或波地摩，是美国马里兰州最大的城市，美国第30大城市和美国最大独立城市和主要海港之一。巴尔的摩市被巴尔的摩县环绕，但不属于巴尔的摩县，是马里兰州唯一的一个独立市，因此经常称为巴尔的摩市。2020年时，整个巴尔的摩都会区有超过284万人口，是美国第20大都会区。根据CSA的统计，巴尔的摩-华盛顿都市区的人口有997万人，为全美第四大联合统计区。",
  "lang": "zh",
  "page": "巴爾的摩"
 },
 "Annapolis, Maryland": {
  "title": "Annapolis, Maryland",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Some_Annapolis_commercial_strip.jpg/960px-Some_Annapolis_commercial_strip.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9731,
  "lng": -76.5011,
  "site": "https://www.annapolis.gov/",
  "about": "安纳波利斯（英语：Annapolis），美国马里兰州州政府所在地，也是安妮阿伦德尔县的县治。1783年11月至1784年6月，是美国在独立战争期间的临时首都，承认美国独立的《1783年巴黎条约》即于此签署。美国海军学院所在地。乔治·华盛顿辞去大陆军总司令的地点。建立于1796年的圣约翰学院是美国历史第三悠久的大学。",
  "lang": "zh",
  "page": "安纳波利斯"
 },
 "Ocean City, Maryland": {
  "title": "Ocean City, Maryland",
  "img": "https://thumb.wikimedia.org/wikipedia/en/thumb/6/65/Ocean_City_Maryland_USA_2018-07-14.png/960px-Ocean_City_Maryland_USA_2018-07-14.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.3914,
  "lng": -75.0697,
  "site": "http://www.oceancitymd.gov",
  "about": "大洋城（英语：Ocean City，缩写OC 或 OCMD），正式名称为大洋城镇（Town of Ocean City），是美国马里兰州乌斯特郡紧临大西洋的度假城镇。大洋城是美国中大西洋地区著名的旅游地，在2010年的调查中人口为7,102人，属于梳士巴利都会区。但在夏天的周末，本城会有 320,000 至345,000 位游客，每年游客高达八百万人。因此在夏天大洋城是马里兰州第二大城。",
  "lang": "zh",
  "page": "大洋城 (马里兰州)"
 },
 "Frederick, Maryland": {
  "title": "Frederick, Maryland",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Frederick_City_Hall_Aerial.jpg/960px-Frederick_City_Hall_Aerial.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.4311,
  "lng": -77.3972,
  "site": "http://www.cityoffrederick.com/",
  "about": "弗雷德里克（英语：Frederick）是位于美国马里兰州弗雷德里克县的一座城市，也是该县的县治所在。弗雷德里克是仅次于巴尔的摩和罗克维尔的马里兰州第三大城市。根据美国人口调查局2000年统计，共有人口52,767人，其中白人占77.04%、非裔美国人占14.74%、亚裔美国人占3.15%。2006年估计人口为58,882 人。",
  "lang": "zh",
  "page": "弗雷德里克 (马里兰州)"
 },
 "National Harbor, Maryland": {
  "title": "National Harbor, Maryland",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/National_Harbor_Aerial.jpg/960px-National_Harbor_Aerial.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.7842,
  "lng": -77.0164,
  "about": "纳雄耐尔港（英语：National Harbor）是位于美国马里兰州佐治王子县的一个普查规定居民点。",
  "lang": "zh",
  "page": "納雄耐爾港 (馬里蘭州)"
 },
 "Cumberland, Maryland": {
  "title": "Cumberland, Maryland",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Cumberland_Aerial_2022.jpg/960px-Cumberland_Aerial_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.6528,
  "lng": -78.7625,
  "site": "http://www.ci.cumberland.md.us/",
  "about": "坎伯兰（英语：Cumberland）是一个美国马里兰州城市，亦是阿利根尼县的县治。根据2010年人口普查，本城共有人口20,859人，而其都会区则共有人口103,299人。坎伯兰是马里兰州西部和西弗吉尼亚州波托马克高地的商业中心。\n历史上的坎伯兰曾经是马里兰州第二大城市，故得绰号“皇后城”。坎伯兰也常被称为“南方由此开始”之地。由于地理位置之故，于美国独立之后，19世纪上半叶，大量移民经此向西前进；本地也是建立俄亥俄与路易斯安那购地之殖民的重要支持点，也曾是工业中心，有主要道路、铁路、运河通过。\n二次世界大战以后本地的工业衰落，马里兰州的城市、商业、科技发展都集中到东岸城市。今天本城是坎伯兰／马里兰－西弗吉尼亚大都会统计区的中心城市，该统计区也是美国大都会统计区中最贫穷者之一，其人均收入在318个大都会统计区中排行第305。",
  "lang": "zh",
  "page": "坎伯蘭 (馬里蘭州)"
 },
 "Washington, D.C.": {
  "title": "Washington, D.C.",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/12-07-13-washington-by-RalfR-08.jpg/960px-12-07-13-washington-by-RalfR-08.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.9047,
  "lng": -77.0164,
  "site": "https://dc.gov/",
  "about": "华盛顿哥伦比亚特区（英语：Washington, D.C.），正式名称为哥伦比亚特区（District of Columbia、D.C.），简称华盛顿特区、华盛顿D.C.、华盛顿（Washington）或特区（the District），中文又别称华府，是美利坚合众国的首都，为大多数美国联邦政府机关、各国驻美使馆及世界银行、国际货币基金、美洲国家组织等国际组织总部所在地，拥有为数众多的博物馆与文化史迹。\n1776年美国独立时的首都是费城，之后首都因美国独立战争与国家新立而屡有变迁，到1785年改定纽约为首都。1790年7月1日，美国国会通过《首都选址法》，决定将首都从纽约迁至波多马克河和安那考斯迪亚河汇合处附近；但完成正式迁都前，以费城为行都。1800年，美国联邦政府部门从费城迁往建设完成的华盛顿，华盛顿开始作为首都正式运作至今。华盛顿哥伦比亚特区实际上是由美国国会直接管辖的联邦地区，因此不属于美国的任何州份。\n华盛顿哥伦比亚特区位于美国东岸的中大西洋地区，属马里兰州和弗吉尼亚州的交界处，两州界河波多马克河由西北向东南流贯特区，形成特区西面的天然界限。",
  "lang": "zh",
  "page": "华盛顿哥伦比亚特区"
 },
 "Northern Virginia": {
  "title": "Northern Virginia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Tysons_Corner_Sunset_.jpg/960px-Tysons_Corner_Sunset_.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.8625,
  "lng": -77.345,
  "about": "北弗吉尼亚（英语：Northern Virginia，简称NOVA或NoVA），是对美国弗吉尼亚州北部一些县和独立市的称呼，此地靠近华盛顿哥伦比亚特区，2019年时估计人口为3,159,639人，占弗吉尼亚州总人口的37.02％，是弗吉尼亚州人口最多和收入最高的地区，该地的一些县也是美国收入最高的县之一。\n北弗吉尼亚的交通基础设施包括罗纳德·里根华盛顿国家机场和华盛顿杜勒斯国际机场、华盛顿地铁、弗吉尼亚铁路特快以及州际公路系统。\n该地区著名地标包括五角大楼和中央情报局，旅游景点有始建于十三个殖民地和南北战争时期的维农山庄和阿灵顿国家公墓。",
  "lang": "zh",
  "page": "北弗吉尼亚"
 },
 "Shenandoah Valley": {
  "title": "Shenandoah Valley",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Shenandoah_River%2C_aerial.jpg/960px-Shenandoah_River%2C_aerial.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.5,
  "lng": -78.85,
  "about": "谢南多亚河谷（英语：Shenandoah Valley）位于美国弗吉尼亚州西部，从温彻斯特一直延伸到斯汤顿，东部被蓝岭山脉约束，西部的边缘则是阿巴拉契亚高原和阿勒格尼高原。它是阿巴拉契亚高原的沟谷地区的一部分。河谷中的其它城镇有哈里森堡、韦恩斯伯勒和弗兰特罗亚尔。谢南多亚河谷的中心是谢南多亚河，马萨纳腾山位于谷地中部。\n“谢南多亚”这个名字来自印第安人的语言，意思是“星之美丽的女儿”。河谷底部的道路一开始是土著人部落迁徙时使用的道路，后来成为重要的交通路线。20世纪里这条交通要道是要收路费的。后来弗吉尼亚州收购了这条道路，现在它是11号美国国道。此外81号州际公路在大多数地方与它平行。\n从地质上来看谢南多亚河谷一直延伸到罗阿诺克。但是罗阿诺克和莱克星顿都不在谢南多亚河盆地中。从北向南希弗吉尼亚有两个县位于谢南多亚河谷中：伯克利县和杰斐逊县。弗吉尼亚州有七个县位于谢南多亚河谷：腓特烈郡、克拉克县、瓦伦郡、谢南多亚郡、佩奇县、罗京安郡和奥古斯塔郡。\n谢南多亚河谷是一个重要的农业区。虽然它非常富饶，但是在历史上它是从东部过来的移民的一个巨大的障碍。1716年弗吉尼亚殖民地总督亚历山大·斯波茨伍德在斯威夫特河山口跨越这个河谷。",
  "lang": "zh",
  "page": "雪倫多亞河谷"
 },
 "Charlottesville, Virginia": {
  "title": "Charlottesville, Virginia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Charlottesville%2C_Virginia.jpg/960px-Charlottesville%2C_Virginia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 38.0299,
  "lng": -78.479,
  "site": "http://www.charlottesville.org/",
  "about": "夏洛茨维尔（英语：Charlottesville）是美国弗吉尼亚州的一座城市。它是阿尔伯马尔郡的县治，但本身也是一座独立市。詹姆斯河的支流里凡纳河流经市内，蓝岭山脉位于城市以西约30公里，位于里士满以西102公里。\n曾任美国总统的托马斯·杰斐逊、詹姆斯·麦迪逊和詹姆斯·门罗都曾在夏洛茨维尔居住。杰斐逊的故居蒙蒂塞洛以及他创建的弗吉尼亚大学均位于该市邻近区域，两者于1987年共同入选联合国教科文组织世界遗产。",
  "lang": "zh",
  "page": "夏洛蒂鎮"
 },
 "Richmond, Virginia": {
  "title": "Richmond, Virginia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/A_downtown_view_of_Richmond%2C_VA.jpg/960px-A_downtown_view_of_Richmond%2C_VA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.5408,
  "lng": -77.4367,
  "site": "https://www.rva.gov/",
  "about": "里士满（英语：Richmond）是美国弗吉尼亚州首府，总人口约20万，是该州人口最多的城市之一，都会区人口超过100万，是该州第三大都会区。\n在美国内战期间，里士满是当时美利坚联盟国的首都。里士满国际机场位于该市东南部。",
  "lang": "zh",
  "page": "里士满 (弗吉尼亚州)"
 },
 "Williamsburg, Virginia": {
  "title": "Williamsburg, Virginia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/The_Governor%27s_Palace_--_Williamsburg_%28VA%29_September_2012.jpg/960px-The_Governor%27s_Palace_--_Williamsburg_%28VA%29_September_2012.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.2708,
  "lng": -76.7069,
  "site": "http://www.williamsburgva.gov/",
  "about": "威廉斯堡（英语：Williamsburg）是一座美国弗吉尼亚州的独立市，位于该州东南弗吉尼亚半岛上。地处汉普顿锚地都会区的北部的威廉斯堡与詹姆斯城县和约克县接壤。\n威廉斯堡的前身是1632年建立在詹姆斯河和约克河之间的中部种植园（Middle Plantation）。1699年至1780年间，威廉斯堡曾是弗吉尼亚殖民地的首府。美国独立战争期间，威廉斯堡作为殖民地的政治中心经历了一系列政治事件。美国历史第二悠久的大学——威廉与玛丽学院于1693年建于此地，该学院是九所殖民地时期建立的大学中位于南方的唯一一所。\n威廉斯堡以旅游业作为经济支柱，修复后的殖民地威廉斯堡（Colonial Williamsburg）是主要的旅游景点。威廉斯堡与附近的詹姆斯敦和约克敦一起构成了历史三角地带（Historic Triangle），每年吸引超过400万人次的游客。今日的威廉斯堡是一座大学城，一大半居民都是威廉与玛丽学院的学生和教工。2010年人口普查显示该市人口为14068人，2019年的预测数字为14954人。《弗吉尼亚公报》是该市的报纸。",
  "lang": "zh",
  "page": "威廉斯堡 (弗吉尼亚州)"
 },
 "Virginia Beach, Virginia": {
  "title": "Virginia Beach, Virginia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/VB_Oceanfront.jpg/960px-VB_Oceanfront.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 36.85,
  "lng": -75.9778,
  "site": "http://www.vbgov.com/",
  "about": "弗吉尼亚比奇（英语：Virginia Beach，发音：/vɚˌgɪniʌˈbiːtʃ/）是美国弗吉尼亚州南汉普顿锚地的独立市，位于大西洋和切萨皮克湾之间，南邻北卡罗来纳州。根据美国2010年人口普查，人口为437,994；虽然该市大部分是郊区，但是仍该州最大的城市，也是全国人口第44多的城市。弗吉尼亚海滩位于大西洋上的切萨皮克湾口，是汉普顿锚地都市区最大的城市。该地区被称为\"美国第一地区\"，还包括独立市切萨皮克、汉普顿、纽波特纽斯、诺福克、朴次茅斯和萨福克等。\n弗吉尼亚海滩是一个度假城市，有数英里的海滩和数百家酒店，汽车旅馆和餐馆沿其海滨。该市每年都举办东海岸冲浪锦标赛，以及北美沙滩足球锦标赛。这里还拥有几个州立公园、几个长期保护的海滩区、军事基地、一些大公司、弗吉尼亚卫斯理大学和瑞金大学、帕特·罗伯逊的基督教广播网（CBN），以及许多历史古迹。亨利角位于切萨皮克湾和大西洋交汇处附近，是英国殖民者首次登陆的地点，他们最终于1607年4月26日定居在詹姆斯敦。",
  "lang": "zh",
  "page": "維珍尼亞海灘"
 },
 "Chincoteague, Virginia": {
  "title": "Chincoteague, Virginia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/WestChincoteague2021.jpg/960px-WestChincoteague2021.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 37.9347,
  "lng": -75.3678,
  "site": "http://www.chincoteague-va.gov/",
  "about": "Chincoteague ( or ) is a town in Accomack County, Virginia, United States.  The town includes the whole of Chincoteague Island and an area of adjacent water.  The population was  3,344 at the 2020 census. The town is a tourist gateway to the Chincoteague National Wildlife Refuge on adjacent Assateague Island, the location of a popular recreational beach and home of the Virginia herd of Chincoteague Ponies.",
  "lang": "en",
  "page": "Chincoteague, Virginia"
 },
 "Harpers Ferry, West Virginia": {
  "title": "Harpers Ferry, West Virginia",
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Jefferson_County_West_Virginia_Incorporated_and_Unincorporated_areas_Harpers_Ferry_Highlighted.svg/960px-Jefferson_County_West_Virginia_Incorporated_and_Unincorporated_areas_Harpers_Ferry_Highlighted.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lat": 39.3278,
  "lng": -77.7464,
  "site": "http://www.harpersferrywv.us/",
  "about": "哈珀斯渡口（英语：Harpers Ferry，或称哈普斯费里）是美国西弗吉尼亚州杰斐逊县的一个镇，位于波多马克河和谢南多厄河交汇处，也是马里兰州、弗吉尼亚州、西弗吉尼亚州接壤处。该镇1763年设立。根据2010年美国人口普查，人口为286人。\n哈珀斯渡口位在波多马克河和谢南多厄河交汇处的冲积平原，高地围绕四周，历史上此地以1859年约翰‧布朗领导夺取军火库的暴动而闻名。\n哈珀斯渡口的低处位于哈珀斯渡口国家历史公园内。其余部分则属于哈珀斯渡口史迹区。此外还有两个国家史迹位于附近：跨越波多马克河的巴尔的摩与俄亥俄铁路桥，以及圣彼得罗马天主教教堂。\n阿巴拉契亚步道保护局（Appalachian Trail Conservancy ，ATC ）的总部位在此地，而哈珀斯渡口也是该步道直接穿越的少数几个城镇之一。本地的户外活动也很著名，包括泛舟、钓鱼、登山脚踏车、独木舟、攀岩等等。",
  "lang": "zh",
  "page": "哈珀斯渡口 (西弗吉尼亚州)"
 }
};
