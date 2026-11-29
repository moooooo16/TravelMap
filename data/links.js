// Official sites and ticket pages, by the sight's Chinese name. Each was opened and its title read
// on 2026-11-29 (the Xcaret group and the anthropology museum refuse scripts: taken on trust).
// A sight not here gets a search link. data/wiki.js keeps Wikidata's official site of each page (mostly town
// halls): somewhere to look when adding one here.
const LINKS = {
  西卡莱特: "https://www.xcaret.com", 谢尔哈: "https://www.xelha.com", 西普洛: "https://www.xplor.travel", 霍奇米尔科花船夜宴: "https://www.xoxicancun.com",
  秘密河: "https://www.riosecreto.com", 水下雕塑博物馆: "https://musamexico.org", 鳄鱼动物园: "https://www.crococunzoo.com", 探险乐园: "https://www.venturapark.com",
  可可邦戈: "https://www.cocobongo.com", 加拉丰礁石公园: "https://www.garrafon.com", 激情岛: "https://www.isla-pasion.com", 坎昆互动水族馆: "https://www.interactiveaquariumcancun.com",
  查卡纳布公园: "https://cozumelparks.com", 南角生态公园: "https://cozumelparks.com", 玛雅列车: "https://www.trenmaya.gob.mx", 巧克力博物馆: "https://choco-storymexico.com",
  剑麻庄园: "https://www.haciendaviva.com", 奇琴伊察: "https://www.inah.gob.mx/zonas/146-zona-arqueologica-de-chichen-itza", 科巴遗址: "https://www.inah.gob.mx/zonas/93-zona-arqueologica-de-coba",
  特奥蒂瓦坎金字塔: "https://www.inah.gob.mx/zonas/23-zona-arqueologica-de-teotihuacan", 金字塔洞穴餐厅: "https://www.lagruta.mx",
  国家人类学博物馆: "https://www.mna.inah.gob.mx", 查普尔特佩克城堡: "https://mnh.inah.gob.mx", "弗里达·卡罗故居（蓝房子）": "https://www.museofridakahlo.org.mx",
  帕帕洛特儿童博物馆: "https://www.papalote.org.mx", 因布尔萨水族馆: "https://www.acuarioinbursa.com.mx", 索玛雅博物馆: "https://www.museosoumaya.org",
  儿童职业体验城: "https://mexico.kidzania.com", 墨西哥六旗乐园: "https://www.sixflags.com.mx", 胡麦克斯博物馆: "https://www.fundacionjumex.org", 墨西哥摔角: "https://cmll.com",
  记忆与宽容博物馆: "https://www.myt.org.mx", 阿纳瓦卡依博物馆: "https://museoanahuacalli.org.mx", 国家艺术博物馆: "https://munal.mx", 拉美塔观景台: "https://torrelatinoamericana.com.mx",
  "罗塞塔面包店与 El Moro 吉事果": "https://rosetta.com.mx", 瓜达卢佩圣母大教堂: "https://virgendeguadalupe.org.mx",
  安帕罗博物馆: "https://museoamparo.com", 瓦尔基里科: "https://valquirico.com", 墨西哥花园: "https://jardinesdemexico.com", 拉斯埃斯塔卡斯泉河: "https://lasestacas.com",
  托兰通戈温泉峡谷: "https://www.grutastolantongo.com.mx", 超现实主义花园: "https://laspozasxilitla.org.mx", 恰尔科植物园: "https://elcharco.org.mx", 奥罗拉艺术工厂: "https://fabricalaaurora.com",
  伊甸矿: "https://minaeleden.com.mx", 瓜达拉哈拉动物园: "https://www.zooguadalajara.com.mx", 龙舌兰酒厂与蓝色龙舌兰田: "https://mundocuervo.com", 巴亚尔塔植物园: "https://www.vbgardens.org",
  夜之韵律: "https://www.vallarta-adventures.com", 丛林溜索: "https://losveranoscanopy.com", 弗洛拉农场: "https://www.flora-farms.com", 野峡谷探险公园: "https://wildcanyon.com.mx",
  奇瓦瓦太平洋铁路: "https://chepe.mx", 铜峡谷探险公园: "https://parquebarrancas.com", 熔炉公园: "https://www.parquefundidora.org", 奇平克生态公园: "https://www.chipinque.org.mx",
  沙漠博物馆: "https://www.museodeldesierto.org", 马德罗酒庄: "https://madero.com", 韦拉克鲁斯水族馆: "https://www.acuariodeveracruz.com", 马萨特兰大水族馆: "https://granacuario.com",
  哈拉帕人类学博物馆: "https://www.uv.mx/max", 民族植物园: "https://jardinoaxaca.mx",
  坎昆玛雅博物馆: "https://www.inah.gob.mx/museos/museo-maya-de-cancun", 乌斯马尔遗址: "https://www.inah.gob.mx/zonas/110-zona-arqueologica-de-uxmal",
  济比恰尔通遗址: "https://www.inah.gob.mx/zonas/zona-arqueologica-de-dzibilchaltun", 伊克基尔天然井: "https://cenoteikkil.com/",
  查普尔特佩克森林与动物园: "https://www.chapultepec.org.mx/", 帕拉福克斯图书馆: "https://palafoxiana.com/biblioteca/", 非洲野生动物园: "https://africamsafari.com/",
};
