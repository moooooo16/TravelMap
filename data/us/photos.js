// Written by tools/enrich.mjs: delete a line to have it asked again.
const PHOTOS = {
 "自由女神像": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Liberty_Island_photo_Don_Ramey_Logan.jpg/960px-Liberty_Island_photo_Don_Ramey_Logan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/2014-09-15_16-14-55_lion-belfort.jpg/960px-2014-09-15_16-14-55_lion-belfort.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/51/ArmAndTorchStatueOfLibertyMadisonSquareParkNewYork1876to1882_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Black_Tom_Island_from_Liberty_Island_June_2024.jpg/960px-Black_Tom_Island_from_Liberty_Island_June_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/CIRCLE_LINE_FERRY_CARRIES_TOURISTS_TO_STATUE_OF_LIBERTY_IN_UPPER_NEW_YORK_BAY_-_NARA_-_547838.jpg/960px-CIRCLE_LINE_FERRY_CARRIES_TOURISTS_TO_STATUE_OF_LIBERTY_IN_UPPER_NEW_YORK_BAY_-_NARA_-_547838.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃利斯岛": [
  "https://upload.wikimedia.org/wikipedia/commons/3/38/%28German_stowaway.%29_%283110164364%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/%28Inspection_room%2C_Ellis_Island%2C_New_York%2C_N.Y.%29_%28LOC%29.jpg/960px-%28Inspection_room%2C_Ellis_Island%2C_New_York%2C_N.Y.%29_%28LOC%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/%28King1893NYC%29_pg087_ELLIS-ISLAND_IMMIGRANT_STATION.jpg/960px-%28King1893NYC%29_pg087_ELLIS-ISLAND_IMMIGRANT_STATION.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Aerial_view_of_Ellis_Island%2C_Jersey_City%2C_New_Jersey_LCCN2011635626_-_cropped_balance.jpg/960px-Aerial_view_of_Ellis_Island%2C_Jersey_City%2C_New_Jersey_LCCN2011635626_-_cropped_balance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Albanian_woman_at_Ellis_Island_1905.jpg/960px-Albanian_woman_at_Ellis_Island_1905.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "总督岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/A628%2C_Hospital%2C_Governors_Island%2C_New_York_City%2C_July_2019.jpg/960px-A628%2C_Hospital%2C_Governors_Island%2C_New_York_City%2C_July_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/A630%2C_Colonels_Row%2C_Governors_Island%2C_New_York_City%2C_July_2019.jpg/960px-A630%2C_Colonels_Row%2C_Governors_Island%2C_New_York_City%2C_July_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/A633%2C_house_in_Nolan_Park%2C_Governors_Island%2C_New_York_City%2C_July_2019.jpg/960px-A633%2C_house_in_Nolan_Park%2C_Governors_Island%2C_New_York_City%2C_July_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/A634%2C_Lower_Manhattan_from_summit_of_Outlook_Hill%2C_Governors_Island%2C_New_York_City%2C_July_2019.jpg/960px-A634%2C_Lower_Manhattan_from_summit_of_Outlook_Hill%2C_Governors_Island%2C_New_York_City%2C_July_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Admiral%27s_House.jpg/960px-Admiral%27s_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "炮台公园": [
  "https://upload.wikimedia.org/wikipedia/en/4/42/Battery_Park_2012_05_04_0186.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/%28King1893NYC%29_pg725_BATTERY_PARK%2C_ELEVATED_RAILROADS_AT_SOUTH_AND_STATEN_ISLAND_FERRIES%2C_AND_BARGE_OFFICE.jpg/960px-%28King1893NYC%29_pg725_BATTERY_PARK%2C_ELEVATED_RAILROADS_AT_SOUTH_AND_STATEN_ISLAND_FERRIES%2C_AND_BARGE_OFFICE.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Battery_Park%2C_Manhattan_-_panoramio.jpg/960px-Battery_Park%2C_Manhattan_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Battery_Park.JPG/960px-Battery_Park.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c4/Battery_Park_002.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "史泰登岛渡轮": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Lower_Manhattan_from_Staten_Island_Ferry_Corrected_Jan_2006.jpg/960px-Lower_Manhattan_from_Staten_Island_Ferry_Corrected_Jan_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Staten_Island_Ferry_terminal.jpg/960px-Staten_Island_Ferry_terminal.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/69stpier5bbtjeh.JPG/960px-69stpier5bbtjeh.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Deck_of_gunboat_%22Hunchback%22_on_James_River%2C_Va_-_NARA_-_526207.jpg/960px-Deck_of_gunboat_%22Hunchback%22_on_James_River%2C_Va_-_NARA_-_526207.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Ferry_dongan_hills_1945.jpg/960px-Ferry_dongan_hills_1945.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约渡轮": [],
 "华尔街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/60_Wall_Street_building.jpg/960px-60_Wall_Street_building.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/1_Wall_Street.jpg/960px-1_Wall_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Block-House_and_City_Gate_%28foot_of_present_Wall_Street%29_1674_New_Amsterdam.jpg/960px-Block-House_and_City_Gate_%28foot_of_present_Wall_Street%29_1674_New_Amsterdam.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d4/Brooklyn_Museum_-_Wall_Street_Manhattan_-_George_Bradford_Brainerd.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/e1/Crowd_outside_nyse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "华尔街铜牛": [
  "https://upload.wikimedia.org/wikipedia/en/c/c9/Charging_Bull_statue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/5/57/Wall-Street-1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/8/87/Testicles_of_the_Charging_Bull_statue_in_New_York_City.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Bowling_Green_NYC_Feb_2020_13.jpg/960px-Bowling_Green_NYC_Feb_2020_13.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Charging_Bull_Covered.jpg/960px-Charging_Bull_Covered.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国立美洲印第安人博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/NMAI_NYC_diker_pavilion.JPG/960px-NMAI_NYC_diker_pavilion.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/NMAI_NYC_gallery_view.JPG/960px-NMAI_NYC_gallery_view.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/f8/NMAI_NYC_photo_gallery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/NMAI_NYC_rotunda.JPG/960px-NMAI_NYC_rotunda.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/NMAI_NYC_tipi_room.JPG/960px-NMAI_NYC_tipi_room.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "九一一纪念馆与博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/%22Never_Forget%22_tapestry_at_911_Memorial_in_NYC_IMG_5792.JPG/960px-%22Never_Forget%22_tapestry_at_911_Memorial_in_NYC_IMG_5792.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/11_Memorial_Museum_-_steel_beams_in_foundation.jpg/960px-11_Memorial_Museum_-_steel_beams_in_foundation.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/12.6.11BerryBerensonPanelN-76ByLuigiNovi4.jpg/960px-12.6.11BerryBerensonPanelN-76ByLuigiNovi4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/2016_9-11_Museum_tridents_closeup_of_top.jpg/960px-2016_9-11_Museum_tridents_closeup_of_top.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/9-11_Memorial_%288741055279%29.jpg/960px-9-11_Memorial_%288741055279%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "世贸一号观景台": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/174-photo_pano_of_NYC_%2832756674773%29.jpg/960px-174-photo_pano_of_NYC_%2832756674773%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/1WorldTradeCenterEntrance.jpg/960px-1WorldTradeCenterEntrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/911_memorial_-_panoramio_%281%29.jpg/960px-911_memorial_-_panoramio_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Festakt_zur_Neuer%C3%B6ffnung_des_Milit%C3%A4rhistorischen_Museums_der_Bundeswehr_-_Daniel_Libeskind.jpg/960px-Festakt_zur_Neuer%C3%B6ffnung_des_Milit%C3%A4rhistorischen_Museums_der_Bundeswehr_-_Daniel_Libeskind.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Freedomtower_oct2006.jpg/960px-Freedomtower_oct2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "世贸中心飞鸟车站": [],
 "布鲁克林大桥": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Currier_and_Ives_Brooklyn_Bridge2.jpg/960px-Currier_and_Ives_Brooklyn_Bridge2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/1883_Frank_Leslie%27s_Illustrated_Newspaper_Brooklyn_Bridge_New_York_City.jpg/960px-1883_Frank_Leslie%27s_Illustrated_Newspaper_Brooklyn_Bridge_New_York_City.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/1905_The_Spider%27s_Web%2C_Brooklyn_Bridge%2C_NY_City_A.jpg/960px-1905_The_Spider%27s_Web%2C_Brooklyn_Bridge%2C_NY_City_A.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/AmCyc_Caisson_-_Caisson_of_East_River_Bridge.jpg/960px-AmCyc_Caisson_-_Caisson_of_East_River_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Brainerd%2C_From_Bridge_Tower._1996.164.2-1425.jpg/960px-Brainerd%2C_From_Bridge_Tower._1996.164.2-1425.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "南街海港": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Ambrose_Lightship.jpg/960px-Ambrose_Lightship.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Fish_Market%2C_South_Street%2C_Manhattan_%28NYPL_b13668355-482702%29.jpg/960px-Fish_Market%2C_South_Street%2C_Manhattan_%28NYPL_b13668355-482702%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Fulton_Market_sun_jeh.jpg/960px-Fulton_Market_sun_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Lettie_G._Howard_ship.jpg/960px-Lettie_G._Howard_ship.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/New_York_2007_%2824978253876%29.jpg/960px-New_York_2007_%2824978253876%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "曼哈顿唐人街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/2024-05-20_13_32_04_View_west_along_East_Broadway_from_the_Manhattan_Bridge_in_Manhattan%2C_New_York_City%2C_New_York.jpg/960px-2024-05-20_13_32_04_View_west_along_East_Broadway_from_the_Manhattan_Bridge_in_Manhattan%2C_New_York_City%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/BaxterStreet.jpg/960px-BaxterStreet.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Chinatown%2C_NYC_%282014%29_-_11.JPG/960px-Chinatown%2C_NYC_%282014%29_-_11.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Chinatown_-_East_Broadway.jpg/960px-Chinatown_-_East_Broadway.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Chinatown_02_-_New_York_City.jpg/960px-Chinatown_02_-_New_York_City.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "移民公寓博物馆": [],
 "卡茨熟食店": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Corned_Beef_Sandwich.jpg/960px-Corned_Beef_Sandwich.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Early_morning_at_Katz%27s_delicatessen.jpg/960px-Early_morning_at_Katz%27s_delicatessen.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Harry_und_Sally_bei_Katz%27_Deli.JPG/960px-Harry_und_Sally_bei_Katz%27_Deli.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Katz%27s_Delicatessen_%2851623899326%29.jpg/960px-Katz%27s_Delicatessen_%2851623899326%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/f2/Katzs_salamis.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "苏豪区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/105_Mercer_Street.jpg/960px-105_Mercer_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/28_Greene_St%2C_New_York_City-L1002592.jpg/960px-28_Greene_St%2C_New_York_City-L1002592.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/428_Broadway.jpg/960px-428_Broadway.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/453-467_Broome_Street.jpg/960px-453-467_Broome_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Broome_St_6th_Av_td_%282018-11-07%29_14_-_Chelsea_HS.jpg/960px-Broome_St_6th_Av_td_%282018-11-07%29_14_-_Chelsea_HS.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约冰淇淋博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Museum_of_Ice_Cream%2C_Singapore.jpg/960px-Museum_of_Ice_Cream%2C_Singapore.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Museum_of_Ice_Cream.jpg/960px-Museum_of_Ice_Cream.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Scream%27s_Diner_at_Museum_of_Ice_Cream%2C_Singapore.jpg/960px-Scream%27s_Diner_at_Museum_of_Ice_Cream%2C_Singapore.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "格林威治村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Stonewall_Inn_5_pride_weekend_2016.jpg/960px-Stonewall_Inn_5_pride_weekend_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/396-397_West_Street.jpg/960px-396-397_West_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/453-461_Sixth_Avenue.jpg/960px-453-461_Sixth_Avenue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/6th_Pct_NYPD_jeh_crop.jpg/960px-6th_Pct_NYPD_jeh_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Blue_Note_Jazz_Club%2C_New_York_City.jpg/960px-Blue_Note_Jazz_Club%2C_New_York_City.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "华盛顿广场公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Central_Fountain_Wash_Square_Park_by_David_Shankbone.jpg/960px-Central_Fountain_Wash_Square_Park_by_David_Shankbone.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Closeup_washarch.jpg/960px-Closeup_washarch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Colin_Huggins_playing_piano_with_listeners.jpg/960px-Colin_Huggins_playing_piano_with_listeners.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/99/Final-jump.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Gabriel_Horn_%27Free_Your_Mind%27_Performance_Washington_Square_NYC.jpg/960px-Gabriel_Horn_%27Free_Your_Mind%27_Performance_Washington_Square_NYC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Martin_Scorsese-68749.jpg/960px-Martin_Scorsese-68749.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Alan_Greenspan_color_photo_portrait_%28cropped_2%29_%28b%29.jpg/960px-Alan_Greenspan_color_photo_portrait_%28cropped_2%29_%28b%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Albert_Gallatin_%28by_Gilbert_Stuart%29.jpg/960px-Albert_Gallatin_%28by_Gilbert_Stuart%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Alec_Baldwin_Taxi_Driver_Tribeca_Festival_2026-26.jpg/960px-Alec_Baldwin_Taxi_Driver_Tribeca_Festival_2026-26.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Bobst_Library_%2848072704803%29.jpg/960px-Bobst_Library_%2848072704803%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "高线公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/30th_St_10h_Av_td_%282018-08-16%29_05_-_High_Line_Spur.jpg/960px-30th_St_10h_Av_td_%282018-08-16%29_05_-_High_Line_Spur.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Chelsea_Market_IMG_9040.JPG/960px-Chelsea_Market_IMG_9040.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Gardiner_NY_Rail_Trail.jpg/960px-Gardiner_NY_Rail_Trail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/HiLine_W34_jeh.JPG/960px-HiLine_W34_jeh.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/High_Line_23_2015.jpg/960px-High_Line_23_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "惠特尼美术馆": [
  "https://upload.wikimedia.org/wikipedia/en/b/b9/Whitney_Museum_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Bellows_George_Dempsey_and_Firpo_1924.jpg/960px-Bellows_George_Dempsey_and_Firpo_1924.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/6f/Charles_Demuth_-_My_Egypt.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Charles_Sheeler%2C_River_Rouge_Plant%2C_1932_1_15_18_-whitneymuseum_%2839273167440%29.jpg/960px-Charles_Sheeler%2C_River_Rouge_Plant%2C_1932_1_15_18_-whitneymuseum_%2839273167440%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Decolonize_this_place_040519_whitney_museum_full_image.jpg/960px-Decolonize_this_place_040519_whitney_museum_full_image.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "小岛公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Amptheater_Little_Island_NYC.jpg/960px-Amptheater_Little_Island_NYC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/At_New_York%2C_USA_2017_268.jpg/960px-At_New_York%2C_USA_2017_268.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/At_New_York%2C_USA_2017_287.jpg/960px-At_New_York%2C_USA_2017_287.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Entrance_to_Little_Island.jpg/960px-Entrance_to_Little_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Governors_Island_from_One_World_Observatory_2017.jpg/960px-Governors_Island_from_One_World_Observatory_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "切尔西市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Chelsea_Local_Pearl_River_Mart_2017.jpg/960px-Chelsea_Local_Pearl_River_Mart_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/53/Chelsea_Market.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Chelsea_Market_%2849052085186%29.jpg/960px-Chelsea_Market_%2849052085186%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Chelsea_Market_IMG_9040.JPG/960px-Chelsea_Market_IMG_9040.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Chelsea_Market_entrance.jpg/960px-Chelsea_Market_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "熨斗大厦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Edificio_Fuller_%28Flatiron%29_en_2010_desde_el_Empire_State_crop_boxin.jpg/960px-Edificio_Fuller_%28Flatiron%29_en_2010_desde_el_Empire_State_crop_boxin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/49/Albert_Gleizes_Sur_le_Flat-iron_1916.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Colonel_Donovan_and_staff_of_165th_Infantry%2C_passing_under_the_Victory_Arch%2C_New_York_City.%2C_1919_-_NARA_-_533479.jpg/960px-Colonel_Donovan_and_staff_of_165th_Infantry%2C_passing_under_the_Victory_Arch%2C_New_York_City.%2C_1919_-_NARA_-_533479.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Flatiron_Art_Space.jpg/960px-Flatiron_Art_Space.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Flatiron_Building.JPG/960px-Flatiron_Building.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈德逊广场大松果": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/15_Hudson_Yards_June_2018.jpg/960px-15_Hudson_Yards_June_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/30_Hudson_Yards_2019.jpg/960px-30_Hudson_Yards_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/35_Hudson_Yards_June_2018.jpg/960px-35_Hudson_Yards_June_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/55_Hudson_Yards_June_2018.jpg/960px-55_Hudson_Yards_June_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/7_Extension_to_34th_St-Hudson_Yards_%2820795497833%29.jpg/960px-7_Extension_to_34th_St-Hudson_Yards_%2820795497833%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "Edge 观景台": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/15_Hudson_Yards_June_2018.jpg/960px-15_Hudson_Yards_June_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/30_Hudson_Yards_2019.jpg/960px-30_Hudson_Yards_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/30_Hudson_Yards_March_2017.jpg/960px-30_Hudson_Yards_March_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/35_Hudson_Yards_June_2018.jpg/960px-35_Hudson_Yards_June_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/55_Hudson_Yards_June_2018.jpg/960px-55_Hudson_Yards_June_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帝国大厦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Old_timer_structural_worker2.jpg/960px-Old_timer_structural_worker2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/f4/Bomber_Crashed_into_Empire_State_Building_1945.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/ESBandDowntown2015.jpg/960px-ESBandDowntown2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/EmpireStateBuilding20205thAvenueEntrance.jpg/960px-EmpireStateBuilding20205thAvenueEntrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/EmpireStateBuilding202080thFloorSouthEastCorner.jpg/960px-EmpireStateBuilding202080thFloorSouthEastCorner.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "麦迪逊广场花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Barclays_Center_western_side.jpg/960px-Barclays_Center_western_side.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/BillyJoelHydeP070723_%2857_of_112%29_%2853031688782%29_%28cropped%29.jpg/960px-BillyJoelHydeP070723_%2857_of_112%29_%2853031688782%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Citi_Field_and_Apple.JPG/960px-Citi_Field_and_Apple.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/83/EddieandBenoitWMXX.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Eric_Clapton_01May2015.jpg/960px-Eric_Clapton_01May2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "梅西百货旗舰店": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/56_West_14th_Street_Macy%27s.jpg/960px-56_West_14th_Street_Macy%27s.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/HeraldSquare-Oct14-1_%2830618130907%29.jpg/960px-HeraldSquare-Oct14-1_%2830618130907%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Macy%27s_Believe_2021.jpg/960px-Macy%27s_Believe_2021.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Macy%27s_Herald_Square%2C_Main_Entrance%2C_NYC_-_2023.jpg/960px-Macy%27s_Herald_Square%2C_Main_Entrance%2C_NYC_-_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Macy%27s_Herald_Square_LC-USZ62-123584_crop.jpg/960px-Macy%27s_Herald_Square_LC-USZ62-123584_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "摩根图书馆与博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Morgan_Library_%26_Museum%2C_New_York_2017_02.jpg/960px-Morgan_Library_%26_Museum%2C_New_York_2017_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/231_Madison_Avenue_-_Morgan_Library_%26_Museum_%2851878305458%29.jpg/960px-231_Madison_Avenue_-_Morgan_Library_%26_Museum_%2851878305458%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/92/231_Madison_Avenue_1855.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Detail_of_Rotunda_ceiling%2C_Morgan_Library_%26_Museum%2C_New_York_City.jpg/960px-Detail_of_Rotunda_ceiling%2C_Morgan_Library_%26_Museum%2C_New_York_City.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Detailed_Ceiling_of_Morgan_Library.JPG/960px-Detailed_Ceiling_of_Morgan_Library.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布莱恩特公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Aerial_photograph_of_Midtown_Manhattan_%26_Bryant_Park-2008%2C07.jpg/960px-Aerial_photograph_of_Midtown_Manhattan_%26_Bryant_Park-2008%2C07.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/At_New_York%2C_USA_2017_086.jpg/960px-At_New_York%2C_USA_2017_086.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/At_New_York%2C_USA_2017_092_%28cropped%29.jpg/960px-At_New_York%2C_USA_2017_092_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/BRYANT_PARK%2C_BEHIND_THE_MAIN_BRANCH_OF_THE_NEW_YORK_PUBLIC_LIBRARY_IN_MIDTOWN_MANHATTAN._TEND_HOUSES_THE_PARK%27S..._-_NARA_-_551772.jpg/960px-BRYANT_PARK%2C_BEHIND_THE_MAIN_BRANCH_OF_THE_NEW_YORK_PUBLIC_LIBRARY_IN_MIDTOWN_MANHATTAN._TEND_HOUSES_THE_PARK%27S..._-_NARA_-_551772.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Aerial_photograph_of_Midtown_Manhattan_%26_Bryant_Park-2008%2C07.jpg/960px-Aerial_photograph_of_Midtown_Manhattan_%26_Bryant_Park-2008%2C07.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约公共图书馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/New_York_Public_Library_1908c.jpg/960px-New_York_Public_Library_1908c.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/NYC_Public_Library_Research_Room_Jan_2006.jpg/960px-NYC_Public_Library_Research_Room_Jan_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Astor_Hall%2C_New_York_Public_Library.jpg/960px-Astor_Hall%2C_New_York_Public_Library.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/At_New_York%2C_USA_2017_087.jpg/960px-At_New_York%2C_USA_2017_087.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Bill_Blass_Room_-_N.Y._Public_Library_-_Schwarzman_Bldg..jpg/960px-Bill_Blass_Room_-_N.Y._Public_Library_-_Schwarzman_Bldg..jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约中央车站": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/100Years_5900_%288435665301%29.jpg/960px-100Years_5900_%288435665301%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巅峰观景台": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Image-Grand_central_Station_Outside_Night_2.jpg/960px-Image-Grand_central_Station_Outside_Night_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/3/3c/One_Vanderbilt_facade.jpg/960px-One_Vanderbilt_facade.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/1_Vanderbilt_2018_Aug_jeh.jpg/960px-1_Vanderbilt_2018_Aug_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/2019_2_11_one_Vanderbilt_under_construction.jpg/960px-2019_2_11_one_Vanderbilt_under_construction.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/2022-0402-NYC-Summit_One_Vanderbilt-01.jpg/960px-2022-0402-NYC-Summit_One_Vanderbilt-01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "克莱斯勒大厦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Image-Grand_central_Station_Outside_Night_2.jpg/960px-Image-Grand_central_Station_Outside_Night_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Chrysler_Building_%281%29.jpg/960px-Chrysler_Building_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Chrysler_Building_2005_4.jpg/960px-Chrysler_Building_2005_4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Chrysler_Building_Lobby_2.jpg/960px-Chrysler_Building_Lobby_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Chrysler_Building_Midtown_Manhattan_New_York_City_1932.jpg/960px-Chrysler_Building_Midtown_Manhattan_New_York_City_1932.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "联合国总部": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/The_Blue_Marble%2C_AS17-148-22727.jpg/960px-The_Blue_Marble%2C_AS17-148-22727.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Dag_Hammarskjold_outside_the_UN_building.jpg/960px-Dag_Hammarskjold_outside_the_UN_building.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Dag_Hammarskj%C3%B6ld_Library_0856.JPG/960px-Dag_Hammarskj%C3%B6ld_Library_0856.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/a1/Japanese_Peace_Bell_of_United_Nations.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Midtown_Manhattan_Skyline_004_%28cropped%29.jpg/960px-Midtown_Manhattan_Skyline_004_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "时代广场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/0480New_York_City_Madame_Tussauds_crop.jpg/960px-0480New_York_City_Madame_Tussauds_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/1_times_square_night_2013.jpg/960px-1_times_square_night_2013.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/2026-12-01_Times-Square-World-AIDS-Day_Jakwaka-22.jpg/960px-2026-12-01_Times-Square-World-AIDS-Day_Jakwaka-22.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/42nd_Street_in_New_York.jpg/960px-42nd_Street_in_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Camel_Cigaretts_Sign_--_Times_Square_1965.jpg/960px-Camel_Cigaretts_Sign_--_Times_Square_1965.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "百老汇音乐剧": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Broadway_theatres_1920.jpg/960px-Broadway_theatres_1920.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Crookfinale.jpg/960px-Crookfinale.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b9/Give_My_Regards_to_Broadway.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/JudgeMagazine21Feb1925.jpg/960px-JudgeMagazine21Feb1925.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/5b/Park_Theatre_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "纽约随上随下观光巴士": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Big_taxi_tours_New_York_City.JPG/960px-Big_taxi_tours_New_York_City.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Ankai_HFF6110GS-1_Double_Deck_Bus_front_3.17.18.jpg/960px-Ankai_HFF6110GS-1_Double_Deck_Bus_front_3.17.18.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Snowstorm_on_Fifth_Avenue%2C_New_York_City%2C_October_2011_%286334927245%29.jpg/960px-Snowstorm_on_Fifth_Avenue%2C_New_York_City%2C_October_2011_%286334927245%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/WTM3_PAT_M_IN_NYC_0055.jpg/960px-WTM3_PAT_M_IN_NYC_0055.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "洛克菲勒中心": [
  "https://upload.wikimedia.org/wikipedia/en/c/c6/Isamu_Noguchi_statue_Rockefeller_Ctr.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Rockefeller_Center%2C_December_1933.jpg/960px-Rockefeller_Center%2C_December_1933.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/NYC_Top_of_the_Rock_Pano.jpg/960px-NYC_Top_of_the_Rock_Pano.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/GE_Building_by_David_Shankbone.JPG/960px-GE_Building_by_David_Shankbone.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Lunch_atop_a_Skyscraper_-_Charles_Clyde_Ebbets.jpg/960px-Lunch_atop_a_Skyscraper_-_Charles_Clyde_Ebbets.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "峭石之巅观景台": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Rockefeller_Center%2C_December_1933.jpg/960px-Rockefeller_Center%2C_December_1933.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/NYC_Top_of_the_Rock_Pano.jpg/960px-NYC_Top_of_the_Rock_Pano.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/GE_Building_by_David_Shankbone.JPG/960px-GE_Building_by_David_Shankbone.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Lunch_atop_a_Skyscraper_-_Charles_Clyde_Ebbets.jpg/960px-Lunch_atop_a_Skyscraper_-_Charles_Clyde_Ebbets.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/1935-03-03_Roof_of_the_RCA_Building%2C_Rockefeller_Center_1.jpg/960px-1935-03-03_Roof_of_the_RCA_Building%2C_Rockefeller_Center_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "无线电城音乐厅": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/50th_St_6th_Av_td_03_-_Radio_City.jpg/960px-50th_St_6th_Av_td_03_-_Radio_City.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/International_Music_Hall%2C_Radio_City%2C_New_York%2C_New_York._LOC_gsc.5a02032.jpg/960px-International_Music_Hall%2C_Radio_City%2C_New_York%2C_New_York._LOC_gsc.5a02032.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/17/Lobby_statue_2_RCMH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Lobby_statue_RCMH.jpg/960px-Lobby_statue_RCMH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣帕特里克大教堂": [
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/046CupolaSPietro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/2016_St._Patrick%27s_Cathedral_-_Manhattan_07.JPG/960px-2016_St._Patrick%27s_Cathedral_-_Manhattan_07.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/500_PATRICK_V_5537_best.jpg/960px-500_PATRICK_V_5537_best.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Detail_of_the_facade_of_St_Patrick%27s_Cathedral_in_New_York_City.JPG/960px-Detail_of_the_facade_of_St_Patrick%27s_Cathedral_in_New_York_City.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Facade_of_Saint_Patrick%27s_by_David_Shankbone.jpg/960px-Facade_of_Saint_Patrick%27s_by_David_Shankbone.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约现代艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/4/4c/Les_Demoiselles_d%27Avignon.jpg/960px-Les_Demoiselles_d%27Avignon.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/1/1b/De_Chirico%27s_Love_Song.jpg/960px-De_Chirico%27s_Love_Song.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/d/d1/Picasso_three_musicians_moma_2006.jpg/960px-Picasso_three_musicians_moma_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/e/e7/Chagall_IandTheVillage.jpg/960px-Chagall_IandTheVillage.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/VanGogh-starry_night_ballance1.jpg/960px-VanGogh-starry_night_ballance1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "第五大道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/GE_Building_by_David_Shankbone.JPG/960px-GE_Building_by_David_Shankbone.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Harry_F_Sinclair_House_9730.JPG/960px-Harry_F_Sinclair_House_9730.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Edificio_Fuller_%28Flatiron%29_en_2010_desde_el_Empire_State_crop_boxin.jpg/960px-Edificio_Fuller_%28Flatiron%29_en_2010_desde_el_Empire_State_crop_boxin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/%28King1893NYC%29_pg319_BIRD%27S-EYE_VIEW_OF_FIFTH_AVENUE%3B_NORTH_OF_51ST_STREET.jpg/960px-%28King1893NYC%29_pg319_BIRD%27S-EYE_VIEW_OF_FIFTH_AVENUE%3B_NORTH_OF_51ST_STREET.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/1009_Fifth_Avenue_004_crop.JPG/960px-1009_Fifth_Avenue_004_crop.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "无畏号海空航天博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Intrepid_Museum_%2849052290092%29.jpg/960px-Intrepid_Museum_%2849052290092%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/A635%2C_USS_Intrepid_at_night%2C_Pier_86_at_46th_Street%2C_Manhattan%2C_July_2019.jpg/960px-A635%2C_USS_Intrepid_at_night%2C_Pier_86_at_46th_Street%2C_Manhattan%2C_July_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Entreprise_spaceship_museum.jpg/960px-Entreprise_spaceship_museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Harrier_intrepid.jpg/960px-Harrier_intrepid.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "曼哈顿环岛游船": [
  "https://upload.wikimedia.org/wikipedia/en/3/3c/Circle_Line_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/CIRCLE_LINE_FERRY_CARRIES_TOURISTS_TO_STATUE_OF_LIBERTY_IN_UPPER_NEW_YORK_BAY_-_NARA_-_547838.jpg/960px-CIRCLE_LINE_FERRY_CARRIES_TOURISTS_TO_STATUE_OF_LIBERTY_IN_UPPER_NEW_YORK_BAY_-_NARA_-_547838.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Circle_Line_XI.jpg/960px-Circle_Line_XI.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Circleline-fireworks.jpg/960px-Circleline-fireworks.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Hamilton_Br_Circle_Line_boat_jeh.JPG/960px-Hamilton_Br_Circle_Line_boat_jeh.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗斯福岛缆车": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Roosevelt_Island_tramcar_2010.jpg/960px-Roosevelt_Island_tramcar_2010.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/New_Roosevelt_tram_fr_QBB_jeh.jpg/960px-New_Roosevelt_tram_fr_QBB_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/New_York_City%2C_1_Aug_08_%282724404065%29.jpg/960px-New_York_City%2C_1_Aug_08_%282724404065%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/RI_tramhouse_empty_jeh.jpg/960px-RI_tramhouse_empty_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Roosevelt_Island_Tram._-_panoramio.jpg/960px-Roosevelt_Island_Tram._-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "中央公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/1816mcgowanspass.jpg/960px-1816mcgowanspass.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/1868_Vaux_%5E_Olmsted_Map_of_Central_Park%2C_New_York_City_-_Geographicus_-_CentralPark-CentralPark-1869.jpg/960px-1868_Vaux_%5E_Olmsted_Map_of_Central_Park%2C_New_York_City_-_Geographicus_-_CentralPark-CentralPark-1869.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/26_-_New_York_-_Octobre_2008.jpg/960px-26_-_New_York_-_Octobre_2008.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/2886-Central_Park-The_Ramble.JPG/960px-2886-Central_Park-The_Ramble.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/2910-Central_Park-Conservatory_Pond.JPG/960px-2910-Central_Park-Conservatory_Pond.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "中央公园动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/1816mcgowanspass.jpg/960px-1816mcgowanspass.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/1910-06-08_Central_Park_Menagerie_-_Feeding_a_snake%2C_New_York_A.jpg/960px-1910-06-08_Central_Park_Menagerie_-_Feeding_a_snake%2C_New_York_A.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/2910-Central_Park-Conservatory_Pond.JPG/960px-2910-Central_Park-Conservatory_Pond.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Angel_of_the_Waters_Fountain_and_Bethesda_Terrace%2C_Central_Park%2C_NYC.jpg/960px-Angel_of_the_Waters_Fountain_and_Bethesda_Terrace%2C_Central_Park%2C_NYC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Belvedere_Castle%2C_Central_Park.jpg/960px-Belvedere_Castle%2C_Central_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "林肯中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Coming-Home0-Quintet-Cr_Tristan_Cook.jpg/960px-Coming-Home0-Quintet-Cr_Tristan_Cook.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/David_Geffen_Hall_%2848047408511%29.jpg/960px-David_Geffen_Hall_%2848047408511%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Lincoln_Center_Overview_%2848047495362%29.jpg/960px-Lincoln_Center_Overview_%2848047495362%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Lincoln_Center_Tully_Night_3.jpg/960px-Lincoln_Center_Tully_Night_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Lincon_Center_Rose_Theater.jpg/960px-Lincon_Center_Rose_Theater.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗里克收藏馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Hans_Holbein%2C_the_Younger_-_Sir_Thomas_More_-_Google_Art_Project.jpg/960px-Hans_Holbein%2C_the_Younger_-_Sir_Thomas_More_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Jean-Auguste-Dominique_Ingres_-_Comtesse_d%27Haussonville_-_Google_Art_Project.jpg/960px-Jean-Auguste-Dominique_Ingres_-_Comtesse_d%27Haussonville_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Johannes_Vermeer_-_De_Soldaat_en_het_Lachende_Meisje_-_Google_Art_Project.jpg/960px-Johannes_Vermeer_-_De_Soldaat_en_het_Lachende_Meisje_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Philip_IV_of_Spain_-_Vel%C3%A1zquez_1644.jpg/960px-Philip_IV_of_Spain_-_Vel%C3%A1zquez_1644.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/1755_Francois_Boucher_Autumn_anagoria.jpg/960px-1755_Francois_Boucher_Autumn_anagoria.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大都会艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Georges_de_La_Tour_016.jpg/960px-Georges_de_La_Tour_016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/El_Greco%2C_The_Vision_of_Saint_John_%281608-1614%29.jpg/960px-El_Greco%2C_The_Vision_of_Saint_John_%281608-1614%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/La_Tour_St._Jacques_La_Boucherie_%C3%A0_Paris_ca._1867.jpg/960px-La_Tour_St._Jacques_La_Boucherie_%C3%A0_Paris_ca._1867.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Jan_van_Eyck_-_Diptych_-_WGA07587.jpg/960px-Jan_van_Eyck_-_Diptych_-_WGA07587.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Christus_carthusian.jpg/960px-Christus_carthusian.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "古根海姆博物馆": [
  "https://upload.wikimedia.org/wikipedia/en/5/54/Jean_Metzinger%2C_1912%2C_Femme_%C3%A0_l%27%C3%89ventail_%28Woman_with_a_Fan%29%2C_oil_on_canvas%2C_90.7_x_64.2_cm%2C_Solomon_R._Guggenheim_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/2/20/Marcel_Duchamp%2C_1911-12%2C_Nude_%28Study%29%2C_Sad_Young_Man_on_a_Train_%28Nu_-esquisse-%2C_jeune_homme_triste_dans_un_train%29%2C_Peggy_Guggenheim_Collection%2C_Venice.jpg/960px-Marcel_Duchamp%2C_1911-12%2C_Nude_%28Study%29%2C_Sad_Young_Man_on_a_Train_%28Nu_-esquisse-%2C_jeune_homme_triste_dans_un_train%29%2C_Peggy_Guggenheim_Collection%2C_Venice.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/en/1/17/Marc_Chagall%2C_1913%2C_Paris_par_la_fen%C3%AAtre_%28Paris_Through_the_Window%29%2C_oil_on_canvas%2C_136_x_141.9_cm%2C_Solomon_R._Guggenheim_Museum%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/8/8f/Georges_Braque%2C_1909_%28September%29%2C_Violin_and_Palette_%28Violon_et_palette%2C_Dans_l%27atelier%29%2C_oil_on_canvas%2C_91.7_x_42.8_cm%2C_Solomon_R._Guggenheim_Museum.jpg/960px-Georges_Braque%2C_1909_%28September%29%2C_Violin_and_Palette_%28Violon_et_palette%2C_Dans_l%27atelier%29%2C_oil_on_canvas%2C_91.7_x_42.8_cm%2C_Solomon_R._Guggenheim_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/%27Composition%27_by_Piet_Mondrian%2C_1929%2C_Solomon_R._Guggenheim_Museum.JPG/960px-%27Composition%27_by_Piet_Mondrian%2C_1929%2C_Solomon_R._Guggenheim_Museum.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约市博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Gracie_Mansion_snow_jeh.jpg/960px-Gracie_Mansion_snow_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Henry_G._Marquand_House_Conservatory_Stained_Glass_Window.jpg/960px-Henry_G._Marquand_House_Conservatory_Stained_Glass_Window.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/JunkKeyingView70.jpg/960px-JunkKeyingView70.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Museum_of_the_City_of_New_York_1220_Fifth_Avenue_from_west.jpg/960px-Museum_of_the_City_of_New_York_1220_Fifth_Avenue_from_west.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Museum_of_the_City_of_New_York_1220_Fifth_Avenue_signs.jpg/960px-Museum_of_the_City_of_New_York_1220_Fifth_Avenue_signs.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美国自然历史博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/AMNH_S_flowerbed_jeh.jpg/960px-AMNH_S_flowerbed_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/AMNH_at_night.jpg/960px-AMNH_at_night.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/AMNH_building_West_77th.jpg/960px-AMNH_building_West_77th.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Ahnighito_AMNH%2C_34_tons_meteorite.jpg/960px-Ahnighito_AMNH%2C_34_tons_meteorite.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/61/Akeley6.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "纽约历史学会": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/337_NEW-YORK_HISTORICAL_SOCIETY%2C_SECOND_AVENUE_AND_EAST_11TH_STREET.jpg/960px-337_NEW-YORK_HISTORICAL_SOCIETY%2C_SECOND_AVENUE_AND_EAST_11TH_STREET.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/30/Cornplanter.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/2/27/Flags_on_Fifty-Seventh_Street_1918_Childe_Hassam.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/NJ_Loyalists_at_N-Y_HS_jeh.jpg/960px-NJ_Loyalists_at_N-Y_HS_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/NJ_Loyalists_in_N-Y_HS_hall_jeh.jpg/960px-NJ_Loyalists_in_N-Y_HS_hall_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "曼哈顿儿童博物馆": [
  "https://upload.wikimedia.org/wikipedia/en/6/66/Children%27s_Museum_of_Manhattan_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Children%27s_Museum_of_Manhattan_%2855466392496%29.jpg/960px-Children%27s_Museum_of_Manhattan_%2855466392496%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/WTM_NewYorkDolls_041.jpg/960px-WTM_NewYorkDolls_041.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哥伦比亚大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/%22Liberated_Zone%2C%22_Columbia_University%2C_April_17.jpg/960px-%22Liberated_Zone%2C%22_Columbia_University%2C_April_17.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/2013_Riverside_Church2.jpg/960px-2013_Riverside_Church2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/2014_Columbia_University_Alma_Mater_closeup.jpg/960px-2014_Columbia_University_Alma_Mater_closeup.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/a4/Bigredmarchingband.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Butler_Library_-_1000px_-_AC.jpg/960px-Butler_Library_-_1000px_-_AC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "圣约翰神明大教堂": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/2/28/Peace_fountain_closeup.jpg/960px-Peace_fountain_closeup.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Stone_sculptor_at_work.jpg/960px-Stone_sculptor_at_work.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/1905-10-28_Cathedral_of_St_John_the_Divine_PE_%28in_construction%29_NY_City_A.jpg/960px-1905-10-28_Cathedral_of_St_John_the_Divine_PE_%28in_construction%29_NY_City_A.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/2013_Riverside_Church2.jpg/960px-2013_Riverside_Church2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/401-499_Cathedral_Pkwy_-_panoramio.jpg/960px-401-499_Cathedral_Pkwy_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈莱姆区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/%28Portrait_of_Dizzy_Gillespie%2C_New_York%2C_N.Y.%2C_between_1946_and_1948%29_%28LOC%29_%284976469817%29.jpg/960px-%28Portrait_of_Dizzy_Gillespie%2C_New_York%2C_N.Y.%2C_between_1946_and_1948%29_%28LOC%29_%284976469817%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/14_and_16_St._Nicholas_Place_from_southwest.jpg/960px-14_and_16_St._Nicholas_Place_from_southwest.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/A_night-club_map_of_Harlem_LOC_2016585261.jpg/960px-A_night-club_map_of_Harlem_LOC_2016585261.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Abyssinian_Baptist_Church_Harlem1.jpg/960px-Abyssinian_Baptist_Church_Harlem1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Adam_Clayton_Powell_Jr._State_Office_Building_from_east.jpg/960px-Adam_Clayton_Powell_Jr._State_Office_Building_from_east.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "修道院博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Adoration_of_the_Magi_MET_LC_tr_232_2016_d01.jpg/960px-Adoration_of_the_Magi_MET_LC_tr_232_2016_d01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Alexander_the_Great_or_Hector_of_Troy_%28detail%29%2C_tapestry%2C_France_or_South_Lowlands%2C_1400-1410_%285453445613%29.jpg/960px-Alexander_the_Great_or_Hector_of_Troy_%28detail%29%2C_tapestry%2C_France_or_South_Lowlands%2C_1400-1410_%285453445613%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Alexander_the_Great_or_Hector_of_Troy_%28from_the_Nine_Heroes_Tapestries%29_MET_ra47.101.2d.R.jpg/960px-Alexander_the_Great_or_Hector_of_Troy_%28from_the_Nine_Heroes_Tapestries%29_MET_ra47.101.2d.R.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1a/Amatory_Brooch_MET_sf1986-386s3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Annunciation_Triptych_%28Merode_Altarpiece%29_MET_DP273206.jpg/960px-Annunciation_Triptych_%28Merode_Altarpiece%29_MET_DP273206.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "丹波": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Adams_Street_branch_of_the_Brooklyn_Public_Library.jpg/960px-Adams_Street_branch_of_the_Brooklyn_Public_Library.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Brooklyn_Bridge_Postdlf.jpg/960px-Brooklyn_Bridge_Postdlf.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/DJ_Kai_Song_setting_up_in_the_DUMBO_Archway.jpg/960px-DJ_Kai_Song_setting_up_in_the_DUMBO_Archway.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/DUMBO_Archway_10th_Anniversary_Celebration_%28June_21%2C_2019%29.jpg/960px-DUMBO_Archway_10th_Anniversary_Celebration_%28June_21%2C_2019%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/DUMBO_Brooklyn%2C_as_seen_from_the_viewing_gallery_of_One_World_Trade_Center.jpg/960px-DUMBO_Brooklyn%2C_as_seen_from_the_viewing_gallery_of_One_World_Trade_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布鲁克林大桥公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/BBP_Pier_1_hill_NYWw_jeh.jpg/960px-BBP_Pier_1_hill_NYWw_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Bkln_Bridge_Park_day_finished_jeh.jpg/960px-Bkln_Bridge_Park_day_finished_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Bkln_Bridge_Park_nite_construction_jeh.jpg/960px-Bkln_Bridge_Park_nite_construction_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Books_Beneath_the_Bridge_reading_at_Brooklyn_Bridge_Park.jpg/960px-Books_Beneath_the_Bridge_reading_at_Brooklyn_Bridge_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/BrooklynBridge_11.jpg/960px-BrooklynBridge_11.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布鲁克林高地步道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/2024-05-22_13_06_42A_Cropped_panoramic_view_across_the_East_River_towards_Lower_Manhattan_from_the_Brooklyn_Heights_Promenade_in_Brooklyn%2C_New_York_City%2C_New_York.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/2024-06-19_16_31_23_View_of_Interstate_278_%28Brooklyn-Queens_Expressway%29_and_the_Brooklyn_Heights_Promenade_from_Brooklyn_Bridge_Park_in_Brooklyn%2C_New_York_City%2C_New_York.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/2024-06-19_16_32_07_View_southwest_along_Interstate_278_%28Brooklyn-Queens_Expressway%29_and_the_Brooklyn_Heights_Promenade_from_Brooklyn_Bridge_Park_in_Brooklyn%2C_New_York_City%2C_New_York.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Brooklyn_Heights_Promenade_%2855268460453%29.jpg/960px-Brooklyn_Heights_Promenade_%2855268460453%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Brooklyn_Heights_Promenade_plaque_1776.jpg/960px-Brooklyn_Heights_Promenade_plaque_1776.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约交通博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Image-Grand_central_Station_Outside_Night_2.jpg/960px-Image-Grand_central_Station_Outside_Night_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/%27Train_of_Many_Colors%27_Prep_%2814336172282%29.jpg/960px-%27Train_of_Many_Colors%27_Prep_%2814336172282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/A_Day_In_New_York-24th_May_20167_%2817441159774%29.jpg/960px-A_Day_In_New_York-24th_May_20167_%2817441159774%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Antique_subway_car_at_W4_jeh.jpg/960px-Antique_subway_car_at_W4_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/BMT_100_Nostalgia_Ride_%2819142195760%29.jpg/960px-BMT_100_Nostalgia_Ride_%2819142195760%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "威廉斯堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/1827_Williamsburg_Map.jpg/960px-1827_Williamsburg_Map.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/1845_Williamsburg_Map.jpg/960px-1845_Williamsburg_Map.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/2018Dominorefinery.jpg/960px-2018Dominorefinery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Annunciation_RCC_Billyb_jeh.jpg/960px-Annunciation_RCC_Billyb_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/BPL_Williamsburg_240_Division_Av_jeh.jpg/960px-BPL_Williamsburg_240_Division_Av_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "彼得·鲁格牛排馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Medium_Rare.JPG/960px-Medium_Rare.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Peter_Luger_Bacon.jpg/960px-Peter_Luger_Bacon.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Peter_Luger_Bwy_Driggs_jeh.jpg/960px-Peter_Luger_Bwy_Driggs_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Peter_Luger_Interior.JPG/960px-Peter_Luger_Interior.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Peter_Luger_Steak_House_%28Brooklyn%2C_New_York%29_001_crop.jpg/960px-Peter_Luger_Steak_House_%28Brooklyn%2C_New_York%29_001_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布什维克涂鸦街区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Bushwick_Collective_066.jpg/960px-Bushwick_Collective_066.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Bushwick_Collective_041.jpg/960px-Bushwick_Collective_041.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Bushwick_Collective_042.jpg/960px-Bushwick_Collective_042.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Bushwick_Collective_059.jpg/960px-Bushwick_Collective_059.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Bushwick_Collective_088.jpg/960px-Bushwick_Collective_088.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴克莱中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/2013_Parla_working_at_Barclays_Center.jpg/960px-2013_Parla_working_at_Barclays_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Atlantic_Terminal_td_%282019-03-30%29_020_-_Barclays_Center.jpg/960px-Atlantic_Terminal_td_%282019-03-30%29_020_-_Barclays_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Barclays-Center-6-19-11.jpg/960px-Barclays-Center-6-19-11.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Barclays-center.jpg/960px-Barclays-center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Barclays_Center_-_2026_%2855268559424%29.jpg/960px-Barclays_Center_-_2026_%2855268559424%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布鲁克林博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/A_Morning_Snow-Hudson_River_at_the_Brooklyn_Museum_%2880534%29a.jpg/960px-A_Morning_Snow-Hudson_River_at_the_Brooklyn_Museum_%2880534%29a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/BrooklynMuseumJanuary2007.jpg/960px-BrooklynMuseumJanuary2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/06/Brooklyn_Museum_-_A_Ride_for_Liberty_--_The_Fugitive_Slaves_-_Eastman_Johnson_-_overall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/3/35/Brooklyn_Museum_-_An_Out-of-Doors_Study_-_John_Singer_Sargent_-_overall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/6/61/Brooklyn_Museum_-_Apple_Tree_in_Bloom_%28Pommier_en_fleurs%29_-_Gustave_Caillebotte.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "布鲁克林植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Peach_Glow_water-lily_at_Brooklyn_Botanic_Garden.jpg/960px-Peach_Glow_water-lily_at_Brooklyn_Botanic_Garden.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/BBGIndoor.JPG/960px-BBGIndoor.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/BBG_Children%27s_Garden.jpg/960px-BBG_Children%27s_Garden.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1a/BBG_cherry_esplanade.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/BBG_south_gate_jeh.jpg/960px-BBG_south_gate_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "展望公园": [
  "https://upload.wikimedia.org/wikipedia/commons/5/57/1996.164.10-31a_glass_IMLS_SL2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/1996.164.10-32_glass_IMLS_SL2.jpg/960px-1996.164.10-32_glass_IMLS_SL2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/1996.164.2-721_glass_IMLS_SL2.jpg/960px-1996.164.2-721_glass_IMLS_SL2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/1996.164.2-726_glass_IMLS_SL2.jpg/960px-1996.164.2-726_glass_IMLS_SL2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/A_walk_in_the_park_%2849086734093%29.jpg/960px-A_walk_in_the_park_%2849086734093%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布鲁克林儿童博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Brooklyn_Children%27s_Museum_%2852142426214%29.jpg/960px-Brooklyn_Children%27s_Museum_%2852142426214%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "戴克高地圣诞彩灯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Dyker_Lights_%2862317%29.jpg/960px-Dyker_Lights_%2862317%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Dyker_Lights_%2862281%29.jpg/960px-Dyker_Lights_%2862281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Dyker_Lights_%2862299%29.jpg/960px-Dyker_Lights_%2862299%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Dyker_Heights_Christmas_Lights_December_2025.jpg/960px-Dyker_Heights_Christmas_Lights_December_2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Dyker_Heights_Christmas_Lights.jpg/960px-Dyker_Heights_Christmas_Lights.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康尼岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Coney_Island_beach_and_amusement_parks_%28June_2016%29.jpg/960px-Coney_Island_beach_and_amusement_parks_%28June_2016%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/36/Main_Lagoon_at_Foot_of_Chutes%2C_Luna_Park%2C_Coney_Island%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/1879_Coney_Island.jpg/960px-1879_Coney_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/2010-03-21_at_11-00-57.jpg/960px-2010-03-21_at_11-00-57.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Abandoned_giant_slide_at_Coney_Island_-_05-1973.jpg/960px-Abandoned_giant_slide_at_Coney_Island_-_05-1973.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康尼岛月神公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Coney_Island_beach_and_amusement_parks_%28June_2016%29.jpg/960px-Coney_Island_beach_and_amusement_parks_%28June_2016%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/2010-03-21_at_11-00-57.jpg/960px-2010-03-21_at_11-00-57.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Coney_Island_Brooklyn_Jul_2019_55.jpg/960px-Coney_Island_Brooklyn_Jul_2019_55.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Coney_Island_Scream_Zone_gate.jpg/960px-Coney_Island_Scream_Zone_gate.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/LunaParkConeyIsland.JPG/960px-LunaParkConeyIsland.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约水族馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Coney_Island_beach_and_amusement_parks_%28June_2016%29.jpg/960px-Coney_Island_beach_and_amusement_parks_%28June_2016%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/1905-06-07_Interior_of_the_Aquarium%2C_NY_City_1.jpg/960px-1905-06-07_Interior_of_the_Aquarium%2C_NY_City_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/2008-05-17_Coney_Island%2C_Long_Island_026_Coney_Island%2C_New_York_Aquarium_%282677901237%29.jpg/960px-2008-05-17_Coney_Island%2C_Long_Island_026_Coney_Island%2C_New_York_Aquarium_%282677901237%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/2010-03-21_at_11-00-57.jpg/960px-2010-03-21_at_11-00-57.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c4/Battery_Park_002.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "法拉盛唐人街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Bank_of_China_on_Main_Street_in_Flushing.jpg/960px-Bank_of_China_on_Main_Street_in_Flushing.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Bwy_Elmhurst_Chinatown_jeh.jpg/960px-Bwy_Elmhurst_Chinatown_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Flushing%2C_After_the_Rain.jpg/960px-Flushing%2C_After_the_Rain.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Flushing_Queens_March_2022_042.jpg/960px-Flushing_Queens_March_2022_042.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Flushing_Queens_May_2015_2.jpg/960px-Flushing_Queens_May_2015_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "法拉盛草原可乐娜公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/New_York_World%27s_Fair_August_1964.jpeg/960px-New_York_World%27s_Fair_August_1964.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/24/1964%E2%80%931965_New_York_World%27s_Fair_New_York_State_Pavilion-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/30_years_of_progress%2C_1934-1964_-_Department_of_Parks_-_300th_anniversary_of_the_City_of_New_York_-_New_York_World%27s_Fair._%281964%29_%2816458228567%29.jpg/960px-30_years_of_progress%2C_1934-1964_-_Department_of_Parks_-_300th_anniversary_of_the_City_of_New_York_-_New_York_World%27s_Fair._%281964%29_%2816458228567%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/30_years_of_progress%2C_1934-1964_-_Department_of_Parks_-_300th_anniversary_of_the_City_of_New_York_-_New_York_World%27s_Fair._%281964%29_%2816639606536%29.jpg/960px-30_years_of_progress%2C_1934-1964_-_Department_of_Parks_-_300th_anniversary_of_the_City_of_New_York_-_New_York_World%27s_Fair._%281964%29_%2816639606536%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/ArthurAsheStadium_crop.jpg/960px-ArthurAsheStadium_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约科学馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Unisphere-2_%2827835155267%29.jpg/960px-Unisphere-2_%2827835155267%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/New_York_Hall_of_Science_%2848613180593%29.jpg/960px-New_York_Hall_of_Science_%2848613180593%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/24/1964%E2%80%931965_New_York_World%27s_Fair_New_York_State_Pavilion-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Arthur_ashe_stadium_interior.jpg/960px-Arthur_ashe_stadium_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Citi_Field_baseball_stadium_-_July_2024.jpg/960px-Citi_Field_baseball_stadium_-_July_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "皇后区动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Unisphere-2_%2827835155267%29.jpg/960px-Unisphere-2_%2827835155267%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/%22We%27re_Lonely%22_..._%2849739603361%29.jpg/960px-%22We%27re_Lonely%22_..._%2849739603361%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/24/1964%E2%80%931965_New_York_World%27s_Fair_New_York_State_Pavilion-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Andean_Bear_at_Queens_Zoo.jpg/960px-Andean_Bear_at_Queens_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Arthur_ashe_stadium_interior.jpg/960px-Arthur_ashe_stadium_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "皇后区博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Unisphere-2_%2827835155267%29.jpg/960px-Unisphere-2_%2827835155267%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/24/1964%E2%80%931965_New_York_World%27s_Fair_New_York_State_Pavilion-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/4/4e/Appleblossom1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Arthur_ashe_stadium_interior.jpg/960px-Arthur_ashe_stadium_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Citi_Field_baseball_stadium_-_July_2024.jpg/960px-Citi_Field_baseball_stadium_-_July_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美国网球公开赛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Unisphere-2_%2827835155267%29.jpg/960px-Unisphere-2_%2827835155267%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/24/1964%E2%80%931965_New_York_World%27s_Fair_New_York_State_Pavilion-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Arthur_Ashe_Stadium_%2848613684807%29.jpg/960px-Arthur_Ashe_Stadium_%2848613684807%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Arthur_ashe_stadium_interior.jpg/960px-Arthur_ashe_stadium_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Barclays_Center_western_side.jpg/960px-Barclays_Center_western_side.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "花旗球场": [
  "https://upload.wikimedia.org/wikipedia/commons/2/24/1964%E2%80%931965_New_York_World%27s_Fair_New_York_State_Pavilion-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/5.9.14CitiFieldControlRoomByLuigiNovi5.jpg/960px-5.9.14CitiFieldControlRoomByLuigiNovi5.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Arthur_ashe_stadium_interior.jpg/960px-Arthur_ashe_stadium_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Barclays_Center_western_side.jpg/960px-Barclays_Center_western_side.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Citi_Field_%2848613685207%29.jpg/960px-Citi_Field_%2848613685207%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "移动影像博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/d/d5/ExcorcistPuppet.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/MoMI2.jpg/960px-MoMI2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Museum_of_the_Moving_Image.jpg/960px-Museum_of_the_Moving_Image.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/RCA_TRK-9_television.jpg/960px-RCA_TRK-9_television.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "龙门广场州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Gantry_Plaza_State_Park_Long_Island_City_01_%289431668991%29.jpg/960px-Gantry_Plaza_State_Park_Long_Island_City_01_%289431668991%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Gantry_Plaza_and_food_trucks.jpg/960px-Gantry_Plaza_and_food_trucks.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Midtown_Manhattan_Skyline_145.jpg/960px-Midtown_Manhattan_Skyline_145.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Pepsi-Cola_sign_in_Gantry_Plaza_State_Park%2C_Long_Island_City%2C_New_York.jpg/960px-Pepsi-Cola_sign_in_Gantry_Plaza_State_Park%2C_Long_Island_City%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/UN_from_Gantry_park_SWW.jpg/960px-UN_from_Gantry_park_SWW.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "MoMA PS1 当代艺术中心": [
  "https://upload.wikimedia.org/wikipedia/commons/4/49/Canopy_P.S.1.4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/4/4a/Emergency_room.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Ikea-disobedients-moma-by-andras-jaque-architects-101.jpg/960px-Ikea-disobedients-moma-by-andras-jaque-architects-101.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/MOMA_PS1.jpg/960px-MOMA_PS1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/NYC_2011_12_%287015626165%29.jpg/960px-NYC_2011_12_%287015626165%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "洛克威海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Smashed_boardwalk_end_RB_Sandy_jeh.jpg/960px-Smashed_boardwalk_end_RB_Sandy_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Rockaway_Beach_%289337661497%29.jpg/960px-Rockaway_Beach_%289337661497%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Rockaway_Beach_%289340439090%29.jpg/960px-Rockaway_Beach_%289340439090%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Rockaway_Beach_Queens.JPG/960px-Rockaway_Beach_Queens.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Rockaway_Beach_aerial_view.jpg/960px-Rockaway_Beach_aerial_view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布朗克斯动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Bronx_Zoo_-_NY_-_USA_-_panoramio_%2830%29.jpg/960px-Bronx_Zoo_-_NY_-_USA_-_panoramio_%2830%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Bronx_Zoo_001.jpg/960px-Bronx_Zoo_001.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Bronx_Zoo_005.jpg/960px-Bronx_Zoo_005.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Bronx_Zoo_Monorail_2011_vc.jpg/960px-Bronx_Zoo_Monorail_2011_vc.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/New_York_Botanical_Garden_April_2015_010.jpg/960px-New_York_Botanical_Garden_April_2015_010.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Enid_A._Haupt_Conservatory_kz01.jpg/960px-Enid_A._Haupt_Conservatory_kz01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/France_Loiret_La_Bussiere_Potager_05.jpg/960px-France_Loiret_La_Bussiere_Potager_05.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Lorillard_Snuff_Mill_in_New_York_Botanical_Garden.jpg/960px-Lorillard_Snuff_Mill_in_New_York_Botanical_Garden.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "亚瑟大道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Arthur_Avenue_between_184th_and_186th_Street_in_the_Bronx%2C_New_York_City_001_crop.jpg/960px-Arthur_Avenue_between_184th_and_186th_Street_in_the_Bronx%2C_New_York_City_001_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Italian_pushcart_market_-_Arthur_Avenue.jpg/960px-Italian_pushcart_market_-_Arthur_Avenue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "洋基体育场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/161st_Street_Yankee_Stadium_IRT_Jerome_southbound_platform_2009_Yankee_Stadium.JPG/960px-161st_Street_Yankee_Stadium_IRT_Jerome_southbound_platform_2009_Yankee_Stadium.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/2014_Yankee_Stadium_prior_to_day_game.jpg/960px-2014_Yankee_Stadium_prior_to_day_game.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Aaron_Judge_first_home_run_2022.jpg/960px-Aaron_Judge_first_home_run_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Babe_Ruth_signed_baseball.JPG/960px-Babe_Ruth_signed_baseball.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Barclays_Center_western_side.jpg/960px-Barclays_Center_western_side.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波浪山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Cactus_house_at_Wave_Hill_2014.JPG/960px-Cactus_house_at_Wave_Hill_2014.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Glyndor_House%2C_August_2019.jpg/960px-Glyndor_House%2C_August_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/WaveHill-Pergola01.jpg/960px-WaveHill-Pergola01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/WaveHill-Spring-Chionodoxa.jpg/960px-WaveHill-Spring-Chionodoxa.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Wave_Hill1.jpg/960px-Wave_Hill1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "城市岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/CI_Bridge_from_south_of_park_jeh.jpg/960px-CI_Bridge_from_south_of_park_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/CI_Marina_%26_Throgs_Neck_Br_jeh.jpg/960px-CI_Marina_%26_Throgs_Neck_Br_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b1/CityIsland.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/City_Island_Nautical_Museum.JPG/960px-City_Island_Nautical_Museum.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/City_Island_and_Hart_Island%2C_Bronx_NY.jpg/960px-City_Island_and_Hart_Island%2C_Bronx_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帝国奥特莱斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Bay_St_Richmond_Terr_Borough_Pl_td_%282022-06-19%29_09.jpg/960px-Bay_St_Richmond_Terr_Borough_Pl_td_%282022-06-19%29_09.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Future_Site_of_Empire_Outlets_Mall%2C_Staten_Island%2C_New_York_-_08-27-17_%2802%29.jpg/960px-Future_Site_of_Empire_Outlets_Mall%2C_Staten_Island%2C_New_York_-_08-27-17_%2802%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯纳格港文化中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Greek_Revival_-_Staten_Island%2C_NY_-_Sailors%27_Snug_Harbor_%28Building_%22C%22%29_%281%29.jpg/960px-Greek_Revival_-_Staten_Island%2C_NY_-_Sailors%27_Snug_Harbor_%28Building_%22C%22%29_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Harper%27s_weekly_%281867%29_%2814596664047%29.jpg/960px-Harper%27s_weekly_%281867%29_%2814596664047%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Noble_Maritime_Collection_entrance_jeh.jpg/960px-Noble_Maritime_Collection_entrance_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/SH_1000B_front_jeh.jpg/960px-SH_1000B_front_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/SH_1000C_NE_jeh.jpg/960px-SH_1000C_NE_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "史泰登岛儿童博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Staten_Island_Children%27s_Museum.jpg/960px-Staten_Island_Children%27s_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/06/Staten_Island_Children%27s_Museum_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "史泰登岛动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Staten_Island_Zoo_Entrance.jpg/960px-Staten_Island_Zoo_Entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Staten_Island_Zoo_Logo.jpg/960px-Staten_Island_Zoo_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沃兹沃思堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Fort_Wadsworth%2C_12%E2%80%9D_gun_ready_for_action%2C_Staten_Island%2C_New_York_City_%2827725370874%29.jpg/960px-Fort_Wadsworth%2C_12%E2%80%9D_gun_ready_for_action%2C_Staten_Island%2C_New_York_City_%2827725370874%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Fort_Wadsworth_LOC_15728460503.jpg/960px-Fort_Wadsworth_LOC_15728460503.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Fort_Wadsworth_01.jpg/960px-Fort_Wadsworth_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Fort_Wadsworth_02.jpg/960px-Fort_Wadsworth_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Fort_Wadsworth_Inner_Map.jpg/960px-Fort_Wadsworth_Inner_Map.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "里士满历史小镇": [
  "https://upload.wikimedia.org/wikipedia/commons/7/72/Brittoncottage.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Diner_Film_Set.jpg/960px-Diner_Film_Set.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1d/Former_Staten_Island_Railway_station_in_New_Dorp%2C_Staten_Island%2C_now_located_in_Historic_Richmond_Town.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/RIchmondTownBOOTH.jpg/960px-RIchmondTownBOOTH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/SI_JobPrinting.jpg/960px-SI_JobPrinting.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沙点保护区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Castle_Gould%2C_western_fa%C3%A7ade_%28July_2020%29.jpg/960px-Castle_Gould%2C_western_fa%C3%A7ade_%28July_2020%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Hempstead_House%2C_southern_fa%C3%A7ade.jpg/960px-Hempstead_House%2C_southern_fa%C3%A7ade.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "老韦斯特伯里花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/A_Wide_Establishing_Shot_of_the_Westbury_House_at_Old_Westbury_Gardens.jpg/960px-A_Wide_Establishing_Shot_of_the_Westbury_House_at_Old_Westbury_Gardens.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/71/Mrs_Henry_Phipps_and_Her_Grandson_Winston_John_Singer_Sargent_1907.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Old_Westbury_Gardens_18.JPG/960px-Old_Westbury_Gardens_18.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Old_Westbury_Gardens_Front.jpg/960px-Old_Westbury_Gardens_Front.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Old_Westbury_Gardens_Gate_2.jpg/960px-Old_Westbury_Gardens_Gate_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "航空摇篮博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/6/61/Cradle_of_Aviation_Museum_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Curtiss_Golden_Flyer_replica.JPG/960px-Curtiss_Golden_Flyer_replica.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/F-11F_Blue_Angel_and_Fleet_2.jpg/960px-F-11F_Blue_Angel_and_Fleet_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Grumman_F-14_Tomcat_23.jpg/960px-Grumman_F-14_Tomcat_23.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Grumman_F3F-2.JPG/960px-Grumman_F3F-2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "长岛儿童博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/LICM.jpg/960px-LICM.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "长岛长滩": [
  "https://upload.wikimedia.org/wikipedia/en/0/05/Longbeach_1923.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/7/7c/Aerial_photograph_of_Long_Beach%2C_NY_and_environs_from_the_WSW.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Atlantic_Beach_and_Long_Beach_Aeriel_View.JPG/960px-Atlantic_Beach_and_Long_Beach_Aeriel_View.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Long_Beach%2C_New_York.jpg/960px-Long_Beach%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Long_Beach_Catholic_Regional_School_2021a.jpg/960px-Long_Beach_Catholic_Regional_School_2021a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "琼斯海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Jones_Beach_Boardwalk_Bandshell.jpg/960px-Jones_Beach_Boardwalk_Bandshell.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Jones_Beach_East_Bathhouse_2021a.jpg/960px-Jones_Beach_East_Bathhouse_2021a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Jones_Beach_East_Bathhouse_2021d.jpg/960px-Jones_Beach_East_Bathhouse_2021d.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Jones_Beach_Long_Island_NY_-_panoramio.jpg/960px-Jones_Beach_Long_Island_NY_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Jones_Beach_WantaghPkwy_Approach.jpg/960px-Jones_Beach_WantaghPkwy_Approach.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "种植园植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/CoeHall5579.JPG/960px-CoeHall5579.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Coe_Hall_-_Buffalo_Room.JPG/960px-Coe_Hall_-_Buffalo_Room.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Coe_Hall_-_Gallery.JPG/960px-Coe_Hall_-_Gallery.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Coe_Hall_-_Mr._Coe%27s_Bedroom.JPG/960px-Coe_Hall_-_Mr._Coe%27s_Bedroom.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b2/Coe_Hall_-_PFA%3B_January_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "萨加莫尔山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/SAGAMORE_HILL_20211014_175322078.jpg/960px-SAGAMORE_HILL_20211014_175322078.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c0/Sagamore_Hill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Sagamore_Hill_Windmill_20211014_182843997.jpg/960px-Sagamore_Hill_Windmill_20211014_182843997.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "冷泉港": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Cold_Spring_Harbor%2C_NY_Post_Office%3B_11724.jpg/960px-Cold_Spring_Harbor%2C_NY_Post_Office%3B_11724.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Lower_pond_%26_St_Johns_jeh.jpg/960px-Lower_pond_%26_St_Johns_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Townsend%2C_Jones_Place%2C_Cold_Spring_Harbor%2C_Long_Island%2C_ca._1872-1887.jpg/960px-Townsend%2C_Jones_Place%2C_Cold_Spring_Harbor%2C_Long_Island%2C_ca._1872-1887.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奥赫卡城堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/OHEKA_CASTLE_Courtyard_View.jpg/960px-OHEKA_CASTLE_Courtyard_View.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/OHEKA_CASTLE_exterior_view_2.jpg/960px-OHEKA_CASTLE_exterior_view_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Oheka_Castle.jpg/960px-Oheka_Castle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Oheka_Castle_%283%29.JPG/960px-Oheka_Castle_%283%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "老贝斯佩奇村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Old_Bethpage_Village_Restoration_Powell_House_Original_Building.jpg/960px-Old_Bethpage_Village_Restoration_Powell_House_Original_Building.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "长岛冒险乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Adventureland_from_NB_NY_110.JPG/960px-Adventureland_from_NB_NY_110.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "范德比尔特博物馆与天文馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Courtyard_main_house.jpg/960px-Courtyard_main_house.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Huntington_Bay_from_pool_area.jpg/960px-Huntington_Bay_from_pool_area.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/William_K_Vanderbilt_II_Estate_Mansion_%26_Museum_2014_01.jpg/960px-William_K_Vanderbilt_II_Estate_Mansion_%26_Museum_2014_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "火岛灯塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Fire_Island_Light%2C_the_original_Fresnel_lens.jpg/960px-Fire_Island_Light%2C_the_original_Fresnel_lens.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Fire_Island_Light_Station_1.jpg/960px-Fire_Island_Light_Station_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d7/Fire_island_lighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/97/Fireisland.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Jeffrey%27s_Hook_Lighthouse_10.jpg/960px-Jeffrey%27s_Hook_Lighthouse_10.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "火岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/FI_Lighthouse_pan.jpg/960px-FI_Lighthouse_pan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Fire-island-map.jpg/960px-Fire-island-map.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/FireIslandLighthouse_080507.jpg/960px-FireIslandLighthouse_080507.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Fire_island_seashore_with_flags.jpg/960px-Fire_island_seashore_with_flags.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/e7/Gl%C3%BCckauf.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "石溪大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/04272013UniversityHospitalStonyBrook.jpg/960px-04272013UniversityHospitalStonyBrook.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/20241025-Seawolves_Showcase-420.jpg/960px-20241025-Seawolves_Showcase-420.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/AcademicMallSBU2019_2.jpg/960px-AcademicMallSBU2019_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Administration_Building%2C_Stony_Brook_University.jpg/960px-Administration_Building%2C_Stony_Brook_University.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b2/Coe_Hall_-_PFA%3B_January_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "杰斐逊港": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Danfords_Hotel_in_Port_Jefferson_NY.jpg/960px-Danfords_Hotel_in_Port_Jefferson_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/cb/Historical_postcard_of_Hotel_Square_in_Port_Jefferson.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/John_Roe_House_in_Port_Jefferson%2C_New_York.jpg/960px-John_Roe_House_in_Port_Jefferson%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/82/Lecture_night_at_the_Baptist_Church%2C_Port_Jefferson.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/4/4b/Mather_Shipyard_Crew%2C_1884.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "激流勇进水上乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/KahunaBay2012.JPG/960px-KahunaBay2012.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/SplishSplashLazyRiver.JPG/960px-SplishSplashLazyRiver.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/SplishSplashMainEntrance.jpg/960px-SplishSplashMainEntrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "里弗黑德丹吉尔奥特莱斯": [],
 "长岛水族馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Coral_Reef_Exhibit_.jpg/960px-Coral_Reef_Exhibit_.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Long_Island_Aquarium_2018_001.jpg/960px-Long_Island_Aquarium_2018_001.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Long_Island_Aquarium_2018_017.jpg/960px-Long_Island_Aquarium_2018_017.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Long_Island_Aquarium_2018_022.jpg/960px-Long_Island_Aquarium_2018_022.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Long_Island_Aquarium_2018_034.jpg/960px-Long_Island_Aquarium_2018_034.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "长岛大鸭子": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Big_Duck_2018_05.jpg/960px-Big_Duck_2018_05.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Long_Island_duck%2C_Long_Island%2C_New_York_LCCN2017708800_%28cropped%29.jpg/960px-Long_Island_duck%2C_Long_Island%2C_New_York_LCCN2017708800_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2c/Moving_the_Big_Duck_--_1988_%2849882934283%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/The_Big_Duck_Trademark_Registration_Certificate_%28cropped_and_rotated%29.jpg/960px-The_Big_Duck_Trademark_Registration_Certificate_%28cropped_and_rotated%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/The_Big_Duck_on_NY_24.jpg/960px-The_Big_Duck_on_NY_24.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "北叉酒庄": [],
 "格林波特": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Farmers_Market_in_Greenport.jpg/960px-Farmers_Market_in_Greenport.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Greenport%2C_New_York.jpg/960px-Greenport%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Greenport-historic.jpg/960px-Greenport-historic.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Greenport_%28New_York%29_High_School-1.jpg/960px-Greenport_%28New_York%29_High_School-1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Greenport_Municipal_Light_and_Water_Plant-1.jpg/960px-Greenport_Municipal_Light_and_Water_Plant-1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "南安普敦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/First_Presbyterian_Church_-_Southampton_Village_01.jpg/960px-First_Presbyterian_Church_-_Southampton_Village_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/First_Presbyterian_Church_North_facing_clock_-_Southampton_Village_06.jpg/960px-First_Presbyterian_Church_North_facing_clock_-_Southampton_Village_06.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Mercator-cooper-house.jpg/960px-Mercator-cooper-house.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/North_End_Graveyard%2C_Southampton_NY_05.jpg/960px-North_End_Graveyard%2C_Southampton_NY_05.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/OldHalseyHouseSouthhampton.jpg/960px-OldHalseyHouseSouthhampton.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "库珀海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Playa_Coopers-2023_05.jpg/960px-Playa_Coopers-2023_05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Playa_Coopers-2023_04.jpg/960px-Playa_Coopers-2023_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/1-Playa_Coopers-2023.jpg/960px-1-Playa_Coopers-2023.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Playa_Coopers-2023_03.jpg/960px-Playa_Coopers-2023_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Playa_Coopers-2023_01.jpg/960px-Playa_Coopers-2023_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帕里什美术馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Parrish-art1.jpg/960px-Parrish-art1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Parrish_Art_Museum%2C_Building_Elevation.jpg/960px-Parrish_Art_Museum%2C_Building_Elevation.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Parrish_Art_Museum.jpg/960px-Parrish_Art_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Parrish_Art_Museum_Interior.jpg/960px-Parrish_Art_Museum_Interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沃尔弗酒庄": [],
 "萨格港": [
  "https://upload.wikimedia.org/wikipedia/commons/2/24/FirstPresbyterianChurch_SagHarbor_HABS_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/John_Steinbeck_writing_house.JPG/960px-John_Steinbeck_writing_house.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Marker_for_David_Frothingham_residence.jpg/960px-Marker_for_David_Frothingham_residence.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Sag-arthur.jpg/960px-Sag-arthur.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Sag-broken.jpg/960px-Sag-broken.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "东汉普顿": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/East_Hampton%2C_New_York.jpg/960px-East_Hampton%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Gardiner_Windmill.jpg/960px-Gardiner_Windmill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Winslow_Homer_-_East_Hampton_Beach%2C_Long_Island_%281874%29.jpg/960px-Winslow_Homer_-_East_Hampton_Beach%2C_Long_Island_%281874%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波洛克-克拉斯纳故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Pollock-Krasner_House_studio_floor_2.jpg/960px-Pollock-Krasner_House_studio_floor_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/ba/Pollock-barn.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Pollock-house.jpg/960px-Pollock-house.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "龙虾卷餐厅": [],
 "希瑟山州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Hither-hills1.jpg/960px-Hither-hills1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Walking_Dunes_at_Hither_Hills_State_Park.jpg/960px-Walking_Dunes_at_Hither_Hills_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蒙托克": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/AN-FPS-35_radar_at_Camp_Hero_State_Park%2C_Montauk%2C_New_York.jpg/960px-AN-FPS-35_radar_at_Camp_Hero_State_Park%2C_Montauk%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9e/Camp_hero_radar_ANFPS-35.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Culloden-point.jpg/960px-Culloden-point.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Gazebo_on_The_Plaza_Montauk.jpg/960px-Gazebo_on_The_Plaza_Montauk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/La_Amistad_%28ship%29_restored.jpg/960px-La_Amistad_%28ship%29_restored.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蒙托克观鲸": [],
 "蒙托克角灯塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Fresnel_Lens.jpg/960px-Fresnel_Lens.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Jeffrey%27s_Hook_Lighthouse_10.jpg/960px-Jeffrey%27s_Hook_Lighthouse_10.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Lighthouse_2024.jpg/960px-Lighthouse_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Look_out_from_top_LH.JPG/960px-Look_out_from_top_LH.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Montauk_01.jpg/960px-Montauk_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "西点军校": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/4/49/Sedgwick%27s_Spurs.JPG/960px-Sedgwick%27s_Spurs.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Michael_Collins_%28S69-31742%2C_restoration%29.jpg/960px-Michael_Collins_%28S69-31742%2C_restoration%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Buzz_Aldrin.jpg/960px-Buzz_Aldrin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/2012s_Motto_Beast_March_Back.JPG/960px-2012s_Motto_Beast_March_Back.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Army_football_%2853297623003%29.jpg/960px-Army_football_%2853297623003%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "熊山州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Bear_Mountain_Inn_after_reconstruction.jpg/960px-Bear_Mountain_Inn_after_reconstruction.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bear_Mountain_Peak.JPG/960px-Bear_Mountain_Peak.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Bear_Mountain_State_Park_as_seen_from_Anthony%E2%80%99s_Nose.jpg/960px-Bear_Mountain_State_Park_as_seen_from_Anthony%E2%80%99s_Nose.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Bear_Mtn_Bridge.jpg/960px-Bear_Mtn_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Bear_Mtn_Zoo.JPG/960px-Bear_Mtn_Zoo.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伍德伯里奥特莱斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Woodbury_Common_Premium_Outlets_Hudson_Valley_District.jpg/960px-Woodbury_Common_Premium_Outlets_Hudson_Valley_District.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Woodbury_Commons_food_court.jpg/960px-Woodbury_Commons_food_court.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Woodbury_Commons_from_US_6.jpg/960px-Woodbury_Commons_from_US_6.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约乐高乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/LEGOLAND_New_York.jpg/960px-LEGOLAND_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Legoland_New_York_Lego_City_Statue_Of_Liberty.jpg/960px-Legoland_New_York_Lego_City_Statue_Of_Liberty.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Legoland_New_York_Miniland_New_York_City.jpg/960px-Legoland_New_York_Miniland_New_York_City.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "风暴国王艺术中心": [
  "https://upload.wikimedia.org/wikipedia/commons/8/8c/Storm_King_Art_Center_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Storm_King_Art_Center_views_08.jpg/960px-Storm_King_Art_Center_views_08.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Storm_King_Art_Center_views_09.jpg/960px-Storm_King_Art_Center_views_09.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Storm_King_sculpture_area.jpg/960px-Storm_King_sculpture_area.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "迪亚比肯美术馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Dia_Beacon_02.JPG/960px-Dia_Beacon_02.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Dia_Beacon_12.JPG/960px-Dia_Beacon_12.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Dia_Beacon_16.JPG/960px-Dia_Beacon_16.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Dia_Beacon_24.JPG/960px-Dia_Beacon_24.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Diabeacon_2006.jpg/960px-Diabeacon_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "冷泉镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/20180630-160630-_DSC5277-Cold_Spring-NY.jpg/960px-20180630-160630-_DSC5277-Cold_Spring-NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Church_of_Our_Lady%2C_Cold_Springs%2C_from_Robert_N._Dennis_collection_of_stereoscopic_views.jpg/960px-Church_of_Our_Lady%2C_Cold_Springs%2C_from_Robert_N._Dennis_collection_of_stereoscopic_views.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Cold_Spring_New_York_2025.jpg/960px-Cold_Spring_New_York_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Cold_Spring_Parrot_Gun_and_River.jpg/960px-Cold_Spring_Parrot_Gun_and_River.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Forging_the_Shaft_MET_DT2074.jpg/960px-Forging_the_Shaft_MET_DT2074.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "博斯科贝尔庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Boscobel%2C_Garrison%2C_NY_-_front_facade.jpg/960px-Boscobel%2C_Garrison%2C_NY_-_front_facade.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Boscobel_entrance_road.jpg/960px-Boscobel_entrance_road.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "断颈岭": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/BreakneckM.jpg/960px-BreakneckM.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b9/Breakneck_Ridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Breakneck_Ridge_quarries_from_9D.jpg/960px-Breakneck_Ridge_quarries_from_9D.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2b/Trail_up_Breakneck_Ridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "班纳曼城堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/BannermanCastle3685.jpg/960px-BannermanCastle3685.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Bannerman_Castle_on_Pollepel_Island_viewed_from_atop_Breakneck_Ridge.JPG/960px-Bannerman_Castle_on_Pollepel_Island_viewed_from_atop_Breakneck_Ridge.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Bannerman_collapsed_wall.jpg/960px-Bannerman_collapsed_wall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Hudson_river_from_bear_mountain_bridge.jpg/960px-Hudson_river_from_bear_mountain_bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/New_York_-_Bannerman%27s_Island_Arsenal_-_NARA_-_68145011.jpg/960px-New_York_-_Bannerman%27s_Island_Arsenal_-_NARA_-_68145011.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "华盛顿司令部旧址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Washington_at_Verplanck%27s_Point_by_John_Trumbull.jpg/960px-Washington_at_Verplanck%27s_Point_by_John_Trumbull.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/%22Tower_of_Victory%22_monument.jpg/960px-%22Tower_of_Victory%22_monument.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Engraving_Washington%27s_Headquarters_Newburgh_NY.jpg/960px-Engraving_Washington%27s_Headquarters_Newburgh_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/First_Lieutenant_Judson_P._Galloway.jpg/960px-First_Lieutenant_Judson_P._Galloway.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2c/Flag_of_the_City_of_Newburgh%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "兄弟会酒庄": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Brotherhood_Winery_sign.jpg/960px-Brotherhood_Winery_sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "睡谷公墓与老荷兰教堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Albert_Lasker_Mausoleum_2010.JPG/960px-Albert_Lasker_Mausoleum_2010.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Andrew_Carnegie_Grave_in_Sleepy_Hollow_Cemetery_NY.jpg/960px-Andrew_Carnegie_Grave_in_Sleepy_Hollow_Cemetery_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/7b/Bishop_Mausoleum%2C_Sleepy_Hollow_Cemetery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Broadway_in_Westchester_around_1900.jpg/960px-Broadway_in_Westchester_around_1900.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Bronze_Lady_in_Sleepy_Hollow_Cemetery2.jpg/960px-Bronze_Lady_in_Sleepy_Hollow_Cemetery2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "洛克菲勒庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/0392_Kykuit.jpg/960px-0392_Kykuit.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Kykuit%2C_Tarrytown%2C_NY_-_front_facade.JPG/960px-Kykuit%2C_Tarrytown%2C_NY_-_front_facade.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Kykuit_Oct_2017_04.jpg/960px-Kykuit_Oct_2017_04.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Kykuit_Oct_2017_05.jpg/960px-Kykuit_Oct_2017_05.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Kykuit_Oct_2017_07.jpg/960px-Kykuit_Oct_2017_07.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "菲利普斯堡庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/07_William_England_-_A_view_of_Sleepy_Hollow.jpg/960px-07_William_England_-_A_view_of_Sleepy_Hollow.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/5_boros_of_NYC_in_1814.jpg/960px-5_boros_of_NYC_in_1814.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Philipsburg_Manor%2C_Sleepy_Hollow%2C_New_York.JPG/960px-Philipsburg_Manor%2C_Sleepy_Hollow%2C_New_York.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Philipsburg_Manor_3.JPG/960px-Philipsburg_Manor_3.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Philipsburg_Manor_House_in_centra_part_of_Sleepy_Hollow.jpg/960px-Philipsburg_Manor_House_in_centra_part_of_Sleepy_Hollow.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波坎蒂科山联合教堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Chagall_Window_at_Union_Church.jpg/960px-Chagall_Window_at_Union_Church.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Henri_Matisse_rose_window.jpg/960px-Henri_Matisse_rose_window.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Pocantico_Hills_Union_Church3.jpg/960px-Pocantico_Hills_Union_Church3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "石仓农场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Farm_Pigs_Feeding.jpg/960px-Farm_Pigs_Feeding.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Red_Hens_Coop.jpg/960px-Red_Hens_Coop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1b/Stone_Barns_Center_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Stone_Barns_and_Blue_Hill_2017_04.jpg/960px-Stone_Barns_and_Blue_Hill_2017_04.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Stone_Barns_and_Blue_Hill_2017_06.jpg/960px-Stone_Barns_and_Blue_Hill_2017_06.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "林德赫斯特庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Gould_office.jpg/960px-Gould_office.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/69/Helen-Gould-Lyndhurst-Pool-c-1920.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/0/08/Lyndhurst%2C_Dining_Room_Fireplace.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/de/Lyndhurst%2C_North_Library.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Lyndhurst%2C_Tarrytown%2C_NY_-_park.JPG/960px-Lyndhurst%2C_Tarrytown%2C_NY_-_park.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新克罗顿大坝": [
  "https://upload.wikimedia.org/wikipedia/commons/e/e9/Aqueduct_trail%2C_New_Croton_Dam.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Croton_Dam_%28panorama%29.jpg/960px-Croton_Dam_%28panorama%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Croton_Dam_Hurricane_Ida_20210902.jpg/960px-Croton_Dam_Hurricane_Ida_20210902.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/New_Croton_Dam_NY1.jpg/960px-New_Croton_Dam_NY1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/New_Croton_Dam_on_the_reservoir_side.jpg/960px-New_Croton_Dam_on_the_reservoir_side.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "昂特迈耶花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/2020_Untermyer_Gardens_Temple_of_Love_from_northwest.jpg/960px-2020_Untermyer_Gardens_Temple_of_Love_from_northwest.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/2020_Untermyer_Gardens_The_Overlook.jpg/960px-2020_Untermyer_Gardens_The_Overlook.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/2020_Untermyer_Gardens_The_Vista_looking_west_to_Hudson_River.jpg/960px-2020_Untermyer_Gardens_The_Vista_looking_west_to_Hudson_River.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/2020_Untermyer_Gardens_lion_sculpture_%28east%2C_lower_loggia%29.jpg/960px-2020_Untermyer_Gardens_lion_sculpture_%28east%2C_lower_loggia%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/2020_Untermyer_Gardens_loggia_%28east%29.jpg/960px-2020_Untermyer_Gardens_loggia_%28east%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗斯福故居与总统图书馆": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/b/b1/Roosevelt_Statue.jpg/960px-Roosevelt_Statue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/East_facade_of_the_President%27s_house%2C_Home_of_Franklin_D._Roosevelt_National_Historic_Site_%28edited%29.jpg/960px-East_facade_of_the_President%27s_house%2C_Home_of_Franklin_D._Roosevelt_National_Historic_Site_%28edited%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/FDR_Bedroom_at_Springwood_Estate.JPG/960px-FDR_Bedroom_at_Springwood_Estate.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/FDR_National_Historic_Site.JPG/960px-FDR_National_Historic_Site.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Franklin_Delano_and_Anna_Eleanor_Roosevelt_tomb%2C_Hyde_Park.jpg/960px-Franklin_Delano_and_Anna_Eleanor_Roosevelt_tomb%2C_Hyde_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "范德比尔特庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Gardens%2C_Vanderbilt_Estate%2C_Hyde_Park%2C_2012-06-25%2C_01.jpg/960px-Gardens%2C_Vanderbilt_Estate%2C_Hyde_Park%2C_2012-06-25%2C_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Hyde_Park_-_Vanderbilt_Mansion_National_Historic_Site_-_20160530113833.jpg/960px-Hyde_Park_-_Vanderbilt_Mansion_National_Historic_Site_-_20160530113833.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/ec/Hyde_Park_Vanderbilt_Mansion_National_Historic_Site.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Vanderbilt_Mansion_-_IMG_7939.JPG/960px-Vanderbilt_Mansion_-_IMG_7939.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Vanderbilt_Mansion_P1160039.JPG/960px-Vanderbilt_Mansion_P1160039.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美国烹饪学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/1._John_M._Davies_House%2C_Exterior%2C_From_the_Northwest.jpg/960px-1._John_M._Davies_House%2C_Exterior%2C_From_the_Northwest.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/97/Anthony_Bourdain_crop_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/CIAGreystoneKitchens.JPG/960px-CIAGreystoneKitchens.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/CIA_Hyde_Park_Hilton_Library_01.jpg/960px-CIA_Hyde_Park_Hilton_Library_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/CIA_Hyde_Park_Marriott_01.jpg/960px-CIA_Hyde_Park_Marriott_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈德逊河步道桥": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Detroit_Photographic_Company_%280676%29.jpg/960px-Detroit_Photographic_Company_%280676%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Gardiner_NY_Rail_Trail.jpg/960px-Gardiner_NY_Rail_Trail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Highline_NYC_4546199798_2fb244ec8b.jpg/960px-Highline_NYC_4546199798_2fb244ec8b.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Hudson_River_from_Waryas_Park_in_Poughkeepsie%2C_NY_2.JPG/960px-Hudson_River_from_Waryas_Park_in_Poughkeepsie%2C_NY_2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓦萨学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Bridge_for_Laboratory_Sciences_exterior_west%2C_March_2016.jpg/960px-Bridge_for_Laboratory_Sciences_exterior_west%2C_March_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Alan_Simpson%2C_1968_or_1969.jpg/960px-Alan_Simpson%2C_1968_or_1969.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Anita_Florence_Hemmings_%28cropped%29.jpg/960px-Anita_Florence_Hemmings_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Anthony_Bourdain_2014_%28cropped%29.jpg/960px-Anthony_Bourdain_2014_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/89/Catharine_Bond_Hill%2C_Halloween_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "因尼斯弗里花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/France_Loiret_La_Bussiere_Potager_05.jpg/960px-France_Loiret_La_Bussiere_Potager_05.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Hudson_river_from_bear_mountain_bridge.jpg/960px-Hudson_river_from_bear_mountain_bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Innisfree_Garden%2C_Millbrook%2C_NY_-_IMG_1584.jpg/960px-Innisfree_Garden%2C_Millbrook%2C_NY_-_IMG_1584.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Innisfree_Garden%2C_Millbrook%2C_NY_-_IMG_1589.jpg/960px-Innisfree_Garden%2C_Millbrook%2C_NY_-_IMG_1589.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "莫宏克山庄": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/MohonkHouse.jpg/960px-MohonkHouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Mohonk_Mountain_House_2011_View_of_Mohonk_Guest_Rooms_from_One_Hiking_Trail_FRD_3205.jpg/960px-Mohonk_Mountain_House_2011_View_of_Mohonk_Guest_Rooms_from_One_Hiking_Trail_FRD_3205.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Mohonk_Mountain_House_2011_View_of_Mohonk_Lake_from_One_Hiking_Trail_FRD_3247.jpg/960px-Mohonk_Mountain_House_2011_View_of_Mohonk_Lake_from_One_Hiking_Trail_FRD_3247.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Mohonk_Mountain_House_2011_Water_Fountain_FRD_2977.jpg/960px-Mohonk_Mountain_House_2011_Water_Fountain_FRD_2977.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "明尼瓦斯卡州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Awosting_Falls.jpg/960px-Awosting_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Battlement_Terrace_02.JPG/960px-Battlement_Terrace_02.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Beach_at_Lake_Minnewaska_2011.JPG/960px-Beach_at_Lake_Minnewaska_2011.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Best_Swimming_Spot_in_Lake_Awosting.JPG/960px-Best_Swimming_Spot_in_Lake_Awosting.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Castle_Point_Trail_in_Minnewasaka_State_Park.jpg/960px-Castle_Point_Trail_in_Minnewasaka_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "胡格诺街": [
  "https://upload.wikimedia.org/wikipedia/commons/b/b4/Abraham_Hasbrouck_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Bevier_House_on_Huguenot_Street_Historic_District_in_New_Paltz_2026.jpg/960px-Bevier_House_on_Huguenot_Street_Historic_District_in_New_Paltz_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Bevier_House_on_Huguenot_Street_Historic_District_in_New_Paltz_New_York_USA.JPG/960px-Bevier_House_on_Huguenot_Street_Historic_District_in_New_Paltz_New_York_USA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/De_Yo_House_on_Huguenot_Street_in_New_Paltz%2C_New_York%2C_USA.JPG/960px-De_Yo_House_on_Huguenot_Street_in_New_Paltz%2C_New_York%2C_USA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Du_bois_house_in_New_Paltz_NY_USA.jpg/960px-Du_bois_house_in_New_Paltz_NY_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "金斯顿老城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Houses_on_Clinton_Avenue%2C_Kingston%2C_NY.jpg/960px-Houses_on_Clinton_Avenue%2C_Kingston%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Hudson_river_from_bear_mountain_bridge.jpg/960px-Hudson_river_from_bear_mountain_bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d5/Kingston-senate-house.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Kirkland_Hotel%2C_Kingston%2C_NY.jpg/960px-Kirkland_Hotel%2C_Kingston%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Old_Dutch_Church%2C_Kingston%2C_NY.jpg/960px-Old_Dutch_Church%2C_Kingston%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "老莱茵贝克飞机场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Cole_Palen%27s_N3221_Triplane.jpg/960px-Cole_Palen%27s_N3221_Triplane.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Curtiss_JN-4H_Navy_trainer%2C_Old_Rhinebeck_Aerodrome.jpg/960px-Curtiss_JN-4H_Navy_trainer%2C_Old_Rhinebeck_Aerodrome.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Hudson_river_from_bear_mountain_bridge.jpg/960px-Hudson_river_from_bear_mountain_bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/32/ORA%27s_Sopwith_Dolphin_in_flight.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Richard_King%27s_Reproduction_Sopwith_Pup.jpg/960px-Richard_King%27s_Reproduction_Sopwith_Pup.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奥拉纳庄园": [
  "https://upload.wikimedia.org/wikipedia/commons/6/6b/%27Winter_Twilight_from_Olana%27_by_Frederic_Edwin_Church%2C_about_1871-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/2021A56_414_HR.jpg/960px-2021A56_414_HR.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Clouds_over_Olana_Frederic_Edwin_Church.jpg/960px-Clouds_over_Olana_Frederic_Edwin_Church.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/OlanaExterior.jpg/960px-OlanaExterior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Olana_-_IMG_8029.JPG/960px-Olana_-_IMG_8029.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈德逊镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Adirondack-hudson-station.JPG/960px-Adirondack-hudson-station.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/City_Hall%2C_Hudson%2C_NY.jpg/960px-City_Hall%2C_Hudson%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Fire_station%2C_Hudson%2C_NY.jpg/960px-Fire_station%2C_Hudson%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/HAL_Hudson%2C_NY_01.jpg/960px-HAL_Hudson%2C_NY_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/61/HudsonNYWarren.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "卡特斯基尔瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Asher_Durand_Kindred_Spirits.jpg/960px-Asher_Durand_Kindred_Spirits.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/61/Bayard_of_dogs.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/d2/Brooklyn_Museum_-_Under_the_Falls%2C_Catskill_Mountains_-_Winslow_Homer_-_overall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Cole_Thomas_Kaaterskill_Falls_1826.jpg/960px-Cole_Thomas_Kaaterskill_Falls_1826.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Hikers_swiming_in_the_upper_pool_of_Kaaterskill_Falls%2C_NY.JPG/960px-Hikers_swiming_in_the_upper_pool_of_Kaaterskill_Falls%2C_NY.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "北南湖与山屋观景台": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/2012_July_06_North-South_Lake_from_Sunset_Rocks.jpg/960px-2012_July_06_North-South_Lake_from_Sunset_Rocks.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/93/Catskill_Mountain_House_View.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/North-South_Lake.jpg/960px-North-South_Lake.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/North-South_Lake2.jpg/960px-North-South_Lake2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "亨特山": [
  "https://upload.wikimedia.org/wikipedia/commons/b/b9/Hunter_Mountain.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/c/c1/Hunter_Mountain_ski_area.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "伍德斯托克": [
  "https://upload.wikimedia.org/wikipedia/commons/d/d0/Byrdcliffe-theatre-2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/b/b1/Church-transfiguration-woodstock.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Dutch_Reformed_Church%2C_Woodstock.jpg/960px-Dutch_Reformed_Church%2C_Woodstock.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Hudson_river_from_bear_mountain_bridge.jpg/960px-Hudson_river_from_bear_mountain_bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Tinker_Street%2C_Woodstock%2C_looking_SW.jpg/960px-Tinker_Street%2C_Woodstock%2C_looking_SW.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "欧普斯 40 石雕园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Hudson_river_from_bear_mountain_bridge.jpg/960px-Hudson_river_from_bear_mountain_bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/8a/Opus-40.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/SaugertiesNY_Opus40_20170722_%2836367667761%29.jpg/960px-SaugertiesNY_Opus40_20170722_%2836367667761%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿肖肯水库步道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Ashokan_Reservoir_and_Burroughs_Range.jpg/960px-Ashokan_Reservoir_and_Burroughs_Range.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Ashokan_Reservoir_bridge.jpg/960px-Ashokan_Reservoir_bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ashokan_Reservoir_from_Wittenberg_2011.jpg/960px-Ashokan_Reservoir_from_Wittenberg_2011.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Ashokan_Reservoir_panorama_south_side.jpg/960px-Ashokan_Reservoir_panorama_south_side.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/bc/Ashokan_Reservoir_spillway_road.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "卡茨基尔山观光火车": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/CMRR.Kingston.Shuttle.Washington.Avenue.jpg/960px-CMRR.Kingston.Shuttle.Washington.Avenue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/CMRR_Car_271.jpg/960px-CMRR_Car_271.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/CMRR_Car_701.jpg/960px-CMRR_Car_701.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/CMRR_Engine_29.jpg/960px-CMRR_Engine_29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/CMRR_Kingston_Shuttle.jpg/960px-CMRR_Kingston_Shuttle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伍德斯托克音乐节原址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/1969_Woodstock_Monument.jpg/960px-1969_Woodstock_Monument.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/BethelWoods.jpg/960px-BethelWoods.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b0/Bethelwoods.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Museum_at_Bethel_Woods.jpg/960px-Museum_at_Bethel_Woods.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约州议会大厦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/AlbanyCapitolFromEast2.JPG/960px-AlbanyCapitolFromEast2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Flowers_at_the_Capitol.JPG/960px-Flowers_at_the_Capitol.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/NYCapitolSeptember2022.jpg/960px-NYCapitolSeptember2022.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/NYSCapitolPanorama.jpg/960px-NYSCapitolPanorama.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/NYSCapitolWestSide.jpg/960px-NYSCapitolWestSide.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帝国广场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Corning_Tower_Empire_State_Plaza_concourse_entrance.jpg/960px-Corning_Tower_Empire_State_Plaza_concourse_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Corning_tower_-_Observation_deck_view.JPG/960px-Corning_tower_-_Observation_deck_view.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/EmpirePlaza18.jpg/960px-EmpirePlaza18.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/EmpirePlaza19.jpg/960px-EmpirePlaza19.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/EmpireStatePlazaPanorama.jpg/960px-EmpireStatePlazaPanorama.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽约州立博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Cohoes_Mastodon%2C_New_York_State_Museum.jpg/960px-Cohoes_Mastodon%2C_New_York_State_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/f2/Iroquois_longhouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/NYMuseum911.jpg/960px-NYMuseum911.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/NYStateEducationBuilding.JPG/960px-NYStateEducationBuilding.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/NewYorkStateCulturalEducationCenter.JPG/960px-NewYorkStateCulturalEducationCenter.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯凯勒大宅": [
  "https://upload.wikimedia.org/wikipedia/commons/a/a5/Schuyler_Mansion.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Schuyler_Mansion_Historical_Marker.jpg/960px-Schuyler_Mansion_Historical_Marker.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Schuyler_Mansion_Panorama_Left.jpg/960px-Schuyler_Mansion_Panorama_Left.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Schuyler_Mansion_Plaque.jpeg/960px-Schuyler_Mansion_Plaque.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Schuyler_Mansion_Rear.jpg/960px-Schuyler_Mansion_Rear.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯莱特号护航驱逐舰": [
  "https://upload.wikimedia.org/wikipedia/commons/8/8a/Ld3inch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/c/cb/USS_SLATER_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/USS_SLATER_DE-766_during_WWII.jpg/960px-USS_SLATER_DE-766_during_WWII.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/USS_Slater_Panorama.jpg/960px-USS_Slater_Panorama.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奥尔巴尼华盛顿公园": [
  "https://upload.wikimedia.org/wikipedia/commons/6/6e/1857_Map_of_Albany_Edit_Crop.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/20220506_-_26_-_Albany%2C_New_York_-_Robert_Burns_statue%2C_Washington_Park.jpg/960px-20220506_-_26_-_Albany%2C_New_York_-_Robert_Burns_statue%2C_Washington_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Bust_of_James_H._Armsby%2C_MD_in_Washington_Park%2C_Albany.jpg/960px-Bust_of_James_H._Armsby%2C_MD_in_Washington_Park%2C_Albany.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Capital_Holiday_Lights_Bridge.JPG/960px-Capital_Holiday_Lights_Bridge.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/First_Presbyterian_Church%2C_Albany_NY.jpg/960px-First_Presbyterian_Church%2C_Albany_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "撒切尔州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Cave_Sign.jpg/960px-Cave_Sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Indian_Ladder_1.JPG/960px-Indian_Ladder_1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Indian_Ladder_2.jpg/960px-Indian_Ladder_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Indian_Ladder_3.jpg/960px-Indian_Ladder_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Minelot_Falls.jpg/960px-Minelot_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨拉托加赛马场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Horse_on_Paddock_of_Saratoga_Race_Course%2C_Saratoga_Springs%2C_NY%2C_KW_%2815729073951%29.jpg/960px-Horse_on_Paddock_of_Saratoga_Race_Course%2C_Saratoga_Springs%2C_NY%2C_KW_%2815729073951%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/SaratogaRaceCourse.JPG/960px-SaratogaRaceCourse.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/SaratogaRaceTrack1907.JPG/960px-SaratogaRaceTrack1907.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Saratoga_Race_Course_aerial_2025.jpg/960px-Saratoga_Race_Course_aerial_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Saratogaracetrack.jpg/960px-Saratogaracetrack.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨拉托加温泉州立公园": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/4/47/Saratoga_State_Park_Avenue_Pines_01Aug2008.jpg/960px-Saratoga_State_Park_Avenue_Pines_01Aug2008.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/d/de/Saratoga_State_Park_Perimeter_01Aug2008.jpg/960px-Saratoga_State_Park_Perimeter_01Aug2008.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Geyser_Brook_-_Saratoga_Springs%2C_New_York.jpg/960px-Geyser_Brook_-_Saratoga_Springs%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Geyser_Island_Spouter_-_Saratoga_Springs%2C_New_York_03.jpg/960px-Geyser_Island_Spouter_-_Saratoga_Springs%2C_New_York_03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Geyser_Island_Spouter_-_Saratoga_Springs%2C_New_York_04.jpg/960px-Geyser_Island_Spouter_-_Saratoga_Springs%2C_New_York_04.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨拉托加百老汇大街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Broadway_in_downtown_Saratoga_Springs%2C_NY.jpg/960px-Broadway_in_downtown_Saratoga_Springs%2C_NY.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/384_Broadway%2C_Saratoga_Springs.jpg/960px-384_Broadway%2C_Saratoga_Springs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/340_Broadway%2C_Saratoga_Springs.jpg/960px-340_Broadway%2C_Saratoga_Springs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Saratoga_Springs_Police_Department.jpg/960px-Saratoga_Springs_Police_Department.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/487_Broadway_Saratoga_Springs.jpg/960px-487_Broadway_Saratoga_Springs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国会公园": [
  "https://upload.wikimedia.org/wikipedia/en/8/8c/John_Morrissey_%28engraving_circa_1860%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Canfield_Casino_main_building_and_east_wing%2C_Saratoga_Springs.jpg/960px-Canfield_Casino_main_building_and_east_wing%2C_Saratoga_Springs.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Congress_Park%2C_Palladian_Circle%2C_Saratoga_Springs.jpg/960px-Congress_Park%2C_Palladian_Circle%2C_Saratoga_Springs.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Congress_Park_Carousel_buillding_from_north%2C_Saratoga_Springs.jpg/960px-Congress_Park_Carousel_buillding_from_north%2C_Saratoga_Springs.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Congress_Park_Columbian_Fountain%2C_Saratoga_Spring.jpg/960px-Congress_Park_Columbian_Fountain%2C_Saratoga_Spring.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家赛马博物馆": [
  "https://upload.wikimedia.org/wikipedia/en/7/7c/Domino_Futurity.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/1/1d/Beldame_the_horse_%28Frank_O%27Neill_riding%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/ec/1943_Kentucky_Derby_-_Count_Fleet_victory.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/6/6b/A._P._Indy_with_Edward_J._Delahoussaye_-1992.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/2018PreaknessWinnersCircle.jpg/960px-2018PreaknessWinnersCircle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "雅多花园": [
  "https://upload.wikimedia.org/wikipedia/commons/5/52/Lake_Yaddo%2C_Saratoga_Springs%2C_N.Y._%283990063337%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/c/c0/Partridge%2C_Christalan_1900%2C_Yaddo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/YaddoPergola.jpg/960px-YaddoPergola.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Yaddo_Mansion_Saratoga_Springs_aerial_2025.jpg/960px-Yaddo_Mansion_Saratoga_Springs_aerial_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨拉托加战场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/15_23_0769_saratoga.jpg/960px-15_23_0769_saratoga.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/15_23_0778_saratoga.jpg/960px-15_23_0778_saratoga.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/15_23_0786_saratoga.jpg/960px-15_23_0786_saratoga.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/15_23_0804_saratoga.jpg/960px-15_23_0804_saratoga.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/GeneralSchylerHouse.JPG/960px-GeneralSchylerHouse.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "乔治湖游船": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/a/ac/Minne_Ha_Ha.jpg/960px-Minne_Ha_Ha.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Lake_George_Steamboat_Company_Office.jpg/960px-Lake_George_Steamboat_Company_Office.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "威廉亨利堡": [
  "https://upload.wikimedia.org/wikipedia/commons/2/26/FortWilliamHenry1765Plan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Fort_William_Henry_2026.jpg/960px-Fort_William_Henry_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Plan_of_Fort_William_Henry_on_Lake_George.jpg/960px-Plan_of_Fort_William_Henry_on_Lake_George.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "乔治湖村": [
  "https://upload.wikimedia.org/wikipedia/commons/c/c2/Caldwell_Village%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/ENTRANCE_TO_LAKE_GEORGE_VILLAGE%2C_IN_THE_ADIRONDACK_FOREST_PRESERVE_IS_CLUTTERED_WITH_POWER_LINES_AND_SIGNS_-_NARA_-_554709.jpg/960px-ENTRANCE_TO_LAKE_GEORGE_VILLAGE%2C_IN_THE_ADIRONDACK_FOREST_PRESERVE_IS_CLUTTERED_WITH_POWER_LINES_AND_SIGNS_-_NARA_-_554709.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Fort_William_Henry_2026.jpg/960px-Fort_William_Henry_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Lake_George_Village_aerial_2025.jpg/960px-Lake_George_Village_aerial_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Lakegeorge.JPG/960px-Lakegeorge.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "百万美元海滩": [],
 "展望山": [
  "https://upload.wikimedia.org/wikipedia/commons/a/a5/Cable_Railway_Gears.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Prospect_Mt_Lk_George_detail.jpg/960px-Prospect_Mt_Lk_George_detail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Prospect_Mt_first_overlook.jpg/960px-Prospect_Mt_first_overlook.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Prospect_Mt_second_overlook.jpg/960px-Prospect_Mt_second_overlook.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Prospect_Mt_summit_large_overview.jpg/960px-Prospect_Mt_summit_large_overview.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "六旗大逃亡乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Bobcat-Great-Escape-2.jpg/960px-Bobcat-Great-Escape-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Boomerang-coast-to-coaster-Great-Escape.jpg/960px-Boomerang-coast-to-coaster-Great-Escape.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Canyon_Blaster_1.JPG/960px-Canyon_Blaster_1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Comet_w_blue_train.JPG/960px-Comet_w_blue_train.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Great_Escape_Splashwater_Kingdom_Wave_Pool.JPG/960px-Great_Escape_Splashwater_Kingdom_Wave_Pool.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "博尔顿兰丁": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Church_in_Bolton_Landing_NY.JPG/960px-Church_in_Bolton_Landing_NY.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "泰孔德罗加堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Ticonderoga_attack_plan2.jpg/960px-Ticonderoga_attack_plan2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/62/ChamplainValley1777.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Cole_Thomas_Gelyna_%28View_near_Ticonderoga%29_1826-1828.jpeg/960px-Cole_Thomas_Gelyna_%28View_near_Ticonderoga%29_1826-1828.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/80/Daguerreotype_of_the_ruins_of_Fort_Ticonderoga.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/c/cb/DefeatOfIroquoisByChamplain.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "镜湖与主街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Mirror_Lake_%28NY%29_from_the_South_End.jpg/960px-Mirror_Lake_%28NY%29_from_the_South_End.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "普莱西德湖奥林匹克中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Conference_Center_at_Lake_Placid_%285832458010%29.jpg/960px-Conference_Center_at_Lake_Placid_%285832458010%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/EmpireStateWinterGames2020OpeningCeremony.jpg/960px-EmpireStateWinterGames2020OpeningCeremony.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Jack_Shea_Arena_%282913393146%29.jpg/960px-Jack_Shea_Arena_%282913393146%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Lake_Placid_2014_10_19_0601.jpg/960px-Lake_Placid_2014_10_19_0601.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Olympic_Speed_Skating_Oval_%2844626123340%29.jpg/960px-Olympic_Speed_Skating_Oval_%2844626123340%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奥林匹克跳台滑雪场": [
  "https://upload.wikimedia.org/wikipedia/commons/0/0f/1stsecondandthird.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Lake_Placid_Olympic_Ski_Jumping_Complex_from_below.jpg/960px-Lake_Placid_Olympic_Ski_Jumping_Complex_from_below.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "范霍文伯格山雪车场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Olympic_Bobsled_Run_Lake_Placid2.jpg/960px-Olympic_Bobsled_Run_Lake_Placid2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Bob_run_during_the_1980_Winter_Olympics.jpg/960px-Bob_run_during_the_1980_Winter_Olympics.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/East_German_Olympic_bobsleigh_1980_%2844084636642%29.jpg/960px-East_German_Olympic_bobsleigh_1980_%2844084636642%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/File_BobsleighrunLP.JPG/960px-File_BobsleighrunLP.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "约翰·布朗农场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Bedroom_in_John_Brown%27s_Farmhouse.jpg/960px-Bedroom_in_John_Brown%27s_Farmhouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Dreaming_of_Timbuctoo_exhibition.jpg/960px-Dreaming_of_Timbuctoo_exhibition.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/First_floor_Bedroom_in_John_Brown%27s_Farm.JPG/960px-First_floor_Bedroom_in_John_Brown%27s_Farm.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/House_at_John_Brown%27s_Farm.jpg/960px-House_at_John_Brown%27s_Farm.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/John_Brown%27s_Tombstone.jpg/960px-John_Brown%27s_Tombstone.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "心湖与乔山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Heart_Lake_from_Mount_Jo.jpg/960px-Heart_Lake_from_Mount_Jo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "白面山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Cloud_water_filter_after_extreme_smoke_episode_at_WFM.jpg/960px-Cloud_water_filter_after_extreme_smoke_episode_at_WFM.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Little_whiteface_view.jpg/960px-Little_whiteface_view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Spray_test_of_the_cloud_water_collector_at_the_summit_of_WFM.jpg/960px-Spray_test_of_the_cloud_water_collector_at_the_summit_of_WFM.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/WFM_Summit_Field_Station_above_cloud-cropped.jpg/960px-WFM_Summit_Field_Station_above_cloud-cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Whiteface-Lake_Placid_View.jpg/960px-Whiteface-Lake_Placid_View.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "高瀑峡谷": [],
 "圣诞老人工坊": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Santa%27s_Workshop_-_North_Pole_NY.jpg/960px-Santa%27s_Workshop_-_North_Pole_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奥塞布尔峡谷": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/1917-06-13_Beginning_the_boat_ride%2C_Ausable_Chasm%2C_NY_1.jpg/960px-1917-06-13_Beginning_the_boat_ride%2C_Ausable_Chasm%2C_NY_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Ausable.jpg/960px-Ausable.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Ausable2.jpg/960px-Ausable2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/8a/AusableChasmPointLookout.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Ausable_Chasm_Grand_Flume.jpg/960px-Ausable_Chasm_Grand_Flume.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨拉纳克湖镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Image-Adirondack_Scenic_Railroad_-_Saranac_Lake_Stn_-_Front.jpg/960px-Image-Adirondack_Scenic_Railroad_-_Saranac_Lake_Stn_-_Front.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Knollwood_Club_on_Lower_Saranac_Lake.jpg/960px-Knollwood_Club_on_Lower_Saranac_Lake.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/45/Leslie_Hoffman_Saranac_Lake_Walk_of_Fame.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/PatientPorchesDowntownSaranacLakeNewYork.jpg/960px-PatientPorchesDowntownSaranacLakeNewYork.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/SaranacLake.jpg/960px-SaranacLake.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "野生中心": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/2/2d/NHMOTA.JPG/960px-NHMOTA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/00/Wild_center_main_building.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "阿迪朗达克体验博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/ADK_Museum_-_Antique_Strip-built_Canoes.jpg/960px-ADK_Museum_-_Antique_Strip-built_Canoes.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/ADK_Museum_-_Buck_Lake_Club_interior.jpg/960px-ADK_Museum_-_Buck_Lake_Club_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/ADK_Museum_-_Dog_Sled.jpg/960px-ADK_Museum_-_Dog_Sled.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/ADK_Museum_-_Guide_Boat_built_on-site.jpg/960px-ADK_Museum_-_Guide_Boat_built_on-site.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/ADK_Museum_-_Log_Hotel.jpg/960px-ADK_Museum_-_Log_Hotel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "魔法森林水上乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/ENCHANTED_FOREST_TOURIST_ATTRACTION_AT_OLD_FORGE%2C_NEW_YORK_IN_THE_ADIRONDACK_FOREST_PRESERVE_-_NARA_-_554454.jpg/960px-ENCHANTED_FOREST_TOURIST_ATTRACTION_AT_OLD_FORGE%2C_NEW_YORK_IN_THE_ADIRONDACK_FOREST_PRESERVE_-_NARA_-_554454.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Enchanted_Forest_Water_Safari_Gate.jpg/960px-Enchanted_Forest_Water_Safari_Gate.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿迪朗达克观光铁路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Adirondack_Scenic_Railroad_Thendara.jpg/960px-Adirondack_Scenic_Railroad_Thendara.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "麦考利山观光缆车": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/MCCAULEY_MOUNTAIN%2C_NEW_YORK%2C_CHAIR_LIFT_GIVES_TOURISTS_A_PANORAMIC_VIEW_IN_THE_ADIRONDACK_FOREST_PRESERVE_-_NARA_-_554490.jpg/960px-MCCAULEY_MOUNTAIN%2C_NEW_YORK%2C_CHAIR_LIFT_GIVES_TOURISTS_A_PANORAMIC_VIEW_IN_THE_ADIRONDACK_FOREST_PRESERVE_-_NARA_-_554490.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家棒球名人堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/1937_all_stars_crop_FINAL2.jpg/960px-1937_all_stars_crop_FINAL2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/1936_Hall_of_Fame_Inductees.jpg/960px-1936_Hall_of_Fame_Inductees.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/Baseball_Hall_of_Fame_Plaque_Gallery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Baseball_Hall_of_Fame_interior%2C_Cooperstown%2C_NY.jpg/960px-Baseball_Hall_of_Fame_interior%2C_Cooperstown%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/fd/Carlton_Fisk_1976.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "道布尔迪球场": [
  "https://upload.wikimedia.org/wikipedia/commons/e/e3/Doubleday_Field_exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/a/a5/Doubleday_Field_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "奥齐戈湖": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Clarke_Point_from_Thurston_Hill_Road.JPG/960px-Clarke_Point_from_Thurston_Hill_Road.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Council-Rock-Famous-Meeting-Place-of-the-Indians-NYS-Historical-Marker-1932.jpg/960px-Council-Rock-Famous-Meeting-Place-of-the-Indians-NYS-Historical-Marker-1932.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Gen_Clinton%27s_Dam_Plaque.jpg/960px-Gen_Clinton%27s_Dam_Plaque.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Invasive_species_sign_at_Cooperstown_boat_launch.jpg/960px-Invasive_species_sign_at_Cooperstown_boat_launch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Lake_Otsego_-_tree_lawn_%28569771960%29.jpg/960px-Lake_Otsego_-_tree_lawn_%28569771960%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "农夫博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Farmers_Museum_entrance.jpg/960px-Farmers_Museum_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Farmers_Museum_village_green.jpg/960px-Farmers_Museum_village_green.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "费尼莫尔艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Fenimore_Art_Museum%2C_front_elevation.jpg/960px-Fenimore_Art_Museum%2C_front_elevation.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Robert_Fulton%2C_1806%2C_London%2C_England%2C_painted_by_Benjamin_West%2C_American%2C_1738-1820_Fenimore_Art_Museum%2C_Cooperstown%2C_N.Y._N0218.1961.jpg/960px-Robert_Fulton%2C_1806%2C_London%2C_England%2C_painted_by_Benjamin_West%2C_American%2C_1738-1820_Fenimore_Art_Museum%2C_Cooperstown%2C_N.Y._N0218.1961.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奥梅冈啤酒厂": [
  "https://upload.wikimedia.org/wikipedia/commons/a/a2/Ommegangale.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "豪洞穴": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Howe_Caverns.JPG/960px-Howe_Caverns.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Howe_Caverns_2.JPG/960px-Howe_Caverns_2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Howe_Caverns_3.JPG/960px-Howe_Caverns_3.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Howe_Caverns_Passage_1.jpg/960px-Howe_Caverns_Passage_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗萨蒙德·吉福德动物园": [
  "https://upload.wikimedia.org/wikipedia/commons/b/b9/Novisuccinea_chittenangoensis_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Rosamond_Gifford_Zoo.jpg/960px-Rosamond_Gifford_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Rosamond_Gifford_Zoo_Elephants.jpg/960px-Rosamond_Gifford_Zoo_Elephants.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "命运美国购物中心": [
  "https://upload.wikimedia.org/wikipedia/commons/d/df/Carousel_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "伊利运河博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/ErieCanalMuseumSyracuse.JPG/960px-ErieCanalMuseumSyracuse.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Erie_Canal_Boat_Bunk.jpg/960px-Erie_Canal_Boat_Bunk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Erie_Canal_Museum_barge_display.jpg/960px-Erie_Canal_Museum_barge_display.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Erie_Canal_museum_exterior.jpg/960px-Erie_Canal_museum_exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "锡拉丘兹科技博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Milton_J._Rubenstein_Museum_of_Science_%26_Technology.jpg/960px-Milton_J._Rubenstein_Museum_of_Science_%26_Technology.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Most_exhibits.jpg/960px-Most_exhibits.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "恐龙烧烤": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Dinosaur_Bar_B_Que_W125_St_jeh.jpg/960px-Dinosaur_Bar_B_Que_W125_St_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Dinosaur_bar-b-que_syracuse.jpg/960px-Dinosaur_bar-b-que_syracuse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Lehigh_Valley_Railroad_Station%2C_Rochester%2C_New_York.jpg/960px-Lehigh_Valley_Railroad_Station%2C_Rochester%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃弗森艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Everson_Museum_rear.jpg/960px-Everson_Museum_rear.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/ee/Lobby_of_the_Everson_Museum.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "锡拉丘兹大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Commander_Eileen_Collins_-_GPN-2000-001177.jpg/960px-Commander_Eileen_Collins_-_GPN-2000-001177.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Aaron_Sorkin_%2827566400913%29.jpg/960px-Aaron_Sorkin_%2827566400913%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Abraham_Lincoln_Statue_and_Maxwell_School%2C_Syracuse_University%2C_2012.jpg/960px-Abraham_Lincoln_Statue_and_Maxwell_School%2C_Syracuse_University%2C_2012.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Annual_Class_of_Syracuse_University%2C_July_1876%2C_from_Robert_N._Dennis_collection_of_stereoscopic_views.jpg/960px-Annual_Class_of_Syracuse_University%2C_July_1876%2C_from_Robert_N._Dennis_collection_of_stereoscopic_views.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Bird_Library_at_Syracuse_University_as_seen_from_the_university_place_walkway_01.jpg/960px-Bird_Library_at_Syracuse_University_as_seen_from_the_university_place_walkway_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "绿湖州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Golf_course_-_Green_Lakes_State_Park.jpg/960px-Golf_course_-_Green_Lakes_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Green-Lakes-BCA-sign.jpg/960px-Green-Lakes-BCA-sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/GreenLakesCCCbarracks34.jpg/960px-GreenLakesCCCbarracks34.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/GreenLakesDeadmanPoint.jpg/960px-GreenLakesDeadmanPoint.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/35/GreenLakesSPap04.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "斯卡尼阿特勒斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/28_-_42_East_Genesee_Street_Skaneateles.jpg/960px-28_-_42_East_Genesee_Street_Skaneateles.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/SkanHistAir800_no_frame.jpg/960px-SkanHistAir800_no_frame.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Skaneateles_Library_and_John_D._Barrow_Art_Gallery.jpg/960px-Skaneateles_Library_and_John_D._Barrow_Art_Gallery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Wooden_boats_Skaneateles_2007.jpg/960px-Wooden_boats_Skaneateles_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "塞尼卡福尔斯女权国家历史公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/WesleyanChapel.JPG/960px-WesleyanChapel.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/WesleyanChapelRestored.jpg/960px-WesleyanChapelRestored.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康奈尔大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/ADWhiteReadingRoom%2C_CornellUniversity.jpg/960px-ADWhiteReadingRoom%2C_CornellUniversity.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Akwe-kon_program_house%2C_Cornell_University.jpg/960px-Akwe-kon_program_house%2C_Cornell_University.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d8/Andrew_Dickson_White_1885.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Andrew_Dickson_White_statue_and_Goldwin_Smith_Hall.jpg/960px-Andrew_Dickson_White_statue_and_Goldwin_Smith_Hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Ann_Coulter_by_Gage_Skidmore.jpg/960px-Ann_Coulter_by_Gage_Skidmore.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "约翰逊艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Akwe-kon_program_house%2C_Cornell_University.jpg/960px-Akwe-kon_program_house%2C_Cornell_University.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/74/Artmuseum22.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Johnson-museum-of-art-cornell.JPG/960px-Johnson-museum-of-art-cornell.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/JohnsonMuseum1.jpg/960px-JohnsonMuseum1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/JohnsonMuseum2.jpg/960px-JohnsonMuseum2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康奈尔植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Akwe-kon_program_house%2C_Cornell_University.jpg/960px-Akwe-kon_program_house%2C_Cornell_University.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Cornell_Arboretum.jpg/960px-Cornell_Arboretum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Cornell_Plantations.jpg/960px-Cornell_Plantations.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Cornell_Plantations_lake.jpg/960px-Cornell_Plantations_lake.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Cornell_Plantations_sundial.jpg/960px-Cornell_Plantations_sundial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡斯卡迪拉峡谷步道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Ithaca_-_Cascadilla_Gorge_Trail.jpg/960px-Ithaca_-_Cascadilla_Gorge_Trail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Metal_plaque_for_the_Cascadilla_Glen_Trail_on_the_Cascadilla_Gorge_Trail.jpg/960px-Metal_plaque_for_the_Cascadilla_Glen_Trail_on_the_Cascadilla_Gorge_Trail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Waterfall_at_cascadilla_gorge_trail.jpg/960px-Waterfall_at_cascadilla_gorge_trail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Cascadilla_Creek_Gorge%2C_Spring_2026_%282%29.jpg/960px-Cascadilla_Creek_Gorge%2C_Spring_2026_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Cascadilla_Creek_Gorge%2C_Spring_2026_%281%29.jpg/960px-Cascadilla_Creek_Gorge%2C_Spring_2026_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伊萨卡瀑布": [
  "https://upload.wikimedia.org/wikipedia/commons/e/e7/Ithaca_Falls_Ithaca_New_York.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "伊萨卡公共区": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/1/15/Ithaca_Commons_Paonrama.jpg/960px-Ithaca_Commons_Paonrama.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Ithaca_Commons_%28New_York%29.jpg/960px-Ithaca_Commons_%28New_York%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Ithaca_Commons_view.jpg/960px-Ithaca_Commons_view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伊萨卡科学中心": [],
 "伊萨卡农夫市集": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Ithaca_Farmers_Market%2C_Steamboat_Landing%2C_Ithaca_NY.jpg/960px-Ithaca_Farmers_Market%2C_Steamboat_Landing%2C_Ithaca_NY.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Gooseberry_Cartons_at_Ithaca_Farmers_Market%2C_2025.jpg/960px-Gooseberry_Cartons_at_Ithaca_Farmers_Market%2C_2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Ithaca%2C_NY_-_Farmers_Market_03.jpg/960px-Ithaca%2C_NY_-_Farmers_Market_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Ithaca%2C_NY_-_Farmers_Market_01.jpg/960px-Ithaca%2C_NY_-_Farmers_Market_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Ithaca%2C_NY_-_Farmers_Market_02.jpg/960px-Ithaca%2C_NY_-_Farmers_Market_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康奈尔鸟类实验室": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Akwe-kon_program_house%2C_Cornell_University.jpg/960px-Akwe-kon_program_house%2C_Cornell_University.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Cornell_Lab_of_Ornithology_interior.JPG/960px-Cornell_Lab_of_Ornithology_interior.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Sapsucker_Woods.jpg/960px-Sapsucker_Woods.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伊萨卡地球博物馆": [
  "https://upload.wikimedia.org/wikipedia/en/d/dd/Whale2030.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/0/0c/Rocksands.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Cecil_A._Physis_2.jpg/960px-Cecil_A._Physis_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/93/Hyde_Park_Mastodon.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/0/04/Museum_of_the_Earth.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "酪乳瀑布州立公园": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/1/18/Buttermilk_Park.jpg/960px-Buttermilk_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/3/37/WaterfallIthacaNY.jpg/960px-WaterfallIthacaNY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Buttermilk_Falls%2C_June_2022.jpg/960px-Buttermilk_Falls%2C_June_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Buttermilk_Falls_1.JPG/960px-Buttermilk_Falls_1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Buttermilk_Falls_2.JPG/960px-Buttermilk_Falls_2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗伯特·特里曼州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/LowerFallsTremanPark.jpg/960px-LowerFallsTremanPark.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Lucifer_Falls%2C_Robert_Treman_State_Park.jpg/960px-Lucifer_Falls%2C_Robert_Treman_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Robert_H._Treman_State_Park%2C_NYS.jpg/960px-Robert_H._Treman_State_Park%2C_NYS.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Robert_H._Treman_State_Park_-_The_Old_Mill.jpg/960px-Robert_H._Treman_State_Park_-_The_Old_Mill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Robert_H._Treman_State_Park_in_Fall_2023_%281%29.jpg/960px-Robert_H._Treman_State_Park_in_Fall_2023_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "陶哈诺克瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Lower_Taughannock_Falls_April_2024.jpg/960px-Lower_Taughannock_Falls_April_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Taughannock_Falls%2C_Ulysses%2C_NY_-_2024.jpg/960px-Taughannock_Falls%2C_Ulysses%2C_NY_-_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Taughannock_Falls.JPG/960px-Taughannock_Falls.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Upper_falls_%28Taughannock_Falls_State_Park%29.jpg/960px-Upper_falls_%28Taughannock_Falls_State_Park%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沃特金斯峡谷": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Cavern_cascade_and_Long_Stairs%2C_Watkins_Glen%2C_N.Y%2C_by_Hope%2C_J._D.%2C_1846-1929.jpg/960px-Cavern_cascade_and_Long_Stairs%2C_Watkins_Glen%2C_N.Y%2C_by_Hope%2C_J._D.%2C_1846-1929.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Watkins_Glen_Spiral_Gorge.jpg/960px-Watkins_Glen_Spiral_Gorge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Watkins_Glen_State_Park_-_20200625_-_02.jpg/960px-Watkins_Glen_State_Park_-_20200625_-_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Watkins_Glen_State_Park_-_20200625_-_74.jpg/960px-Watkins_Glen_State_Park_-_20200625_-_74.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Watkins_Glen_by_Peter_Rivera.jpg/960px-Watkins_Glen_by_Peter_Rivera.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "塞尼卡湖游船": [],
 "塞尼卡湖酒庄之路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Seneca_Lake_vineyards.jpg/960px-Seneca_Lake_vineyards.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沃特金斯格伦国际赛道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Cars_drive_through_the_Esses_during_the_2014_Sahlen%27s_Six_Hours_of_The_Glen.jpg/960px-Cars_drive_through_the_Esses_during_the_2014_Sahlen%27s_Six_Hours_of_The_Glen.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Marcos_Ambrose_Celebrating_winning_the_2012_Finger_Lakes_355_at_the_Glen.jpg/960px-Marcos_Ambrose_Celebrating_winning_the_2012_Finger_Lakes_355_at_the_Glen.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/24/Start_Finish_line_at_Watkins_Glen_International.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Tom_pryce_watglen_75_full.jpg/960px-Tom_pryce_watglen_75_full.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Watkins_Glen_International_Garage_Area.jpg/960px-Watkins_Glen_International_Garage_Area.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "谢夸加瀑布": [],
 "康宁玻璃博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Christ_Falls_on_the_Road_to_Calvary_-_Google_Art_Project.jpg/960px-Christ_Falls_on_the_Road_to_Calvary_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Contemporary_Art_%2B_Design_Gallery%2C_Corning_Museum_of_Glass%2C_Corning%2C_New_York_-_20230117.jpg/960px-Contemporary_Art_%2B_Design_Gallery%2C_Corning_Museum_of_Glass%2C_Corning%2C_New_York_-_20230117.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1d/CorningGlassTower.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Corning_Museum_of_Glass_-_20220212_-_01_-_Exterior_seen_from_Centerway.jpg/960px-Corning_Museum_of_Glass_-_20220212_-_01_-_Exterior_seen_from_Centerway.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Corning_Museum_of_Glass_-_20220212_-_02_-_Gunnar_Birkets_addition_seen_from_Museum_Way.jpg/960px-Corning_Museum_of_Glass_-_20220212_-_02_-_Gunnar_Birkets_addition_seen_from_Museum_Way.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康宁市集街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Market_Street_Historic_District_Corning_NY_Nov_10.JPG/960px-Market_Street_Historic_District_Corning_NY_Nov_10.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗克韦尔博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/c/cd/Rockwell_Museum%2C_Corning%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "哈蒙兹波特与库卡湖": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Airmail%2C_Hammondsport%2C_NY%2C_July_18%2C_1930.jpg/960px-Airmail%2C_Hammondsport%2C_NY%2C_July_18%2C_1930.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Curtiss%27_flying_boat_at_Hammondsport_launch.jpg/960px-Curtiss%27_flying_boat_at_Hammondsport_launch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Hammondsport_Highschool%2C_1909.jpg/960px-Hammondsport_Highschool%2C_1909.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Hammondsport_map%2C_1873.jpg/960px-Hammondsport_map%2C_1873.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Keuka_Lake%2C_topographical_map.jpg/960px-Keuka_Lake%2C_topographical_map.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯特朗国家玩具博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/External_view_of_Museum_of_Play.jpg/960px-External_view_of_Museum_of_Play.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Strong_Museum_1.jpg/960px-Strong_Museum_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "乔治·伊士曼博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/16mm_film_collection_at_George_Eastman_House.jpg/960px-16mm_film_collection_at_George_Eastman_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/06/A%26P%2C_COFFEE%2C_SANTA_CLAUS.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/George-Eastman-House%3DExterior.JPG/960px-George-Eastman-House%3DExterior.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/GeorgeEastmanHouse.jpg/960px-GeorgeEastmanHouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗切斯特博物馆与科学中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/RMSC.jpg/960px-RMSC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Rochester_Museum_%26_Science_Center%2C_NY.jpg/960px-Rochester_Museum_%26_Science_Center%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗切斯特纪念美术馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Memorial_Art_Gallery_1968_entrance.JPG/960px-Memorial_Art_Gallery_1968_entrance.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Memorial_Art_Gallery_Cutler_Union_ballroom.JPG/960px-Memorial_Art_Gallery_Cutler_Union_ballroom.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Memorial_Art_Gallery_fountain_court.JPG/960px-Memorial_Art_Gallery_fountain_court.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Memorial_Art_Gallery_main_entrance.JPG/960px-Memorial_Art_Gallery_main_entrance.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Memorial_Art_Gallery_main_gallery_west_side.JPG/960px-Memorial_Art_Gallery_main_gallery_west_side.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗切斯特高瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/HighFallsRochesterNY_July_2010.JPG/960px-HighFallsRochesterNY_July_2010.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Huka_Falls.jpg/960px-Huka_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗切斯特公共市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Interior_concourse%2C_Rochester_Public_Market%2C_Rochester%2C_New_York_-_20191026.jpg/960px-Interior_concourse%2C_Rochester_Public_Market%2C_Rochester%2C_New_York_-_20191026.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/RochesterPublicMarketChristmas2018B.jpg/960px-RochesterPublicMarketChristmas2018B.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/RochesterPublicMarketFoodTruckRodeo2018EatGreekFoodTruck.jpg/960px-RochesterPublicMarketFoodTruckRodeo2018EatGreekFoodTruck.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "苏珊·安东尼故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Susan_B_Anthony_House.jpg/960px-Susan_B_Anthony_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗切斯特高地公园": [
  "https://upload.wikimedia.org/wikipedia/commons/0/07/Highland_Park_Reservoir_and_Gate_House%2C_Rochester%2C_NY.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Rochester_-_Lamberton_Conservatory.jpg/960px-Rochester_-_Lamberton_Conservatory.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Stairshighlandparkrochester2001.JPG/960px-Stairshighlandparkrochester2001.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗切斯特大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Eastman_School_of_Music_-_general_view.jpg/960px-Eastman_School_of_Music_-_general_view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/MemorialArtGallery2017.jpg/960px-MemorialArtGallery2017.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/RheesLibraryGreatHall.jpg/960px-RheesLibraryGreatHall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/RushRheesLibraryInWinterObliqueFromLeft.jpg/960px-RushRheesLibraryInWinterObliqueFromLeft.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/URMartinAnderson.jpg/960px-URMartinAnderson.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "塞内卡公园动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/African_Elephant_2018_Elesa_Kim_%2829%29.jpg/960px-African_Elephant_2018_Elesa_Kim_%2829%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/African_lion_Chester_2019_Elesa_Kim_%287%29.jpg/960px-African_lion_Chester_2019_Elesa_Kim_%287%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Giraffe_and_Zebra_2019_Wayne_Smith.jpg/960px-Giraffe_and_Zebra_2019_Wayne_Smith.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Red_Panda2.jpg/960px-Red_Panda2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Red_Panda_2019_Wayne_Smith_%284%29.jpg/960px-Red_Panda_2019_Wayne_Smith_%284%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "海风游乐园": [],
 "安大略湖滩公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Ontario_Beach_Park%2C_Rochester%2C_New_York_-_20201018_-_03.jpg/960px-Ontario_Beach_Park%2C_Rochester%2C_New_York_-_20201018_-_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Ontario_Beach_Park%2C_Rochester%2C_New_York_-_20201018_-_02.jpg/960px-Ontario_Beach_Park%2C_Rochester%2C_New_York_-_20201018_-_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Ontario_Beach_Park%2C_Rochester%2C_New_York_-_20201018_-_04.jpg/960px-Ontario_Beach_Park%2C_Rochester%2C_New_York_-_20201018_-_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ontario_Beach_Park%2C_Rochester%2C_New_York_-_20201018_-_05.jpg/960px-Ontario_Beach_Park%2C_Rochester%2C_New_York_-_20201018_-_05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Ontario_Beach_Park%2C_Rochester%2C_New_York_-_20201018_-_01.jpg/960px-Ontario_Beach_Park%2C_Rochester%2C_New_York_-_20201018_-_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "杰纳西乡村博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Genesee_Country_Village_Colonial.JPG/960px-Genesee_Country_Village_Colonial.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Genesee_Country_Village_Cottage.JPG/960px-Genesee_Country_Village_Cottage.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Genesee_Country_Village_Farm_Bedroom.JPG/960px-Genesee_Country_Village_Farm_Bedroom.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Genesee_Country_Village_Hamilton_House.JPG/960px-Genesee_Country_Village_Hamilton_House.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Genesee_Country_Village_Livingston_Backus_House.JPG/960px-Genesee_Country_Village_Livingston_Backus_House.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "索南伯格花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Sonnenberg-gardens-greenhouse.jpg/960px-Sonnenberg-gardens-greenhouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Sonnenberg_Mansion%2C_Canandaigua%2C_New_York.jpg/960px-Sonnenberg_Mansion%2C_Canandaigua%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Sonnenberg_Mansion%2C_Canandaigua%2C_New_York.jpg/960px-Sonnenberg_Mansion%2C_Canandaigua%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "莱奇沃思州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Cole_Thomas_Genesee_Scenery_1847.jpg/960px-Cole_Thomas_Genesee_Scenery_1847.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Genesee.JPG/960px-Genesee.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/William_Pryor_Letchworth.jpg/960px-William_Pryor_Letchworth.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Letchworth_Canyon.jpg/960px-Letchworth_Canyon.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Letchworth_State_Park_Middle_Falls_2002.jpeg/960px-Letchworth_State_Park_Middle_Falls_2002.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布法罗运河畔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Buffalo_Skyway-552043.jpg/960px-Buffalo_Skyway-552043.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Buffalo_maritime_center_launch.JPG/960px-Buffalo_maritime_center_launch.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Canalside_2.jpg/960px-Canalside_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Canalside_2015.jpg/960px-Canalside_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Canalside_Panorama_-_June_2017.jpg/960px-Canalside_Panorama_-_June_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "探索更多儿童博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Explore_%26_More_Children%27s_Museum%2C_Buffalo%2C_New_York_-_20191014.jpg/960px-Explore_%26_More_Children%27s_Museum%2C_Buffalo%2C_New_York_-_20191014.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Explore_%26_More_Children%27s_Museum_-_A_Studio_for_Anderson.jpg/960px-Explore_%26_More_Children%27s_Museum_-_A_Studio_for_Anderson.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Explore_%26_More_Children%27s_Museum_-_Buffalo_Innovation.jpg/960px-Explore_%26_More_Children%27s_Museum_-_Buffalo_Innovation.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Explore_%26_More_Children%27s_Museum_-_Driving_Buffalo%27s_Dreams.jpg/960px-Explore_%26_More_Children%27s_Museum_-_Driving_Buffalo%27s_Dreams.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Explore_%26_More_Children%27s_Museum_-_Waterwheel.jpg/960px-Explore_%26_More_Children%27s_Museum_-_Waterwheel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布法罗海军军事公园": [
  "https://upload.wikimedia.org/wikipedia/en/d/dd/Buffalo_and_Erie_County_Naval_%26_Military_Park_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/U.S.S._Little_Rock_6.jpg/960px-U.S.S._Little_Rock_6.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/USS_Boston_Sub_Sail.jpg/960px-USS_Boston_Sub_Sail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布法罗市政厅": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/20080307_Niagara_Square_to_Lafayette_Square.JPG/960px-20080307_Niagara_Square_to_Lafayette_Square.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Buffalo_City_Hall_from_street_level.jpg/960px-Buffalo_City_Hall_from_street_level.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/BuffaloEmblem.jpg/960px-BuffaloEmblem.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Buffalo_City_Hall%2C_Buffalo%2C_NY_-_IMG_3740.JPG/960px-Buffalo_City_Hall%2C_Buffalo%2C_NY_-_IMG_3740.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Buffalo_City_Hall_-_Council_Chambers.jpg/960px-Buffalo_City_Hall_-_Council_Chambers.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "船锚酒吧": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/AnchorBar.jpg/960px-AnchorBar.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Buffalo_wings.jpg/960px-Buffalo_wings.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "西奥多·罗斯福就职地": [
  "https://upload.wikimedia.org/wikipedia/commons/a/ab/Ansley-wilcox-house.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/2/26/Roosevelt_Wilcox_house.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Theodore_Roosevelt_Inaugural_National_Historic_Site.jpg/960px-Theodore_Roosevelt_Inaugural_National_Historic_Site.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布法罗科学博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/960px-Crab_Nebula.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Buffalo_Museum_of_Science_Dec_09.JPG/960px-Buffalo_Museum_of_Science_Dec_09.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Earth-moon.jpg/960px-Earth-moon.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/5f/He1523a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Solar_system.jpg/960px-Solar_system.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布法罗 AKG 美术馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Paul_Gauguin-_Manao_tupapau_%28The_Spirit_of_the_Dead_Keep_Watch%29.JPG/960px-Paul_Gauguin-_Manao_tupapau_%28The_Spirit_of_the_Dead_Keep_Watch%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/0/0a/Jean_Metzinger%2C_1912%2C_Danseuse_au_caf%C3%A9%2C_Dancer_in_a_caf%C3%A9%2C_oil_on_canvas%2C_146.1_x_114.3_cm%2C_Albright-Knox_Art_Gallery%2C_Buffalo%2C_New_York.jpg/960px-Jean_Metzinger%2C_1912%2C_Danseuse_au_caf%C3%A9%2C_Dancer_in_a_caf%C3%A9%2C_oil_on_canvas%2C_146.1_x_114.3_cm%2C_Albright-Knox_Art_Gallery%2C_Buffalo%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/2024.08.02_FirstFridayPhotos-1005.jpg/960px-2024.08.02_FirstFridayPhotos-1005.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/2024.08.02_FirstFridayPhotos-1011.jpg/960px-2024.08.02_FirstFridayPhotos-1011.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/2024.10.10_AKGCampusExteriorDronePhotos-1001.jpg/960px-2024.10.10_AKGCampusExteriorDronePhotos-1001.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "达尔文·马丁故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Barton_House%2C_Summit_Avenue%2C_Parkside%2C_Buffalo%2C_NY_-_52650616067.jpg/960px-Barton_House%2C_Summit_Avenue%2C_Parkside%2C_Buffalo%2C_NY_-_52650616067.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Carriage_House%2C_Darwin_D._Martin_House%2C_Jewett_Parkway%2C_Parkside%2C_Buffalo%2C_NY_-_52651385959.jpg/960px-Carriage_House%2C_Darwin_D._Martin_House%2C_Jewett_Parkway%2C_Parkside%2C_Buffalo%2C_NY_-_52651385959.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Carriage_House%2C_Darwin_D._Martin_House%2C_Jewett_Parkway%2C_Parkside%2C_Buffalo%2C_NY_-_52651594858.jpg/960px-Carriage_House%2C_Darwin_D._Martin_House%2C_Jewett_Parkway%2C_Parkside%2C_Buffalo%2C_NY_-_52651594858.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Conservatory%2C_Darwin_D._Martin_House%2C_Jewett_Parkway%2C_Parkside%2C_Buffalo%2C_NY_-_52651387564.jpg/960px-Conservatory%2C_Darwin_D._Martin_House%2C_Jewett_Parkway%2C_Parkside%2C_Buffalo%2C_NY_-_52651387564.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Darwin_D._Martin_House%2C_Jewett_Parkway%2C_Parkside%2C_Buffalo%2C_NY_-_52650618037.jpg/960px-Darwin_D._Martin_House%2C_Jewett_Parkway%2C_Parkside%2C_Buffalo%2C_NY_-_52650618037.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布法罗动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Atelopus_zeteki_2_-_Buffalo_Zoo.jpg/960px-Atelopus_zeteki_2_-_Buffalo_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Choloepus_didactylus_2_-_Buffalo_Zoo.jpg/960px-Choloepus_didactylus_2_-_Buffalo_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Dasyprocta_leporina_-_Buffalo_Zoo.jpg/960px-Dasyprocta_leporina_-_Buffalo_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Desert_iguana_-_Buffalo_Zoo.jpg/960px-Desert_iguana_-_Buffalo_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Entrance_Court_at_Buffalo_Zoo_Apr_13.jpg/960px-Entrance_Court_at_Buffalo_Zoo_Apr_13.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布法罗植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Buffalo_Botanical_Gardens.jpg/960px-Buffalo_Botanical_Gardens.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布法罗比尔队主场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Bills_Stadium_May26.jpg/960px-Bills_Stadium_May26.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/HighmarkBison.jpg/960px-HighmarkBison.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/HighmarkConcourse.jpg/960px-HighmarkConcourse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/HighmarkDay.jpg/960px-HighmarkDay.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/HighmarkNYOct.jpg/960px-HighmarkNYOct.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "东奥罗拉": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Aurora_Theatre_from_Main_Street.jpg/960px-Aurora_Theatre_from_Main_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Creek_from_Maple.jpg/960px-Creek_from_Maple.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/East_Aurora_Middle_School.jpg/960px-East_Aurora_Middle_School.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Knox_Farm_at_Night.jpg/960px-Knox_Farm_at_Night.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Millard_Fillmore_Presidential_Site%2C_East_Aurora_NY_2017.jpg/960px-Millard_Fillmore_Presidential_Site%2C_East_Aurora_NY_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "六旗达里恩湖乐园": [
  "https://upload.wikimedia.org/wikipedia/commons/a/a4/Boomerang_%28Darien_Lake%29_from_above.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Brain_Teaser_3.JPG/960px-Brain_Teaser_3.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Mind_Eraser.jpg/960px-Mind_Eraser.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/OCC_Motocoaster.jpg/960px-OCC_Motocoaster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Predator_lift_hill.JPG/960px-Predator_lift_hill.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "尼亚加拉瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Niagara_Falls_2009.jpg/960px-Niagara_Falls_2009.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Niagara_Falls_Visitor_Center_in_winter.jpg/960px-Niagara_Falls_Visitor_Center_in_winter.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "雾中少女号": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/James_V._Glynn_on_the_James_V._Glynn.jpg/960px-James_V._Glynn_on_the_James_V._Glynn.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Maid_of_the_Mist%2C_Niagara_Falls%2C_U.S.A%2C_by_American_Stereoscopic_Co.%2C_fl._1896-1906.jpg/960px-Maid_of_the_Mist%2C_Niagara_Falls%2C_U.S.A%2C_by_American_Stereoscopic_Co.%2C_fl._1896-1906.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Maid_of_the_Mist_1976.jpg/960px-Maid_of_the_Mist_1976.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/3f/Maid_of_the_Mist_8_1_20.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Maid_of_the_Mist_I_%28U%26U%29.jpg/960px-Maid_of_the_Mist_I_%28U%26U%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "尼亚加拉观景塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Niagara_Falls_observatory_tower.JPG/960px-Niagara_Falls_observatory_tower.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/The_Inclined_Railway%2C_Prospect_Park%2C_by_Barker%2C_George%2C_1844-1894_%281%29.jpg/960px-The_Inclined_Railway%2C_Prospect_Park%2C_by_Barker%2C_George%2C_1844-1894_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "山羊岛": [
  "https://upload.wikimedia.org/wikipedia/commons/e/ee/1832_Niagara_byPendleton.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/AERIAL_VIEW_OF_NIAGARA_FALLS_SHOWING_THE_AMERICAN_FALLS_%28UPPER_LEFT%29_AND_THE_CANADIAN_OR_HORSESHOE_FALLS-_%28CENTER%29_-_NARA_-_549473_02.jpg/960px-AERIAL_VIEW_OF_NIAGARA_FALLS_SHOWING_THE_AMERICAN_FALLS_%28UPPER_LEFT%29_AND_THE_CANADIAN_OR_HORSESHOE_FALLS-_%28CENTER%29_-_NARA_-_549473_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Goat_Island%2C_New_York_%282009%29.jpg/960px-Goat_Island%2C_New_York_%282009%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Goat_Island_Bridge_Niagara_Falls_082025.jpg/960px-Goat_Island_Bridge_Niagara_Falls_082025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Niagara-boundary-1819.jpg/960px-Niagara-boundary-1819.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "风之洞": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/15_23_0832_cave_of_winds.jpg/960px-15_23_0832_cave_of_winds.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/15_23_0848_cave_of_winds.jpg/960px-15_23_0848_cave_of_winds.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/f0/CaveOftheWinds.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Cave_of_the_Winds%2C_by_Barker%2C_George%2C_1844-1894.jpg/960px-Cave_of_the_Winds%2C_by_Barker%2C_George%2C_1844-1894.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Cave_of_the_Winds_elevator_building_in_winter.jpg/960px-Cave_of_the_Winds_elevator_building_in_winter.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "彩虹桥": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Follow_Stairs_to_USA.jpg/960px-Follow_Stairs_to_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Niagara_Falls_%28Ontario%29_Border_Station.jpg/960px-Niagara_Falls_%28Ontario%29_Border_Station.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/RainbowBridge_NiagaraFalls.jpg/960px-RainbowBridge_NiagaraFalls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Rainbow_Bridge.jpg/960px-Rainbow_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Rainbow_Bridge_%26_American_Falls_at_Night.JPG/960px-Rainbow_Bridge_%26_American_Falls_at_Night.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "尼亚加拉水族馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Aquarium_at_Niagara_Falls_IMG_1390.JPG/960px-Aquarium_at_Niagara_Falls_IMG_1390.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "尼亚加拉地下铁路遗产中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Niagara_Falls_Underground_Railroad_Heritage_Center_entrance.jpg/960px-Niagara_Falls_Underground_Railroad_Heritage_Center_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Niagara_Falls_Underground_Railroad_Heritage_Center_interior.jpg/960px-Niagara_Falls_Underground_Railroad_Heritage_Center_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "漩涡州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Whirlpool_State_Park.jpg/960px-Whirlpool_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "尼亚加拉电力展览馆": [
  "https://upload.wikimedia.org/wikipedia/commons/e/e1/Cataratas_del_niagara_desde_canada.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "尼亚加拉瀑布时尚奥特莱斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Karcher_Mall.JPG/960px-Karcher_Mall.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Niagra_Falls_Factory_Outlet_Mall.JPG/960px-Niagra_Falls_Factory_Outlet_Mall.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "洛克波特运河船闸": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Flight_of_five_at_Lockport.JPG/960px-Flight_of_five_at_Lockport.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "博尔特城堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/1000_Islands._Boldt_Castle_-_St_Lawrence_River%2C_USA_-_panoramio.jpg/960px-1000_Islands._Boldt_Castle_-_St_Lawrence_River%2C_USA_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/BoldtCastle_aerial.jpg/960px-BoldtCastle_aerial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Boldt_Alsterturm_1_db.jpg/960px-Boldt_Alsterturm_1_db.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Boldt_Castle_on_Heart_Island_01.JPG/960px-Boldt_Castle_on_Heart_Island_01.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Boldt_Castle_on_Heart_Island_02.JPG/960px-Boldt_Castle_on_Heart_Island_02.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "千岛游船": [],
 "亚历山德里亚湾": [
  "https://upload.wikimedia.org/wikipedia/en/a/a6/Tour_Boat_passing_Longue_Vue_Island_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Alexandria_bay_saint_lawrence_uncle_sam_05.07.2012.jpg/960px-Alexandria_bay_saint_lawrence_uncle_sam_05.07.2012.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Alexbaypan.JPG/960px-Alexbaypan.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Boldt_Castle%27s_Yacht_House.jpg/960px-Boldt_Castle%27s_Yacht_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Boldt_Castle_at_20_below_F.jpg/960px-Boldt_Castle_at_20_below_F.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "辛格城堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Singer_Castle.JPG/960px-Singer_Castle.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Singer_Castle_4.jpg/960px-Singer_Castle_4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "韦尔斯利岛州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Gfp-new-york-wellesley-island-state-park-lake-and-shore.jpg/960px-Gfp-new-york-wellesley-island-state-park-lake-and-shore.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "克莱顿": [
  "https://upload.wikimedia.org/wikipedia/commons/8/8e/RW%26O_eastern_divisions%2C_1889.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "克莱顿古董船博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Aerial_of_the_Antique_Boat_Museum%2C_Clayton%2C_NY_13624.JPG/960px-Aerial_of_the_Antique_Boat_Museum%2C_Clayton%2C_NY_13624.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨基茨港": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/SACKETTS_HARBOR_BATTLEFIELD.jpg/960px-SACKETTS_HARBOR_BATTLEFIELD.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "自由州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/CRRNJ_Terminal%2C_Liberty_State_Park%2C_Jersey_City_NJ.jpg/960px-CRRNJ_Terminal%2C_Liberty_State_Park%2C_Jersey_City_NJ.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Central_Railroad_of_New_Jersey_Ferry_Terminal.jpg/960px-Central_Railroad_of_New_Jersey_Ferry_Terminal.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Central_Railroad_of_New_Jersey_Terminal_-_22_Sept._2012.jpg/960px-Central_Railroad_of_New_Jersey_Terminal_-_22_Sept._2012.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Common_tern_in_flight_with_Manhattan_in_the_background.jpg/960px-Common_tern_in_flight_with_Manhattan_in_the_background.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Ellis_island_air_photo.jpg/960px-Ellis_island_air_photo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新泽西中央铁路总站": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/127_READING_RAILROAD_SYSTEM_LEHIGH_VALLEY_DIVISION._DEPOT_IN_JERSEY_CITY.JPG/960px-127_READING_RAILROAD_SYSTEM_LEHIGH_VALLEY_DIVISION._DEPOT_IN_JERSEY_CITY.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/96/B%26O_Royal_Blue_in_1898.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/CNJRR_Terminal_Jersey_City_NJ.jpg/960px-CNJRR_Terminal_Jersey_City_NJ.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/CRR_NJ_Fence.JPG/960px-CRR_NJ_Fence.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/CRR_NJ_back.JPG/960px-CRR_NJ_back.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "自由科学中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Climbing_course_at_Liberty_Science_Center.jpg/960px-Climbing_course_at_Liberty_Science_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d6/Hoberman_Sphere_at_Liberty_Science_Center%2C_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Liberty_Science_Center_Jersey_City_October_2020_panorama_1.jpg/960px-Liberty_Science_Center_Jersey_City_October_2020_panorama_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "交易广场滨水步道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/911_from_the_Jersey_City_the_place_where_the_twin_towers_were.jpg/960px-911_from_the_Jersey_City_the_place_where_the_twin_towers_were.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Colgate-clock.jpg/960px-Colgate-clock.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Hudson_bergen_exchange_place.jpg/960px-Hudson_bergen_exchange_place.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Jersey_City.JPG/960px-Jersey_City.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Jersey_City_skyline%2C_Exchange_Place_waterfront_at_sunset_%28cropped%29.jpg/960px-Jersey_City_skyline%2C_Exchange_Place_waterfront_at_sunset_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "霍博肯滨水区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Pier_A_Park_lawn_%26_gazebo_Hoboken_NJ.jpg/960px-Pier_A_Park_lawn_%26_gazebo_Hoboken_NJ.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Looking_along_the_south_side_of_Pier_45_toward_Jersey_City_-_NYC_Pier_40_and_New_Jersey_from_the_north_-_pano_extending_to_Pier_40.jpg/960px-Looking_along_the_south_side_of_Pier_45_toward_Jersey_City_-_NYC_Pier_40_and_New_Jersey_from_the_north_-_pano_extending_to_Pier_40.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Looking_along_the_south_side_of_Pier_45_toward_Jersey_City.jpg/960px-Looking_along_the_south_side_of_Pier_45_toward_Jersey_City.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/View_from_the_Hudson_River_Waterfront_Walkway_04.jpg/960px-View_from_the_Hudson_River_Waterfront_Walkway_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/View_from_the_Hudson_River_Waterfront_Walkway_02.jpg/960px-View_from_the_Hudson_River_Waterfront_Walkway_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡洛烘焙坊": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Carlo%27s_Bake_Shop_%2855191652475%29.jpg/960px-Carlo%27s_Bake_Shop_%2855191652475%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "威霍肯汉密尔顿公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Hamilton_Park%2C_Weehawken%2C_NJ%2C_Manhattan_at_the_Blue_Hour_%2822537760447%29.jpg/960px-Hamilton_Park%2C_Weehawken%2C_NJ%2C_Manhattan_at_the_Blue_Hour_%2822537760447%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/7e/Hamilton_Park%2C_Jersey_City.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Hamilton_Park%2C_Weehawken%2C_NJ%2C_Manhattan_Skyline%2C_and_Cruise_Ship_%2822777015905%29.jpg/960px-Hamilton_Park%2C_Weehawken%2C_NJ%2C_Manhattan_Skyline%2C_and_Cruise_Ship_%2822777015905%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Hamilton_Park%2C_Weehawken%2C_NJ-_Manhattan%2C_the_Photographer_and_his_Lady_Friend_Helper_%2822662503780%29.jpg/960px-Hamilton_Park%2C_Weehawken%2C_NJ-_Manhattan%2C_the_Photographer_and_his_Lady_Friend_Helper_%2822662503780%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/2021-05-14_09_36_12_View_northeast_across_the_Hudson_River_towards_Manhattan_from_Hamilton_Park_in_Weehawken%2C_Hudson_County%2C_New_Jersey.jpg/960px-2021-05-14_09_36_12_View_northeast_across_the_Hudson_River_towards_Manhattan_from_Hamilton_Park_in_Weehawken%2C_Hudson_County%2C_New_Jersey.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美国梦购物中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/American_Dream_Mall%2C_Drone_Aerial_at_NJ-3_%28May_2026%29.jpg/960px-American_Dream_Mall%2C_Drone_Aerial_at_NJ-3_%28May_2026%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/American_Dream_Meadowlands_Mall_011.jpg/960px-American_Dream_Meadowlands_Mall_011.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/American_Dream_Meadowlands_Mall_015.jpg/960px-American_Dream_Meadowlands_Mall_015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/American_Dream_Meadowlands_logo.jpg/960px-American_Dream_Meadowlands_logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/American_Dream_Meadowlands_shopping_mall_from_first_floor.jpeg/960px-American_Dream_Meadowlands_shopping_mall_from_first_floor.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大都会人寿体育场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Barclays_Center_western_side.jpg/960px-Barclays_Center_western_side.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Citi_Field_and_Apple.JPG/960px-Citi_Field_and_Apple.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/FIFAAH-06520_President_Donald_J._Trump_and_First_Lady_Melania_Trump_attend_the_FIFA_World_Cup_Final.jpg/960px-FIFAAH-06520_President_Donald_J._Trump_and_First_Lady_Melania_Trump_attend_the_FIFA_World_Cup_Final.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Giant%27s_Stadium_Old_and_New.jpg/960px-Giant%27s_Stadium_Old_and_New.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Jets-Cowboys_Pregame.jpg/960px-Jets-Cowboys_Pregame.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "泽西花园奥特莱斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Crowds_at_the_Mills_04.jpg/960px-Crowds_at_the_Mills_04.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d2/JerseyGardensLogo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/The_Mills_at_Jersey_Gardens%2C_Food_court_-_panoramio.jpg/960px-The_Mills_at_Jersey_Gardens%2C_Food_court_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/The_Mills_at_Jersey_Gardens_-_panoramio_%281%29.jpg/960px-The_Mills_at_Jersey_Gardens_-_panoramio_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布兰奇布鲁克公园樱花": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/2025-09-12_12_26_19_Aerial_view_of_Branch_Brook_Park_within_the_northern_portion_of_Newark%2C_Essex_County%2C_New_Jersey_from_an_aircraft_which_just_departed_from_Newark_Liberty_International_Airport.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Ballantine_Gates_%40_Branch_Brook_Park.JPG/960px-Ballantine_Gates_%40_Branch_Brook_Park.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d4/Branch_Brook_Park.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/b/bf/Branchbrook_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Essex_County_Cherry_Blossom_Center_jeh.jpg/960px-Essex_County_Cherry_Blossom_Center_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "爱迪生国家历史公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Edison_home_NJ.jpg/960px-Edison_home_NJ.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Edison_labs_Main_St_Lakeside_Av_jeh.jpg/960px-Edison_labs_Main_St_Lakeside_Av_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/NHP_map_of_Thomas_Edison_National_Historical_Park.jpg/960px-NHP_map_of_Thomas_Edison_National_Historical_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Thomas_Edison_NHP_NJ2.jpg/960px-Thomas_Edison_NHP_NJ2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "龟背动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Bird_Feeding_at_Turtle_Back_Zoo_%288083114554%29.jpg/960px-Bird_Feeding_at_Turtle_Back_Zoo_%288083114554%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Carousel%2C_Turtle_Back_Zoo_-NJ_%2823361419063%29.jpg/960px-Carousel%2C_Turtle_Back_Zoo_-NJ_%2823361419063%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/e2/Peacock_%283679776129%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Penguins%2C_Turtle_Back_Zoo_-NJ_%2823986197075%29.jpg/960px-Penguins%2C_Turtle_Back_Zoo_-NJ_%2823986197075%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Prairie_Dogs%2C_Turtle_Back_Zoo_-NJ_%2823361388973%29.jpg/960px-Prairie_Dogs%2C_Turtle_Back_Zoo_-NJ_%2823361388973%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帕特森大瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/A_Cloudy_Day_at_Paterson_Great_Falls_National_Historical_Park.jpg/960px-A_Cloudy_Day_at_Paterson_Great_Falls_National_Historical_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/ae/Drinking_water.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Great_Falls_of_Paterson_2016.jpg/960px-Great_Falls_of_Paterson_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Great_Falls_of_the_Passaic_River%2C_April_18%2C_2007.jpg/960px-Great_Falls_of_the_Passaic_River%2C_April_18%2C_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Great_Falls_of_the_Passaic_River_after_Hurricane_Irene.jpg/960px-Great_Falls_of_the_Passaic_River_after_Hurricane_Irene.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "莫里斯敦国家历史公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Ford_Mansion%2C_Morristown%2C_NJ_-_looking_north.jpg/960px-Ford_Mansion%2C_Morristown%2C_NJ_-_looking_north.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Washington_Museum_Morristown_NHP_NJ1.jpg/960px-Washington_Museum_Morristown_NHP_NJ1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "山溪度假村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Mountain_Creek_from_Kittatinny_Mountain.jpg/960px-Mountain_Creek_from_Kittatinny_Mountain.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/The_Appalachian.jpg/960px-The_Appalachian.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Vernon_Valley_from_Mtn_Creek.jpg/960px-Vernon_Valley_from_Mtn_Creek.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "高点州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/High_point_monument.jpg/960px-High_point_monument.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/View_of_the_High_Point_Monument_from_the_Appalachian_Trail.jpg/960px-View_of_the_High_Point_Monument_from_the_Appalachian_Trail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯特林山矿业博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Main_Shaft_Access%2C_Sterling_Hill_Mining_Museum%2C_Ogdensburg%2C_NJ_-_2025.jpg/960px-Main_Shaft_Access%2C_Sterling_Hill_Mining_Museum%2C_Ogdensburg%2C_NJ_-_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Passaic_Mine%2C_Sterling_Hill_Mining_Museum%2C_Ogdensburg%2C_NJ_-_2025.jpg/960px-Passaic_Mine%2C_Sterling_Hill_Mining_Museum%2C_Ogdensburg%2C_NJ_-_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Sterling_Hill_Mining_Museum%2C_Visitor_Center%2C_Ogdensburg%2C_NJ_-_2025.jpg/960px-Sterling_Hill_Mining_Museum%2C_Visitor_Center%2C_Ogdensburg%2C_NJ_-_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Sterling_Mine%2C_Ogdensburg%2C_NJ_-_information_sign.jpg/960px-Sterling_Mine%2C_Ogdensburg%2C_NJ_-_information_sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/The_Edison_Tunnel%2C_Sterling_Hill_Mining_Museum%2C_Ogdensburg%2C_NJ_-_2025.jpg/960px-The_Edison_Tunnel%2C_Sterling_Hill_Mining_Museum%2C_Ogdensburg%2C_NJ_-_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "霍普梦幻乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Train_at_the_Land_of_Make_Believe.jpg/960px-Train_at_the_Land_of_Make_Believe.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "普林斯顿大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Michelle_Obama_2013_official_portrait.jpg/960px-Michelle_Obama_2013_official_portrait.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Elena_Kagan_Official_SCOTUS_Portrait_%282013%29.jpg/960px-Elena_Kagan_Official_SCOTUS_Portrait_%282013%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Aula_Nassovica.jpg/960px-Aula_Nassovica.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Cannon_Green_and_Nassau_Hall%2C_Princeton_University.jpg/960px-Cannon_Green_and_Nassau_Hall%2C_Princeton_University.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "普林斯顿大学艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/1530%2C_Michelangelo_Buonarroti%2C_Bust_of_a_Youth_and_Caricature_Head_of_an_Old_Man%2C_Both_in_Left_Profile.jpg/960px-1530%2C_Michelangelo_Buonarroti%2C_Bust_of_a_Youth_and_Caricature_Head_of_an_Old_Man%2C_Both_in_Left_Profile.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/1859%2C_Durand%2C_Asher_Brown%2C_Landscape.jpg/960px-1859%2C_Durand%2C_Asher_Brown%2C_Landscape.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/1888%2C_C%C3%A9zanne%2C_Three_Pears.jpg/960px-1888%2C_C%C3%A9zanne%2C_Three_Pears.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/1890%2C_Degas%2C_After_the_Bath%2C_Woman_Drying_Herself.jpg/960px-1890%2C_Degas%2C_After_the_Bath%2C_Woman_Drying_Herself.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/1896%2C_Degas%2C_Bather_%28Standing_Female_Nude%29.jpg/960px-1896%2C_Degas%2C_Bather_%28Standing_Female_Nude%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "普林斯顿大学教堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Chapel_Princeton_University.jpg/960px-Chapel_Princeton_University.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/East_Pyne_Straight.jpg/960px-East_Pyne_Straight.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Princeton_Battle_Field_10.jpg/960px-Princeton_Battle_Field_10.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Princeton_University_Chapel%2C_December_2025_%28Aerial%29.jpg/960px-Princeton_University_Chapel%2C_December_2025_%28Aerial%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Princeton_University_Chapel-_West_%2855143707232%29.jpg/960px-Princeton_University_Chapel-_West_%2855143707232%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帕尔默广场与拿骚街": [
  "https://upload.wikimedia.org/wikipedia/commons/6/61/Baker%27s_Alley.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/3/3c/Palmer_Square_Townhomes_Exterior_a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Palmer_Square_in_Princeton.jpg/960px-Palmer_Square_in_Princeton.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Post_Office_%28Princeton%2C_New_Jersey%29.jpg/960px-Post_Office_%28Princeton%2C_New_Jersey%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Post_Office_mural_%28Princeton%2C_New_Jersey%29.jpg/960px-Post_Office_mural_%28Princeton%2C_New_Jersey%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "爱因斯坦故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Albert-einstein-house.JPG/960px-Albert-einstein-house.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/ea/Nehru_and_Indira_Gandhi_visit_Einstein.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Princeton_Battle_Field_10.jpg/960px-Princeton_Battle_Field_10.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "普林斯顿战场州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/PrincetonBattleb.jpg/960px-PrincetonBattleb.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Princeton_Battle_Field_10.jpg/960px-Princeton_Battle_Field_10.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Princeton_Battlefield_-_The_Clarke_House.jpg/960px-Princeton_Battlefield_-_The_Clarke_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Princeton_Battlefield_State_Park_%28Princeton%2C_NJ%29.JPG/960px-Princeton_Battlefield_State_Park_%28Princeton%2C_NJ%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新泽西雕塑公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/2024_Grounds_for_Sculpture_%E2%80%94_Gazebo.jpg/960px-2024_Grounds_for_Sculpture_%E2%80%94_Gazebo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/A_GFS_resident_peacock_shows_off_6-8-2014.jpg/960px-A_GFS_resident_peacock_shows_off_6-8-2014.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/A_GFS_resident_peacock_shows_off_to_visitors_6-8-2014.jpg/960px-A_GFS_resident_peacock_shows_off_to_visitors_6-8-2014.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Grounds_for_Sculpture_foliage.JPG/960px-Grounds_for_Sculpture_foliage.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "特休恩果园": [],
 "新泽西州立博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/New_Jersey_State_Museum_%2855142209994%29.jpg/960px-New_Jersey_State_Museum_%2855142209994%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "桑迪胡克": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Sandy_Hook_Aerial_1_%2811022025%29.jpg/960px-Sandy_Hook_Aerial_1_%2811022025%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Abandoned_mortar_battery_Sandy_Hook_2.jpg/960px-Abandoned_mortar_battery_Sandy_Hook_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/53/Aiming_14_gun%2C_Sandy_Hook%2C_Bain_News_Service.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Episcopal_Church_of_Middletown%2C_NJ.jpg/960px-Episcopal_Church_of_Middletown%2C_NJ.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Historic_Gun%2C_Sandy_Hook%2C_NJ_-_panoramio.jpg/960px-Historic_Gun%2C_Sandy_Hook%2C_NJ_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿斯伯里帕克": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/2018-05-25_12_27_58_View_north_along_New_Jersey_State_Route_71_%28Main_Street%29_at_Monmouth_County_Route_16_%28Asbury_Avenue%29_in_Asbury_Park%2C_Monmouth_County%2C_New_Jersey.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/943_AP_Boardwalk.JPG/960px-943_AP_Boardwalk.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/a4/APFD.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/8/84/Asbury-GirlsOutside_TheBerkeley.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/c/c0/AsburyBeach.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "海洋格罗夫": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Bishop_Janes_Tabernacle.jpg/960px-Bishop_Janes_Tabernacle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Glimpses_of_New_Jersey_coast_resorts._A_collection_of_choice_photographic_views_of_Asbury_Park%2C_Ocean_Grove%2C_Avon%2C_Belmar%2C_Spring_Lake%2C_Sea_Girt%2C_Allenhurst%2C_Interlaken%2C_Deal%2C_Elberon%2C_Hollywood%2C_%2814597175627%29.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Nagle%27s_Apothecary_Cafe_-_Fountain_ice_cream_-.jpg/960px-Nagle%27s_Apothecary_Cafe_-_Fountain_ice_cream_-.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/North_End_Hotel_%28Ocean_Grove_NJ%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/OGFeb2006_005.jpg/960px-OGFeb2006_005.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波因特普莱森特海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/2025-08-23_11_26_19_View_south_along_Jenkinson%27s_Boardwalk_at_Parkway_in_Point_Pleasant_Beach%2C_Ocean_County%2C_New_Jersey.jpg/960px-2025-08-23_11_26_19_View_south_along_Jenkinson%27s_Boardwalk_at_Parkway_in_Point_Pleasant_Beach%2C_Ocean_County%2C_New_Jersey.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Flitzer_roller_coaster_Jenkinson%27s_Boardwalk_view_from_street.jpg/960px-Flitzer_roller_coaster_Jenkinson%27s_Boardwalk_view_from_street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Patriot%27s_Run_Jenkinson%27s_Boardwalk_inside_park.jpg/960px-Patriot%27s_Run_Jenkinson%27s_Boardwalk_inside_park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Shark_Escape_train_at_Jenkinson%27s_Boardwalk.jpg/960px-Shark_Escape_train_at_Jenkinson%27s_Boardwalk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Tidal_Wave_roller_coaster_at_Jenkinson%27s_Boardwalk.jpg/960px-Tidal_Wave_roller_coaster_at_Jenkinson%27s_Boardwalk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "锡赛德海茨": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/2021-09-21_14_19_31_View_north_along_New_Jersey_State_Route_35_from_the_overpass_for_New_Jersey_State_Route_37_along_the_border_of_Berkeley_Township_and_Seaside_Heights_in_Ocean_County%2C_New_Jersey.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9f/Casino_Pier_Boardwalk%2C_Aug_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/2/20/Casino_Pier_Boardwalk_Under_Repairs_Following_the_Fire%2C_June_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/95/Casino_Pier_Familyfunandsunresort.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Hurricane_Sandy_New_Jersey_Pier_cropped.jpg/960px-Hurricane_Sandy_New_Jersey_Pier_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "岛滩州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/2013-08-21_12_34_24_Wetlands_along_Barnegat_Bay_near_the_southern_end_of_Island_Beach_State_Park%2C_New_Jersey.jpg/960px-2013-08-21_12_34_24_Wetlands_along_Barnegat_Bay_near_the_southern_end_of_Island_Beach_State_Park%2C_New_Jersey.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/2013-08-21_14_49_33_View_north_up_the_beach_from_the_middle_of_the_beach_at_Bathing_Beach_Number_1_in_Island_Beach_State_Park.jpg/960px-2013-08-21_14_49_33_View_north_up_the_beach_from_the_middle_of_the_beach_at_Bathing_Beach_Number_1_in_Island_Beach_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/IslandBeachRoad.jpg/960px-IslandBeachRoad.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴尼加特灯塔与长滩岛": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/1/1d/Long_Beach_Island.JPG/960px-Long_Beach_Island.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Barnegat_Light_HDR.jpg/960px-Barnegat_Light_HDR.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Barnegat_Light_House_interior.JPG/960px-Barnegat_Light_House_interior.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Barnegat_Light_Interpretive_Center.jpg/960px-Barnegat_Light_Interpretive_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Barnegate_Light_at_Sunrise.jpg/960px-Barnegate_Light_at_Sunrise.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "六旗大冒险乐园": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/4/4a/Great_Adventure_May_6%2C_2007.jpg/960px-Great_Adventure_May_6%2C_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/BBNP2006.jpg/960px-BBNP2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/El_Toro%2C_Kingda_Ka%2C_and_Sky_Ride_in_2023.jpg/960px-El_Toro%2C_Kingda_Ka%2C_and_Sky_Ride_in_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/FantasyForestGADV.jpg/960px-FantasyForestGADV.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/54/Fender_Benders_ride_at_Six_Flags_Great_Adventure.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "阿莱尔历史村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Row_Homes.jpg/960px-Row_Homes.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大西洋城木板道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/AC_boardwalk.jpg/960px-AC_boardwalk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Atlantic_City_Boardwalk_view_south_from_Caesars_Atlantic_City_by_Silveira_Neto_June_24_2012.jpg/960px-Atlantic_City_Boardwalk_view_south_from_Caesars_Atlantic_City_by_Silveira_Neto_June_24_2012.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/RPPC_1908_Atlantic_City_NJ.jpg/960px-RPPC_1908_Atlantic_City_NJ.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/The_Street_railway_journal_%281907%29_%2814760039155%29.jpg/960px-The_Street_railway_journal_%281907%29_%2814760039155%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "钢铁码头": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/AC_Steel-Pier_Ferris-Wheel.jpg/960px-AC_Steel-Pier_Ferris-Wheel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/AC_boardwalk.jpg/960px-AC_boardwalk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Steel_Pier_1910s_edit.jpg/960px-Steel_Pier_1910s_edit.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Steel_Pier_Atlantic_City_from_entrance.jpg/960px-Steel_Pier_Atlantic_City_from_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大西洋城赌场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Borgata.jpg/960px-Borgata.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/a3/Borgata_Slots%2C_Atlantic_City%2C_Feb_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Borgata_Water_Club_ext_2016.jpg/960px-Borgata_Water_Club_ext_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Borgata_ac.jpg/960px-Borgata_ac.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿布西肯灯塔": [
  "https://upload.wikimedia.org/wikipedia/commons/e/eb/ABSECON_72_500.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Abescon_Light_HABS_Boucher.jpg/960px-Abescon_Light_HABS_Boucher.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Abescon_Light_HABS_drawing.jpg/960px-Abescon_Light_HABS_drawing.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/3f/Sandy_Hook_Lighthouse_2004.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "大西洋城坦格奥特莱斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/AC_boardwalk.jpg/960px-AC_boardwalk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Tanger_Outlets_The_Walk.jpg/960px-Tanger_Outlets_The_Walk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Thewalk.jpg/960px-Thewalk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "露西大象": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/2025-04-28_12_38_15_Right_and_front_side_of_Lucy_the_Elephant_in_Margate_City%2C_Atlantic_County%2C_New_Jersey.jpg/960px-2025-04-28_12_38_15_Right_and_front_side_of_Lucy_the_Elephant_in_Margate_City%2C_Atlantic_County%2C_New_Jersey.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/8a/Lucy-USpatent268503_1882.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Lucy_the_Elephant_NJ7.jpg/960px-Lucy_the_Elephant_NJ7.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/07/Lucy_the_Margate_Elephant_HABS_NJ%2C1-MARGCI%2C1-7.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "海洋城木板道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/2018-08-09_17_08_56_View_south_along_New_Jersey_State_Route_52_%28Howard_Stainton_Memorial_Causeway%29_in_Ocean_City%2C_Cape_May_County%2C_New_Jersey.jpg/960px-2018-08-09_17_08_56_View_south_along_New_Jersey_State_Route_52_%28Howard_Stainton_Memorial_Causeway%29_in_Ocean_City%2C_Cape_May_County%2C_New_Jersey.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Asbury_Avenue_NB_past_9th_Street_Ocean_City_NJ.jpeg/960px-Asbury_Avenue_NB_past_9th_Street_Ocean_City_NJ.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Gay_Talese_by_David_Shankbone.jpg/960px-Gay_Talese_by_David_Shankbone.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Ocean_City_City_Hall_NJ.JPG/960px-Ocean_City_City_Hall_NJ.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Ocean_City_High_School.JPG/960px-Ocean_City_High_School.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新泽西故事书乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/StorybookLand.jpg/960px-StorybookLand.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴斯托村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/BrickTowerBatsoNJ.jpg/960px-BrickTowerBatsoNJ.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/MansionBatstoNJ.jpg/960px-MansionBatstoNJ.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "开普梅历史街区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/1001_Beach_CMHD.jpg/960px-1001_Beach_CMHD.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/101_103_Ocean_Ware_CMHD.jpg/960px-101_103_Ocean_Ware_CMHD.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/101_S_LaFayette_CMHD.jpg/960px-101_S_LaFayette_CMHD.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/1021_New_York_Develop_CMHD.jpg/960px-1021_New_York_Develop_CMHD.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/102_Ocean_Boucher_CMHD.jpg/960px-102_Ocean_Boucher_CMHD.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "开普梅灯塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/CMLight-top.jpg/960px-CMLight-top.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/CMLight-view.jpg/960px-CMLight-view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Camp_May_Light.jpg/960px-Camp_May_Light.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Cape_May_Lighthouse%2C_viewed_from_the_beach%2C_Cape_May_Point%2C_NJ_-_2026.jpg/960px-Cape_May_Lighthouse%2C_viewed_from_the_beach%2C_Cape_May_Point%2C_NJ_-_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Cape_May_Lighthouse_%2830892p%29.jpg/960px-Cape_May_Lighthouse_%2830892p%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "日落海滩": [
  "https://upload.wikimedia.org/wikipedia/commons/9/9a/Cape_may.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Sunset_Beach_sign_B.jpg/960px-Sunset_Beach_sign_B.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "开普梅观鲸赏豚船": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Whale-Watching_Cape_Breton.JPG/960px-Whale-Watching_Cape_Breton.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Whale_in_Cape_Town.jpg/960px-Whale_in_Cape_Town.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Whale-Watching_Cape_Breton_%28cropped%29.JPG/960px-Whale-Watching_Cape_Breton_%28cropped%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Humpback_whale_off_the_coast_of_Cape_Cod.jpg/960px-Humpback_whale_off_the_coast_of_Cape_Cod.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Whale_off_the_shore_of_Cape_Cod%2C_Massachusetts.jpg/960px-Whale_off_the_shore_of_Cape_Cod%2C_Massachusetts.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "怀尔德伍德木板道": [
  "https://upload.wikimedia.org/wikipedia/en/6/6d/Moreyspierslogo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Giant_Ferris_Wheel_%28Morey%27s_Piers%29_Wildwood_NJ_Night_2012.JPG/960px-Giant_Ferris_Wheel_%28Morey%27s_Piers%29_Wildwood_NJ_Night_2012.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Giant_Wheel_Wildwood_NJ.JPG/960px-Giant_Wheel_Wildwood_NJ.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Great_White.JPG/960px-Great_White.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d0/Nor%27easter.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "开普梅县动物园": [
  "https://upload.wikimedia.org/wikipedia/en/5/53/Cape_May_County_Park_%26_Zoo_logo_300x169px_%282011%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Anthropoides_virgo_-Cape_May_Zoo%2C_New_Jersey%2C_USA_-head-8a.jpg/960px-Anthropoides_virgo_-Cape_May_Zoo%2C_New_Jersey%2C_USA_-head-8a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/CMC_Zoo_entrance.jpg/960px-CMC_Zoo_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/CMC_Zoo_pavilion.jpg/960px-CMC_Zoo_pavilion.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Cape_May_County_Park_%26_Zoo_Ram_ProMaster_van_A.jpg/960px-Cape_May_County_Park_%26_Zoo_Ram_ProMaster_van_A.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "开普梅-刘易斯渡轮": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/CMLF-CMTerminal.jpg/960px-CMLF-CMTerminal.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Lewes_Ferry_port.JPG/960px-Lewes_Ferry_port.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/MVCapeHenlopen.jpg/960px-MVCapeHenlopen.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/MVCapeMay.jpg/960px-MVCapeMay.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/MVDelaware.jpg/960px-MVDelaware.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "冷泉历史村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Dennisville_Inn%2C_Historic_Cold_Spring_Village%2C_Lower_Township%2C_2007.jpg/960px-Dennisville_Inn%2C_Historic_Cold_Spring_Village%2C_Lower_Township%2C_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Historic_Cold_Spring_Village%2C_NJ_-_entrance.jpg/960px-Historic_Cold_Spring_Village%2C_NJ_-_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Octagonal_Chicken_Coop.JPG/960px-Octagonal_Chicken_Coop.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Old_Grange_Cold_Spring.JPG/960px-Old_Grange_Cold_Spring.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Re-enactor_with_old_tools%2C_Historic_Cold_Spring_Village%2C_Lower_Township%2C_2007.jpg/960px-Re-enactor_with_old_tools%2C_Historic_Cold_Spring_Village%2C_Lower_Township%2C_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "怀尔德伍德海军航空博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Helicopter_NASW_Bell_UH-1.jpg/960px-Helicopter_NASW_Bell_UH-1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/NAS_Wildwood_Hangar_1_NRHP.jpg/960px-NAS_Wildwood_Hangar_1_NRHP.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Stearman_NASW.jpg/960px-Stearman_NASW.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "独立厅": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/C_W_Peale_-_The_Artist_in_His_Museum.jpg/960px-C_W_Peale_-_The_Artist_in_His_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/1926_%242_1-2_Sesquicentennial_%28rev%29.jpg/960px-1926_%242_1-2_Sesquicentennial_%28rev%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/1976-S_50C_Clad_Deep_Cameo_%28rev%29.jpg/960px-1976-S_50C_Clad_Deep_Cameo_%28rev%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/American_Revolution_Bicentennial_Independence_Hall_10c_1974_issue_U.S._stamp.jpg/960px-American_Revolution_Bicentennial_Independence_Hall_10c_1974_issue_U.S._stamp.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Assembly_Room%2C_Independence_Hall%2C_Philadelphia.jpg/960px-Assembly_Room%2C_Independence_Hall%2C_Philadelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "自由钟": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/1976S_Type1_Eisenhower_Reverse.jpg/960px-1976S_Type1_Eisenhower_Reverse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/2011_-_Zion_Reformed_Church.jpg/960px-2011_-_Zion_Reformed_Church.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/4e/Bellringer1776.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Centennial_Bell_in_the_Independence_Hall_Belfry%2C_Philadelphia_-_Engraving_from_1876.jpg/960px-Centennial_Bell_in_the_Independence_Hall_Belfry%2C_Philadelphia_-_Engraving_from_1876.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Crowd_around_the_Liberty_Bell%2C_1951_-_cropped.jpg/960px-Crowd_around_the_Liberty_Bell%2C_1951_-_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美国革命博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/1776_Continental_Currency.jpg/960px-1776_Continental_Currency.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Declaration_First_Newspaper_Printing.jpg/960px-Declaration_First_Newspaper_Printing.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Museum_of_the_American_Revolution_%2853590618560%29.jpg/960px-Museum_of_the_American_Revolution_%2853590618560%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Plan_of_the_Battle_of_Brandywine.jpg/960px-Plan_of_the_Battle_of_Brandywine.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Washington%27s_Marquee_Burk_1920_p.172.jpg/960px-Washington%27s_Marquee_Burk_1920_p.172.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家宪法中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/2012-07_ncc_01.JPG/960px-2012-07_ncc_01.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/2012-07_ncc_06.JPG/960px-2012-07_ncc_06.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/National_Constitution_Center-exterior.jpg/960px-National_Constitution_Center-exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/National_Constitution_Center_-_2_%2853586570586%29.jpg/960px-National_Constitution_Center_-_2_%2853586570586%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Statues_of_Constitution_signers_at_the_National_Constitution_Center.jpg/960px-Statues_of_Constitution_signers_at_the_National_Constitution_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "富兰克林庭院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Benjamin_Franklin_Museum_%2853590173941%29.jpg/960px-Benjamin_Franklin_Museum_%2853590173941%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Digital_Interactive_Glass_Armonica.jpg/960px-Digital_Interactive_Glass_Armonica.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Glass_Armonica_Display.jpg/960px-Glass_Armonica_Display.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Independence_National_Historical_Park-064.jpg/960px-Independence_National_Historical_Park-064.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Independence_National_Historical_Park_Franklin_Court_Ghost_Structure.jpg/960px-Independence_National_Historical_Park_Franklin_Court_Ghost_Structure.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "富兰克林墓": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Bainbridge_tombstone.jpg/960px-Bainbridge_tombstone.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Ben_Rush_Christ_CH_Burial_G_Philly.JPG/960px-Ben_Rush_Christ_CH_Burial_G_Philly.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Edwin_DeHaven_headstone.jpg/960px-Edwin_DeHaven_headstone.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Grabst%C3%A4tte_Franklin.jpg/960px-Grabst%C3%A4tte_Franklin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/J_Taylor_Christ_Church_Burial_Ground.JPG/960px-J_Taylor_Christ_Church_Burial_Ground.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "艾尔弗蕾斯巷": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Elfreth%27s_Alley_%2853572700168%29.jpg/960px-Elfreth%27s_Alley_%2853572700168%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Elfreth%27s_Alley_Museum.jpg/960px-Elfreth%27s_Alley_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Elfreth%27s_Alley_north_side_near_N._2nd_Street.jpg/960px-Elfreth%27s_Alley_north_side_near_N._2nd_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "贝琪·罗斯故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Betsy_Ross%27_Gravestone.jpg/960px-Betsy_Ross%27_Gravestone.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Betsy_Ross_House_%2853572939795%29.jpg/960px-Betsy_Ross_House_%2853572939795%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Birthplace_of_Old_Glory_Betsy_Ross_House_Philadelphia_Pa_1903.jpg/960px-Birthplace_of_Old_Glory_Betsy_Ross_House_Philadelphia_Pa_1903.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "木匠厅": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Carpenter%27s_Hall%2C_Phil_%28NYPL_NYPG94-F149-419968%29.jpg/960px-Carpenter%27s_Hall%2C_Phil_%28NYPL_NYPG94-F149-419968%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Carpenters%27_Hall%2C_Philadelphia%2C_U.S.%2C_May_2015.jpg/960px-Carpenters%27_Hall%2C_Philadelphia%2C_U.S.%2C_May_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/28/Carpenters%27_Hall%2C_Philadelphia_PA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Carpenters_Hall%2C_Bicentennial_Issue%2C_1974.jpg/960px-Carpenters_Hall%2C_Bicentennial_Issue%2C_1974.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Elevations_plans_and_details_by_C._L._Hillman_and_John_McClintlock_ca._1898_HABS_PA%2C51-PHILA%2C229-8.jpg/960px-Elevations_plans_and_details_by_C._L._Hillman_and_John_McClintlock_ca._1898_HABS_PA%2C51-PHILA%2C229-8.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "费城铸币局": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Philadelphia%3B_a_guide%2C_made_for_the_convenience_of_people_interested_in_the_city%27s_notable_history_and_present_achievements_%281917%29_%2814757562396%29.jpg/960px-Philadelphia%3B_a_guide%2C_made_for_the_convenience_of_people_interested_in_the_city%27s_notable_history_and_present_achievements_%281917%29_%2814757562396%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Philadelphia_US_Mint_Interior_%281984%29.jpg/960px-Philadelphia_US_Mint_Interior_%281984%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/76/Second_Mint.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/United_States_Mint_Philadelphia.jpg/960px-United_States_Mint_Philadelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/ba/Ye_Olde_Mint%2C1792.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "富兰克林广场": [
  "https://upload.wikimedia.org/wikipedia/en/8/81/Bolt_of_Lightning_by_Isamu_Noguchi.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/2013_Franklin_Square_Carousel_from_east.jpg/960px-2013_Franklin_Square_Carousel_from_east.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/2013_Franklin_Square_Fountain.jpg/960px-2013_Franklin_Square_Fountain.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Franklin_Sq_Carousel_eagle.JPG/960px-Franklin_Sq_Carousel_eagle.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "费城唐人街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/8th_Street_Chinatown.jpg/960px-8th_Street_Chinatown.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/933_935_Race_St.%2C_Philly.JPG/960px-933_935_Race_St.%2C_Philly.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Chinese_Cultural_and_Community_Center.jpg/960px-Chinese_Cultural_and_Community_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Folk_Arts-Cultural_Treasures_Charter_School.jpg/960px-Folk_Arts-Cultural_Treasures_Charter_School.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Free_Library_of_Philadelphia_Independence_Branch.jpg/960px-Free_Library_of_Philadelphia_Independence_Branch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "里丁车站市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/12th_Arch.jpg/960px-12th_Arch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Bassett%27s_Ice_Cream_at_Reading_Terminal.JPG/960px-Bassett%27s_Ice_Cream_at_Reading_Terminal.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Day120aphillyreadingmarket.jpg/960px-Day120aphillyreadingmarket.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Harry_Ochs_Way.jpg/960px-Harry_Ochs_Way.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/No_Known_Restrictions_Reading_Terminal_Market_Pretzel_Girl%2C_Philadelphia_%28Highsmith_LOC%29_%286718394247%29.jpg/960px-No_Known_Restrictions_Reading_Terminal_Market_Pretzel_Girl%2C_Philadelphia_%28Highsmith_LOC%29_%286718394247%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "费城市政厅": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/2013_Philadelphia_City_Hall_N._Broad_Street_arcade_1.jpg/960px-2013_Philadelphia_City_Hall_N._Broad_Street_arcade_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/2013_Philadelphia_City_Hall_courtyard_view_to_north.jpg/960px-2013_Philadelphia_City_Hall_courtyard_view_to_north.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/2013_Philadelphia_City_Hall_from_north_at_Arch_Street.jpg/960px-2013_Philadelphia_City_Hall_from_north_at_Arch_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Benjamin_Franklin_Parkway-27527.JPG/960px-Benjamin_Franklin_Parkway-27527.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "爱公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/JFK_Plaza_and_City_Hall_%28259490276%29.jpg/960px-JFK_Plaza_and_City_Hall_%28259490276%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/LOVE_Park_Plaque.jpg/960px-LOVE_Park_Plaque.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Love_Statue%2C_Philadelphia.jpg/960px-Love_Statue%2C_Philadelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "共济会会堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Grand_Lodge_of_Pennsylvania_-_Philadelphia%2C_PA_-_DSC06820.jpg/960px-Grand_Lodge_of_Pennsylvania_-_Philadelphia%2C_PA_-_DSC06820.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Grand_Lodge_of_Pennsylvania_in_Philadelphia.jpg/960px-Grand_Lodge_of_Pennsylvania_in_Philadelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Loggia-01.jpg/960px-Loggia-01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Loggia-02.jpg/960px-Loggia-02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/fc/Loggia-03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "里滕豪斯广场": [
  "https://upload.wikimedia.org/wikipedia/commons/4/44/Frog_by_Cornelia_Van_Auken_Chapin_-_Rittenhouse_Square%2C_Philadelphia_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Rittenhouse_Square%2C_towards_19th_and_Walnut_Street%2C_Philadelphia%2C_PA_%2861947%29.jpg/960px-Rittenhouse_Square%2C_towards_19th_and_Walnut_Street%2C_Philadelphia%2C_PA_%2861947%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Rittenhouse_Square.JPG/960px-Rittenhouse_Square.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Rittenhouse_Square_-_autumn_-_IMG_6554.JPG/960px-Rittenhouse_Square_-_autumn_-_IMG_6554.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Rittenhouse_Square_-_autumn_-_IMG_6570.JPG/960px-Rittenhouse_Square_-_autumn_-_IMG_6570.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "费城艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/c/c0/Duchamp_-_Nude_Descending_a_Staircase.jpg/960px-Duchamp_-_Nude_Descending_a_Staircase.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/5/58/Jean_Metzinger%2C_Le_go%C3%BBter%2C_Tea_Time%2C_1911%2C_75.9_x_70.2_cm%2C_Philadelphia_Museum_of_Art.jpg/960px-Jean_Metzinger%2C_Le_go%C3%BBter%2C_Tea_Time%2C_1911%2C_75.9_x_70.2_cm%2C_Philadelphia_Museum_of_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/en/5/5c/Gino_Severini%2C_1910-11%2C_La_Modiste_%28The_Milliner%29%2C_oil_on_canvas%2C_64.8_x_48.3_cm%2C_Philadelphia_Museum_of_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/a/a8/Pablo_Picasso%2C_1901%2C_Old_Woman_%28Woman_with_Gloves%29%2C_oil_on_cardboard%2C_67_x_52.1_cm%2C_Philadelphia_Museum_of_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/6/64/Marc_Chagall%2C_1911%2C_Trois_heures_et_demie_%28Le_po%C3%A8te%29%2C_Half-Past_Three_%28The_Poet%29%2C_oil_on_canvas%2C_195.9_x_144.8_cm%2C_Philadelphia_Museum_of_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "洛奇台阶与洛奇雕像": [
  "https://upload.wikimedia.org/wikipedia/en/f/f5/Rocky_poster_%28British%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/956_Running_the_stairs_of_Philadelphia_museum_of_fine_art.jpg/960px-956_Running_the_stairs_of_Philadelphia_museum_of_fine_art.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Philadelphia_Museum_of_Art_Pennsylvania_USA.jpg/960px-Philadelphia_Museum_of_Art_Pennsylvania_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Rocky_Balboa_sneaker_imprints_at_top_of_Rocky_Steps.jpg/960px-Rocky_Balboa_sneaker_imprints_at_top_of_Rocky_Steps.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Sylvester_Stallone%2C_Tessa_Thompson%2C_and_Michael_B._Jordan_promoting_Creed_at_the_Philadelphia_Art_Museum.JPG/960px-Sylvester_Stallone%2C_Tessa_Thompson%2C_and_Michael_B._Jordan_promoting_Creed_at_the_Philadelphia_Art_Museum.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "富兰克林科学博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/2008_09_07_-_Philadelphia_-_Budd_BB-1_Pioneer_06.JPG/960px-2008_09_07_-_Philadelphia_-_Budd_BB-1_Pioneer_06.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/AtwaterKentMuseum_Phila.jpg/960px-AtwaterKentMuseum_Phila.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/Benjamin_Franklin_National_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/6/6a/Foucault_pendulum_in_the_Franklin_Institute.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Franklin_1-2%C2%A2_Scott_803_FDC_at_Franklin_Institute_May_19%2C_1938.jpg/960px-Franklin_1-2%C2%A2_Scott_803_FDC_at_Franklin_Institute_May_19%2C_1938.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "费城自然科学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Deinonychus_statue.jpg/960px-Deinonychus_statue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Dinosaur_Hall.jpg/960px-Dinosaur_Hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Hadro_bones.JPG/960px-Hadro_bones.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Journal_of_the_Academy_of_Natural_Sciences_of_Philadelphia_cropped.jpg/960px-Journal_of_the_Academy_of_Natural_Sciences_of_Philadelphia_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Meriwether_Lewis_Historical_Marker_1900_Benjamin_Franklin_Pkwy_Philadelphia_PA_%28DSC_3242%29.jpg/960px-Meriwether_Lewis_Historical_Marker_1900_Benjamin_Franklin_Pkwy_Philadelphia_PA_%28DSC_3242%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴恩斯基金会": [
  "https://upload.wikimedia.org/wikipedia/commons/3/35/Paul_Cezanne_Portrait_de_Madame_Cezanne.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/b/be/Pablo_Picasso%2C_1905%2C_Acrobate_et_jeune_Arlequin_%28Acrobat_and_Young_Harlequin%29%2C_oil_on_canvas%2C_191.1_x_108.6_cm%2C_The_Barnes_Foundation%2C_Philadelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/2/2d/Pablo_Picasso%2C_1906%2C_Seated_Male_Nude_%28Homme_nu_assis%29%2C_oil_on_canvas%2C_34.9_x_24.1_cm%2C_Barnes_Foundation.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/9e/Amedeo_Modigliani_Jeanne_Hebuterne.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Barnes_Foundation_%2853574516274%29.jpg/960px-Barnes_Foundation_%2853574516274%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗丹博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Bacchus_in_the_Vat.JPG/960px-Bacchus_in_the_Vat.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Colossal_Head_of_Balzac.jpg/960px-Colossal_Head_of_Balzac.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Philly_Thinker.JPG/960px-Philly_Thinker.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Rodin_Museum_-_Philadelphia_%2853574398988%29.jpg/960px-Rodin_Museum_-_Philadelphia_%2853574398988%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/The_Burghers_of_Calais_Philadelphia.jpg/960px-The_Burghers_of_Calais_Philadelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "东州教养所": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Al-capone-cell.jpg/960px-Al-capone-cell.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/ESP-cell.jpg/960px-ESP-cell.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/ce/Eastern_State_Penitentiary%2C_Philadelphia%2C_PA_barber_shop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/e6/Eastern_State_Penitentiary%2C_Two_Story_Hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Eastern_State_Penitentiary_-_Philadelphia_-_Pennsylvania_-_09.jpg/960px-Eastern_State_Penitentiary_-_Philadelphia_-_Pennsylvania_-_09.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "船屋街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/A358%2C_Philadelphia%2C_Pennsylvania%2C_USA%2C_Boathouse_Row_at_night%2C_2009.JPG/960px-A358%2C_Philadelphia%2C_Pennsylvania%2C_USA%2C_Boathouse_Row_at_night%2C_2009.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/BoatHouseRow_LGpano.jpg/960px-BoatHouseRow_LGpano.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Boathouse_Row-wide.JPG/960px-Boathouse_Row-wide.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/42/Boathouse_Row_circa_1915_LOC4a19455v.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/UndineBargeClub.jpg/960px-UndineBargeClub.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "触摸博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Cat_fish_Carousel_Philly.JPG/960px-Cat_fish_Carousel_Philly.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/MemorialHallPhila03.jpg/960px-MemorialHallPhila03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "费城动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Amur_Tiger_Philadelphia_Zoo2.jpg/960px-Amur_Tiger_Philadelphia_Zoo2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Big_Tiger_Cub.jpg/960px-Big_Tiger_Cub.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Cougar_closeup.jpg/960px-Cougar_closeup.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Female_Amur_Leopard_Philadelphia_Zoo.jpg/960px-Female_Amur_Leopard_Philadelphia_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/PhilaCheetah1.JPG/960px-PhilaCheetah1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "松风庄日本庭园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/House_Monk%2C_Shofuso_Japanese_House_and_Garden.jpg/960px-House_Monk%2C_Shofuso_Japanese_House_and_Garden.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Shofuso_Hiroshi_Senju_Mural.JPG/960px-Shofuso_Hiroshi_Senju_Mural.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Shofuso_Spring.jpg/960px-Shofuso_Spring.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/66/Shofuso_Tea_Garden_Small.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/5/56/Shofuso_nio_mon_gate.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "宾夕法尼亚大学": [
  "https://upload.wikimedia.org/wikipedia/commons/4/40/146%2C_Memorial_Tower_and_Statue%2C_University_of_Pennsylvania_%28NBY_6566%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/1901_University_of_PA_Crew.jpg/960px-1901_University_of_PA_Crew.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Admission_ticket_to_John_Morgan_lecture_1765.jpg/960px-Admission_ticket_to_John_Morgan_lecture_1765.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Alice_Paul_cph.3a38295.jpg/960px-Alice_Paul_cph.3a38295.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/All_Wars_memorial_Penn.JPG/960px-All_Wars_memorial_Penn.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "宾大博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/2/23/5th-4th_century_BCE_Etruscan_necklace_by_Mary_Harrsch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Cocl%C3%A9_Penn_04.JPG/960px-Cocl%C3%A9_Penn_04.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/College_Hall%2C_University_of_Pennsylvania.jpg/960px-College_Hall%2C_University_of_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Esfera_Qing_01.JPG/960px-Esfera_Qing_01.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Head-dress_of_the_woman_no._61_in_the_Great_Death-Pit%2C_Ur_excavations_%281900%29.jpg/960px-Head-dress_of_the_woman_no._61_in_the_Great_Death-Pit%2C_Ur_excavations_%281900%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "穆特博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/The_Mutter_Museum_%2853586792843%29.jpg/960px-The_Mutter_Museum_%2853586792843%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "费城魔法花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Emily%27s_Site_Photos_094.jpg/960px-Emily%27s_Site_Photos_094.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Magic_Garden-Philadelphia.jpg/960px-Magic_Garden-Philadelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "意大利市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/ItalianMarketPhiladelphia.jpg/960px-ItalianMarketPhiladelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Charter_of_South_Ninth_Street_Business_Men%27s_Association_%281915%29.jpg/960px-Charter_of_South_Ninth_Street_Business_Men%27s_Association_%281915%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Italian_Market_Philadelphia_Produce_3264px.jpg/960px-Italian_Market_Philadelphia_Produce_3264px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Italian_Market_Philadelphia_Vegetables_3264px.jpg/960px-Italian_Market_Philadelphia_Vegetables_3264px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Italian_Market_Vegetable_Stand_3000px.jpg/960px-Italian_Market_Vegetable_Stand_3000px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帕特与吉诺芝士牛排": [
  "https://upload.wikimedia.org/wikipedia/en/9/9c/Patssteaks.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Cheesesteak_sandwiches_with_pickles.jpg/960px-Cheesesteak_sandwiches_with_pickles.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Pat%27s_King_of_Steaks_%28Philadelphia%2C_Pennsylvania%29_001_crop.jpg/960px-Pat%27s_King_of_Steaks_%28Philadelphia%2C_Pennsylvania%29_001_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/PatsCheesesteak.jpg/960px-PatsCheesesteak.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/PatsSteaks.jpg/960px-PatsSteaks.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "佩恩码头": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Penn%27s_Landing_%2853572824144%29.jpg/960px-Penn%27s_Landing_%2853572824144%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Penn%27s_Landing_general_view.jpg/960px-Penn%27s_Landing_general_view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/PennsLanding.jpg/960px-PennsLanding.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/3d/Penns_landing_area.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/e9/Samuel_Carpenter%27s_store%2C_dwelling-house_and_wharf_circa_1714.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "独立海港博物馆": [
  "https://upload.wikimedia.org/wikipedia/en/2/28/Independence_Seaport_Museum_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Independence_Seaport_Museum_117.JPG/960px-Independence_Seaport_Museum_117.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Seaport_museum_penns_landing.jpg/960px-Seaport_museum_penns_landing.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/USS_Olympia_side.jpg/960px-USS_Olympia_side.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "冒险水族馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Adventure_Aquarium_%2853572702368%29.jpg/960px-Adventure_Aquarium_%2853572702368%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Amazona_autumnalis_-Adventure_Aquarium_-Camden_-USA-6a.jpg/960px-Amazona_autumnalis_-Adventure_Aquarium_-Camden_-USA-6a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Blue_in_the_middle.jpg/960px-Blue_in_the_middle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Penguin_Island_at_Adventure_Aquarium.jpg/960px-Penguin_Island_at_Adventure_Aquarium.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Shark_%40_Adventure_Aquarium%2C_Camden%2C_New_Jersey.jpg/960px-Shark_%40_Adventure_Aquarium%2C_Camden%2C_New_Jersey.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新泽西号战列舰": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/80-G-82700_USS_NEW_JERSEY_%28BB-62%29.jpg/960px-80-G-82700_USS_NEW_JERSEY_%28BB-62%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/A637%2C_USS_New_Jersey%2C_forward_guns_and_deck%2C_Camden%2C_New_Jersey%2C_United_States%2C_2018.jpg/960px-A637%2C_USS_New_Jersey%2C_forward_guns_and_deck%2C_Camden%2C_New_Jersey%2C_United_States%2C_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/BGM-109_Tomahawk_Cruise_Missiles.jpg/960px-BGM-109_Tomahawk_Cruise_Missiles.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/March_21%2C_2024_moving_of_the_USS_New_Jersey_4_%28cropped%29.jpg/960px-March_21%2C_2024_moving_of_the_USS_New_Jersey_4_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "市民银行球场": [
  "https://upload.wikimedia.org/wikipedia/en/d/d1/Thome400HR.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/2023_scoreboard_at_Citizens_Bank_Park.jpg/960px-2023_scoreboard_at_Citizens_Bank_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Ashburn_Alley_street_sign_at_Citizens_Bank_Park.jpeg/960px-Ashburn_Alley_street_sign_at_Citizens_Bank_Park.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/CBP_Scoreboard.JPG/960px-CBP_Scoreboard.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Cbp2023.jpg/960px-Cbp2023.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "莫里斯植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Blue_Atlas_Cedar_at_Morris_Arboretum_Summer_2025_in_Chestnut%2C_Hill_Pennsylvania.jpg/960px-Blue_Atlas_Cedar_at_Morris_Arboretum_Summer_2025_in_Chestnut%2C_Hill_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/College_Hall%2C_University_of_Pennsylvania.jpg/960px-College_Hall%2C_University_of_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Compton_from_SW_%28cropped%29.jpg/960px-Compton_from_SW_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Dawn_Redwood_at_Morris_Arboretum_in_Chestnut_Hill%2C_PA%2C_Summer_2025.jpg/960px-Dawn_Redwood_at_Morris_Arboretum_in_Chestnut_Hill%2C_PA%2C_Summer_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Dawn_Redwoods_Morris_Arboretrum_in_Philadelphia%2C_PA_summer_2025.jpg/960px-Dawn_Redwoods_Morris_Arboretrum_in_Philadelphia%2C_PA_summer_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "福吉谷国家历史公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Joseph_Plumb_Martin_Trail_in_Valley_Forge_National_Historical_Park.jpeg/960px-Joseph_Plumb_Martin_Trail_in_Valley_Forge_National_Historical_Park.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Soldier_cabin_Valley_Forge_PA2.jpg/960px-Soldier_cabin_Valley_Forge_PA2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Valley_Forge_Bridge.JPG/960px-Valley_Forge_Bridge.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Valley_Forge_Memorial_Arch.jpg/960px-Valley_Forge_Memorial_Arch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Valley_Forge_National_Historical_Park_cabins_and_fields.jpeg/960px-Valley_Forge_National_Historical_Park_cabins_and_fields.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "普鲁士国王购物中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/King_of_Prussia_Mall_Court_second_floor_near_Bloomingdale%27s.jpeg/960px-King_of_Prussia_Mall_Court_second_floor_near_Bloomingdale%27s.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/King_of_Prussia_Mall_I-276_I-76_US422_US202_Aerial_%2851156478182%29.jpg/960px-King_of_Prussia_Mall_I-276_I-76_US422_US202_Aerial_%2851156478182%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/King_of_Prussia_Mall_Plaza_first_floor.jpeg/960px-King_of_Prussia_Mall_Plaza_first_floor.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/King_of_Prussia_Mall_entrance_between_Neiman_Marcus_and_Macy%27s.jpg/960px-King_of_Prussia_Mall_entrance_between_Neiman_Marcus_and_Macy%27s.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/King_of_Prussia_Mall_expansion_between_Macy%27s_and_Neiman_Marcus.jpg/960px-King_of_Prussia_Mall_expansion_between_Macy%27s_and_Neiman_Marcus.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "朗伍德花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Chimes_Tower_and_Pond_at_Longwood_Gardens_in_Kennett_Square%2C_PA_2025.jpg/960px-Chimes_Tower_and_Pond_at_Longwood_Gardens_in_Kennett_Square%2C_PA_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Italian_Water_Garden_at_Longwood_Gardens%2C_Kennett_Square%2C_Chester_County%2C_Pennsylvania.jpg/960px-Italian_Water_Garden_at_Longwood_Gardens%2C_Kennett_Square%2C_Chester_County%2C_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/ed/Longwood-east-conservatory.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Longwood_2011_09_02_0424_%286160888582%29.jpg/960px-Longwood_2011_09_02_0424_%286160888582%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Longwood_2012_10_20_1172_%288674029684%29.jpg/960px-Longwood_2012_10_20_1172_%288674029684%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布兰迪万河艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Brandywine_Museum_lobby.jpg/960px-Brandywine_Museum_lobby.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Brandywine_River_Museum_of_Art_along_the_river.jpg/960px-Brandywine_River_Museum_of_Art_along_the_river.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Mill_at_Brandywine_MoA.jpg/960px-Mill_at_Brandywine_MoA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "费城奥特莱斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Philadelphia_Premium_Outlets_entrance_from_southwest.jpeg/960px-Philadelphia_Premium_Outlets_entrance_from_southwest.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Philadelphia_Premium_Outlets_food_court.jpeg/960px-Philadelphia_Premium_Outlets_food_court.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Philadelphia_Premium_Outlets_near_southeast_entrance.jpg/960px-Philadelphia_Premium_Outlets_near_southeast_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "艾尔姆伍德公园动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Education_Ambassador_Owl.jpg/960px-Education_Ambassador_Owl.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Elmwood_Park_Zoo_Jaguar.jpg/960px-Elmwood_Park_Zoo_Jaguar.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Elmwood_Park_Zoo_Playground.jpg/960px-Elmwood_Park_Zoo_Playground.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Elmwood_Park_Zoo_Sloth.jpg/960px-Elmwood_Park_Zoo_Sloth.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Frank_%26_Paige_Engro_Veterinary_Health_Center.jpg/960px-Frank_%26_Paige_Engro_Veterinary_Health_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "费城乐高探索中心": [],
 "香提克利花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Lily_Lilium_%27Citronella%27_Flower.jpg/960px-Lily_Lilium_%27Citronella%27_Flower.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Chanticleer_Gardens_Asian_Woods_2000px.jpg/960px-Chanticleer_Gardens_Asian_Woods_2000px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Chanticleer_Gardens_Main_House_Croquet_Lawn_3008px.jpg/960px-Chanticleer_Gardens_Main_House_Croquet_Lawn_3008px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Chanticleer_Gardens_Main_House_Springtime_2892px.jpg/960px-Chanticleer_Gardens_Main_House_Springtime_2892px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Chanticleer_Gardens_Rock_Garden_2000px.jpg/960px-Chanticleer_Gardens_Rock_Garden_2000px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯沃斯莫尔学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Parrish_Hall.jpg/960px-Parrish_Hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Swarthmore_College_Observatory.jpg/960px-Swarthmore_College_Observatory.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Swarthmore_Parrish_Hall.jpg/960px-Swarthmore_Parrish_Hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Swarthmore_Station.JPG/960px-Swarthmore_Station.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新希望小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/1_West_Mechanic_Street%2C_New_Hope%2C_PA_-_2025.jpg/960px-1_West_Mechanic_Street%2C_New_Hope%2C_PA_-_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/2022-09-02_09_43_01_View_south_along_U.S._Route_202_%28Lower_York_Road%29_at_Rabbit_Run_Drive_in_New_Hope%2C_Bucks_County%2C_Pennsylvania.jpg/960px-2022-09-02_09_43_01_View_south_along_U.S._Route_202_%28Lower_York_Road%29_at_Rabbit_Run_Drive_in_New_Hope%2C_Bucks_County%2C_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/80/Lehigh_Canal%2C_Sunset%2C_New_Hope%2C_PA_by_Joseph_Pickett.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Locktender%27s_House%2C_Lock_11%2C_New_Hope%2C_PA_-_Friends_of_the_Delaware_Canal_office.jpg/960px-Locktender%27s_House%2C_Lock_11%2C_New_Hope%2C_PA_-_Friends_of_the_Delaware_Canal_office.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Mill_Dam%2C_Bucks_County_Playhouse%2C_New_Hope%2C_PA_-_2025.jpg/960px-Mill_Dam%2C_Bucks_County_Playhouse%2C_New_Hope%2C_PA_-_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新希望铁路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/2025-04-22_12_53_43_A_black_tanker_freight_car_of_the_New_Hope_and_Ivyland_Railroad_at_the_New_Hope_Station_in_New_Hope%2C_Bucks_County%2C_Pennsylvania.jpg/960px-2025-04-22_12_53_43_A_black_tanker_freight_car_of_the_New_Hope_and_Ivyland_Railroad_at_the_New_Hope_Station_in_New_Hope%2C_Bucks_County%2C_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/2025-04-22_12_53_53_Caboose_of_the_New_Hope_and_Ivyland_Railroad_at_the_New_Hope_Station_in_New_Hope%2C_Bucks_County%2C_Pennsylvania.jpg/960px-2025-04-22_12_53_53_Caboose_of_the_New_Hope_and_Ivyland_Railroad_at_the_New_Hope_Station_in_New_Hope%2C_Bucks_County%2C_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Boxcar%2C_New_Hope_%26_Ivyland_RR.jpg/960px-Boxcar%2C_New_Hope_%26_Ivyland_RR.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1a/CNJ_RPO_72.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/CN_1533_4-6-0%2C_a_10-wheeler_on_the_New_Hope_and_Ivyland_RR%2C_at_New_Hope%2C_PA_in_August_1971_--_2_Photos.jpg/960px-CN_1533_4-6-0%2C_a_10-wheeler_on_the_New_Hope_and_Ivyland_RR%2C_at_New_Hope%2C_PA_in_August_1971_--_2_Photos.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "芝麻街乐园": [
  "https://upload.wikimedia.org/wikipedia/commons/2/25/Ernie%27s_Waterworks_Sesame_Place.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Sesame_Place_%2854062957549%29.jpg/960px-Sesame_Place_%2854062957549%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "小贩村": [
  "https://upload.wikimedia.org/wikipedia/commons/b/b3/Tree_decorated_with_Christmas_lights_in_Peddler%27s_Village%2C_Lahaska%2C_Pennsylvania_%282251714238%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "华盛顿渡河历史公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Bowman%27s_Hill_Tower.jpg/960px-Bowman%27s_Hill_Tower.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Independence_Hall_belltower.jpg/960px-Independence_Hall_belltower.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/McConkey%27s_Ferry_Inn%2C_Washington_Crossing%2C_PA_-_2025.jpg/960px-McConkey%27s_Ferry_Inn%2C_Washington_Crossing%2C_PA_-_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Sign_of_Washington_Crossing_Historic_Park_-_Dec_2024.jpg/960px-Sign_of_Washington_Crossing_Historic_Park_-_Dec_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "默瑟博物馆": [
  "https://upload.wikimedia.org/wikipedia/en/c/cd/Cropped_Tile.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Cigar_Store_Figures.jpg/960px-Cigar_Store_Figures.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/MercerMuseum.jpg/960px-MercerMuseum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/View_of_Atrium_in_Mercer_Museum%2C_Doylestown.jpg/960px-View_of_Atrium_in_Mercer_Museum%2C_Doylestown.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "方特希尔城堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Fonthill_Castle_%28Doylestown%29_20241023.jpg/960px-Fonthill_Castle_%28Doylestown%29_20241023.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯特拉斯堡铁路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/0344_Strasburg_Rail_Road_-_Flickr_-_KlausNahr.jpg/960px-0344_Strasburg_Rail_Road_-_Flickr_-_KlausNahr.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/20170516_22_Steamtown%2C_U_S_A_-_Flickr_-_davidwilson1949.jpg/960px-20170516_22_Steamtown%2C_U_S_A_-_Flickr_-_davidwilson1949.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/20210820_124027_Strasburg_Railroad_coach_73_Pleasant_View.jpg/960px-20210820_124027_Strasburg_Railroad_coach_73_Pleasant_View.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/20210820_145925_N%26W_611_and_Santa_Fe_1235.jpg/960px-20210820_145925_N%26W_611_and_Santa_Fe_1235.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b4/B%26O_no._25.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "宾夕法尼亚铁路博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/0378_Strasburg_-_Railroad_Museum_of_Pennsylvania_-_Flickr_-_KlausNahr.jpg/960px-0378_Strasburg_-_Railroad_Museum_of_Pennsylvania_-_Flickr_-_KlausNahr.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/0380_Strasburg_-_Railroad_Museum_of_Pennsylvania_-_Flickr_-_KlausNahr.jpg/960px-0380_Strasburg_-_Railroad_Museum_of_Pennsylvania_-_Flickr_-_KlausNahr.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/0387_Strasburg_-_Railroad_Museum_of_Pennsylvania_-_Flickr_-_KlausNahr.jpg/960px-0387_Strasburg_-_Railroad_Museum_of_Pennsylvania_-_Flickr_-_KlausNahr.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/0390_Strasburg_-_Railroad_Museum_of_Pennsylvania.jpg/960px-0390_Strasburg_-_Railroad_Museum_of_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Amtrak_915_1.JPG/960px-Amtrak_915_1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家玩具火车博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Strasburg%2C_Pennsylvania_-_National_Toy_Train_Museum.jpg/960px-Strasburg%2C_Pennsylvania_-_National_Toy_Train_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿米什农场与房屋": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Lancaster_County%2C_Pennsylvania._An_Old-Order_Amish_farm_place_whose_barn_and_house_show_the_usual_e_._._._-_NARA_-_521092.jpg/960px-Lancaster_County%2C_Pennsylvania._An_Old-Order_Amish_farm_place_whose_barn_and_house_show_the_usual_e_._._._-_NARA_-_521092.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Lancaster_County%2C_Pennsylvania._This_fine_Old-Order_Amish_farm_house_has_been_enlarged_by_the_addit_._._._-_NARA_-_521137.jpg/960px-Lancaster_County%2C_Pennsylvania._This_fine_Old-Order_Amish_farm_house_has_been_enlarged_by_the_addit_._._._-_NARA_-_521137.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Lancaster_County%2C_Pennsylvania._This_is_one_of_the_best_of_the_Old-Order_Amish_farm_places._Both_t_._._._-_NARA_-_521081.jpg/960px-Lancaster_County%2C_Pennsylvania._This_is_one_of_the_best_of_the_Old-Order_Amish_farm_places._Both_t_._._._-_NARA_-_521081.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Lancaster_County%2C_Pennsylvania._Water_wheels_like_this_are_found_on_nearly_all_Old-Order_Amish_farm_._._._-_NARA_-_521060.jpg/960px-Lancaster_County%2C_Pennsylvania._Water_wheels_like_this_are_found_on_nearly_all_Old-Order_Amish_farm_._._._-_NARA_-_521060.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Lancaster_County%2C_Pennsylvania._This_place_is_operated_by_a_Church_Amish_tenant._Although_the_hous_._._._-_NARA_-_521075.jpg/960px-Lancaster_County%2C_Pennsylvania._This_place_is_operated_by_a_Church_Amish_tenant._Although_the_hous_._._._-_NARA_-_521075.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿米什村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/The_Amish_Village_4.jpg/960px-The_Amish_Village_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/The_Amish_Village_3.jpg/960px-The_Amish_Village_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/The_Amish_Village_2.jpg/960px-The_Amish_Village_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/The_Amish_at_Lancaster_%285527842029%29.jpg/960px-The_Amish_at_Lancaster_%285527842029%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/The_Amish_Village_1.jpg/960px-The_Amish_Village_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿米什马车游": [],
 "鸟在手镇与农夫市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Bird-in-Hand_PA_Keystone_Marker_on_PA_340_EB.jpeg/960px-Bird-in-Hand_PA_Keystone_Marker_on_PA_340_EB.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Lampeter_Friends_Bird-in-Hand_PA.JPG/960px-Lampeter_Friends_Bird-in-Hand_PA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/The_Old_Village_Store_Hardware_and_fuel_pumps.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "因特考斯镇与厨房水壶村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/1908_Bank_Intercourse.JPG/960px-1908_Bank_Intercourse.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Amish_Info_Intercourse.JPG/960px-Amish_Info_Intercourse.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Intercourse%2C_PA_Keystone_Marker_3.jpg/960px-Intercourse%2C_PA_Keystone_Marker_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Quilt_Museum_Intercourse.JPG/960px-Quilt_Museum_Intercourse.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "兰开斯特中央市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Central_Market%2C_Lancaster%2C_PA_-_IMG_7734.JPG/960px-Central_Market%2C_Lancaster%2C_PA_-_IMG_7734.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Central_Market%2C_Lancaster%2C_PA_-_IMG_7736.JPG/960px-Central_Market%2C_Lancaster%2C_PA_-_IMG_7736.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Farmer_and_his_wife_at_her_stall_in_Central_Market._Lancaster%2C_Pennsylvania_8d23430u.jpg/960px-Farmer_and_his_wife_at_her_stall_in_Central_Market._Lancaster%2C_Pennsylvania_8d23430u.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Lancaster_Central_Market.JPG/960px-Lancaster_Central_Market.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "荷兰奇境乐园": [
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/Dutch_Wonderland_Entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Dutch_Wonderland_Sky_Princess_Flume.jpg/960px-Dutch_Wonderland_Sky_Princess_Flume.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Dutch_Wonderland_w_spider_LanCo.jpg/960px-Dutch_Wonderland_w_spider_LanCo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Merlin%27s_Mayhem%2C_Dutch_Wonderland.jpg/960px-Merlin%27s_Mayhem%2C_Dutch_Wonderland.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "兰开斯特坦格奥特莱斯": [],
 "景与声剧院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Sight_and_Sound_Millenium_Theatres_-_panoramio.jpg/960px-Sight_and_Sound_Millenium_Theatres_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沙迪枫自助餐": [],
 "利蒂茨小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/125_E_Main_Lititz_PA.JPG/960px-125_E_Main_Lititz_PA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/125_East_Main_Street.jpg/960px-125_East_Main_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Lititz.jpg/960px-Lititz.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/LititzStreetScene.jpg/960px-LititzStreetScene.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Lititz_Spring_Park.jpg/960px-Lititz_Spring_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "火鸡山体验馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Turkey_Hill_Experience_Columbia_LanCo_PA.JPG/960px-Turkey_Hill_Experience_Columbia_LanCo_PA.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "好时巧克力世界": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/2015-09-30_Chocolate_World_Roaster.jpg/960px-2015-09-30_Chocolate_World_Roaster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Chocolate_World.jpg/960px-Chocolate_World.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "好时乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Bear_and_Looper.JPG/960px-Bear_and_Looper.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/HersheyPark15.JPG/960px-HersheyPark15.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Hershey_Park_-_The_Boardwalk.JPG/960px-Hershey_Park_-_The_Boardwalk.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Hersheypark-exit.JPG/960px-Hersheypark-exit.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Hersheypark_Entrance_10-2-2022.jpg/960px-Hersheypark_Entrance_10-2-2022.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "好时故事博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/The_Hershey_Story.jpg/960px-The_Hershey_Story.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "好时花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/A_Day_at_Hershey_Gardens.jpg/960px-A_Day_at_Hershey_Gardens.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Hershey_Gardens_May_2025_butterfly_atrium.jpg/960px-Hershey_Gardens_May_2025_butterfly_atrium.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hershey_Gardens_pond.jpg/960px-Hershey_Gardens_pond.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "好时古董汽车博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/1936-chrysler-archives.jpg/960px-1936-chrysler-archives.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/1969_AACA_museum_AMC_AMX_flv.jpg/960px-1969_AACA_museum_AMC_AMX_flv.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/1974_AACA_museum_Bricklin_green_r.jpg/960px-1974_AACA_museum_Bricklin_green_r.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/AACA_Museum_front_2012-01-16.jpg/960px-AACA_Museum_front_2012-01-16.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Cammack_Collection_of_Tucker_automobiles_%285274532420%29.jpg/960px-Cammack_Collection_of_Tucker_automobiles_%285274532420%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "印第安回音洞": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Indianechocaverns.jpg/960px-Indianechocaverns.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/80/Indianechocaves.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "宾夕法尼亚州议会大厦": [
  "https://upload.wikimedia.org/wikipedia/commons/7/7b/Cobb_Capitol.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Flying_the_Pride_Flag_over_the_Capitol_%2850035197647%29.jpg/960px-Flying_the_Pride_Flag_over_the_Capitol_%2850035197647%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Harrisburg%2C_Pennsylvania_State_Capitol_Building.jpg/960px-Harrisburg%2C_Pennsylvania_State_Capitol_Building.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Harrisburg%2C_Pennsylvania_State_Capitol_Building.jpg/960px-Harrisburg%2C_Pennsylvania_State_Capitol_Building.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Hills_Capitol.jpg/960px-Hills_Capitol.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家内战博物馆": [],
 "托拜厄斯湖野生动物园": [],
 "克诺贝尔斯游乐园": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/d/da/Hauntedknoebels.JPG/960px-Hauntedknoebels.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/a/a8/The_Black_Diamond_2015.jpg/960px-The_Black_Diamond_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Carousel_at_Knoebels.JPG/960px-Carousel_at_Knoebels.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/53/Fascination_Machine_Knoebels.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Impulse_ride_photographed_from_above.jpg/960px-Impulse_ride_photographed_from_above.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "葛底斯堡战场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/15-23-0291%2C_artillery_on_seminary_ridge_-_panoramio.jpg/960px-15-23-0291%2C_artillery_on_seminary_ridge_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/1st_Massachusetts_Monument_at_Sunset.jpg/960px-1st_Massachusetts_Monument_at_Sunset.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/1st_Minnesota_Monument.jpg/960px-1st_Minnesota_Monument.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/A246%2C_Gettysburg_National_Military_Park%2C_Pennsylvania%2C_USA%2C_battlefield_monuments%2C_2008.JPG/960px-A246%2C_Gettysburg_National_Military_Park%2C_Pennsylvania%2C_USA%2C_battlefield_monuments%2C_2008.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/68/Gettysburg_battlefield_view_from_little_round_top.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "葛底斯堡博物馆与全景画": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/15_23_0261_gettysburg_address.jpg/960px-15_23_0261_gettysburg_address.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Gettysburg1.JPG/960px-Gettysburg1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Gettysburg2.JPG/960px-Gettysburg2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "小圆顶": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/12th_and_44th_N.Y._Vol._Inf._Monument.JPG/960px-12th_and_44th_N.Y._Vol._Inf._Monument.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/20th_Maine_Monument%2C_Little_Round_Top%2C_Gettysburg_Battlefield%2C_Pennsylvania.jpg/960px-20th_Maine_Monument%2C_Little_Round_Top%2C_Gettysburg_Battlefield%2C_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Abraham_Lincoln_and_the_battles_of_the_Civil_War_%281887%29_%2814576134130%29.jpg/960px-Abraham_Lincoln_and_the_battles_of_the_Civil_War_%281887%29_%2814576134130%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Company_K_Monument%2C_Devil%27s_Den%2C_Gettysburg_Battlefield.jpg/960px-Company_K_Monument%2C_Devil%27s_Den%2C_Gettysburg_Battlefield.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Company_K_Monument%2C_Town_Square%2C_Gettysburg.jpg/960px-Company_K_Monument%2C_Town_Square%2C_Gettysburg.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "魔鬼穴": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Alfred_Waud_by_Timothy_H._O%27Sullivan.jpg/960px-Alfred_Waud_by_Timothy_H._O%27Sullivan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Confederate_Dead_at_Devil%27s_Den_Gettysburg.jpg/960px-Confederate_Dead_at_Devil%27s_Den_Gettysburg.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Devil%27s_Den_Gettysburg_1909.jpg/960px-Devil%27s_Den_Gettysburg_1909.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Home_of_a_Rebel_Sharpshooter%2C_Gettysburg%2C_July%2C_2020.jpg/960px-Home_of_a_Rebel_Sharpshooter%2C_Gettysburg%2C_July%2C_2020.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Struggle_for_Devil%27s_Den.jpg/960px-Struggle_for_Devil%27s_Den.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "葛底斯堡国家公墓": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/1st_MN_Infantry_Urn.jpg/960px-1st_MN_Infantry_Urn.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Bartlett_Soldiers%27_National_Cemetery_1874_opp._p.12.jpg/960px-Bartlett_Soldiers%27_National_Cemetery_1874_opp._p.12.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Gettysburg5.JPG/960px-Gettysburg5.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b8/Gettysburg_national_cemetery_img_4164.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Gettysburg_rostrum.jpg/960px-Gettysburg_rostrum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "葛底斯堡老城与林肯广场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/The_square_at_Gettysburg%2C_Pa.%2C_showing_Wills_House._Arrow_showing_room_in_which_President_Lincoln_wrote_his_immortal_Gettysburg_Address_%2885949%29.jpg/960px-The_square_at_Gettysburg%2C_Pa.%2C_showing_Wills_House._Arrow_showing_room_in_which_President_Lincoln_wrote_his_immortal_Gettysburg_Address_%2885949%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/The_square_at_Gettysburg%2C_Pa._Showing_the_Wills_House%2C_arrow_indicates_room_in_which_President_Lincoln_wrote_his_immortal_Gettysburg_Address%2C_Masonic_Temple_%28A%29%2C_Y._W._C._A.%2C_%28B%29_and_sections_of_York_and_Baltimore_Streets_%2874867%29.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "艾森豪威尔国家历史遗址": [
  "https://upload.wikimedia.org/wikipedia/commons/f/fd/1990_Eisenhower_Silver_%241_Reverse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Aerial_view_%28drawing%29_of_Eisenhower_National_Historic_Site%2C_Pennsylvania.jpg/960px-Aerial_view_%28drawing%29_of_Eisenhower_National_Historic_Site%2C_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Eisenhower_NHS_living_room.jpg/960px-Eisenhower_NHS_living_room.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Eisenhower_NHS_porch.jpg/960px-Eisenhower_NHS_porch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/HABS_Eisenhower_Farm.jpg/960px-HABS_Eisenhower_Farm.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "特拉华水峡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/2021-06-16_09_10_03_View_of_the_Delaware_Water_Gap_from_the_Delaware_River_Viaduct_over_the_Delaware_River_on_the_border_of_Knowlton_Township%2C_Warren_County%2C_New_Jersey_and_Upper_Mount_Bethel_Township%2C_Northampton_County%2C_Pennsylvania.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Delaware_Water_Gap_aerial_view.jpg/960px-Delaware_Water_Gap_aerial_view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Delaware_Water_Gap_from_I_80.jpg/960px-Delaware_Water_Gap_from_I_80.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Delaware_Water_Gap_looking_east_from_Lookout_Rock_on_Appalachian_Trail_on_Mount_Minsi.jpeg/960px-Delaware_Water_Gap_looking_east_from_Lookout_Rock_on_Appalachian_Trail_on_Mount_Minsi.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/View_of_the_Delaware_Water_Gap_SE_Dunfield.jpg/960px-View_of_the_Delaware_Water_Gap_SE_Dunfield.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布什基尔瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Bushkill_Falls_-_Main_Fall_20200620_132512.jpg/960px-Bushkill_Falls_-_Main_Fall_20200620_132512.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "丁曼斯瀑布": [],
 "雷蒙德基尔瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Raymondskill_Falls_Wide_Vertical_2448px.jpg/960px-Raymondskill_Falls_Wide_Vertical_2448px.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Little_Falls_Lit_by_the_Rising_Sun_-_Flickr_-_John_Brighenti.jpg/960px-Little_Falls_Lit_by_the_Rising_Sun_-_Flickr_-_John_Brighenti.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波科诺卡拉哈里水上乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Kalahari_poconos_%2823619809846%29.jpg/960px-Kalahari_poconos_%2823619809846%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Daniel_hemric_%2848010193653%29_%28cropped%29.jpg/960px-Daniel_hemric_%2848010193653%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Tyler_reddick_team_%2851277864359%29.jpg/960px-Tyler_reddick_team_%2851277864359%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Daniel_hemric_%2848010193353%29.jpg/960px-Daniel_hemric_%2848010193353%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Daniel_hemric_%2848010193653%29.jpg/960px-Daniel_hemric_%2848010193653%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波科诺大狼屋": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Great_Wolf_Lodge_Pocono_Mountains%2C_Pennsylvania.jpg/960px-Great_Wolf_Lodge_Pocono_Mountains%2C_Pennsylvania.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "骆驼背山度假村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Camelback_Resort_Hotel_Summer.jpg/960px-Camelback_Resort_Hotel_Summer.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Camelback_Resort_Trail_Map_Winter.jpg/960px-Camelback_Resort_Trail_Map_Winter.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Camelback_Resort_in_Winter.jpg/960px-Camelback_Resort_in_Winter.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大波科诺州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Big_Pocono_State_Park_view_south_from_Camelback_Mountain.jpg/960px-Big_Pocono_State_Park_view_south_from_Camelback_Mountain.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/38/Bigpocono.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Camelbackski1.jpg/960px-Camelbackski1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "十字奥特莱斯": [],
 "山核桃溪巨石原": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Boulder_field_panorama_Hickory_Run_State_Park.jpg/960px-Boulder_field_panorama_Hickory_Run_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/HRSP_Ecotone.jpg/960px-HRSP_Ecotone.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/a4/Hawk_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/HickoryRunBoulderField2007.jpg/960px-HickoryRunBoulderField2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Stony_Point_Fire_Tower.jpg/960px-Stony_Point_Fire_Tower.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "吉姆索普小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/2022-08-08_10_47_24_View_south_along_U.S._Route_209_%28Lehigh_Avenue%29_just_south_of_Pennsylvania_State_Route_903_%28North_Street%29_in_Jim_Thorpe%2C_Carbon_County%2C_Pennsylvania.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Carbon_County_Prison_Sides_2724px.jpg/960px-Carbon_County_Prison_Sides_2724px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Central_Railroad_of_New_Jersey_Station%2C_Jim_Thorpe%2C_PA_01.JPG/960px-Central_Railroad_of_New_Jersey_Station%2C_Jim_Thorpe%2C_PA_01.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Jim_Thorpe_Broadway_Buildings_3008px.jpg/960px-Jim_Thorpe_Broadway_Buildings_3008px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Jim_Thorpe_Clock_Tower_1924px.jpg/960px-Jim_Thorpe_Clock_Tower_1924px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "利哈伊峡谷观光火车": [],
 "蒸汽镇国家历史遗址": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/-1_MRL_Co_Shay_at_Bellows_Falls_VT.jpg/960px--1_MRL_Co_Shay_at_Bellows_Falls_VT.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c0/514_passing_platform.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/BLW_-26_on_the_Turntable_at_Steamtown._%28August_2017%29.jpg/960px-BLW_-26_on_the_Turntable_at_Steamtown._%28August_2017%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Berlin_Mills_Railway_7_at_Steamtown_04-06-2024.jpg/960px-Berlin_Mills_Railway_7_at_Steamtown_04-06-2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/eb/BostonMaine3713.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "拉克万纳煤矿之旅": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Lackawanna_Coal_Mine_Inside.jpg/960px-Lackawanna_Coal_Mine_Inside.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Lackawanna_Coal_Mine_Tour_sign_IMG_1553.JPG/960px-Lackawanna_Coal_Mine_Tour_sign_IMG_1553.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Lackawanna_Coal_Mine_car%2C_Nov_2014.jpg/960px-Lackawanna_Coal_Mine_car%2C_Nov_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沃伦波帕克湖": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Construction_of_Lake_Wallenpaupack_dam_%28cropped%29.jpg/960px-Construction_of_Lake_Wallenpaupack_dam_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Deer-A.jpg/960px-Deer-A.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/DockSpring.jpg/960px-DockSpring.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/DockSummer.jpg/960px-DockSummer.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/LW_Dam.jpg/960px-LW_Dam.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "里基茨峡谷州立公园": [
  "https://upload.wikimedia.org/wikipedia/en/a/a4/RGSP_Bald_EAgle.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Adams_Falls_Chasm.jpg/960px-Adams_Falls_Chasm.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Beginning_of_the_Falls_Trail.JPG/960px-Beginning_of_the_Falls_Trail.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Evergreen_Trail_at_Ricketts_Glen_State_Park_%282%29.JPG/960px-Evergreen_Trail_at_Ricketts_Glen_State_Park_%282%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Lake_Leigh_Dam_1_RGSP.jpg/960px-Lake_Leigh_Dam_1_RGSP.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伯利恒摩拉维亚老城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Bell_House%2C_Church_Street%2C_Bethlehem%2C_PA.jpg/960px-Bell_House%2C_Church_Street%2C_Bethlehem%2C_PA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Bethlehem_Waterworks_Oct_11.JPG/960px-Bethlehem_Waterworks_Oct_11.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Moravian_Church_Bethlehem_2518px.jpg/960px-Moravian_Church_Bethlehem_2518px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Snow_Over_Colonial_Industrial_Quarter_in_Bethlehem_Pennsylvania.jpg/960px-Snow_Over_Colonial_Industrial_Quarter_in_Bethlehem_Pennsylvania.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伯利恒钢铁烟囱": [
  "https://upload.wikimedia.org/wikipedia/commons/5/50/Come_down_to_%40steelstacks_and_join_-GER_and_-ARG_fans_at_-LVSoccerfest_for_the_-WorldCupFinal_-bethlehem_-lehighvalley_%2814645434562%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/1914_Traylor_Engineering_Company.jpg/960px-1914_Traylor_Engineering_Company.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "里海大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Alumni_Memorial_Building_Lehigh_University.jpg/960px-Alumni_Memorial_Building_Lehigh_University.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/e1/Conferences_lehigh.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/6/6f/Goodman_Stadium.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Lafayette_Lehigh_MVP_Trophy.JPG/960px-Lafayette_Lehigh_MVP_Trophy.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/LehighUniversityLibrary.JPG/960px-LehighUniversityLibrary.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "多尼乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/1910_-_Dorney_Park_Grove.jpg/960px-1910_-_Dorney_Park_Grove.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/1922_-_Dorney_Park_Allentown-Kutztown_Trolley.jpg/960px-1922_-_Dorney_Park_Allentown-Kutztown_Trolley.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/1950_-_Dorney_Park_Swimming_Pool.jpg/960px-1950_-_Dorney_Park_Swimming_Pool.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/1972_-_Flying_Dutchman_-_Dorney_Park_-_Allentown_PA.jpg/960px-1972_-_Flying_Dutchman_-_Dorney_Park_-_Allentown_PA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/DP-Thunderhawk.jpg/960px-DP-Thunderhawk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "绘儿乐体验馆": [],
 "国家运河博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Lehigh_Canal-Glendon.jpg/960px-Lehigh_Canal-Glendon.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鹰山保护区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Flickr_-_Nicholas_T_-_Basin.jpg/960px-Flickr_-_Nicholas_T_-_Basin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Flickr_-_Nicholas_T_-_Far_View.jpg/960px-Flickr_-_Nicholas_T_-_Far_View.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Hawk_Mountain_Sanctuary%2C_PA_-_North_Lookout.jpg/960px-Hawk_Mountain_Sanctuary%2C_PA_-_North_Lookout.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/John_Denver_bench.jpg/960px-John_Denver_bench.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Overlook_-_Hawk_Mountain_Sanctuary%2C_PA.jpg/960px-Overlook_-_Hawk_Mountain_Sanctuary%2C_PA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "宾州州立大学": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/6/61/Presidenthouse.jpg/960px-Presidenthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/en/a/a9/Pennsylvania_State_University_monument_outside_Beaver_Stadium.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ag_Hill_Panoramic.jpg/960px-Ag_Hill_Panoramic.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Beaver_Stadium_Whiteout_2018_Pregame.jpg/960px-Beaver_Stadium_Whiteout_2018_Pregame.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/76/CarnegieBuildingPennStateUniversity.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "佩恩洞": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Penn%27s_Cave%2C_Centre_Hall%2C_PA_-_034.jpg/960px-Penn%27s_Cave%2C_Centre_Hall%2C_PA_-_034.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/PennsCaveInside.JPG/960px-PennsCaveInside.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Penns_Cave_House_%28former_hotel%29.JPG/960px-Penns_Cave_House_%28former_hotel%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马蹄形弯道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/A423%2C_Horseshoe_Curve%2C_Altoona%2C_Pennsylvania%2C_USA%2C_1954_centennial_image_in_railroad_museum.jpg/960px-A423%2C_Horseshoe_Curve%2C_Altoona%2C_Pennsylvania%2C_USA%2C_1954_centennial_image_in_railroad_museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Four_trains_abreast--enormous_traffic_on_the_Penn._R%27y%2C_west_of_Altoona%2C_Pa._Digital_ID-_%28b%26w_film_copy_neg.%29_cph_3b39962_http-_hdl.loc.gov_loc.pnp_cph.3b39962.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Horseshoe_Curve_Penna2.jpg/960px-Horseshoe_Curve_Penna2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Horseshoe_Curve_aerial_photo%2C_March_2006.jpg/960px-Horseshoe_Curve_aerial_photo%2C_March_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "宾州大峡谷": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Brown_Township%2C_Pine_Creek_Gorge%2CCurves.jpg/960px-Brown_Township%2C_Pine_Creek_Gorge%2CCurves.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/CanyonPano.jpg/960px-CanyonPano.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Colton_Point_Locomotive.jpg/960px-Colton_Point_Locomotive.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/LHSP_Pine_Creek.JPG/960px-LHSP_Pine_Creek.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/PA-grandcanyon-autumn.JPG/960px-PA-grandcanyon-autumn.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "韦尔斯伯勒小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Business_district_in_Wellsboro.jpg/960px-Business_district_in_Wellsboro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Tioga_County_Courthouse_Official.jpg/960px-Tioga_County_Courthouse_Official.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Wellsboro_Diner_exterior.jpg/960px-Wellsboro_Diner_exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Wellsboro_Diner_interior.jpg/960px-Wellsboro_Diner_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "樱桃泉州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/960px-Crab_Nebula.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/ed/CSSP_Cygnus_Combine1B_NR.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/e4/CSSP_Sagittarius_Combine1C.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Cherry_Springs_1938_Aerial_Photo_Crop.jpg/960px-Cherry_Springs_1938_Aerial_Photo_Crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Cherry_Springs_State_Park_Camping_Area_2.jpg/960px-Cherry_Springs_State_Park_Camping_Area_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "金祖阿桥空中步道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Destroyed_Side_of_the_Kinzua_Bridge.jpg/960px-Destroyed_Side_of_the_Kinzua_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Kinzua_Bridge_State_Park_003.jpg/960px-Kinzua_Bridge_State_Park_003.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Kinzua_Bridge_panorama_2.jpg/960px-Kinzua_Bridge_panorama_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Kinzua_Bridge_wreckage_from_valley.jpg/960px-Kinzua_Bridge_wreckage_from_valley.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Kinzuabridge1.jpg/960px-Kinzuabridge1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "流水别墅": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Fallingwater3.jpg/960px-Fallingwater3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Falling_water_-_panoramio_%281%29.jpg/960px-Falling_water_-_panoramio_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Fallingwater%2C_also_known_as_the_Edgar_J._Kaufmann%2C_Sr.%2C_residence%2C_Pennsylvania%2C_by_Carol_M._Highsmith.jpg/960px-Fallingwater%2C_also_known_as_the_Edgar_J._Kaufmann%2C_Sr.%2C_residence%2C_Pennsylvania%2C_by_Carol_M._Highsmith.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/FallingwaterCantilever570320cv.jpg/960px-FallingwaterCantilever570320cv.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9c/FallingwaterEaves.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "肯塔克山庄": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f6/Kentuck_Knob_panoramic.jpg/960px-Kentuck_Knob_panoramic.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Fallingwater3.jpg/960px-Fallingwater3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Kentuck_Knob_20190516_%2803%29_-_%22Period-Appropriate_Fencing%22.jpg/960px-Kentuck_Knob_20190516_%2803%29_-_%22Period-Appropriate_Fencing%22.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Kentuck_Knob_20190516_%2824%29_-_%22Courtyard-Carport%22.jpg/960px-Kentuck_Knob_20190516_%2824%29_-_%22Courtyard-Carport%22.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "俄亥俄派尔州立公园": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/5/58/Lower_Yough_Rafting.jpg/960px-Lower_Yough_Rafting.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/CucumberFalls.jpg/960px-CucumberFalls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Cucumber_Falls_in_Ohiopyle_State_Park.jpg/960px-Cucumber_Falls_in_Ohiopyle_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Jonathan%27s_Run_Falls.jpg/960px-Jonathan%27s_Run_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Meadow_Run_waterslide.jpg/960px-Meadow_Run_waterslide.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "必要堡国家战场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Braddock%27s_Grave.jpg/960px-Braddock%27s_Grave.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/BraddocksPlaque.jpg/960px-BraddocksPlaque.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Fort_Ligonier3.jpg/960px-Fort_Ligonier3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Fort_Necessity_101114.jpg/960px-Fort_Necessity_101114.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Fort_Necessity_Museum.jpg/960px-Fort_Necessity_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "七泉山度假村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Condos.jpg/960px-Condos.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Drone_Shot.jpg/960px-Drone_Shot.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Front_Side_of_Seven_Springs.jpg/960px-Front_Side_of_Seven_Springs.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Seven_Springs_Logo_blue.jpg/960px-Seven_Springs_Logo_blue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Seven_Springs_Resort_during_summer.jpg/960px-Seven_Springs_Resort_during_summer.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "93 号航班国家纪念地": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/A_tour_of_the_Flight_93_National_Memorial_-_09.jpg/960px-A_tour_of_the_Flight_93_National_Memorial_-_09.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/A_tour_of_the_Flight_93_National_Memorial_-_13.jpg/960px-A_tour_of_the_Flight_93_National_Memorial_-_13.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/f7/Flight_93_Memorial_Tower_of_Voices_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Flight_93_Memorial_Wall.jpg/960px-Flight_93_Memorial_Wall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Flight_93_National_Memorial1.JPG/960px-Flight_93_National_Memorial1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "艾德怀尔德乐园": [
  "https://upload.wikimedia.org/wikipedia/commons/6/63/Captain_Kidds.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Daniel_Tiger%27s_Neighborhood.jpg/960px-Daniel_Tiger%27s_Neighborhood.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/IDLEWILD_MR_ROGERS_TROLLEY_WIDE_200_6_00_8_-_panoramio.jpg/960px-IDLEWILD_MR_ROGERS_TROLLEY_WIDE_200_6_00_8_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Idlewild_Carousel_sign.jpg/960px-Idlewild_Carousel_sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Idlewild_Skooters.jpg/960px-Idlewild_Skooters.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "约翰斯敦洪水国家纪念地": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/A427%2C_Johnstown_Flood_National_Memorial%2C_Pennsylvania%2C_USA%2C_sign_at_dam_site%2C_2016.jpg/960px-A427%2C_Johnstown_Flood_National_Memorial%2C_Pennsylvania%2C_USA%2C_sign_at_dam_site%2C_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/A429%2C_Johnstown_Flood_National_Memorial%2C_Pennsylvania%2C_USA%2C_sign_at_dam_site%2C_2016.jpg/960px-A429%2C_Johnstown_Flood_National_Memorial%2C_Pennsylvania%2C_USA%2C_sign_at_dam_site%2C_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/A430%2C_Johnstown_Flood_National_Memorial%2C_Pennsylvania%2C_USA%2C_sign_at_dam_site%2C_2016.jpg/960px-A430%2C_Johnstown_Flood_National_Memorial%2C_Pennsylvania%2C_USA%2C_sign_at_dam_site%2C_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Johnstown_Tree_in_House_crop.jpg/960px-Johnstown_Tree_in_House_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/What_remains_of_the_South_Fork_Dam_%2811717678065%29.jpg/960px-What_remains_of_the_South_Fork_Dam_%2811717678065%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "耶鲁大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Sonia_Sotomayor_in_SCOTUS_robe.jpg/960px-Sonia_Sotomayor_in_SCOTUS_robe.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Cabinet_card_of_William_Howard_Taft_by_Pach_Brothers_-_Cropped_to_image.jpg/960px-Cabinet_card_of_William_Howard_Taft_by_Pach_Brothers_-_Cropped_to_image.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/bc/A_Front_View_of_Yale_College_and_the_College_Chapel_New_Haven_printed_by_Daniel_Bowen.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/91/A_View_of_the_Buildings_of_Yale_College_at_New_Haven_1807.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Associate_Justice_Brett_Kavanaugh_Official_Portrait_%28full_length%29.jpg/960px-Associate_Justice_Brett_Kavanaugh_Official_Portrait_%28full_length%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "耶鲁大学美术馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/General_George_Washington_at_Trenton_by_John_Trumbull.jpeg/960px-General_George_Washington_at_Trenton_by_John_Trumbull.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/960px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/The_Death_of_General_Montgomery_in_the_Attack_on_Quebec_December_31_1775.jpeg/960px-The_Death_of_General_Montgomery_in_the_Attack_on_Quebec_December_31_1775.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/20240917_cassone.jpg/960px-20240917_cassone.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/20240917_gallery.jpg/960px-20240917_gallery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "耶鲁皮博迪自然历史博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Burke_Hall_of_Dinosaurs_at_Yale_Peabody_Museum.jpg/960px-Burke_Hall_of_Dinosaurs_at_Yale_Peabody_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Central_Gallery_at_Yale_Peabody_Museum.jpg/960px-Central_Gallery_at_Yale_Peabody_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/INTERIOR_OF_PEABODY_MUSEUM_OF_YALE_UNIVERSITY%2C_NEW_HAVEN%2C_CT.jpg/960px-INTERIOR_OF_PEABODY_MUSEUM_OF_YALE_UNIVERSITY%2C_NEW_HAVEN%2C_CT.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Minerological_Department_Peabody_Museum_Kingsley_II.jpg/960px-Minerological_Department_Peabody_Museum_Kingsley_II.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Original_Peabody_Museum%2C_Yale_University._Architectural_sketch_by_J._Cleaveland_Cady.jpg/960px-Original_Peabody_Museum%2C_Yale_University._Architectural_sketch_by_J._Cleaveland_Cady.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "拜内克古籍善本图书馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/20170420_Beinecke_Rare_Book_Library_Interior_Yale_University_New_Haven_Connecticut.jpg/960px-20170420_Beinecke_Rare_Book_Library_Interior_Yale_University_New_Haven_Connecticut.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/ac/Beinecke-and-law-buildings.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Beinecke-gutenburg-bible.jpg/960px-Beinecke-gutenburg-bible.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Beinecke_Library_at_night.JPG/960px-Beinecke_Library_at_night.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Beinecke_Rare_Book_%26_Manuscript_Library_%2854106261813%29.jpg/960px-Beinecke_Rare_Book_%26_Manuscript_Library_%2854106261813%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "耶鲁英国艺术中心": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/5/56/YCBA_interior1.jpg/960px-YCBA_interior1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/0_La_Paix_embrassant_l%27Abondance_-_P.P_Rubens_-_Yale_center_for_British_Art.JPG/960px-0_La_Paix_embrassant_l%27Abondance_-_P.P_Rubens_-_Yale_center_for_British_Art.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Benjamin_West_-_Gentlemen_Fishing_-_Google_Art_Project_%28cropped%29.jpg/960px-Benjamin_West_-_Gentlemen_Fishing_-_Google_Art_Project_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Canaletto_-_St._Paul%27s_Cathedral_-_Google_Art_Project.jpg/960px-Canaletto_-_St._Paul%27s_Cathedral_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/DortorDordrecht.jpg/960px-DortorDordrecht.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗兰克·佩佩披萨店": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Frank_Pepe_%2820663%29.jpg/960px-Frank_Pepe_%2820663%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Frank_Pepe_bacon_spinach_pie.jpg/960px-Frank_Pepe_bacon_spinach_pie.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Frank_pepe_clam_pie.jpg/960px-Frank_pepe_clam_pie.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "路易斯午餐店": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Cheeseburger_at_Louis%27_Lunch%2C_New_Haven.jpg/960px-Cheeseburger_at_Louis%27_Lunch%2C_New_Haven.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Flame_Broilers_at_Louis%27_Lunch.jpg/960px-Flame_Broilers_at_Louis%27_Lunch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Louis%27_Lunch%27s_Front.jpg/960px-Louis%27_Lunch%27s_Front.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/88/Louis_Lassen_Louis%27_Lunch_wagon_%281907-1916%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "东岩公园": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/1/10/Gaff_clean_up.JPG/960px-Gaff_clean_up.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/7f/2009EastRockCanoeMillRiver.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/East_Rock_Park_new_haven082.JPG/960px-East_Rock_Park_new_haven082.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/East_rock_065.JPG/960px-East_rock_065.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/East_rock_089.JPG/960px-East_rock_089.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "灯塔角公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Five_Mile_Point_Light_and_Lighthouse_Point_Park%2C_New_Haven.jpg/960px-Five_Mile_Point_Light_and_Lighthouse_Point_Park%2C_New_Haven.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "米斯蒂克海港博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/a/a2/Annie_sloop_2008.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Brilliant_%28schooner%29.jpg/960px-Brilliant_%28schooner%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b2/Cat_boat_Brek_Marshall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/4/41/Charles_W_Morgan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/EmmaberrymysticCTUSA.jpg/960px-EmmaberrymysticCTUSA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "米斯蒂克水族馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/MysticCTAquariumFeedingTimeVarious042008.JPG/960px-MysticCTAquariumFeedingTimeVarious042008.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Mystic_Aquarium_Penguin_Feeding.JPG/960px-Mystic_Aquarium_Penguin_Feeding.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "米斯蒂克老城与开合桥": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Mystic_River_Bascule_Bridge_%28counter_weights%29.JPG/960px-Mystic_River_Bascule_Bridge_%28counter_weights%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Mystic_River_Bascule_Bridge_%28looking_west%29.JPG/960px-Mystic_River_Bascule_Bridge_%28looking_west%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Mystic_River_Bascule_Bridge_%28plague%29.JPG/960px-Mystic_River_Bascule_Bridge_%28plague%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Mystic_River_Bascule_Bridge_Pivot_Wheel.JPG/960px-Mystic_River_Bascule_Bridge_Pivot_Wheel.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Mystic_River_Bascule_Bridge_closing.JPG/960px-Mystic_River_Bascule_Bridge_closing.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奥尔德米斯蒂克村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Olde_Mistick_Village_Duck_Pond_2024-06-11.jpg/960px-Olde_Mistick_Village_Duck_Pond_2024-06-11.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Cornerstone_Playhouse.jpg/960px-Cornerstone_Playhouse.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/St._Matthias_Anglican_Church_Mystic_CT_2024-06-11.jpg/960px-St._Matthias_Anglican_Church_Mystic_CT_2024-06-11.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鹦鹉螺号潜艇博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/6/6f/Bushnell_Turtle_model_US_Navy_Submarine_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/HA-8%2C_Japanese_midget_submarine%2C_Submarine_Force_Library_%26_Museum%2C_Groton%2C_Connecticut.jpg/960px-HA-8%2C_Japanese_midget_submarine%2C_Submarine_Force_Library_%26_Museum%2C_Groton%2C_Connecticut.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Submarine_Force_Library_and_Museum%2C_Groton_CT.jpg/960px-Submarine_Force_Library_and_Museum%2C_Groton_CT.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/ba/UGM-84_Harpoon_at_Submarine_Force_Museum_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/USS_George_Washington_Sail.JPG/960px-USS_George_Washington_Sail.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃塞克斯蒸汽火车与游船": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/0902_passes_Dock_Road.jpg/960px-0902_passes_Dock_Road.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Bridge_remains_along_Fenwick_Branch_causeway%2C_December_2016.JPG/960px-Bridge_remains_along_Fenwick_Branch_causeway%2C_December_2016.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Connecticut_Coke_Company_-3.jpg/960px-Connecticut_Coke_Company_-3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Connecticut_Eastern_Railroad_Museum_%28Willimantic%2C_Connecticut%29_%2831561031808%29.jpg/960px-Connecticut_Eastern_Railroad_Museum_%28Willimantic%2C_Connecticut%29_%2831561031808%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Connecticut_Eastern_Railroad_Museum_%28Willimantic%2C_Connecticut%29_%2831561041158%29.jpg/960px-Connecticut_Eastern_Railroad_Museum_%28Willimantic%2C_Connecticut%29_%2831561041158%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "快活林赌场度假村": [
  "https://upload.wikimedia.org/wikipedia/en/b/bc/Birchfield.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Foxwood_Casino.JPG/960px-Foxwood_Casino.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "金神大赌场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Earth_Expo_%26_Convention_Center.jpg/960px-Earth_Expo_%26_Convention_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Earth_Tower%2C_Mohegan_Sun%2C_Uncasville%2C_CT.jpg/960px-Earth_Tower%2C_Mohegan_Sun%2C_Uncasville%2C_CT.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Earth_Tower_Room.jpg/960px-Earth_Tower_Room.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Mohegan_Sun.jpg/960px-Mohegan_Sun.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Mohegan_Sun_3.jpg/960px-Mohegan_Sun_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "皮科特印第安博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Pequot_tower.jpg/960px-Pequot_tower.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Pequot_village.jpg/960px-Pequot_village.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/66/StudioEIS_Mashantucket_Pequot_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "斯托宁顿老村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Stonington_%28borough%29%2C_Connecticut_2016_153.jpg/960px-Stonington_%28borough%29%2C_Connecticut_2016_153.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Stonington_%28borough%29%2C_Connecticut_2016_156.jpg/960px-Stonington_%28borough%29%2C_Connecticut_2016_156.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Stonington_%28borough%29%2C_Connecticut_2016_161.jpg/960px-Stonington_%28borough%29%2C_Connecticut_2016_161.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Stonington_%28borough%29%2C_Connecticut_2016_162.jpg/960px-Stonington_%28borough%29%2C_Connecticut_2016_162.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Stonington_%28borough%29%2C_Connecticut_2016_163.jpg/960px-Stonington_%28borough%29%2C_Connecticut_2016_163.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "海洋海滩公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Picturesque_New_London_and_its_environs_-_Grofton%2C_Mystic%2C_Montville%2C_Waterford%2C_at_the_commencement_of_the_twentieth_century_%281901%29_%2814767628525%29.jpg/960px-Picturesque_New_London_and_its_environs_-_Grofton%2C_Mystic%2C_Montville%2C_Waterford%2C_at_the_commencement_of_the_twentieth_century_%281901%29_%2814767628525%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "守望山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Fort_Mansfield.jpg/960px-Fort_Mansfield.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Holiday_House_on_Watch_Hill.jpg/960px-Holiday_House_on_Watch_Hill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Napatree_Point.JPG/960px-Napatree_Point.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Watch_Hill%2C_RI_panorama.jpg/960px-Watch_Hill%2C_RI_panorama.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Watchhilllighthouse.JPG/960px-Watchhilllighthouse.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马克·吐温故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/MARK_TWAIN_HOUSE.jpg/960px-MARK_TWAIN_HOUSE.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/MarkTwainHartford2.jpg/960px-MarkTwainHartford2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Mark_Twain_House_%26_Museum_%2855618783510%29.jpg/960px-Mark_Twain_House_%26_Museum_%2855618783510%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Mark_Twain_House_and_Museum_2007.jpg/960px-Mark_Twain_House_and_Museum_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/38/Twain_House_3rd_floor_billiard_room_HABS_CONN%2C2-HARF%2C16-89.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "斯托夫人故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Katherinedayhouse.jpg/960px-Katherinedayhouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Stowe_Center_for_Literary_Activism_%2855618577734%29.jpg/960px-Stowe_Center_for_Literary_Activism_%2855618577734%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沃兹沃思艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/BschoolUH.JPG/960px-BschoolUH.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Hooker_and_Company_Frederic_Edwin_Church.jpeg/960px-Hooker_and_Company_Frederic_Edwin_Church.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Nathan_Hale_statue_at_Wadsworth_Atheneum.jpg/960px-Nathan_Hale_statue_at_Wadsworth_Atheneum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Orazio_Gentileschi_-_Judith_and_Her_Maidservant_with_the_Head_of_Holofernes.JPG/960px-Orazio_Gentileschi_-_Judith_and_Her_Maidservant_with_the_Head_of_Holofernes.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Pannini%2C_Giovanni_Paolo_-_Interior_of_a_Picture_Gallery_with_the_Collection_of_Cardinal_Silvio_Valenti_Gonzaga_-_1740.jpg/960px-Pannini%2C_Giovanni_Paolo_-_Interior_of_a_Picture_Gallery_with_the_Collection_of_Cardinal_Silvio_Valenti_Gonzaga_-_1740.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康涅狄格州议会大厦": [
  "https://upload.wikimedia.org/wikipedia/commons/b/be/CT_state_capitol_tower_%26_dome.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Connecticut_State_Capitol%2C_aerial_view.jpg/960px-Connecticut_State_Capitol%2C_aerial_view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Connecticut_State_Capitol_%2855617356712%29.jpg/960px-Connecticut_State_Capitol_%2855617356712%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Connecticut_State_Capitol_cupola%2C_wide_view.jpg/960px-Connecticut_State_Capitol_cupola%2C_wide_view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Genius_of_Connecticut_statue%2C_by_Randolph_Rogers.jpg/960px-Genius_of_Connecticut_statue%2C_by_Randolph_Rogers.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康涅狄格科学中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/CT_Science_Center_11_-_Wall_of_Invention_and_Ingenuity.JPG/960px-CT_Science_Center_11_-_Wall_of_Invention_and_Ingenuity.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Connecticut_Science_Center_from_the_Riverfront_%2855622268714%29.jpg/960px-Connecticut_Science_Center_from_the_Riverfront_%2855622268714%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "吉列城堡州立公园": [
  "https://upload.wikimedia.org/wikipedia/commons/6/62/03_gilette_longview.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Castle_Front_1.jpg/960px-Castle_Front_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/ETH-BIB-Connecticut%2C_Gillette_Castle%2C_%C3%9Cberreste_einer_Br%C3%BCcke-SIK_04-E0735-246.jpg/960px-ETH-BIB-Connecticut%2C_Gillette_Castle%2C_%C3%9Cberreste_einer_Br%C3%BCcke-SIK_04-E0735-246.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Gilettes_Castle_KevinPepin_01.jpg/960px-Gilettes_Castle_KevinPepin_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Gillete_Castle_Rear.jpg/960px-Gillete_Castle_Rear.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "恐龙州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Dinosaur_State_Park_%28Rocky_Hill%2C_CT%29_-_close-up.JPG/960px-Dinosaur_State_Park_%28Rocky_Hill%2C_CT%29_-_close-up.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Dinosaur_State_Park_%28Rocky_Hill%2C_CT%29_-_dome.JPG/960px-Dinosaur_State_Park_%28Rocky_Hill%2C_CT%29_-_dome.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康庞斯湖游乐园": [
  "https://upload.wikimedia.org/wikipedia/commons/2/2b/Boulder_Dash.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Decommissioned_Lake_Compounce_chair_lift_on_Tunxis_Trail_2019.jpg/960px-Decommissioned_Lake_Compounce_chair_lift_on_Tunxis_Trail_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/5b/Down_Time.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/d6/Ghosthunt.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/ec/Green_Dragon.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "伊丽莎白公园玫瑰园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Dawn_Redwood_in_Elizabeth_Park%2C_West_Hartford%2C_CT_-_June_22%2C_2013.jpg/960px-Dawn_Redwood_in_Elizabeth_Park%2C_West_Hartford%2C_CT_-_June_22%2C_2013.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Elizabeth_Park_greenhouse_and_herb_garden%2C_August_10%2C_2008.jpg/960px-Elizabeth_Park_greenhouse_and_herb_garden%2C_August_10%2C_2008.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Kousa_Dogwood_Tree%2C_Elizabeth_Park%2C_West_Hartford%2C_CT_-_June_23%2C_2015.jpg/960px-Kousa_Dogwood_Tree%2C_Elizabeth_Park%2C_West_Hartford%2C_CT_-_June_23%2C_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Kwanzan_Cherry_Tree_with_benches%2C_Elizabeth_Park%2C_West_Hartford%2C_CT_-_May_12%2C_2013.jpg/960px-Kwanzan_Cherry_Tree_with_benches%2C_Elizabeth_Park%2C_West_Hartford%2C_CT_-_May_12%2C_2013.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Redbud_Tree%2C_Elizabeth_Park%2C_West_Hartford%2C_CT_-_May_12%2C_2015.jpg/960px-Redbud_Tree%2C_Elizabeth_Park%2C_West_Hartford%2C_CT_-_May_12%2C_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新英格兰航空博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/SDC10258.JPG/960px-SDC10258.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布朗大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/121_South_Main_St_and_Providence_River.jpg/960px-121_South_Main_St_and_Providence_River.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Alpert_Medical_School%2C_Providence%2C_Rhode_Island.jpg/960px-Alpert_Medical_School%2C_Providence%2C_Rhode_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Brown%27s_Open_Curriculum_50_years_picnic.jpg/960px-Brown%27s_Open_Curriculum_50_years_picnic.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Brown%27s_University_Hall_in_2007.jpg/960px-Brown%27s_University_Hall_in_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Brown_Stadium_Providence_Rhode_Island_wide_view.jpg/960px-Brown_Stadium_Providence_Rhode_Island_wide_view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗德岛设计学院博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/f/ff/Bruges_Master_-_Portrait_of_a_Cleric_-_45.042_-_Rhode_Island_School_of_Design_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Buddha_Mahavairocana%2C_RISD.jpg/960px-Buddha_Mahavairocana%2C_RISD.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Charles_Lock_Eastlake_-_The_Celian_Hill_from_the_Palatine_-_56.099_-_Rhode_Island_School_of_Design_Museum.jpg/960px-Charles_Lock_Eastlake_-_The_Celian_Hill_from_the_Palatine_-_56.099_-_Rhode_Island_School_of_Design_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Claude_Monet_-_Hyde_Park%2C_London_%28c._1871%29.jpg/960px-Claude_Monet_-_Hyde_Park%2C_London_%28c._1871%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Paul_C%C3%A9zanne_-_Still_Life_with_Apples_-_41.012_-_Rhode_Island_School_of_Design_Museum.jpg/960px-Paul_C%C3%A9zanne_-_Still_Life_with_Apples_-_41.012_-_Rhode_Island_School_of_Design_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "水火节": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Providence_Waterfire_at_Waterplace_Bridge.jpg/960px-Providence_Waterfire_at_Waterplace_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Providence_Waterfire_two_braziers.jpg/960px-Providence_Waterfire_two_braziers.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/WaterFire_Providence.jpg/960px-WaterFire_Providence.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Waterfire_flicker_image_4.jpg/960px-Waterfire_flicker_image_4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗德岛州议会大厦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/2021_Rhode_Island_State_House_from_east.jpg/960px-2021_Rhode_Island_State_House_from_east.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/2024_RI_State_House_Christmas_Tree.jpg/960px-2024_RI_State_House_Christmas_Tree.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Bronze_head_of_The_Independent_Man.jpg/960px-Bronze_head_of_The_Independent_Man.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Gallery_view_of_the_Rhode_Island_State_House_-_House_Chamber.jpg/960px-Gallery_view_of_the_Rhode_Island_State_House_-_House_Chamber.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Gettysburg_Gun.JPG/960px-Gettysburg_Gun.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "本尼菲特街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/309_Benefit_and_First_Unitarian_Church_Providence%2C_Rhode_Island%2C_2_April_2011_-_Flickr_-_PhillipC_%281%29.jpg/960px-309_Benefit_and_First_Unitarian_Church_Providence%2C_Rhode_Island%2C_2_April_2011_-_Flickr_-_PhillipC_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "联邦山小意大利": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/57_Federal_Street.jpg/960px-57_Federal_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Although_many_ask_whether_it%27s_a_pineapple_or_a_pine_cone_hanging_under_the_main_entrance_arch_in_Providence%2C_Rhode_Island%27s_Little_Italy_section_in_the_Federal_Hill_neighborhood.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/DePasquale_Fountain%2C_Providence.jpg/960px-DePasquale_Fountain%2C_Providence.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Friday_night_crowd_at_the_outdoor_cafes_in_Providence%2C_Rhode_Island%27s%2C_Little_Italy_section%2C_part_of_the_city%27s_Federal_Hill_neighborhood.jpg/960px-Friday_night_crowd_at_the_outdoor_cafes_in_Providence%2C_Rhode_Island%27s%2C_Little_Italy_section%2C_part_of_the_city%27s_Federal_Hill_neighborhood.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Houses_on_Federal_Hill%2C_Providence_Rhode_Island.jpg/960px-Houses_on_Federal_Hill%2C_Providence_Rhode_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "罗杰·威廉姆斯公园动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Astrochelys_radiata_-Roger_Williams_Park_Zoo%2C_USA-8a.jpg/960px-Astrochelys_radiata_-Roger_Williams_Park_Zoo%2C_USA-8a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/BaldEagle_%28Haliaeetus_leucocephalus%29.jpg/960px-BaldEagle_%28Haliaeetus_leucocephalus%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Giraffa_camelopardalis_-Roger_Williams_Park_Zoo%2C_USA-8a.jpg/960px-Giraffa_camelopardalis_-Roger_Williams_Park_Zoo%2C_USA-8a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Loxodonta_africana_-Roger_Williams_Park_Zoo%2C_USA-8a.jpg/960px-Loxodonta_africana_-Roger_Williams_Park_Zoo%2C_USA-8a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Red_River_Hog_in_Mud_%2821788415603%29.jpg/960px-Red_River_Hog_in_Mud_%2821788415603%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "普罗维登斯儿童博物馆": [],
 "战舰湾": [
  "https://upload.wikimedia.org/wikipedia/en/3/33/Battleship_Cove_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/BC-CoveNBridge1d.jpg/960px-BC-CoveNBridge1d.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Bow_of_USS_Fall_River_at_Battleship_Cove.JPG/960px-Bow_of_USS_Fall_River_at_Battleship_Cove.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Deck_of_the_USS_Lionfish.JPG/960px-Deck_of_the_USS_Lionfish.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Hiddensee_in_Battleship_Cove.JPG/960px-Hiddensee_in_Battleship_Cove.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "听涛山庄": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Breakers_01.jpg/960px-Breakers_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Breakers_Kitchen.JPG/960px-Breakers_Kitchen.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Breakers_Library.JPG/960px-Breakers_Library.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Cornelius_Bedroom_Breakers.JPG/960px-Cornelius_Bedroom_Breakers.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/35/Mrs._Cornelius_Vanderbilt%2C_II_and_her_daughters%2C_Gladys_and_Gertrude%2C_having_tea_in_the_libtary_at_the_Breakers_Newport%2C_Rhode_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "大理石宫": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chineseteahouse.Newport.JPG/960px-Chineseteahouse.Newport.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Marble_House%2C_Newport%2C_R.I._LCCN2014699475.jpg/960px-Marble_House%2C_Newport%2C_R.I._LCCN2014699475.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Marble_House%2C_Newport%2C_RI.JPG/960px-Marble_House%2C_Newport%2C_RI.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Marble_House%2C_Newport.jpg/960px-Marble_House%2C_Newport.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Marble_House%2C_Newport_RI.jpg/960px-Marble_House%2C_Newport_RI.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "榆树庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Chateaud%27asni%C3%A8res.jpg/960px-Chateaud%27asni%C3%A8res.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/54/Edward_Julius_Berwind_a_Coal_Mine_owner.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Elms%2C_Newport%2C_RI%2C_facing_sea%2C_1968.jpg/960px-Elms%2C_Newport%2C_RI%2C_facing_sea%2C_1968.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Elms_Garden%2C_Fountain.jpg/960px-Elms_Garden%2C_Fountain.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Elms_Mansion_gardens%2C_1968.jpg/960px-Elms_Mansion_gardens%2C_1968.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "玫瑰崖庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Rosecliff_%281308020662%29.jpg/960px-Rosecliff_%281308020662%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "悬崖步道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Cliff_Walk_-_Newport%2C_Rhode_Island%2C_USA_-_August_15%2C_2015_03.jpg/960px-Cliff_Walk_-_Newport%2C_Rhode_Island%2C_USA_-_August_15%2C_2015_03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Newport_Cliff_Walk_sign%2C_Rhode_Island.jpg/960px-Newport_Cliff_Walk_sign%2C_Rhode_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Newport_Forty_Steps.jpg/960px-Newport_Forty_Steps.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Rough_Point_viewed_from_the_Cliff_Walk.jpg/960px-Rough_Point_viewed_from_the_Cliff_Walk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "海洋大道与布伦顿角": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Brenton_Point_State_Park%2C_Newport_Rhode_Island-panorama.jpg/960px-Brenton_Point_State_Park%2C_Newport_Rhode_Island-panorama.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Brenton_Point_State_Park_building%2C_Newport_Rhode_Island.jpg/960px-Brenton_Point_State_Park_building%2C_Newport_Rhode_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鲍恩码头与泰晤士街": [],
 "国际网球名人堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Hall_of_Famers_Gallery_at_the_International_Tennis_Hall_of_Fame.jpg/960px-Hall_of_Famers_Gallery_at_the_International_Tennis_Hall_of_Fame.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/ITHF_Arcade_1.jpg/960px-ITHF_Arcade_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/ITHF_Bellevue_Entrance.jpg/960px-ITHF_Bellevue_Entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/ITHF_V_Gray%2BYellow.jpg/960px-ITHF_V_Gray%2BYellow.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/ITHF_courtyard.jpg/960px-ITHF_courtyard.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "亚当斯堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Aerial_view_of_Fort_Adams%2C_Newport%2C_R.I_%2866447%29.jpg/960px-Aerial_view_of_Fort_Adams%2C_Newport%2C_R.I_%2866447%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Entrance_to_old_Fort_Adams.JPG/960px-Entrance_to_old_Fort_Adams.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/20/FortAdamsNewportRI.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/c/cd/FortAdamsWest01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Fort_Adams_01.jpg/960px-Fort_Adams_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伊斯顿海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Easton%27s_Beach_aka_First_Beach%2C_Newport_Rhode_Island.jpg/960px-Easton%27s_Beach_aka_First_Beach%2C_Newport_Rhode_Island.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Easton%27s_Beach%2C_Newport%2C_R.I_%2871096%29.jpg/960px-Easton%27s_Beach%2C_Newport%2C_R.I_%2871096%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Easton%27s_Beach_Bathing_Pavilion_Postcard_Newport_1900s.jpg/960px-Easton%27s_Beach_Bathing_Pavilion_Postcard_Newport_1900s.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Charles_De_Wolf_Brownell_-_Easton%27s_Beach%2C_Newport%2C_Rhode_Island.jpg/960px-Charles_De_Wolf_Brownell_-_Easton%27s_Beach%2C_Newport%2C_Rhode_Island.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Rhode_Island._Newport_Easton%27s_Beach_LCCN2011660933.jpg/960px-Rhode_Island._Newport_Easton%27s_Beach_LCCN2011660933.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "绿色动物造型园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Brayton_House_at_Green_Animals_Topiary_Garden_in_Portsmouth_Rhode_Island_Preservation_Society_of_Newport_County_crop.jpg/960px-Brayton_House_at_Green_Animals_Topiary_Garden_in_Portsmouth_Rhode_Island_Preservation_Society_of_Newport_County_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/IMG_3915_-_panoramio.jpg/960px-IMG_3915_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/IMG_3935_-_panoramio.jpg/960px-IMG_3935_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布洛克岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Atlantic_Ocean_Block_Island_2014.jpg/960px-Atlantic_Ocean_Block_Island_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Block_Island_Airport_2021.jpg/960px-Block_Island_Airport_2021.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Block_Island_Ferry_Carol_Jean_departing_Block_Island_7-23-2015.jpg/960px-Block_Island_Ferry_Carol_Jean_departing_Block_Island_7-23-2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Block_Island_Offshore_Wind_Turbines.jpg/960px-Block_Island_Offshore_Wind_Turbines.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Block_Island_Southeast_Light%2C_May%2C_2015.jpg/960px-Block_Island_Southeast_Light%2C_May%2C_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "莫希根断崖": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Mohegan_Bluffs.jpg/960px-Mohegan_Bluffs.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "自由之路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/2006Boston066.jpg/960px-2006Boston066.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Boston_Freedom_Trail_path.jpg/960px-Boston_Freedom_Trail_path.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/USA-The_Freedom_Trail.JPG/960px-USA-The_Freedom_Trail.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波士顿公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/1829_Boston_Common_by_James_Kidder%2C_Senefelder_Lith._Co.%2C_from_the_Digital_Commonwealth_-_commonwealth_c821gs31f.jpg/960px-1829_Boston_Common_by_James_Kidder%2C_Senefelder_Lith._Co.%2C_from_the_Digital_Commonwealth_-_commonwealth_c821gs31f.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/2017_Boston_Common_Frog_Pond_from_northwest.jpg/960px-2017_Boston_Common_Frog_Pond_from_northwest.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Aerial_View_Parkman_Bandstand_at_Boston_Common_2.jpg/960px-Aerial_View_Parkman_Bandstand_at_Boston_Common_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Boston_Common_May_2018_001.jpg/960px-Boston_Common_May_2018_001.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/02/Boston_Common_Public_Garden_1890.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "波士顿公共花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/1850_Plan_of_Public_Garden%2C_showing_proposed_arrangement_of_lots_thereon%2C_by_Ezra_Lincoln%2C_from_the_Digital_Commonwealth_-_commonwealth_9s161j39hjpg.jpg/960px-1850_Plan_of_Public_Garden%2C_showing_proposed_arrangement_of_lots_thereon%2C_by_Ezra_Lincoln%2C_from_the_Digital_Commonwealth_-_commonwealth_9s161j39hjpg.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/2017_Boston_Public_Garden_Lagoon_Bridge_from_south.jpg/960px-2017_Boston_Public_Garden_Lagoon_Bridge_from_south.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/2017_Boston_Public_Garden_Swan_Boats_from_west_closeup.jpg/960px-2017_Boston_Public_Garden_Swan_Boats_from_west_closeup.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Boston_%282019%29_-_254.jpg/960px-Boston_%282019%29_-_254.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Boston_Common_Lake_April_2025.jpg/960px-Boston_Common_Lake_April_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "昆西市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Quincy_Market_%286226181026%29.jpg/960px-Quincy_Market_%286226181026%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/2350730045_QuincyMarket.jpg/960px-2350730045_QuincyMarket.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Atlas_of_the_city_of_Boston_-_city_proper_-_plate_19_%2819674952139%29.jpg/960px-Atlas_of_the_city_of_Boston_-_city_proper_-_plate_19_%2819674952139%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Boston%2C_Quincy_Market.jpg/960px-Boston%2C_Quincy_Market.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Boston%2C_South_Market.jpg/960px-Boston%2C_South_Market.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新英格兰水族馆": [
  "https://upload.wikimedia.org/wikipedia/commons/d/d6/1985_BostonMA_6380743269.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/2010_Aquarium_Boston_4571605898.jpg/960px-2010_Aquarium_Boston_4571605898.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Atlantic_Harbor_Seal_outside_of_the_New_England_Aquarium.jpg/960px-Atlantic_Harbor_Seal_outside_of_the_New_England_Aquarium.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Boston_Aquarium%2C_Central_Wharf%2C_Boston_%28493577%29_%2824864756821%29.jpg/960px-Boston_Aquarium%2C_Central_Wharf%2C_Boston_%28493577%29_%2824864756821%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Boston_Aquarium%2C_Central_Wharf%2C_Boston_%28493614%29_%2811062332174%29.jpg/960px-Boston_Aquarium%2C_Central_Wharf%2C_Boston_%28493614%29_%2811062332174%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波士顿儿童博物馆": [
  "https://upload.wikimedia.org/wikipedia/en/a/a6/BCM_logo_FINAL_Horiz.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Boston_Children%27s_Museum_%2854960643491%29.jpg/960px-Boston_Children%27s_Museum_%2854960643491%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Boston_Childrens_Museum_P1000509.JPG/960px-Boston_Childrens_Museum_P1000509.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Hood_Milk_Bottle_%2854960892944%29.jpg/960px-Hood_Milk_Bottle_%2854960892944%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/NB_Climb.JPG/960px-NB_Climb.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波士顿科学博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/3/37/Archimedean_Excogitation.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Boston_Museum_of_Science_during_renovations%2C_June_2025.JPG/960px-Boston_Museum_of_Science_during_renovations%2C_June_2025.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b7/Boston_science_museum_demonstration.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Decavitator%2C_Boston_MA.jpg/960px-Decavitator%2C_Boston_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/East_Cambridge_Bridge%2C_1910s.jpg/960px-East_Cambridge_Bridge%2C_1910s.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波士顿美术馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/John_Singer_Sargent_-_Mrs._Fiske_Warren_%28Gretchen_Osgood%29_and_Her_Daughter_Rachel_-_Google_Art_Project.jpg/960px-John_Singer_Sargent_-_Mrs._Fiske_Warren_%28Gretchen_Osgood%29_and_Her_Daughter_Rachel_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Gustave_Caillebotte_-Man_at_His_Bath.jpg/960px-Gustave_Caillebotte_-Man_at_His_Bath.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Cole_Thomas_Expulsion_from_the_Garden_of_Eden_1828.jpg/960px-Cole_Thomas_Expulsion_from_the_Garden_of_Eden_1828.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Mary_Stevenson_Cassatt_-_In_the_Loge_-_Google_Art_Project.jpg/960px-Mary_Stevenson_Cassatt_-_In_the_Loge_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/J_S_Copley_-_Paul_Revere_%28cropped%29.jpg/960px-J_S_Copley_-_Paul_Revere_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伊莎贝拉嘉纳艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/2012_GardnerMuseum_Boston_USA_1.jpg/960px-2012_GardnerMuseum_Boston_USA_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/2012_GardnerMuseum_Boston_USA_2.jpg/960px-2012_GardnerMuseum_Boston_USA_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Anders_Zorn_-_Isabella_Stewart_Gardner_in_Venice_-_P17e10_-_Isabella_Stewart_Gardner_Museum.jpg/960px-Anders_Zorn_-_Isabella_Stewart_Gardner_in_Venice_-_P17e10_-_Isabella_Stewart_Gardner_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Domenico_Tintoretto_-_Lady_in_Black.jpg/960px-Domenico_Tintoretto_-_Lady_in_Black.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/EL_JALEO-SINGER.jpg/960px-EL_JALEO-SINGER.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "芬威球场": [
  "https://upload.wikimedia.org/wikipedia/en/d/d5/Fenway_Park_Boston_diagram_1912_10_04.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/131023-F-PR861-033_Hanscom_participates_in_World_Series_pregame_events.jpg/960px-131023-F-PR861-033_Hanscom_participates_in_World_Series_pregame_events.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Dsc_6431_Pesky%27s_Pole.jpg/960px-Dsc_6431_Pesky%27s_Pole.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Fenway10.jpg/960px-Fenway10.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/26/FenwayPark_1917.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "宪法号护卫舰": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/1924-02_RPPC_Old_Ironsides_coming_into_Houston.jpg/960px-1924-02_RPPC_Old_Ironsides_coming_into_Houston.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Burning_of_the_uss_philadelphia.jpg/960px-Burning_of_the_uss_philadelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Chase_of_the_Constitution%2C_July_1812.jpg/960px-Chase_of_the_Constitution%2C_July_1812.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Commander_Billie_J._Farrell_%28January_2021%29_%28cropped%29.jpg/960px-Commander_Billie_J._Farrell_%28January_2021%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Constitution1803.jpg/960px-Constitution1803.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "邦克山纪念碑": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Bunker_Hill_%287201188696%29.jpg/960px-Bunker_Hill_%287201188696%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/10/Bunker_Hill_-_Charlestown%2CMA_7.8.2010_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Bunker_Hill_250th_Anniversary_Military_Celebration_%289112366%29.jpg/960px-Bunker_Hill_250th_Anniversary_Military_Celebration_%289112366%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/6d/Bunker_Hill_Downstairs.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Bunker_Hill_Monument%2C_Monument_Square%2C_Charlestown%2C_Mass.%2C_by_Leon_Abdalian%2C_September_1%2C_1920%2C_from_the_Digital_Commonwealth_-_commonwealth_37720k178.jpg/960px-Bunker_Hill_Monument%2C_Monument_Square%2C_Charlestown%2C_Mass.%2C_by_Leon_Abdalian%2C_September_1%2C_1920%2C_from_the_Digital_Commonwealth_-_commonwealth_37720k178.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波士顿倾茶事件船与博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Boston_Tea_Party_Ships_%26_Museum%2C_Boston%2C_Massachusetts%2C_US_%28PPL2-Enhanced%29_julesvernex2.jpg/960px-Boston_Tea_Party_Ships_%26_Museum%2C_Boston%2C_Massachusetts%2C_US_%28PPL2-Enhanced%29_julesvernex2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Tea_Wharf_at_the_Boston_Tea_Party_Ships_%26_Museum.jpg/960px-Tea_Wharf_at_the_Boston_Tea_Party_Ships_%26_Museum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Boston_Tea_Party_Ships_%26_Museum_with_kayaks_in_the_foreground%2C_Boston%2C_Massachusetts%2C_US_%28PPL2-Enhanced%29_julesvernex2.jpg/960px-Boston_Tea_Party_Ships_%26_Museum_with_kayaks_in_the_foreground%2C_Boston%2C_Massachusetts%2C_US_%28PPL2-Enhanced%29_julesvernex2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Boston_Tea_Party_Ship_%26_Museum%2C_Boston_%28493622%29_%2811062417793%29.jpg/960px-Boston_Tea_Party_Ship_%26_Museum%2C_Boston_%28493622%29_%2811062417793%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Boston_Tea_Party_Ships_%26_Museum_%2854960819933%29.jpg/960px-Boston_Tea_Party_Ships_%26_Museum_%2854960819933%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "老州议会大厦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/The_Boston_Massacre_MET_DT2086.jpg/960px-The_Boston_Massacre_MET_DT2086.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Old_State_House%2C_Washington_St%2C_Boston_%28493457%29_%2810773321993%29.jpg/960px-Old_State_House%2C_Washington_St%2C_Boston_%28493457%29_%2810773321993%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/2024_Old_State_House_Lion_-_Boston.jpg/960px-2024_Old_State_House_Lion_-_Boston.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/2024_Old_State_House_Unicorn_-_Boston.jpg/960px-2024_Old_State_House_Unicorn_-_Boston.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/2350780231_OldStateHs.jpg/960px-2350780231_OldStateHs.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马萨诸塞州议会大厦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Aerial_view_of_Massachusetts_City_State_House_2.jpg/960px-Aerial_view_of_Massachusetts_City_State_House_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Aerial_view_of_Massachusetts_State_House.jpg/960px-Aerial_view_of_Massachusetts_State_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Boston-view-1841-Havell.jpeg/960px-Boston-view-1841-Havell.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2d/MAstatehouse62.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Massachusetts_House_of_Representatives_01.jpg/960px-Massachusetts_House_of_Representatives_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "老北教堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/193_195_Salem.jpg/960px-193_195_Salem.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/2017_Old_North_Church_from_Hull_Street.jpg/960px-2017_Old_North_Church_from_Hull_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Antique_views_of_ye_towne_of_Boston_%281882%29_%2814583879097%29.jpg/960px-Antique_views_of_ye_towne_of_Boston_%281882%29_%2814583879097%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/52/BostonOldChurch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Boston_-_Old_North_Church_%2848718566608%29.jpg/960px-Boston_-_Old_North_Church_%2848718566608%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "北角小意大利": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/All_Saints_Way_in_Boston_%2810850p%29.jpg/960px-All_Saints_Way_in_Boston_%2810850p%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Boston_-_North_End_%2848718567143%29.jpg/960px-Boston_-_North_End_%2848718567143%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Boston_MA_North_Terminal_Garage.jpg/960px-Boston_MA_North_Terminal_Garage.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Bricco_Salumeria_shop_in_the_North_End.jpg/960px-Bricco_Salumeria_shop_in_the_North_End.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9e/Bundesarchiv_Bild_137-047635%2C_USA%2C_Boston%2C_Hannoverstrasse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "灯塔山与橡果街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/1800_beacon_hill.jpg/960px-1800_beacon_hill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/1st_Harrison_Gray_Otis_House.JPG/960px-1st_Harrison_Gray_Otis_House.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/2010_ChestnutSt_CharlesSt_Boston.jpg/960px-2010_ChestnutSt_CharlesSt_Boston.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/2nd_Harrison_Gray_Otis_House.jpg/960px-2nd_Harrison_Gray_Otis_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/77_MtVernonSt_Boston_2010_f2.jpg/960px-77_MtVernonSt_Boston_2010_f2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纽伯里街": [
  "https://upload.wikimedia.org/wikipedia/commons/5/53/%28USA%29_Boston_Exeter_Street%2C_Back_Bay.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/3/3b/93-95_Newbury_St%2C_Boston%2C_MA_Newbury_Street%2C_Boston_Back_Bay.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Boston6.JPG/960px-Boston6.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c3/Brooks_Brothers_is_the_oldest_men%27s_clothier_in_the_United_States_and_is_headquartered_on_Madison_Avenue_in_Manhattan%2C_New_York_City_%28this_is_the_Boston_store%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/92/Newbury_Street_Back_Bay%2C_Boston_Photo_by_David_Adam_Kess._Newbury_Street%2C_Boston_Back_Bay%2C_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "科普利广场与三一教堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/BPLCopleyWest.JPG/960px-BPLCopleyWest.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Back_Bay_East%2C_Boston%2C_MA%2C_USA_-_panoramio_%2839%29.jpg/960px-Back_Bay_East%2C_Boston%2C_MA%2C_USA_-_panoramio_%2839%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Boston6.JPG/960px-Boston6.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/ed/Boston_1888_Sampson_ArtSquare.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Copley_Square_Farmer%27s_Market.jpg/960px-Copley_Square_Farmer%27s_Market.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波士顿公共图书馆": [
  "https://upload.wikimedia.org/wikipedia/commons/0/0e/2350781505_BPL_BoylstonSt.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/2387501459_CopleySq.jpg/960px-2387501459_CopleySq.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/2387539345_CopleySq.jpg/960px-2387539345_CopleySq.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/2589548123_CopleySq.jpg/960px-2589548123_CopleySq.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Architect%27s_rendering_of_the_McKim_Building_with_measuring_stick_for_scale_-_DPLA_-_d1b2d99d06aa41c76378bae25465a324.jpg/960px-Architect%27s_rendering_of_the_McKim_Building_with_measuring_stick_for_scale_-_DPLA_-_d1b2d99d06aa41c76378bae25465a324.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "保诚大厦观景台": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/111-Huntington-Ave.jpg/960px-111-Huntington-Ave.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Prudential_Center_courtyard%2C_Boston%2C_MA.jpg/960px-Prudential_Center_courtyard%2C_Boston%2C_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Prudential_Tower_Panorama.jpg/960px-Prudential_Tower_Panorama.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波士顿鸭子船": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Boston_Duck_Tours_GMC-DUKW_operating_a_route_on_a_city_street.jpg/960px-Boston_Duck_Tours_GMC-DUKW_operating_a_route_on_a_city_street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/DUKW_in_River.jpg/960px-DUKW_in_River.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波士顿观鲸": [],
 "哈佛大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/John_Harvard_statue.jpg/960px-John_Harvard_statue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/A_Westerly_View_of_the_Colledges_in_Cambridge_New_England_by_Paul_Revere.jpeg/960px-A_Westerly_View_of_the_Colledges_in_Cambridge_New_England_by_Paul_Revere.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Aerial_of_the_Harvard_Business_School_campus.jpeg/960px-Aerial_of_the_Harvard_Business_School_campus.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c3/Amartya_Sen.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/3/3c/B.F._Skinner_at_Harvard_circa_1950_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "哈佛自然历史博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/10_Right_Whale.jpg/960px-10_Right_Whale.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/GlassFlowers4HMNH.jpg/960px-GlassFlowers4HMNH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Harvard_Museum_of_Natural_History_%2854940853196%29.jpg/960px-Harvard_Museum_of_Natural_History_%2854940853196%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Harvard_Natural_History_Museum_2023a.jpg/960px-Harvard_Natural_History_Museum_2023a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Harvard_Natural_History_Museum_2023e.jpg/960px-Harvard_Natural_History_Museum_2023e.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈佛艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f0/Jean_Metzinger%2C_1912%2C_Landscape_%28Marine%2C_Composition_Cubiste%29%2C_oil_on_canvas%2C_51.4_x_68.6_cm%2C_Fogg_Art_Museum%2C_Harvard_University.jpg/960px-Jean_Metzinger%2C_1912%2C_Landscape_%28Marine%2C_Composition_Cubiste%29%2C_oil_on_canvas%2C_51.4_x_68.6_cm%2C_Fogg_Art_Museum%2C_Harvard_University.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Portrait_of_Napoleon_II_by_Thomas_Lawrence_%281818%E2%80%931819%29.jpg/960px-Portrait_of_Napoleon_II_by_Thomas_Lawrence_%281818%E2%80%931819%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Abigail_Bromfield_hat.jpg/960px-Abigail_Bromfield_hat.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Albert_Bierstadt_001.jpg/960px-Albert_Bierstadt_001.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Ammi_Phillips_001.jpg/960px-Ammi_Phillips_001.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈佛广场": [
  "https://upload.wikimedia.org/wikipedia/commons/7/7a/2019_Out_of_Town_News%2C_Harvard_Square%2C_Cambridge%2C_Massachusetts_just_closed._%28pic.41%29_Photo_by_David_Adam_Kess.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Dean_Metrovich_chess_in_Harvard_Square_Photo_Steve_Stepak_2007.JPG/960px-Dean_Metrovich_chess_in_Harvard_Square_Photo_Steve_Stepak_2007.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Dewey_Cheetham_and_Howe_2025.jpg/960px-Dewey_Cheetham_and_Howe_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Harvard_Square_Hopkins_Map_1873.jpg/960px-Harvard_Square_Hopkins_Map_1873.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Harvard_Square_aerial_1.JPG/960px-Harvard_Square_aerial_1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "麻省理工学院": [
  "https://upload.wikimedia.org/wikipedia/en/b/bf/Robert_Woodward_Nobel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Margaret_Hamilton_-_restoration.jpg/960px-Margaret_Hamilton_-_restoration.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/47/11.21_2020_APEC%E6%9A%A8%E7%B6%93%E6%BF%9F%E9%A0%98%E8%A2%96%E6%9C%83%E8%AD%B0%E6%9C%83%E5%BE%8C%E8%A8%98%E8%80%85%E6%9C%83_%2850628253717%29_%28cropped2%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Ben_Bernanke_official_portrait.jpg/960px-Ben_Bernanke_official_portrait.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Benjamin_Netanyahu%2C_February_2023_%28cropped%29.jpg/960px-Benjamin_Netanyahu%2C_February_2023_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "麻省理工博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/%28USA-Massachusetts%29_MIT_Museum_Entrance_2024-06-11.jpg/960px-%28USA-Massachusetts%29_MIT_Museum_Entrance_2024-06-11.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/5b/Comically_large_slide_rule%2C_MIT_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/MIT_Kresge_Auditorium.jpg/960px-MIT_Kresge_Auditorium.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/MIT_Museum_Building_%28MIT_Building_N51%29%2C_275_Massachusetts_Avenue%2C_Cambridge%2C_Massachusetts.jpg/960px-MIT_Museum_Building_%28MIT_Building_N51%29%2C_275_Massachusetts_Avenue%2C_Cambridge%2C_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "查尔斯河滨公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/2009_BackBay_Boston_3279329635.jpg/960px-2009_BackBay_Boston_3279329635.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/2010_Esplanade_Boston_4540030296.jpg/960px-2010_Esplanade_Boston_4540030296.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Charles_River_Esplanade_-_IMG_3777.jpg/960px-Charles_River_Esplanade_-_IMG_3777.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/DCR%27s_hatch_Memorial_Shell.jpg/960px-DCR%27s_hatch_Memorial_Shell.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Hatch_Shell_-_IMG_3960.jpg/960px-Hatch_Shell_-_IMG_3960.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波士顿唐人街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Boston_Chinatown_Paifang.jpg/960px-Boston_Chinatown_Paifang.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Cathay_Bank_Boston.jpg/960px-Cathay_Bank_Boston.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/ChineseNewYearBoston01.jpg/960px-ChineseNewYearBoston01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/ChineseNewYearBostonLionDance1.jpg/960px-ChineseNewYearBostonLionDance1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/7a/North_Adams_strike_breakers.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "波士顿海港区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/BostonConventionAndExhibitionCenter.jpg/960px-BostonConventionAndExhibitionCenter.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Institute_of_Contemporary_Art%2C_Boston_%2854960644036%29.jpg/960px-Institute_of_Contemporary_Art%2C_Boston_%2854960644036%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/John_Joseph_Moakley_United_States_Courthouse_%2854960820858%29.jpg/960px-John_Joseph_Moakley_United_States_Courthouse_%2854960820858%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "肯尼迪总统图书馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/JFK_library_Stitch_Crop.jpg/960px-JFK_library_Stitch_Crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Freedom_7_U.S._Naval_Academy.JPG/960px-Freedom_7_U.S._Naval_Academy.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/JFK_Library_Boston_09222016.jpg/960px-JFK_Library_Boston_09222016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/46/JFK_Library_Pavillion_%26_flag.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/9b/JFK_PT-109_Coconut.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "富兰克林公园动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d3/2009_FranklinParkZoo_camels_Boston.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Carousel%2C_Franklin_Park_Zoo%2C_Boston.jpg/960px-Carousel%2C_Franklin_Park_Zoo%2C_Boston.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Franklin_Farm%2C_Franklin_Park_Zoo%2C_Dorchester_MA.jpg/960px-Franklin_Farm%2C_Franklin_Park_Zoo%2C_Dorchester_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿诺德植物园": [
  "https://upload.wikimedia.org/wikipedia/commons/1/18/Arboretum_Headquarters.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/1/14/ArnoldArboretumBirch20040415-01s.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Arnold_Arboretum_-_Aug_2005_%28b%29.JPG/960px-Arnold_Arboretum_-_Aug_2005_%28b%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Arnold_Arboretum_-_Aug_2005_%28c%29.JPG/960px-Arnold_Arboretum_-_Aug_2005_%28c%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Arnold_Arboretum_-_DPLA_-_3e14533697d8523144f80412cb71f92f.jpg/960px-Arnold_Arboretum_-_DPLA_-_3e14533697d8523144f80412cb71f92f.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波士顿港群岛": [
  "https://upload.wikimedia.org/wikipedia/en/7/72/Georgesisland.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Dock_and_Visitor_Center_at_Georges_Island.jpg/960px-Dock_and_Visitor_Center_at_Georges_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Georges_Island_in_Boston_Harbor.JPG/960px-Georges_Island_in_Boston_Harbor.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "世界地图馆": [],
 "北岸花园球馆": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/2/23/FleetCenter_2.jpg/960px-FleetCenter_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Boston_Field_Office_Royal_Protective_Detail_%2852552769942%29.jpg/960px-Boston_Field_Office_Royal_Protective_Detail_%2852552769942%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Celtics_game_versus_the_Timberwolves%2C_February%2C_1_2009.jpg/960px-Celtics_game_versus_the_Timberwolves%2C_February%2C_1_2009.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Fenway_from_Legend%27s_Box.jpg/960px-Fenway_from_Legend%27s_Box.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/bc/FleetCenterAndZakimBridge20040729.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "联合牡蛎屋": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/2589477579_CapenHouse_Boston.jpg/960px-2589477579_CapenHouse_Boston.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Old_oyster_house_%28Union_Oyster_House%29%2C_by_Edmund_L._Mitchell%2C_May_1959%2C_from_the_Digital_Commonwealth_-_commonwealth_w3765t90n.jpg/960px-Old_oyster_house_%28Union_Oyster_House%29%2C_by_Edmund_L._Mitchell%2C_May_1959%2C_from_the_Digital_Commonwealth_-_commonwealth_w3765t90n.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/The_Capen_House%2C_Union_and_Marshall_Streets_-_DPLA_-_3f0d6a46b594b3ee88ca08f6e6069761.jpg/960px-The_Capen_House%2C_Union_and_Marshall_Streets_-_DPLA_-_3f0d6a46b594b3ee88ca08f6e6069761.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Union_Oyster_House.jpg/960px-Union_Oyster_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "城堡岛": [
  "https://upload.wikimedia.org/wikipedia/commons/f/fb/1789_CastleWilliam_BostonHarbor_MassachusettsMagazine.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Aerial_view_of_Castle_Island%2C_Massachusetts_in_World_War_II.jpg/960px-Aerial_view_of_Castle_Island%2C_Massachusetts_in_World_War_II.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Boston_MKL_Bd._3_1890_%28128589392%29.jpg/960px-Boston_MKL_Bd._3_1890_%28128589392%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Donald_McKay_obelisk_-_Castle_Island%2C_Boston%2C_Massachusetts_-_20171028_134902.jpg/960px-Donald_McKay_obelisk_-_Castle_Island%2C_Boston%2C_Massachusetts_-_20171028_134902.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Fort_Independence_on_Castle_Island.JPG/960px-Fort_Independence_on_Castle_Island.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波士顿乐高探索中心": [],
 "伦瑟姆奥特莱斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Karcher_Mall.JPG/960px-Karcher_Mall.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/f4/Logo_of_the_Wrentham_Village_Premium_Outlets.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "威尔斯利学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Annie_Jump_Cannon_1922_Portrait.jpg/960px-Annie_Jump_Cannon_1922_Portrait.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Cokie_Roberts_%2849094906053%29.jpg/960px-Cokie_Roberts_%2849094906053%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Davis_Museum_at_Wellesley_College.jpg/960px-Davis_Museum_at_Wellesley_College.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Diane_Sawyer_May_2014_%28cropped%29.jpg/960px-Diane_Sawyer_May_2014_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Hillary_Clinton_by_Gage_Skidmore_4_%28cropped%29.jpg/960px-Hillary_Clinton_by_Gage_Skidmore_4_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "索斯威克动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Southwicks_Zoo_-sign-2Sept2007.jpg/960px-Southwicks_Zoo_-sign-2Sept2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "塞勒姆女巫博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Salem_Witch_Museum%2C_January_2021.jpg/960px-Salem_Witch_Museum%2C_January_2021.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "皮博迪埃塞克斯博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/2006_PeabodyEssexMuseum_Salem_114188713.jpg/960px-2006_PeabodyEssexMuseum_Salem_114188713.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Derby-Beebe_Summer_House_-_Salem%2C_Massachusetts.JPG/960px-Derby-Beebe_Summer_House_-_Salem%2C_Massachusetts.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/John_Tucker_Daland_House_-_Salem%2C_Massachusetts.JPG/960px-John_Tucker_Daland_House_-_Salem%2C_Massachusetts.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Nathaniel_Hawthorne.jpg/960px-Nathaniel_Hawthorne.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Peabody_Essex_Museum.JPG/960px-Peabody_Essex_Museum.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "七角楼": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/House_of_Seven_Gables%2C_Salem_MA_1.jpg/960px-House_of_Seven_Gables%2C_Salem_MA_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/House_of_the_Seven_Gables_%281915%29.jpg/960px-House_of_the_Seven_Gables_%281915%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/House_of_the_Seven_Gables_%28side%29_-_Salem%2C_Massachusetts.JPG/960px-House_of_the_Seven_Gables_%28side%29_-_Salem%2C_Massachusetts.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/House_of_the_Seven_Gables_Before_Restoration.jpg/960px-House_of_the_Seven_Gables_Before_Restoration.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "塞勒姆海事国家历史公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Benjamin_Hawkes_House_-_Salem%2C_Massachusetts.JPG/960px-Benjamin_Hawkes_House_-_Salem%2C_Massachusetts.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Custom_House_in_Salem%2C_MA.jpg/960px-Custom_House_in_Salem%2C_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Derby_House_-_Salem%2C_Massachusetts.JPG/960px-Derby_House_-_Salem%2C_Massachusetts.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/3b/Derby_Wharf_Lighthouse_MA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Friendship_asail_%2815728504423%29.jpg/960px-Friendship_asail_%2815728504423%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "塞勒姆女巫审判纪念园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Proctor%27s_Ledge_Memorial.jpg/960px-Proctor%27s_Ledge_Memorial.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Salem_Witch_Trials_Memorial.jpg/960px-Salem_Witch_Trials_Memorial.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Location_of_Salem_witch_hangings.jpg/960px-Location_of_Salem_witch_hangings.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9a/Salem_good.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/4/4c/Salem_innocence.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "马布尔黑德老城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Abbot_Hall_-_Mablehead%2C_Massachusetts.JPG/960px-Abbot_Hall_-_Mablehead%2C_Massachusetts.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Abbot_Library%2C_Pleasant_Street%2C_Marblehead%2C_MA.jpg/960px-Abbot_Library%2C_Pleasant_Street%2C_Marblehead%2C_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Abbott_Hall%2C_Marblehead_MA.jpg/960px-Abbott_Hall%2C_Marblehead_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Alfred_Thompson_Bricher_-_Castle_Rock%2C_Marblehead_-_Google_Art_Project.jpg/960px-Alfred_Thompson_Bricher_-_Castle_Rock%2C_Marblehead_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Atlantic_Ocean_from_Marblehead_Neck.jpg/960px-Atlantic_Ocean_from_Marblehead_Neck.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "格洛斯特渔人纪念像": [
  "https://upload.wikimedia.org/wikipedia/commons/c/cb/GloucFishMem.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "格洛斯特观鲸": [],
 "罗克波特": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Bearskin_Neck_in_Rockport%2C_Ma.jpg/960px-Bearskin_Neck_in_Rockport%2C_Ma.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Cape_Ann_Tool_Company%2C_Pigeon_Cove_MA.jpg/960px-Cape_Ann_Tool_Company%2C_Pigeon_Cove_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Front_Beach_in_Rockport%2C_Massachusetts.jpg/960px-Front_Beach_in_Rockport%2C_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Granite_Savings_Bank%2C_Rockport_MA.jpg/960px-Granite_Savings_Bank%2C_Rockport_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Halibut_point_state_park_rockport.JPG/960px-Halibut_point_state_park_rockport.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈蒙德城堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Hammond_castle_back.jpg/960px-Hammond_castle_back.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Hammond_castle_front.jpg/960px-Hammond_castle_front.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Hammond_castle_great_hall.jpg/960px-Hammond_castle_great_hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Topographic_Layer_with_Hammond_Castle_Overlay_-_150dpi.jpg/960px-Topographic_Layer_with_Hammond_Castle_Overlay_-_150dpi.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "好港海滩": [],
 "克兰海滩与城堡山庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Crane_Beach_-_Panoramic_view..JPG/960px-Crane_Beach_-_Panoramic_view..JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Cranebeach.jpg/960px-Cranebeach.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伍德曼海鲜店": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Fried_clams_Woodman%27s_of_Essex%2C_Massachusetts.jpg/960px-Fried_clams_Woodman%27s_of_Essex%2C_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Woodmans_of_essex.jpg/960px-Woodmans_of_essex.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "列克星敦战役绿地": [
  "https://upload.wikimedia.org/wikipedia/commons/6/67/Battle_Green%2C_Lexington_%28Dudesleeper%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/d2/Battle_of_Lexington.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/3/3f/Battle_of_Lexington_Patriots_Day_Reenactment_%28Lexington%2C_MA%29_%288636636095%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Buckman_Tavern%2C_Lexington%2C_Massachusetts.JPG/960px-Buckman_Tavern%2C_Lexington%2C_Massachusetts.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Lexington_Minute_Man_relief_%28Basha_Paeff%29_-_Lexington%2C_MA.JPG/960px-Lexington_Minute_Man_relief_%28Basha_Paeff%29_-_Lexington%2C_MA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "民兵国家历史公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Battle_Road_P1090874.jpg/960px-Battle_Road_P1090874.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Captain_William_Smith_House_2023.jpg/960px-Captain_William_Smith_House_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Hartwell_Tavern_2.jpeg/960px-Hartwell_Tavern_2.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Map_of_Minute_Man_National_Historic_Park.JPG/960px-Map_of_Minute_Man_National_Historic_Park.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Memorial_obelisk_-_Old_North_Bridge.jpg/960px-Memorial_obelisk_-_Old_North_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "老北桥": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/British_Soldiers_Grave_-_Old_North_Bridge.jpg/960px-British_Soldiers_Grave_-_Old_North_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Concord_Old_North_Bridge.JPG/960px-Concord_Old_North_Bridge.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Minute_Man_National_Historical_Park_MIMA0070.jpg/960px-Minute_Man_National_Historical_Park_MIMA0070.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Minute_Man_National_Park%2C_Concord%2C_MA.jpg/960px-Minute_Man_National_Park%2C_Concord%2C_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Minute_Man_Statue.jpg/960px-Minute_Man_Statue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "瓦尔登湖": [
  "https://upload.wikimedia.org/wikipedia/commons/d/da/Henry_David_Thoreau_by_Gaspard.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Replica_of_Thoreau%27s_cabin_near_Walden_Pond_and_his_statue.jpg/960px-Replica_of_Thoreau%27s_cabin_near_Walden_Pond_and_his_statue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/68/Richard_Smith_as_Thoreau%2C_at_Thoreau_replica_cabin_near_Walden_Pond.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Thoreau_Quote_Sign%2C_Walden_Pond.jpg/960px-Thoreau_Quote_Sign%2C_Walden_Pond.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/89/Walden-winter.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "果园屋": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/1/17/Hillside_Chapel_-_The_Concord_School_of_Philosophy.JPG/960px-Hillside_Chapel_-_The_Concord_School_of_Philosophy.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Louisa_May_Alcott%2C_c._1870_-_Warren%27s_Portraits%2C_Boston.jpg/960px-Louisa_May_Alcott%2C_c._1870_-_Warren%27s_Portraits%2C_Boston.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/7d/Orchard_House_1941_-_HABS_-_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Orchard_House_from_Little_Women.jpeg/960px-Orchard_House_from_Little_Women.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "睡谷公墓作家岭": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Civil_War_Monument_to_Melvin_Brothers%2C_Sleepy_Hollow_Cemetery%2C_Concord%2C_MA_-_March_2016.JPG/960px-Civil_War_Monument_to_Melvin_Brothers%2C_Sleepy_Hollow_Cemetery%2C_Concord%2C_MA_-_March_2016.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Emersons_grave.jpg/960px-Emersons_grave.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/FranklinBenjaminSanbornGrave.jpg/960px-FranklinBenjaminSanbornGrave.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Grave_of_Louisa_May_Alcott.jpeg/960px-Grave_of_Louisa_May_Alcott.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Thoreau-gravesite.jpg/960px-Thoreau-gravesite.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康科德博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Cell_Lock.jpg/960px-Cell_Lock.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Concord_Museum_Exterior.jpg/960px-Concord_Museum_Exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Copper_Tea_Kettle.jpg/960px-Copper_Tea_Kettle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Desk_at_Walden_Pond_owned_by_Henry_David_Thoreau%2C_Concord%2C_1838%2C_painted_pine_-_Concord_Museum_-_Concord%2C_MA_-_DSC05629.JPG/960px-Desk_at_Walden_Pond_owned_by_Henry_David_Thoreau%2C_Concord%2C_1838%2C_painted_pine_-_Concord_Museum_-_Concord%2C_MA_-_DSC05629.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/da/Henry_David_Thoreau_by_Gaspard.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "德科尔多瓦雕塑公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Butterfly_Effect_Movement_6_Rick_and_Laura_Brown_deCordova_Sculpture_Park_Lincoln.jpg/960px-Butterfly_Effect_Movement_6_Rick_and_Laura_Brown_deCordova_Sculpture_Park_Lincoln.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/DeCordova_01.jpg/960px-DeCordova_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Lincoln%2C_MA%2C_USA_-_panoramio.jpg/960px-Lincoln%2C_MA%2C_USA_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Trojan_Pig.JPG/960px-Trojan_Pig.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/%E2%80%9CA_Snail%E2%80%99s_Pace%E2%80%9D_by_Kathy_Ruttenberg.jpg/960px-%E2%80%9CA_Snail%E2%80%99s_Pace%E2%80%9D_by_Kathy_Ruttenberg.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鼓丘农场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Cows_at_Drumlin_Farm_Wildlife_Sanctuary_of_Audubon_Society_in_Lincoln_Massachusetts.jpg/960px-Cows_at_Drumlin_Farm_Wildlife_Sanctuary_of_Audubon_Society_in_Lincoln_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Drumlin_Farm_P1100083.jpg/960px-Drumlin_Farm_P1100083.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Drumlin_Farm_P1100088.jpg/960px-Drumlin_Farm_P1100088.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Drumlin_Farm_P1100106.jpg/960px-Drumlin_Farm_P1100106.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Drumlin_Farm_beets_P1030889.jpg/960px-Drumlin_Farm_beets_P1030889.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿克顿探索博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Discovery_Museum_-_Acton_MA.jpg/960px-Discovery_Museum_-_Acton_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "洛厄尔国家历史公园": [
  "https://upload.wikimedia.org/wikipedia/commons/b/b7/Boott_cotton_mill_looms.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Boott_mill_rooftop_view.jpg/960px-Boott_mill_rooftop_view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c4/Cropped_Museum_of_the_Romanian_Peasant_6.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/4/4c/Front_of_boott_mill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Lowell_National_Historical_Park_Official_Map.jpg/960px-Lowell_National_Historical_Park_Official_Map.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "普利茅斯岩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Plymouth_Rock%2C_Plymouth%2C_MA%2C_jjron_03.05.2012.jpg/960px-Plymouth_Rock%2C_Plymouth%2C_MA%2C_jjron_03.05.2012.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b4/Plymouth_Rock_1867.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Plymouth_harbor_panorama.JPG/960px-Plymouth_harbor_panorama.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/The_Landing_of_the_Pilgrims_%281877%29_by_Henry_A._Bacon.jpg/960px-The_Landing_of_the_Pilgrims_%281877%29_by_Henry_A._Bacon.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "五月花二号": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Mayflower_II%2C_Water_St%2C_Plymouth_%28493627%29_%2811108952073%29.jpg/960px-Mayflower_II%2C_Water_St%2C_Plymouth_%28493627%29_%2811108952073%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Mayflower_II.jpg/960px-Mayflower_II.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Mayflower_II_pre-launch.jpg/960px-Mayflower_II_pre-launch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "普利茅斯种植园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Druming_Pilgrim_Plimoth_Patuxet.jpg/960px-Druming_Pilgrim_Plimoth_Patuxet.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/First_Thanksgiving_1621_display_at_Plimoth_Patuxet_museum_in_2025.jpg/960px-First_Thanksgiving_1621_display_at_Plimoth_Patuxet_museum_in_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Longhorn_cattle_Plimoth_Patuxet.jpg/960px-Longhorn_cattle_Plimoth_Patuxet.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Pilgrims_lined_Plimoth_Patuxet.jpg/960px-Pilgrims_lined_Plimoth_Patuxet.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Plimoth-plantation_5540506329_o_%281%29.jpg/960px-Plimoth-plantation_5540506329_o_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "朝圣者纪念馆": [
  "https://upload.wikimedia.org/wikipedia/en/d/d5/Elder_Brewster_Chair_and_Peregrine_White_cradle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/f/f8/Pilgrim_Museum_in_1910.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/d1/Edward_Winslow.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Embarkation_of_the_Pilgrims.jpg/960px-Embarkation_of_the_Pilgrims.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/ba/Mayflower_compact.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "国家先祖纪念碑": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/15_23_0492_monument_education.jpg/960px-15_23_0492_monument_education.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/15_23_0498_monument_liberty.jpg/960px-15_23_0498_monument_liberty.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/15_23_0504_monument_morality.jpg/960px-15_23_0504_monument_morality.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/15_23_0510_monument_law.jpg/960px-15_23_0510_monument_law.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/15_23_0513_monument.jpg/960px-15_23_0513_monument.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新贝德福德捕鲸博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Entrance_at_New_Bedford_Whaling_Museum.jpg/960px-Entrance_at_New_Bedford_Whaling_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Half-scale_model_of_the_Lagoda_%28New_Bedford_Whaling_Museum%29.jpg/960px-Half-scale_model_of_the_Lagoda_%28New_Bedford_Whaling_Museum%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/cb/Kobo_is_the_skeleton_of_a_juvenile_blue_whale.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/d6/NB_Whaling_Museum_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/New_Bedford_Whaling_Museum_interior.jpg/960px-New_Bedford_Whaling_Museum_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鳕鱼角国家海岸": [
  "https://upload.wikimedia.org/wikipedia/en/1/12/Ccnatsea.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/e/eb/CCNS_Sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Beach_%286310524588%29.jpg/960px-Beach_%286310524588%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/bc/Highland-light-cape-cod.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/3/3b/Marconi-beach-cape-cod.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "瑙塞特灯塔": [
  "https://upload.wikimedia.org/wikipedia/commons/4/4c/Nantucket_light_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Nauset_Light%2C_Eastham%2C_MA%2C_Cape_Cod.jpg/960px-Nauset_Light%2C_Eastham%2C_MA%2C_Cape_Cod.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Nauset_Lighthouse.jpg/960px-Nauset_Lighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "高地灯塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Highland_Light_North_Truro_MA_IMG_7354_5_6_fused_fusionNatural_Tweaked_CLEANED_3_NO_AC.jpg/960px-Highland_Light_North_Truro_MA_IMG_7354_5_6_fused_fusionNatural_Tweaked_CLEANED_3_NO_AC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Highland_Light_by_George_C._Ault%2C_1929.jpg/960px-Highland_Light_by_George_C._Ault%2C_1929.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Highland_Lighthouse.jpg/960px-Highland_Lighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Highland_Lighthouse_5.jpg/960px-Highland_Lighthouse_5.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/4c/Nantucket_light_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "普罗温斯敦": [
  "https://upload.wikimedia.org/wikipedia/commons/4/4f/Commercial_street_1890s.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/North-eastern_view_of_Provincetown%2C_Mass_%28NYPL_b13512827-420860%29.jpg/960px-North-eastern_view_of_Provincetown%2C_Mass_%28NYPL_b13512827-420860%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/PilgrimMonumentbasrelief.jpg/960px-PilgrimMonumentbasrelief.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Provincetown_1940_Art_Class.jpg/960px-Provincetown_1940_Art_Class.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Provincetown_High_School%2C_March_2014.JPG/960px-Provincetown_High_School%2C_March_2014.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "朝圣者纪念塔": [
  "https://upload.wikimedia.org/wikipedia/commons/8/86/1907_Theodore_Roosevelt_Lays_Cornerstone_of_Pilgrim_Monument.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/MayflowerCompactBasrelief.jpg/960px-MayflowerCompactBasrelief.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/PilgrimMonumentbasrelief.jpg/960px-PilgrimMonumentbasrelief.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Pilgrim_Monument_%28int%C3%A9rieur%29.jpg/960px-Pilgrim_Monument_%28int%C3%A9rieur%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/8c/Provincetown_-_PM_Mural_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "普罗温斯敦观鲸": [],
 "赛点海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/USA_Cape_Cod_6_MA.jpg/960px-USA_Cape_Cod_6_MA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Race_Point_Beach_-_Cape_Cod_National_Seashore_%2814081872902%29.jpg/960px-Race_Point_Beach_-_Cape_Cod_National_Seashore_%2814081872902%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Race_Point_Beach_-_Cape_Cod_National_Seashore_-_Sunset_%2814001543485%29.jpg/960px-Race_Point_Beach_-_Cape_Cod_National_Seashore_-_Sunset_%2814001543485%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Abandoned_lobster_pot_on_Race_Point_Beach_-_Cape_Cod_National_Seashore_%2813998352872%29.jpg/960px-Abandoned_lobster_pot_on_Race_Point_Beach_-_Cape_Cod_National_Seashore_%2813998352872%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Springtime_sunset_on_Cape_Cod_-_Race_Point_%2814054425580%29.jpg/960px-Springtime_sunset_on_Cape_Cod_-_Race_Point_%2814054425580%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "海恩尼斯肯尼迪博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/John_F._Kennedy_Hyannis_Museum%2C_Hyannis_MA.jpg/960px-John_F._Kennedy_Hyannis_Museum%2C_Hyannis_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/38/Ted_Kennedy%2C_1967_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "鳕鱼角中央铁路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Cape_Cod_Central_Excursion_and_Dinner_Trains_in_Hyannis_Yard_%28June_2025%29.jpg/960px-Cape_Cod_Central_Excursion_and_Dinner_Trains_in_Hyannis_Yard_%28June_2025%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Cape_Cod_Central_Railroad_No_._1501.jpg/960px-Cape_Cod_Central_Railroad_No_._1501.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "查塔姆灯塔与渔码头": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Chatham_Light%2C_Chatham%2C_Cape_Cod%2C_Mass_%2872826%29.jpg/960px-Chatham_Light%2C_Chatham%2C_Cape_Cod%2C_Mass_%2872826%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Chatham_Light%2C_Chatham%2C_Mass_%2884742%29.jpg/960px-Chatham_Light%2C_Chatham%2C_Mass_%2884742%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Chatham_Light_MA.jpg/960px-Chatham_Light_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9b/Chatham_Lighthouse_1877_tower_original_lantern_MA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/d4/Chatham_Lighthouse_1877_tower_replacement_lantern_MA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "遗产博物馆与花园": [
  "https://upload.wikimedia.org/wikipedia/commons/9/92/Heritage_Museum_and_Gardens_%283789207677%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Taft%27s_1909_White_Steam_Car_at_Lilly_Automobile_Gallery.jpg/960px-Taft%27s_1909_White_Steam_Car_at_Lilly_Automobile_Gallery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "桑威奇玻璃博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Glass_Museum_in_Sandwich%2C_Massachusetts.jpg/960px-Glass_Museum_in_Sandwich%2C_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鳕鱼角自行车道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Cape_Cod_Rail_Trail_2014.jpg/960px-Cape_Cod_Rail_Trail_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Cape_Cod_Rail_Trail_Sign_at_Nickerson_Park.JPG/960px-Cape_Cod_Rail_Trail_Sign_at_Nickerson_Park.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Cape_Cod_Rail_Trail_sign.jpg/960px-Cape_Cod_Rail_Trail_sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "五月花海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Cape_Cod_ISS.JPG/960px-Cape_Cod_ISS.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Cape_Cod_and_the_Old_colony_%281921%29_%2814596430310%29.jpg/960px-Cape_Cod_and_the_Old_colony_%281921%29_%2814596430310%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Black_Fish_driven_ashore_at_South_Wellfleet%2C_Cape_Cod%2C_Mass.%2C_about_1500_in_the_school%2C_sold_for_fifteen_thousand_dollars%2C_which_was_divided_among_300_inhabitants_%2868237%29.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伍兹霍尔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Eel_Pond_Bridge%2C_Woods_Hole%2C_Massachusetts.jpg/960px-Eel_Pond_Bridge%2C_Woods_Hole%2C_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Eel_Pond_Bridge_-_Woods_Hole%2C_Massachusetts_%282013%29.jpg/960px-Eel_Pond_Bridge_-_Woods_Hole%2C_Massachusetts_%282013%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Eel_Pond_Bridge_opening_-_Woods_Hole%2C_Massachusetts_%282009%29.jpg/960px-Eel_Pond_Bridge_opening_-_Woods_Hole%2C_Massachusetts_%282009%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Marine_Biological_Laboratory%2C_Woods_Hole_by_Pam_Wilmot.jpg/960px-Marine_Biological_Laboratory%2C_Woods_Hole_by_Pam_Wilmot.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/60/NobskaLight.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "橡树崖姜饼屋": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/%22The_Pink_House%22_-_Oak_Bluffs_Campground_%2813953687936%29.jpg/960px-%22The_Pink_House%22_-_Oak_Bluffs_Campground_%2813953687936%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Cottage_prepared_for_the_Grand_Illumination.jpg/960px-Cottage_prepared_for_the_Grand_Illumination.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/First_MV_Gingerbread_House.jpg/960px-First_MV_Gingerbread_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Gingerbread_-_Grant_visited_here%21.jpg/960px-Gingerbread_-_Grant_visited_here%21.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Gingerbread_Houses_%2813989853704%29.jpg/960px-Gingerbread_Houses_%2813989853704%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "飞马旋转木马": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Flying_horses_carousel.JPG/960px-Flying_horses_carousel.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Reaching_for_the_Brass_Ring.jpg/960px-Reaching_for_the_Brass_Ring.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "埃德加敦": [
  "https://upload.wikimedia.org/wikipedia/commons/8/8b/Cannon_ball_park_w.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/EdgartownLight2006Dawn.jpg/960px-EdgartownLight2006Dawn.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/EdgartownWhaleTaleSculpture.JPG/960px-EdgartownWhaleTaleSculpture.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Edgartown_Harbor_by_Don_Ramey_Logan.jpg/960px-Edgartown_Harbor_by_Don_Ramey_Logan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Felix_Neck.jpg/960px-Felix_Neck.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿奎纳悬崖": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Gay_Head_Cliffs_-_Aquinnah_-_Martha%27s_Vineyard_-_MA_-_USA.jpg/960px-Gay_Head_Cliffs_-_Aquinnah_-_Martha%27s_Vineyard_-_MA_-_USA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Gay_Head_Aquinnah_Clay_Cliffs_Marthas_Vineyard_Beach_Overlook.jpg/960px-Gay_Head_Aquinnah_Clay_Cliffs_Marthas_Vineyard_Beach_Overlook.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Gay_Head_Aquinnah_Clay_Cliffs_Lighthouse_Marthas_Vineyard_Overlook_Elizabeth_Islands.jpg/960px-Gay_Head_Aquinnah_Clay_Cliffs_Lighthouse_Marthas_Vineyard_Overlook_Elizabeth_Islands.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Gay_Head_Aquinnah_clay_Cliffs_Lighthouse_Marthas_Vineyard_Overlook_Elizabeth_Islands.jpg/960px-Gay_Head_Aquinnah_clay_Cliffs_Lighthouse_Marthas_Vineyard_Overlook_Elizabeth_Islands.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Boulder_Gay_Head_Aquinnah_Clay_Cliffs_Beach_Marthas_Vineyard.jpg/960px-Boulder_Gay_Head_Aquinnah_Clay_Cliffs_Beach_Marthas_Vineyard.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "州立海滩与大白鲨桥": [],
 "梅内姆沙渔村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Marthasvineyard-Chilmark-Menemsha.jpg/960px-Marthasvineyard-Chilmark-Menemsha.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Sunset_at_Menemsha_Harbor.jpg/960px-Sunset_at_Menemsha_Harbor.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "楠塔基特老城": [
  "https://upload.wikimedia.org/wikipedia/en/4/48/Hsl-Nantucket01-horses_and_people_in_street-closeup.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Clinton_Folgers_%22Horsemobile%22.jpg/960px-Clinton_Folgers_%22Horsemobile%22.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/CoffinSchoolNantucket.JPG/960px-CoffinSchoolNantucket.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/a1/Great_Point_Light.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Light_house_at_Brant_point_in_Nantucket_harbor.jpg/960px-Light_house_at_Brant_point_in_Nantucket_harbor.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "楠塔基特捕鲸博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Candle_Factory_%281%29.jpg/960px-Candle_Factory_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Fresnel_Lens_Sankaty_Lighthouse.jpg/960px-Fresnel_Lens_Sankaty_Lighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Inside_Whaling_Museum_during_Lecture_.jpg/960px-Inside_Whaling_Museum_during_Lecture_.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Nantucket_Timeline_in_Museum.jpg/960px-Nantucket_Timeline_in_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Nantucket_Whaling_Museum_exterior.jpg/960px-Nantucket_Whaling_Museum_exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布兰特角灯塔": [
  "https://upload.wikimedia.org/wikipedia/commons/7/77/Brant_Point_Light%2C_oblique.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/6/6e/Brant_Point_Lighthouse_1856_MA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/e0/Brant_Point_Lighthouse_Early_MA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Light_house_at_Brant_point_in_Nantucket_harbor.jpg/960px-Light_house_at_Brant_point_in_Nantucket_harbor.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/a5/Nantucket_Harbor_Range_Lights_MA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "斯康塞特村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Dexioma_House_at_7_Broadway_in_the_village_of_Siasconset_Sconset_in_Nantucket_Massachusetts_MA.jpg/960px-Dexioma_House_at_7_Broadway_in_the_village_of_Siasconset_Sconset_in_Nantucket_Massachusetts_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Post_Office%2C_Siasconset_MA.jpg/960px-Post_Office%2C_Siasconset_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "篮球名人堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/B-Ball_HOF.jpg/960px-B-Ball_HOF.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Naismith_Memorial_Basketball_Hall_of_Fame_%28Springfield%2C_MA%29.jpg/960px-Naismith_Memorial_Basketball_Hall_of_Fame_%28Springfield%2C_MA%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9a/Naismith_basketball_pole.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "苏斯博士博物馆": [],
 "新英格兰六旗游乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Batman_SFNE.jpg/960px-Batman_SFNE.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Cyclone%2C_Six_Flags_New_England.jpg/960px-Cyclone%2C_Six_Flags_New_England.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Entrance_Catwoman%27s_Whip.jpg/960px-Entrance_Catwoman%27s_Whip.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Flashback_%C3%A0_Six_Flags_New_England_%28recadr%C3%A9e_avec_plus_de_luminosit%C3%A9%29.jpg/960px-Flashback_%C3%A0_Six_Flags_New_England_%28recadr%C3%A9e_avec_plus_de_luminosit%C3%A9%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Gotham_City_Gauntlet_Escape_from_Arkham_Asylum_1.jpg/960px-Gotham_City_Gauntlet_Escape_from_Arkham_Asylum_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "老斯特布里奇村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Calves_relax_at_the_Freeman_Farm.jpg/960px-Calves_relax_at_the_Freeman_Farm.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Center_Meetinghouse%2C_Old_Sturbridge_Village%2C_Massachusetts_%2854221596305%29.jpg/960px-Center_Meetinghouse%2C_Old_Sturbridge_Village%2C_Massachusetts_%2854221596305%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Fenno_Barn_Sheep%2C_Old_Sturbridge_Village%2C_Massachusetts_%2854221202151%29.jpg/960px-Fenno_Barn_Sheep%2C_Old_Sturbridge_Village%2C_Massachusetts_%2854221202151%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Freeman_Farm%2C_Old_Sturbridge_Village%2C_Massachusetts_%2854221433184%29.jpg/960px-Freeman_Farm%2C_Old_Sturbridge_Village%2C_Massachusetts_%2854221433184%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Gristmill%2C_Old_Sturbridge_Village%2C_Massachusetts_%2854221201826%29.jpg/960px-Gristmill%2C_Old_Sturbridge_Village%2C_Massachusetts_%2854221201826%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "扬基蜡烛村": [],
 "魔法之翼蝴蝶馆": [],
 "历史迪尔菲尔德": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Deerfield_Inn%2C_November_2008%2C_Deerfield_MA.jpg/960px-Deerfield_Inn%2C_November_2008%2C_Deerfield_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Dwight_House%2C_Historic_Deerfield.jpg/960px-Dwight_House%2C_Historic_Deerfield.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/31/Esther_Slate%27s_White_Dove_Sewing_Sampler%2C_1824.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Historic_Deerfield_-_Barnard_Tavern.jpg/960px-Historic_Deerfield_-_Barnard_Tavern.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/ec/Katy_Bernard%27s_White_Dove_Sewing_Sampler%2C_1793.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "艾瑞·卡尔绘本艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Eric_Carle_Museum_of_Picture_Book_Art%2C_September_2016%2C_Amherst_MA.jpg/960px-Eric_Carle_Museum_of_Picture_Book_Art%2C_September_2016%2C_Amherst_MA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿默斯特学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Alexander_Meiklejohn.jpg/960px-Alexander_Meiklejohn.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Amherst_College_Class_of_1850_daguerreotypes.jpg/960px-Amherst_College_Class_of_1850_daguerreotypes.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Amherst_College_College_Row.jpg/960px-Amherst_College_College_Row.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/23/Amherst_College_Johnson_Chapel_winter.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Amherst_College_Main_Quad.jpg/960px-Amherst_College_Main_Quad.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "艾米莉·狄金森故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Amherst_College_buildings_-_IMG_6423.JPG/960px-Amherst_College_buildings_-_IMG_6423.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Dickinson_children_painting.jpeg/960px-Dickinson_children_painting.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/6b/Edward_Dickinson.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Emily_Dickinson_Homestead%2C_Amherst%2C_Massachusetts.JPG/960px-Emily_Dickinson_Homestead%2C_Amherst%2C_Massachusetts.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Emily_Dickinson_Museum%2C_Amherst%2C_MA_-_front.JPG/960px-Emily_Dickinson_Museum%2C_Amherst%2C_MA_-_front.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯普林菲尔德兵工厂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Armory_mechanical_presses_in_the_mid-20th_century%2C_Springfield_Armory.jpg/960px-Armory_mechanical_presses_in_the_mid-20th_century%2C_Springfield_Armory.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Civil_War_Era_artillery_demonstration%2C_Springfield_Armory%2C_Springfield%2C_Massachusetts.jpg/960px-Civil_War_Era_artillery_demonstration%2C_Springfield_Armory%2C_Springfield%2C_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Conflagration_of_part_of_the_Old_Springfield_Armory%2C_March_2%2C_1824.jpg/960px-Conflagration_of_part_of_the_Old_Springfield_Armory%2C_March_2%2C_1824.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Organ_of_Muskets%2C_Springfield_Armory_Museum.jpg/960px-Organ_of_Muskets%2C_Springfield_Armory_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/f5/Shays_forces_flee_Continental_troops%2C_Springfield.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "糖面包山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/LoafObservatory.jpg/960px-LoafObservatory.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "花之桥": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Bridge_Flowers%2C_18_Water_Street%2C_Shelburne_Falls%2C_MA_01370%2C_USA_-_panoramio.jpg/960px-Bridge_Flowers%2C_18_Water_Street%2C_Shelburne_Falls%2C_MA_01370%2C_USA_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Bridge_Flowers%2C_18_Water_Street%2C_Shelburne_Falls%2C_MA_01370%2C_USA_-_panoramio_%2810%29.jpg/960px-Bridge_Flowers%2C_18_Water_Street%2C_Shelburne_Falls%2C_MA_01370%2C_USA_-_panoramio_%2810%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Bridge_of_Flowers%2C_Shelburne_Falls.jpg/960px-Bridge_of_Flowers%2C_Shelburne_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Bridge_of_Flowers_-_Shelburne_Falls%2C_Massachusetts_-_DSC00151.jpg/960px-Bridge_of_Flowers_-_Shelburne_Falls%2C_Massachusetts_-_DSC00151.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Bridge_of_Flowers_and_Iron_Bridge%2C_Shelburne_Falls%2C_MA_%28June_2026%29.jpg/960px-Bridge_of_Flowers_and_Iron_Bridge%2C_Shelburne_Falls%2C_MA_%28June_2026%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "诺曼·洛克威尔博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/1921-6-4_No_Swimming_-_Norman_Rockwell.jpg/960px-1921-6-4_No_Swimming_-_Norman_Rockwell.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/20240919_fourfreedoms.jpg/960px-20240919_fourfreedoms.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Rockwell_museum.jpg/960px-Rockwell_museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Rockwell_studio_rear.jpg/960px-Rockwell_studio_rear.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯托克布里奇主街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Stockbridge%2C_MA_-_Red_Lion_Inn_02.jpg/960px-Stockbridge%2C_MA_-_Red_Lion_Inn_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纳姆凯格庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Blue_Stairs_at_Naumkeag%2C_spring.jpg/960px-Blue_Stairs_at_Naumkeag%2C_spring.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/ChoatesAtNaumkeag.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/National_Historic_Landmark_sign_for_Naumkeag.jpg/960px-National_Historic_Landmark_sign_for_Naumkeag.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Naumkeag%2C_Chinese_garden.jpg/960px-Naumkeag%2C_Chinese_garden.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Naumkeag%2C_garden_wall_detail.jpg/960px-Naumkeag%2C_garden_wall_detail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "坦格尔伍德": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/BostonPopsAtTanglewood.JPG/960px-BostonPopsAtTanglewood.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/3b/Bust_of_Aaron_Copland.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Seiji_Ozawa_Hall_%28exterior%29%2C_Tanglewood%2C_Lenox%2C_Massachusetts.JPG/960px-Seiji_Ozawa_Hall_%28exterior%29%2C_Tanglewood%2C_Lenox%2C_Massachusetts.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Tanglewood_Front_Gate.jpg/960px-Tanglewood_Front_Gate.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Tanglewood_Music_Shed_and_Lawn%2C_Lenox%2C_MA.JPG/960px-Tanglewood_Music_Shed_and_Lawn%2C_Lenox%2C_MA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伊迪丝·华顿故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/I_Mount%2C_Lenox%2C_MA%2C_USA_%282%29.jpg/960px-I_Mount%2C_Lenox%2C_MA%2C_USA_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/I_Mount%2C_Lenox%2C_MA%2C_USA_2_%282%29.jpg/960px-I_Mount%2C_Lenox%2C_MA%2C_USA_2_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/The_Mount%2C_Lenox%2C_Massachusetts.jpg/960px-The_Mount%2C_Lenox%2C_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c5/The_Mount_from_the_Walled_Garden_by_David_Dashiell.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "汉考克震颤派村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Hancock_Shaker_IMG_20170815_134046423_HDR.jpg/960px-Hancock_Shaker_IMG_20170815_134046423_HDR.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Hannah_Cohoon%2C_Tree_of_Life_or_Blazaing_Tree%2C_1845.jpg/960px-Hannah_Cohoon%2C_Tree_of_Life_or_Blazaing_Tree%2C_1845.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Round_Stone_Barn_with_%22House_form%22_in_the_foreground.jpg/960px-Round_Stone_Barn_with_%22House_form%22_in_the_foreground.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Shaker_box_maker.jpg/960px-Shaker_box_maker.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Shakerdorms.jpg/960px-Shakerdorms.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "格雷洛克山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/2019-09-22_09_51_30_360-degree_stitched_panorama_from_the_top_of_the_Veterans_War_Memorial_Tower_on_the_summit_of_Mount_Greylock_in_Adams%2C_Berkshire_County%2C_Massachusetts.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/2025-09-09_16_23_18_View_southeast_towards_Mount_Greylock_from_the_summit_of_Berlin_Mountain_in_Berlin%2C_Rensselaer_County%2C_New_York.jpg/960px-2025-09-09_16_23_18_View_southeast_towards_Mount_Greylock_from_the_summit_of_Berlin_Mountain_in_Berlin%2C_Rensselaer_County%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Bascom_Lodge_atop_Mount_Greylock.JPG/960px-Bascom_Lodge_atop_Mount_Greylock.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Denali3.jpg/960px-Denali3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1d/Herman_Melville_1860.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "麻省当代艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/20240920_doyle.jpg/960px-20240920_doyle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Arnold_Print_Works_%28MASS_MoCA%29_3.jpg/960px-Arnold_Print_Works_%28MASS_MoCA%29_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/MASS_MoCA_1.jpg/960px-MASS_MoCA_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/MASS_MoCA_main_entrance.jpg/960px-MASS_MoCA_main_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Williams_College_-_West_College_%28cropped%29.jpg/960px-Williams_College_-_West_College_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "克拉克艺术中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Albrecht_D%C3%BCrer%2C_Adam_and_Eve%2C_1504%2C_Engraving.jpg/960px-Albrecht_D%C3%BCrer%2C_Adam_and_Eve%2C_1504%2C_Engraving.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Alfred_Stieglitz_-_The_Terminal_-_2015.218_-_Cleveland_Museum_of_Art.jpg/960px-Alfred_Stieglitz_-_The_Terminal_-_2015.218_-_Cleveland_Museum_of_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/0b/Bouguereau%2C_Nymphes_et_Satyre%2C_1873_%285589772647%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/c/c4/Brutus_Condemning_His_Sons_to_Death_by_Guillaume_Guillon_Lethi%C3%A8re.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Clark_Art_Institute_View_From_Stone_Hill.jpg/960px-Clark_Art_Institute_View_From_Stone_Hill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "威廉姆斯学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/James_Abram_Garfield%2C_photo_portrait_seated.jpg/960px-James_Abram_Garfield%2C_photo_portrait_seated.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/ff/Adam-Falk-Headshot-August-2018.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Chris_Murphy%2C_official_portrait%2C_113th_Congress.jpg/960px-Chris_Murphy%2C_official_portrait%2C_113th_Congress.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/15/Curtis_T._McMullen.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/David_Strathairn_%285974348391%29.jpg/960px-David_Strathairn_%285974348391%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "莫霍克小径": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/3/3a/Florida-The_Elk_On_The_Trail.jpg/960px-Florida-The_Elk_On_The_Trail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c2/Beginning_of_the_Mohawk_Trail_Williamstown_Massachusetts.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Charlemont-Mohawk_Trail.JPG/960px-Charlemont-Mohawk_Trail.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Greetings_from_Mohawk_Trail_%2876070%29.jpg/960px-Greetings_from_Mohawk_Trail_%2876070%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Hail_to_the_Sunrise_Statue_-_Charlemont%2C_Massachusetts_%288400897051%29.jpg/960px-Hail_to_the_Sunrise_Statue_-_Charlemont%2C_Massachusetts_%288400897051%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴什比什瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Bash_Bish_Falls.jpg/960px-Bash_Bish_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/BishBashSummit.jpg/960px-BishBashSummit.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/88/Rocky_Pool_Bash-Bish_Falls_by_John_Frederick_Kensett_1865.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "吉米尼峰山地乐园": [],
 "伯克希尔观光铁路": [
  "https://upload.wikimedia.org/wikipedia/commons/5/59/Berkshire_Scenic_Railway_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/RDC_6126_at_Adams_station_%281%29%2C_September_2022.jpg/960px-RDC_6126_at_Adams_station_%281%29%2C_September_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伯灵顿教堂街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/107_Church_Street_Burlington_Vermont.jpg/960px-107_Church_Street_Burlington_Vermont.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/10_Church_Street_Burlington_Vermont.jpg/960px-10_Church_Street_Burlington_Vermont.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/20-26_Church_Street_Burlington_Vermont.jpg/960px-20-26_Church_Street_Burlington_Vermont.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/81-91_Church_Street_Burlington_Vermont.jpg/960px-81-91_Church_Street_Burlington_Vermont.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/90-98_Church_Street_Burlington_Vermont_from_south.jpg/960px-90-98_Church_Street_Burlington_Vermont_from_south.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伯灵顿滨水公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Burlington_Discover_Jazz_Festival_Waterfront_Park_Burlington_VT_June_2025_13.jpg/960px-Burlington_Discover_Jazz_Festival_Waterfront_Park_Burlington_VT_June_2025_13.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Burlington_Discover_Jazz_Festival_Waterfront_Park_Burlington_VT_June_2025_32.jpg/960px-Burlington_Discover_Jazz_Festival_Waterfront_Park_Burlington_VT_June_2025_32.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Burlington_Discover_Jazz_Festival_Waterfront_Park_Burlington_VT_June_2025_26.jpg/960px-Burlington_Discover_Jazz_Festival_Waterfront_Park_Burlington_VT_June_2025_26.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Burlington_Discover_Jazz_Festival_Waterfront_Park_Burlington_VT_June_2025_33.jpg/960px-Burlington_Discover_Jazz_Festival_Waterfront_Park_Burlington_VT_June_2025_33.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Burlington_Discover_Jazz_Festival_Waterfront_Park_Burlington_VT_June_2025_10.jpg/960px-Burlington_Discover_Jazz_Festival_Waterfront_Park_Burlington_VT_June_2025_10.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "ECHO尚普兰湖科学中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Exterior_of_ECHO%2C_Leahy_Center_for_Lake_Champlain.jpg/960px-Exterior_of_ECHO%2C_Leahy_Center_for_Lake_Champlain.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "尚普兰湖游船": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Spirit_of_Ethan_Allen_III_F_Burlington_05-10-2022.jpg/960px-Spirit_of_Ethan_Allen_III_F_Burlington_05-10-2022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/123017_Burlington_Waterfront.jpg/960px-123017_Burlington_Waterfront.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "尚普兰湖岛线自行车道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Island_Line_Trail.jpeg/960px-Island_Line_Trail.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Island_Line_Trail_1.jpg/960px-Island_Line_Trail_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "谢尔本博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Castleton_Jail.jpg/960px-Castleton_Jail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Charlotte_Meeting_House.jpg/960px-Charlotte_Meeting_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/e3/Colchester_reef_light_nps.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Dutton_House%2C_Exterior.jpg/960px-Dutton_House%2C_Exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Horseshoe_Barn.jpg/960px-Horseshoe_Barn.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "谢尔本农场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Inn_at_Shelburne_Farms.jpg/960px-Inn_at_Shelburne_Farms.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Shelburne_Farm_VT.jpg/960px-Shelburne_Farm_VT.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "佛蒙特泰迪熊工厂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Hand_assembly_of_teddy_bear_components.jpg/960px-Hand_assembly_of_teddy_bear_components.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Packaging_a_teddy_bear_at_the_Vermont_Teddy_Bear_retail_store.jpg/960px-Packaging_a_teddy_bear_at_the_Vermont_Teddy_Bear_retail_store.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Plastic_components_used_in_teddy_bear_construction.jpg/960px-Plastic_components_used_in_teddy_bear_construction.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Sewing_teddy_bear_clothing_at_the_Vermont_Teddy_Bear_factory.jpg/960px-Sewing_teddy_bear_clothing_at_the_Vermont_Teddy_Bear_factory.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伊桑艾伦故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/EthanAllenHomestead_crop.JPG/960px-EthanAllenHomestead_crop.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "佛蒙特大学": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/4/41/Uvmboat.JPG/960px-Uvmboat.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Annie_Proulx_9010027.jpg/960px-Annie_Proulx_9010027.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Ben_Affleck_by_Gage_Skidmore_3.jpg/960px-Ben_Affleck_by_Gage_Skidmore_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/50/Brian_Halligan_head_shot.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/3/38/Frederick_Billings.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "沙洲州立公园与尚普兰群岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Sand_Bar_State_Park_VT_-_Bathhouse.jpg/960px-Sand_Bar_State_Park_VT_-_Bathhouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Sand_Bar_State_Park_VT_-_Entrance.jpg/960px-Sand_Bar_State_Park_VT_-_Entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Sand_Bar_state_park-_summer.jpg/960px-Sand_Bar_state_park-_summer.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "米德尔伯里学院": [
  "https://upload.wikimedia.org/wikipedia/en/0/06/Midd_wiki_2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/1/1b/Ari_Fleischer_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Bill_Maris_Wiki.jpg/960px-Bill_Maris_Wiki.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Dan_Schulman.jpg/960px-Dan_Schulman.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/EmmaWillardHouse.jpg/960px-EmmaWillardHouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯托村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Stowe_village%2C_South_Shropshire_-_geograph.org.uk_-_6127917.jpg/960px-Stowe_village%2C_South_Shropshire_-_geograph.org.uk_-_6127917.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/53/Stowe_School_in_Stowe_Park_-_geograph.org.uk_-_3991335.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Stowe_Farm_and_village%2C_South_Shropshire_-_geograph.org.uk_-_6127923.jpg/960px-Stowe_Farm_and_village%2C_South_Shropshire_-_geograph.org.uk_-_6127923.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/91/Village_Hall%2C_Stowe-by-Chartley_-_geograph.org.uk_-_5563594.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/5/5e/The_Cascade%2C_Stowe_-_geograph.org.uk_-_3991411.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "斯托休闲步道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Stowe_Recreation_Path.jpg/960px-Stowe_Recreation_Path.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯托滑雪场与山顶缆车": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Stowe-snapshot.jpg/960px-Stowe-snapshot.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Stowe_1_Stevage.jpg/960px-Stowe_1_Stevage.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Stowe_village_Stevage.jpg/960px-Stowe_village_Stevage.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "曼斯菲尔德山收费公路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/2017-09-11_13_51_21_Full_360-degree_panoramic_view_from_the_summit_of_Mount_Mansfield_%28The_Chin%29_within_Mount_Mansfield_State_Forest_in_Underhill%2C_Chittenden_County%2C_Vermont.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/CamelsHumpSummit_Northward2_20170902.jpg/960px-CamelsHumpSummit_Northward2_20170902.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Denali3.jpg/960px-Denali3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Mansfield_Underhill.jpg/960px-Mansfield_Underhill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Mount_Mansfield_plaque.jpg/960px-Mount_Mansfield_plaque.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "走私者峡口": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Smugglers_Notch%28fromSouth%29.jpg/960px-Smugglers_Notch%28fromSouth%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Smugglers_Notch_Rd.jpg/960px-Smugglers_Notch_Rd.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "冯特拉普家族山庄": [
  "https://upload.wikimedia.org/wikipedia/en/1/1e/Von_Trapp_Family_Lodge_%26_Resort_logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Trapp_Family_Cemetery.jpg/960px-Trapp_Family_Cemetery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Trapp_Family_Lodge_2014.jpg/960px-Trapp_Family_Lodge_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "本杰瑞冰淇淋工厂": [
  "https://upload.wikimedia.org/wikipedia/en/f/f4/Ben%26Jerrys-Coffee-Heath-Pint-Small.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/A_Ben_%26_Jerry%27s_ice_cream_shop_in_Place_Jacques-Cartier%2C_Montreal%2C_Canada_03.jpg/960px-A_Ben_%26_Jerry%27s_ice_cream_shop_in_Place_Jacques-Cartier%2C_Montreal%2C_Canada_03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/A_Ben_%26_Jerry%27s_ice_cream_shop_in_Place_Jacques-Cartier%2C_Montreal%2C_Canada_04.jpg/960px-A_Ben_%26_Jerry%27s_ice_cream_shop_in_Place_Jacques-Cartier%2C_Montreal%2C_Canada_04.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/An_ice_cream_cone_at_a_Ben_%26_Jerry%27s_shop_in_Montreal.jpg/960px-An_ice_cream_cone_at_a_Ben_%26_Jerry%27s_shop_in_Montreal.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Ben_%26_Jerry%27s_factory.jpg/960px-Ben_%26_Jerry%27s_factory.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "冷谷苹果汁磨坊": [],
 "佛蒙特州议会大厦": [
  "https://upload.wikimedia.org/wikipedia/commons/c/c2/ABY2ndVSH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Decorative_Vermont_State_Coat_of_Arms_Displayed_in_Montpelier_State_House.jpg/960px-Decorative_Vermont_State_Coat_of_Arms_Displayed_in_Montpelier_State_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Green_and_White_Carpet_in_Montpelier_State_House_in_Vermont.jpg/960px-Green_and_White_Carpet_in_Montpelier_State_House_in_Vermont.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Honest_Abe_was_here..._%2817513238616%29.jpg/960px-Honest_Abe_was_here..._%2817513238616%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Red_and_Blue_Carpet_in_Montpelier_State_House_in_Vermont.jpg/960px-Red_and_Blue_Carpet_in_Montpelier_State_House_in_Vermont.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "斯托莫斯格伦瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Moss_Glen_Falls%2C_VT.jpg/960px-Moss_Glen_Falls%2C_VT.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Moss_Glen_Falls_-_Stowe%2C_Vermont.jpg/960px-Moss_Glen_Falls_-_Stowe%2C_Vermont.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Moss_Glen_Falls_-_Stowe%2C_Vermont_-_8269015888.jpg/960px-Moss_Glen_Falls_-_Stowe%2C_Vermont_-_8269015888.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Moss_Glen_Falls_-_Stowe%2C_Vermont_-_8269014832.jpg/960px-Moss_Glen_Falls_-_Stowe%2C_Vermont_-_8269014832.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Moss_Glen_Falls_-_Stowe%2C_Vermont_-_17891501871.jpg/960px-Moss_Glen_Falls_-_Stowe%2C_Vermont_-_17891501871.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "莫尔斯枫糖农场": [],
 "岩石时代花岗岩采石场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/ROACQuarry.JPG/960px-ROACQuarry.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/ROAC_Workshop.JPG/960px-ROAC_Workshop.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Rock_of_Ages.JPG/960px-Rock_of_Ages.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "狗狗山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Dog_chapel_in_Saint_Johnsbury%2C_Vermont-_side.jpeg/960px-Dog_chapel_in_Saint_Johnsbury%2C_Vermont-_side.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "佛蒙特伍德斯托克村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/WOODSTOCK_VILLAGE_HISTORIC_DISTRICT.jpg/960px-WOODSTOCK_VILLAGE_HISTORIC_DISTRICT.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伍德斯托克中桥廊桥": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Doug_Kerr_-_Woodstock_Middle_Bridge_2.jpg/960px-Doug_Kerr_-_Woodstock_Middle_Bridge_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Daveynin_-_Woodstock_Middle_Bridge.jpg/960px-Daveynin_-_Woodstock_Middle_Bridge.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Doug_Kerr_-_Woodstock_Middle_Bridge_3.jpg/960px-Doug_Kerr_-_Woodstock_Middle_Bridge_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Doug_Kerr_-_Woodstock_Middle_Bridge_1.jpg/960px-Doug_Kerr_-_Woodstock_Middle_Bridge_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "比林斯农场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Billings_Farm%2C_Vermont_signage.jpg/960px-Billings_Farm%2C_Vermont_signage.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Billings_Farm%2C_Vermont_closer_view.jpg/960px-Billings_Farm%2C_Vermont_closer_view.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Billings_Farm%2C_Vermont_wide_view.jpg/960px-Billings_Farm%2C_Vermont_wide_view.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Billings_Farm%2C_Vermont-sign_from_road.jpg/960px-Billings_Farm%2C_Vermont-sign_from_road.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/NPS_and_the_Billings_Farm_and_Museum_3.jpg/960px-NPS_and_the_Billings_Farm_and_Museum_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马什-比林斯-洛克菲勒国家历史公园": [
  "https://upload.wikimedia.org/wikipedia/commons/b/bb/George_Marsh_Home%2C_Woodstock%2C_Vermont_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/1/1f/Marsh-Billings-Rockefeller_National_Historical_Park_carriage_road.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "奎奇峡谷": [
  "https://upload.wikimedia.org/wikipedia/commons/b/b8/Quechee_Gorge%2C_Vermont.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "西蒙皮尔斯玻璃工坊": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Thundering_Falls_at_Simon_Pearce.jpg/960px-Thundering_Falls_at_Simon_Pearce.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "佛蒙特自然科学研究所": [],
 "苏格布什枫糖农场": [],
 "基灵顿滑雪场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Bear_Mountain_Killington.jpg/960px-Bear_Mountain_Killington.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Killington_Resort_2018-03-18.jpg/960px-Killington_Resort_2018-03-18.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Killngton_Superstar_World_Cup_Slalom_Nov_2017.jpg/960px-Killngton_Superstar_World_Cup_Slalom_Nov_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Outer_Limits_and_Devils_Fiddle.jpg/960px-Outer_Limits_and_Devils_Fiddle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/View_from_Killington_Peak.jpg/960px-View_from_Killington_Peak.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "柯立芝总统故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/15_23_0546_coolidge_homestead.jpg/960px-15_23_0546_coolidge_homestead.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/15_23_0578_coolidge_homestead.jpg/960px-15_23_0578_coolidge_homestead.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/15_23_0607_coolidge_homestead.jpg/960px-15_23_0607_coolidge_homestead.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/15_23_0616_coolidge_homestead.jpg/960px-15_23_0616_coolidge_homestead.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/15_23_0628_coolidge_homestead.jpg/960px-15_23_0628_coolidge_homestead.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "佛蒙特100号公路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/VT_100_North_approaching_VT_100B.jpg/960px-VT_100_North_approaching_VT_100B.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/VT_100_SB_approaching_VT_9.jpeg/960px-VT_100_SB_approaching_VT_9.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "佛蒙特乡村商店": [
  "https://upload.wikimedia.org/wikipedia/commons/e/ee/4Ortons.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/f/f3/VCS_old_time_store.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Vermont_Country_Store%2C_Rockingham%2C_Vermont.jpg/960px-Vermont_Country_Store%2C_Rockingham%2C_Vermont.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/75/Vermont_Country_Store_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "希尔登林肯庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Hildene_manchester_vermont_2006.jpg/960px-Hildene_manchester_vermont_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "曼彻斯特奥特莱斯": [],
 "春分山天际公路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/2019-09-21_14_13_57_360-degree_stitched_panorama_from_the_Saint_Bruno_Scenic_Viewing_Center_on_the_summit_of_Equinox_Mountain_in_Manchester%2C_Bennington_County%2C_Vermont.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/2022-10-01_13_28_52_Sign_and_toll_house_at_the_entrance_to_Sky_Line_Drive_in_Sunderland%2C_Bennington_County%2C_Vermont.jpg/960px-2022-10-01_13_28_52_Sign_and_toll_house_at_the_entrance_to_Sky_Line_Drive_in_Sunderland%2C_Bennington_County%2C_Vermont.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/2025-09-16_14_15_58_View_west_towards_Equinox_Mountain_from_the_overpass_carrying_U.S._Route_7_over_Vermont_State_Route_11_and_Vermont_State_Route_30_%28Depot_Street%29_in_Manchester%2C_Bennington_County%2C_Vermont.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b5/Cumulus_clouds_in_fair_weather.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/92/First_Turbines_on_Little_Equinox_Mountain.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "达特茅斯学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/40th_Dartmouth_Powwow_%287210510954%29.jpg/960px-40th_Dartmouth_Powwow_%287210510954%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/BakerLibrary.jpg/960px-BakerLibrary.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Baker_Memorial_Library%2C_Dartmouth_College_-_DSC09058.JPG/960px-Baker_Memorial_Library%2C_Dartmouth_College_-_DSC09058.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/CJ-SPC.jpg/960px-CJ-SPC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Daniel_Webster.jpg/960px-Daniel_Webster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蒙特夏科学博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Entrance_to_the_Montshire_Museum_of_Science_in_Norwich%2C_Vermont%2C_USA.jpg/960px-Entrance_to_the_Montshire_Museum_of_Science_in_Norwich%2C_Vermont%2C_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Jobaria_cast.jpg/960px-Jobaria_cast.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "亚瑟王面粉旗舰店": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/King_Arthur_Baking_Company_store_Norwich.jpg/960px-King_Arthur_Baking_Company_store_Norwich.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/King_Arthur_Baking_School_classroom.jpg/960px-King_Arthur_Baking_School_classroom.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/King_Arthur_Baking_exterior.jpg/960px-King_Arthur_Baking_exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Sack_of_King_Arthur_Bread_flour.jpg/960px-Sack_of_King_Arthur_Bread_flour.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Sack_of_King_Arthur_all_purpose_flour_%28cropped%29.jpg/960px-Sack_of_King_Arthur_all_purpose_flour_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "科尼什-温莎廊桥": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/CWB_2022_Fall_%C2%A9_KVC.jpg/960px-CWB_2022_Fall_%C2%A9_KVC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Cornish-Windsor_Bridge-2018-c.jpg/960px-Cornish-Windsor_Bridge-2018-c.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Cornish-Windsor_Bridge-Inside-2018.jpg/960px-Cornish-Windsor_Bridge-Inside-2018.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Cornish-Windsor_Covered_Bridge.jpg/960px-Cornish-Windsor_Covered_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Cornish-Windsor_Covered_Bridge_-_HAER_NH-8_-_00001a.jpg/960px-Cornish-Windsor_Covered_Bridge_-_HAER_NH-8_-_00001a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "本宁顿战役纪念碑": [
  "https://upload.wikimedia.org/wikipedia/commons/b/ba/Bennington_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Bennington_Battle_Memorial.jpg/960px-Bennington_Battle_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Bennington_Battle_Monument_in_2026.jpg/960px-Bennington_Battle_Monument_in_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/50/GeneralStark.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "老第一教堂与弗罗斯特墓": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/FirstCongregationalChurchofBennington.jpg/960px-FirstCongregationalChurchofBennington.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/FirstCongregationalChurchofBenningtonRear.jpg/960px-FirstCongregationalChurchofBenningtonRear.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "本宁顿博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Bennington_Museum_-_Bennington%2C_VT_-_DSC08487.JPG/960px-Bennington_Museum_-_Bennington%2C_VT_-_DSC08487.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "本宁顿廊桥群": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/2020-10-17_16_50_02_View_of_the_east_side_of_the_Silk_Road_Covered_Bridge_from_the_south_bank_of_the_Walloomsac_River_in_Bennington%2C_Bennington_County%2C_Vermont.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "华盛顿山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/2016-09-03_14_08_03_Observation_tower_at_the_Mount_Washington_Observatory_on_Mount_Washington_in_Sargent%27s_Purchase_Township%2C_Coos_County%2C_New_Hampshire.jpg/960px-2016-09-03_14_08_03_Observation_tower_at_the_Mount_Washington_Observatory_on_Mount_Washington_in_Sargent%27s_Purchase_Township%2C_Coos_County%2C_New_Hampshire.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/2016-09-03_16_36_57_360-degree_stitched_panoramic_view_from_around_the_summit_of_Mount_Washington_in_Sargent%27s_Purchase_Township%2C_Coos_County%2C_New_Hampshire.jpg/960px-2016-09-03_16_36_57_360-degree_stitched_panoramic_view_from_around_the_summit_of_Mount_Washington_in_Sargent%27s_Purchase_Township%2C_Coos_County%2C_New_Hampshire.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/2016-09-03_16_38_27_Panorama_north_across_the_summit_of_Mount_Washington_in_Sargent%27s_Purchase_Township%2C_Coos_County%2C_New_Hampshire.jpg/960px-2016-09-03_16_38_27_Panorama_north_across_the_summit_of_Mount_Washington_in_Sargent%27s_Purchase_Township%2C_Coos_County%2C_New_Hampshire.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Autumn_in_the_Conway_Meadows_Looking_Towards_Mount_Washington.jpg/960px-Autumn_in_the_Conway_Meadows_Looking_Towards_Mount_Washington.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/a/aa/Benjamin_Champney_-_Mount_Washington.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "华盛顿山齿轨铁路": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/c/c4/Cog_railway_NH_with_hiker%2C_2016.jpg/960px-Cog_railway_NH_with_hiker%2C_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/%22Devil%27s_shingle%22_slideboard.JPG/960px-%22Devil%27s_shingle%22_slideboard.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/A_switch_of_Mount_Washington_Cog_Railway.jpg/960px-A_switch_of_Mount_Washington_Cog_Railway.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Diesel_locomotive_Algonquin.jpg/960px-Diesel_locomotive_Algonquin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/e4/Lizzie_Bourne_Monument_%26_R._R._Train.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "华盛顿山汽车公路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/2016-09-03_13_12_32_View_of_Mount_Washington%2C_New_Hampshire_from_the_bottom_%28east%29_end_of_the_Mount_Washington_Auto_Road_in_Green%27s_Grant_Township%2C_Coos_County%2C_New_Hampshire.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Mount_Washington_Bumper_Sticker.JPG/960px-Mount_Washington_Bumper_Sticker.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Mt_Wash_road_view.JPG/960px-Mt_Wash_road_view.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Mt_Washington_Auto_Road_Entrance.JPG/960px-Mt_Washington_Auto_Road_Entrance.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9d/Up_the_Mount_Washington_Auto_Road.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "弗兰科尼亚峡谷州立公园": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/c/cc/Franconianotchtrail.JPG/960px-Franconianotchtrail.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/28/Old_Man_of_the_Mountain_overlay_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/PemiBasin.jpg/960px-PemiBasin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Pemigewassett_covered_bridge.jpg/960px-Pemigewassett_covered_bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗卢姆峡谷": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Flume_Gorge_July_2023.jpg/960px-Flume_Gorge_July_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/3f/The_Flume%2C_Franconia_Notch%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "加农山空中缆车": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Cannon_Mountain_Aerial_Tramway.jpg/960px-Cannon_Mountain_Aerial_Tramway.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Cannon_Mt._Aerial_Passenger_Tramway%2C_Franconia_Notch%2C_White_Mountains%2C_N.H_%2865085%29.jpg/960px-Cannon_Mt._Aerial_Passenger_Tramway%2C_Franconia_Notch%2C_White_Mountains%2C_N.H_%2865085%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Mt._Layfayette_from_Cannon_Mountain_Ski.JPG/960px-Mt._Layfayette_from_Cannon_Mountain_Ski.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/View_from_Bald_Mountain%2C_New_Hampshire_2.jpg/960px-View_from_Bald_Mountain%2C_New_Hampshire_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "山中老人遗址": [
  "https://upload.wikimedia.org/wikipedia/commons/1/1e/New_Hampshire_1926_license_plate.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/New_Hampshire_quarter%2C_reverse_side%2C_2000.jpg/960px-New_Hampshire_quarter%2C_reverse_side%2C_2000.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/OldManOfTheMountainNH-USA-DrDennisBogdan-1972.jpg/960px-OldManOfTheMountainNH-USA-DrDennisBogdan-1972.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/63/Old_Man_of_the_Mountain_4-26-03_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/2/28/Old_Man_of_the_Mountain_overlay_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "艺术家悬崖": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Artists_Bluff_White_Mountains.jpg/960px-Artists_Bluff_White_Mountains.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Mt._Lafayette_and_Echo_Lake_from_Artist%27s_Bluff%2C_Franconia_Notch%2C_White_Mountains%2C_N.H_%2862508%29.jpg/960px-Mt._Lafayette_and_Echo_Lake_from_Artist%27s_Bluff%2C_Franconia_Notch%2C_White_Mountains%2C_N.H_%2862508%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "坎卡马格斯公路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Kancamagus_pass.jpg/960px-Kancamagus_pass.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/NH112_at_I93.jpg/960px-NH112_at_I93.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/NH112_at_US3.jpg/960px-NH112_at_US3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/NH_112_scenery_A.jpg/960px-NH_112_scenery_A.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/New_Hampshire_Route_112_at_western_terminus_US302.jpg/960px-New_Hampshire_Route_112_at_western_terminus_US302.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "萨巴迪瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Sabbaday_falls_%2844131055934%29.jpg/960px-Sabbaday_falls_%2844131055934%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/WMNF_misc_Sabbaday_Falls_Sign_20140921_%2815137427757%29.jpg/960px-WMNF_misc_Sabbaday_Falls_Sign_20140921_%2815137427757%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Sabbaday_Brook_%28213461975%29.jpeg/960px-Sabbaday_Brook_%28213461975%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Lower_sabbaday_%2846741955482%29.jpg/960px-Lower_sabbaday_%2846741955482%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c0/2023_Employee_Photo_Contest_%2853366081407%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "坎卡马格斯下瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/White_Wild_and_Scenic_River_%2838979843612%29.jpg/960px-White_Wild_and_Scenic_River_%2838979843612%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "北康威": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/ConwayScenic.jpg/960px-ConwayScenic.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/70/Echo_Lake%2C_North_Conway%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/d2/Mount_Washington%2C_from_the_Conway_Road.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/New_Hampshire_-_North_Conway_-_NARA_-_23942441_%28cropped%29.jpg/960px-New_Hampshire_-_North_Conway_-_NARA_-_23942441_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/North_Conway_Main_Street_5.JPG/960px-North_Conway_Main_Street_5.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "康威观光火车": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/20120916_40_Conway_Scenic_Railroad.jpg/960px-20120916_40_Conway_Scenic_Railroad.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/44_ton_locomotive_at_the_Ogema_Train_Station.jpg/960px-44_ton_locomotive_at_the_Ogema_Train_Station.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/BM_4266.jpg/960px-BM_4266.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Boston_%26_Maine_-4268_and_-4266_June_2023.jpg/960px-Boston_%26_Maine_-4268_and_-4266_June_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/CSRR_1741.jpg/960px-CSRR_1741.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "北康威奥特莱斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Karcher_Mall.JPG/960px-Karcher_Mall.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/SettlersGreenMay2023.jpg/960px-SettlersGreenMay2023.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "教堂岩与回声湖州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Echo_Lake_from_Cathedral_Ledge_2015.jpg/960px-Echo_Lake_from_Cathedral_Ledge_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/White_Horse_Ledge%2C_North_Conway%2C_NH.jpg/960px-White_Horse_Ledge%2C_North_Conway%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "戴安娜浴池": [
  "https://upload.wikimedia.org/wikipedia/commons/b/b4/Diana%27s_Baths%2C_Bartlett%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Diana%27s_Baths%2C_North_Conway%2C_N.H%2C_by_Soule%2C_John_P.%2C_1827-1904_4.jpg/960px-Diana%27s_Baths%2C_North_Conway%2C_N.H%2C_by_Soule%2C_John_P.%2C_1827-1904_4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Diana%27s_Baths_in_the_fall.jpg/960px-Diana%27s_Baths_in_the_fall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "故事乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Cinderella%27s_Castle%2C_Story_Land_theme_park_in_Glen%2C_NH.jpg/960px-Cinderella%27s_Castle%2C_Story_Land_theme_park_in_Glen%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Roar-o-Saurus_1.jpg/960px-Roar-o-Saurus_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1e/Voyage_To_The_Moon_in_1983.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "杰斐逊圣诞老人村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Santa%27s_Village_Jefferson_Gingerbread_Man.jpg/960px-Santa%27s_Village_Jefferson_Gingerbread_Man.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/62/Santa%27s_Village_Jefferson_welcome_sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "克劳福德峡谷州立公园": [
  "https://upload.wikimedia.org/wikipedia/commons/a/a6/Crawford_Notch_-_Elephant_Head_-_NARA_-_7719809.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Crawford_Notch_State_Park_entrance_sign.jpg/960px-Crawford_Notch_State_Park_entrance_sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Ripley_Falls_in_Crawford_Notch_State_Park.jpg/960px-Ripley_Falls_in_Crawford_Notch_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/View_from_Mount_Willard.jpg/960px-View_from_Mount_Willard.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "华盛顿山饭店": [
  "https://upload.wikimedia.org/wikipedia/commons/1/1e/Assembly_Hall_from_Ballroom%2C_The_Mount_Washington_Hotel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Gold_Room%2C_Mount_Washington_Hotel.jpg/960px-Gold_Room%2C_Mount_Washington_Hotel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/43/Hemicycle%2C_The_Mount_Washington_Hotel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Mount_Washington_Hotel%2C_Bretton_Woods%2C_NH.jpg/960px-Mount_Washington_Hotel%2C_Bretton_Woods%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Mount_Washington_Hotel_Presidential_Wing_View.jpg/960px-Mount_Washington_Hotel_Presidential_Wing_View.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "布雷顿森林滑雪场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Bretton_Woods_Resort.jpg/960px-Bretton_Woods_Resort.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "失落河峡谷": [
  "https://upload.wikimedia.org/wikipedia/commons/0/04/Cave_of_Lost_Souls%2C_Lost_River.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Lost_River_Gorge_waterfall_and_platform.jpg/960px-Lost_River_Gorge_waterfall_and_platform.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Lost_River_cave.jpg/960px-Lost_River_cave.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "极地洞穴公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/False_Kiva_%2825835486043%29.jpg/960px-False_Kiva_%2825835486043%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "克拉克熊园": [
  "https://upload.wikimedia.org/wikipedia/en/d/dc/Clark%27s_Bears_logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Averys_Garage%2C_Clark%E2%80%99s_Trading_Post%2C_NH.jpg/960px-Averys_Garage%2C_Clark%E2%80%99s_Trading_Post%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Clark%27s_Trading_Post.jpg/960px-Clark%27s_Trading_Post.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "霍波观光火车": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Granite_State_Railway_%28P%26L%29_Cab_Car_1004_%22Mountain_View%22_in_Woodstock_NH.jpg/960px-Granite_State_Railway_%28P%26L%29_Cab_Car_1004_%22Mountain_View%22_in_Woodstock_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Granite_State_Railway_%28P%26L%29_SW1001_1590_and_SW1000_105.jpg/960px-Granite_State_Railway_%28P%26L%29_SW1001_1590_and_SW1000_105.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/HoboRailRoad.JPG/960px-HoboRailRoad.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/PLRR1012.jpg/960px-PLRR1012.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/PLRR105.jpg/960px-PLRR105.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鲸尾水上乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Whales_Tale_Lincoln_NH_2018.jpg/960px-Whales_Tale_Lincoln_NH_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卢恩山缆车": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Loon_mountain_sarsaparilla.JPG/960px-Loon_mountain_sarsaparilla.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Loonmtn_northpeak.JPG/960px-Loonmtn_northpeak.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Steam-Powered_Locomotive_narrow-gauge_railway_Loon_Mountain_Lincoln_New_Hampshire_J_E_Henry_Railroad.jpg/960px-Steam-Powered_Locomotive_narrow-gauge_railway_Loon_Mountain_Lincoln_New_Hampshire_J_E_Henry_Railroad.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "白山冰雪城堡": [
  "https://upload.wikimedia.org/wikipedia/en/e/e8/IceCastles1978.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "格伦埃利斯瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Glen_Ellis_Falls_Trailhead_Ellis_River_White_Mountains_New_Hampshire.jpg/960px-Glen_Ellis_Falls_Trailhead_Ellis_River_White_Mountains_New_Hampshire.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Glen_Ellis_Falls_Trailhead_Ellis_River_Pinkham_Notch_White_Mountains_New_Hampshire.jpg/960px-Glen_Ellis_Falls_Trailhead_Ellis_River_Pinkham_Notch_White_Mountains_New_Hampshire.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Glen_Ellis_Falls_Trailhead_Ellis_River_White_Mountains_Pinkham_Notch_New_Hampshire.jpg/960px-Glen_Ellis_Falls_Trailhead_Ellis_River_White_Mountains_Pinkham_Notch_New_Hampshire.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Glen_Ellis_Falls_Scenic_Area_Waterfall_Ellis_River_White_Mountains_Pinkham_Notch_New_Hampshire.jpg/960px-Glen_Ellis_Falls_Scenic_Area_Waterfall_Ellis_River_White_Mountains_Pinkham_Notch_New_Hampshire.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Limenitis_arthemis_Glen_Ellis_Falls_Trailhead_Ellis_River_White_Mountains_Pinkham_Notch_New_Hampshire.jpg/960px-Limenitis_arthemis_Glen_Ellis_Falls_Trailhead_Ellis_River_White_Mountains_Pinkham_Notch_New_Hampshire.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波莉煎饼屋": [],
 "利特尔顿主街": [
  "https://upload.wikimedia.org/wikipedia/commons/2/26/Main_Street%2C_In_the_White_Mountains_%28NBY_1931%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "杰克逊村与蜜月廊桥": [],
 "华盛顿山号游湖船": [
  "https://upload.wikimedia.org/wikipedia/en/d/db/MS_Mount_Washington.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/M.V._Mount_Washington_--_Arriving_at_Weirs_Beach%2C_Lake_Winnipesaukee%2C_N.H_%2878094%29.jpg/960px-M.V._Mount_Washington_--_Arriving_at_Weirs_Beach%2C_Lake_Winnipesaukee%2C_N.H_%2878094%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/MS_Mount_Washington_01.jpg/960px-MS_Mount_Washington_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/MS_Mount_Washington_02.jpg/960px-MS_Mount_Washington_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/MS_Mount_Washington_Near_Rattlesnake_Island.jpg/960px-MS_Mount_Washington_Near_Rattlesnake_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "威尔斯海滩": [
  "https://upload.wikimedia.org/wikipedia/commons/b/b9/The_Weirs_%26_Lake_Winnipesaukee%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Weirs_Beach.jpg/960px-Weirs_Beach.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "Funspot游戏厅": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/FunspotMuseum3.JPG/960px-FunspotMuseum3.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/FunspotNH2016.JPG/960px-FunspotNH2016.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Funspotschoolhouse.JPG/960px-Funspotschoolhouse.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/WeirsTimesbuilding.JPG/960px-WeirsTimesbuilding.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "云中城堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Castle_in_the_Clouds.jpg/960px-Castle_in_the_Clouds.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Crow%27s_Nest%2C_from_the_lawn%2C_by_L._O._Churchill.jpg/960px-Crow%27s_Nest%2C_from_the_lawn%2C_by_L._O._Churchill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沃尔夫伯勒": [
  "https://upload.wikimedia.org/wikipedia/commons/a/ad/Bird%27s-eye_View%2C_Wolfeboro%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/a/a2/Clark_House%2C_Wolfeboro%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/0/06/Hobbs_Landing%2C_Wolfeboro%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/95/Hotel_Elmwood%2C_Wolfeboro%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/db/Huggins_Hospital%2C_Wolfeboro%2C_NH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "梅瑞迪斯与湖景火车": [],
 "斯夸姆湖自然科学中心": [],
 "埃拉科亚州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Ellacoya_State_Park.jpg/960px-Ellacoya_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "冈斯托克山度假村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Gunstock_0152As.jpg/960px-Gunstock_0152As.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Lake_Winnipesaukee_from_Gunstock_Mountain_Resort%2C_Feb_12%2C_2020.jpg/960px-Lake_Winnipesaukee_from_Gunstock_Mountain_Resort%2C_Feb_12%2C_2020.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Lake_Winnipesaukee_from_Gunstock_Mountain_Resort_2-25-2020.jpg/960px-Lake_Winnipesaukee_from_Gunstock_Mountain_Resort_2-25-2020.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Panorama-1-21-18-Summit.jpg/960px-Panorama-1-21-18-Summit.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马约尔山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Grand_Teton_in_Winter-NPS.jpg/960px-Grand_Teton_in_Winter-NPS.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/0a/Mtmajorsummitbig-2007-1022a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Panoramic_View_from_Mount_Major.jpg/960px-Panoramic_View_from_Mount_Major.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "坎特伯雷震颤派村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Canterbury_Shaker_Village_Horse_Barn.jpg/960px-Canterbury_Shaker_Village_Horse_Barn.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Canterbury_Shaker_Village_Infirmary.jpg/960px-Canterbury_Shaker_Village_Infirmary.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Canterbury_Shaker_Village_Meetinghouse.jpg/960px-Canterbury_Shaker_Village_Meetinghouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Canterbury_Shaker_Village_School_House.jpg/960px-Canterbury_Shaker_Village_School_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Canterbury_Shaker_Village_Trustees_Office.jpg/960px-Canterbury_Shaker_Village_Trustees_Office.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蒂尔顿奥特莱斯": [],
 "朴次茅斯市集广场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Market_Square_Portsmouth_6.JPG/960px-Market_Square_Portsmouth_6.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Market_Square_Portsmouth_5.JPG/960px-Market_Square_Portsmouth_5.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b8/Market_Square%2C_Portsmouth%2C_NH.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Portsmouth%2C_NH_-_Market_Square_%28cropped%29.JPG/960px-Portsmouth%2C_NH_-_Market_Square_%28cropped%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/4e/Market_Square_from_Daniel_St.%2C_Portsmouth%2C_NH.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "草莓堤博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/AldrichGarden.jpg/960px-AldrichGarden.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Bailey_House_Strawbery_Banke.JPG/960px-Bailey_House_Strawbery_Banke.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/JeffersonSt.jpg/960px-JeffersonSt.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/43/Lwod_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/6/68/StrawberyBankeEntrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "普雷斯科特公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Prescott_Park.jpg/960px-Prescott_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大青花鱼号潜艇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/USS_Albacore_%28AGSS-569%29%2C_launching_1953.jpg/960px-USS_Albacore_%28AGSS-569%29%2C_launching_1953.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/2008-08-30_13-30-54_%28USS_Albacore%29.jpg/960px-2008-08-30_13-30-54_%28USS_Albacore%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/2008-08-30_13-35-25_%28USS_Albacore%29.jpg/960px-2008-08-30_13-35-25_%28USS_Albacore%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/5b/Albacore_model.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Bunks_and_lockers.JPG/960px-Bunks_and_lockers.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "约翰保罗琼斯故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Portsmouth%2C_NH_-_John_Paul_Jones_House.JPG/960px-Portsmouth%2C_NH_-_John_Paul_Jones_House.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "浅滩群岛游船": [],
 "纽卡斯尔大岛公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Portsmouth_Harbor_Lighthouse_%2828008054985%29.jpg/960px-Portsmouth_Harbor_Lighthouse_%2828008054985%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奥迪奥恩角州立公园": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/e/e9/Coastal_artillery_gun_at_Fort_Columbia_State_Park.jpg/960px-Coastal_artillery_gun_at_Fort_Columbia_State_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/3f/16-inch-Casemated.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/8/86/EDALHAB01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/da/FortDear16Emp01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/c/c9/FortDear16shells01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "沃利斯沙滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Wallis_Sands_State_Beach%2C_New_Hampshire_-_panoramio.jpg/960px-Wallis_Sands_State_Beach%2C_New_Hampshire_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新罕布什尔汉普顿海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/HamptonBeachNHMarch2019.jpg/960px-HamptonBeachNHMarch2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Hampton_Beach%2C_New_Hampshire.jpg/960px-Hampton_Beach%2C_New_Hampshire.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Hampton_Beach_NH_Sand_Sculpture.jpg/960px-Hampton_Beach_NH_Sand_Sculpture.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "水之国水上乐园": [],
 "新罕布什尔儿童博物馆": [],
 "菲利普斯埃克塞特学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Abraham_Lincoln_letter_Exeter_New_Hampshire.jpg/960px-Abraham_Lincoln_letter_Exeter_New_Hampshire.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/19/Edward_S_Harkness_Met.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Exeter_Baseball.JPG/960px-Exeter_Baseball.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d6/Exeter_Tree_Halo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/4/41/Exeter_library_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "波特兰头灯塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Portland-Head-Lighthouse.jpg/960px-Portland-Head-Lighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/PortlandHeadLightLens.JPG/960px-PortlandHeadLightLens.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Portland_Head_Light_-_Cape_Elizabeth_-_Maine_-_USA.jpg/960px-Portland_Head_Light_-_Cape_Elizabeth_-_Maine_-_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波特兰老港区": [
  "https://upload.wikimedia.org/wikipedia/commons/c/c4/BullFeeneysOldPort.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Exchange_Street_from_Fore_Street.jpg/960px-Exchange_Street_from_Fore_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/76/Old_Post_Office%2C_Portland%2C_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "幸运捕获号龙虾船": [],
 "波特兰龙虾公司": [
  "https://upload.wikimedia.org/wikipedia/commons/1/1b/Making_Lobster_Traps%2C_Cape_Elizabeth%2C_ME.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "圣甜甜圈": [],
 "Eventide牡蛎吧": [],
 "双灯龙虾小屋": [],
 "春点礁灯塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Portland-Head-Lighthouse.jpg/960px-Portland-Head-Lighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/6d/Spring_Point_Ledge_Lighthouse.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/d6/Spring_Point_Light-LOC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Spring_Point_Light.JPG/960px-Spring_Point_Light.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "虫灯灯塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Bug-Light-South-Portland-ME.jpg/960px-Bug-Light-South-Portland-ME.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/43/Buglight2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Portland-Head-Lighthouse.jpg/960px-Portland-Head-Lighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/69/Portland_Breakwater_Light.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Portland_ME_-_Bug_Light.jpg/960px-Portland_ME_-_Bug_Light.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波特兰天文台": [
  "https://upload.wikimedia.org/wikipedia/commons/d/da/Portland_Observatory_1936.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Portland_Observatory_2024.jpg/960px-Portland_Observatory_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/91/View_of_the_City_of_Portland%2C_Maine%2C_from_the_Harbor.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "波特兰东步道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Eastern_promenade_portland.jpg/960px-Eastern_promenade_portland.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Maine_Narrow_Gauge_Railroad.jpg/960px-Maine_Narrow_Gauge_Railroad.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "缅因窄轨铁路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/IMG_4115_-_panoramio.jpg/960px-IMG_4115_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Maine_Narrow_Gauge_RR_Caboose_%289479587784%29.jpg/960px-Maine_Narrow_Gauge_RR_Caboose_%289479587784%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Maine_Narrow_Gauge_Railroad.jpg/960px-Maine_Narrow_Gauge_Railroad.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Maine_Narrow_Gauge_Railroad_2025.jpg/960px-Maine_Narrow_Gauge_Railroad_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Maine_Narrow_Gauge_Railroad_platform%2C_November_2016.JPG/960px-Maine_Narrow_Gauge_Railroad_platform%2C_November_2016.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波特兰艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/McLellan_House%2C_Portland_ME.jpg/960px-McLellan_House%2C_Portland_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Portland_arts_district_4.jpg/960px-Portland_arts_district_4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Portland_museum_3.JPG/960px-Portland_museum_3.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波特兰维多利亚大宅": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Victoria_Mansion%2C_Portland%2C_Maine_USA.jpg/960px-Victoria_Mansion%2C_Portland%2C_Maine_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沃兹沃思-朗费罗故居": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Alice_Carroll_and_John_Marshall_Brown_Library_2025.jpg/960px-Alice_Carroll_and_John_Marshall_Brown_Library_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c8/Wadsworth-Longfellow_House%2C_Portland%2C_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Wadsworth-Longfellow_House_2024.jpg/960px-Wadsworth-Longfellow_House_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡斯科湾渡轮与皮克斯岛": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Bay_Mist_ferry.jpg/960px-Bay_Mist_ferry.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/04/Casco_Bay_Lines_Ferry_Maquoit_II_passing_Peaks_Island%2C_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/97/Casco_Bay_Lines_ferry_Aucocisco_III_passing_Peaks_Island%2C_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Casco_Bay_Lines_terminal_building.jpg/960px-Casco_Bay_Lines_terminal_building.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Island_Romance_ferry_in_Portland%2C_Maine.JPG/960px-Island_Romance_ferry_in_Portland%2C_Maine.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "缅因儿童博物馆与剧院": [
  "https://upload.wikimedia.org/wikipedia/commons/4/4d/ChildrensTheareMaine1942.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Thompson%E2%80%99s_Point%2C_Maine_2023_2.jpg/960px-Thompson%E2%80%99s_Point%2C_Maine_2023_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿拉加什酿酒厂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Allagash_Brewing_Company_main_entrance.jpg/960px-Allagash_Brewing_Company_main_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Allagash_Brewing_storage_tank.jpg/960px-Allagash_Brewing_storage_tank.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Three_Big_Beer_Barrels_%2819009026841%29.jpg/960px-Three_Big_Beer_Barrels_%2819009026841%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "自由港里昂比恩旗舰店": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Bust_of_Leon_Leonwood_Bean.jpg/960px-Bust_of_Leon_Leonwood_Bean.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Freeport_shoecar_07.07.2012_13-42-46.jpg/960px-Freeport_shoecar_07.07.2012_13-42-46.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/L.L.Bean_in_Pittsburgh%2C_Pennsylvania.JPG/960px-L.L.Bean_in_Pittsburgh%2C_Pennsylvania.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/L.L._Bean_entrance_and_boot.jpg/960px-L.L._Bean_entrance_and_boot.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/LL_Bean_Store.jpg/960px-LL_Bean_Store.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "缅因沙漠": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Desert_Of_Maine_3.jpg/960px-Desert_Of_Maine_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Desert_of_Maine_-_Freeport%2C_ME_-_IMG_7997.JPG/960px-Desert_of_Maine_-_Freeport%2C_ME_-_IMG_7997.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Desert_of_Maine_-_Freeport%2C_ME_-_IMG_8012.JPG/960px-Desert_of_Maine_-_Freeport%2C_ME_-_IMG_8012.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Desert_of_Maine_-_camel.jpg/960px-Desert_of_Maine_-_camel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "狼颈森林州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Wolfe%27s_Neck_Woods_State_Park_21.jpg/960px-Wolfe%27s_Neck_Woods_State_Park_21.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伊丽莎白角新月海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Crescent_Beach_State_Park%2C_Cape_Elizabeth_ME.jpg/960px-Crescent_Beach_State_Park%2C_Cape_Elizabeth_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Crescent_Beach_State_Park_01.jpg/960px-Crescent_Beach_State_Park_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Crescent_Beach_State_Park_02.jpg/960px-Crescent_Beach_State_Park_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Crescent_Beach_State_Park_03.jpg/960px-Crescent_Beach_State_Park_03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Crescent_Beach_State_Park_09.jpg/960px-Crescent_Beach_State_Park_09.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "旧果园海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Leavitt_House%2C_by_James_O._Durgan.jpg/960px-Leavitt_House%2C_by_James_O._Durgan.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/OOB-20080803.JPG/960px-OOB-20080803.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/08/OldOrchardBeach_FerrisWheel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/1/14/OldOrchardBeach_Pier.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/c/c9/OldOrchardBeach_Takadip_1914.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "宫殿游乐场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Galaxi_Coaster_%2833514421022%29.jpg/960px-Galaxi_Coaster_%2833514421022%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "趣城水花城": [
  "https://upload.wikimedia.org/wikipedia/en/d/df/Funtown_Splashtown_USA_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Funtown-Splashtown_USA.jpg/960px-Funtown-Splashtown_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/GalaxiCoasterCar.jpg/960px-GalaxiCoasterCar.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "缅因野生动物公园": [],
 "缅因海事博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Maine_Maritime_Museum.jpg/960px-Maine_Maritime_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Maine_Maritime_Museum_entry.jpg/960px-Maine_Maritime_Museum_entry.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Maine_Maritime_Museum_waterfront.jpg/960px-Maine_Maritime_Museum_waterfront.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Maritime_History_Building_Exterior_2023.jpg/960px-Maritime_History_Building_Exterior_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/War_of_1812_Exhibit_-_Maine_Maritime_Museum%2C_ME%2C_USA_2012.jpg/960px-War_of_1812_Exhibit_-_Maine_Maritime_Museum%2C_ME%2C_USA_2012.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鲍登学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Mathew_Brady_-_Franklin_Pierce_-_alternate_crop.jpg/960px-Mathew_Brady_-_Franklin_Pierce_-_alternate_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/7c/1875_Bowdoin_Orient.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/a/a5/Bowdoin-chapel-winter.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/9d/Bowdoin-watsonarena.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/e2/Bowdoin_College_1845.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "肯纳邦克港码头广场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Dock_Square%2C_Kennebunkport%2C_Maine.jpg/960px-Dock_Square%2C_Kennebunkport%2C_Maine.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Dock_Square%2C_Kennebunkport%2C_ME.jpg/960px-Dock_Square%2C_Kennebunkport%2C_ME.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Dock_Square%2C_Kennebunkport%2C_Maine_%2876914%29.jpg/960px-Dock_Square%2C_Kennebunkport%2C_Maine_%2876914%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Kennebunkport_Dock_Square.jpg/960px-Kennebunkport_Dock_Square.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Dock-square-3.jpg/960px-Dock-square-3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "肯纳邦克蛤蜊小屋": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/The_Clam_Shack_-_Kennebunk_ME.jpg/960px-The_Clam_Shack_-_Kennebunk_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "海洋大道与布什庄园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Bushhaus1.JPG/960px-Bushhaus1.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Bushhaus2.JPG/960px-Bushhaus2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/ea/President_George_H._W._Bush_and_Brent_Scowcroft_with_Roger_Clemens.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Walkers-point.aug2008.jpg/960px-Walkers-point.aug2008.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鹅岩海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Goose_Rocks_Beach%2C_three_miles_east_of_Cape_Porpoise_in_Kennebunkport_Maine.jpg/960px-Goose_Rocks_Beach%2C_three_miles_east_of_Cape_Porpoise_in_Kennebunkport_Maine.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "古奇海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Gooch%27s_Beach%2C_Kennebunkport_IMG_2273_FRD.jpg/960px-Gooch%27s_Beach%2C_Kennebunkport_IMG_2273_FRD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Gooch%27s_Beach%2C_Kennebunkport_IMG_2269_FRD.jpg/960px-Gooch%27s_Beach%2C_Kennebunkport_IMG_2269_FRD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Gooch%27s_Beach_%28cropped%29.jpg/960px-Gooch%27s_Beach_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Gooch%27s_Beach.jpg/960px-Gooch%27s_Beach.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "肯纳邦克圣安东尼修道院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Franciscan_Monastery_and_St._Anthony_Shrine%2C_Kennebunkport%2C_Maine_%2888201%29.jpg/960px-Franciscan_Monastery_and_St._Anthony_Shrine%2C_Kennebunkport%2C_Maine_%2888201%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Franciscan_Monastery_and_St._Anthony_Shrine%2C_Kennebunkport%2C_Maine_%2880656%29.jpg/960px-Franciscan_Monastery_and_St._Anthony_Shrine%2C_Kennebunkport%2C_Maine_%2880656%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Shrine_at_Our_Lady_of_Lourdes_at_St._Anthony_Franciscan_Monastery%2C_Kennebunkport%2C_Maine_%2887419%29.jpg/960px-Shrine_at_Our_Lady_of_Lourdes_at_St._Anthony_Franciscan_Monastery%2C_Kennebunkport%2C_Maine_%2887419%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "海滨有轨电车博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/CTA6K6599-6600.jpg/960px-CTA6K6599-6600.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/CTACAR1.jpg/960px-CTACAR1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Conductor_operates_Biddeford_%26_Saco_car_31.jpg/960px-Conductor_operates_Biddeford_%26_Saco_car_31.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/MBTA_01450_at_Seashore_Trolley_Museum%2C_May_2016.jpg/960px-MBTA_01450_at_Seashore_Trolley_Museum%2C_May_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "肯纳邦克观鲸船": [],
 "海豚角渔港": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Goat-island-light.jpg/960px-Goat-island-light.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "结婚蛋糕屋": [
  "https://upload.wikimedia.org/wikipedia/commons/1/18/Wedding_Cake_House%2C_Kennebunk_Landing%2C_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Wedding_Cake_House_2006.jpg/960px-Wedding_Cake_House_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "奥甘奎特边缘步道": [],
 "奥甘奎特海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/The_Pine-tree_coast_%281891%29_%2814592096310%29.jpg/960px-The_Pine-tree_coast_%281891%29_%2814592096310%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/The_Pine-tree_coast_%281891%29_%2814782092962%29.jpg/960px-The_Pine-tree_coast_%281891%29_%2814782092962%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "帕金斯湾": [
  "https://upload.wikimedia.org/wikipedia/commons/8/8b/Charles_Herbert_Woodbury03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Marginal_Way%2C_Perkins_Cove%2C_Ogunquit%2C_ME.jpg/960px-Marginal_Way%2C_Perkins_Cove%2C_Ogunquit%2C_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Perkins_Cove_2.JPG/960px-Perkins_Cove_2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/fb/Perkins_Cove_Sign_-_Ogunquit%2C_Maine.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "奥甘奎特美国艺术博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/b/ba/Art-gallery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Exterior%2C_Ogunquit_Museum_of_American_Art%2C_Ogunquit_ME.jpg/960px-Exterior%2C_Ogunquit_Museum_of_American_Art%2C_Ogunquit_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/OMAA_Initial_Exhibition_3.jpg/960px-OMAA_Initial_Exhibition_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/OMAA_Initial_Exhibition_4.jpg/960px-OMAA_Initial_Exhibition_4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/OMAA_Initial_Exhibition_5.jpg/960px-OMAA_Initial_Exhibition_5.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "纳布尔灯塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Cape_Neddick_Light_-_Nubble_Light.jpg/960px-Cape_Neddick_Light_-_Nubble_Light.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Portland-Head-Lighthouse.jpg/960px-Portland-Head-Lighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "约克长沙滩": [],
 "约克海滩金棒糖果店": [],
 "约克野生王国": [],
 "约克老监狱": [
  "https://upload.wikimedia.org/wikipedia/commons/2/2b/Courtroom_in_Old_York_Jail%2C_York_Village%2C_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/d9/Old_York_County_Gaol%2C_Lindsay_Road%2C_York_Village_%28York_County%2C_Maine%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/The_Old_York_Gaol%2C_York%2C_Maine.jpg/960px-The_Old_York_Gaol%2C_York%2C_Maine.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "石墙厨房旗舰店": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Stonewall_Kitchen%2C_York_ME.jpg/960px-Stonewall_Kitchen%2C_York_ME.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿加门蒂克斯山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Mount_Agamenticus_5.jpg/960px-Mount_Agamenticus_5.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Mount_Agamenticus_Summit.jpg/960px-Mount_Agamenticus_Summit.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c6/Snadoun_Hill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "基特里奥特莱斯": [],
 "温特图尔庄园": [
  "https://upload.wikimedia.org/wikipedia/commons/8/89/Henry_Francis_Du_Pont_Winterthur_Museum%2C_Winterthur%2C_Delaware._LOC_gsc.5a16680.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Stone_cottage_in_Enchanted_Forest_at_Winterthur.jpg/960px-Stone_cottage_in_Enchanted_Forest_at_Winterthur.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Treaty_of_Paris_by_Benjamin_West_1783.jpg/960px-Treaty_of_Paris_by_Benjamin_West_1783.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Winterthur_Museum_Building_Wide_Angle_2969px.jpg/960px-Winterthur_Museum_Building_Wide_Angle_2969px.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈格利博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/d/df/Hagley-Steps.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/2/22/Hagley_Mill_Equipment.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/3/3b/Hagley_Mill_Race.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/ef/Hagley_Restored_Mill_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/d4/Hagley_Unrestored_Mill_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "内穆尔庄园": [
  "https://upload.wikimedia.org/wikipedia/en/b/b4/NemoursBust.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/BOXWOOD_GARDENS_AT_NEMOURS_MANSION%2C_NEW_CASTLE_COUNTY%2C_DELAWARE.jpg/960px-BOXWOOD_GARDENS_AT_NEMOURS_MANSION%2C_NEW_CASTLE_COUNTY%2C_DELAWARE.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Nemours_Estate_Colonnade.jpg/960px-Nemours_Estate_Colonnade.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/6b/Nemours_Mansion.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Nemours_Mansion_sign.JPG/960px-Nemours_Mansion_sign.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "新城堡古城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Habs_clouds_row_delaware.jpg/960px-Habs_clouds_row_delaware.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/New_Castle_Court_House_Museum.jpg/960px-New_Castle_Court_House_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "特拉华儿童博物馆": [],
 "布兰迪万动物园": [
  "https://upload.wikimedia.org/wikipedia/commons/6/68/Black-mantled_Tamarin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Pavilion_entrance_to_zoo_overlooking_highlands%2C_Wilmington%2C_Del_%2862225%29.jpg/960px-Pavilion_entrance_to_zoo_overlooking_highlands%2C_Wilmington%2C_Del_%2862225%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "克里斯蒂安娜购物中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Christiana_Mall_between_Macy%27s_and_JCPenney.jpg/960px-Christiana_Mall_between_Macy%27s_and_JCPenney.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Christiana_Mall_between_Macy%27s_and_Target.jpg/960px-Christiana_Mall_between_Macy%27s_and_Target.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Christiana_Mall_food_court_entrance.jpg/960px-Christiana_Mall_food_court_entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Christiana_Mall_from_JCPenney.jpeg/960px-Christiana_Mall_from_JCPenney.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/f0/Christianamall1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "里霍博斯海滩木栈道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Rehoboth_Beach_boardwalk_looking_north_toward_Rehoboth_Avenue.jpg/960px-Rehoboth_Beach_boardwalk_looking_north_toward_Rehoboth_Avenue.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Rehoboth_Beach_boardwalk_at_Rehoboth_Avenue_looking_south.jpg/960px-Rehoboth_Beach_boardwalk_at_Rehoboth_Avenue_looking_south.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Rehoboth_Avenue%2C_from_boardwalk%2C_Rehoboth_Beach%2C_Del_%2872765%29.jpg/960px-Rehoboth_Avenue%2C_from_boardwalk%2C_Rehoboth_Beach%2C_Del_%2872765%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Bathing_beach_and_boardwalk%2C_Rehoboth_Beach%2C_Del_%2862761%29.jpg/960px-Bathing_beach_and_boardwalk%2C_Rehoboth_Beach%2C_Del_%2862761%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Boardwalk_and_beach%2C_Rehoboth_Beach%2C_Delaware_%2866332%29.jpg/960px-Boardwalk_and_beach%2C_Rehoboth_Beach%2C_Delaware_%2866332%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "里霍博斯趣乐园": [],
 "亨洛彭角州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/CHenlopen.jpg/960px-CHenlopen.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Cape_Henlopen_State_Park_beach_looking_north_July_2022.jpeg/960px-Cape_Henlopen_State_Park_beach_looking_north_July_2022.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Endangered_Birds_Nesting.JPG/960px-Endangered_Birds_Nesting.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Gordon_Pond_Trail.jpg/960px-Gordon_Pond_Trail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Henlopen_tower.jpeg/960px-Henlopen_tower.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "刘易斯古镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/2022-07-07_18_34_35_View_west_along_U.S._Route_9_%28Cape_Henlopen_Drive%29_just_east_of_U.S._Route_9_Business_and_Theodore_C._Freeman_Highway_in_Lewes%2C_Sussex_County%2C_Delaware.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Harbor_of_Refuge.JPG/960px-Harbor_of_Refuge.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Lewes_Beach_from_Savannah_Road.JPG/960px-Lewes_Beach_from_Savannah_Road.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Lewes_Beach_in_Delaware.jpg/960px-Lewes_Beach_in_Delaware.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Lewes_Ferry_port.JPG/960px-Lewes_Ferry_port.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "坦格尔奥特莱斯里霍博斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/A_Skechers_shoe_store_in_Rehoboth_Beach%2C_Delaware.jpg/960px-A_Skechers_shoe_store_in_Rehoboth_Beach%2C_Delaware.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/A_Sunglass_Hut_shop_in_Rehoboth_Beach%2C_Delaware.jpg/960px-A_Sunglass_Hut_shop_in_Rehoboth_Beach%2C_Delaware.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/A_Victoria%27s_Secret_store_in_Rehoboth_Beach%2C_Delaware.jpg/960px-A_Victoria%27s_Secret_store_in_Rehoboth_Beach%2C_Delaware.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Auntie_Anne%27s_food_truck_in_Rehoboth_Beach%2C_Delaware.jpg/960px-Auntie_Anne%27s_food_truck_in_Rehoboth_Beach%2C_Delaware.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/A_Tumi_store_in_Rehoboth_Beach%2C_Delaware.jpg/960px-A_Tumi_store_in_Rehoboth_Beach%2C_Delaware.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伯大尼海滩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/2022-07-14_16_58_44_View_south_along_Delaware_State_Route_1_%28Coastal_Highway%29_just_north_of_Delaware_State_Route_26_%28Garfield_Parkway%29_in_Bethany_Beach%2C_Sussex_County%2C_Delaware.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Bethany_Beach%2C_Delaware_Police_Car.jpg/960px-Bethany_Beach%2C_Delaware_Police_Car.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Bethany_Beach%2C_Delaware_Trolley.jpg/960px-Bethany_Beach%2C_Delaware_Trolley.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Bethany_Beach.JPG/960px-Bethany_Beach.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2d/Bethany_Beach_Tabernacle.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "空中机动司令部博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/AMCMuseum_Aerial.JPG/960px-AMCMuseum_Aerial.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Air_Mobility_Command_Museum_Control_Tower.jpg/960px-Air_Mobility_Command_Museum_Control_Tower.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/6b/B-17G_Flying_Fortress_on_display_at_the_Air_Mobility_Command_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/5/5c/C-9C_Nightingale_at_the_Air_Mobility_Command_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "巴尔的摩内港": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Aerial_View_of_Baltimore_Marine_Center_Inner_Harbor_and_Lighthouse.jpg/960px-Aerial_View_of_Baltimore_Marine_Center_Inner_Harbor_and_Lighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Baltimore-inner-harbor-sunset-2017-panorama.jpg/960px-Baltimore-inner-harbor-sunset-2017-panorama.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/BaltimoreNationalAquarium.JPG/960px-BaltimoreNationalAquarium.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9a/Baltimore_Inner_Harbor_in_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Baltimore_Inner_Harbor_sunset.jpg/960px-Baltimore_Inner_Harbor_sunset.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴尔的摩国家水族馆": [
  "https://upload.wikimedia.org/wikipedia/commons/8/81/Aquarium_fg02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Baltimore_Aquarium_-_Rain_forest.jpg/960px-Baltimore_Aquarium_-_Rain_forest.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Blue_Blubber_Jellyfish_3.jpg/960px-Blue_Blubber_Jellyfish_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Choloepus_didactylus_%28Linne%27s_Two-Toed_Sloth%29_in_National_Aquarium.jpg/960px-Choloepus_didactylus_%28Linne%27s_Two-Toed_Sloth%29_in_National_Aquarium.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Cnidaria_in_National_Aquarium_Baltimore_4.jpg/960px-Cnidaria_in_National_Aquarium_Baltimore_4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "麦克亨利堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/FMcHOrpheus.jpg/960px-FMcHOrpheus.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b7/FortMcHenryAerialView.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Fort_McHenry_1812.jpg/960px-Fort_McHenry_1812.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Fort_McHenry_I.jpg/960px-Fort_McHenry_I.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Fort_McHenry_Interior.jpg/960px-Fort_McHenry_Interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马里兰科学中心": [
  "https://upload.wikimedia.org/wikipedia/commons/9/99/1baltimore_city_hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Demo_at_Maryland_Day.jpg/960px-Demo_at_Maryland_Day.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Maryland_Science_Center%2C_Baltimore.jpg/960px-Maryland_Science_Center%2C_Baltimore.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Msc_fg01.jpg/960px-Msc_fg01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Msc_fg02.jpg/960px-Msc_fg02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴尔的摩历史船舰": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/USS_Constellation_Inner_Harbor.JPG/960px-USS_Constellation_Inner_Harbor.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "发现港儿童博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/9/99/1baltimore_city_hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/BaltimoreCentreMarketSite.jpg/960px-BaltimoreCentreMarketSite.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Interpretive_sign%2C_Port_Discovery_Children%27s_Museum_Fish_Market_%281907%3B_Simonson_%26_Pietsch%2C_architects%29%2C_35_Market_Place%2C_Baltimore%2C_MD_21202_%2847885836161%29.jpg/960px-Interpretive_sign%2C_Port_Discovery_Children%27s_Museum_Fish_Market_%281907%3B_Simonson_%26_Pietsch%2C_architects%29%2C_35_Market_Place%2C_Baltimore%2C_MD_21202_%2847885836161%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Plaque%2C_Port_Discovery_Children%27s_Museum_Fish_Market_%281907%3B_Simonson_%26_Pietsch%2C_architects%29%2C_35_Market_Place%2C_Baltimore%2C_MD_21202_%2847885839301%29.jpg/960px-Plaque%2C_Port_Discovery_Children%27s_Museum_Fish_Market_%281907%3B_Simonson_%26_Pietsch%2C_architects%29%2C_35_Market_Place%2C_Baltimore%2C_MD_21202_%2847885839301%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Port-Discovery_0083.jpg/960px-Port-Discovery_0083.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "费尔斯角": [
  "https://upload.wikimedia.org/wikipedia/commons/7/72/Brown_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Eat_Berthas_Mussels%2C_Fells_Point_MD_%281%29.jpg/960px-Eat_Berthas_Mussels%2C_Fells_Point_MD_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Fell%27s_Point_Aerial_2022.jpg/960px-Fell%27s_Point_Aerial_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Fell%27s_Point_waterfront_retouched.jpg/960px-Fell%27s_Point_waterfront_retouched.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Fells_Point_fish.jpg/960px-Fells_Point_fish.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴尔的摩与俄亥俄铁路博物馆": [
  "https://upload.wikimedia.org/wikipedia/en/7/78/B%26O_Railroad_Museum_catastrophe.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/99/1baltimore_city_hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/B%26O_0-4-0_Atlantic_%281832%29.jpg/960px-B%26O_0-4-0_Atlantic_%281832%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/B%26O_Lincoln_Funeral_150th_Anniversary_Locomotive_%22Thatcher_Perkins%22.JPG/960px-B%26O_Lincoln_Funeral_150th_Anniversary_Locomotive_%22Thatcher_Perkins%22.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/B%26O_Mount_Clare_Station_%28Baltimore%29.jpg/960px-B%26O_Mount_Clare_Station_%28Baltimore%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "乔治·皮博迪图书馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Art%2BFeminism_Event_at_George_Peabody_Library_7.jpg/960px-Art%2BFeminism_Event_at_George_Peabody_Library_7.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/George-peabody-library.jpg/960px-George-peabody-library.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Johns_Hopkins%27_Historic_Dome_-_panoramio.jpg/960px-Johns_Hopkins%27_Historic_Dome_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴尔的摩华盛顿纪念碑": [
  "https://upload.wikimedia.org/wikipedia/en/4/4d/Washington_Monument%2C_1890_1a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/1850_Tallis_Map_of_the_United_States_%28_Texas_at_fullest_extent%29_-_Geographicus_-_UnitedStates-tallis-1850.jpg/960px-1850_Tallis_Map_of_the_United_States_%28_Texas_at_fullest_extent%29_-_Geographicus_-_UnitedStates-tallis-1850.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Call_me_Ishmael.jpg/960px-Call_me_Ishmael.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d4/Washington_Monument%2C_1900_1a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/2/2e/Washington_Monument%2C_Baltimore%2C_Statue_of_George_Washington_by_Enrico_Causici_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "沃尔特斯艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Claude_Monet_-_Springtime_-_Google_Art_Project.jpg/960px-Claude_Monet_-_Springtime_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/99/1baltimore_city_hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/4/48/Adolphe-Ren%C3%A9_Lefevre_-_Courtier_Standing_by_a_Column_-_Walters_371630.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Alfred_Sisley_-_The_Terrace_at_Saint-Germain%2C_Spring_-_Google_Art_Project.jpg/960px-Alfred_Sisley_-_The_Terrace_at_Saint-Germain%2C_Spring_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Alfred_Stevens_-_News_from_Afar_-_Walters_37183.jpg/960px-Alfred_Stevens_-_News_from_Afar_-_Walters_37183.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴尔的摩艺术博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/9/99/1baltimore_city_hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Anthony_van_Dyck_Rinaldo_and_Armida.jpg/960px-Anthony_van_Dyck_Rinaldo_and_Armida.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Baltimore_Museum_of_Art_%281929%3B_John_Russell_Pope%2C_architect%29%2C_10_Art_Museum_Drive%2C_Baltimore%2C_MD_21218_%2840330853244%29.jpg/960px-Baltimore_Museum_of_Art_%281929%3B_John_Russell_Pope%2C_architect%29%2C_10_Art_Museum_Drive%2C_Baltimore%2C_MD_21218_%2840330853244%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/72/Brown_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/La_Montagne_Sainte-Victoire_vue_de_la_carri%C3%A8re_Bib%C3%A9mus%2C_par_Paul_C%C3%A9zanne.jpg/960px-La_Montagne_Sainte-Victoire_vue_de_la_carri%C3%A8re_Bib%C3%A9mus%2C_par_Paul_C%C3%A9zanne.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "约翰斯·霍普金斯大学": [
  "https://upload.wikimedia.org/wikipedia/en/d/d4/Hopkins_hospital.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/15-150-NasaTeam-NewHorizonsCallsHomeAfterPlutoFlyby-20150714.jpg/960px-15-150-NasaTeam-NewHorizonsCallsHomeAfterPlutoFlyby-20150714.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/AMR_I%2C_JHU.jpg/960px-AMR_I%2C_JHU.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Baltimore_City_Hall_2.jpg/960px-Baltimore_City_Hall_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Daniel_Coit_Gilman1.jpg/960px-Daniel_Coit_Gilman1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴尔的摩马里兰动物园": [
  "https://upload.wikimedia.org/wikipedia/commons/9/99/1baltimore_city_hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Ara_chloroptera_-Maryland_Zoo%2C_Baltimore%2C_Maryland%2C_USA-8a.jpg/960px-Ara_chloroptera_-Maryland_Zoo%2C_Baltimore%2C_Maryland%2C_USA-8a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Australasian_Shoveler_-_Anas_rhynchotis%2C_Duck_Exhibit%2C_Baltimore_Zoo%2C_Maryland.jpg/960px-Australasian_Shoveler_-_Anas_rhynchotis%2C_Duck_Exhibit%2C_Baltimore_Zoo%2C_Maryland.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Baby_elephant_and_zoo_keeper_-Maryland_Zoo-8a.jpg/960px-Baby_elephant_and_zoo_keeper_-Maryland_Zoo-8a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Bear_Sleeping_%2811842384304%29.jpg/960px-Bear_Sleeping_%2811842384304%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "金莺公园坎登球场": [
  "https://upload.wikimedia.org/wikipedia/commons/9/99/1baltimore_city_hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/e8/Babe_Ruth_statue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Coors_Light_Roof_Deck_and_T._Rowe_Price_Videoboard_Signs_Added_At_Camden_Yards_in_2024.jpg/960px-Coors_Light_Roof_Deck_and_T._Rowe_Price_Videoboard_Signs_Added_At_Camden_Yards_in_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/EutawSt.JPG/960px-EutawSt.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/MARC_combination_baggage_car_at_Camden_Station%2C_October_2005.jpg/960px-MARC_combination_baggage_car_at_Camden_Station%2C_October_2005.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美国幻想艺术博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/4/49/American_Visionary_Art_Museum_art_car_in_2004.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/0/02/American_Visionary_Arts_Museum%2C_Baltimore_%28ca._2005%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Attack_of_the_Sculpturians_Rounds_the_Corner.jpg/960px-Attack_of_the_Sculpturians_Rounds_the_Corner.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/72/Brown_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "联邦山公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Federal_Hill_Park.jpg/960px-Federal_Hill_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/InnerHarborViewFromFederalHill.jpg/960px-InnerHarborViewFromFederalHill.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "列克星敦市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Kim%27s_Sea_Food_%26_Raw_Bar%2C_West_Market%2C_Lexington_Market%2C_400_W._Lexington_Street%2C_Baltimore%2C_MD_%2834608366934%29.jpg/960px-Kim%27s_Sea_Food_%26_Raw_Bar%2C_West_Market%2C_Lexington_Market%2C_400_W._Lexington_Street%2C_Baltimore%2C_MD_%2834608366934%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Lexington_Market%2C_West_Side_Walking_Tour_%285375036993%29.jpg/960px-Lexington_Market%2C_West_Side_Walking_Tour_%285375036993%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Lexington_Market_Baltimore_LOC_4a10972u.jpg/960px-Lexington_Market_Baltimore_LOC_4a10972u.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "巴尔的摩爱伦·坡墓": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Baltimore0508_031.jpg/960px-Baltimore0508_031.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Grab_von_Edgar_Allan_Poe01.jpg/960px-Grab_von_Edgar_Allan_Poe01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Poe_Burial_Site.jpg/960px-Poe_Burial_Site.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/fb/WestminsterChurch1857.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Westminster_Burial_Ground.jpg/960px-Westminster_Burial_Ground.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿伦德尔米尔斯购物中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Aerial_view_of_Arundel_Mills%2C_September_2018.JPG/960px-Aerial_view_of_Arundel_Mills%2C_September_2018.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/14/ArundelMills2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/9f/ArundelMills7.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Arundel_Mills%2C_aerial_photo_facing_south.jpg/960px-Arundel_Mills%2C_aerial_photo_facing_south.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Arundel_Mills_Cinemark_Theater_Entrance.jpg/960px-Arundel_Mills_Cinemark_Theater_Entrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家密码博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/b/b1/Cray_YMP_M90_Ziegler_3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/0/02/Ky-3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/NCM_Sign-crop2.jpg/960px-NCM_Sign-crop2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Navajo-I.jpg/960px-Navajo-I.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/bd/STU-I.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "美国海军学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/David_Dixon_Porter_-_Mathew_Brady%27s_National_Photographic_Art_Gallery.jpg/960px-David_Dixon_Porter_-_Mathew_Brady%27s_National_Photographic_Art_Gallery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/1926_Navy_National_Championship_Team.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/98/5c_Navy_issue_1937_U.S._stamp.1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/9/9e/Albert_Abraham_Michelson2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Annapolis%2C_United_States_Naval_Academy%2C_Nimitz_Library.jpg/960px-Annapolis%2C_United_States_Naval_Academy%2C_Nimitz_Library.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "安纳波利斯老城与城市码头": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Shiplap_House_Jul_09.JPG/960px-Shiplap_House_Jul_09.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马里兰州议会大厦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Annapolis%2C_Maryland_-_view_of_Maryland_State_House_from_Francis_Street_2013.jpg/960px-Annapolis%2C_Maryland_-_view_of_Maryland_State_House_from_Francis_Street_2013.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Annapolis_Women%27s_March_12.jpg/960px-Annapolis_Women%27s_March_12.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/House_Chamber%2C_Maryland_State_House.jpg/960px-House_Chamber%2C_Maryland_State_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Independence_Hall.jpg/960px-Independence_Hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/MDSenate.jpg/960px-MDSenate.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "坎特勒河畔蟹屋": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Reid_Wiseman_%28NASA%29_Crab_Engagement_%2855532625776%29.jpg/960px-Reid_Wiseman_%28NASA%29_Crab_Engagement_%2855532625776%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Reid_Wiseman_%28NASA%29_Crab_Engagement_%2855532778114%29.jpg/960px-Reid_Wiseman_%28NASA%29_Crab_Engagement_%2855532778114%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Reid_Wiseman_%28NASA%29_Crab_Engagement_%2855531604527%29.jpg/960px-Reid_Wiseman_%28NASA%29_Crab_Engagement_%2855531604527%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Reid_Wiseman_%28NASA%29_Crab_Engagement_%2855531603517%29.jpg/960px-Reid_Wiseman_%28NASA%29_Crab_Engagement_%2855531603517%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Reid_Wiseman_%28NASA%29_Crab_Engagement_%2855532622901%29.jpg/960px-Reid_Wiseman_%28NASA%29_Crab_Engagement_%2855532622901%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "切萨皮克湾海事博物馆": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/6/62/HooperStraitLighthouse.jpg/960px-HooperStraitLighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Big_bugeye_edna_lockwood.jpg/960px-Big_bugeye_edna_lockwood.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/CBMM_Entrance.JPG/960px-CBMM_Entrance.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/SmithIslandboat.JPG/960px-SmithIslandboat.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沙点州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Sandy_Point_from_Bay_Bridge.jpg/960px-Sandy_Point_from_Bay_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大洋城木栈道": [
  "https://upload.wikimedia.org/wikipedia/commons/e/e2/Ocean_City%2C_NJ%27s_Fudge_Kitchen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Ocean_City_NJ_Boardwalk.jpg/960px-Ocean_City_NJ_Boardwalk.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Boardwalk%2C_Ocean_City%2C_N.J._LCCN91787569.jpg/960px-Boardwalk%2C_Ocean_City%2C_N.J._LCCN91787569.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Boardwalk_of_Ocean_City%2C_Maryland.jpg/960px-Boardwalk_of_Ocean_City%2C_Maryland.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/5f/Ocean_City%2C_NJ_Music_Pier_%28side%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "特林珀游乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Aladinlamp.JPG/960px-Aladinlamp.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Ocean_City_MD_Boardwalk_August_2009_2.jpg/960px-Ocean_City_MD_Boardwalk_August_2009_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Piratecove.JPG/960px-Piratecove.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Tobogantrimpers.JPG/960px-Tobogantrimpers.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿萨蒂格岛国家海岸": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/204_1965_Assateague_Save_Assateague_picture_and_signatures.jpg/960px-204_1965_Assateague_Save_Assateague_picture_and_signatures.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/269.1_1965.09.21_DBB_LBJ_Udall_Assateague_Signing.jpg/960px-269.1_1965.09.21_DBB_LBJ_Udall_Assateague_Signing.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Assateague_Island%2C_MD-04_%287001453353%29.jpg/960px-Assateague_Island%2C_MD-04_%287001453353%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Assateaguehorses.jpg/960px-Assateaguehorses.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Baltblvdassatteague.jpg/960px-Baltblvdassatteague.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "快乐罗杰游乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Ocean_City_rides_on_the_beach.JPG/960px-Ocean_City_rides_on_the_beach.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Oceancitymd_inlet.JPG/960px-Oceancitymd_inlet.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "柏林小镇": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Berlin%2C_MD.jpg/960px-Berlin%2C_MD.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Berlin%2C_Maryland_Town_Hall_2019.jpg/960px-Berlin%2C_Maryland_Town_Hall_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Berlin_Maryland_Welcome_Sign.jpg/960px-Berlin_Maryland_Welcome_Sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/SalisburySign.jpg/960px-SalisburySign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Taylor_House_2019.jpg/960px-Taylor_House_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大洋城救生站博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Ocean_City_Life_Saving_Station_MD2.jpg/960px-Ocean_City_Life_Saving_Station_MD2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Oclifecapsule.jpg/960px-Oclifecapsule.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Ocretroprizes.jpg/960px-Ocretroprizes.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Ocsands.jpg/960px-Ocsands.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗雷德里克老城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Frederick_City_Hall_Aerial.jpg/960px-Frederick_City_Hall_Aerial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Trinity_Chapel_spire_Frederick_MD1.jpg/960px-Trinity_Chapel_spire_Frederick_MD1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "安提坦国家战场": [
  "https://upload.wikimedia.org/wikipedia/commons/5/52/Antietam_-_Afternoon_Phase.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/2/2d/Antietam_-_Midday_Phase.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/1/10/Antietam_-_Morning_Phase.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Antietam_Bloody_Lane.JPG/960px-Antietam_Bloody_Lane.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/43/Antietam_Dunker_Church.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "国家内战医学博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/National_Museum_of_Civil_War_Medicine_front_doors_after_logo_change.jpg/960px-National_Museum_of_Civil_War_Medicine_front_doors_after_logo_change.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/National_Museum_of_Civil_War_Medicine_frontage.jpg/960px-National_Museum_of_Civil_War_Medicine_frontage.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/New_National_Museum_of_Civil_War_Medicine_logo_and_sign.jpg/960px-New_National_Museum_of_Civil_War_Medicine_logo_and_sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "坎宁安瀑布州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Cunningham_Falls_State_Park_-_lower_falls_-_4.JPG/960px-Cunningham_Falls_State_Park_-_lower_falls_-_4.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Cunningham_Falls_State_Park_-_view_from_the_top.jpg/960px-Cunningham_Falls_State_Park_-_view_from_the_top.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡托克廷野生动物园": [],
 "国家港首都摩天轮": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Capital_Wheel_at_National_Harbor%2C_Maryland%2C_USA.jpg/960px-Capital_Wheel_at_National_Harbor%2C_Maryland%2C_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Capital_Wheel_at_night.jpg/960px-Capital_Wheel_at_night.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Capital_Wheel_by_Day_%2815003014884%29.jpg/960px-Capital_Wheel_by_Day_%2815003014884%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "坦格尔奥特莱斯国家港": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Tanger_Outlets_rest_area_fire_wall_2022-02-27_09-30-04_1.jpg/960px-Tanger_Outlets_rest_area_fire_wall_2022-02-27_09-30-04_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Tanger_Outlets_Banana_Republic_Coach_2022-02-27_09-28-56_1.jpg/960px-Tanger_Outlets_Banana_Republic_Coach_2022-02-27_09-28-56_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Tanger_Outlets_sign_Oxon_Hill_MD-2022-02-27_08-48-25_1.jpg/960px-Tanger_Outlets_sign_Oxon_Hill_MD-2022-02-27_08-48-25_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Tanger_Outlets_Covid_sign_Oxon_Hill_MD_2022-02-26_09-06-25_1.jpg/960px-Tanger_Outlets_Covid_sign_Oxon_Hill_MD_2022-02-26_09-06-25_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "西马里兰观光铁路": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/539_Frostburg.jpg/960px-539_Frostburg.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Brush_Tunnel%2C_east_portal%2C_MP_172.1%2C_9-37_a.m.jpg/960px-Brush_Tunnel%2C_east_portal%2C_MP_172.1%2C_9-37_a.m.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/CNW1689.jpg/960px-CNW1689.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Cumberland_MD_Station_WM_Rwy_2003.jpg/960px-Cumberland_MD_Station_WM_Rwy_2003.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Cuyahoga_Valley_National_Park_%28d5f8f3b0-6d03-4981-aa4c-eb188e84a436%29.jpg/960px-Cuyahoga_Valley_National_Park_%28d5f8f3b0-6d03-4981-aa4c-eb188e84a436%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "深溪湖": [
  "https://upload.wikimedia.org/wikipedia/commons/1/15/DCL-May2008.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/DeepCreekMD.JPG/960px-DeepCreekMD.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "燕子瀑布州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Swallow_Falls_State_Park_-_Maryland_%2814798707232%29.jpg/960px-Swallow_Falls_State_Park_-_Maryland_%2814798707232%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/UpperSwallowFalls.JPG/960px-UpperSwallowFalls.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家广场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/LOC_Main_Reading_Room_Highsmith.jpg/960px-LOC_Main_Reading_Room_Highsmith.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Jefferson_Memorial_At_Dusk_1.jpg/960px-Jefferson_Memorial_At_Dusk_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/19-19-042-memorial.jpg/960px-19-19-042-memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/19_03_19_Foto_do_dia_%2847419854521%29.jpg/960px-19_03_19_Foto_do_dia_%2847419854521%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/20060327_094632_1.jpg/960px-20060327_094632_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "林肯纪念堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Concrete_pylons%2C_Lincoln_Memorial_Undercroft.jpg/960px-Concrete_pylons%2C_Lincoln_Memorial_Undercroft.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/I-have-a-dream-site_crop.jpg/960px-I-have-a-dream-site_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Lincoln_Memorial%2C_%22I_Have_a_Dream%22_50th_anniversary.jpg/960px-Lincoln_Memorial%2C_%22I_Have_a_Dream%22_50th_anniversary.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Lincoln_Memorial.jpg/960px-Lincoln_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "华盛顿纪念碑": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/America_250_Washington_Crossing_the_Delaware%2C_Washington_Monument_2026-01-01_20-02-36.jpg/960px-America_250_Washington_Crossing_the_Delaware%2C_Washington_Monument_2026-01-01_20-02-36.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Buildings_in_Washington%2C_D.C._01907_%28cropped%29_ha-ha_wall_2.JPG/960px-Buildings_in_Washington%2C_D.C._01907_%28cropped%29_ha-ha_wall_2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/George_Washington_Statue_Inside_Washington_Monument.JPG/960px-George_Washington_Statue_Inside_Washington_Monument.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Jefferson_Pier_and_Washington_Monument.jpg/960px-Jefferson_Pier_and_Washington_Monument.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/LCCN2003656330_Design_of_the_National_Washington_Monument_in_the_City_of_Washington_cropped.jpg/960px-LCCN2003656330_Design_of_the_National_Washington_Monument_in_the_City_of_Washington_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美国国会大厦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Capitol1846.jpg/960px-Capitol1846.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Capitol_at_Dusk_2.jpg/960px-Capitol_at_Dusk_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/960px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/2021_storming_of_the_United_States_Capitol_DSC09254-2_%2850820534063%29_%28retouched%29.jpg/960px-2021_storming_of_the_United_States_Capitol_DSC09254-2_%2850820534063%29_%28retouched%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/2019_State_of_the_Union_%2847006679041%29.jpg/960px-2019_State_of_the_Union_%2847006679041%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "白宫": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Latrobe_White_House_cropa2.jpg/960px-Latrobe_White_House_cropa2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/House_intended_for_the_President_Birch%27s_Views_Plate_13_%28cropped%29.jpg/960px-House_intended_for_the_President_Birch%27s_Views_Plate_13_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/1122-WAS-The_White_House.JPG/960px-1122-WAS-The_White_House.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/01/1860s_White_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Aerial_view_of_Lafayette_Park_and_Washington_Mall%2C_Washington%2C_D.C._LCCN2010630447.jpg/960px-Aerial_view_of_Lafayette_Park_and_Washington_Mall%2C_Washington%2C_D.C._LCCN2010630447.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家航空航天博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Apollo_15_Space_Suit_David_Scott.jpg/960px-Apollo_15_Space_Suit_David_Scott.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/1959_Chevrolet_Corvette_at_the_National_Air_and_Space_Museum%2C_1_February_2024.jpg/960px-1959_Chevrolet_Corvette_at_the_National_Air_and_Space_Museum%2C_1_February_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Apollo-soyuz.jpg/960px-Apollo-soyuz.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/ApolloLunarModule.JPG/960px-ApolloLunarModule.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Apollo_11_Kommandomodul_%22Columbia%22.jpg/960px-Apollo_11_Kommandomodul_%22Columbia%22.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家自然历史博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Hope_Diamond.jpg/960px-Hope_Diamond.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Baird_Auditorium%2C_SIA_2002-12145%2C_No_Rights_Restrictions.jpg/960px-Baird_Auditorium%2C_SIA_2002-12145%2C_No_Rights_Restrictions.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Deep_Time_exhibit_at_the_Smithsonian_NMNH.jpg/960px-Deep_Time_exhibit_at_the_Smithsonian_NMNH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Hall_of_Mammals_at_the_Smithsonian_National_Museum_of_Natural_History.jpg/960px-Hall_of_Mammals_at_the_Smithsonian_National_Museum_of_Natural_History.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Hall_of_Osteology_NMNH.jpg/960px-Hall_of_Osteology_NMNH.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家美国历史博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Aerial_view_of_National_Museum_of_American_History.jpg/960px-Aerial_view_of_National_Museum_of_American_History.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/George_Washington_Greenough_statue.jpg/960px-George_Washington_Greenough_statue.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/06/GunboatPhiladelphia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/John_Bull_NMAH_side.jpg/960px-John_Bull_NMAH_side.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Nat._Museum_of_American_History%2C_Washington%2C_D.C._IMG_4758.JPG/960px-Nat._Museum_of_American_History%2C_Washington%2C_D.C._IMG_4758.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家美术馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/GSskater.jpg/960px-GSskater.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/en/thumb/c/ca/Family_of_Saltimbanques.JPG/960px-Family_of_Saltimbanques.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Edouard_Manet_-_Le_Chemin_de_fer_-_Google_Art_Project.jpg/960px-Edouard_Manet_-_Le_Chemin_de_fer_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Fragonard%2C_The_Reader.jpg/960px-Fragonard%2C_The_Reader.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Edward_Savage_-_The_Washington_Family_-_Google_Art_Project.jpg/960px-Edward_Savage_-_The_Washington_Family_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家档案馆": [
  "https://upload.wikimedia.org/wikipedia/commons/5/5e/ArchivesRotunda.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Entrance_to_the_National_Archives_in_DC.jpg/960px-Entrance_to_the_National_Archives_in_DC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Guardianship_at_NARA_Fraser.jpg/960px-Guardianship_at_NARA_Fraser.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Heritage_-_sculpture.JPG/960px-Heritage_-_sculpture.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国会图书馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/LOC_Main_Reading_Room_Highsmith.jpg/960px-LOC_Main_Reading_Room_Highsmith.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Library_of_Congress%2C_Washington%2C_D.C._-_c._1902.jpg/960px-Library_of_Congress%2C_Washington%2C_D.C._-_c._1902.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Adams_Building_1938_%2831274181753%29.jpg/960px-Adams_Building_1938_%2831274181753%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Dr._Hayden_and_Ms._Lynda_Carter_in_Wonder_Women_poses.jpg/960px-Dr._Hayden_and_Ms._Lynda_Carter_in_Wonder_Women_poses.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Erotica_at_Library_of_Congress%2C_Washington_D.C._02223u_original.jpg/960px-Erotica_at_Library_of_Congress%2C_Washington_D.C._02223u_original.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美国最高法院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/1_Supreme_Court.jpg/960px-1_Supreme_Court.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/ContemplationOfJustice.JPG/960px-ContemplationOfJustice.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/CourtEqualJustice.JPG/960px-CourtEqualJustice.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Flickr_-_USCapitol_-_U.S._Supreme_Court_Building.jpg/960px-Flickr_-_USCapitol_-_U.S._Supreme_Court_Building.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/35/Inside_Supreme_Court.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "潮汐湖": [
  "https://upload.wikimedia.org/wikipedia/commons/8/80/Beauty_contest_-_Tidal_Basin_in_Washington%2C_D.C..jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Bench_in_water_due_to_flooding_Tidal_Basin_Washington_DC_2024-01-13_09-24-46.jpg/960px-Bench_in_water_due_to_flooding_Tidal_Basin_Washington_DC_2024-01-13_09-24-46.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Cherry_blossom_tidal_basin_wall_-_2013-04-09_%289985513955%29.jpg/960px-Cherry_blossom_tidal_basin_wall_-_2013-04-09_%289985513955%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/FDR_Memorial_and_Cherry_Trees.JPG/960px-FDR_Memorial_and_Cherry_Trees.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Kutz_Bridge_-_Independence_Ave_SW-_Washington_DC.jpg/960px-Kutz_Bridge_-_Independence_Ave_SW-_Washington_DC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "杰斐逊纪念堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/%22Almighty_God_as_Created_the_Mind_Free_._._.%22_at_Jefferson_Memorial.jpg/960px-%22Almighty_God_as_Created_the_Mind_Free_._._.%22_at_Jefferson_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/%22God_who_gave_us_life%22_at_Jefferson_Memorial_IMG_4728.JPG/960px-%22God_who_gave_us_life%22_at_Jefferson_Memorial_IMG_4728.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/%22I_Am_Not_an_Advocate_for_Frequent_Changes_._._.%22_at_Jefferson_Memorial.jpg/960px-%22I_Am_Not_an_Advocate_for_Frequent_Changes_._._.%22_at_Jefferson_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/%22We_Hold_These_Truths%22_at_Jefferson_Memorial_IMG_4729.JPG/960px-%22We_Hold_These_Truths%22_at_Jefferson_Memorial_IMG_4729.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Clouds_over_the_Jefferson_Memorial_and_the_Tidal_Basin%2C_March_2016.jpg/960px-Clouds_over_the_Jefferson_Memorial_and_the_Tidal_Basin%2C_March_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "二战纪念碑": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/%22The_Price_of_Freedom%22%2C_Wash.%2C_D.C._IMG_4651.JPG/960px-%22The_Price_of_Freedom%22%2C_Wash.%2C_D.C._IMG_4651.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Aerial_view_of_National_World_War_II_Memorial.jpg/960px-Aerial_view_of_National_World_War_II_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Atlantic_Arch_WWII_Mem.jpg/960px-Atlantic_Arch_WWII_Mem.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Freedom_Wall_WWII_Memorial_2.jpg/960px-Freedom_Wall_WWII_Memorial_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Kilroy_Was_Here_-_Washington_DC_WWII_Memorial.jpg/960px-Kilroy_Was_Here_-_Washington_DC_WWII_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "越战纪念碑": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/DIG13866-004.jpg/960px-DIG13866-004.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Main_Navy_Building_and_Munitions_Building_on_the_Washington_National_Mall%2C_1918.jpg/960px-Main_Navy_Building_and_Munitions_Building_on_the_Washington_National_Mall%2C_1918.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Names_of_Vietnam_Veterans.jpg/960px-Names_of_Vietnam_Veterans.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/USA-Vietnam_Veterans_Memorial0.JPG/960px-USA-Vietnam_Veterans_Memorial0.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/US_Navy_061117-N-5307M-113_John_Nugent%2C_Vietnam_veteran%2C_plays_the_bagpipes_as_a_part_of_the_opening_ceremony_at_the_Dignity_Memorial_Vietnam_Wall_at_Mt._Trashmore_Park.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "朝鲜战争纪念碑": [
  "https://upload.wikimedia.org/wikipedia/en/9/91/Korean_War_Veterans_Memorial_Stamp_Unveiling_Reduced_Resolution.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Aerial_view_of_Korean_War_Veterans_Memorial.jpg/960px-Aerial_view_of_Korean_War_Veterans_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Korean_War_Veterans_Memorial_Pool_of_Remembrance%2C_July_2017_01.jpg/960px-Korean_War_Veterans_Memorial_Pool_of_Remembrance%2C_July_2017_01.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马丁·路德·金纪念碑": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f5/Martin_Luther_King%2C_Jr._Memorial_Bookstore.jpg/960px-Martin_Luther_King%2C_Jr._Memorial_Bookstore.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Martin_Luther_King_Jr_National_Historic_Site_%2836233249121%29.jpg/960px-Martin_Luther_King_Jr_National_Historic_Site_%2836233249121%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/20111016-MLK_Memorial_dedication_hats.jpg/960px-20111016-MLK_Memorial_dedication_hats.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/20111016_Sheryl_Crow_and_Stevie_Wonder_at_the_MLK_Memorial_dedication_concert.jpg/960px-20111016_Sheryl_Crow_and_Stevie_Wonder_at_the_MLK_Memorial_dedication_concert.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b9/Aretha-Franklin-MLKJR-Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "罗斯福纪念园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Aerial_view_of_the_Franklin_Delano_Roosevelt_Memorial%2C_15635v.jpg/960px-Aerial_view_of_the_Franklin_Delano_Roosevelt_Memorial%2C_15635v.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Eleanor_Roosevelt_statue_Washington%2C_DC.jpg/960px-Eleanor_Roosevelt_statue_Washington%2C_DC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Franklin_Delano_Roosevelt_Memorial_%283112ff9c-aa33-4290-8656-ed90bb805bf2%29.jpg/960px-Franklin_Delano_Roosevelt_Memorial_%283112ff9c-aa33-4290-8656-ed90bb805bf2%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Franklin_Delano_Roosevelt_Memorial_04256v.jpg/960px-Franklin_Delano_Roosevelt_Memorial_04256v.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Franklin_Delano_Roosevelt_Memorial_Four_Freedoms.JPG/960px-Franklin_Delano_Roosevelt_Memorial_Four_Freedoms.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "爱因斯坦纪念像": [
  "https://upload.wikimedia.org/wikipedia/en/c/c8/Einstein_Memorial_side_view.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/AlbertEinsteinStatue-InIsraelAcademyOfSciencesAndHumanities-ByRobertBerks.JPG/960px-AlbertEinsteinStatue-InIsraelAcademyOfSciencesAndHumanities-ByRobertBerks.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家非裔美国人历史文化博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Benjamin_Banneker_statue_at_the_National_Museum_of_African_American_History_and_Culture.jpg/960px-Benjamin_Banneker_statue_at_the_National_Museum_of_African_American_History_and_Culture.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Construction_-_National_Museum_of_African_American_History_and_Culture_-_Washington_DC.jpg/960px-Construction_-_National_Museum_of_African_American_History_and_Culture_-_Washington_DC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Construction_of_the_National_Museum_of_African_American_History_and_Culture.JPG/960px-Construction_of_the_National_Museum_of_African_American_History_and_Culture.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Interior_of_the_National_Museum_of_African_American_History_and_Culture_%28NMAAHC%29_looking_south.jpg/960px-Interior_of_the_National_Museum_of_African_American_History_and_Culture_%28NMAAHC%29_looking_south.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/bc/Johnlewis.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "美国大屠杀纪念博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/15_23_0221_USHMM.jpg/960px-15_23_0221_USHMM.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/15_23_0224_USHMM.jpg/960px-15_23_0224_USHMM.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Arbeit_Macht_Frei_at_Holocaust_Memorial_Museum.jpg/960px-Arbeit_Macht_Frei_at_Holocaust_Memorial_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/34/HallOfRemembrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/HolocaustMuseumPlaque.jpg/960px-HolocaustMuseumPlaque.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国际间谍博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/2019_International_Spy_Museum_03.jpg/960px-2019_International_Spy_Museum_03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Spy_museum_night.jpg/960px-Spy_museum_night.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "史密森尼城堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Smithsonian_Building_NR.jpg/960px-Smithsonian_Building_NR.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/12072012_Smithsonian_Building_02.jpg/960px-12072012_Smithsonian_Building_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Arts_and_Industries_Building_Across_the_Parterre.jpg/960px-Arts_and_Industries_Building_Across_the_Parterre.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/East_entrance_-_Smithsonian_Institution_Building.JPG/960px-East_entrance_-_Smithsonian_Institution_Building.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/JosephHenry-SmithsonianCastle-20050517.jpg/960px-JosephHenry-SmithsonianCastle-20050517.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国立亚洲艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/First_Lady_Melania_Trump_and_First_Lady_Peng_Liyuan_tour_the_Smithsonian_National_Museum_of_Asian_Art_in_Washington%2C_D.C._%28F20260924AH-5770%29.jpg/960px-First_Lady_Melania_Trump_and_First_Lady_Peng_Liyuan_tour_the_Smithsonian_National_Museum_of_Asian_Art_in_Washington%2C_D.C._%28F20260924AH-5770%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/13/NMAA_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "赫希洪博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Cards_for_Hirshhorn_Wish_Tree.JPG/960px-Cards_for_Hirshhorn_Wish_Tree.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Hirshhorn_Museum_%2833515896074%29.jpg/960px-Hirshhorn_Museum_%2833515896074%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Hirshhorn_Museum_%2833515897644%29.jpg/960px-Hirshhorn_Museum_%2833515897644%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Hirshhorn_Museum_%2853830787787%29.jpg/960px-Hirshhorn_Museum_%2853830787787%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d3/Hirshhorn_Museum_%28basement_gallery%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "国家美洲印第安人博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/1300s_Ancestral_Hopi_bowl_anagoria_IMG_5595.JPG/960px-1300s_Ancestral_Hopi_bowl_anagoria_IMG_5595.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Lucy_Telles_basket.jpg/960px-Lucy_Telles_basket.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/NNAVM_at_NMAI.jpg/960px-NNAVM_at_NMAI.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/11/Nashville_I_style_gorget_Castalian_Springs_Mound_Site_HRoe_2012.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/National_Museum_of_the_American_Indian%2C_New_York_11.jpg/960px-National_Museum_of_the_American_Indian%2C_New_York_11.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美国国家植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2017_United_States_Botanic_Garden.jpg/960px-2017_United_States_Botanic_Garden.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/AOC_Gardener_for_the_U.S._Botanic_Garden_%288358656742%29.jpg/960px-AOC_Gardener_for_the_U.S._Botanic_Garden_%288358656742%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Exterior_of_Botanical_Gardens%2C_Washington%2C_D.C._LCCN94505276.jpg/960px-Exterior_of_Botanical_Gardens%2C_Washington%2C_D.C._LCCN94505276.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Flickr_-_USCapitol_-_Bartholdi_Park.jpg/960px-Flickr_-_USCapitol_-_Bartholdi_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Orchid_Symphony_exhibit_at_the_U.S._Botanic_Garden_%2812750092225%29.jpg/960px-Orchid_Symphony_exhibit_at_the_U.S._Botanic_Garden_%2812750092225%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家肖像馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Joseph_Siffrein_Duplessis_-_Benjamin_Franklin_-_Google_Art_Project.jpg/960px-Joseph_Siffrein_Duplessis_-_Benjamin_Franklin_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/AWMellon.jpg/960px-AWMellon.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d6/Frederick_Douglass_ambrotype_%281856%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Gibbs-Coolidge_Collection_-_1817_to_1821_-_by_Gilbert_Stuart_-_National_Gallery_of_Art%2C_Washington_DC.jpg/960px-Gibbs-Coolidge_Collection_-_1817_to_1821_-_by_Gilbert_Stuart_-_National_Gallery_of_Art%2C_Washington_DC.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Gilbert_Stuart_-_George_Washington_%28Lansdowne_Portrait%29_-_Google_Art_Project.jpg/960px-Gilbert_Stuart_-_George_Washington_%28Lansdowne_Portrait%29_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "福特剧院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Lincoln_assassination_slide_c1900_-_Restoration.jpg/960px-Lincoln_assassination_slide_c1900_-_Restoration.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Ford%27s_Theatre_-_2026_%2855266858418%29.jpg/960px-Ford%27s_Theatre_-_2026_%2855266858418%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Ford%27s_Theatre_interior%2C_Washington%2C_D.C.jpg/960px-Ford%27s_Theatre_interior%2C_Washington%2C_D.C.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Fords_Theatre_1865.jpg/960px-Fords_Theatre_1865.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "旧邮局钟楼": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/2017.04.15_-TaxMarch_Washington%2C_DC_USA_02406_%2833675034290%29.jpg/960px-2017.04.15_-TaxMarch_Washington%2C_DC_USA_02406_%2833675034290%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Bells_of_Congress_2.jpg/960px-Bells_of_Congress_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Ben_Franklin_statue_at_Old_Post_Office_%2850063803458%29.jpg/960px-Ben_Franklin_statue_at_Old_Post_Office_%2850063803458%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/D.C._Wash._Old_Post_Office_bldg._view_from_across_Pa._Ave._LCCN2007683026.jpg/960px-D.C._Wash._Old_Post_Office_bldg._view_from_across_Pa._Ave._LCCN2007683026.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/0/0c/Eleanorholmesnorton.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "国家儿童博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/National_Children%27s_Museum_%2853840477805%29.jpg/960px-National_Children%27s_Museum_%2853840477805%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家建筑博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/2019_National_Building_Museum.jpg/960px-2019_National_Building_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/FOBA2008_Table.JPG/960px-FOBA2008_Table.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Green_Community_Gallery.jpg/960px-Green_Community_Gallery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Honor_Award_10_Great_Hall.jpg/960px-Honor_Award_10_Great_Hall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家邮政博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Air_mail_plane_at_National_Postal_Museum_IMG_4373.JPG/960px-Air_mail_plane_at_National_Postal_Museum_IMG_4373.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Dead_letter_exhibit%2C_National_Postal_Museum_IMG_4367.JPG/960px-Dead_letter_exhibit%2C_National_Postal_Museum_IMG_4367.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/John_Lennon%27s_stamp_collection.jpg/960px-John_Lennon%27s_stamp_collection.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/National_Postal_Museum_%2855266859203%29.jpg/960px-National_Postal_Museum_%2855266859203%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/National_Postal_Museum_opening_sign_IMG_4356.JPG/960px-National_Postal_Museum_opening_sign_IMG_4356.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "联合车站": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/17-08-islcanus-RalfR-DSC_4757-PANORAMA.jpg/960px-17-08-islcanus-RalfR-DSC_4757-PANORAMA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/1944-02-15_USO_Lounge_Pennsylvania_Station_Trenton_NJ%2C_USO_Lounge_Pennsylviania_Station_Wilmington%2C_Del%2C_USO_Lounge_Pennsylvania_Station_Baltimore%2C_Once_the_Presidential_Suite_now_USO_Lounge_Union_Station_Washington_A.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/20161114_42_Washington_Union_Station_%2843546484505%29.jpg/960px-20161114_42_Washington_Union_Station_%2843546484505%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/80/22._INTERIOR%2C_TRAIN_CONCOURSE%2C_FROM_WEST_-_Union_Station030031pv.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/3._SOUTH_FRONT%2C_MAIN_ENTRANCE_PAVILION%2C_ELEVATION_1968_-_Union_Station_030012pv.jpg/960px-3._SOUTH_FRONT%2C_MAIN_ENTRANCE_PAVILION%2C_ELEVATION_1968_-_Union_Station_030012pv.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "华盛顿国家动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Wapiti_from_Wagon_Trails.jpg/960px-Wapiti_from_Wagon_Trails.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Asian_Elephant%2C_United_States_imported_from_iNaturalist_photo_448828825.jpg/960px-Asian_Elephant%2C_United_States_imported_from_iNaturalist_photo_448828825.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Bao_Li.jpg/960px-Bao_Li.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Bison_at_the_zoo.jpg/960px-Bison_at_the_zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Black-crowned_night_heron_-_Smithsonian_National_Zoological_Park_%284856741214%29.jpg/960px-Black-crowned_night_heron_-_Smithsonian_National_Zoological_Park_%284856741214%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "华盛顿国家大教堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/National_Cathedral_Sanctuary_Panorama.jpg/960px-National_Cathedral_Sanctuary_Panorama.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/58/Alfred_Harding_tomb_07_-_Resurrection_Chapel_-_National_Cathedral_-_DC.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Buttresses_The_Washington_National_Cathedral.jpg/960px-Buttresses_The_Washington_National_Cathedral.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/CATHEDRAL_OF_STS._PETER_AND_PAUL._WASHINGTON_NATIONAL_CATHEDRAL._FOR_PARISH_CHURCH._ST._ALBAN%27S._SPANISH_WAR_MEMORIAL_SERVICES_AT_PEACE_CROSS_LCCN2016864636.jpg/960px-CATHEDRAL_OF_STS._PETER_AND_PAUL._WASHINGTON_NATIONAL_CATHEDRAL._FOR_PARISH_CHURCH._ST._ALBAN%27S._SPANISH_WAR_MEMORIAL_SERVICES_AT_PEACE_CROSS_LCCN2016864636.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Canterbury_Pulpit_-_Washington_National_Cathedral.jpg/960px-Canterbury_Pulpit_-_Washington_National_Cathedral.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "乔治城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/C%26O_Canal_-_Georgetown.jpg/960px-C%26O_Canal_-_Georgetown.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Chesapeake_and_Ohio_Canal_Georgetown_%28cropped%29.jpg/960px-Chesapeake_and_Ohio_Canal_Georgetown_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2c/Dahlgren_quad_in_winter.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/0/0b/Exorcist_Stairs.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Francis_Scott_Key_bridge.jpg/960px-Francis_Scott_Key_bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "乔治城大学": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/d/da/SCSJPG.jpeg/960px-SCSJPG.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/046CupolaSPietro.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Dahlgren_Chapel_of_the_Sacred_Heart_Georgetown_University.jpg/960px-Dahlgren_Chapel_of_the_Sacred_Heart_Georgetown_University.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Entrance_to_Georgetown_University_in_Education_City.jpg/960px-Entrance_to_Georgetown_University_in_Education_City.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Georgetown_1861.jpg/960px-Georgetown_1861.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "敦巴顿橡树园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Art_installation_in_Dumbarton_Oaks_Gardens%2C_USA.jpg/960px-Art_installation_in_Dumbarton_Oaks_Gardens%2C_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Dumbarton_Oaks%2C_1938_%285242083999%29.jpg/960px-Dumbarton_Oaks%2C_1938_%285242083999%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Dumbarton_Oaks.JPG/960px-Dumbarton_Oaks.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Dumbarton_Oaks_-_fountain.jpg/960px-Dumbarton_Oaks_-_fountain.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Dumbarton_Oaks_-_house_photo_with_snow.jpg/960px-Dumbarton_Oaks_-_house_photo_with_snow.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "波托马克河水上巴士": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/The_Wharf_2019.jpg/960px-The_Wharf_2019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Study_shows_benefits_of_water_taxi_service_131028-N-WY366-001.jpg/960px-Study_shows_benefits_of_water_taxi_service_131028-N-WY366-001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Frederick_Douglass_Bridge_2019.jpg/960px-Frederick_Douglass_Bridge_2019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Francis_Case_Bridge_2019.jpg/960px-Francis_Case_Bridge_2019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Anacostia_Helicoper_Facility_2019.jpg/960px-Anacostia_Helicoper_Facility_2019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "肯尼迪艺术中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Aerial_view_of_The_Reach_at_the_Kennedy_Center%2C_July_2024.jpg/960px-Aerial_view_of_The_Reach_at_the_Kennedy_Center%2C_July_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Gala_opening_of_J.F.K._Performing_Arts_Center_%28Presidential_box_-_Kennedy_family%2C_including_Rose_Kennedy%29_%28cropped1%29.jpg/960px-Gala_opening_of_J.F.K._Performing_Arts_Center_%28Presidential_box_-_Kennedy_family%2C_including_Rose_Kennedy%29_%28cropped1%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/John_F._Kennedy_Center%2C_interior_000_0017.jpg/960px-John_F._Kennedy_Center%2C_interior_000_0017.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/KennedyCenterFromAir2.JPG/960px-KennedyCenterFromAir2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Kennedy_Center_%2846399777861%29.jpg/960px-Kennedy_Center_%2846399777861%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "华盛顿码头区与鱼市": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/HoffmanWHARFPhase1-20.jpg/960px-HoffmanWHARFPhase1-20.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/HoffmanWHARFpreConstruction.jpg/960px-HoffmanWHARFpreConstruction.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/TheWHARF-PhaseI.jpg/960px-TheWHARF-PhaseI.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/TheWHARF-PhaseII-2.jpg/960px-TheWHARF-PhaseII-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/TheWHARFPhaseII-3.jpg/960px-TheWHARFPhaseII-3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "东方市场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Eastern_Market_-_facade.JPG/960px-Eastern_Market_-_facade.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Eastern_Market_-_interior.JPG/960px-Eastern_Market_-_interior.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/6/62/Eastern_Market_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Eastern_Market_Fire%2C_4.30.07.jpg/960px-Eastern_Market_Fire%2C_4.30.07.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Eastern_Market_plaque.jpg/960px-Eastern_Market_plaque.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "本氏辣酱碗": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/2020.03.19_DC_People_and_Places%2C_Washington%2C_DC_USA_079_30015_%2849679688267%29.jpg/960px-2020.03.19_DC_People_and_Places%2C_Washington%2C_DC_USA_079_30015_%2849679688267%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Ben%27s_Chili_Bowl.jpg/960px-Ben%27s_Chili_Bowl.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2c/Bush_mural_-_ben%27s_chili_bowl_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Chili_half_smoke_Bens.jpg/960px-Chili_half_smoke_Bens.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Grill_at_Ben%27s_Chili_Bowl.jpg/960px-Grill_at_Ben%27s_Chili_Bowl.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国民球场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Aerial_view_of_Nationals_Park.jpg/960px-Aerial_view_of_Nationals_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/NationalsParkCaptiol.JPG/960px-NationalsParkCaptiol.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Nationals_Panorama_vs._Cubs.JPG/960px-Nationals_Panorama_vs._Cubs.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Nationals_Park_8.16.19_-_7.jpg/960px-Nationals_Park_8.16.19_-_7.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Nationals_Park_Opening_Night.jpg/960px-Nationals_Park_Opening_Night.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美国国家树木园": [
  "https://upload.wikimedia.org/wikipedia/en/0/0f/Split_Ritual.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Koi_feeding%2C_National_Arboretum.jpg/960px-Koi_feeding%2C_National_Arboretum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Administration_Building%2C_United_States_National_Arboretum.jpg/960px-Administration_Building%2C_United_States_National_Arboretum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Azalea_garden_at_the_National_Arboretum.jpg/960px-Azalea_garden_at_the_National_Arboretum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Bletilla_striata_%283576917675%29.jpg/960px-Bletilla_striata_%283576917675%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "杜邦环岛与使馆区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/1609_and_1611_Connecticut_Avenue_NW.jpg/960px-1609_and_1611_Connecticut_Avenue_NW.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/1700_block_of_T_Street%2C_N.W..jpg/960px-1700_block_of_T_Street%2C_N.W..jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/1721_-_1725_19th_Street%2C_N.W..JPG/960px-1721_-_1725_19th_Street%2C_N.W..JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/2000_block_of_N_Street%2C_NW.JPG/960px-2000_block_of_N_Street%2C_NW.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Brookings_Institute_DC_2007.jpg/960px-Brookings_Institute_DC_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "华盛顿唐人街牌楼": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Chinatown%2C_Washington%2C_United_States_%28Unsplash_W_NJEJY1maI%29.jpg/960px-Chinatown%2C_Washington%2C_United_States_%28Unsplash_W_NJEJY1maI%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Friendship_Archway_Washington%2C_D.C.jpg/960px-Friendship_Archway_Washington%2C_D.C.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "阿灵顿国家公墓": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/6707-MilitaryFuneralProcession-ArlingtonlCemetery.jpg/960px-6707-MilitaryFuneralProcession-ArlingtonlCemetery.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/ArlNatCemColum-3181-012122.jpg/960px-ArlNatCemColum-3181-012122.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/ArlNatCemWomensMilitary-082613.jpg/960px-ArlNatCemWomensMilitary-082613.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/ArlingtonNatCemetery-3178-012122.jpg/960px-ArlingtonNatCemetery-3178-012122.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/33/Arlington_Amphitheater_1922_U.S._stamp.1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "硫磺岛纪念碑": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Raising_the_Flag_on_Iwo_Jima%2C_larger_-_edit1.jpg/960px-Raising_the_Flag_on_Iwo_Jima%2C_larger_-_edit1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/2018-10-31_15_25_21_The_west_side_of_the_Marine_Corps_War_Memorial_in_Arlington_County%2C_Virginia.jpg/960px-2018-10-31_15_25_21_The_west_side_of_the_Marine_Corps_War_Memorial_in_Arlington_County%2C_Virginia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/De_Weldon_and_sculpture%2C_circa_1954_%287301626550%29.jpg/960px-De_Weldon_and_sculpture%2C_circa_1954_%287301626550%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/c1/Hrliwo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Iwo_Jima_Memorial_Statue%2C_USS_Intrepid%2C_New_York_City._%28727855908%29.jpg/960px-Iwo_Jima_Memorial_Statue%2C_USS_Intrepid%2C_New_York_City._%28727855908%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "五角大楼911纪念园": [
  "https://upload.wikimedia.org/wikipedia/commons/d/d3/9-11_Heroes_Memorial_Highway.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Construction-Pentagon_Memorial-2006.jpg/960px-Construction-Pentagon_Memorial-2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Defense.gov_News_Photo_030303-D-0000M-001.jpg/960px-Defense.gov_News_Photo_030303-D-0000M-001.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Defense.gov_News_Photo_030303-D-2987S-028.jpg/960px-Defense.gov_News_Photo_030303-D-2987S-028.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Indoor_pentagon_memorial.jpg/960px-Indoor_pentagon_memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "美国空军纪念碑": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/AirForceMemorial-NE.jpg/960px-AirForceMemorial-NE.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/AirForceMemorial2.jpg/960px-AirForceMemorial2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/AirForceMemorial3.jpg/960px-AirForceMemorial3.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Bomb_burst_at_USAF_Memorial_dedication.jpg/960px-Bomb_burst_at_USAF_Memorial_dedication.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/United_States_Air_Force_Memorial_-_February_2022_-_5.jpg/960px-United_States_Air_Force_Memorial_-_February_2022_-_5.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "格雷夫利角公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/DCA_VIEW.jpg/960px-DCA_VIEW.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/MountVernonTrail_GravellyPoint.jpg/960px-MountVernonTrail_GravellyPoint.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "亚历山大老城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Gilbert_Stuart_Williamstown_Portrait_of_George_Washington.jpg/960px-Gilbert_Stuart_Williamstown_Portrait_of_George_Washington.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/2021_Gadsby%27s_Tavern%2C_134_and_138_North_Royal_Street_at_Cameron%2C_Alexandria.jpg/960px-2021_Gadsby%27s_Tavern%2C_134_and_138_North_Royal_Street_at_Cameron%2C_Alexandria.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/2021_George_Washington_Masonic_National_Memorial.jpg/960px-2021_George_Washington_Masonic_National_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/b2/Alexandria_-_Carlyle_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Alexandria_City_Hall_-_south_fa%C3%A7ade.jpg/960px-Alexandria_City_Hall_-_south_fa%C3%A7ade.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "乔治·华盛顿共济会纪念堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Front_View_of_George_Washington_Masonic_National_Memorial.jpg/960px-Front_View_of_George_Washington_Masonic_National_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Cryptic_Room_Mural.jpg/960px-Cryptic_Room_Mural.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/G._Washington_Masonic_National_Memorial_IMG_4719.JPG/960px-G._Washington_Masonic_National_Memorial_IMG_4719.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/GeorgeWashingtonMasonic.jpg/960px-GeorgeWashingtonMasonic.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/GeorgeWashingtonMasonic2.jpg/960px-GeorgeWashingtonMasonic2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗农山庄": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/DAR_group_at_Mt._Vernon_LCCN2016892236.jpg/960px-DAR_group_at_Mt._Vernon_LCCN2016892236.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/GW_Gardens.jpg/960px-GW_Gardens.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/39/George_Washington%27s_Distillery.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Gwash_map02.jpg/960px-Gwash_map02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "乌德瓦-哈齐中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/STS-133_Space_Shuttle_Discovery_after_undocking_3_%28cropped%29.jpg/960px-STS-133_Space_Shuttle_Discovery_after_undocking_3_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Concorde_F-BVFA.JPG/960px-Concorde_F-BVFA.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Dash80_large.jpg/960px-Dash80_large.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/DiscoveryUdvarHazy.jpg/960px-DiscoveryUdvarHazy.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Enola_gay_20040710_170220_1.4.jpg/960px-Enola_gay_20040710_170220_1.4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大瀑布公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Falls_timelapse.jpg/960px-Falls_timelapse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Floodgreatfallspark.jpeg/960px-Floodgreatfallspark.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Great_Falls_National_Park_-_cayaker.jpg/960px-Great_Falls_National_Park_-_cayaker.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Great_Falls_National_Park_-_climber.jpg/960px-Great_Falls_National_Park_-_climber.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9f/Great_falls_picture.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "利斯堡名品奥特莱斯": [],
 "波托马克米尔斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/PotomacMillsFoodCourt.jpg/960px-PotomacMillsFoodCourt.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/PotomacMillsInterior2.jpg/960px-PotomacMillsInterior2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Potomac_Mills.JPG/960px-Potomac_Mills.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Potomac_Mills_-_Build-A-Bear_Workshop.jpg/960px-Potomac_Mills_-_Build-A-Bear_Workshop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Potomac_Mills_-_Costco.jpg/960px-Potomac_Mills_-_Costco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "马纳萨斯国家战场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Cannon_at_Manassas%2C_VA%2C_Battlefield_IMG_4322.JPG/960px-Cannon_at_Manassas%2C_VA%2C_Battlefield_IMG_4322.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Fence_at_Manassas_Battlefield%2C_VA_IMG_4330.JPG/960px-Fence_at_Manassas_Battlefield%2C_VA_IMG_4330.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Manassas%2C_VA%2C_Visitor_Center_entrance_IMG_4327.JPG/960px-Manassas%2C_VA%2C_Visitor_Center_entrance_IMG_4327.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国家海军陆战队博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/IwoJimaFlag.jpg/960px-IwoJimaFlag.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/de/Museum_of_the_marines_corps.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/5/5e/NMMC_construction_06Aprpic4.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/NationalMuseumMarineCorps.jpg/960px-NationalMuseumMarineCorps.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/NationalMuseumMarineCorps2.jpg/960px-NationalMuseumMarineCorps2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗雷德里克斯堡老城": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/2019-06-24_11_22_41_View_south_along_Interstate_95_and_U.S._Route_17_from_the_overpass_for_Fall_Hill_Avenue_in_Fredericksburg%2C_Virginia.jpg/960px-2019-06-24_11_22_41_View_south_along_Interstate_95_and_U.S._Route_17_from_the_overpass_for_Fall_Hill_Avenue_in_Fredericksburg%2C_Virginia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Civil-war-035.jpg/960px-Civil-war-035.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Fredericksburg1862_%28cropped%29.jpg/960px-Fredericksburg1862_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Fredericksburg_City_Hall_2017.jpg/960px-Fredericksburg_City_Hall_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/HistoricDowntownFredericksburgVA.jpg/960px-HistoricDowntownFredericksburgVA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "谢南多厄国家公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Birthday_Wishes_for_Shenandoah_National_Park.jpg/960px-Birthday_Wishes_for_Shenandoah_National_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Early_Fall_at_Dark_Hollow_Falls_%2822028259442%29.jpg/960px-Early_Fall_at_Dark_Hollow_Falls_%2822028259442%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Hawksbill_Mountain_view_6.jpg/960px-Hawksbill_Mountain_view_6.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Jones_run_falls_20050520_152218_1.jpg/960px-Jones_run_falls_20050520_152218_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Juvenile_American_black_bear_at_Old_Rag_mountain.jpg/960px-Juvenile_American_black_bear_at_Old_Rag_mountain.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卢雷溶洞": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Fried_Eggs_-_Luray_Caverns.JPG/960px-Fried_Eggs_-_Luray_Caverns.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d4/Luray.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/a/af/LurayCavernsPlaque.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Luray_Caverns_Sign_for_veterans_memorial.jpg/960px-Luray_Caverns_Sign_for_veterans_memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Luray_cavern_stalactites_and_stalagmites.jpg/960px-Luray_cavern_stalactites_and_stalagmites.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "大草甸": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Big_Meadows_Woods.jpg/960px-Big_Meadows_Woods.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Big_Meadows_lodge.jpg/960px-Big_Meadows_lodge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Bigmeadow.jpg/960px-Bigmeadow.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/HistoricPlacesNationalRegisterPlaque.JPG/960px-HistoricPlacesNationalRegisterPlaque.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "林伯洛斯特步道": [
  "https://upload.wikimedia.org/wikipedia/commons/5/53/Limberlost_Trail_%282%29_%2851434946840%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/1/1c/Limberlost_Trail_%283%29_%2851434946820%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Horseback_Riding_on_Limberlost_Trail_%2851832760724%29.jpg/960px-Horseback_Riding_on_Limberlost_Trail_%2851832760724%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Limberlost_Trail_%289599984310%29.jpg/960px-Limberlost_Trail_%289599984310%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Limberlost_trail_%2854003406042%29.jpg/960px-Limberlost_trail_%2854003406042%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "石人峰": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/2018-04-28_12_46_43_Panoramic_view_south%2C_west_and_north_from_the_cliffs_just_northwest_of_the_summit_of_Stony_Man_Mountain_in_Page_County%2C_within_Shenandoah_National_Park%2C_Virginia.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Stony_Man_Mountain_from_Hawksbill_-_panoramio.jpg/960px-Stony_Man_Mountain_from_Hawksbill_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "黑暗谷瀑布": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Dark_Hollow_Falls_I.jpg/960px-Dark_Hollow_Falls_I.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Huka_Falls.jpg/960px-Huka_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Trail_to_Dark_Hollow_Falls_I.jpg/960px-Trail_to_Dark_Hollow_Falls_I.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Trail_to_Dark_Hollow_Falls_II.jpg/960px-Trail_to_Dark_Hollow_Falls_II.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Trail_to_Dark_Hollow_Falls_III.jpg/960px-Trail_to_Dark_Hollow_Falls_III.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "鹰嘴峰": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/2018-04-28_13_44_08_Full_360-degree_panorama_from_the_summit_of_Hawksbill_Mountain_on_the_border_of_Page_County_and_Madison_County%2C_within_Shenandoah_National_Park%2C_Virginia.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Appalachian_Trail_Blaze_En_Route_to_Hawksbill_Summit.jpg/960px-Appalachian_Trail_Blaze_En_Route_to_Hawksbill_Summit.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Byrd%27s_Nest_Shelter_No._2.jpg/960px-Byrd%27s_Nest_Shelter_No._2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Hawksbill_crop.jpg/960px-Hawksbill_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "老破山": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/141208-JLT_8463.jpg/960px-141208-JLT_8463.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/2017-06-21_15_55_26_Full_360-degree_panoramic_view_from_the_summit_of_Old_Rag_Mountain_within_Shenandoah_National_Park%2C_in_Madison_County%2C_Virginia.jpg/960px-2017-06-21_15_55_26_Full_360-degree_panoramic_view_from_the_summit_of_Old_Rag_Mountain_within_Shenandoah_National_Park%2C_in_Madison_County%2C_Virginia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Byrd%27s_Nest_Shelter_En_Route_to_Old_Rag_Summit.jpg/960px-Byrd%27s_Nest_Shelter_En_Route_to_Old_Rag_Summit.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Old_Rag_from_Skyline_Drive_VA1.jpg/960px-Old_Rag_from_Skyline_Drive_VA1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/42/Old_rag_rocks.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "谢南多厄溶洞": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Caverns.JPG/960px-Caverns.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蒙蒂塞洛": [
  "https://upload.wikimedia.org/wikipedia/commons/c/cc/1994_Thomas_Jefferson_250th_Anniversary_Silver_Dollar_Reverse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Blake_Center_for_Faith_and_Freedom_02.jpg/960px-Blake_Center_for_Faith_and_Freedom_02.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Chiswick_House_from_SE.jpg/960px-Chiswick_House_from_SE.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/H%C3%B4tel_de_Salm%2C_Paris_May_2014.jpg/960px-H%C3%B4tel_de_Salm%2C_Paris_May_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/30/Jefferson_fish_pond_at_Monticello.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "弗吉尼亚大学": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Alderman_1920.jpg/960px-Alderman_1920.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/54/Alexis_Ohanian_-_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Antonin_Scalia_official_SCOTUS_portrait.jpg/960px-Antonin_Scalia_official_SCOTUS_portrait.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Carl_Van_Vechten_-_William_Faulkner_%28greyscale_and_cropped%29.jpg/960px-Carl_Van_Vechten_-_William_Faulkner_%28greyscale_and_cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Francis_S._Collins%2C_M.D.%2C_Ph.D.%2C_Director%2C_National_Institutes_of_Health_%2820461037485%29.jpg/960px-Francis_S._Collins%2C_M.D.%2C_Ph.D.%2C_Director%2C_National_Institutes_of_Health_%2820461037485%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "夏洛茨维尔步行街": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/2008-0830-Charlottesville-DowntownMall.jpg/960px-2008-0830-Charlottesville-DowntownMall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Cvillepavillion.jpg/960px-Cvillepavillion.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "卡特山果园": [],
 "米奇酒馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/100_1078.jpg/960px-100_1078.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/1784_Pub%2C_Michie_Tavern.jpg/960px-1784_Pub%2C_Michie_Tavern.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/3b/Michie_Tavern_General_Store_Candy.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Michie_Tavern_by_Frances_Benjamin_Johnston_1933.jpg/960px-Michie_Tavern_by_Frances_Benjamin_Johnston_1933.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Mitchietavern.jpg/960px-Mitchietavern.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "蒙彼利埃庄园": [
  "https://upload.wikimedia.org/wikipedia/en/5/5e/Hunt_Races.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/4/4e/1999_Dolley_Madison_Dollar_Reverse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Gardens_at_Madison%27s_Montpelier%2C_Orange%2C_VA_IMG_4290.JPG/960px-Gardens_at_Madison%27s_Montpelier%2C_Orange%2C_VA_IMG_4290.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/James_Madison%27s_Montpelier_June_2018_front_exterior.jpg/960px-James_Madison%27s_Montpelier_June_2018_front_exterior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/James_Madison_Portrait_1816_%283x4_cropped%29.jpg/960px-James_Madison_Portrait_1816_%283x4_cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗吉尼亚美术馆": [
  "https://upload.wikimedia.org/wikipedia/commons/7/75/Poussin_-_1656_-_Achilles_on_Skyros.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/%27The_Sketchers%27%2C_oil_on_canvas_painting_by_John_Singer_Sargent%2C_1914%2C_Virginia_Museum_of_Fine_Arts.jpg/960px-%27The_Sketchers%27%2C_oil_on_canvas_painting_by_John_Singer_Sargent%2C_1914%2C_Virginia_Museum_of_Fine_Arts.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Best_Cafe%2C_Virginia_Museum_of_Fine_Arts_-_Richmond%2C_Virginia.jpg/960px-Best_Cafe%2C_Virginia_Museum_of_Fine_Arts_-_Richmond%2C_Virginia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Comte_de_Vaudreuil2.jpg/960px-Comte_de_Vaudreuil2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/E201001_0049_03.jpg/960px-E201001_0049_03.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "梅蒙特庄园": [
  "https://thumb.wikimedia.org/wikipedia/en/thumb/2/2f/Maymont_Park_in_the_winter.jpg/960px-Maymont_Park_in_the_winter.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Dooley_Mansion_Front_%283579565929%29.jpg/960px-Dooley_Mansion_Front_%283579565929%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Maymont033.jpg/960px-Maymont033.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/84/MaymontPark_JapaneseGarden.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/MaymontPark_Waterfalls.jpg/960px-MaymontPark_Waterfalls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "刘易斯·金特植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Bloemendaal_House.jpg/960px-Bloemendaal_House.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1a/Botanicalgarden.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Butterflies_Live%21_2014_at_Lewis_Ginter_Botanical_Gardens_in_Richmond%2C_VA_%2813946635870%29.jpg/960px-Butterflies_Live%21_2014_at_Lewis_Ginter_Botanical_Gardens_in_Richmond%2C_VA_%2813946635870%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Exterior_View_of_Lewis_Ginter_Conservatory.JPG/960px-Exterior_View_of_Lewis_Ginter_Conservatory.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Lewis_Ginter_Botanical_Garden_%2812057139755%29.jpg/960px-Lewis_Ginter_Botanical_Garden_%2812057139755%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗吉尼亚州议会大厦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/CSA-T69-%245-1864.jpg/960px-CSA-T69-%245-1864.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Maison_Carree_in_Nimes_%2816%29.jpg/960px-Maison_Carree_in_Nimes_%2816%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/da/Jamestown_church_ruins_bw.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/MJK50112_Capitol_%28Williamsburg%2C_Virginia%29.jpg/960px-MJK50112_Capitol_%28Williamsburg%2C_Virginia%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/MJK50147_Virginia_State_Capitol.jpg/960px-MJK50147_Virginia_State_Capitol.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "里士满圣约翰教堂": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Detroit_Photographic_Company_%280841%29.jpg/960px-Detroit_Photographic_Company_%280841%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/George_Wythe_grave%2C_Richmond%2C_VA_IMG_4048.JPG/960px-George_Wythe_grave%2C_Richmond%2C_VA_IMG_4048.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/7/76/Richmond-ElizaPoe2.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/e/e3/StJohnsRichmond.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "弗吉尼亚科学博物馆": [
  "https://upload.wikimedia.org/wikipedia/commons/6/6c/Richmond_Science_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "美国内战博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/American_Civil_War_Museum_at_Tredegar_Ironworks.jpg/960px-American_Civil_War_Museum_at_Tredegar_Ironworks.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/CSS_Virginia_Anchor.jpg/960px-CSS_Virginia_Anchor.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/LC-B815-911_Rt_side_stereoview_1865_LOC.JPG/960px-LC-B815-911_Rt_side_stereoview_1865_LOC.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Robert_E_Lee_deathmask.jpg/960px-Robert_E_Lee_deathmask.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "国王领地乐园": [
  "https://upload.wikimedia.org/wikipedia/en/4/4e/Kings_Dominion_%28logo%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/a/ae/Kings_Dominion_logo_2003.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/en/8/89/Halloween_Haunt_Kings_Dominion_logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Dominator_%28Kings_Dominion%29_02_Full_Layout.jpg/960px-Dominator_%28Kings_Dominion%29_02_Full_Layout.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/d/d5/Grizzly_Lift_and_Switch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "里士满都会动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Giraffes_in_Richmond_Metro_Zoo.jpg/960px-Giraffes_in_Richmond_Metro_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Metro_Richmond_Zoo.jpg/960px-Metro_Richmond_Zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "殖民地威廉斯堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Bodleian_Plate.jpg/960px-Bodleian_Plate.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/41/CW_bus_1-18-2008.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/6/63/Colonial_Parkway_tunnel_in_Colonial_Williamsburg.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Colonial_Williamsburg_%282463494327%29.jpg/960px-Colonial_Williamsburg_%282463494327%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Colonial_Williamsburg_%283205781804%29.jpg/960px-Colonial_Williamsburg_%283205781804%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "威廉与玛丽学院": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/John_Marshall_by_Henry_Inman%2C_1832.jpg/960px-John_Marshall_by_Henry_Inman%2C_1832.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/b/bf/William_and_Mary.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Official_Presidential_portrait_of_Thomas_Jefferson_%28by_Rembrandt_Peale%2C_1800%29.jpg/960px-Official_Presidential_portrait_of_Thomas_Jefferson_%28by_Rembrandt_Peale%2C_1800%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/35_JamesBlair1941-005-1-scaled.jpg/960px-35_JamesBlair1941-005-1-scaled.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Brafferton_Building_c1907.jpg/960px-Brafferton_Building_c1907.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "詹姆斯敦定居点": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/JamestownShips.jpg/960px-JamestownShips.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Jamestown_Settlement_%28225778511%29.jpg/960px-Jamestown_Settlement_%28225778511%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Jamestown_Settlement_%2848813195%29.jpg/960px-Jamestown_Settlement_%2848813195%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Jamestown_Settlement_Church_Inside_%283347051373%29.jpg/960px-Jamestown_Settlement_Church_Inside_%283347051373%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Jamestown_Settlement_fort_interior.jpg/960px-Jamestown_Settlement_fort_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "历史詹姆斯敦": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Historic_Jamestowne_Visitor_Center%2C_Colonial_National_Historical_Park%2C_Jamestown%2C_Virginia_%2814424182042%29.jpg/960px-Historic_Jamestowne_Visitor_Center%2C_Colonial_National_Historical_Park%2C_Jamestown%2C_Virginia_%2814424182042%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/HuntShrine.jpg/960px-HuntShrine.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/JamestownBarracksReconstruction.jpg/960px-JamestownBarracksReconstruction.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/JamestownBoardwalk.jpg/960px-JamestownBoardwalk.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/JamestownGraves.jpg/960px-JamestownGraves.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "詹姆斯敦渡轮": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Jamestown-Scotland_Ferry_map.jpg/960px-Jamestown-Scotland_Ferry_map.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/JamestownFerryPiers.jpg/960px-JamestownFerryPiers.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Pocahontas_on_the_James_%2818136663010%29.jpg/960px-Pocahontas_on_the_James_%2818136663010%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "约克镇战场": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Yorktown_monument1.jpg/960px-Yorktown_monument1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "约克镇美国革命博物馆": [],
 "威廉斯堡布希花园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/50-Foot_Tall_Christmas_Tree_with_Das_Festhaus_in_the_Background..JPG/960px-50-Foot_Tall_Christmas_Tree_with_Das_Festhaus_in_the_Background..JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/A_View_of_Santa_Claus_with_the_Polar_Pathway_in_the_Background..JPG/960px-A_View_of_Santa_Claus_with_the_Polar_Pathway_in_the_Background..JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Another_View_of_the_North_Pole_%28Rhinefeld%29.JPG/960px-Another_View_of_the_North_Pole_%28Rhinefeld%29.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Aquitaine%2C_France_at_Dusk..jpg/960px-Aquitaine%2C_France_at_Dusk..jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/f/fb/BGE-Loch_Ness_Monster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "美国水上乡村": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Hubba_Hubba_Highway_Sign.jpg/960px-Hubba_Hubba_Highway_Sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "威廉斯堡名品奥特莱斯": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Williamsburg_Premium_Outlets.jpg/960px-Williamsburg_Premium_Outlets.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗吉尼亚海滩木栈道": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/North_End_Beach_Access.jpg/960px-North_End_Beach_Access.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/VB_Oceanfront.jpg/960px-VB_Oceanfront.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Virginia_Beach_boardwalk_at_29th_Street_looking_north.jpeg/960px-Virginia_Beach_boardwalk_at_29th_Street_looking_north.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Virginia_Beach_looking_north_at_29th_Street.jpeg/960px-Virginia_Beach_looking_north_at_29th_Street.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗吉尼亚水族馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Interpreter_with_a_friendly_Loggerhead_%289151651499%29_%282%29.jpg/960px-Interpreter_with_a_friendly_Loggerhead_%289151651499%29_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/8/8e/Trash_talking_turtle_%288080498820%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/VirginiaAquariumEntrance.jpg/960px-VirginiaAquariumEntrance.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "海洋微风水上乐园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/USS_John_C_Stennis_Command_Picnic_%289110016%29.jpg/960px-USS_John_C_Stennis_Command_Picnic_%289110016%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/USS_John_C_Stennis_Command_Picnic_%289110018%29.jpg/960px-USS_John_C_Stennis_Command_Picnic_%289110018%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/USS_John_C_Stennis_Command_Picnic_%289110023%29.jpg/960px-USS_John_C_Stennis_Command_Picnic_%289110023%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/USS_John_C_Stennis_Command_Picnic_%289110027%29.jpg/960px-USS_John_C_Stennis_Command_Picnic_%289110027%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/USS_John_C_Stennis_Command_Picnic_%289110031%29.jpg/960px-USS_John_C_Stennis_Command_Picnic_%289110031%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "第一登陆州立公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Cabin_1_%286106234268%29.jpg/960px-Cabin_1_%286106234268%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/First-landing-swamp-medabpan.com_%287352136860%29.jpg/960px-First-landing-swamp-medabpan.com_%287352136860%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/First_Landing_Cross.jpg/960px-First_Landing_Cross.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/First_Landing_Cross_Sign.jpg/960px-First_Landing_Cross_Sign.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "亨利角灯塔": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Cape_Henry_Lighthouse_%281792%2C_old%29_2.jpg/960px-Cape_Henry_Lighthouse_%281792%2C_old%29_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Cape_Henry_Lighthouse_%281881%2C_new%29.jpg/960px-Cape_Henry_Lighthouse_%281881%2C_new%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Cape_Henry_Lighthouses_%281881_left%2C_1792_right%29.jpg/960px-Cape_Henry_Lighthouses_%281881_left%2C_1792_right%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Fort_Story_lighthouse.jpg/960px-Fort_Story_lighthouse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Fort_Story_lighthouses.jpg/960px-Fort_Story_lighthouses.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "军事航空博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/MAMFighterFactory.jpg/960px-MAMFighterFactory.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/MAMLuftwaffeHangar.jpg/960px-MAMLuftwaffeHangar.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/MAMUSAirForceHangar.jpg/960px-MAMUSAirForceHangar.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "切萨皮克湾桥隧": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/2017-07-12_10_46_33_View_south_along_U.S._Route_13_%28Lankford_Highway%29_at_U.S._Route_13_Business_%28Courthouse_Road%29_in_James_Crossroads%2C_Northampton_County%2C_Virginia.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/2017-07-12_11_23_10_View_south_along_U.S._Route_13_%28Chesapeake_Bay_Bridge-Tunnel%29_crossing_the_North_Channel_of_the_Chesapeake_Bay_in_Northampton_County%2C_Virginia.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/2017-07-12_11_29_50_View_south_along_U.S._Route_13_%28Chesapeake_Bay_Bridge-Tunnel%29_exiting_the_south_portal_of_the_Chesapeake_Channel_Tunnel_in_Chesapeake_Bay%2C_Northampton_County%2C_Virginia.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/2017-07-12_11_34_35_View_south_along_U.S._Route_13_%28Chesapeake_Bay_Bridge-Tunnel%29_entering_the_north_portal_of_the_Thimble_Shoal_Channel_Tunnel_in_Chesapeake_Bay%2C_Virginia_Beach%2C_Virginia.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2c/AerialviewoftheChesapeakeBayBridgeTunnel.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ],
 "威斯康星号战列舰": [
  "https://upload.wikimedia.org/wikipedia/commons/6/6b/Halfmoone_Cruise_and_Celebration_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Nauticuscampus2.jpg/960px-Nauticuscampus2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/US_Navy_050613-N-7676W-125_The_Office_of_Naval_Research_%28ONR%29_Afloat_Lab%2C_YP-679%2C_Starfish%2C_pulls_alongside_the_Iowa-class_battleship_USS_Wisconsin_%28BB_64%29%2C_located_at_The_National_Maritime_Center_Nauticus_on_the_Elizabeth_Rive.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "诺福克海军基地游船": [],
 "麦克阿瑟纪念馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/MacArthur_Memorial.jpg/960px-MacArthur_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/MacArthur_Memorial_tomb.jpg/960px-MacArthur_Memorial_tomb.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "克莱斯勒艺术博物馆": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Chryslermuseum.jpg/960px-Chryslermuseum.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Lucas_Cranach_d._J._-_Christus_und_die_Ehebrecherin_%28Chrysler_Museum_of_Art%29.jpg/960px-Lucas_Cranach_d._J._-_Christus_und_die_Ehebrecherin_%28Chrysler_Museum_of_Art%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Moses_Myers_House.JPG/960px-Moses_Myers_House.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "诺福克植物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Japanese_Garden_NBG_2_LR.jpg/960px-Japanese_Garden_NBG_2_LR.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/NATO_Tower.jpg/960px-NATO_Tower.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/NorfolkBotanicalGardenBorder.jpg/960px-NorfolkBotanicalGardenBorder.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/NorfolkBotanicalGardenJapanese.jpg/960px-NorfolkBotanicalGardenJapanese.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/NorfolkBotanicalGardenPerennial.jpg/960px-NorfolkBotanicalGardenPerennial.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗吉尼亚动物园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/African_Lion_cubs_%284338444091%29.jpg/960px-African_Lion_cubs_%284338444091%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Angora_Goat_%28capra_hircus%29.jpg/960px-Angora_Goat_%28capra_hircus%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Emerald_Skink_-_dasia_smaragdina_%284339464590%29.jpg/960px-Emerald_Skink_-_dasia_smaragdina_%284339464590%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Hibiscus_Painted_Lady_%282%29.jpg/960px-Hibiscus_Painted_Lady_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/MontageNorfolkVAUSA.jpg/960px-MontageNorfolkVAUSA.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "水手博物馆": [
  "https://upload.wikimedia.org/wikipedia/en/7/7e/Mariners%27_Museum_and_Park_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/AC72_in_Speed_and_Innovation.jpg/960px-AC72_in_Speed_and_Innovation.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/5/57/County_of_Edinburgh_on_the_Beach.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Elgin_cutlass_pistol.jpg/960px-Elgin_cutlass_pistol.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Ghana_dugout_ahima_sankofa_boat.jpg/960px-Ghana_dugout_ahima_sankofa_boat.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "弗吉尼亚航空航天中心": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/20180320_Apollo_12_Virginia_Air_and_Space_Center-2.jpg/960px-20180320_Apollo_12_Virginia_Air_and_Space_Center-2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Apollo_12_heat_shield.JPG/960px-Apollo_12_heat_shield.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/1c/Virginia_Air_and_Space_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/YF-16_VASC.JPG/960px-YF-16_VASC.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "门罗堡": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Chesapeake_Bay_from_Fort_Monroe_seawall.jpg/960px-Chesapeake_Bay_from_Fort_Monroe_seawall.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/1/12/Clarence_P.Townsley.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Coast_artillery_practice%2C_Fortress_Monroe%2C_Va._12_inch_mortar_detachment_loading_-_cropped_-_NARA_-_55179673.jpg/960px-Coast_artillery_practice%2C_Fortress_Monroe%2C_Va._12_inch_mortar_detachment_loading_-_cropped_-_NARA_-_55179673.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/4/40/Eugene_Reybold.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Fort_Greble%2C_R.I._%284515412788%29.jpg/960px-Fort_Greble%2C_R.I._%284515412788%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "钦科蒂格国家野生动物保护区": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Chincoteague_Beach_2019.jpg/960px-Chincoteague_Beach_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Chincoteague_National_Wildlife_Refuge_-_A_-_Sarah_Stierch.jpg/960px-Chincoteague_National_Wildlife_Refuge_-_A_-_Sarah_Stierch.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Chincoteague_National_Wildlife_Refuge_1.jpg/960px-Chincoteague_National_Wildlife_Refuge_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Chincoteague_National_Wildlife_Refuge_Sign_1.jpg/960px-Chincoteague_National_Wildlife_Refuge_Sign_1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Delmarva_fox_squirrel_%287013873661%29.jpg/960px-Delmarva_fox_squirrel_%287013873661%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "沃洛普斯飞行基地游客中心": [
  "https://upload.wikimedia.org/wikipedia/commons/0/00/08-WFF_Airspace.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/6/68/14-WFF_Range_Control_Center.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/2/27/16-WFF_Launch_Locations.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/18-WFF_Future_Range.jpg/960px-18-WFF_Future_Range.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Aftermath_of_Antares_Orb-3_explosion_at_Pad_0A_%2820141029a%29.jpg/960px-Aftermath_of_Antares_Orb-3_explosion_at_Pad_0A_%2820141029a%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "哈珀斯费里国家历史公园": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/2010-09-02-Harpers-Ferry-From-Maryland-Heights-Panorama-Crop.jpg/960px-2010-09-02-Harpers-Ferry-From-Maryland-Heights-Panorama-Crop.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Gen._Robert_Edward_Lee%3B_soldier%2C_citizen%2C_and_Christian_patriot_%281897%29_%2814597361849%29_%28cropped%29.jpg/960px-Gen._Robert_Edward_Lee%3B_soldier%2C_citizen%2C_and_Christian_patriot_%281897%29_%2814597361849%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/HP_Harper%27s_Ferry2.jpg/960px-HP_Harper%27s_Ferry2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/HarpersFerryCSXRailBridge.jpg/960px-HarpersFerryCSXRailBridge.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/HarpersFerryDryGoods1.jpg/960px-HarpersFerryDryGoods1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "杰斐逊岩": [
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Jefferson_Rock%2C_Harpers_Ferry%2C_W._Va_%2865483%29.jpg/960px-Jefferson_Rock%2C_Harpers_Ferry%2C_W._Va_%2865483%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Jefferson_Rock%2C_Harpers_Ferry%2C_WV_-_looking_east.jpg/960px-Jefferson_Rock%2C_Harpers_Ferry%2C_WV_-_looking_east.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Jefferson_Rock_Panorama.jpg/960px-Jefferson_Rock_Panorama.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 ],
 "伯克利泉": [
  "https://upload.wikimedia.org/wikipedia/commons/9/96/BerkeleySpringsSP_WestVirginia.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/a/af/GeoWashingtonBath_BerkeleySpringsWV.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
 ]
};
