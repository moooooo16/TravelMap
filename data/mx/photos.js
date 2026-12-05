// Written by tools/enrich.mjs: delete a line to have it asked again.
const PHOTOS = {
 "海豚海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Playa_Delfines%2C_Canc%C3%BAn_-_Panorama.jpg/960px-Playa_Delfines%2C_Canc%C3%BAn_-_Panorama.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Playa_Delfines_%2812916929323%29.jpg/960px-Playa_Delfines_%2812916929323%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d5/Vista_del_Hotel_Hilton_desde_el_Mirador_de_Playa_Delfines%2C_Canc%C3%BAn._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Playa_Delfines_-_panoramio.jpg/960px-Playa_Delfines_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/PLAYA_DELFINES_02_-_01_ENE_2013_-_panoramio.jpg/960px-PLAYA_DELFINES_02_-_01_ENE_2013_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "坎昆玛雅博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Cabeza_de_se%C3%B1or_con_tocado.jpg/960px-Cabeza_de_se%C3%B1or_con_tocado.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Cajetes%2C_vasijas%2C_platos_del_Museo_Maya_de_Canc%C3%BAn14.jpg/960px-Cajetes%2C_vasijas%2C_platos_del_Museo_Maya_de_Canc%C3%BAn14.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Museo_Maya_de_Cancun.jpg/960px-Museo_Maya_de_Cancun.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Museo_Maya_de_Canc%C3%BAn_%283%29.jpg/960px-Museo_Maya_de_Canc%C3%BAn_%283%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Museo_Maya_de_Canc%C3%BAn_%289%29.jpg/960px-Museo_Maya_de_Canc%C3%BAn_%289%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃尔雷遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Arheolo%C5%A1ko_nalazi%C5%A1te_El_Rey%2C_Canc%C3%BAn%2C_Meksiko.jpg/960px-Arheolo%C5%A1ko_nalazi%C5%A1te_El_Rey%2C_Canc%C3%BAn%2C_Meksiko.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Arheolo%C5%A1ko_nalazi%C5%A1te_El_Rey.jpg/960px-Arheolo%C5%A1ko_nalazi%C5%A1te_El_Rey.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/El_Rey_Zona_Arqueologica%2C_Cancun%2C_Mexico_RFDZ1265.jpg/960px-El_Rey_Zona_Arqueologica%2C_Cancun%2C_Mexico_RFDZ1265.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/El_Rey_archaeological_site.jpg/960px-El_Rey_archaeological_site.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "水下雕塑博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/DSCN0626_%2814108251890%29.jpg/960px-DSCN0626_%2814108251890%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Volkswagen_Underwater_%2821722501543%29.jpg/960px-Volkswagen_Underwater_%2821722501543%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "28 号市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Mercado_28_Cancun%2C_Mexico_Julio_2012_-_01.jpg/960px-Mercado_28_Cancun%2C_Mexico_Julio_2012_-_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Mercado_28_Cancun%2C_Mexico_Julio_2012_-_03.jpg/960px-Mercado_28_Cancun%2C_Mexico_Julio_2012_-_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Mercado_28_Cancun%2C_Mexico_Julio_2012_-_04.jpg/960px-Mercado_28_Cancun%2C_Mexico_Julio_2012_-_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Mercado_28_Cancun%2C_Mexico_Julio_2012_-_02.jpg/960px-Mercado_28_Cancun%2C_Mexico_Julio_2012_-_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Mercado_28%2C_Canc%C3%BAn_2014.jpg/960px-Mercado_28%2C_Canc%C3%BAn_2014.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "孔托伊岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/IslaContoy-PeterMaas.JPG/960px-IslaContoy-PeterMaas.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "龟滩与托尔图加斯码头": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Playa_Tortugas_cancun.jpg/960px-Playa_Tortugas_cancun.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Playas_de_Canc%C3%BAn_-_M%C3%A9xico_2.015_-_panoramio.jpg/960px-Playas_de_Canc%C3%BAn_-_M%C3%A9xico_2.015_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Canc%C3%BAn_M%C3%A9xico.jpg/960px-Canc%C3%BAn_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/GreenSeaTurtlesAkumalCancunMexico01.JPG/960px-GreenSeaTurtlesAkumalCancunMexico01.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/GreenSeaTurtlesAkumalCancunMexico04.JPG/960px-GreenSeaTurtlesAkumalCancunMexico04.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "霍奇米尔科花船夜宴": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Xoximilco%2C_Riviera_Maya%2C_Quintana_Roo%2C_Mexico_2021.jpg/960px-Xoximilco%2C_Riviera_Maya%2C_Quintana_Roo%2C_Mexico_2021.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "玛雅列车": [],
 "莫雷洛斯港珊瑚礁": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Parque_nacional_Arrecife_de_Puerto_Morelos_2.jpg/960px-Parque_nacional_Arrecife_de_Puerto_Morelos_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Personas_practicando_snorkel_en_arrecife_de_Puerto_Morelos_1.jpg/960px-Personas_practicando_snorkel_en_arrecife_de_Puerto_Morelos_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Vista_de_Puerto_Morelos_desde_el_arrecife.jpg/960px-Vista_de_Puerto_Morelos_desde_el_arrecife.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Vista_del_Mar_Caribe_desde_el_Parque_nacional_Arrecife_de_Puerto_Morelos.jpg/960px-Vista_del_Mar_Caribe_desde_el_Parque_nacional_Arrecife_de_Puerto_Morelos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Personas_haciendo_snorkel_en_el_Parque_nacional_Arrecife_de_Puerto_Morelos.jpg/960px-Personas_haciendo_snorkel_en_el_Parque_nacional_Arrecife_de_Puerto_Morelos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鳄鱼动物园": [],
 "天然井之路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Acropora_palmata_f%C3%B3sil.jpg/960px-Acropora_palmata_f%C3%B3sil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "第五大道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Walking_on_Quinta_Avenida%2C_Playa_del_Carmen%2C_QR%2C_Mexico.jpg/960px-Walking_on_Quinta_Avenida%2C_Playa_del_Carmen%2C_QR%2C_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Quinta_Avenida_at_Calle_6_Norte_-_Playa_del_Carmen%2C_Mexico_-_August_15%2C_2014.jpg/960px-Quinta_Avenida_at_Calle_6_Norte_-_Playa_del_Carmen%2C_Mexico_-_August_15%2C_2014.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Quinta_Avenida_at_Calle_4_Norte_-_Playa_del_Carmen%2C_Mexico_-_August_15%2C_2014_02.jpg/960px-Quinta_Avenida_at_Calle_4_Norte_-_Playa_del_Carmen%2C_Mexico_-_August_15%2C_2014_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Avenida_5%2C_Playa_del_Carmen_QR.jpg/960px-Avenida_5%2C_Playa_del_Carmen_QR.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/ac/Comercios_en_la_quinta_Avenida%2C_Playa_del_Carmen._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "西卡莱特": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Swimming_with_dolphins.jpg/960px-Swimming_with_dolphins.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/The_Beach_at_Xcaret_Park.jpg/960px-The_Beach_at_Xcaret_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Xcaret-Mexico-Espectacular.jpg/960px-Xcaret-Mexico-Espectacular.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "西普洛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Route_307_%28Xplor_adventure_park%29%2C_Quintana_Roo%2C_Mexico_2.jpg/960px-Route_307_%28Xplor_adventure_park%29%2C_Quintana_Roo%2C_Mexico_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Vista_Parque_Xplor_desde_torre_esc%C3%A9nica.JPG/960px-Vista_Parque_Xplor_desde_torre_esc%C3%A9nica.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Xplor%2C_Mexico_-_panoramio_%282%29.jpg/960px-Xplor%2C_Mexico_-_panoramio_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "谢尔哈": [
  "https://upload.wikimedia.org/wikipedia/commons/5/55/Xel-ha-inlet.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "秘密河": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Cueva_R%C3%ADo_Secreto_%281%29.jpg/960px-Cueva_R%C3%ADo_Secreto_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蓝色天然井": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Cenote_privado_en_Playa_del_Carmen.jpg/960px-Cenote_privado_en_Playa_del_Carmen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Cenote_dentro_del_hotel_Sandos_Caracol_Playa_del_Carmen.jpg/960px-Cenote_dentro_del_hotel_Sandos_Caracol_Playa_del_Carmen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Cueva_R%C3%ADo_Secreto_%281%29.jpg/960px-Cueva_R%C3%ADo_Secreto_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿库马尔海龟湾": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Akumal_Half-moon_Bay-27527-2.jpg/960px-Akumal_Half-moon_Bay-27527-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/GreenSeaTurtlesAkumalCancunMexico05.JPG/960px-GreenSeaTurtlesAkumalCancunMexico05.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "亚尔库潟湖": [],
 "双眼天然井": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Entrance_to_Dos_Ojos.JPG/960px-Entrance_to_Dos_Ojos.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "西普哈海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Xpu-Ha.jpg/960px-Xpu-Ha.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Palmera_en_Xpu-Ha.jpg/960px-Palmera_en_Xpu-Ha.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "玛雅村落体验": [],
 "帕兰卡珊瑚礁": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Palancar_reef.jpg/960px-Palancar_reef.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "天堂沙洲": [],
 "南角生态公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/04/Cozumel_Caracol_Punta_Sur_feb_2011_%282%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Cozumel_Punta_Sur-27527.jpg/960px-Cozumel_Punta_Sur-27527.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Cozumel_Punta_Sur_View-27527.jpg/960px-Cozumel_Punta_Sur_View-27527.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1d/EscudoOcomo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "查卡纳布公园": [
  "https://upload.wikimedia.org/wikipedia/commons/a/ad/Parque_Chankanaab%2C_Cozumel-_Chankanaab_Park_%2823771305644%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "圣赫瓦西奥遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Altar%2C_San_Gervasio.JPG/960px-Altar%2C_San_Gervasio.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Hand_prints_at_Las_Manitas%2C_San_Gervasio.JPG/960px-Hand_prints_at_Las_Manitas%2C_San_Gervasio.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2c/Ka%27Na_Nah_%22Casa_alta%22.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Los_Murcielagos%2C_San_Gervasio.JPG/960px-Los_Murcielagos%2C_San_Gervasio.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "北滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Playa_Norte%2C_Isla_Mujeres_QR_2020_01.jpg/960px-Playa_Norte%2C_Isla_Mujeres_QR_2020_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Playa_Norte%2C_Isla_Mujeres_QR_2020_02.jpg/960px-Playa_Norte%2C_Isla_Mujeres_QR_2020_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Playa_del_Norte_Isla_Mujeres_%288951159667%29.jpg/960px-Playa_del_Norte_Isla_Mujeres_%288951159667%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Playa_del_Norte_Isla_Mujeres_%288951162573%29.jpg/960px-Playa_del_Norte_Isla_Mujeres_%288951162573%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Playa_del_Norte_Isla_Mujeres_%288951089219%29.jpg/960px-Playa_del_Norte_Isla_Mujeres_%288951089219%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "南角": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Punta_Sur_Lighthouse%2C_Isla_Mujeres.jpg/960px-Punta_Sur_Lighthouse%2C_Isla_Mujeres.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Restaurant_at_Punta_Sur%2C_Isla_Mujeres_%2841791756590%29.jpg/960px-Restaurant_at_Punta_Sur%2C_Isla_Mujeres_%2841791756590%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Punta_Sur%2C_Isla_Mujeres%2C_Quintana_Roo.jpg/960px-Punta_Sur%2C_Isla_Mujeres%2C_Quintana_Roo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Punta_Sur%2C_Isla_Mujeres_-_panoramio.jpg/960px-Punta_Sur%2C_Isla_Mujeres_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Punta_Sur%2C_Isla_Mujeres_-_panoramio_%289%29.jpg/960px-Punta_Sur%2C_Isla_Mujeres_-_panoramio_%289%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鲸鲨同游": [],
 "莫斯基托角沙洲": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Punta_Mosquito_from_the_Sea_%285307726422%29.jpg/960px-Punta_Mosquito_from_the_Sea_%285307726422%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "科科斯角荧光海": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Playa_tortuga_and_Punta_Cocos%2C_Isla_Holbox_%2842877726544%29.jpg/960px-Playa_tortuga_and_Punta_Cocos%2C_Isla_Holbox_%2842877726544%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "三岛游": [],
 "图卢姆遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Zona_arqueol%C3%B3gica_Tulum%2C_M%C3%A9xico.jpg/960px-Zona_arqueol%C3%B3gica_Tulum%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Zona_Arqueol%C3%B3gica_de_Tulum_02.JPG/960px-Zona_Arqueol%C3%B3gica_de_Tulum_02.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Zona_Arqueol%C3%B3gica_de_Tulum_2.JPG/960px-Zona_Arqueol%C3%B3gica_de_Tulum_2.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Zona_Arqueol%C3%B3gica_de_Tulum_5.JPG/960px-Zona_Arqueol%C3%B3gica_de_Tulum_5.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Zona_Arqueol%C3%B3gica_de_Tulum_4.JPG/960px-Zona_Arqueol%C3%B3gica_de_Tulum_4.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大天然井": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Gran_Cenote_Tulum_%28125162449%29.jpeg/960px-Gran_Cenote_Tulum_%28125162449%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Gran_Cenote_Tulum_%28125162155%29.jpeg/960px-Gran_Cenote_Tulum_%28125162155%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Gran_cenote_Tulum_%2821379178572%29.jpg/960px-Gran_cenote_Tulum_%2821379178572%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Gran_cenote_Tulum_%2820767214144%29.jpg/960px-Gran_cenote_Tulum_%2820767214144%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Gran_cenote_Tulum_%2820767289564%29.jpg/960px-Gran_cenote_Tulum_%2820767289564%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "天堂海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Playa_Paraiso%2C_Tulum_QR_Oct_2023.jpg/960px-Playa_Paraiso%2C_Tulum_QR_Oct_2023.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Playa_Para%C3%ADso%2C_Tulum%2C_M%C3%A9xico_-_panoramio.jpg/960px-Playa_Para%C3%ADso%2C_Tulum%2C_M%C3%A9xico_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Playa_de_Tulum_%28M%C3%A9xico%29.jpg/960px-Playa_de_Tulum_%28M%C3%A9xico%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Atardecer_en_Playa_Para%C3%ADso_%282512405627%29.jpg/960px-Atardecer_en_Playa_Para%C3%ADso_%282512405627%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Foto_de_gloreta_de_Avenida_Tulum.jpg/960px-Foto_de_gloreta_de_Avenida_Tulum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "锡安卡安生物圈保护区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Bi%C3%B3sfera_de_Sian_Kaan_Quintana_Roo.JPG/960px-Bi%C3%B3sfera_de_Sian_Kaan_Quintana_Roo.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "科巴遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Coba1.jpg/960px-Coba1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Coba_Ballcourt-27527.jpg/960px-Coba_Ballcourt-27527.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Coba_Nohoch_Mul-27527.jpg/960px-Coba_Nohoch_Mul-27527.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Coba_Noloch_Mull_Pano-27527.jpg/960px-Coba_Noloch_Mull_Pano-27527.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "穆伊尔遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/fb/Les_forest.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/ef/Les_forest_pyram.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Muyil2.jpg/960px-Muyil2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Muyil3.jpg/960px-Muyil3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡安鲁姆潟湖": [],
 "蜘蛛猴保护区": [],
 "七色湖游船": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Laguna_de_Bacalar.JPG/960px-Laguna_de_Bacalar.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣费利佩堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Fuerte_de_San_Felipe_de_Bacalar%2C_Bacalar%2C_Quintana_Roo%2C_Mexico%2C_Mayo_2021_-_03.jpg/960px-Fuerte_de_San_Felipe_de_Bacalar%2C_Bacalar%2C_Quintana_Roo%2C_Mexico%2C_Mayo_2021_-_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Fuerte_de_San_Felipe_de_Bacalar%2C_Bacalar%2C_Quintana_Roo%2C_Mexico%2C_Mayo_2021_-_02.jpg/960px-Fuerte_de_San_Felipe_de_Bacalar%2C_Bacalar%2C_Quintana_Roo%2C_Mexico%2C_Mayo_2021_-_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Fuerte_de_San_Felipe_de_Bacalar%2C_Bacalar%2C_Quintana_Roo%2C_Mexico%2C_Mayo_2021_-_04.jpg/960px-Fuerte_de_San_Felipe_de_Bacalar%2C_Bacalar%2C_Quintana_Roo%2C_Mexico%2C_Mayo_2021_-_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Fuerte_de_San_Felipe_de_Bacalar%2C_Bacalar%2C_Quintana_Roo%2C_Mexico%2C_Mayo_2021_-_01.jpg/960px-Fuerte_de_San_Felipe_de_Bacalar%2C_Bacalar%2C_Quintana_Roo%2C_Mexico%2C_Mayo_2021_-_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Fuerte_de_Colores_-_Bacalar_QR_Mexico_Augusto_2009.jpg/960px-Fuerte_de_Colores_-_Bacalar_QR_Mexico_Augusto_2009.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴卡拉尔蓝色天然井": [
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/View_to_Bacalar_Cenote_%28http-www.bluekaymahahual.com%29_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "激流水道": [],
 "马哈瓦尔海滨道": [],
 "钦乔罗环礁": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Life_on_the_water_%286980036286%29.jpg/960px-Life_on_the_water_%286980036286%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "科温利奇遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Kohunlich_Entrance.jpg/960px-Kohunlich_Entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Kohunlich_IMG_2559.JPG/960px-Kohunlich_IMG_2559.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Kohunlich_IMG_2633.JPG/960px-Kohunlich_IMG_2633.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Kohunlich_Mask.JPG/960px-Kohunlich_Mask.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "玛雅文化博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/MUSEO_DE_LA_CULTURA_MAYA%2C_CHETUMAL_-_panoramio.jpg/960px-MUSEO_DE_LA_CULTURA_MAYA%2C_CHETUMAL_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Hochob_%28Campeche%29_Museo_de_la_cultura_Maya.jpg/960px-Hochob_%28Campeche%29_Museo_de_la_cultura_Maya.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Museo_de_la_Cultura_Maya%2C_Chetumal%2C_Q._Roo_-_panoramio.jpg/960px-Museo_de_la_Cultura_Maya%2C_Chetumal%2C_Q._Roo_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Museo_de_la_Cultura_Maya%2C_Chetumal%2C_Q._Roo._-_panoramio.jpg/960px-Museo_de_la_Cultura_Maya%2C_Chetumal%2C_Q._Roo._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Chetumal-2.JPG/960px-Chetumal-2.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蒙特霍大道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Monumento_a_la_patria.jpg/960px-Monumento_a_la_patria.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大广场与大教堂": [
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/046CupolaSPietro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Catedral_de_Yucat%C3%A1n.JPG/960px-Catedral_de_Yucat%C3%A1n.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Escudo_de_la_catedral._S.XIX_-_panoramio.jpg/960px-Escudo_de_la_catedral._S.XIX_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Merida_-_Cathedral_de_San_Ildefonso_-_Fassade_-_Paulus_1.jpg/960px-Merida_-_Cathedral_de_San_Ildefonso_-_Fassade_-_Paulus_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Zocalo_cathedral.jpg/960px-Zocalo_cathedral.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "玛雅世界大博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Inauguraci%C3%B3n_del_Gran_Museo_del_Mundo_Maya_M%C3%A9rida%2C_Yucat%C3%A1n_dic_2012_08.jpg/960px-Inauguraci%C3%B3n_del_Gran_Museo_del_Mundo_Maya_M%C3%A9rida%2C_Yucat%C3%A1n_dic_2012_08.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Inauguraci%C3%B3n_del_Gran_Museo_del_Mundo_Maya_M%C3%A9rida%2C_Yucat%C3%A1n_dic_2012_11.jpg/960px-Inauguraci%C3%B3n_del_Gran_Museo_del_Mundo_Maya_M%C3%A9rida%2C_Yucat%C3%A1n_dic_2012_11.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Gran_Museo_del_Mundo_Maya_-_Dic_2018_01.jpg/960px-Gran_Museo_del_Mundo_Maya_-_Dic_2018_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1f/Inauguraci%C3%B3n_del_Gran_Museo_del_Mundo_Maya_M%C3%A9rida%2C_Yucat%C3%A1n_dic_2012_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Inauguraci%C3%B3n_del_Gran_Museo_del_Mundo_Maya_M%C3%A9rida%2C_Yucat%C3%A1n_dic_2012_02.jpg/960px-Inauguraci%C3%B3n_del_Gran_Museo_del_Mundo_Maya_M%C3%A9rida%2C_Yucat%C3%A1n_dic_2012_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "乌斯马尔遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/2006-08-01_uxmal_pyramide.jpg/960px-2006-08-01_uxmal_pyramide.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Detail_of_the_House_of_the_Turtles_-_Uxmal_by_archer10_%28Dennis%29_SLOW_-_001.jpg/960px-Detail_of_the_House_of_the_Turtles_-_Uxmal_by_archer10_%28Dennis%29_SLOW_-_001.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Governor%27s_Palace_details%2C_Uxmal.jpg/960px-Governor%27s_Palace_details%2C_Uxmal.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Governor%27s_Palace_rear_view%2C_Uxmal.jpg/960px-Governor%27s_Palace_rear_view%2C_Uxmal.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡巴遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/0055_Kabah.JPG/960px-0055_Kabah.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/0064_Kabah.JPG/960px-0064_Kabah.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/2002.12.29_18_Codz_Poop_Kabah_Yucatan_Mexico.jpg/960px-2002.12.29_18_Codz_Poop_Kabah_Yucatan_Mexico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Coodz_Poop.jpg/960px-Coodz_Poop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巧克力博物馆": [],
 "济比恰尔通遗址": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/9/92/Dzibilchaltun_cenote.jpg/960px-Dzibilchaltun_cenote.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Dzibilchaltun%2C_Temple_of_the_Seven_Dolls_%2814363090911%29.jpg/960px-Dzibilchaltun%2C_Temple_of_the_Seven_Dolls_%2814363090911%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/DzibilchaltunColonialOpenChapel.jpg/960px-DzibilchaltunColonialOpenChapel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/3b/Dzibilchalt%C3%BAn_Archway_of_the_Temple_of_the_7_Doll.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "奥蒙三天然井": [],
 "玛雅潘遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/cc/Mayapan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Mayapan2.jpg/960px-Mayapan2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Mayapan_%272010_-_31.JPG/960px-Mayapan_%272010_-_31.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b1/Mayapan_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "剑麻庄园": [],
 "洛尔通洞穴": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Cavepaintings-loltun.jpg/960px-Cavepaintings-loltun.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Grutas_de_Loltun_2.JPG/960px-Grutas_de_Loltun_2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奇琴伊察": [
  "https://upload.wikimedia.org/wikipedia/en/e/ec/HighPriestTemple.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/960px-Chichen_Itza_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/2009_excavation_ChichenItza.JPG/960px-2009_excavation_ChichenItza.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/2014-01-03_Tzompantli_in_Chich%C3%A9n_Itz%C3%A1_anagoria.jpg/960px-2014-01-03_Tzompantli_in_Chich%C3%A9n_Itz%C3%A1_anagoria.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伊克基尔天然井": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Cenote_en_Chich%C3%A9n_Itz%C3%A1%2C_Yucat%C3%A1n%2C_M%C3%A9xico.jpg/960px-Cenote_en_Chich%C3%A9n_Itz%C3%A1%2C_Yucat%C3%A1n%2C_M%C3%A9xico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Mexico_cave_steps.jpg/960px-Mexico_cave_steps.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨西天然井": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Cenote_Zac%C3%AD%2C_Valladolid_de_Yucatan_2009.jpg/960px-Cenote_Zac%C3%AD%2C_Valladolid_de_Yucatan_2009.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Cenote_Zac%C3%AD_03.jpg/960px-Cenote_Zac%C3%AD_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Cenote_Zaci%2C_Valladolid_de_Yucatan%2C_Julio_2012_03.jpg/960px-Cenote_Zaci%2C_Valladolid_de_Yucatan%2C_Julio_2012_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Cenote_Zaci%2C_Valladolid_de_Yucatan%2C_Julio_2012_01.jpg/960px-Cenote_Zaci%2C_Valladolid_de_Yucatan%2C_Julio_2012_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Cenote_Zaci%2C_Valladolid_de_Yucatan%2C_Julio_2012_02.jpg/960px-Cenote_Zaci%2C_Valladolid_de_Yucatan%2C_Julio_2012_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "苏伊通天然井": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Cenote_Suytun_%2813158193355%29.jpg/960px-Cenote_Suytun_%2813158193355%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Cenotes_Suytun_-_panoramio.jpg/960px-Cenotes_Suytun_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Cenotes_Suytun_-_panoramio_%282%29.jpg/960px-Cenotes_Suytun_-_panoramio_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Cenotes_Suytun_-_panoramio_%281%29.jpg/960px-Cenotes_Suytun_-_panoramio_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "济特努普双井": [],
 "埃克巴兰遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/2010._Ek%27_balam._Quintana_Roo._M%C3%A9xico.-20.jpg/960px-2010._Ek%27_balam._Quintana_Roo._M%C3%A9xico.-20.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Acropolis_-_Ek_Balam_Archaeological_Site_-_Near_Valladolid_-_Yucatan_-_Mexico_-_01.jpg/960px-Acropolis_-_Ek_Balam_Archaeological_Site_-_Near_Valladolid_-_Yucatan_-_Mexico_-_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Arco_de_Entrada_Ek_Balam_Yucat%C3%A1n_2008.jpg/960px-Arco_de_Entrada_Ek_Balam_Yucat%C3%A1n_2008.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1d/Detail_EkBalam_facade.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "圣贝尔纳迪诺修道院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Valladolid_%28Yucatan%29_Convento_de_San_Bernardino_2.jpg/960px-Valladolid_%28Yucatan%29_Convento_de_San_Bernardino_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Valladolid_%28Yucatan%29_Convento_de_San_Bernardino_studnia3.jpg/960px-Valladolid_%28Yucatan%29_Convento_de_San_Bernardino_studnia3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Valladolid_%28Yucatan%29_Convento_de_San_Bernardino_studnia2.jpg/960px-Valladolid_%28Yucatan%29_Convento_de_San_Bernardino_studnia2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Valladolid_%28Yucatan%29_Convento_de_San_Bernardino_Parque_Sisal1.jpg/960px-Valladolid_%28Yucatan%29_Convento_de_San_Bernardino_Parque_Sisal1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Convento_de_San_Bernardino_de_Siena%2C_Valladolid%2C_Yucatan%2C_Mexico_Abril_2021.jpg/960px-Convento_de_San_Bernardino_de_Siena%2C_Valladolid%2C_Yucatan%2C_Mexico_Abril_2021.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鹿之家": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Central_Courtyard_-_Casa_de_los_Venados_-_Valladolid_-_Yucatan_-_Mexico.jpg/960px-Central_Courtyard_-_Casa_de_los_Venados_-_Valladolid_-_Yucatan_-_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Hallway_with_Folk_Art_-_Casa_de_los_Venados_-_Valladolid_-_Yucatan_-_Mexico.jpg/960px-Hallway_with_Folk_Art_-_Casa_de_los_Venados_-_Valladolid_-_Yucatan_-_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Casa_de_los_Venados_plate.jpg/960px-Casa_de_los_Venados_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣安东尼奥修道院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Pap-Hol-Chac_-_ya_Convento_de_San_Antonio_de_Padua%2C_Izamal%2C_Yucatan%2C_Mexico_Marzo_2021-_02.jpg/960px-Pap-Hol-Chac_-_ya_Convento_de_San_Antonio_de_Padua%2C_Izamal%2C_Yucatan%2C_Mexico_Marzo_2021-_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Pap-Hol-Chac_-_ya_Convento_de_San_Antonio_de_Padua%2C_Izamal%2C_Yucatan%2C_Mexico_Marzo_2021-_12.jpg/960px-Pap-Hol-Chac_-_ya_Convento_de_San_Antonio_de_Padua%2C_Izamal%2C_Yucatan%2C_Mexico_Marzo_2021-_12.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Pap-Hol-Chac_-_ya_Convento_de_San_Antonio_de_Padua%2C_Izamal%2C_Yucatan%2C_Mexico_Marzo_2021-_03.jpg/960px-Pap-Hol-Chac_-_ya_Convento_de_San_Antonio_de_Padua%2C_Izamal%2C_Yucatan%2C_Mexico_Marzo_2021-_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Pap-Hol-Chac_-_ya_Convento_de_San_Antonio_de_Padua%2C_Izamal%2C_Yucatan%2C_Mexico_Marzo_2021-_06.jpg/960px-Pap-Hol-Chac_-_ya_Convento_de_San_Antonio_de_Padua%2C_Izamal%2C_Yucatan%2C_Mexico_Marzo_2021-_06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Pap-Hol-Chac_-_ya_Convento_de_San_Antonio_de_Padua%2C_Izamal%2C_Yucatan%2C_Mexico_Marzo_2021-_11.jpg/960px-Pap-Hol-Chac_-_ya_Convento_de_San_Antonio_de_Padua%2C_Izamal%2C_Yucatan%2C_Mexico_Marzo_2021-_11.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "基尼奇卡克莫金字塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Pir%C3%A1mide_Kinich_Kakm%C3%B3%2C_Izamal%2C_Yucatan%2C_Mexico_-_51106408777.jpg/960px-Pir%C3%A1mide_Kinich_Kakm%C3%B3%2C_Izamal%2C_Yucatan%2C_Mexico_-_51106408777.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Pir%C3%A1mide_Kinich_Kakm%C3%B3%2C_Izamal%2C_Yucatan%2C_Mexico_-_51106751749.jpg/960px-Pir%C3%A1mide_Kinich_Kakm%C3%B3%2C_Izamal%2C_Yucatan%2C_Mexico_-_51106751749.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Pir%C3%A1mide_Kinich_Kakm%C3%B3%2C_Izamal%2C_Yucatan%2C_Mexico_-_51106985531.jpg/960px-Pir%C3%A1mide_Kinich_Kakm%C3%B3%2C_Izamal%2C_Yucatan%2C_Mexico_-_51106985531.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Sunrise%2C_top_of_the_pyramid._Pir%C3%A1mide_Kinich_Kakm%C3%B3%2C_Izamal%2C_Yucatan%2C_Mexico.jpg/960px-Sunrise%2C_top_of_the_pyramid._Pir%C3%A1mide_Kinich_Kakm%C3%B3%2C_Izamal%2C_Yucatan%2C_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Sunrise%2C_Pir%C3%A1mide_Kinich_Kakm%C3%B3%2C_Izamal%2C_Yucatan%2C_Mexico_-_51107795820.jpg/960px-Sunrise%2C_Pir%C3%A1mide_Kinich_Kakm%C3%B3%2C_Izamal%2C_Yucatan%2C_Mexico_-_51107795820.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "塞莱斯通火烈鸟": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/American_Flamingoes_%28Phoenicopterus_ruber%29_-_Celestun_Biosphere_Reserve.jpg/960px-American_Flamingoes_%28Phoenicopterus_ruber%29_-_Celestun_Biosphere_Reserve.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "粉红湖": [],
 "拉加托斯河船游": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Flamingoes_at_R%C3%ADa_Lagartos.jpg/960px-Flamingoes_at_R%C3%ADa_Lagartos.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "普罗格雷索海滨与栈桥": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Beach_at_Progreso%2C_Yucat%C3%A1n.JPG/960px-Beach_at_Progreso%2C_Yucat%C3%A1n.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Faro-progreso-mx.JPG/960px-Faro-progreso-mx.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Progreso%2C_Yucatan.jpg/960px-Progreso%2C_Yucatan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Progreso_Founder_Statue.jpg/960px-Progreso_Founder_Statue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Progreso_de_noche_2.JPG/960px-Progreso_de_noche_2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃尔科尔奇托保护区": [],
 "坎佩切城墙老城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/15-07-15-Centro_hist%C3%B3rico_de_San_Francisco_de_Campeche-RalfR-WMA_0826.jpg/960px-15-07-15-Centro_hist%C3%B3rico_de_San_Francisco_de_Campeche-RalfR-WMA_0826.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/15-07-15-Centro_hist%C3%B3rico_de_San_Francisco_de_Campeche-RalfR-WMA_0850.jpg/960px-15-07-15-Centro_hist%C3%B3rico_de_San_Francisco_de_Campeche-RalfR-WMA_0850.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/15-07-15-Centro_hist%C3%B3rico_de_San_Francisco_de_Campeche-RalfR-WMA_0793.jpg/960px-15-07-15-Centro_hist%C3%B3rico_de_San_Francisco_de_Campeche-RalfR-WMA_0793.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/15-07-15-Centro_hist%C3%B3rico_de_San_Francisco_de_Campeche-RalfR-WMA_0807-09.jpg/960px-15-07-15-Centro_hist%C3%B3rico_de_San_Francisco_de_Campeche-RalfR-WMA_0807-09.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/15-07-15-Centro_hist%C3%B3rico_de_San_Francisco_de_Campeche-RalfR-WMA_0817.jpg/960px-15-07-15-Centro_hist%C3%B3rico_de_San_Francisco_de_Campeche-RalfR-WMA_0817.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣米格尔堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Fuerte_de_San_Miguel%2C_Campeche%2C_2020_01.jpg/960px-Fuerte_de_San_Miguel%2C_Campeche%2C_2020_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Fuerte_de_San_Miguel%2C_Campeche%2C_2020_02.jpg/960px-Fuerte_de_San_Miguel%2C_Campeche%2C_2020_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Fuerte_de_San_Miguel%2C_Campeche-_San_Miguel_fortress%2C_Campeche_%2821417218454%29.jpg/960px-Fuerte_de_San_Miguel%2C_Campeche-_San_Miguel_fortress%2C_Campeche_%2821417218454%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Fuerte_de_San_Miguel%2C_Campeche-_San_Miguel_fortress%2C_Campeche_%2822049956151%29.jpg/960px-Fuerte_de_San_Miguel%2C_Campeche-_San_Miguel_fortress%2C_Campeche_%2822049956151%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/San_Miguel_Forth_Campeche.jpg/960px-San_Miguel_Forth_Campeche.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃兹纳遗址": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/1/1f/Edzna.jpg/960px-Edzna.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/15-07-14-Edzna-Campeche-Mexico-RalfR-WMA_0642.jpg/960px-15-07-14-Edzna-Campeche-Mexico-RalfR-WMA_0642.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/15-07-14-Edzna-Campeche-Mexico-RalfR-WMA_0643-0657.jpg/960px-15-07-14-Edzna-Campeche-Mexico-RalfR-WMA_0643-0657.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡拉克穆尔遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Calakmul_sign_in_Xpujil_%28Reserva_de_la_Bi%C3%B3sfera_Calakmul%29%2C_Campeche%2C_Mexico.jpg/960px-Calakmul_sign_in_Xpujil_%28Reserva_de_la_Bi%C3%B3sfera_Calakmul%29%2C_Campeche%2C_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Mexico-23_Xpujil_Campeche.jpg/960px-Mexico-23_Xpujil_Campeche.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Sopa_de_pollo_for_the_soul_-_Xpujil%2C_Campeche%2C_Mexico.jpg/960px-Sopa_de_pollo_for_the_soul_-_Xpujil%2C_Campeche%2C_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Resting_here_%28Xpujil%29_for_the_night%2C_for_tomorrow%E2%80%99s_walk_to_Zona_Arqueol%C3%B3gica_Xpuhil%2C_Campeche%2C_Mexico.jpg/960px-Resting_here_%28Xpujil%29_for_the_night%2C_for_tomorrow%E2%80%99s_walk_to_Zona_Arqueol%C3%B3gica_Xpuhil%2C_Campeche%2C_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Check-in_at_Hotel_Villa_Calakmul_-_Campeche_2020.jpg/960px-Check-in_at_Hotel_Villa_Calakmul_-_Campeche_2020.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "贝坎遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Becan_x2.jpg/960px-Becan_x2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Bec%C3%A1n_-_Structure_IX.jpg/960px-Bec%C3%A1n_-_Structure_IX.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Bec%C3%A1n_-_Structure_X.jpg/960px-Bec%C3%A1n_-_Structure_X.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/f9/Outside_stairway.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "蝙蝠火山洞": [],
 "步行街与大教堂": [],
 "圣多明各教堂与手工艺市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Interior_de_Santo_Domingo%2C_San_Crist%C3%B3bal_de_las_Casas%2C_Chiapas_-_2.jpg/960px-Interior_de_Santo_Domingo%2C_San_Crist%C3%B3bal_de_las_Casas%2C_Chiapas_-_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Interior_de_Santo_Domingo%2C_San_Crist%C3%B3bal_de_las_Casas%2C_Chiapas_-_3.jpg/960px-Interior_de_Santo_Domingo%2C_San_Crist%C3%B3bal_de_las_Casas%2C_Chiapas_-_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Interior_de_Santo_Domingo%2C_San_Crist%C3%B3bal_de_las_Casas%2C_Chiapas_-_8.jpg/960px-Interior_de_Santo_Domingo%2C_San_Crist%C3%B3bal_de_las_Casas%2C_Chiapas_-_8.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Interior_de_Santo_Domingo%2C_San_Crist%C3%B3bal_de_las_Casas%2C_Chiapas_-_10.jpg/960px-Interior_de_Santo_Domingo%2C_San_Crist%C3%B3bal_de_las_Casas%2C_Chiapas_-_10.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Interior_de_Santo_Domingo%2C_San_Crist%C3%B3bal_de_las_Casas%2C_Chiapas_-_9.jpg/960px-Interior_de_Santo_Domingo%2C_San_Crist%C3%B3bal_de_las_Casas%2C_Chiapas_-_9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣胡安查穆拉": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/SanJuanChamula_church_2006_08.JPG/960px-SanJuanChamula_church_2006_08.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Zapatista_Dolls_for_Sale_-_Chamula_-_Chiapas_-_Mexico_-_02_%2815638772616%29.jpg/960px-Zapatista_Dolls_for_Sale_-_Chamula_-_Chiapas_-_Mexico_-_02_%2815638772616%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "苏米德罗峡谷": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Canyon_sumidero_desde_arriba.jpg/960px-Canyon_sumidero_desde_arriba.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Canyon_sumidero_entrada.jpg/960px-Canyon_sumidero_entrada.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Ca%C3%B1%C3%B3n_del_Sumidero_2018_-_01.jpg/960px-Ca%C3%B1%C3%B3n_del_Sumidero_2018_-_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Crocodylus_acutus_mexico_02.jpg/960px-Crocodylus_acutus_mexico_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/CuevaColores06.jpg/960px-CuevaColores06.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蒙特贝洛湖群": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Montebello_03.jpg/960px-Montebello_03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Border_Guatemala-Mexico_1.jpg/960px-Border_Guatemala-Mexico_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Chinkultic_Panorama2.jpg/960px-Chinkultic_Panorama2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Estructura_1_Chinkultic.JPEG/960px-Estructura_1_Chinkultic.JPEG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Lagos_de_Montebello%2C_Chiapas_-_panoramio.jpg/960px-Lagos_de_Montebello%2C_Chiapas_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奇弗隆瀑布": [],
 "锡纳坎坦村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Textiles_worn_at_San_Lorenzo_festival_in_Zinacant%C3%A1n%2C_Chiapas.jpg/960px-Textiles_worn_at_San_Lorenzo_festival_in_Zinacant%C3%A1n%2C_Chiapas.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1a/Yutil_jTeklum_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "ZooMAT 动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Zoomat9.jpg/960px-Zoomat9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Zoomat8.jpg/960px-Zoomat8.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Zoomat13.jpg/960px-Zoomat13.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Zoomat12.jpg/960px-Zoomat12.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Zoomat7.jpg/960px-Zoomat7.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "恰帕德科尔索": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/CalvarioCorzoTuxtla.jpg/960px-CalvarioCorzoTuxtla.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/ChiapadeCorzoFuenteColonial.jpg/960px-ChiapadeCorzoFuenteColonial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/GrijalvaRiverCorzo.jpg/960px-GrijalvaRiverCorzo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/IndigWomenSellClothingChiapa3.jpg/960px-IndigWomenSellClothingChiapa3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/LaPochotaChiapa1.jpg/960px-LaPochotaChiapa1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帕伦克遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Zona_arqueol%C3%B3gica_de_Palenque_2026_-_17.jpg/960px-Zona_arqueol%C3%B3gica_de_Palenque_2026_-_17.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Zona_arqueol%C3%B3gica_de_Palenque_2026_-_19.jpg/960px-Zona_arqueol%C3%B3gica_de_Palenque_2026_-_19.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Zona_arqueol%C3%B3gica_de_Palenque_2026_-_31.jpg/960px-Zona_arqueol%C3%B3gica_de_Palenque_2026_-_31.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Zona_arqueol%C3%B3gica_de_Palenque_2026_-_06.jpg/960px-Zona_arqueol%C3%B3gica_de_Palenque_2026_-_06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Zona_arqueol%C3%B3gica_de_Palenque_2026_-_28.jpg/960px-Zona_arqueol%C3%B3gica_de_Palenque_2026_-_28.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蓝水瀑布": [
  "https://upload.wikimedia.org/wikipedia/commons/1/11/AguaAzul.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/AguaAzulCalcifiedTree.jpg/960px-AguaAzulCalcifiedTree.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/de/AguaAzulMexico3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/VODOPADI.jpg/960px-VODOPADI.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Vista_del_r%C3%ADo_Xanil_en_Agua_Azul.jpg/960px-Vista_del_r%C3%ADo_Xanil_en_Agua_Azul.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "米索尔哈瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Misol-Ha_-_Junio_2019.jpg/960px-Misol-Ha_-_Junio_2019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Cascada_Misol-Ha%2C_Chiapas%2C_M%C3%A9xico_-_Waterfall_Misol-Ha%2C_Chiapas%2C_Mexico_-_panoramio.jpg/960px-Cascada_Misol-Ha%2C_Chiapas%2C_M%C3%A9xico_-_Waterfall_Misol-Ha%2C_Chiapas%2C_Mexico_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "亚斯奇兰遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/British_Museum_Yaxchilan_lintel_16.jpg/960px-British_Museum_Yaxchilan_lintel_16.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Foto_en_la_Zona_Arqueol%C3%B3gica_de_Yaxchilan_01.jpg/960px-Foto_en_la_Zona_Arqueol%C3%B3gica_de_Yaxchilan_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/MA_D293_Maya_stone_carving_from_Copan.jpg/960px-MA_D293_Maya_stone_carving_from_Copan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/M%C3%A1scara_de_Xiuhtecuhtli_Cultura_Azteza-Mixteca_Ars_Summum.JPG/960px-M%C3%A1scara_de_Xiuhtecuhtli_Cultura_Azteza-Mixteca_Ars_Summum.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "博南帕克壁画": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Bonampak_Estela_1.jpg/960px-Bonampak_Estela_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Bonampak_Lintel.jpg/960px-Bonampak_Lintel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Bonampak_painting.jpg/960px-Bonampak_painting.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Bonampakmural3.jpg/960px-Bonampakmural3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿卢克斯生态公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Crocodylus_moreletii%2C_Aluxes%2C_Palenque%2C_2025.jpg/960px-Crocodylus_moreletii%2C_Aluxes%2C_Palenque%2C_2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Yucatan_Brown_Brocket_Deer_%28Mazama_pandora%29_male%2C_captive_specimen%2C_Chiapas.jpg/960px-Yucatan_Brown_Brocket_Deer_%28Mazama_pandora%29_male%2C_captive_specimen%2C_Chiapas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Mexican_Agouti_%28Dasyprocta_mexicana%29_captive_specimen.jpg/960px-Mexican_Agouti_%28Dasyprocta_mexicana%29_captive_specimen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Baird%27s_Tapir_%28Tapirus_bairdii%29_captive_specimen.jpg/960px-Baird%27s_Tapir_%28Tapirus_bairdii%29_captive_specimen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Mesoamerican_Slider_%28Trachemys_venusta%29_captive_specimen_..._%2849531628538%29.jpg/960px-Mesoamerican_Slider_%28Trachemys_venusta%29_captive_specimen_..._%2849531628538%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉文塔公园博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Entrada_Parque_Museo_La_Venta_2020.jpg/960px-Entrada_Parque_Museo_La_Venta_2020.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Villahermosa_monumental_letters2020.jpg/960px-Villahermosa_monumental_letters2020.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Parque_Museo_La_Venta%2C_Villahermosa_Tabasco%2C_1977_02.jpg/960px-Parque_Museo_La_Venta%2C_Villahermosa_Tabasco%2C_1977_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Parque_Museo_La_Venta%2C_Villahermosa_Tabasco%2C_1977_01.jpg/960px-Parque_Museo_La_Venta%2C_Villahermosa_Tabasco%2C_1977_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Parque_Museo_la_Venta.jpg/960px-Parque_Museo_la_Venta.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "科马尔卡尔科遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Comalcalco.D%C3%A9sir%C3%A9_Charnay_1.JPG/960px-Comalcalco.D%C3%A9sir%C3%A9_Charnay_1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Comalcalco.El_Palacio_%283%29.jpg/960px-Comalcalco.El_Palacio_%283%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Comalcalco.Mapa_de_zona_arqueol%C3%B3gica.jpg/960px-Comalcalco.Mapa_de_zona_arqueol%C3%B3gica.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Comalcalco.Museo_de_Sitio_3.jpg/960px-Comalcalco.Museo_de_Sitio_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "可可庄园": [],
 "宪法广场与大教堂": [
  "https://upload.wikimedia.org/wikipedia/commons/1/11/DanzantezocaloDF.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/de/El_Parian_-_18th_century_in_New_Spain.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Estadio_68.jpg/960px-Estadio_68.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Ex%C3%A8rcit_al_Z%C3%B3calo-28_d%27agost.jpg/960px-Ex%C3%A8rcit_al_Z%C3%B3calo-28_d%27agost.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/FIFA_Fan_Festival_CDMX_-_120626_-_60.jpg/960px-FIFA_Fan_Festival_CDMX_-_120626_-_60.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大神庙": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/ScaleModelTemploMayor.JPG/960px-ScaleModelTemploMayor.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Altar_der_Kr%C3%B6ten.jpg/960px-Altar_der_Kr%C3%B6ten.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/CloseupEagleWarriorsTemploMayor.JPG/960px-CloseupEagleWarriorsTemploMayor.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Coyolxauhqui_4095977415_b89d64f008-2.jpg/960px-Coyolxauhqui_4095977415_b89d64f008-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/EagleBuildingBldgATemploMayor.JPG/960px-EagleBuildingBldgATemploMayor.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美术宫": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/044669_26_070_TEATRO_NACIONAL_NOVIEMBRE_28_1928_%2833762325090%29.jpg/960px-044669_26_070_TEATRO_NACIONAL_NOVIEMBRE_28_1928_%2833762325090%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/360%C2%B0_Panorama_Plaza_Bellas_Artes_Mexico_City.jpg/960px-360%C2%B0_Panorama_Plaza_Bellas_Artes_Mexico_City.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Atardecer_En_Bellas_Artes_Vertical_%28128312121%29.jpeg/960px-Atardecer_En_Bellas_Artes_Vertical_%28128312121%29.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Bellas_Artes_01.jpg/960px-Bellas_Artes_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Bienvenido_a_Bellas_Artes.jpg/960px-Bienvenido_a_Bellas_Artes.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家人类学博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/20041229-Luchador_Olmeca_%28Museo_Nacional_de_Antropolog%C3%ADa%29_MQ.jpg/960px-20041229-Luchador_Olmeca_%28Museo_Nacional_de_Antropolog%C3%ADa%29_MQ.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/2013-12-24_Chalchiuhtlicue_anagoria.JPG/960px-2013-12-24_Chalchiuhtlicue_anagoria.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/2013-12-24_Mictlantecuhtli_anagoria.JPG/960px-2013-12-24_Mictlantecuhtli_anagoria.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Ajuar_funerario_de_Pakal_el_Grande_%28Museo_Nacional_de_Antropolog%C3%ADa%29.JPG/960px-Ajuar_funerario_de_Pakal_el_Grande_%28Museo_Nacional_de_Antropolog%C3%ADa%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Aztec_codex_replica.jpg/960px-Aztec_codex_replica.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "查普尔特佩克城堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Military_College_of_Chapultepec2.jpg/960px-Military_College_of_Chapultepec2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/ff/0ur_Sister_Republic_-_Chapultepec_p.271.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/A_trip_to_Mexico%2C_being_notes_of_a_journey_from_Lake_Erie_to_Lake_Tezcuco_and_back%2C_with_an_appendix%2C_containing_and_being_a_paper_about_the_ancient_nations_and_races_who_inhabited_Mexico_before_and_%2814784090803%29.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Beautiful_stained_glass_hallway.jpg/960px-Beautiful_stained_glass_hallway.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/17/Castillo-de-chapultepec.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "查普尔特佩克森林与动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Golden-headed-Lion-Tamarins.jpg/960px-Golden-headed-Lion-Tamarins.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Meksi%C4%8Dki_zoolo%C5%A1ki_vrt.jpg/960px-Meksi%C4%8Dki_zoolo%C5%A1ki_vrt.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Meksi%C4%8Dki_zoolo%C5%A1ki_vrt_2022.jpg/960px-Meksi%C4%8Dki_zoolo%C5%A1ki_vrt_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿兹特兰城市乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Vista_a%C3%A9rea_de_la_Ciudad_de_M%C3%A9xico_desde_el_Parque_Aztl%C3%A1n_02.jpg/960px-Vista_a%C3%A9rea_de_la_Ciudad_de_M%C3%A9xico_desde_el_Parque_Aztl%C3%A1n_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Vista_a%C3%A9rea_de_la_Ciudad_de_M%C3%A9xico_desde_el_Parque_Aztl%C3%A1n_05.jpg/960px-Vista_a%C3%A9rea_de_la_Ciudad_de_M%C3%A9xico_desde_el_Parque_Aztl%C3%A1n_05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Vista_a%C3%A9rea_de_la_Ciudad_de_M%C3%A9xico_desde_el_Parque_Aztl%C3%A1n_01.jpg/960px-Vista_a%C3%A9rea_de_la_Ciudad_de_M%C3%A9xico_desde_el_Parque_Aztl%C3%A1n_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Vista_a%C3%A9rea_de_la_Ciudad_de_M%C3%A9xico_desde_el_Parque_Aztl%C3%A1n_03.jpg/960px-Vista_a%C3%A9rea_de_la_Ciudad_de_M%C3%A9xico_desde_el_Parque_Aztl%C3%A1n_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Vista_a%C3%A9rea_de_la_Ciudad_de_M%C3%A9xico_desde_el_Parque_Aztl%C3%A1n_04.jpg/960px-Vista_a%C3%A9rea_de_la_Ciudad_de_M%C3%A9xico_desde_el_Parque_Aztl%C3%A1n_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帕帕洛特儿童博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Papalote_Museo_del_Ni%C3%B1o_Ciudad_de_M%C3%A9xico.jpg/960px-Papalote_Museo_del_Ni%C3%B1o_Ciudad_de_M%C3%A9xico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗里达·卡罗故居（蓝房子）": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/OutsideCasaAzul.JPG/960px-OutsideCasaAzul.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/2013-12-22_Grabmal_Frida_Kahlo_Museum_Mexico_City_anagoria.JPG/960px-2013-12-22_Grabmal_Frida_Kahlo_Museum_Mexico_City_anagoria.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Coyoac%C3%A1n_d%C3%ADa_de_muertos_08.jpg/960px-Coyoac%C3%A1n_d%C3%ADa_de_muertos_08.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Museo_Frida_Kahlo.JPG/960px-Museo_Frida_Kahlo.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Museofk.JPG/960px-Museofk.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "科约阿坎": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/OutsideCasaAzul.JPG/960px-OutsideCasaAzul.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/2013-12-22_Grabmal_Frida_Kahlo_Museum_Mexico_City_anagoria.JPG/960px-2013-12-22_Grabmal_Frida_Kahlo_Museum_Mexico_City_anagoria.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/AllendeParkCoyoacan2.JPG/960px-AllendeParkCoyoacan2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/AlleyProgresoCoyoacanDF.JPG/960px-AlleyProgresoCoyoacanDF.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/AnahuacalliMuseum1.JPG/960px-AnahuacalliMuseum1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "霍奇米尔科运河": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/ParEco2.JPG/960px-ParEco2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/07052012cuemanco006.jpg/960px-07052012cuemanco006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/AltarNSRChapelXochi.JPG/960px-AltarNSRChapelXochi.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/AltarSanBernadinoXochi2.JPG/960px-AltarSanBernadinoXochi2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Ambystoma_mexicanum_1.jpg/960px-Ambystoma_mexicanum_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓜达卢佩圣母大教堂": [
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/046CupolaSPietro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/2011-08-26_Bas%C3%ADlica_Gpe._%283%29.JPG/960px-2011-08-26_Bas%C3%ADlica_Gpe._%283%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/ANTIGUA_CATEDRAL.jpg/960px-ANTIGUA_CATEDRAL.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/ASb052-Templo_Del_Pocito.jpg/960px-ASb052-Templo_Del_Pocito.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Atrio_de_las_Am%C3%A9ricas_-_La_Villa_-_Bas%C3%ADlica_de_Guadalupe_-_Ciudad_de_M%C3%A9xico.jpg/960px-Atrio_de_las_Am%C3%A9ricas_-_La_Villa_-_Bas%C3%ADlica_de_Guadalupe_-_Ciudad_de_M%C3%A9xico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉美塔观景台": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/360%C2%B0_Panorama_Mexico_City_seen_from_Torre_Latinoamericana.jpg/960px-360%C2%B0_Panorama_Mexico_City_seen_from_Torre_Latinoamericana.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/bb/Antena_Torre_Latino_%28version_mejorada%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Avenida_Francisco_I._Madero%2C_Centro_Hist%C3%B3rico%2C_Ciudad_de_M%C3%A9xico_-_Torre_Latinoamericana.jpg/960px-Avenida_Francisco_I._Madero%2C_Centro_Hist%C3%B3rico%2C_Ciudad_de_M%C3%A9xico_-_Torre_Latinoamericana.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Ciudad.de.Mexico.City.Distrito.Federal.DF.Paseo.Reforma.Skyline.jpg/960px-Ciudad.de.Mexico.City.Distrito.Federal.DF.Paseo.Reforma.Skyline.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Ciudad_de_M%C3%A9xico_%28CDMX%29_-_Palacio_de_Bellas_Artes%2C_Torre_Latinoamericana_y_Edificio_La_Nacional.jpg/960px-Ciudad_de_M%C3%A9xico_%28CDMX%29_-_Palacio_de_Bellas_Artes%2C_Torre_Latinoamericana_y_Edificio_La_Nacional.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "索玛雅博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/%27Cottage_with_a_Peasant_Coming_Back_Home%27_%281885%29_by_Vincent_Van_Gogh_-_Museo_Soumaya_-_Mexico_2024.jpg/960px-%27Cottage_with_a_Peasant_Coming_Back_Home%27_%281885%29_by_Vincent_Van_Gogh_-_Museo_Soumaya_-_Mexico_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/%27Head_of_a_Bearded_Man%27_%28ca_1617-1618%29_by_Peter_Paul_Rubens_-_Museo_Soumaya_-_Mexico_2024.jpg/960px-%27Head_of_a_Bearded_Man%27_%28ca_1617-1618%29_by_Peter_Paul_Rubens_-_Museo_Soumaya_-_Mexico_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/%27Landscape_with_Mimosas%27_%281912%29_by_Pierre-Auguste_Renoir_-_Museo_Soumaya_-_Mexico_2024.jpg/960px-%27Landscape_with_Mimosas%27_%281912%29_by_Pierre-Auguste_Renoir_-_Museo_Soumaya_-_Mexico_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/%27Saint_Francis_of_Assisi_in_Ecstasy%27_%28ca_1638%29_by_Francisco_de_Zurbar%C3%A1n_-_Museo_Soumaya_-_Mexico_2024.jpg/960px-%27Saint_Francis_of_Assisi_in_Ecstasy%27_%28ca_1638%29_by_Francisco_de_Zurbar%C3%A1n_-_Museo_Soumaya_-_Mexico_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/%27Statue_of_Henry_IV%2C_Beginning_of_Spring_%28First_Series%29%27_%281901%29_by_Camille_Pissarro_-_Museo_Soumaya_-_Mexico_2024.jpg/960px-%27Statue_of_Henry_IV%2C_Beginning_of_Spring_%28First_Series%29%27_%281901%29_by_Camille_Pissarro_-_Museo_Soumaya_-_Mexico_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "因布尔萨水族馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Acuario_Inbursa_entrance.jpg/960px-Acuario_Inbursa_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Medusa_Ortiga_del_Atl%C3%A1ntico.jpg/960px-Medusa_Ortiga_del_Atl%C3%A1ntico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "改革大道与独立天使": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/009520-003_DA%C3%91OS_DEL_SISMO_DEL_D%C3%8DA_28_JULIO_29_1957_%2830953952424%29.jpg/960px-009520-003_DA%C3%91OS_DEL_SISMO_DEL_D%C3%8DA_28_JULIO_29_1957_%2830953952424%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/8b/Angel_de_la_Independencia_Mexico_City.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Angel_de_la_independencia170409.jpg/960px-Angel_de_la_independencia170409.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Angel_independencia_leon_infante.jpg/960px-Angel_independencia_leon_infante.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Centenario9_columna_inauguracion.jpg/960px-Centenario9_columna_inauguracion.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗马区与孔德萨区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/ArtGalleryRomaDF.JPG/960px-ArtGalleryRomaDF.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/4d/Calle_en_Colonia_Roma%2C_Cd._de_M%C3%A9xico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Casa_Prunes.jpg/960px-Casa_Prunes.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/86/Coloniaroma6.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Corredor_Cultural_Roma_Condesa_2008_07.jpg/960px-Corredor_Cultural_Roma_Condesa_2008_07.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "手工艺市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Ciudad_de_Alebrijes.jpg/960px-Ciudad_de_Alebrijes.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/ArtesaniasCiudadela.JPG/960px-ArtesaniasCiudadela.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Colores_de_M%C3%A9xico.jpg/960px-Colores_de_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "墨西哥摔角": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/ArenaMexicoDF.JPG/960px-ArenaMexicoDF.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Arena_M%C3%A9xico_interior.jpg/960px-Arena_M%C3%A9xico_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Estadio_68.jpg/960px-Estadio_68.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国立自治大学": [],
 "圣安赫尔周六集市": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Bazar_del_S%C3%A1bado_San_%C3%81ngel_Ciudad_de_M%C3%A9xico.jpg/960px-Bazar_del_S%C3%A1bado_San_%C3%81ngel_Ciudad_de_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Pinturas_en_Bazar_del_S%C3%A1bado_en_San_%C3%81ngel_Ciudad_de_M%C3%A9xico.jpg/960px-Pinturas_en_Bazar_del_S%C3%A1bado_en_San_%C3%81ngel_Ciudad_de_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Vasijas_de_barro_en_Bazar_del_S%C3%A1bado_en_San_%C3%81ngel_Ciudad_de_M%C3%A9xico.jpg/960px-Vasijas_de_barro_en_Bazar_del_S%C3%A1bado_en_San_%C3%81ngel_Ciudad_de_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Mole_Artesanal_Bazar_del_S%C3%A1bado_San_Angel_Ciudad_de_M%C3%A9xico.jpg/960px-Mole_Artesanal_Bazar_del_S%C3%A1bado_San_Angel_Ciudad_de_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Bazar_del_S%C3%A1bado_San_%C3%81ngel_Distrito_Federal._41.JPG/960px-Bazar_del_S%C3%A1bado_San_%C3%81ngel_Distrito_Federal._41.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "民间艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/AguasVivasJuarez.JPG/960px-AguasVivasJuarez.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/BuildingMAPDF02.jpg/960px-BuildingMAPDF02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Catrina_y_Catr%C3%ADn_%28Museo_de_Arte_Popular_de_M%C3%A9xico%29_01.JPG/960px-Catrina_y_Catr%C3%ADn_%28Museo_de_Arte_Popular_de_M%C3%A9xico%29_01.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/CreamBrownCeramicsHidalgo.jpg/960px-CreamBrownCeramicsHidalgo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/MAPElNorte101.JPG/960px-MAPElNorte101.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "加里波第广场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/360%C2%B0_Panorama_Plaza_Garibaldi_Mexico_City.jpg/960px-360%C2%B0_Panorama_Plaza_Garibaldi_Mexico_City.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Homenaje_popular_a_Juan_Gabriel_en_la_Plaza_Garibaldi%2C_Ciudad_de_M%C3%A9xico_-_2.jpg/960px-Homenaje_popular_a_Juan_Gabriel_en_la_Plaza_Garibaldi%2C_Ciudad_de_M%C3%A9xico_-_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/80/MONUMENTO_AL_MARIACHI_EN_LA_PLAZA_GARIBALDI.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/PLAZA_EN_GARIBALDI.jpg/960px-PLAZA_EN_GARIBALDI.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "街头塔可之旅": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/01_Tacos_al_Pastor.jpg/960px-01_Tacos_al_Pastor.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/a3/La_Ranchera_Serving_Side.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Receta_de_Asado_al_Pastor_%281888%29_-_Al_Pastor_Asado_%28barbecue%29_recipe_%281888%29.jpg/960px-Receta_de_Asado_al_Pastor_%281888%29_-_Al_Pastor_Asado_%28barbecue%29_recipe_%281888%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Tacos-al-Pastor.jpg/960px-Tacos-al-Pastor.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "特奥蒂瓦坎金字塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/2013-12-23_Procesi%C3%B3n_de_aves_verdes%2C_Templo_de_los_Caracoles_Emplumados%2C_Teotihuacan_01_anagoria.JPG/960px-2013-12-23_Procesi%C3%B3n_de_aves_verdes%2C_Templo_de_los_Caracoles_Emplumados%2C_Teotihuacan_01_anagoria.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/AvenueoftheDeadTeotihuacan.jpg/960px-AvenueoftheDeadTeotihuacan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/British_Museum_Teotihuacan_jaguar.jpg/960px-British_Museum_Teotihuacan_jaguar.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Cabeza_de_felino%2C_Teotihuac%C3%A1n%2C_M%C3%A9xico%2C_2013-10-13%2C_DD_03.JPG/960px-Cabeza_de_felino%2C_Teotihuac%C3%A1n%2C_M%C3%A9xico%2C_2013-10-13%2C_DD_03.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/CiudadelaTeotihuacan.jpg/960px-CiudadelaTeotihuacan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "金字塔热气球": [],
 "国家总督区博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/AltarDomChaptlTep.JPG/960px-AltarDomChaptlTep.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/BackPedroChTep.JPG/960px-BackPedroChTep.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/EntranceMuralsTep.JPG/960px-EntranceMuralsTep.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/FacadeSPATep.JPG/960px-FacadeSPATep.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Hallway1Virreinato.JPG/960px-Hallway1Virreinato.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布拉沃谷湖与古镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Lago_Valle_de_Bravo_07.jpg/960px-Lago_Valle_de_Bravo_07.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Lago_Valle_de_Bravo_01.jpg/960px-Lago_Valle_de_Bravo_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Lago_Valle_de_Bravo_parapente.jpg/960px-Lago_Valle_de_Bravo_parapente.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Lago_Valle_de_Bravo_03.jpg/960px-Lago_Valle_de_Bravo_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Lago_Valle_de_Bravo_05.jpg/960px-Lago_Valle_de_Bravo_05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "皮埃德拉埃拉达帝王蝶保护区": [],
 "彩绘玻璃植物园": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/3/3a/Stained_glass_2.JPG/960px-Stained_glass_2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/0/06/Stained_glass_3.JPG/960px-Stained_glass_3.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Eizi_Matuda.JPG/960px-Eizi_Matuda.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/StainedGlassCeilingCosmovitralToluca.jpg/960px-StainedGlassCeilingCosmovitralToluca.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/The_Sun_Man_at_Cosmovitral.JPG/960px-The_Sun_Man_at_Cosmovitral.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "托卢卡雪山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/360%C2%B0_Panorama_Nevado_Toluca.jpg/960px-360%C2%B0_Panorama_Nevado_Toluca.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Blanca_como_la_nieve.jpg/960px-Blanca_como_la_nieve.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Haystacks_and_volcano.jpg/960px-Haystacks_and_volcano.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Lago_del_Sol%2C_Nevado_de_Toluca.jpg/960px-Lago_del_Sol%2C_Nevado_de_Toluca.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Laguna_del_sol.jpg/960px-Laguna_del_sol.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马利纳尔科": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Convento_Agustino_de_la_Transfiguraci%C3%B3n_del_Siglo_XVI_y_Parroquia_del_Divino_Salvador%2CMalinalco%2CM%C3%A9xico%2CM%C3%A9xico.jpg/960px-Convento_Agustino_de_la_Transfiguraci%C3%B3n_del_Siglo_XVI_y_Parroquia_del_Divino_Salvador%2CMalinalco%2CM%C3%A9xico%2CM%C3%A9xico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Crossoutsideofdivinosaviormalinalco.jpg/960px-Crossoutsideofdivinosaviormalinalco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/DetailofMuralDivinoSaviorMalinalco.jpg/960px-DetailofMuralDivinoSaviorMalinalco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Iglesia_de_la_Soledada.JPG/960px-Iglesia_de_la_Soledada.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/80/MalinalcoPuebloMagico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "普埃布拉大教堂与广场": [
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/046CupolaSPietro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Capilla_de_la_Soledad_Puebla.JPG/960px-Capilla_de_la_Soledad_Puebla.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Capillas_de_la_Catedral_de_Puebla.JPG/960px-Capillas_de_la_Catedral_de_Puebla.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Catedral_-_Puebla_%2829842982060%29.jpg/960px-Catedral_-_Puebla_%2829842982060%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Catedral_de_Puebla%2CSacrist%C3%ADa%2CPuebla_de_los_%C3%81ngeles%2CPuebla%2CM%C3%A9xico_%286281709835%29.jpg/960px-Catedral_de_Puebla%2CSacrist%C3%ADa%2CPuebla_de_los_%C3%81ngeles%2CPuebla%2CM%C3%A9xico_%286281709835%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "玫瑰经礼拜堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Capilla_del_Rosario_Puebla_Diciembre_2015.jpg/960px-Capilla_del_Rosario_Puebla_Diciembre_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Santo_Domingo_Puebla.jpg/960px-Santo_Domingo_Puebla.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帕拉福克斯图书馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Biblioteca_Palafoxiana%2C_exterior.JPG/960px-Biblioteca_Palafoxiana%2C_exterior.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Mapa_de_la_suntuosa_Biblioteca_del_insigne_Seminario_Palafoxiano_de_la_Puebla_de_los_Angeles.jpg/960px-Mapa_de_la_suntuosa_Biblioteca_del_insigne_Seminario_Palafoxiano_de_la_Puebla_de_los_Angeles.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "安帕罗博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Mampar_Pue.jpg/960px-Mampar_Pue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "青蛙巷与帕里安市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Callej%C3%B3n_de_los_sapos.JPG/960px-Callej%C3%B3n_de_los_sapos.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Antig%C3%BCedades_en_el_Callej%C3%B3n_de_los_Sapos_1.JPG/960px-Antig%C3%BCedades_en_el_Callej%C3%B3n_de_los_Sapos_1.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Antig%C3%BCedades_en_el_Callej%C3%B3n_de_los_Sapos_3.JPG/960px-Antig%C3%BCedades_en_el_Callej%C3%B3n_de_los_Sapos_3.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/29/Antig%C3%BCedades_en_el_Callej%C3%B3n_de_los_Sapos_2.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Mural_Callej%C3%B3n_de_los_Sapos%2C_Puebla.jpg/960px-Mural_Callej%C3%B3n_de_los_Sapos%2C_Puebla.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "乔卢拉大金字塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/AltarOneCholula.JPG/960px-AltarOneCholula.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/29/Cholula_Pyramid.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/CoveredMuralCholula.JPG/960px-CoveredMuralCholula.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/EntranceMuseumCholula.JPG/960px-EntranceMuseumCholula.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Gran_Pir%C3%A1mide_de_Cholula%2C_Puebla%2C_M%C3%A9xico%2C_2013-10-12%2C_DD_10.JPG/960px-Gran_Pir%C3%A1mide_de_Cholula%2C_Puebla%2C_M%C3%A9xico%2C_2013-10-12%2C_DD_10.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "托南钦特拉教堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Fachada_templo_sta_mar%C3%ADa_tonantzintla.JPG/960px-Fachada_templo_sta_mar%C3%ADa_tonantzintla.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Santamatonan.JPG/960px-Santamatonan.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "非洲野生动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Common_Eland_Africam.jpg/960px-Common_Eland_Africam.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/64/Gamo_blanco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Grants_zebras_zoo.jpg/960px-Grants_zebras_zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国际巴洛克博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Museo_Internacional_Barroco_%28Puebla%2C_M%C3%A9xico%29_-_Biblioteca.jpg/960px-Museo_Internacional_Barroco_%28Puebla%2C_M%C3%A9xico%29_-_Biblioteca.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Museo_Internacional_Barroco_%28Puebla%2C_M%C3%A9xico%29_-_Escaleras.jpg/960px-Museo_Internacional_Barroco_%28Puebla%2C_M%C3%A9xico%29_-_Escaleras.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Museo_Internacional_Barroco_%28Puebla%2C_M%C3%A9xico%29_-_Fuente.jpg/960px-Museo_Internacional_Barroco_%28Puebla%2C_M%C3%A9xico%29_-_Fuente.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Museo_Internacional_Barroco_%28Puebla%2C_M%C3%A9xico%29_-_Lobby.jpg/960px-Museo_Internacional_Barroco_%28Puebla%2C_M%C3%A9xico%29_-_Lobby.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Museo_Internacional_del_Barroco.jpg/960px-Museo_Internacional_del_Barroco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿特利斯科": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Atlixco.jpg/960px-Atlixco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Atlixco_y_Popo_100_9443.jpg/960px-Atlixco_y_Popo_100_9443.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/FlowerTapeteAtlixco2013_06.JPG/960px-FlowerTapeteAtlixco2013_06.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/MuralPalacioAtlixco14.JPG/960px-MuralPalacioAtlixco14.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/SanAgustinAtlixcoPuebla1.JPG/960px-SanAgustinAtlixcoPuebla1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奎察兰周日集市与飞人舞": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Domingo_en_el_tianguis_de_Cuetzalan_%285319423470%29.jpg/960px-Domingo_en_el_tianguis_de_Cuetzalan_%285319423470%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Domingo_en_el_tianguis_de_Cuetzalan_%285318781587%29.jpg/960px-Domingo_en_el_tianguis_de_Cuetzalan_%285318781587%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Domingo_en_el_tianguis_de_Cuetzalan_%285318794337%29.jpg/960px-Domingo_en_el_tianguis_de_Cuetzalan_%285318794337%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Domingo_en_el_tianguis_de_Cuetzalan_%285319429630%29.jpg/960px-Domingo_en_el_tianguis_de_Cuetzalan_%285319429630%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Domingo_en_el_tianguis_de_Cuetzalan_%285318800321%29.jpg/960px-Domingo_en_el_tianguis_de_Cuetzalan_%285318800321%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨卡特兰峡谷观景台与钟表博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Mural_en_el_pante%C3%B3n_de_Zacatl%C3%A1n_de_las_Manzanas.jpg/960px-Mural_en_el_pante%C3%B3n_de_Zacatl%C3%A1n_de_las_Manzanas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Mirador_en_Zacatl%C3%A1n_de_las_Manzanas%2C_Puebla.jpg/960px-Mirador_en_Zacatl%C3%A1n_de_las_Manzanas%2C_Puebla.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Zacatl%C3%A1n_de_las_Manzanas_3.jpg/960px-Zacatl%C3%A1n_de_las_Manzanas_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Reloj_Floral_Zacatl%C3%A1n%2C_Puebla.jpg/960px-Reloj_Floral_Zacatl%C3%A1n%2C_Puebla.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Zacatl%C3%A1n_de_las_Manzanas_1.jpg/960px-Zacatl%C3%A1n_de_las_Manzanas_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡卡斯特拉壁画": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Cacaxtla03.jpg/960px-Cacaxtla03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Cacaxtla_Battle_Mural_%28left%29.jpg/960px-Cacaxtla_Battle_Mural_%28left%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Cacaxtla_Battle_Mural_%28right%29.jpg/960px-Cacaxtla_Battle_Mural_%28right%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Cacaxtla_pyramid_mound_no._1.jpg/960px-Cacaxtla_pyramid_mound_no._1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Caxatla_Mural_Del_Templo_Rojo.jpg/960px-Caxatla_Mural_Del_Templo_Rojo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萤火虫保护区": [
  "https://upload.wikimedia.org/wikipedia/commons/4/4f/Luciernagas_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Kuala_Selangor_firefly_sanctuary_%28230316%29.jpg/960px-Kuala_Selangor_firefly_sanctuary_%28230316%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Nanacamilpa_Tlaxcala_pulque_santuario_luci%C3%A9rnagas_M%C3%A9xico_70.jpg/960px-Nanacamilpa_Tlaxcala_pulque_santuario_luci%C3%A9rnagas_M%C3%A9xico_70.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Nanacamilpa_Tlaxcala_pulque_santuario_luci%C3%A9rnagas_M%C3%A9xico_28.jpg/960px-Nanacamilpa_Tlaxcala_pulque_santuario_luci%C3%A9rnagas_M%C3%A9xico_28.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Nanacamilpa_Tlaxcala_pulque_santuario_luci%C3%A9rnagas_M%C3%A9xico_35.jpg/960px-Nanacamilpa_Tlaxcala_pulque_santuario_luci%C3%A9rnagas_M%C3%A9xico_35.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓦尔基里科": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Plaza_principal_Val%27Quirico%2C_Tlaxcala%2C_2019.jpg/960px-Plaza_principal_Val%27Quirico%2C_Tlaxcala%2C_2019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Val%27Quirico_tienda_de_artesan%C3%ADas_en_Tlaxcala.jpg/960px-Val%27Quirico_tienda_de_artesan%C3%ADas_en_Tlaxcala.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Val%27Quirico%2C_Tlaxcala.jpg/960px-Val%27Quirico%2C_Tlaxcala.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Puerta_amarilla_en_Val%27Quirico%2C_Tlaxcala%2C_M%C3%A9xico.jpg/960px-Puerta_amarilla_en_Val%27Quirico%2C_Tlaxcala%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Val%27Quirico_VIAJE_01.jpg/960px-Val%27Quirico_VIAJE_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "科尔特斯宫": [
  "https://upload.wikimedia.org/wikipedia/en/4/4e/Palace_of_Cortes%2C_Cuernavaca.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Cuernavaca_Palacio_Cortes.JPG/960px-Cuernavaca_Palacio_Cortes.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/AztecGoldPalacioCV.JPG/960px-AztecGoldPalacioCV.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/BirdStoneCortesCV.JPG/960px-BirdStoneCortesCV.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/HelmetPalacioCV.JPG/960px-HelmetPalacioCV.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "霍奇卡尔科遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Mexico_xochicalco_ballgame.JPG/960px-Mexico_xochicalco_ballgame.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Mexico_xochicalco_pyramids.JPG/960px-Mexico_xochicalco_pyramids.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Xhichicalco_drenaje_grvp.jpg/960px-Xhichicalco_drenaje_grvp.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Xochicalco_Serpiente_Emplumada_GR.jpg/960px-Xochicalco_Serpiente_Emplumada_GR.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Xochicalcotempleofinscriptions.jpg/960px-Xochicalcotempleofinscriptions.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "墨西哥花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Jardines_055.jpg/960px-Jardines_055.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Jardines_093.jpg/960px-Jardines_093.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Jardines_054.jpg/960px-Jardines_054.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Jardines_101.jpg/960px-Jardines_101.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Jardines_099.jpg/960px-Jardines_099.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉斯埃斯塔卡斯泉河": [
  "https://upload.wikimedia.org/wikipedia/commons/6/63/Lirio_de_Agua_en_las_Estacas%2C_Cuernavaca.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/f/ff/JUVENTUD_VENEGAS.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "特波斯特科金字塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/El_Tepozteco_2.jpg/960px-El_Tepozteco_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Piramidedeltepozteco.jpg/960px-Piramidedeltepozteco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "雷亚尔德尔蒙特": [
  "https://upload.wikimedia.org/wikipedia/commons/9/94/Monumento_minero_pachuca-real_del_monte.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Mapa_de_los_cerros_del_Real_de_Minas_de_Pachuca%2C_1750..jpg/960px-Mapa_de_los_cerros_del_Real_de_Minas_de_Pachuca%2C_1750..jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Albert_Pengelly_grave.jpg/960px-Albert_Pengelly_grave.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Pachuca_overview_1.jpg/960px-Pachuca_overview_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Pe%C3%B1as_cargadas.jpg/960px-Pe%C3%B1as_cargadas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "玄武岩棱柱": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Prismas_Bas%C3%A1lticos%2C_Huasca_de_Ocampo%2C_Hidalgo%2C_M%C3%A9xico%2C_2013-10-10%2C_DD_25.JPG/960px-Prismas_Bas%C3%A1lticos%2C_Huasca_de_Ocampo%2C_Hidalgo%2C_M%C3%A9xico%2C_2013-10-10%2C_DD_25.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "托兰通戈温泉峡谷": [
  "https://upload.wikimedia.org/wikipedia/commons/2/2a/Grutas_de_Tolantongo%2C_Hgo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Cascada_Grutas_de_Tolantongo%2C_Hidalgo.jpg/960px-Cascada_Grutas_de_Tolantongo%2C_Hidalgo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Grutas_de_Tolantongo_-_panoramio_%282%29.jpg/960px-Grutas_de_Tolantongo_-_panoramio_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Grutas_de_Tolantongo_%284128101639%29.jpg/960px-Grutas_de_Tolantongo_%284128101639%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Grutas_de_Tolantongo_%284128899458%29.jpg/960px-Grutas_de_Tolantongo_%284128899458%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "图拉亚特兰蒂斯武士像": [
  "https://upload.wikimedia.org/wikipedia/commons/1/19/Side_view_of_Tula_ruins.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/TulaSite109.JPG/960px-TulaSite109.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/TulaSite117.JPG/960px-TulaSite117.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/TulaSite133.JPG/960px-TulaSite133.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/TulaSite21.JPG/960px-TulaSite21.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "克雷塔罗老城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Centro_Hist%C3%B3rico_de_Santiago_de_Quer%C3%A9taro_-_6.jpg/960px-Centro_Hist%C3%B3rico_de_Santiago_de_Quer%C3%A9taro_-_6.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Centro_Hist%C3%B3rico_de_Santiago_de_Quer%C3%A9taro_-_7.jpg/960px-Centro_Hist%C3%B3rico_de_Santiago_de_Quer%C3%A9taro_-_7.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Centro_Hist%C3%B3rico_de_Santiago_de_Quer%C3%A9taro_-_13.jpg/960px-Centro_Hist%C3%B3rico_de_Santiago_de_Quer%C3%A9taro_-_13.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Centro_Hist%C3%B3rico_de_Santiago_de_Quer%C3%A9taro_-_1.jpg/960px-Centro_Hist%C3%B3rico_de_Santiago_de_Quer%C3%A9taro_-_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Centro_Hist%C3%B3rico_de_Santiago_de_Quer%C3%A9taro_-_2.jpg/960px-Centro_Hist%C3%B3rico_de_Santiago_de_Quer%C3%A9taro_-_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "克雷塔罗引水渠": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/El_Acueducto_en_la_Ciudad_de_Quer%C3%A9taro.jpg/960px-El_Acueducto_en_la_Ciudad_de_Quer%C3%A9taro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "贝尔纳巨石": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/La_Pe%C3%B1a_de_Bernal.JPG/960px-La_Pe%C3%B1a_de_Bernal.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "酒庄与奶酪之路": [],
 "戈尔达山脉传教堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Atriumcapillasposas.JPG/960px-Atriumcapillasposas.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/BaptisteryConc%C3%A12.JPG/960px-BaptisteryConc%C3%A12.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/BaptisteryLanda2.JPG/960px-BaptisteryLanda2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/BaptistryTancoyol.JPG/960px-BaptistryTancoyol.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/BellTowerLanda1.JPG/960px-BellTowerLanda1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "皮皮拉观景台": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Billete_de_loter%C3%ADa_Nacional_de_M%C3%A9xico_del_sorteo_superior_0290_del_05_de_septiembre_de_1960.jpg/960px-Billete_de_loter%C3%ADa_Nacional_de_M%C3%A9xico_del_sorteo_superior_0290_del_05_de_septiembre_de_1960.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Casa_de_el_Pipila.JPG/960px-Casa_de_el_Pipila.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/El_Pipila.jpg/960px-El_Pipila.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/El_P%C3%ADpila_en_reconstrucci%C3%B3n.jpg/960px-El_P%C3%ADpila_en_reconstrucci%C3%B3n.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/El_monumento_al_P%C3%ADpila.jpg/960px-El_monumento_al_P%C3%ADpila.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "华雷斯剧院与联合花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/1908-01-06_Teatro_Juarez_Guanajuato_A.jpg/960px-1908-01-06_Teatro_Juarez_Guanajuato_A.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Bronze_Lion.JPG/960px-Bronze_Lion.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Guana5.JPG/960px-Guana5.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "接吻巷": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Callej%C3%B3n_del_Beso%2C_Guanajuato_%2832380256143%29.jpg/960px-Callej%C3%B3n_del_Beso%2C_Guanajuato_%2832380256143%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Callejon_del_Beso%2C_letrero.JPG/960px-Callejon_del_Beso%2C_letrero.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Callej%C3%B3n_del_beso.JPG/960px-Callej%C3%B3n_del_beso.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Callejon_del_Beso%2C_Gto._-_panoramio.jpg/960px-Callejon_del_Beso%2C_Gto._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/90/Callej%C3%B3n_del_beso_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "木乃伊博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Baby_mummy.jpg/960px-Baby_mummy.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Las_Momias%2C_Guanajuato.jpg/960px-Las_Momias%2C_Guanajuato.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Momia_guanajuato.JPG/960px-Momia_guanajuato.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Rostro_Momia_de_Guanajuato.jpg/960px-Rostro_Momia_de_Guanajuato.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "谷物交易所博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Alhondiga_de_Granaditas.jpg/960px-Alhondiga_de_Granaditas.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Alh%C3%B3ndiga-interior.jpg/960px-Alh%C3%B3ndiga-interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Alh%C3%B3ndiga-mural.jpg/960px-Alh%C3%B3ndiga-mural.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Alh%C3%B3ndiga_de_Granaditas%2C_grabado_del_siglo_XIX_-_Ciudad_de_Guanajuato.jpg/960px-Alh%C3%B3ndiga_de_Granaditas%2C_grabado_del_siglo_XIX_-_Ciudad_de_Guanajuato.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Guanajuato18_guanajuato.jpg/960px-Guanajuato18_guanajuato.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伊达尔戈市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Mercado_Hidalgo%2C_Guanajuato_Capital_63.jpg/960px-Mercado_Hidalgo%2C_Guanajuato_Capital_63.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Torre_del_Mercado_Hidalgo%2C_Guanajuato_III.jpg/960px-Torre_del_Mercado_Hidalgo%2C_Guanajuato_III.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Mercado_Hidalgo_-_Dolores_Hidalgo%2C_Guanajuato%2C_M%C3%A9xico.jpg/960px-Mercado_Hidalgo_-_Dolores_Hidalgo%2C_Guanajuato%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Mercado_%28Dolores_Hidalgo%2C_Guanajuato%29_I.jpg/960px-Mercado_%28Dolores_Hidalgo%2C_Guanajuato%29_I.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Mercado_Hidalgo%2C_Guanajuato_Capital%2C_Guanajuato_-_Torre.jpg/960px-Mercado_Hidalgo%2C_Guanajuato_Capital%2C_Guanajuato_-_Torre.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓦伦西亚纳教堂与银矿": [
  "https://upload.wikimedia.org/wikipedia/commons/1/14/Bocamina_San_Cayetano%2C_La_Valenciana%2C_Guanajuato%2C_Guanajuato%2C_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Casa_del_Conde_de_la_Valenciana%2C_Guanajuato_6735.jpg/960px-Casa_del_Conde_de_la_Valenciana%2C_Guanajuato_6735.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Jos%C3%A9_Su%C3%A1rez_Molina._Valenciana_Guanajuato.jpg/960px-Jos%C3%A9_Su%C3%A1rez_Molina._Valenciana_Guanajuato.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Mina_de_la_Valenciana.jpg/960px-Mina_de_la_Valenciana.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Parroquia_de_la_Mina_de_Valenciana_%281909%29.jpg/960px-Parroquia_de_la_Mina_de_Valenciana_%281909%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣米格尔大天使教堂与主花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/NightView_ParishSanMiguel2019.jpg/960px-NightView_ParishSanMiguel2019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Parroquia_de_San_Miguel_Arc%C3%A1ngel_4673.jpg/960px-Parroquia_de_San_Miguel_Arc%C3%A1ngel_4673.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/89/Parroquia_de_San_Miguel_Arc%C3%A1ngel_desde_el_atrio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Altar%2C_Parroquia_de_San_Miguel_Arc%C3%A1ngel%2C_San_Miguel_de_Allende.jpg/960px-Altar%2C_Parroquia_de_San_Miguel_Arc%C3%A1ngel%2C_San_Miguel_de_Allende.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Parroquia_de_San_Miguel_Arc%C3%A1ngel_Altar_area.jpg/960px-Parroquia_de_San_Miguel_Arc%C3%A1ngel_Altar_area.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奥罗拉艺术工厂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Jard%C3%ADn_F%C3%A1brica_Aurora_SMA.jpg/960px-Jard%C3%ADn_F%C3%A1brica_Aurora_SMA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "恰尔科植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Naturaleza_de_San_Miguel_de_Allende_en_El_Charco_del_Ingenio.jpg/960px-Naturaleza_de_San_Miguel_de_Allende_en_El_Charco_del_Ingenio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/El_Charco_del_Ingenio%2C_botanical_garden_in_San_Miguel_de_Allende_%2846324607395%29.jpg/960px-El_Charco_del_Ingenio%2C_botanical_garden_in_San_Miguel_de_Allende_%2846324607395%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/El_Charco_del_Ingenio%2C_botanical_garden_in_San_Miguel_de_Allende_%2846324611335%29.jpg/960px-El_Charco_del_Ingenio%2C_botanical_garden_in_San_Miguel_de_Allende_%2846324611335%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Ca%C3%B1ada_del_r%C3%ADo_Laja%2C_jard%C3%ADn_bot%C3%A1nico_El_Charco_del_Ingenio%2C_San_Miguel_de_Allende_Guanajuato%2C_M%C3%A9xico.JPG/960px-Ca%C3%B1ada_del_r%C3%ADo_Laja%2C_jard%C3%ADn_bot%C3%A1nico_El_Charco_del_Ingenio%2C_San_Miguel_de_Allende_Guanajuato%2C_M%C3%A9xico.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/El_Charco_del_Ingenio_-_Botanical_Garden_-_San_Miguel_de_Allende_-_Mexico_-_05_%2839221754742%29.jpg/960px-El_Charco_del_Ingenio_-_Botanical_Garden_-_San_Miguel_de_Allende_-_Mexico_-_05_%2839221754742%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿托托尼尔科圣殿": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Another_diorama_in_the_Capilla_del_Santo_Sepulcro_4356.jpg/960px-Another_diorama_in_the_Capilla_del_Santo_Sepulcro_4356.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Atotonilco_holy_sepulchre.jpg/960px-Atotonilco_holy_sepulchre.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/CeilingAtotonilco1.JPG/960px-CeilingAtotonilco1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/CeilingPaintingsAtotonilco1.JPG/960px-CeilingPaintingsAtotonilco1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/ClockTowerAtotonilco.JPG/960px-ClockTowerAtotonilco.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉格鲁塔温泉": [],
 "多洛雷斯教堂与怪味冰淇淋": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Dolores_Hidalgo_%28Guanajuato%29.jpg/960px-Dolores_Hidalgo_%28Guanajuato%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Parroquia_de_Nuestra_Se%C3%B1ora_de_los_Dolores_-_Dolores_Hidalgo%2C_Guanajuato%2C_M%C3%A9xico.jpg/960px-Parroquia_de_Nuestra_Se%C3%B1ora_de_los_Dolores_-_Dolores_Hidalgo%2C_Guanajuato%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Parroquia_de_Nuestra_Se%C3%B1ora_de_los_Dolores_-_Dolores_Hidalgo%2C_Guanajuato_-_Nocturna.jpg/960px-Parroquia_de_Nuestra_Se%C3%B1ora_de_los_Dolores_-_Dolores_Hidalgo%2C_Guanajuato_-_Nocturna.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Parroquia_de_Nuestra_Se%C3%B1ora_de_los_Dolores_%28Dolores_Hidalgo%2C_Gto.%29.jpg/960px-Parroquia_de_Nuestra_Se%C3%B1ora_de_los_Dolores_%28Dolores_Hidalgo%2C_Gto.%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Parroquia_%28Dolores%2C_Gto.%29.jpg/960px-Parroquia_%28Dolores%2C_Gto.%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "皮革区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Zona_Piel_%28Le%C3%B3n%2C_Guanajuato%29_0353.jpg/960px-Zona_Piel_%28Le%C3%B3n%2C_Guanajuato%29_0353.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Zona_Piel_%28Le%C3%B3n%2C_Guanajuato%29_31-05-2023.jpg/960px-Zona_Piel_%28Le%C3%B3n%2C_Guanajuato%29_31-05-2023.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Estudio_sobre_el_uso_de_una_piel_de_le%C3%B3n_para_cubrir_una_caba%C3%B1a_en_La_Garma.jpg/960px-Estudio_sobre_el_uso_de_una_piel_de_le%C3%B3n_para_cubrir_una_caba%C3%B1a_en_La_Garma.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣路易斯波托西老城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Centro_hist%C3%B3rico%2C_San_Luis_Potos%C3%AD.jpg/960px-Centro_hist%C3%B3rico%2C_San_Luis_Potos%C3%AD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Templo_de_San_Cristobal_del_Montecillo_%28San_Luis_Potos%C3%AD%29_Estado_de_San_Luis_Potos%C3%AD%2CM%C3%A9xico_-_7207042524.jpg/960px-Templo_de_San_Cristobal_del_Montecillo_%28San_Luis_Potos%C3%AD%29_Estado_de_San_Luis_Potos%C3%AD%2CM%C3%A9xico_-_7207042524.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Templo_de_San_Cristobal_del_Montecillo_%28San_Luis_Potos%C3%AD%29_Estado_de_San_Luis_Potos%C3%AD%2CM%C3%A9xico.jpg/960px-Templo_de_San_Cristobal_del_Montecillo_%28San_Luis_Potos%C3%AD%29_Estado_de_San_Luis_Potos%C3%AD%2CM%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Templo_de_San_Cristobal_del_Montecillo_%28San_Luis_Potos%C3%AD%29_Estado_de_San_Luis_Potos%C3%AD%2CM%C3%A9xico_-_7207036238.jpg/960px-Templo_de_San_Cristobal_del_Montecillo_%28San_Luis_Potos%C3%AD%29_Estado_de_San_Luis_Potos%C3%AD%2CM%C3%A9xico_-_7207036238.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Teatro_de_la_Paz%2C_San_Luis_Potos%C3%AD.jpg/960px-Teatro_de_la_Paz%2C_San_Luis_Potos%C3%AD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "雷亚尔德卡托尔塞鬼镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Vista_de_Real_de_Catorce_desde_el_Pueblo_Fantasma.jpg/960px-Vista_de_Real_de_Catorce_desde_el_Pueblo_Fantasma.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Panor%C3%A1mica_de_Real_de_Catorce.jpg/960px-Panor%C3%A1mica_de_Real_de_Catorce.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Real_de_catorce_pueblo.jpg/960px-Real_de_catorce_pueblo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Real_de_Catorce_View1.JPG/960px-Real_de_Catorce_View1.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Real_de_Catorce_View2.JPG/960px-Real_de_Catorce_View2.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "塔穆尔瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Parroquia_Santiago_Ap%C3%B3stol_Ciudad_Valles.jpg/960px-Parroquia_Santiago_Ap%C3%B3stol_Ciudad_Valles.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/7e/Tamasopo7.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "超现实主义花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Castillo_Surrealista_de_Edward_James.jpg/960px-Castillo_Surrealista_de_Edward_James.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Las_Pozas%2C_Mexico_%287159139867%29.jpg/960px-Las_Pozas%2C_Mexico_%287159139867%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b1/Las_Pozas%2C_Xilitla%2C_Mexico_%286177144793%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Las_Pozas%2C_Xilitla%2C_Mexico_%286177184459%29.jpg/960px-Las_Pozas%2C_Xilitla%2C_Mexico_%286177184459%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Las_Pozas%2C_Xilitla%2C_Mexico_%286177230915%29.jpg/960px-Las_Pozas%2C_Xilitla%2C_Mexico_%286177230915%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "燕子洞": [
  "https://upload.wikimedia.org/wikipedia/commons/4/42/Cotorras-de-cueva.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/GolondrinaProf.jpg/960px-GolondrinaProf.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Golondrinas_top2.jpg/960px-Golondrinas_top2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "塔马索波瀑布与上帝之桥": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Cascades_B_C_en_Tamasopo.jpg/960px-Cascades_B_C_en_Tamasopo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d4/Plaza_tamasopo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Tamasopo.jpg/960px-Tamasopo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "米科斯瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Cascadas_de_Micos_%28Ciudad_Valles%29_-_Huasteca_Potosina.jpg/960px-Cascadas_de_Micos_%28Ciudad_Valles%29_-_Huasteca_Potosina.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Cascadas_de_R%C3%ADo_Micos_-_Ciudad_Valles%2C_San_Luis_Potos%C3%AD.jpg/960px-Cascadas_de_R%C3%ADo_Micos_-_Ciudad_Valles%2C_San_Luis_Potos%C3%AD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/R%C3%ADo_Micos_%28Ciudad_Valles%2C_SLP%29.jpg/960px-R%C3%ADo_Micos_%28Ciudad_Valles%2C_SLP%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/R%C3%ADo_Micos_-_Ciudad_Valles%2C_SLP.jpg/960px-R%C3%ADo_Micos_-_Ciudad_Valles%2C_SLP.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "半月泉": [],
 "国家死亡博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Fachada_del_Museo_Nacional_de_la_Muerte%2C_Aguascalientes.JPG/960px-Fachada_del_Museo_Nacional_de_la_Muerte%2C_Aguascalientes.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Museo_Nacional_de_la_Muerte_Middle_Exterior.jpg/960px-Museo_Nacional_de_la_Muerte_Middle_Exterior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Museo_Nacional_de_la_Muerte_Exterior_Entrance.jpg/960px-Museo_Nacional_de_la_Muerte_Exterior_Entrance.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Museo_Nacional_de_la_Muerte_Exterior_Upstairs_View.jpg/960px-Museo_Nacional_de_la_Muerte_Exterior_Upstairs_View.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Museo_Nacional_de_la_Muerte_Exterior_Tile_Wall.jpg/960px-Museo_Nacional_de_la_Muerte_Exterior_Tile_Wall.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣马科斯花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Aguascalientes%2C_MX.jpg/960px-Aguascalientes%2C_MX.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Feria_Nacional_de_San_Marcos%2C_Aguascalientes%2C_M%C3%A9xico%2C_2023_4.jpg/960px-Feria_Nacional_de_San_Marcos%2C_Aguascalientes%2C_M%C3%A9xico%2C_2023_4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Puerta_del_Jard%C3%ADn_de_San_Marcos_y_el_Templo_de_San_Marcos%2C_Ags.%2C_Mx._04.JPG/960px-Puerta_del_Jard%C3%ADn_de_San_Marcos_y_el_Templo_de_San_Marcos%2C_Ags.%2C_Mx._04.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1b/Torero.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "三世纪铁路公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Complejo_Ferrocarrilero_Tres_Centurias%2C_Aguascalientes_01.JPG/960px-Complejo_Ferrocarrilero_Tres_Centurias%2C_Aguascalientes_01.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Ave_en_el_Complejo_ferrocarrilero_Tres_Centurias%2C_Aguascalientes_03.JPG/960px-Ave_en_el_Complejo_ferrocarrilero_Tres_Centurias%2C_Aguascalientes_03.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Ave_en_el_Complejo_ferrocarrilero_Tres_Centurias%2C_Aguascalientes_05.JPG/960px-Ave_en_el_Complejo_ferrocarrilero_Tres_Centurias%2C_Aguascalientes_05.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Vista_del_Complejo_Ferrocarrilero_Tres_Centurias%2C_Aguascalientes%2C_M%C3%A9xico_02.JPG/960px-Vista_del_Complejo_Ferrocarrilero_Tres_Centurias%2C_Aguascalientes%2C_M%C3%A9xico_02.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Ave_en_el_Complejo_ferrocarrilero_Tres_Centurias%2C_Aguascalientes_04.JPG/960px-Ave_en_el_Complejo_ferrocarrilero_Tres_Centurias%2C_Aguascalientes_04.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉布法山与缆车": [
  "https://upload.wikimedia.org/wikipedia/commons/c/c7/Bufa_clara_y_bella.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "伊甸矿": [
  "https://upload.wikimedia.org/wikipedia/commons/d/d6/Mina_El_Ed%C3%A9n_Zacatecas_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Mina_El_Ed%C3%A9n_-_panoramio.jpg/960px-Mina_El_Ed%C3%A9n_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Interior_Mina_El_Ed%C3%A9n_-_panoramio.jpg/960px-Interior_Mina_El_Ed%C3%A9n_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Fuente%2C_mina_El_Ed%C3%A9n_-_panoramio.jpg/960px-Fuente%2C_mina_El_Ed%C3%A9n_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Interior_Mina_El_Ed%C3%A9n_-_panoramio_%281%29.jpg/960px-Interior_Mina_El_Ed%C3%A9n_-_panoramio_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨卡特卡斯大教堂": [
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/046CupolaSPietro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/2008_08_16_Zacatecas_%283%29.JPG/960px-2008_08_16_Zacatecas_%283%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/InsideCathedralZacatecas03.JPG/960px-InsideCathedralZacatecas03.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Interior_de_la_catedral_de_Zacatecas_4.jpg/960px-Interior_de_la_catedral_de_Zacatecas_4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/49/Market_and_Cathedral_of_Zacatecas_%28Mexico%29_1880.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "拉斐尔·科罗内尔面具博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Patio_interior_del_Museo_Rafael_Coronel%2C_Zacatecas%2C_Zac._M%C3%A9xico.jpg/960px-Patio_interior_del_Museo_Rafael_Coronel%2C_Zacatecas%2C_Zac._M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Jard%C3%ADn%2C_Museo_Rafael_Coronel_-_panoramio.jpg/960px-Jard%C3%ADn%2C_Museo_Rafael_Coronel_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/B%C3%B3veda_y_Arcos%2C_Museo_Rafael_Coronel_-_panoramio.jpg/960px-B%C3%B3veda_y_Arcos%2C_Museo_Rafael_Coronel_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Jard%C3%ADn%2C_Museo_Rafael_Coronel_-_panoramio_%283%29.jpg/960px-Jard%C3%ADn%2C_Museo_Rafael_Coronel_-_panoramio_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Jard%C3%ADn%2C_Museo_Rafael_Coronel_-_panoramio_%281%29.jpg/960px-Jard%C3%ADn%2C_Museo_Rafael_Coronel_-_panoramio_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓜达拉哈拉大教堂与老城": [
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/046CupolaSPietro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Catedral_Guadalajra_IMG_20211017_194154.jpg/960px-Catedral_Guadalajra_IMG_20211017_194154.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/03/Catedral_de_Guadalajara%2C_M%C3%A9xico._Puerta_Lateral.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Catedral_de_Guadalajara_11.JPG/960px-Catedral_de_Guadalajara_11.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Catedral_de_Guadalajara_2.jpg/960px-Catedral_de_Guadalajara_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡瓦尼亚斯救济院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Hospicio_Caba%C3%B1as%2C_Guadalajara%2C_Jalisco_-_14.jpg/960px-Hospicio_Caba%C3%B1as%2C_Guadalajara%2C_Jalisco_-_14.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Plaza_Wide_View_%2817164778999%29.jpg/960px-Plaza_Wide_View_%2817164778999%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "特拉克帕克": [
  "https://upload.wikimedia.org/wikipedia/en/6/67/Jardin-hidalgo-tlaquepaque.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Andador_indepedencia.jpg/960px-Andador_indepedencia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/CasaAntiguaTlaquepaque.jpg/960px-CasaAntiguaTlaquepaque.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/El_Par%C3%ADan_en_Tlaquepaque.jpg/960px-El_Par%C3%ADan_en_Tlaquepaque.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Giant_Tlaquepaque_Letters_%28Letras_Gigantes_Tlaquepaque%29.jpg/960px-Giant_Tlaquepaque_Letters_%28Letras_Gigantes_Tlaquepaque%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓜达拉哈拉动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/American_black_bear_in_Guadalajara_Zoo.jpg/960px-American_black_bear_in_Guadalajara_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Guadalajara%2C_Jalisco%2C_Mexico_%282021%29_-_384.jpg/960px-Guadalajara%2C_Jalisco%2C_Mexico_%282021%29_-_384.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "自由市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Guadalajara-mercado.jpeg/960px-Guadalajara-mercado.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/MercadodeSanJuandeDios.jpg/960px-MercadodeSanJuandeDios.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨波潘圣殿": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Basilica_de_zapopan_en_interior_2019.jpg/960px-Basilica_de_zapopan_en_interior_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Bas%C3%ADlica_de_Zapopan_al_atardecer.JPG/960px-Bas%C3%ADlica_de_Zapopan_al_atardecer.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Felipe_de_Jesus_imagen_basilica_Zapopan.jpg/960px-Felipe_de_Jesus_imagen_basilica_Zapopan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Museo_Huichol_basilica_zapopan.jpg/960px-Museo_Huichol_basilica_zapopan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马里亚奇晚餐秀": [
  "https://upload.wikimedia.org/wikipedia/commons/5/52/Mar%C3%ADa_Jos%C3%A9_Quintanilla_%282%29_%28DYK_crop%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/8/80/GUERRERO.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/MariachiAntiguo.JPG/960px-MariachiAntiguo.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/MariachiSingerSanJuan02.jpg/960px-MariachiSingerSanJuan02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Mariachi_Divas.jpg/960px-Mariachi_Divas.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "龙舌兰酒厂与蓝色龙舌兰田": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Agave_fields_hill.jpg/960px-Agave_fields_hill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Calle_Jos%C3%A9_Cuervo_%28Tequila%2C_Jalisco%29_I.jpg/960px-Calle_Jos%C3%A9_Cuervo_%28Tequila%2C_Jalisco%29_I.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Museo_del_tequila_-_panoramio_-_Alejandro_Vega_Rdz..jpg/960px-Museo_del_tequila_-_panoramio_-_Alejandro_Vega_Rdz..jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Parroquia_de_Santiago_Ap%C3%B3stol_con_%C3%A1ngel.JPG/960px-Parroquia_de_Santiago_Ap%C3%B3stol_con_%C3%A1ngel.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/PlaqueTequilaWHList.JPG/960px-PlaqueTequilaWHList.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓜奇蒙托内斯圆形金字塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Cusco_Piedra_de_los_doce_angulos.jpg/960px-Cusco_Piedra_de_los_doce_angulos.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/65/Guachimaontones_Aerial_detail_HRoe_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Guachimontones_Jalisco_-_Esteban_Tucci.jpg/960px-Guachimontones_Jalisco_-_Esteban_Tucci.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Loma_Alta_Ball_Court_1.jpg/960px-Loma_Alta_Ball_Court_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Loma_Alta_Circle_A_panorama.jpg/960px-Loma_Alta_Circle_A_panorama.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿希希克湖滨小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Lago_de_Chapala_desde_Ajijic_%282%29.jpg/960px-Lago_de_Chapala_desde_Ajijic_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/M%C3%BAsico_de_Ajijic%2C_Chapala.jpg/960px-M%C3%BAsico_de_Ajijic%2C_Chapala.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Ajijic_Panorama.jpg/960px-Ajijic_Panorama.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Ajijic_Plaza_Portrait.jpg/960px-Ajijic_Plaza_Portrait.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Lago_de_Chapala_en_Ajijic_%28septiembre_de_2024%29.jpg/960px-Lago_de_Chapala_en_Ajijic_%28septiembre_de_2024%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "海滨大道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Malec%C3%B3n%2C_Puerto_Vallarta%2C_February_2023.jpg/960px-Malec%C3%B3n%2C_Puerto_Vallarta%2C_February_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓜达卢佩圣母教堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Puerto_Vallarta_cathedral_1.jpg/960px-Puerto_Vallarta_cathedral_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Puerto_Vallarta_cathedral_2.jpg/960px-Puerto_Vallarta_cathedral_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/The_Crown_of_Our_Lady_Sculpture.jpg/960px-The_Crown_of_Our_Lady_Sculpture.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Unutra%C5%A1njost_crkve_u_Puerto_Vallarti.jpg/960px-Unutra%C5%A1njost_crkve_u_Puerto_Vallarti.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/73/Virgen_de_guadalupe2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "浪漫区与死者海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Playa_de_Los_Muertos_%28cropped%29.jpg/960px-Playa_de_Los_Muertos_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Puerto_Vallarta%2C_Jalisco_%282021%29_-_13.jpg/960px-Puerto_Vallarta%2C_Jalisco_%282021%29_-_13.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Puerto_Vallarta%2C_Jalisco_%282021%29_-_19.jpg/960px-Puerto_Vallarta%2C_Jalisco_%282021%29_-_19.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴亚尔塔植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Puerto_Vallarta%2C_Mexico_%28February_2024%29_-_119.jpg/960px-Puerto_Vallarta%2C_Mexico_%28February_2024%29_-_119.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Puerto_Vallarta%2C_Mexico_%28February_2024%29_-_133.jpg/960px-Puerto_Vallarta%2C_Mexico_%28February_2024%29_-_133.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Puerto_Vallarta%2C_Mexico_%28February_2024%29_-_149.jpg/960px-Puerto_Vallarta%2C_Mexico_%28February_2024%29_-_149.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Puerto_Vallarta%2C_Mexico_%28February_2024%29_-_159.jpg/960px-Puerto_Vallarta%2C_Mexico_%28February_2024%29_-_159.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "座头鲸观赏": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Anim1032_-_Flickr_-_NOAA_Photo_Library_%28mirrored%29.jpg/960px-Anim1032_-_Flickr_-_NOAA_Photo_Library_%28mirrored%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Humpback_whale_%28Megaptera_novaeangliae%29_with_calf_Moorea_2.jpg/960px-Humpback_whale_%28Megaptera_novaeangliae%29_with_calf_Moorea_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Humpback_whale_%28Megaptera_novaeangliae%29_calf_Moorea_2.jpg/960px-Humpback_whale_%28Megaptera_novaeangliae%29_calf_Moorea_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/026b_Humpback_whale_jump_and_splash_Photo_by_Giles_Laurent.jpg/960px-026b_Humpback_whale_jump_and_splash_Photo_by_Giles_Laurent.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/030_Humpback_whale_lobtailing_Photo_by_Giles_Laurent.jpg/960px-030_Humpback_whale_lobtailing_Photo_by_Giles_Laurent.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "洛斯阿科斯海洋公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Los_Arcos_National_Marine_Park_Arches_April_2023_01.jpg/960px-Los_Arcos_National_Marine_Park_Arches_April_2023_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Los_Arcos_National_Marine_Park_Arches_April_2023_03.jpg/960px-Los_Arcos_National_Marine_Park_Arches_April_2023_03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "耶拉帕": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Atardecer_en_Vallarta.jpg/960px-Atardecer_en_Vallarta.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Yelapa_Beach.JPG/960px-Yelapa_Beach.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "夜之韵律": [],
 "圣塞巴斯蒂安德尔奥埃斯特": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Church_of_San_Sebasti%C3%A1n_interior.jpg/960px-Church_of_San_Sebasti%C3%A1n_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Church_of_San_Sebasti%C3%A1n_tower.jpg/960px-Church_of_San_Sebasti%C3%A1n_tower.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Coffee_shop_in_San_Sebasti%C3%A1n_town_square..jpg/960px-Coffee_shop_in_San_Sebasti%C3%A1n_town_square..jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/El_Progreso_bridge_near_San_Sebasti%C3%A1n%2C_Jalisco.jpg/960px-El_Progreso_bridge_near_San_Sebasti%C3%A1n%2C_Jalisco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Grinding_stone_and_ovens_at_Hacienda_Jalisco.jpg/960px-Grinding_stone_and_ovens_at_Hacienda_Jalisco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨尤利塔海滩与小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Sayulita_%2860845%29.jpg/960px-Sayulita_%2860845%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Beach_at_Sayulita_%2817268510126%29.jpg/960px-Beach_at_Sayulita_%2817268510126%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Playa_Sayulita_06.jpg/960px-Playa_Sayulita_06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Playa_Sayulita_03.jpg/960px-Playa_Sayulita_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Playa_Sayulita_07.jpg/960px-Playa_Sayulita_07.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "玛丽埃塔群岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Esplorando_un_altro_mondo.jpg/960px-Esplorando_un_altro_mondo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Parque_Nacional_Islas_Marietas_%289372075457%29.jpg/960px-Parque_Nacional_Islas_Marietas_%289372075457%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Parque_Nacional_Islas_Marietas_%289372104835%29.jpg/960px-Parque_Nacional_Islas_Marietas_%289372104835%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Parque_Nacional_Islas_Marietas_%289372309459%29.jpg/960px-Parque_Nacional_Islas_Marietas_%289372309459%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Parque_Nacional_Islas_Marietas_%289372569469%29.jpg/960px-Parque_Nacional_Islas_Marietas_%289372569469%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布塞里亚斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Bucerias_Beach.jpg/960px-Bucerias_Beach.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Bucerias_Street.jpg/960px-Bucerias_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉托瓦拉红树林": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Paseo_La_Tovara_03.jpg/960px-Paseo_La_Tovara_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Paseo_La_Tovara_02.jpg/960px-Paseo_La_Tovara_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Paseo_La_Tovara_01.jpg/960px-Paseo_La_Tovara_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Paseo_La_Tovara_05.jpg/960px-Paseo_La_Tovara_05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Paseo_La_Tovara_04.jpg/960px-Paseo_La_Tovara_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "科马拉白色小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Comala.JPG/960px-Comala.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/FacadeNoguerasHacienda02.jpg/960px-FacadeNoguerasHacienda02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Laguna_de_Carrizalillo.JPG/960px-Laguna_de_Carrizalillo.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "曼萨尼约海湾": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Bahia_de_Manzanillo_desde_lo_alto.jpg/960px-Bahia_de_Manzanillo_desde_lo_alto.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Bah%C3%ADa_De_Santiago_en_Manzanillo%2C_Colima.jpg/960px-Bah%C3%ADa_De_Santiago_en_Manzanillo%2C_Colima.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Bah%C3%ADa_De_Santiago_en_Manzanillo%2C_Colima%2C_M%C3%A9xico.jpg/960px-Bah%C3%ADa_De_Santiago_en_Manzanillo%2C_Colima%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Plano_de_la_Bah%C3%ADa_de_Manzanillo_LOC_91680798.jpg/960px-Plano_de_la_Bah%C3%ADa_de_Manzanillo_LOC_91680798.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Montaje_de_Manzanillo.jpg/960px-Montaje_de_Manzanillo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "莫雷利亚大教堂与老城": [
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/046CupolaSPietro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Altar_principal_y_manifestador_de_plata_Caedral_de_Morelia%2C_M%C3%A9xico.jpg/960px-Altar_principal_y_manifestador_de_plata_Caedral_de_Morelia%2C_M%C3%A9xico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Arcos_en_la_Catedral_de_Morelia.jpg/960px-Arcos_en_la_Catedral_de_Morelia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Catedral_Metropolitana_de_Morelia.jpg/960px-Catedral_Metropolitana_de_Morelia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Cathedral_morelia.JPG/960px-Cathedral_morelia.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "莫雷利亚引水渠与糖果市场": [],
 "帕茨夸罗老城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Nacimiento_en_Plaza_Vasco_de_Quiroga_en_P%C3%A1tzcuaro_01.jpg/960px-Nacimiento_en_Plaza_Vasco_de_Quiroga_en_P%C3%A1tzcuaro_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Christmas_2019_in_Vasco_de_Quiroga_Plaza_in_P%C3%A1tzcuaro_16.jpg/960px-Christmas_2019_in_Vasco_de_Quiroga_Plaza_in_P%C3%A1tzcuaro_16.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Christmas_2019_in_Vasco_de_Quiroga_Plaza_in_P%C3%A1tzcuaro_44.jpg/960px-Christmas_2019_in_Vasco_de_Quiroga_Plaza_in_P%C3%A1tzcuaro_44.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Christmas_2019_in_Vasco_de_Quiroga_Plaza_in_P%C3%A1tzcuaro_12.jpg/960px-Christmas_2019_in_Vasco_de_Quiroga_Plaza_in_P%C3%A1tzcuaro_12.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Christmas_2019_in_Vasco_de_Quiroga_Plaza_in_P%C3%A1tzcuaro_02.jpg/960px-Christmas_2019_in_Vasco_de_Quiroga_Plaza_in_P%C3%A1tzcuaro_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈尼齐奥岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Isla_de_Janitzio%2C_Michoacan.JPG/960px-Isla_de_Janitzio%2C_Michoacan.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Isla_de_Janitzio.JPG/960px-Isla_de_Janitzio.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b8/Janitzio2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/2/2a/Janitzio3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/6/68/Janitziobig.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "辛祖坦遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/4thYacatatztztz.JPG/960px-4thYacatatztztz.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/BronzeTztztz.JPG/960px-BronzeTztztz.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/FacingYacatatztztz.JPG/960px-FacingYacatatztztz.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/LakePatztztztz.JPG/960px-LakePatztztztz.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Modeltztztz.JPG/960px-Modeltztztz.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "铜匠小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/NaveSagrarioCobre.JPG/960px-NaveSagrarioCobre.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/PaintedSCCobre.JPG/960px-PaintedSCCobre.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Plaza1Cobre.JPG/960px-Plaza1Cobre.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/PunzoWorkshop83.JPG/960px-PunzoWorkshop83.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃尔罗萨里奥帝王蝶保护区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Abies_religiosa_Chincua_5.jpg/960px-Abies_religiosa_Chincua_5.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/98/Mexmonarchs.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Monarch_butterflies_%28Danaus_plexippus_plexippus%29_on_Oyamel_fir_%28Abies_religiosa%29_Piedra_Herrada.jpg/960px-Monarch_butterflies_%28Danaus_plexippus_plexippus%29_on_Oyamel_fir_%28Abies_religiosa%29_Piedra_Herrada.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/cc/Monarchs_overwintering_Angangueo_site_in_Mexico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Reserva_de_la_Bi%C3%B3sfera_Santuario_Mariposa_Monarca.jpg/960px-Reserva_de_la_Bi%C3%B3sfera_Santuario_Mariposa_Monarca.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帕里库廷火山": [
  "https://upload.wikimedia.org/wikipedia/en/8/84/Paricutin1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Basaltic_Andesite_from_Paricutin_volcano_in_Mexico_-_Smithsonian_Rock_Sample.jpg/960px-Basaltic_Andesite_from_Paricutin_volcano_in_Mexico_-_Smithsonian_Rock_Sample.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Paricutin.jpg/960px-Paricutin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2e/Paricutin2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/7/76/Paricutin_30_612.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "拉克夫拉达悬崖跳水": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Acapulco_Cliff_Diver.jpg/960px-Acapulco_Cliff_Diver.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/80/Don_off_Acapulco_Cliff.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "圣普里斯卡教堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/AltarPriscaTaxco1.JPG/960px-AltarPriscaTaxco1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/AltarPriscaTaxco4.JPG/960px-AltarPriscaTaxco4.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Calle_del_arco_-_panoramio.jpg/960px-Calle_del_arco_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Church_of_Santa_Prisca_de_Taxco_%28Mexico%29_in_the_1940s.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Fachada_de_santa_prisca.JPG/960px-Fachada_de_santa_prisca.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡卡瓦米尔帕溶洞": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/07Limontitla.JPG/960px-07Limontitla.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/09Cacahuamilpa.JPG/960px-09Cacahuamilpa.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/58Cacahuamilpa.JPG/960px-58Cacahuamilpa.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/59Cacahuamilpa.JPG/960px-59Cacahuamilpa.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/GrutasCacahuamilpa.jpg/960px-GrutasCacahuamilpa.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉罗帕海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Playa_La_Ropa%2C_Zihuatanejo_-_panoramio.jpg/960px-Playa_La_Ropa%2C_Zihuatanejo_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Playa_La_Ropa%2C_Zihuatanejo._-_panoramio.jpg/960px-Playa_La_Ropa%2C_Zihuatanejo._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Playa_%22La_ropa%22-zihuatanejo-Guerrero-M%C3%A9xico._-_panoramio.jpg/960px-Playa_%22La_ropa%22-zihuatanejo-Guerrero-M%C3%A9xico._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Playa_en_Ixtapa_Guerrero.jpg/960px-Playa_en_Ixtapa_Guerrero.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伊斯塔帕岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Victor_Diaz_Lamich_-_Isla_Ixtapa_Zihuatanejo.jpg/960px-Victor_Diaz_Lamich_-_Isla_Ixtapa_Zihuatanejo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Playa_Coral%2C_Isla_Ixtapa_-_panoramio.jpg/960px-Playa_Coral%2C_Isla_Ixtapa_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/20050103-Ixtapa_Playa_Linda.jpg/960px-20050103-Ixtapa_Playa_Linda.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/IxtapaCoralBeach.JPG/960px-IxtapaCoralBeach.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/IslaIxtapaCoralBeach2.JPG/960px-IslaIxtapaCoralBeach2.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣多明各教堂与文化博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Church_of_Santo_Domingo_de_Guzm%C3%A1n_%28Oaxaca%29_by_ovedc_08.jpg/960px-Church_of_Santo_Domingo_de_Guzm%C3%A1n_%28Oaxaca%29_by_ovedc_08.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/78/Exterior_del_Templo_y_Ex_Convento_de_Santo_Domingo_de_Guzm%C3%A1n.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Interior_Templo_de_Santo_Domingo_de_Guzman_Oaxaca.JPG/960px-Interior_Templo_de_Santo_Domingo_de_Guzman_Oaxaca.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Interior_Templo_de_Santo_Domingo_de_Guzm%C3%A1n.JPG/960px-Interior_Templo_de_Santo_Domingo_de_Guzm%C3%A1n.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Pasillo_de_claustro_Ex_convento_de_Santo_Domingo_de_Guzm%C3%A1n_Oaxaca.JPG/960px-Pasillo_de_claustro_Ex_convento_de_Santo_Domingo_de_Guzm%C3%A1n_Oaxaca.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蒙特阿尔班": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Borrala.JPG/960px-Borrala.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/BuildingX1MonteAlban.jpg/960px-BuildingX1MonteAlban.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/ce/Cyark_monte_alban_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Cyark_monte_alban_2.jpg/960px-Cyark_monte_alban_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/a2/Main_Plaza_from_North.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "沸水石瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/BathhouseHierveAgua.JPG/960px-BathhouseHierveAgua.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/CageSpringHierve3.JPG/960px-CageSpringHierve3.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Formaciones_rocosas_de_Hierve_el_Agua%2C_Oaxaca%2C_M%C3%A9xico..JPG/960px-Formaciones_rocosas_de_Hierve_el_Agua%2C_Oaxaca%2C_M%C3%A9xico..JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/43/HierveElAguaMexico1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/LowerPoolsHierve.JPG/960px-LowerPoolsHierve.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "米特拉遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/12-05oaxaca076.jpg/960px-12-05oaxaca076.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/12-05oaxaca077.jpg/960px-12-05oaxaca077.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d7/Ancient_frescos_in_Mitla.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Mexico.Oax.Mitla.01.jpg/960px-Mexico.Oax.Mitla.01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Mitla-_palace_column_room.jpg/960px-Mitla-_palace_column_room.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "图莱树": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/ArbordeTuleOaxaca_MX.jpg/960px-ArbordeTuleOaxaca_MX.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/%C3%81rbol-del-Tule-Oaxaca-Mexico.jpg/960px-%C3%81rbol-del-Tule-Oaxaca-Mexico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "11 月 20 日市场与烤肉走廊": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Mercado_20_de_noviembre_-_Oaxaca_de_Ju%C3%A1rez_-_4_-_Puesto_de_pan.jpg/960px-Mercado_20_de_noviembre_-_Oaxaca_de_Ju%C3%A1rez_-_4_-_Puesto_de_pan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Mercado_20_de_noviembre_-_Oaxaca_de_Ju%C3%A1rez_-_13.jpg/960px-Mercado_20_de_noviembre_-_Oaxaca_de_Ju%C3%A1rez_-_13.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Mercado_20_de_Noviembre_en_Oaxaca%2C_M%C3%A9xico.jpg/960px-Mercado_20_de_Noviembre_en_Oaxaca%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Mercado_20_de_noviembre_-_Oaxaca_de_Ju%C3%A1rez_-_10.jpg/960px-Mercado_20_de_noviembre_-_Oaxaca_de_Ju%C3%A1rez_-_10.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Mercado_20_de_noviembre_-_Oaxaca_de_Ju%C3%A1rez_-_14.jpg/960px-Mercado_20_de_noviembre_-_Oaxaca_de_Ju%C3%A1rez_-_14.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "民族植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Jard%C3%ADn_Etnobot%C3%A1nico_de_Oaxaca_06.JPG/960px-Jard%C3%ADn_Etnobot%C3%A1nico_de_Oaxaca_06.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Oaxaca_Botanical_Garden_02.jpg/960px-Oaxaca_Botanical_Garden_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "特奥蒂特兰织毯村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Aida_V%C3%A1squez_Guti%C3%A9rrez_%26_her_husband_Manuel_working.jpg/960px-Aida_V%C3%A1squez_Guti%C3%A9rrez_%26_her_husband_Manuel_working.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Codice_and_Zapotec_Diamond_tapetes_by_Isaac_V%C3%A1squez_Garc%C3%ADa%2C_Teotitlan_del_Valle.jpg/960px-Codice_and_Zapotec_Diamond_tapetes_by_Isaac_V%C3%A1squez_Garc%C3%ADa%2C_Teotitlan_del_Valle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Codice_and_Zapotec_Diamond_tapetes_by_Isaac_V%C3%A1squez_Garc%C3%ADa%2C_Teotitlan_del_Valle.jpg/960px-Codice_and_Zapotec_Diamond_tapetes_by_Isaac_V%C3%A1squez_Garc%C3%ADa%2C_Teotitlan_del_Valle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/85/Detail_Preciosa_Sangre_de_Cristo_Church_en_Teotitl%C3%A1n_del_Valle%2C_Oaxaca%2C_Mexico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/9a/Dwarf_Vireo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "莫斯卡尔酒坊": [],
 "阿莱布里赫木雕村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Abad_Xuana_Luis_working.jpg/960px-Abad_Xuana_Luis_working.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/AlebrijeShopStatue.JPG/960px-AlebrijeShopStatue.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/AlebrijesTilcajete4.JPG/960px-AlebrijesTilcajete4.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/ChurchSanMartinTilcajete.JPG/960px-ChurchSanMartinTilcajete.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/ConejoTostliMEAPO.JPG/960px-ConejoTostliMEAPO.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "黑陶村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/BartoloChurchSBC1.JPG/960px-BartoloChurchSBC1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/CourtyardDRSBC1.JPG/960px-CourtyardDRSBC1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/MezcalCantaroDRSBC.JPG/960px-MezcalCantaroDRSBC.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/TzompantliMEAPO.JPG/960px-TzompantliMEAPO.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Vase3DRSBC.JPG/960px-Vase3DRSBC.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓦哈卡烹饪课": [
  "https://upload.wikimedia.org/wikipedia/commons/6/6d/Baby_chapulines.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Barro_comal.jpg/960px-Barro_comal.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/BowlofTejateZaachila.JPG/960px-BowlofTejateZaachila.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Chapulines_de_Oaxaca.jpg/960px-Chapulines_de_Oaxaca.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/ChileajoOax.JPG/960px-ChileajoOax.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡里萨利约海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Playa_Carrizalillo%2C_Puerto_Escondido.jpg/960px-Playa_Carrizalillo%2C_Puerto_Escondido.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Playa_Carrizalillo_Puerto_Escondido.jpg/960px-Playa_Carrizalillo_Puerto_Escondido.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Playa_Carrizalillo.jpg/960px-Playa_Carrizalillo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Puerto_Escondido_en_cuatro_d%C3%ADas_%2848459749607%29.jpg/960px-Puerto_Escondido_en_cuatro_d%C3%ADas_%2848459749607%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Puerto_Escondido_en_cuatro_d%C3%ADas_%2848459746122%29.jpg/960px-Puerto_Escondido_en_cuatro_d%C3%ADas_%2848459746122%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "西卡特拉海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Punta_Zicatela_Puerto_Escondido_2.jpg/960px-Punta_Zicatela_Puerto_Escondido_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Surf_at_Sunset_-_Zicatela_Beach_-_Puerto_Escondido_-_Oaxaca_-_Mexico_%286533419239%29.jpg/960px-Surf_at_Sunset_-_Zicatela_Beach_-_Puerto_Escondido_-_Oaxaca_-_Mexico_%286533419239%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Young_Woman_Surfer_-_Zicatela_Beach_-_Puerto_Escondido_-_Oaxaca_-_Mexico_-_01_%286533401381%29.jpg/960px-Young_Woman_Surfer_-_Zicatela_Beach_-_Puerto_Escondido_-_Oaxaca_-_Mexico_-_01_%286533401381%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Beach_Scene_at_Sunset_-_Zicatela_Beach_-_Puerto_Escondido_-_Oaxaca_-_Mexico_-_04_%286533462061%29.jpg/960px-Beach_Scene_at_Sunset_-_Zicatela_Beach_-_Puerto_Escondido_-_Oaxaca_-_Mexico_-_04_%286533462061%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Beach_Scene_at_Sunset_-_Zicatela_Beach_-_Puerto_Escondido_-_Oaxaca_-_Mexico_-_03_%286533450017%29.jpg/960px-Beach_Scene_at_Sunset_-_Zicatela_Beach_-_Puerto_Escondido_-_Oaxaca_-_Mexico_-_03_%286533450017%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "放小海龟": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/2017_Guadalupe_STP_DSC_8276_%2832755709131%29.jpg/960px-2017_Guadalupe_STP_DSC_8276_%2832755709131%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Animal_Cruelty_Sea_Turtle.jpg/960px-Animal_Cruelty_Sea_Turtle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/B%C3%A9b%C3%A9_tortue_oliv%C3%A2tre.jpg/960px-B%C3%A9b%C3%A9_tortue_oliv%C3%A2tre.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Lepidochelys-olivacea-K%C3%A9lonia-1.JPG/960px-Lepidochelys-olivacea-K%C3%A9lonia-1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Lepidochelys_olivacea.jpg/960px-Lepidochelys_olivacea.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马尼亚尔特佩克荧光潟湖": [],
 "墨西哥海龟中心": [],
 "彗星角": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Punta_Cometa%2C_Mazunte%2C_Oaxaca.jpg/960px-Punta_Cometa%2C_Mazunte%2C_Oaxaca.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Mazunte_and_Punta_Cometa.jpg/960px-Mazunte_and_Punta_Cometa.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Punta_Cometa%2C_Oaxaca.jpg/960px-Punta_Cometa%2C_Oaxaca.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Atardecer_en_Punta_Cometa.jpg/960px-Atardecer_en_Punta_Cometa.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/SignPuntaCometaPath.JPG/960px-SignPuntaCometaPath.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓦图尔科七湾游船": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Bah%C3%ADas_de_Huatulco_%288045934464%29.jpg/960px-Bah%C3%ADas_de_Huatulco_%288045934464%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣胡安德乌卢阿要塞": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/CastilloSanJuandeUlua.jpg/960px-CastilloSanJuandeUlua.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Kolonijalna_tvr%C4%91ava.jpg/960px-Kolonijalna_tvr%C4%91ava.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Plan_du_fort_de_Saint_Jean_d%27Ulloa_et_vue_panoramique_1838.jpg/960px-Plan_du_fort_de_Saint_Jean_d%27Ulloa_et_vue_panoramique_1838.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/San_Juan_de_Ulua%2C_Meksiko.jpg/960px-San_Juan_de_Ulua%2C_Meksiko.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/San_Juan_de_Ulua%2C_Meksiko_2022.jpg/960px-San_Juan_de_Ulua%2C_Meksiko_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "韦拉克鲁斯水族馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Chitala.JPG/960px-Chitala.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/CircTankVeracruz2.JPG/960px-CircTankVeracruz2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Delfines%2C_acuario_de_Veracruz.jpg/960px-Delfines%2C_acuario_de_Veracruz.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "广场丹松舞与教区大咖啡馆": [],
 "特拉科塔尔潘": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Flooding2010Tlacotalpan_02.JPG/960px-Flooding2010Tlacotalpan_02.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/LaraMuseumTlacotalpan02.JPG/960px-LaraMuseumTlacotalpan02.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/SalvadorFerrandoMuseum22.JPG/960px-SalvadorFerrandoMuseum22.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Tlacotalpan_desde_el_rio_Papaloapan.JPG/960px-Tlacotalpan_desde_el_rio_Papaloapan.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/WorldHeritageSiteTlacotalpan.JPG/960px-WorldHeritageSiteTlacotalpan.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈拉帕人类学博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/San_Martin_Pajapan_Monument_1_retouched.jpg/960px-San_Martin_Pajapan_Monument_1_retouched.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/CabezaColosal1_MuseoXalapa.jpg/960px-CabezaColosal1_MuseoXalapa.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Fachada_del_Museo_de_Antropolog%C3%ADa_de_Xalapa_02.jpg/960px-Fachada_del_Museo_de_Antropolog%C3%ADa_de_Xalapa_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/La_Mojarra_Estela_1.jpg/960px-La_Mojarra_Estela_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/4d/MictlantecuhtliByPhilKonstantin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "科阿特佩克咖啡小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Casona_antigua_de_la_calle_Aldama_%2817%29_en_Coatepec.JPG/960px-Casona_antigua_de_la_calle_Aldama_%2817%29_en_Coatepec.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b5/Coatepec-Ayuntamiento.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/CoatepecCentro.jpg/960px-CoatepecCentro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c3/Escudo_coatepec.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Plaza_Scene_-_Coatepec_-_Veracruz_-_Mexico_%2816106040915%29.jpg/960px-Plaza_Scene_-_Coatepec_-_Veracruz_-_Mexico_%2816106040915%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃尔塔欣遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/BeheadingPanelSBCTajin.JPG/960px-BeheadingPanelSBCTajin.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/BldgC2TChico.JPG/960px-BldgC2TChico.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/BlueTemple1Tajin.JPG/960px-BlueTemple1Tajin.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/BuildingATChico.JPG/960px-BuildingATChico.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/BuildingBTChico.JPG/960px-BuildingBTChico.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奥里萨巴缆车与河滨步道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Telef%C3%A9rico_de_Orizaba_1.jpg/960px-Telef%C3%A9rico_de_Orizaba_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Fuente_y_Telef%C3%A9rico_de_Orizaba_02.jpg/960px-Fuente_y_Telef%C3%A9rico_de_Orizaba_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Telef%C3%A9rico_de_la_ciudad_de_Orizaba.jpg/960px-Telef%C3%A9rico_de_la_ciudad_de_Orizaba.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Fuente_y_Telef%C3%A9rico_de_Orizaba_01.jpg/960px-Fuente_y_Telef%C3%A9rico_de_Orizaba_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Telef%C3%A9rico_de_Orizaba_visto_desde_la_Alameda_Francisco_Gabilondo_Soler_01.jpg/960px-Telef%C3%A9rico_de_Orizaba_visto_desde_la_Alameda_Francisco_Gabilondo_Soler_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡特马科湖与猴岛": [
  "https://upload.wikimedia.org/wikipedia/commons/e/ec/Laguna_catemaco_shore.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "海角拱门与情人海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Cabo_San_Lucas_Los_Arcos_3.jpg/960px-Cabo_San_Lucas_Los_Arcos_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "梅达诺海滩": [],
 "洛斯卡沃斯观鲸": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Humpback_stellwagen_edit.jpg/960px-Humpback_stellwagen_edit.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/2017_Sarasota_Adventure_Kayak_Guided_Tour_Cormorant_among_the_Fleet_04_FRD_9405.jpg/960px-2017_Sarasota_Adventure_Kayak_Guided_Tour_Cormorant_among_the_Fleet_04_FRD_9405.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b5/Avistamiento.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Avistamiento_de_ballenas_jorabadas_%28Megaptera_novaeangliae%29%2C_Juneau%2C_Alaska%2C_Estados_Unidos%2C_2017-08-17%2C_DD_19.jpg/960px-Avistamiento_de_ballenas_jorabadas_%28Megaptera_novaeangliae%29%2C_Juneau%2C_Alaska%2C_Estados_Unidos%2C_2017-08-17%2C_DD_19.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Baleia_de_Bryde.jpg/960px-Baleia_de_Bryde.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣何塞德尔卡波艺术区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Misi%C3%B3n_de_San_Jos%C3%A9_del_Cabo_A%C3%B1uit%C3%AD_%2824075592241%29.jpg/960px-Misi%C3%B3n_de_San_Jos%C3%A9_del_Cabo_A%C3%B1uit%C3%AD_%2824075592241%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Near_Holiday_Inn%2C_San_Jose_del_Cabo_-_panoramio.jpg/960px-Near_Holiday_Inn%2C_San_Jose_del_Cabo_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/SJCmunicipalhall01.JPG/960px-SJCmunicipalhall01.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b8/San_Jos%C3%A9_del_Cabo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/San_Jos%C3%A9_del_Cabo_002.jpg/960px-San_Jos%C3%A9_del_Cabo_002.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奇莱诺湾与圣玛丽亚湾": [],
 "卡波普尔莫国家公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Cabo_Pulmo.jpg/960px-Cabo_Pulmo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "托多斯桑托斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Hotel_California_%2850924772402%29.jpg/960px-Hotel_California_%2850924772402%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Iglesia_de_la_Misi%C3%B3n_de_Todos_Santos.jpg/960px-Iglesia_de_la_Misi%C3%B3n_de_Todos_Santos.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Plaza_Todos_Santos_BCS_-_panoramio.jpg/960px-Plaza_Todos_Santos_BCS_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Todos_Santos_%2850944403246%29.jpg/960px-Todos_Santos_%2850944403246%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Todos_Santos_Teatro.jpg/960px-Todos_Santos_Teatro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴兰德拉海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Playa_Balandra_in_La_Paz%2C_Mexico.jpg/960px-Playa_Balandra_in_La_Paz%2C_Mexico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣灵岛与海狮": [
  "https://upload.wikimedia.org/wikipedia/commons/3/3b/Hook_%28AM_1939.232-7%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Isla_Esp%C3%ADritu_Santo_and_Isla_Partida_%285378264191%29.jpg/960px-Isla_Esp%C3%ADritu_Santo_and_Isla_Partida_%285378264191%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/La_playa_de_Isla_Esp%C3%ADritu_Santo_-_panoramio.jpg/960px-La_playa_de_Isla_Esp%C3%ADritu_Santo_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉巴斯鲸鲨": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/R%C3%A9moras_blancas_%28Remora_albescens%29_en_un_tibur%C3%B3n_ballena_%28Rhincodon_typus%29%2C_La_Paz%2C_Baja_California%2C_M%C3%A9xico%2C_2024-12-20%2C_DD_07.jpg/960px-R%C3%A9moras_blancas_%28Remora_albescens%29_en_un_tibur%C3%B3n_ballena_%28Rhincodon_typus%29%2C_La_Paz%2C_Baja_California%2C_M%C3%A9xico%2C_2024-12-20%2C_DD_07.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/R%C3%A9moras_blancas_%28Remora_albescens%29_en_un_tibur%C3%B3n_ballena_%28Rhincodon_typus%29%2C_La_Paz%2C_Baja_California%2C_M%C3%A9xico%2C_2024-12-20%2C_DD_08.jpg/960px-R%C3%A9moras_blancas_%28Remora_albescens%29_en_un_tibur%C3%B3n_ballena_%28Rhincodon_typus%29%2C_La_Paz%2C_Baja_California%2C_M%C3%A9xico%2C_2024-12-20%2C_DD_08.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉巴斯海滨大道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Malec%C3%B3n_de_La_Paz_2025_07.jpg/960px-Malec%C3%B3n_de_La_Paz_2025_07.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Malec%C3%B3n_de_La_Paz_2025_02.jpg/960px-Malec%C3%B3n_de_La_Paz_2025_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Malec%C3%B3n_de_La_Paz_2025_03.jpg/960px-Malec%C3%B3n_de_La_Paz_2025_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Malec%C3%B3n_de_La_Paz_2025_12.jpg/960px-Malec%C3%B3n_de_La_Paz_2025_12.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Malec%C3%B3n_de_La_Paz_2025_06.jpg/960px-Malec%C3%B3n_de_La_Paz_2025_06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "洛雷托湾与科罗纳多岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Leones_Marinos_en_Isla_Coronado%2C_Loreto%2C_Baja_california_Sur.jpg/960px-Leones_Marinos_en_Isla_Coronado%2C_Loreto%2C_Baja_california_Sur.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "洛雷托传教堂": [
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/046CupolaSPietro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Armaments_in_Mission_Museum_-_Loreto_-_Baja_California_Sur_-_Mexico_%2823910215056%29.jpg/960px-Armaments_in_Mission_Museum_-_Loreto_-_Baja_California_Sur_-_Mexico_%2823910215056%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Capilla_de_Ntra._Sra._de_Loreto.JPG/960px-Capilla_de_Ntra._Sra._de_Loreto.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Cold-Take_One_-_Help-Leave_One_-_Sign_at_Mision_de_Loreto_-_Loreto_-_Baja_California_Sur_-_Mexico_%2823786729032%29.jpg/960px-Cold-Take_One_-_Help-Leave_One_-_Sign_at_Mision_de_Loreto_-_Loreto_-_Baja_California_Sur_-_Mexico_%2823786729032%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Courtyard_of_Mision_de_Loreto_-_Loreto_-_Baja_California_Sur_-_Mexico_%2823309516443%29.jpg/960px-Courtyard_of_Mision_de_Loreto_-_Loreto_-_Baja_California_Sur_-_Mexico_%2823309516443%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "灰鲸潟湖": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/San_Ignacio_Lagoon.jpg/960px-San_Ignacio_Lagoon.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "革命大道与文化中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Avenida_Revoluci%C3%B3n_in_Tijuana_Mexico.JPG/960px-Avenida_Revoluci%C3%B3n_in_Tijuana_Mexico.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/bb/HotelCaesar.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Jaialaifrontonpalacios.jpg/960px-Jaialaifrontonpalacios.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Main_Street_Tijuana_BC_before_the_fire_disaster_1.jpg/960px-Main_Street_Tijuana_BC_before_the_fire_disaster_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Plazasantacecilia.JPG/960px-Plazasantacecilia.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉布法多拉海喷泉": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/La-Bufadora-Spray.jpg/960px-La-Bufadora-Spray.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓜达卢佩酒谷": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Adobe_guadalupe_winery.jpg/960px-Adobe_guadalupe_winery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Carignan_vineyard.jpg/960px-Carignan_vineyard.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Guadalupe_valley.jpg/960px-Guadalupe_valley.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Hotel_End%C3%A9mico%2C_Valle_de_Guadalupe%2C_Ensenada_%2811863469325%29.jpg/960px-Hotel_End%C3%A9mico%2C_Valle_de_Guadalupe%2C_Ensenada_%2811863469325%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/International_Company_of_Mexico.jpg/960px-International_Company_of_Mexico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "皮纳卡特火山与大沙漠": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/El_Pinacate.jpg/960px-El_Pinacate.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Luzi_-_Papago.jpg/960px-Luzi_-_Papago.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Reserva_de_la_Bi%C3%B3sfera_%E2%80%9CEl_Pinacate%E2%80%9D.jpg/960px-Reserva_de_la_Bi%C3%B3sfera_%E2%80%9CEl_Pinacate%E2%80%9D.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Tecolote_Camp_Pinacate_Cholla.jpg/960px-Tecolote_Camp_Pinacate_Cholla.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "特塔卡维山与观景台": [],
 "马萨特兰海滨大道与老城": [],
 "埃尔富埃尔特古镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Fuerte_Bordj_el_Kebir%2C_Mahdia%2C_T%C3%BAnez%2C_2016-09-03%2C_DD_34-36_HDR.jpg/960px-Fuerte_Bordj_el_Kebir%2C_Mahdia%2C_T%C3%BAnez%2C_2016-09-03%2C_DD_34-36_HDR.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/El_Fuerte%2C_Sinaloa%2C_church_and_plaza%2C_seen_from_the_fort.JPG/960px-El_Fuerte%2C_Sinaloa%2C_church_and_plaza%2C_seen_from_the_fort.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/El_Fuerte%2C_Sinaloa%2C_Palacio_Municipal.jpg/960px-El_Fuerte%2C_Sinaloa%2C_Palacio_Municipal.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/El_Fuerte_%28Fiestas_Patrias%29_%2818211841856%29.jpg/960px-El_Fuerte_%28Fiestas_Patrias%29_%2818211841856%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/El_fuerte%2C_Sinaloa%2C_M%C3%A9xico.jpg/960px-El_fuerte%2C_Sinaloa%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奇瓦瓦大教堂与比利亚故居": [
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/046CupolaSPietro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Arch3.jpg/960px-Arch3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Baptistry_Chihuahua.jpg/960px-Baptistry_Chihuahua.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/71/Blessed_Sacrament_Chapel_detail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Blessed_Sacrament_Chapel_interior.jpg/960px-Blessed_Sacrament_Chapel_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奇瓦瓦太平洋铁路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/CHEPE.JPG/960px-CHEPE.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Chepe_Divisadero.jpg/960px-Chepe_Divisadero.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Puente_R%C3%ADo_Fuerte_-_panoramio_%282%29.jpg/960px-Puente_R%C3%ADo_Fuerte_-_panoramio_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "铜峡谷探险公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Barranca_del_cobre_2.jpg/960px-Barranca_del_cobre_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Copper_canyon_3.jpg/960px-Copper_canyon_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Hotel_and_RR_at_divisadero.jpg/960px-Hotel_and_RR_at_divisadero.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Rio_urique_kupferschlucht.jpg/960px-Rio_urique_kupferschlucht.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Road_to_batopilas.jpg/960px-Road_to_batopilas.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿拉雷科湖与修士谷": [],
 "巴萨塞阿奇瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Cascada_Basaseachi.jpg/960px-Cascada_Basaseachi.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帕基梅遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Casas_Grandes_Macaw_Pens.JPG/960px-Casas_Grandes_Macaw_Pens.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Casas_Grandes_T_Doorway.JPG/960px-Casas_Grandes_T_Doorway.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Cultures_pr%C3%A9colombiennes_MRAH_Casas_Grandes_Vase_01_10_2011_2.jpg/960px-Cultures_pr%C3%A9colombiennes_MRAH_Casas_Grandes_Vase_01_10_2011_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Jar_p1070228.jpg/960px-Jar_p1070228.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Jar_p1070229.jpg/960px-Jar_p1070229.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蓝池与石膏沙丘": [],
 "马德罗酒庄": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Tiedye-2.jpg/960px-Tiedye-2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沙漠博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Museo_del_Desierto%2C_Saltillo%2C_Coahuila.jpg/960px-Museo_del_Desierto%2C_Saltillo%2C_Coahuila.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大广场与圣卢西亚河滨步道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Faro_del_Comercio.JPG/960px-Faro_del_Comercio.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Macroplaza_Monterrey_NL.JPG/960px-Macroplaza_Monterrey_NL.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Macroplaza_de_Monterrey_y_alrededores_-_6.jpg/960px-Macroplaza_de_Monterrey_y_alrededores_-_6.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "熔炉公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Antigua_Nave_Lewis_Parque_Fundidora.jpg/960px-Antigua_Nave_Lewis_Parque_Fundidora.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b9/Arena_Monterrey.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Cintermex1.jpg/960px-Cintermex1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Cintermexmonterrey.jpg/960px-Cintermexmonterrey.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Fountain_in_Parque_Fundidora.jpg/960px-Fountain_in_Parque_Fundidora.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "加西亚溶洞": [
  "https://upload.wikimedia.org/wikipedia/commons/0/0c/Grutas_de_Garc%C3%ADa.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "马尾瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Cola_de_Caballo.JPG/960px-Cola_de_Caballo.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Huka_Falls.jpg/960px-Huka_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奇平克生态公园": [
  "https://upload.wikimedia.org/wikipedia/commons/1/10/Black_Bear_in_Cerro_Chipinque.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/La_m.JPG/960px-La_m.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/59/La_m_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/0/0b/La_m_4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "卡彭特罗潟湖": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Laguna_de_Carpintero_-_Tampico_MX.jpg/960px-Laguna_de_Carpintero_-_Tampico_MX.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Laguna_de_Carpintero_-_Tampico_MX2.jpg/960px-Laguna_de_Carpintero_-_Tampico_MX2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/a2/Laguna_del_Carpintero_en_la_ciudad_de_Tampico_M%C3%A9xico.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/ef/Laguna_del_Carpintero_en_Tampico%2C_Tamaulipas%2C_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Tampico_Bridge.jpg/960px-Tampico_Bridge.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "杜兰戈缆车与老城": [],
 "老西部片场": [],
 "巴卢阿特大桥": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Puente_Baluarte_03.jpg/960px-Puente_Baluarte_03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/ed/Presidente_Felipe_Calderon_%28cropped%29_%28b%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Puente_Baluarte%2C_Mexico1.jpg/960px-Puente_Baluarte%2C_Mexico1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Puente_Baluarte%2C_Mexico5.jpg/960px-Puente_Baluarte%2C_Mexico5.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Puente_Baluarte%2C_carretera_Durango-Mazatl%C3%A1n.jpg/960px-Puente_Baluarte%2C_carretera_Durango-Mazatl%C3%A1n.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿拉莫斯古镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Collage_%C3%81lamos.jpg/960px-Collage_%C3%81lamos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Iglesia_de_la_Consolaci%C3%B3n_%28colonia_%C3%81lamos_CDMX%29_02.jpg/960px-Iglesia_de_la_Consolaci%C3%B3n_%28colonia_%C3%81lamos_CDMX%29_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Palapa_Central_El_Pedregal_%C3%81lamos%2C_Sonora.jpg/960px-Palapa_Central_El_Pedregal_%C3%81lamos%2C_Sonora.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Acceso_Parque_la_Colorada_%C3%81lamos%2C_Sonora.jpg/960px-Acceso_Parque_la_Colorada_%C3%81lamos%2C_Sonora.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/03/JROppenheimer-LosAlamos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "基诺湾": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Hasteec%C3%B6la.JPG/960px-Hasteec%C3%B6la.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Isla_Alcatraz_Kino.jpg/960px-Isla_Alcatraz_Kino.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/KinoSunset.JPG/960px-KinoSunset.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Kino_beach_stroll.jpg/960px-Kino_beach_stroll.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Pelican_at_Kino_Bay%2C_SON.jpg/960px-Pelican_at_Kino_Bay%2C_SON.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃尔谢洛生物圈保护区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Aquiloeurycea_cephalica%2C_Chunky_False_Brook_Salamander%2C_Tamaulipas.jpg/960px-Aquiloeurycea_cephalica%2C_Chunky_False_Brook_Salamander%2C_Tamaulipas.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Aquiloeurycea_scandens%2C_Tamaulipan_False_Brook_Salamander%2C_Tamaulipas.jpg/960px-Aquiloeurycea_scandens%2C_Tamaulipan_False_Brook_Salamander%2C_Tamaulipas.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Asclepias_curassavica_crop.jpg/960px-Asclepias_curassavica_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Boa_imperator%2C_Central_American_Boa_Constrictor_Tamaulipas.jpg/960px-Boa_imperator%2C_Central_American_Boa_Constrictor_Tamaulipas.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Cloud_forest_road_in_El_Cielo_Biosphere_Reserve%2C_24_September_2003.jpg/960px-Cloud_forest_road_in_El_Cielo_Biosphere_Reserve%2C_24_September_2003.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "坎佩切海滨大道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Malec%C3%B3n_de_Campeche%2C_Campeche%2C_Mexico.jpg/960px-Malec%C3%B3n_de_Campeche%2C_Campeche%2C_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Cormorants%2C_Malec%C3%B3n_de_Campeche%2C_Campeche%2C_Mexico.jpg/960px-Cormorants%2C_Malec%C3%B3n_de_Campeche%2C_Campeche%2C_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Letras_grandes%2C_Malec%C3%B3n_de_Campeche%2C_Campeche%2C_Mexico.jpg/960px-Letras_grandes%2C_Malec%C3%B3n_de_Campeche%2C_Campeche%2C_Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Malec%C3%B3n_de_Campeche%2C_Campeche%2C_Mexico_-_51179116596.jpg/960px-Malec%C3%B3n_de_Campeche%2C_Campeche%2C_Mexico_-_51179116596.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Malec%C3%B3n_de_Campeche%2C_Campeche%2C_Mexico_-_51179909149.jpg/960px-Malec%C3%B3n_de_Campeche%2C_Campeche%2C_Mexico_-_51179909149.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "坎佩切观光电车": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Tranv%C3%ADa_de_la_Ciudad_Campeche.JPG/960px-Tranv%C3%ADa_de_la_Ciudad_Campeche.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Tranvias.jpg/960px-Tranvias.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "塔皮胡拉帕与硫磺瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Tapijulapa_2.JPG/960px-Tapijulapa_2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "森特拉湿地": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Pantanos_de_Centla_03.JPG/960px-Pantanos_de_Centla_03.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Pantanos_de_Centla_2.JPG/960px-Pantanos_de_Centla_2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Toloque_rayado_-_panoramio.jpg/960px-Toloque_rayado_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓦曼特拉木偶博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Alfombra_Huamantla.jpg/960px-Alfombra_Huamantla.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Codex_of_Huamantla_WDL3244.jpg/960px-Codex_of_Huamantla_WDL3244.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Huamantla_Wikipedia.jpg/960px-Huamantla_Wikipedia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/SLObispoHuamantla01.JPG/960px-SLObispoHuamantla01.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/TitereHuamantla48c.JPG/960px-TitereHuamantla48c.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "特拉斯卡拉政府宫壁画": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Palacio_de_Gobierno_de_Tlaxcala_-_Mayo_2019_%286%29.jpg/960px-Palacio_de_Gobierno_de_Tlaxcala_-_Mayo_2019_%286%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Palacio_de_Gobierno_de_Tlaxcala_-_Mayo_2019_%283%29.jpg/960px-Palacio_de_Gobierno_de_Tlaxcala_-_Mayo_2019_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Palacio_de_Gobierno_de_Tlaxcala_-_Mayo_2019_%281%29.jpg/960px-Palacio_de_Gobierno_de_Tlaxcala_-_Mayo_2019_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Palacio_de_Gobierno_de_Tlaxcala_-_Mayo_2019_%285%29.jpg/960px-Palacio_de_Gobierno_de_Tlaxcala_-_Mayo_2019_%285%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Palacio_de_Gobierno_de_Tlaxcala_-_Mayo_2019_%284%29.jpg/960px-Palacio_de_Gobierno_de_Tlaxcala_-_Mayo_2019_%284%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓦斯卡德奥坎波": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Bazaltprismoj_hidalgo.JPG/960px-Bazaltprismoj_hidalgo.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/CanyonSouthPe%C3%B1aHuasca.JPG/960px-CanyonSouthPe%C3%B1aHuasca.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/FacadeBautistaHuasca.JPG/960px-FacadeBautistaHuasca.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9e/Huasca.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/HuascaTowardsChurch.JPG/960px-HuascaTowardsChurch.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃尔奇科国家公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/La_presa.jpg/960px-La_presa.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Mirador_pe%C3%B1a_del_cuervo.jpg/960px-Mirador_pe%C3%B1a_del_cuervo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Panoramica_del_parque_nacional_El_Chico.jpg/960px-Panoramica_del_parque_nacional_El_Chico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "特基斯基亚潘": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Iglesia_Tequisquiapan_-_panoramio.jpg/960px-Iglesia_Tequisquiapan_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Muestra_de_Material_Fotogr%C3%A1fico_-_panoramio.jpg/960px-Muestra_de_Material_Fotogr%C3%A1fico_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Mison_Studio_Foto_y_V%C3%ADdeo_de_Boda_o_Mis_XV_-_panoramio.jpg/960px-Mison_Studio_Foto_y_V%C3%ADdeo_de_Boda_o_Mis_XV_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Mison_Studio_Exterior_-_panoramio.jpg/960px-Mison_Studio_Exterior_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Filmaci%C3%B3n_de_Boda_en_Ezequiel_Montes_-_panoramio.jpg/960px-Filmaci%C3%B3n_de_Boda_en_Ezequiel_Montes_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡尔维约番石榴小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Plaza_Principal_de_Calvillo%2C_Aguascalientes.JPG/960px-Plaza_Principal_de_Calvillo%2C_Aguascalientes.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉克马达遗址": [
  "https://upload.wikimedia.org/wikipedia/commons/f/f9/LA_QUEMADA_zacatecas.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/La_Quemada%2C_Villanueva.JPG/960px-La_Quemada%2C_Villanueva.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Zona_Arqueologica_%22La_quemada%22.jpg/960px-Zona_Arqueologica_%22La_quemada%22.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "当代艺术博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/3/3f/Art-gallery-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Fachada_MARCO.jpg/960px-Fachada_MARCO.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/MARCO%2C_interior_-_panoramio.jpg/960px-MARCO%2C_interior_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/MARCO_Monterrey_Interior.jpg/960px-MARCO_Monterrey_Interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Paloma_de_Marco.jpg/960px-Paloma_de_Marco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "梅斯卡尔蒂坦岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Isla_Mexcaltitan.jpg/960px-Isla_Mexcaltitan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Mexcaltitan1980_20x20.jpg/960px-Mexcaltitan1980_20x20.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗萨里托海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Baja_Beach_Fest_2019.jpg/960px-Baja_Beach_Fest_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c3/Baja_California_%2820606130133%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/4/43/Baja_California_%2820653423953%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/3/3c/Baja_California_%2821071874921%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Baja_Tank_ship_16451432420_afa83d8152.jpg/960px-Baja_Tank_ship_16451432420_afa83d8152.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "科利马火山观景": [
  "https://upload.wikimedia.org/wikipedia/commons/f/f1/Colima_Landsat_image.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Volcan_de_Colima_2.jpg/960px-Volcan_de_Colima_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Volcan_de_Colima_2016-12-17.jpg/960px-Volcan_de_Colima_2016-12-17.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "石岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Isla_de_la_Piedra_%283%29.jpg/960px-Isla_de_la_Piedra_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Isla_de_la_Piedra_%284%29.jpg/960px-Isla_de_la_Piedra_%284%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Isla_de_la_Piedra_%285%29.jpg/960px-Isla_de_la_Piedra_%285%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Isla_de_la_piedra%2C_Mazatl%C3%A1n%2C_Sinaloa%2C_M%C3%A9xico.jpg/960px-Isla_de_la_piedra%2C_Mazatl%C3%A1n%2C_Sinaloa%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Sal%C3%B3n_Isla_de_la_Piedra%2C_Centro_de_convenciones_de_Mazatl%C3%A1n_02.jpg/960px-Sal%C3%B3n_Isla_de_la_Piedra%2C_Centro_de_convenciones_de_Mazatl%C3%A1n_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马萨特兰大水族馆": [],
 "梅西基约林区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Mexiquillo%2C_Durango.jpg/960px-Mexiquillo%2C_Durango.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Mexiquillo_-_tunel_ferrocaril.jpg/960px-Mexiquillo_-_tunel_ferrocaril.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Cascada_de_Mexiquillo.jpg/960px-Cascada_de_Mexiquillo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/CASCADA_MEXIQUILLO_-_panoramio.jpg/960px-CASCADA_MEXIQUILLO_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Cascada_Mexiquillo_seca.jpg/960px-Cascada_Mexiquillo_seca.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "托卢卡门廊与绿香肠": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Chorizo_verde.jpg/960px-Chorizo_verde.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Green_Chorizo_La_Choza_Taco_Was_The_Best_Taco_in_My_Hand.jpg/960px-Green_Chorizo_La_Choza_Taco_Was_The_Best_Taco_in_My_Hand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/GreenChorizoToluca.JPG/960px-GreenChorizoToluca.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "特波索特兰市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Quesadillas_en_mercado_de_Tepotzotl%C3%A1n_02.jpg/960px-Quesadillas_en_mercado_de_Tepotzotl%C3%A1n_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Quesadillas_en_mercado_de_Tepotzotl%C3%A1n_03.jpg/960px-Quesadillas_en_mercado_de_Tepotzotl%C3%A1n_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Quesadillas_en_mercado_de_Tepotzotl%C3%A1n_05.jpg/960px-Quesadillas_en_mercado_de_Tepotzotl%C3%A1n_05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Quesadillas_en_mercado_de_Tepotzotl%C3%A1n_04.jpg/960px-Quesadillas_en_mercado_de_Tepotzotl%C3%A1n_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Quesadillas_en_mercado_de_Tepotzotl%C3%A1n_01.jpg/960px-Quesadillas_en_mercado_de_Tepotzotl%C3%A1n_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "感官乐园": [],
 "阿克通陈自然公园": [],
 "激情岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Isla_de_Pasi%C3%B3n_%285307183551%29.jpg/960px-Isla_de_Pasi%C3%B3n_%285307183551%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Casi_un_paraiso.JPG/960px-Casi_un_paraiso.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "米亚海滩水上乐园": [],
 "骷髅天然井": [],
 "龟屋天然井群": [],
 "水晶天然井": [],
 "「来到光中」木雕门": [],
 "图卢姆海滩酒店区": [],
 "阿库马尔猴子保护区": [],
 "探险乐园": [
  "https://upload.wikimedia.org/wikipedia/commons/4/44/Lazy_River%2C_Wet%27n_Wild%2C_Canc%C3%BAn._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Wet_N_Wild_-_panoramio.jpg/960px-Wet_N_Wild_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "坎昆互动水族馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Oreaster_reticulatus201905mx.jpg/960px-Oreaster_reticulatus201905mx.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Interactive_Aquarium_Canc%C3%BAn_-_panoramio.jpg/960px-Interactive_Aquarium_Canc%C3%BAn_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Interactive_Aquarium_Canc%C3%BAn_-_panoramio_%283%29.jpg/960px-Interactive_Aquarium_Canc%C3%BAn_-_panoramio_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Interactive_Aquarium_Canc%C3%BAn_-_panoramio_%284%29.jpg/960px-Interactive_Aquarium_Canc%C3%BAn_-_panoramio_%284%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Interactive_Aquarium_Canc%C3%BAn_-_panoramio_%282%29.jpg/960px-Interactive_Aquarium_Canc%C3%BAn_-_panoramio_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃尔梅科遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/El_Meco_Site_Cancun%2C_Mexico_%288950893633%29.jpg/960px-El_Meco_Site_Cancun%2C_Mexico_%288950893633%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/The_Castle_at_El_Meco_2.jpg/960px-The_Castle_at_El_Meco_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "可可邦戈": [
  "https://upload.wikimedia.org/wikipedia/commons/2/26/Coco_Bongo_Canc%C3%BAn_%285543615757%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/d5/Coco_Bongo_Canc%C3%BAn_%285544194170%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Coco_Bongo.jpg/960px-Coco_Bongo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Spider-Man%2C_from_Coco_Bongo_%2849611896886%29.jpg/960px-Spider-Man%2C_from_Coco_Bongo_%2849611896886%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Coco_Bongo%2C_puts_Vegas_nightlife_to_shame.jpg/960px-Coco_Bongo%2C_puts_Vegas_nightlife_to_shame.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "加拉丰礁石公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Oscarajo_2009-01_Isla_Mujeres_-_Parque_Nacional_Garraf%C3%B3n_-_panoramio.jpg/960px-Oscarajo_2009-01_Isla_Mujeres_-_Parque_Nacional_Garraf%C3%B3n_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/2009-01_Isla_Mujeres_-_Parque_Nacional_Garraf%C3%B3n_-_Coral_-_panoramio.jpg/960px-2009-01_Isla_Mujeres_-_Parque_Nacional_Garraf%C3%B3n_-_Coral_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Panorama_del_parque_Garraf%C3%B3n_visto_desde_afuera._Isla_Mujeres%2C_Quintana_Roo._M%C3%A9xico._01.JPG/960px-Panorama_del_parque_Garraf%C3%B3n_visto_desde_afuera._Isla_Mujeres%2C_Quintana_Roo._M%C3%A9xico._01.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Panorama_del_parque_Garraf%C3%B3n_visto_desde_afuera._Isla_Mujeres%2C_Quintana_Roo._M%C3%A9xico._02.JPG/960px-Panorama_del_parque_Garraf%C3%B3n_visto_desde_afuera._Isla_Mujeres%2C_Quintana_Roo._M%C3%A9xico._02.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Panorama_del_parque_Garraf%C3%B3n_visto_desde_afuera._Isla_Mujeres%2C_Quintana_Roo._M%C3%A9xico._04.JPG/960px-Panorama_del_parque_Garraf%C3%B3n_visto_desde_afuera._Isla_Mujeres%2C_Quintana_Roo._M%C3%A9xico._04.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "科卡利托斯叠层石": [],
 "亚斯科波伊尔庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Hacienda_Yaxcopoil_-_gate_-_Flickr_-_S._Rae.jpg/960px-Hacienda_Yaxcopoil_-_gate_-_Flickr_-_S._Rae.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Hacienda_Yaxcopoil_-_Flickr_-_S._Rae.jpg/960px-Hacienda_Yaxcopoil_-_Flickr_-_S._Rae.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Yaxcopoil_Haci%C3%ABnda_Yucatan.jpg/960px-Yaxcopoil_Haci%C3%ABnda_Yucatan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Arco_Principal_de_Yaxcopoil._Yucat%C3%A1n_%2C_M%C3%A9xico._-_panoramio.jpg/960px-Arco_Principal_de_Yaxcopoil._Yucat%C3%A1n_%2C_M%C3%A9xico._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卢卡斯德加尔韦斯市场": [
  "https://upload.wikimedia.org/wikipedia/commons/5/54/Mercado_Lucas_de_G%C3%A1lvez%2C_M%C3%A9rida%2C_Yucat%C3%A1n%2C_por_Maler.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/c/c0/Mercado_Lucas_de_G%C3%A1lvez%2C_M%C3%A9rida%2C_Yucat%C3%A1n%2C_1882.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Mercado_Municipal_Lucas_de_G%C3%A1lvez_-_M%C3%A9rida%2C_Yucat%C3%A1n.jpg/960px-Mercado_Municipal_Lucas_de_G%C3%A1lvez_-_M%C3%A9rida%2C_Yucat%C3%A1n.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Mercado_Lucas_de_Galvez%2C_M%C3%A9rida%2C_Yucat%C3%A1n%2C_Junio_2024.jpg/960px-Mercado_Lucas_de_Galvez%2C_M%C3%A9rida%2C_Yucat%C3%A1n%2C_Junio_2024.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Mercado_Lucas_de_Galvez%2C_M%C3%A9rida%2C_Yucat%C3%A1n_Junio_2024.jpg/960px-Mercado_Lucas_de_Galvez%2C_M%C3%A9rida%2C_Yucat%C3%A1n_Junio_2024.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拉布纳与普克之路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/2002.12.29_01_Labn%C3%A1_Yucat%C3%A1n_M%C3%A9xico.jpg/960px-2002.12.29_01_Labn%C3%A1_Yucat%C3%A1n_M%C3%A9xico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/2002.12.29_07_Labn%C3%A1_Yucat%C3%A1n_M%C3%A9xico.jpg/960px-2002.12.29_07_Labn%C3%A1_Yucat%C3%A1n_M%C3%A9xico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Frieze_on_The_Arch_%2822006024862%29.jpg/960px-Frieze_on_The_Arch_%2822006024862%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Labna-04-Palast-1980-gje.jpg/960px-Labna-04-Palast-1980-gje.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃尔库约": [],
 "锡萨尔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Parque_principal_de_Sisal%2C_Yucat%C3%A1n%2C_M%C3%A9xico._-_panoramio.jpg/960px-Parque_principal_de_Sisal%2C_Yucat%C3%A1n%2C_M%C3%A9xico._-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Sisal%2C_Yucat%C3%A1n.jpg/960px-Sisal%2C_Yucat%C3%A1n.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Vista_desde_el_parque_del_Faro_de_Sisal%3B_Hunucm%C3%A1%2C_Yucat%C3%A1n.jpg/960px-Vista_desde_el_parque_del_Faro_de_Sisal%3B_Hunucm%C3%A1%2C_Yucat%C3%A1n.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿瓜达岛海豚": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Malec%C3%B3n_Isla_Aguada_-_panoramio.jpg/960px-Malec%C3%B3n_Isla_Aguada_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Puente_la_unidad2020.jpg/960px-Puente_la_unidad2020.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "托尼纳遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg/960px-001_El_Castillo_o_templo_de_Kukulkan._Chich%C3%A9n_Itz%C3%A1%2C_M%C3%A9xico._MPLC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/MA_D293_Maya_stone_carving_from_Copan.jpg/960px-MA_D293_Maya_stone_carving_from_Copan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/M%C3%A1scara_de_Xiuhtecuhtli_Cultura_Azteza-Mixteca_Ars_Summum.JPG/960px-M%C3%A1scara_de_Xiuhtecuhtli_Cultura_Azteza-Mixteca_Ars_Summum.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Templo_Mayor_Tonin%C3%A1_1.jpg/960px-Templo_Mayor_Tonin%C3%A1_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b9/Tonina_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "阿尔科特特石拱": [],
 "琥珀博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/El_museo_del_%C3%A1mbar_%2818%29.jpg/960px-El_museo_del_%C3%A1mbar_%2818%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/El_museo_del_%C3%A1mbar_%2846%29.jpg/960px-El_museo_del_%C3%A1mbar_%2846%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Tower_museo_del_ambar.jpg/960px-Tower_museo_del_ambar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Palanga_Amber_Museum_Exhibition.jpg/960px-Palanga_Amber_Museum_Exhibition.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Palanga_Amber_Museum_-_Necklaces.jpg/960px-Palanga_Amber_Museum_-_Necklaces.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗伯托巴里奥斯瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Cascada_Roberto_Barrios_16.jpg/960px-Cascada_Roberto_Barrios_16.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Cascada_Roberto_Barrios_15.jpg/960px-Cascada_Roberto_Barrios_15.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Cascada_Roberto_Barrios_01.jpg/960px-Cascada_Roberto_Barrios_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Cascada_Roberto_Barrios_08.jpg/960px-Cascada_Roberto_Barrios_08.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Cascada_Roberto_Barrios_10.jpg/960px-Cascada_Roberto_Barrios_10.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鹦鹉天坑": [
  "https://upload.wikimedia.org/wikipedia/commons/0/0e/SemanaiA01173768_003.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/SemanaiDavidGtz007.jpg/960px-SemanaiDavidGtz007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/SemanaiNataliaTejeda005.jpg/960px-SemanaiNataliaTejeda005.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Semanaiarlij003.jpg/960px-Semanaiarlij003.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Semanaiarlij019.jpg/960px-Semanaiarlij019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "邮政宫": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/PalacioCorreosMainEntrance.JPG/960px-PalacioCorreosMainEntrance.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Palacio_Postal%2C_M%C3%A9xico_D.F.%2C_M%C3%A9xico%2C_2013-10-16%2C_DD_52.JPG/960px-Palacio_Postal%2C_M%C3%A9xico_D.F.%2C_M%C3%A9xico%2C_2013-10-16%2C_DD_52.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Palacio_Postal%2C_M%C3%A9xico_D.F.%2C_M%C3%A9xico%2C_2013-10-16%2C_DD_54.JPG/960px-Palacio_Postal%2C_M%C3%A9xico_D.F.%2C_M%C3%A9xico%2C_2013-10-16%2C_DD_54.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Palacio_Postal%2C_M%C3%A9xico_D.F.%2C_M%C3%A9xico%2C_2013-10-16%2C_DD_59.JPG/960px-Palacio_Postal%2C_M%C3%A9xico_D.F.%2C_M%C3%A9xico%2C_2013-10-16%2C_DD_59.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Palacio_Postal%2C_M%C3%A9xico_D.F.%2C_M%C3%A9xico%2C_2013-10-16%2C_DD_65.JPG/960px-Palacio_Postal%2C_M%C3%A9xico_D.F.%2C_M%C3%A9xico%2C_2013-10-16%2C_DD_65.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓷砖之家": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Casa_de_Azulejos_3.jpg/960px-Casa_de_Azulejos_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/ff/Casa_de_Azulejos_in_1900_%28Mexico_City%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Casa_de_los_Azulejos%2C_M%C3%A9xico_D.F.%2C_M%C3%A9xico%2C_2014-10-13%2C_DD_46.JPG/960px-Casa_de_los_Azulejos%2C_M%C3%A9xico_D.F.%2C_M%C3%A9xico%2C_2014-10-13%2C_DD_46.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/72/Casa_de_los_Azulejos_1858_Reform_War.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/ec/Casa_de_los_Azulejos_1900.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "巴斯孔塞洛斯图书馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Biblioteca_Vasconcelos%2C_Ciudad_de_M%C3%A9xico%2C_M%C3%A9xico%2C_2015-07-20%2C_DD_04-06_HDR.JPG/960px-Biblioteca_Vasconcelos%2C_Ciudad_de_M%C3%A9xico%2C_M%C3%A9xico%2C_2015-07-20%2C_DD_04-06_HDR.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Biblioteca_Vasconcelos%2C_Ciudad_de_M%C3%A9xico%2C_M%C3%A9xico%2C_2015-07-20%2C_DD_19-20_HDR.JPG/960px-Biblioteca_Vasconcelos%2C_Ciudad_de_M%C3%A9xico%2C_M%C3%A9xico%2C_2015-07-20%2C_DD_19-20_HDR.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Biblioteca_Vasconcelos_e_Insignia.jpg/960px-Biblioteca_Vasconcelos_e_Insignia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Vicente_Fox_Official_Photo_2000_%28Cropped%29_%28b%29.jpg/960px-Vicente_Fox_Official_Photo_2000_%28Cropped%29_%28b%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "革命纪念碑观景台": [
  "https://upload.wikimedia.org/wikipedia/commons/6/6b/Construcci%C3%B3n_del_Palacio_Legislativo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Francisco_I_Madero_%28cropped%29.jpg/960px-Francisco_I_Madero_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/cb/General_PE_Calles_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/e6/L%C3%A1zaro.C%C3%A1rdenas.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Monumento_a_la_Revoluci%C3%B3n_Mexico.jpg/960px-Monumento_a_la_Revoluci%C3%B3n_Mexico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Abraham_%C3%81ngel_-_Portrait_of_Hugo_Tilghman_%28The_Tennis_Player%29_-_Google_Art_Project.jpg/960px-Abraham_%C3%81ngel_-_Portrait_of_Hugo_Tilghman_%28The_Tennis_Player%29_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Alonso_L%C3%B3pez_de_Herrera_-_The_Assumption_of_the_Virgin_-_Google_Art_Project.jpg/960px-Alonso_L%C3%B3pez_de_Herrera_-_The_Assumption_of_the_Virgin_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Andr%C3%A9s_de_Concha_-_Saint_Cecilia_-_Google_Art_Project.jpg/960px-Andr%C3%A9s_de_Concha_-_Saint_Cecilia_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Baltasar_de_Echave_Orio_-_Portrait_of_a_Lady_-_Google_Art_Project.jpg/960px-Baltasar_de_Echave_Orio_-_Portrait_of_a_Lady_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Crist%C3%B3bal_de_Villalpando_-_The_Betrothal_of_the_Virgin_to_Saint_Joseph_-_Google_Art_Project.jpg/960px-Crist%C3%B3bal_de_Villalpando_-_The_Betrothal_of_the_Virgin_to_Saint_Joseph_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "胡麦克斯博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/DJI_0040-HDR_cropped.jpg/960px-DJI_0040-HDR_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿纳瓦卡依博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Altar_de_arte_prehisp%C3%A1nico_y_mosaicos_en_plaf%C3%B3n_Planta_Baja.jpg/960px-Altar_de_arte_prehisp%C3%A1nico_y_mosaicos_en_plaf%C3%B3n_Planta_Baja.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Anahuacalli3.JPG/960px-Anahuacalli3.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Anahuacalli_Terraza.jpg/960px-Anahuacalli_Terraza.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Biblioteca_Sapo-Rana.jpg/960px-Biblioteca_Sapo-Rana.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/CeramicBearer2Anahuacalli.JPG/960px-CeramicBearer2Anahuacalli.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "三文化广场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/15-07-20-Plaza-de-las-tres-Culturas-RalfR-N3S_9297.jpg/960px-15-07-20-Plaza-de-las-tres-Culturas-RalfR-N3S_9297.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/15-07-20-Plaza-de-las-tres-Culturas-RalfR-N3S_9336.jpg/960px-15-07-20-Plaza-de-las-tres-Culturas-RalfR-N3S_9336.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "记忆与宽容博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Museo_Memoria_y_Tolerancia_2.jpg/960px-Museo_Memoria_y_Tolerancia_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "儿童职业体验城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Cocina_en_Kidzania.jpg/960px-Cocina_en_Kidzania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Edificio_de_rappel_en_Kidzania.jpg/960px-Edificio_de_rappel_en_Kidzania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Fruit_Orchad02.jpg/960px-Fruit_Orchad02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Hospital01.jpg/960px-Hospital01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Kidzania.JPG/960px-Kidzania.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "墨西哥六旗乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Batman_The_Ride_and_Superman_el_%C3%9Altimo_Escape.jpg/960px-Batman_The_Ride_and_Superman_el_%C3%9Altimo_Escape.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Six_Flags_M%C3%A9xico_-_Wonder_Woman_and_Batmobile.jpg/960px-Six_Flags_M%C3%A9xico_-_Wonder_Woman_and_Batmobile.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Six_Flags_M%C3%A9xico_-_panoramio.jpg/960px-Six_Flags_M%C3%A9xico_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Viva_World%27s_Largest_Pinata.jpg/960px-Viva_World%27s_Largest_Pinata.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Vuelo_Alpino_-_Six_Flags_Mexico.jpg/960px-Vuelo_Alpino_-_Six_Flags_Mexico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "查普尔特佩克缆车": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Cableb%C3%BAs_Campos_Revoluci%C3%B3n_%282026%29_8.jpg/960px-Cableb%C3%BAs_Campos_Revoluci%C3%B3n_%282026%29_8.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Cableb%C3%BAs_Constituci%C3%B3n_de_1917.jpg/960px-Cableb%C3%BAs_Constituci%C3%B3n_de_1917.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Cableb%C3%BAs_Constituci%C3%B3n_de_1917_%28logo%29.jpg/960px-Cableb%C3%BAs_Constituci%C3%B3n_de_1917_%28logo%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Cableb%C3%BAs_Cuautepec_%282026%29_3.jpg/960px-Cableb%C3%BAs_Cuautepec_%282026%29_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Cableb%C3%BAs_La_Pastora_%282026%29_8.jpg/960px-Cableb%C3%BAs_La_Pastora_%282026%29_8.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗塞塔面包店与 El Moro 吉事果": [],
 "罗马市场美食广场": [
  "https://upload.wikimedia.org/wikipedia/commons/4/41/Mercado_Roma_at_night.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Mercado_Roma.JPG/960px-Mercado_Roma.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Mercado_Roma_por_fuera.jpg/960px-Mercado_Roma_por_fuera.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Mercado_Roma_Biergarten.jpg/960px-Mercado_Roma_Biergarten.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Churro%2C_pan_de_dulce_t%C3%ADpico_de_M%C3%A9xico_Mercado_Roma.jpg/960px-Churro%2C_pan_de_dulce_t%C3%ADpico_de_M%C3%A9xico_Mercado_Roma.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "金字塔洞穴餐厅": [],
 "乔卢拉小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/01_Capilla_Real.JPG/960px-01_Capilla_Real.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/ChurchSnGabrielCholula.JPG/960px-ChurchSnGabrielCholula.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/MainPlazaCholula.JPG/960px-MainPlazaCholula.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "普埃布拉之星摩天轮": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Estrella_de_Puebla_y_Letrero.jpg/960px-Estrella_de_Puebla_y_Letrero.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Inauguraci%C3%B3n_de_la_Estrella_de_Puebla.JPG/960px-Inauguraci%C3%B3n_de_la_Estrella_de_Puebla.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "塔拉韦拉陶瓷作坊": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/FacadeUriartePuebla.JPG/960px-FacadeUriartePuebla.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Biblioteca_Palafoxiana%2C_exterior.JPG/960px-Biblioteca_Palafoxiana%2C_exterior.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Capilla_del_Rosario_07.jpg/960px-Capilla_del_Rosario_07.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/DiaplayRoomUriarte.JPG/960px-DiaplayRoomUriarte.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/FountainPlateChautla.JPG/960px-FountainPlateChautla.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "科尔特斯山口": [
  "https://upload.wikimedia.org/wikipedia/commons/c/c5/Volcanes_DF.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "特波斯特兰周末集市": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Calle_del_mercado_de_Tepoztl%C3%A1n_-_panoramio.jpg/960px-Calle_del_mercado_de_Tepoztl%C3%A1n_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Caldo_de_res_%28Tepoztl%C3%A1n%29.jpg/960px-Caldo_de_res_%28Tepoztl%C3%A1n%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/El_mercado_de_Tepoztlan.jpg/960px-El_mercado_de_Tepoztlan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Mercado_de_Tepoztl%C3%A1n.jpg/960px-Mercado_de_Tepoztl%C3%A1n.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Escudo_de_Tepoztl%C3%A1n_en_el_centro.jpg/960px-Escudo_de_Tepoztl%C3%A1n_en_el_centro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帕丘卡纪念钟楼": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Pachuca_overview_1.jpg/960px-Pachuca_overview_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "迭戈·里维拉故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Casa_Museo_Diego_Rivera%2C_Guanajuato_Capital%2C_Guanajuato.jpg/960px-Casa_Museo_Diego_Rivera%2C_Guanajuato_Capital%2C_Guanajuato.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Museo_Casa_Diego_Rivera%2C_Guanajuato_Capital%2C_Guanajuato.jpg/960px-Museo_Casa_Diego_Rivera%2C_Guanajuato_Capital%2C_Guanajuato.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Museo_Casa_Diego_Rivera._Gto._Julio_2012.JPG/960px-Museo_Casa_Diego_Rivera._Gto._Julio_2012.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/8c/Fachada_de_la_Casa-Museo_Diego_Rivera_en_Guanajuato.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Fuente_en_la_casa_Museo_de_Diego_Rivera.JPG/960px-Fuente_en_la_casa_Museo_de_Diego_Rivera.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣米格尔手工艺市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Mercado_de_artesan%C3%ADas_de_San_Miguel_de_Allende.JPG/960px-Mercado_de_artesan%C3%ADas_de_San_Miguel_de_Allende.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Vendor_in_Craft_Market_-_San_Miguel_de_Allende_-_Mexico_-_02_%2838352786865%29.jpg/960px-Vendor_in_Craft_Market_-_San_Miguel_de_Allende_-_Mexico_-_02_%2838352786865%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/5f/Artesan%C3%ADa_San_Miguel_de_Allende.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/San_Miguel_de_Allende_Arte-0083.jpg/960px-San_Miguel_de_Allende_Arte-0083.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/CraftsMktAllende.JPG/960px-CraftsMktAllende.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣女峡谷遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Ca%C3%B1ada_de_La_Virgen_Complex_A_01.jpg/960px-Ca%C3%B1ada_de_La_Virgen_Complex_A_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Ca%C3%B1ada_de_La_Virgen_Complex_B.jpg/960px-Ca%C3%B1ada_de_La_Virgen_Complex_B.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Ca%C3%B1ada_de_La_Virgen_Complexes_D_and_A.jpg/960px-Ca%C3%B1ada_de_La_Virgen_Complexes_D_and_A.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Pir%C3%A1mide%2C_ca%C3%B1ada_de_la_virgen.JPG/960px-Pir%C3%A1mide%2C_ca%C3%B1ada_de_la_virgen.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波索斯矿镇": [],
 "老矿瀑布": [],
 "德戈利亚多剧院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Guadalajara%2C_Jalisco%2C_M%C3%A9xico_23.0.jpg/960px-Guadalajara%2C_Jalisco%2C_M%C3%A9xico_23.0.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Guadalajara%2C_Jalisco%2C_M%C3%A9xico_27.0.jpg/960px-Guadalajara%2C_Jalisco%2C_M%C3%A9xico_27.0.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Teatro_Degollado_Guadalajara.JPG/960px-Teatro_Degollado_Guadalajara.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "托纳拉集市": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Cristacolor48.JPG/960px-Cristacolor48.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/MuseoNacionalCeramicaTonala19.JPG/960px-MuseoNacionalCeramicaTonala19.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/ParishSantiagoApostolTonala03.JPG/960px-ParishSantiagoApostolTonala03.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Plaza_Cihuapilli_Tonala_02.JPG/960px-Plaza_Cihuapilli_Tonala_02.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/PotterydishesTonala.JPG/960px-PotterydishesTonala.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "库阿莱岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Puerto_Vallarta%2C_Jalisco%2C_2025_-_413.jpg/960px-Puerto_Vallarta%2C_Jalisco%2C_2025_-_413.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Puerto_Vallarta%2C_Jalisco%2C_2025_-_414.jpg/960px-Puerto_Vallarta%2C_Jalisco%2C_2025_-_414.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Isla_Cuale.jpg/960px-Isla_Cuale.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Puerto_Vallarta%2C_MX_%282023%29_-_065.jpg/960px-Puerto_Vallarta%2C_MX_%282023%29_-_065.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/March_2023_in_Puerto_Vallarta%2C_Jalisco_-_164.jpg/960px-March_2023_in_Puerto_Vallarta%2C_Jalisco_-_164.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "十字架观景台": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Mirador_de_la_Cruz_from_afar.jpg/960px-Mirador_de_la_Cruz_from_afar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/P._Vallarta%2C_Jalisco%2C_Mexico_%282021%29_-_017.jpg/960px-P._Vallarta%2C_Jalisco%2C_Mexico_%282021%29_-_017.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/PV%2C_Jalisco%2C_Mexico_%282021%29_-_992.jpg/960px-PV%2C_Jalisco%2C_Mexico_%282021%29_-_992.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/PV%2C_Jalisco%2C_Mexico_%282021%29_-_996.jpg/960px-PV%2C_Jalisco%2C_Mexico_%282021%29_-_996.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/P._Vallarta%2C_Jalisco%2C_Mexico_%282021%29_-_011.jpg/960px-P._Vallarta%2C_Jalisco%2C_Mexico_%282021%29_-_011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "海盗船": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Marigalante_en_PTO_Vallarta_%283%29.jpg/960px-Marigalante_en_PTO_Vallarta_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Marigalante_en_PTO_Vallarta_%282%29.jpg/960px-Marigalante_en_PTO_Vallarta_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Marigalante_en_PTO_Vallarta_%285%29.jpg/960px-Marigalante_en_PTO_Vallarta_%285%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Marigalante_en_PTO_Vallarta_%281%29.jpg/960px-Marigalante_en_PTO_Vallarta_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Marigalante_y_crucero_en_PTO_Vallarta_%281%29.jpg/960px-Marigalante_y_crucero_en_PTO_Vallarta_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "丛林溜索": [],
 "拉斯阿尼马斯海岸步道": [],
 "圣潘乔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Playa_de_San_Francisco.jpg/960px-Playa_de_San_Francisco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/e1/SP_Banner.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/3/3e/San_Pancho_Beach.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "特拉科卢拉周日大集": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/AltarAreaSrTlacolula.JPG/960px-AltarAreaSrTlacolula.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/EtchingRockYagul.JPG/960px-EtchingRockYagul.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Facade1ChurchTlacolula.JPG/960px-Facade1ChurchTlacolula.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/FacadeLaTradicion.JPG/960px-FacadeLaTradicion.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/FruitsVeggiesTlacolula.JPG/960px-FruitsVeggiesTlacolula.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓦哈卡中心广场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Oaxaca_de_Ju%C3%A1rez%2C_Z%C3%B3calo_2.jpg/960px-Oaxaca_de_Ju%C3%A1rez%2C_Z%C3%B3calo_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Oaxaca_de_Ju%C3%A1rez%2C_Z%C3%B3calo_1.jpg/960px-Oaxaca_de_Ju%C3%A1rez%2C_Z%C3%B3calo_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Quiosco_en_el_z%C3%B3calo_de_Oaxaca_de_Ju%C3%A1rez.jpg/960px-Quiosco_en_el_z%C3%B3calo_de_Oaxaca_de_Ju%C3%A1rez.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/KioscoCentral-Oaxaca_de_Ju%C3%A1rez-Oaxaca-Mexico.jpg/960px-KioscoCentral-Oaxaca_de_Ju%C3%A1rez-Oaxaca-Mexico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Z%C3%B3calo-Oaxaca-Mayo2008.jpg/960px-Z%C3%B3calo-Oaxaca-Mayo2008.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纺织博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Museo_Textil_de_Oaxaca_%28MTO%29.jpg/960px-Museo_Textil_de_Oaxaca_%28MTO%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Museo_Textil_de_Oaxaca_-_Textile_Museum_of_Oaxaca.jpg/960px-Museo_Textil_de_Oaxaca_-_Textile_Museum_of_Oaxaca.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Facha_del_Museo_Textil_de_Oaxaca%2C_2026.jpg/960px-Facha_del_Museo_Textil_de_Oaxaca%2C_2026.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Patio_interior_del_Museo_Textil_de_Oaxaca%2C_2026_01.jpg/960px-Patio_interior_del_Museo_Textil_de_Oaxaca%2C_2026_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Textile_Museum_of_Oaxaca.jpg/960px-Textile_Museum_of_Oaxaca.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "亚古尔遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/OverviewPalaceSixYagul03.jpg/960px-OverviewPalaceSixYagul03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/PatioEPalace6Yagul02.jpg/960px-PatioEPalace6Yagul02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/TripletombYagul01.jpg/960px-TripletombYagul01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/YagulBallCourt.jpg/960px-YagulBallCourt.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Zona_Arqueol%C3%B3gica_de_Yagul.jpg/960px-Zona_Arqueol%C3%B3gica_de_Yagul.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣阿古斯蒂尼约海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Church_-_San_Agustinillo_-_Oaxaca_-_Mexico_%2815595329435%29.jpg/960px-Church_-_San_Agustinillo_-_Oaxaca_-_Mexico_%2815595329435%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Mazunte_-_panoramio.jpg/960px-Mazunte_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/MuralSanAgustinilloPochutla.JPG/960px-MuralSanAgustinilloPochutla.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/MazSAgustinilo.JPG/960px-MazSAgustinilo.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "查卡瓦潟湖": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Instituto_Nacional_de_Ecologia_Chacahua.jpg/960px-Instituto_Nacional_de_Ecologia_Chacahua.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "魔法瀑布": [],
 "弗洛拉农场": [],
 "野峡谷探险公园": [],
 "特科洛特海滩": [
  "https://upload.wikimedia.org/wikipedia/commons/e/e9/Playa_el_tecolote%2C_la_paz%2C_b.c.s._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Playa_Tecolote_2.jpg/960px-Playa_Tecolote_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Playa_Tecolote_1.jpg/960px-Playa_Tecolote_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Playa_Tecolote_3.jpg/960px-Playa_Tecolote_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Tecolote_Sunset_3_%284873662949%29.jpg/960px-Tecolote_Sunset_3_%284873662949%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鲸鱼与海洋科学博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Museo_de_la_ballena_y_ciencias_del_mar.jpg/960px-Museo_de_la_ballena_y_ciencias_del_mar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Museo_de_la_ballena_y_ciencias_del_mar_02.jpg/960px-Museo_de_la_ballena_y_ciencias_del_mar_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Museo_de_la_ballena_y_ciencias_del_mar_03.jpg/960px-Museo_de_la_ballena_y_ciencias_del_mar_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃尔特里温福": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Chimney_%283350023051%29.jpg/960px-Chimney_%283350023051%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/El_Triunfo%2C_Baja_California_Sur.jpg/960px-El_Triunfo%2C_Baja_California_Sur.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/El_Triunfo%2C_South_Baja_California_%285761729379%29.jpg/960px-El_Triunfo%2C_South_Baja_California_%285761729379%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/El_Triunfo-14.jpg/960px-El_Triunfo-14.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/El_Triunfo-15.jpg/960px-El_Triunfo-15.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康塞普西翁湾": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Playa_Santispac_-_Bah%C3%ADa_Concepci%C3%B3n_-_180_pano.jpg/960px-Playa_Santispac_-_Bah%C3%ADa_Concepci%C3%B3n_-_180_pano.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "主教山观景台": [
  "https://upload.wikimedia.org/wikipedia/commons/0/04/Monterrey%2C_Nuevo_Le%C3%B3n.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "瓦斯特卡峡谷公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Monta%C3%B1a_en_el_Parque_la_huasteca.jpg/960px-Monta%C3%B1a_en_el_Parque_la_huasteca.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Pan_de_la_Huasteca_05.jpg/960px-Pan_de_la_Huasteca_05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Pan_de_la_Huasteca_01.jpg/960px-Pan_de_la_Huasteca_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Pan_de_la_Huasteca_03.jpg/960px-Pan_de_la_Huasteca_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Pan_de_la_Huasteca_02.jpg/960px-Pan_de_la_Huasteca_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "上帝之名溶洞": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Exterior_de_las_grutas_Nombre_de_Dios.jpg/960px-Exterior_de_las_grutas_Nombre_de_Dios.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/GRUTAS_SALA_4F.jpg/960px-GRUTAS_SALA_4F.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Coraz%C3%B3n_de_la_gruta.jpg/960px-Coraz%C3%B3n_de_la_gruta.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/El_tarro_de_cerveza.jpg/960px-El_tarro_de_cerveza.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃伊潘特拉瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/El_Salto_en_Catemaco.JPG/960px-El_Salto_en_Catemaco.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "希科与特索洛瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Xico.jpg/960px-Xico.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈尔科穆尔科漂流": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Arboles_al_lado_del_rio.jpg/960px-Arboles_al_lado_del_rio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Arco_en_Jalcomulco.jpg/960px-Arco_en_Jalcomulco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Bridge_over_Rio_de_los_Pescados_%28R%C3%ADo_Antigua%29%2C_Jalcomulco.jpg/960px-Bridge_over_Rio_de_los_Pescados_%28R%C3%ADo_Antigua%29%2C_Jalcomulco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Jalcomulco_town_centre.jpg/960px-Jalcomulco_town_centre.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Puente_en_Jalcomulco.jpg/960px-Puente_en_Jalcomulco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "森波阿拉遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Zempoala-06.jpg/960px-Zempoala-06.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "莫雷利亚糖果博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Chicas_trabajando_en_el_Museo_del_dulce.jpg/960px-Chicas_trabajando_en_el_Museo_del_dulce.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/El_ate.jpg/960px-El_ate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Cocina_tradicional_mexicana.jpg/960px-Cocina_tradicional_mexicana.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ]
};
