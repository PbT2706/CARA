// Real photographs for each destination package and special experience, one per id.
// Files: src/assets/images/destinations/<id>.webp (1200x750) or
// src/assets/images/experiences/<id>.webp (1200x900), each with an <id>-640.webp.
// All come from Wikimedia Commons under licences that allow commercial use; most
// require the credit shown in PhotoCreditsModal, so update the entry here whenever
// a photo is replaced. Every photo was cropped and resized.
export interface DestinationPhoto {
  alt: string;
  artist: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

const files = import.meta.glob<string>('../assets/images/{destinations,experiences}/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

interface PhotoFiles {
  src?: string;
  srcSet?: string;
}

function photoFiles(folder: 'destinations' | 'experiences', id: string): PhotoFiles {
  const large = files[`../assets/images/${folder}/${id}.webp`];
  const small = files[`../assets/images/${folder}/${id}-640.webp`];
  if (!large) return {};
  return { src: large, srcSet: small ? `${small} 640w, ${large} 1200w` : undefined };
}

export const destinationImage = (id: string) => photoFiles('destinations', id);
export const experienceImage = (id: string) => photoFiles('experiences', id);

export const EXPERIENCE_PHOTOS: Record<string, DestinationPhoto> = {
  'rann-utsav-kutch': {
    alt: 'Visitors watching the sunset on the White Rann during Rann Utsav, Kutch',
    artist: 'Mekshaa',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rann_utsav_01.jpg',
  },
  'cordelia-cruises': {
    alt: 'The Empress, a Cordelia Cruises ship, at sea',
    artist: 'Cordelia Cruises; credit The Moneta',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cordelia_Empress_Credit_The_Moneta_05071_copy_(cropped).jpg',
  },
  'char-dham-yatra': {
    alt: 'Kedarnath Temple below the snow peaks of the Himalayas',
    artist: 'Shivam Kumar 766',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kedarnath_Temple_in_Rainy_season.jpg',
  },
  'twelve-jyotirlinga-tour': {
    alt: 'Trimbakeshwar Temple near Nashik, one of the twelve Jyotirlingas',
    artist: 'Abhideo21',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Trimbakeshwar_Temple-Nashik-Maharashtra-1.jpg',
  },
};

export const DESTINATION_PHOTOS: Record<string, DestinationPhoto> = {
  'himachal-pradesh': {
    alt: 'Snow-capped mountains above Solang Valley, Manali',
    artist: 'Harvinder Chandigarh',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Solang_Valley_,Manali,_Himachal_Pardes,_India.JPG',
  },
  kerala: {
    alt: 'Traditional houseboat on the Kerala backwaters',
    artist: 'Kv Gopalakrishnan',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kerala_Houseboat_(191490747).jpeg',
  },
  rajasthan: {
    alt: 'Hawa Mahal, the Palace of Winds, in Jaipur',
    artist: 'Chainwit.',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg',
  },
  gujarat: {
    alt: 'Somnath Temple on the Gujarat coast',
    artist: 'B. SurajPatro1997',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Somanath_mandir_(cropped).jpg',
  },
  'sikkim-darjeeling': {
    alt: 'Tsomgo Lake in the mountains near Gangtok, Sikkim',
    artist: 'Indrajit Das',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tsongmo_Lake_or_Changu_Lake_-_East_Sikkim.jpg',
  },
  'north-east-india': {
    alt: 'Double-decker living root bridge in Meghalaya',
    artist: 'Arshiya Urveeja Bose',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Living_root_bridges,_Nongriat_village,_Meghalaya2.jpg',
  },
  uttarakhand: {
    alt: 'Sunset light on Nanda Devi, Uttarakhand',
    artist: 'Sumod K Mohan',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mt._Nanda_Devi.jpg',
  },
  'andaman-islands': {
    alt: 'Wooden boat on a Havelock Island beach, Andaman',
    artist: 'Dr. K. Vedhagiri',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Havelock,_Andaman_%26_Nicobar_Islands.JPG',
  },
  lakshadweep: {
    alt: 'Beach huts under palms on Bangaram Island, Lakshadweep',
    artist: 'The.chhayachitrakar',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bangaram_Island,_Lakshadweep_20160325-_DSC1780.jpg',
  },
  maharashtra: {
    alt: 'Chhatrapati Shivaji Terminus in Mumbai',
    artist: 'Sailko',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chhatrapati_shivaji_terminus,_esterno_01.jpg',
  },
  goa: {
    alt: 'Colourful Portuguese-era houses in Fontainhas, Goa',
    artist: 'iMahesh',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Road_along_Vasco-da-gama_residence_in_Fontainhas,_Panaji.jpg',
  },
  karnataka: {
    alt: 'Vijaya Vitthala Temple reflected in water at Hampi',
    artist: 'Basavaraj M',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hampi_Vitthala_Temple_3465.jpg',
  },
  'tamil-nadu': {
    alt: 'Vivekananda Rock Memorial at Kanyakumari',
    artist: 'Gan13166',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RockMemorial.jpg',
  },
  'andhra-pradesh': {
    alt: 'Tirumala Venkateswara Temple, Tirupati',
    artist: 'Nikhilb239',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tirumala_090615.jpg',
  },
  'madhya-pradesh': {
    alt: 'Tiger in Kanha Tiger Reserve',
    artist: 'Davidvraju',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tiger_Kanha_National_Park.jpg',
  },
  'uttar-pradesh': {
    alt: 'Taj Mahal in Agra',
    artist: 'Yann, edited by Jim Carter',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Taj_Mahal_(Edited).jpeg',
  },
  odisha: {
    alt: 'Konark Sun Temple',
    artist: 'Subham9423',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Konarka_Temple.jpg',
  },
  chhattisgarh: {
    alt: 'Boat below Chitrakote Falls, Bastar',
    artist: 'Shaswat Nimesh',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Chitrakote_Falls.jpg',
  },
  'west-bengal': {
    alt: 'Victoria Memorial in Kolkata',
    artist: 'Subhrajyoti07',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Victoria_Memorial_situated_in_Kolkata.jpg',
  },
  thailand: {
    alt: 'Maya Bay in the Phi Phi Islands, Krabi',
    artist: 'Mike Clegg, travelanddestinations.com',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Maya_Bay,_Thailand_by_Mike_Clegg_Photography.jpg',
  },
  singapore: {
    alt: 'Marina Bay Sands, Singapore',
    artist: 'Supanut Arunoprayote',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Marina_Bay_Sands_(I).jpg',
  },
  malaysia: {
    alt: 'Golden Lord Murugan statue at Batu Caves, Kuala Lumpur',
    artist: 'Chainwit.',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Batu_Caves_stairs_2022-05.jpg',
  },
  'singapore-malaysia': {
    alt: 'Merlion and the Singapore skyline at night',
    artist: 'Unwicked',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Singapore_Skyline_2019-10.jpg',
  },
  'bali-indonesia': {
    alt: 'Ulun Danu Bratan temple on the lake in Bali',
    artist: 'LukeTriton',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pura_Ulun_Danu_Bratan,_2022.jpg',
  },
  vietnam: {
    alt: 'Boats among the islands of Ha Long Bay',
    artist: 'Taewangkorea',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ha_Long_Bay_in_2019.jpg',
  },
  cambodia: {
    alt: 'Angkor Wat reflected in its pond',
    artist: 'Bjørn Christian Tørrissen',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Angkor_Wat.jpg',
  },
  laos: {
    alt: 'Wat Xieng Thong temple in Luang Prabang',
    artist: 'Basile Morin',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Temple_Wat_Xieng_Thong_-_Luang_Prabang_-_Laos.jpg',
  },
  philippines: {
    alt: 'Limestone cliffs and turquoise water at Coron, Palawan',
    artist: 'Theglennpalacio',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kayangan_Lake,_Coron_-_Palawan.jpg',
  },
  'sri-lanka': {
    alt: 'Sigiriya rock fortress rising over its gardens',
    artist: 'Wrobell',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sigiriya_(141688197).jpeg',
  },
  nepal: {
    alt: 'Phewa Lake and the Annapurna range at Pokhara',
    artist: 'Jmhullot',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Phewa_lake,_Pokhara.jpg',
  },
  bhutan: {
    alt: 'Paro Taktsang, the Tiger’s Nest monastery',
    artist: 'Nina R, edited by UnpetitproleX',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Paro_Taktsang,_Bhutan_(edited).jpg',
  },
  maldives: {
    alt: 'White sand beach and lagoon at Bathala, Maldives',
    artist: 'Gzzz',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bathala_(Maldives)_8.JPG',
  },
  'hong-kong-macau': {
    alt: 'Hong Kong Island skyline at dusk',
    artist: 'momo',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hong_Kong_Island_Skyline_201108.jpg',
  },
  japan: {
    alt: 'Mount Fuji, cherry blossoms and Chureito Pagoda',
    artist: 'reggiepen (Flickr)',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chuurei-tou_Fujiyoshida_17025277650_c59733d6ba_o.jpg',
  },
  'south-korea': {
    alt: 'Gyeonghoeru Pavilion in spring, Gyeongbokgung Palace, Seoul',
    artist: 'Yoonj',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:%EC%95%84%EB%A6%84%EB%8B%A4%EC%9A%B4_%EA%B2%BD%ED%9A%8C%EB%A3%A8.jpg',
  },
  'dubai-uae': {
    alt: 'Burj Khalifa above the Dubai skyline',
    artist: 'Tim Reckmann',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dubai_Skyline_mit_Burj_Khalifa_(cropped).jpg',
  },
  'abu-dhabi-uae': {
    alt: 'Abu Dhabi skyline from the sea',
    artist: 'Wadiia',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Abu_dhabi_skylines_2014.jpg',
  },
  'dubai-abu-dhabi': {
    alt: 'Dubai Marina towers at sunset',
    artist: 'Norlando Pobre',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dubai_Marina_Skyline.jpg',
  },
  oman: {
    alt: 'Al Alam Palace in Muscat',
    artist: 'Andrew Moore',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Al_Alam_Palace_I._Sultan%27s_Ceremonial_Residence.jpg',
  },
  jordan: {
    alt: 'The Monastery (Ad Deir) at Petra',
    artist: 'Azurfrog',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Al_Deir_Petra.JPG',
  },
  mauritius: {
    alt: 'Le Morne peninsula and lagoon from the air',
    artist: 'dronepicr',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Le_Morne_Peninsula_in_Mauritius_(53697779236).jpg',
  },
  seychelles: {
    alt: 'Granite boulders and beach on La Digue',
    artist: 'dronepicr',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Traumhafte_Kulisse_auf_La_Digue,_Seychellen_(25745814908).jpg',
  },
  'south-africa': {
    alt: 'Colourful Bo-Kaap houses below Table Mountain, Cape Town',
    artist: 'SkyPixels',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Boe-Kaap.jpg',
  },
  kenya: {
    alt: 'Kilimanjaro seen from Amboseli National Park',
    artist: 'Sergey Pesterev',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kilimanjaro_from_Amboseli.jpg',
  },
  'tanzania-zanzibar': {
    alt: 'Lioness in the Ngorongoro Conservation Area',
    artist: 'SajjadF',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lion_Serengeti.JPG',
  },
  egypt: {
    alt: 'The Pyramids of Giza',
    artist: 'KennyOMG',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pyramids_of_the_Giza_Necropolis.jpg',
  },
  morocco: {
    alt: 'Chefchaouen, the blue city',
    artist: 'Badr Rachadi',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg',
  },
  zanzibar: {
    alt: 'Turquoise water and lighthouse at Nungwi, Zanzibar',
    artist: 'Sansibar-freundeskreis.de',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Original_4b713299-08fb-4d32-9299-6844e8a97a78_IMG_20211201_154556.jpg',
  },
  australia: {
    alt: 'Sydney Opera House and Harbour Bridge at dusk',
    artist: 'Benh Lieu Song',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_and_Harbour_Bridge_Dusk_(2)_2019-06-21.jpg',
  },
  'new-zealand': {
    alt: 'Mitre Peak at Milford Sound',
    artist: 'Maros M r a z ( Maros )',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Milford_Sound_(New_Zealand).JPG',
  },
  'australia-new-zealand': {
    alt: 'Queenstown and Lake Wakatipu from above',
    artist: 'Bernard Spragg. NZ',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Queenstown_1_(8168013172).jpg',
  },
  fiji: {
    alt: 'Monuriki Island beach, Fiji',
    artist: 'KhufuOsiris',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Monuriki_Island_20150108.jpg',
  },
};
