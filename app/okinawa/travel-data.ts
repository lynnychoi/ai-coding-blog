export type Stop = { title: string; detail?: string; time?: string };
export type Day = { date: string; weekday: string; area: string; stops: Stop[] };

export const days: Day[] = [
  { date: "12.24", weekday: "목요일", area: "도착 · 모토부", stops: [
    { title: "인천공항", detail: "출발 전 기저귀·여벌옷·간식은 기내 가방에 따로 담기" },
    { title: "나하공항", time: "12:00 도착", detail: "점심과 기저귀 교체 후 13:45 공항 셔틀 탑승" },
    { title: "오리온 모토부 리조트", time: "15:41 도착 예정", detail: "체크인 · 짐 정리 · 객실에서 쉬기" },
    { title: "저녁 · 취침", detail: "호텔 안에서 식사하고 일찍 휴식" },
  ]},
  { date: "12.25", weekday: "금요일 · 크리스마스", area: "모토부", stops: [
    { title: "조식", detail: "오리온 모토부 리조트" },
    { title: "리조트 주변 구경", detail: "날씨가 괜찮으면 에메랄드 비치와 해양박공원 산책" },
    { title: "점심", detail: "해양박공원 안에서 먹고 낮잠 시간에 맞춰 이동" },
    { title: "츄라우미 수족관", detail: "크리스마스 전시 · 산타 사진 행사 확인" },
    { title: "크리스마스 저녁", detail: "오리온 모토부 리조트 · 좌석과 식사 예약 권장" },
  ]},
  { date: "12.26", weekday: "토요일", area: "북부 · 렌터카 8시간", stops: [
    { title: "렌터카 픽업", detail: "예약한 카시트 규격·설치 상태 확인 후 출발" },
    { title: "코스 A 또는 B", detail: "날씨에 따라 고우리섬·나고 실내 코스 중 하나 선택" },
    { title: "모토부 리조트 복귀", detail: "차량 반납 전에 주유·반납 장소와 시간을 재확인" },
    { title: "저녁 · 휴식", detail: "호텔 식사 또는 객실 휴식 · 실내 수영장은 겨울 운영 여부 확인" },
  ]},
  { date: "12.27", weekday: "일요일", area: "모토부 → 나하", stops: [
    { title: "조식 · 체크아웃", detail: "짐과 유모차를 챙겨 셔틀 정류장으로 이동" },
    { title: "오리온 모토부 출발", time: "11:27 셔틀", detail: "나하 아사히바시 약 14:18 도착 예정" },
    { title: "나하 호텔에 짐 맡기기", detail: "객실 준비가 끝나면 체크인 · 아사히바시·국제거리 주변 숙소가 이동이 편리" },
    { title: "커피 · 국제거리", detail: "아기 컨디션에 맞춰 카페와 실내 쇼핑을 선택" },
    { title: "저녁", detail: "마키시·국제거리에서 오키나와 음식 또는 회전초밥" },
  ]},
  { date: "12.28", weekday: "월요일", area: "나하 → 귀국", stops: [
    { title: "조식 · 체크아웃", detail: "비행기 시간에 맞춰 공항 이동" },
    { title: "나하공항", detail: "점심·기념품·수유와 기저귀 교체 후 탑승" },
    { title: "나하 출발", time: "13:30 비행기", detail: "공항 셔틀·모노레일·택시 중 숙소 위치에 맞춰 이동" },
  ]},
];

export const sourceLinks = {
  shuttle: "https://www.okinawa-shuttle.co.jp/timetable/",
  aquarium: "https://www.oki-churaumi.jp/guide/hour/",
  dream: "https://oki-park.jp/kaiyohaku/inst/38",
  dreamAccess: "https://oki-park.jp/kaiyohaku/info/34",
  christmas: "https://churaumi.okinawa/topics/1795660198/",
  orionKids: "https://www.okinawaresort-orion.com/services/child/",
  orionPool: "https://www.okinawaresort-orion.com/facilities/pool/",
  orionRestaurant: "https://www.okinawaresort-orion.com/restaurant/brasserie/",
  orionHoliday: "https://www.okinawaresort-orion.com/news/134/",
  tamaya: "https://tamayaab.com/restaurant",
  fruits: "https://book.okinawa-fruitsland.jp/products/fa9e9f31-3e03-5f71-b1d1-72c0a8904eb8?lng=en-US",
  pineapple: "https://www.nagopine.com/faq",
  flap: "https://www.instagram.com/flap_coffee/",
  huus: "https://huuscoffee.base.shop/",
  tm: "https://www.tmcoffee.jp/2",
  goodday: "https://tabelog.com/en/okinawa/A4701/A470101/47018125/",
  planta: "https://www.churaguru.net/shop/freeplan.aspx?shop_id=207585",
  tokkuri: "https://tokkurikiwata.coffee/menu_tk/",
  makishi: "https://www.makishi-public-market.jp/access/",
  maimon: "https://tabelog.com/en/okinawa/A4701/A470101/47033384/",
  tokyoStay: "https://www.tokyustay.co.jp/en/hotel/okinawa-naha/",
  jalCity: "https://www.naha.jalcity.co.jp/for-children/",
  ryubo: "https://ryubo.jp/floorguide/",
  nahamainplace: "https://blog-nahamainplace.san-a.co.jp/shoplist/",
  udun: "https://okashigoten.co.jp/en/uduun/",
  international: "https://www.visitokinawa.jp/plan-your-trip/areas/naha/",
} as const;
