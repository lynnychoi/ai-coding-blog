import type { Metadata } from "next";
import TripNav from "../TripNav";
import { sourceLinks as s } from "../travel-data";
import styles from "../travel.module.css";

export const metadata: Metadata = {
  title: "오키나와 장소·식사·아기 정보 | Lynn.ai",
  description: "고우리섬·나고 코스, 가족 식사와 커피, 아기와 함께하는 나하 정보를 모았습니다.",
  openGraph: { title: "오키나와 장소·식사·아기 정보", description: "아기와 함께 보는 가족 여행 안내", url: "https://ai-coding-blog.vercel.app/okinawa/guide", siteName: "Lynn.ai", locale: "ko_KR", type: "article" },
};

function Link({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className={styles.link} href={href} target="_blank" rel="noreferrer">{children}</a>;
}

function Card({ title, label, children }: { title: string; label?: string; children: React.ReactNode }) {
  return <article className={styles.choice}><h3>{title}{label && <span className={styles.tag}>{label}</span>}</h3>{children}</article>;
}

function OptionGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className={styles.optionGroup}><h3>{title}</h3><ol>{children}</ol></section>;
}

function Option({ title, children }: { title: string; children: React.ReactNode }) {
  return <li><h4>{title}</h4>{children}</li>;
}

export default function OkinawaGuide() {
  return <article className={styles.page}>
    <header className={styles.hero}>
      <p className={styles.eyebrow}>TRAVEL NOTES · WITH BABY</p>
      <h1 className={styles.title}>장소 · 식사 · 아기 정보</h1>
      <p className={styles.lead}>고우리섬과 나고의 식사·관광·커피 정보를 모았어요.</p>
    </header>
    <TripNav active="guide" />

    <section className={styles.section} id="motobu">
      <h2 className={styles.sectionTitle}>12.24 목 · 나하공항에서 모토부</h2>
      <p className={styles.sectionIntro}>13:45 공항 셔틀 전 점심은 공항 안에서 해결하면 짐을 들고 이동할 일이 줄어요. 도착 지연 시 셔틀 변경 가능 여부를 확인하고, 승차권은 미리 확보해두세요.</p>
      <div className={styles.grid}>
        <Card title="공항에서 간단히" label="도착일 추천"><p>오키나와 소바·주먹밥·베이커리 등 아기에게 익숙한 질감에 가까운 메뉴를 고르기 쉬워요. 매장별 유아 의자와 이유식 데우기는 직원에게 확인하세요.</p></Card>
        <Card title="오리온 모토부 리조트" label="3박"><p>아기 침대(체중 10kg 이하·붙잡고 서지 않는 아기 대상), 유모차, 기저귀 쓰레기통 등은 수량 제한 사전 예약입니다. 아기 침대는 아기가 침대에 맞는지와 설치 가능 여부를 호텔에 먼저 문의하세요. <Link href={s.orionKids}>호텔 아동 서비스</Link></p></Card>
      </div>
      <aside className={styles.note}>호텔의 7개월용 이유식은 1식 ¥800, 5일 전 예약 안내가 있습니다. 아기 월령·알레르기·재고를 직접 확인하고, 평소 먹던 이유식도 함께 가져가세요. <Link href={s.orionKids}>메뉴·신청 안내</Link></aside>
    </section>

    <section className={styles.section} id="aquarium">
      <h2 className={styles.sectionTitle}>12.25 금 · 츄라우미 수족관</h2>
      <p className={styles.sectionIntro}>실내 중심으로 구경하고 아기 낮잠 시간에 맞춰 리조트로 돌아오는 날. 공식 안내상 수족관은 8:30–18:30, 입장은 17:30까지예요. 유모차로 이동하기 좋고, 혼잡하면 아기띠를 보조로 준비하세요.</p>
      <div className={styles.grid}>
        <Card title="점심 1 · 이노(イノー)" label="뷔페"><p>해양박공원 안의 오키나와 요리 뷔페. 여러 메뉴 중 나눠 먹기 편해요. 크리스마스 운영·요금·유아용 의자와 혼잡 여부는 당일 전에 확인하세요.</p></Card>
        <Card title="점심 2 · 오션블루" label="수족관 카페"><p>수족관 안 대형 수조를 보며 쉬어가기 좋은 카페. 좌석 대기 가능성이 있어 아기 식사 시간과 대기를 함께 보고 고르세요.</p></Card>
      </div>
      <div className={styles.grid}>
        <Card title="크리스마스 수조 · 산타 촬영"><p>공식 행사 안내에는 12월 24·25일 10:00, 12:00, 14:00 회차가 올라와 있어요. 수조 전시와 촬영은 무료 안내지만, 촬영 대기·당일 변경을 확인하고 하나만 골라 관람하면 부담이 적어요. <Link href={s.christmas}>2026 크리스마스 행사</Link></p></Card>
        <Card title="무료 돌고래 쇼"><p>오키짱 극장은 수족관 외부라 날씨가 맑고 바람이 약할 때 보기 좋아요. 공연 시각은 날짜별 공식 일정 확인. 객석에서는 아기를 안고 관람하므로 겉옷을 챙기세요. <Link href="https://oki-churaumi.jp/area/surrounding-area/okityan-theater/">공연 안내</Link></p></Card>
      </div>
      <Card title="실내 방문 옵션 · 열대 드림센터" label="식물원"><p>수족관 옆 온실 식물원으로 난·열대 꽃과 과일, 카페를 볼 수 있어요. 공식 안내는 약 1시간 체험, 성인 ¥760·중학생 이하 무료. 시설 대부분은 유모차 이동 가능하고 엘리베이터도 있어요. 2026년 7월부터 매주 수요일 휴관(12월 25일은 금요일). 수족관과 둘 다 보기보다 아기 컨디션에 맞춰 하나를 고르세요. <Link href={s.dream}>시설·요금 안내</Link> · <Link href={s.dreamAccess}>유모차·접근성 안내</Link></p></Card>
      <aside className={styles.note}>저녁은 리조트 브라세리 뷔페가 가장 간편하지만, 12월 24일–1월 3일 성인 특별 메뉴가 ¥8,000으로 안내돼요. 예약과 아기 요금은 직접 확인하세요. 부담되면 호텔의 다른 식당이나 객실 휴식으로 바꿔도 충분합니다. <Link href={s.orionHoliday}>연말 메뉴</Link> · <Link href={s.orionRestaurant}>레스토랑 안내</Link></aside>
    </section>

    <section className={styles.section} id="north">
      <h2 className={styles.sectionTitle}>12.26 토 · 북부 렌터카 8시간</h2>
      <p className={styles.sectionIntro}>아래 A·B 중 하나만 고르는 날이에요. A는 바다 풍경과 식사, B는 비·추위에 대응하기 좋은 테마파크 중심이에요. 실제 이동 시간은 도로·주차·수유·기저귀 교체 시간을 포함해 여유 있게 잡으세요.</p>
      <Card title="코스 A · 고우리섬과 바다" label="날씨가 맑을 때">
        <p>식사·구경·커피를 각각 골라 조합해요. 유모차 중심이면 평탄한 실내 시설을 우선하고, 해변 모래 구간은 아기띠가 편합니다.</p>
        <OptionGroup title="점심">
          <Option title="옵션 1 · 쿠루마에비 키친 TAMAYA"><p>고우리대교 근처의 새우 전문점. 직접 기른 차새우를 회·튀김·새우튀김 정식으로 맛볼 수 있어요. <b>추천 메뉴:</b> 새우튀김 정식 또는 TAMAYA 세트. 공식 안내는 11:30–18:00 주문 마감, 정기 휴무 없음. 아기의자와 유모차 자리는 매장에 문의하세요. <Link href={s.tamaya}>공식 메뉴·영업 안내</Link></p></Option>
          <Option title="옵션 2 · Ocean Blue 피자"><p>고우리 오션타워 안 레스토랑. 바다와 다리를 보며 피자·파스타·어린이 메뉴를 먹을 수 있어요. <b>추천 메뉴:</b> 섬돼지 바질 피자, 아구 돼지고기와 채소 피자. 공식 안내는 11:00–17:00, 식사 주문은 16:00 마감. 편하게 식사하고 싶거나 바람을 피하고 싶을 때 좋아요. <Link href={s.oceanBlue}>공식 메뉴·영업 안내</Link></p></Option>
          <Option title="옵션 3 · KOURI SHRIMP (구 Shrimp Wagon)"><p>대표 메뉴는 갈릭 쉬림프 플레이트. 새우 요리를 맛보고 싶거나 포장 식사를 원할 때 후보예요. 공식 사이트에서 최신 영업 공지를 확인하고, 좌석·유모차 진입·포장 가능 여부는 방문 당일 문의하세요. <Link href={s.kouriShrimp}>공식 매장 안내</Link></p></Option>
        </OptionGroup>
        <OptionGroup title="투어">
          <Option title="옵션 1 · 고우리대교 전망"><p>차로 다리를 건너며 바다를 보고, 섬 쪽 전망 공간에 잠깐 정차해요. 바람이 세면 차에서 내리는 시간을 줄이세요. 해변은 모래와 계단이 있어 유모차보다 아기띠가 편합니다.</p></Option>
          <Option title="옵션 2 · 고우리 오션타워"><p>조개 박물관과 실내 전망대를 보고, 정원은 카트로 올라가요. 10:00–18:00(최종 입장 17:30), 성인 ¥1,000·6–15세 ¥500·6세 미만 무료. 유모차 무료 대여와 기저귀 교환대가 있지만 수유실은 없고, 옥상은 계단으로 올라가요. <Link href={s.kouriTower}>공식 시설·요금 안내</Link> · <Link href={s.kouriTowerFaq}>유모차·수유 안내</Link></p></Option>
          <Option title="옵션 3 · 하트록 전망"><p>티누 해변의 바위와 바다를 보는 짧은 방문지예요. 해변으로 내려가는 길이 울퉁불퉁하고 모래가 있어 아기띠를 준비하세요. 바람이 강하거나 아기가 졸리면 건너뛰어도 됩니다.</p></Option>
        </OptionGroup>
        <OptionGroup title="커피">
          <Option title="옵션 1 · 고우리섬 카페"><p>2026년 12월 4일 프리오픈한 섬 안 카페. 커피와 디저트를 짧게 즐기기 좋아요. 공식 안내는 11:00–17:00, 수·목 휴무라 토요일 후보로 적합합니다. 좌석·유모차 입장은 방문 전 확인하세요. <Link href={s.kouriCafe}>매장 공식 안내</Link></p></Option>
          <Option title="옵션 2 · Cafe FUKURUBI"><p>바다 전망 카페. 커피·라떼와 피자, 흑당 프렌치토스트를 함께 즐길 수 있어요. 정오부터 일몰 무렵까지 운영하지만 휴무일이 달마다 달라 당일 확인이 필요합니다. <Link href={s.fukurubi}>공식 메뉴·영업 안내</Link></p></Option>
          <Option title="옵션 3 · FLAP COFFEE Nago"><p>나고 쪽 복귀 길에 들를 스페셜티 커피숍. 핸드드립·라떼와 구움과자가 있어 커피 맛을 챙기고 싶을 때 좋아요. 안내 영업시간은 8:00–17:00, 목요일 휴무. 아기의자·유모차 자리는 매장에 확인하세요. <Link href={s.flap}>매장 안내</Link></p></Option>
        </OptionGroup>
        <p className={styles.small}><b>추천 조합:</b> 맑으면 TAMAYA 점심 → 대교 전망 → 고우리섬 카페. 추워지거나 비가 오면 Ocean Blue 점심 → 오션타워 → 나고 복귀 후 FLAP COFFEE. 하루에 모두 넣기보다 이동·낮잠 시간에 맞춰 고르세요.</p>
      </Card>
      <Card title="코스 B · 나고 체험 코스" label="비·추위에 편한 곳">
        <p>두 곳은 차로 가까워도 입장료와 관람 시간이 각각 들어요. 렌터카가 8시간이고 낮잠도 고려해야 하므로 <b>체험지는 한 곳을 골라</b> 여유 있게 둘러보는 편을 추천해요.</p>
        <OptionGroup title="투어">
          <Option title="옵션 1 · 나고 파인애플 파크"><p>파인애플 열차와 자동운전 카트를 타고 전시·정원·기념품점을 둘러봐요. 0세도 카트 동승 가능, 유모차 이용 가능으로 안내되어 있습니다. 10:00–18:00(최종 입장 17:30), 성인 ¥1,500·4세 미만 무료, 약 60분 이상. 비에도 운영하지만 강풍 등 악천후에는 변경될 수 있어요. <Link href={s.pineapple}>공식 FAQ·운영 정보</Link></p></Option>
          <Option title="옵션 2 · 오키나와 후르츠 랜드"><p>열대 과일 정원을 배경으로 미션을 풀며 돌아보는 실내외 탐험형 시설이에요. 파인애플 파크보다 이야기·퀴즈를 따라가는 관람에 관심 있을 때 추천합니다. 유모차 이동 구간과 대여 가능 여부, 당일 운영·요금은 공식 안내에서 확인하세요. <Link href={s.fruits}>공식 입장·운영 안내</Link></p></Option>
        </OptionGroup>
        <OptionGroup title="점심">
          <Option title="옵션 1 · 파크 안 Palm Tree"><p>파인애플 파크 안에서 바로 식사해 이동을 줄여요. 파인애플 타코라이스·카레 등이 있고, 식사 후 파인애플을 즐길 수 있어요. 공식 안내는 11:00–17:00, 예약 불필요. <Link href={s.pineapple}>레스토랑 안내</Link></p></Option>
          <Option title="옵션 2 · 오키나와 소바 우둔 나고점"><p>아기 음식 반입·좌식 공간·수유실 안내가 있는 가족 식사 후보예요. <b>추천 메뉴:</b> 소바류처럼 아기 식사와 분리해 먹기 쉬운 메뉴. 지점 운영시간·아기의자·이유식 데우기는 전화로 확인하세요. <Link href={s.udun}>매장 안내</Link></p></Option>
        </OptionGroup>
        <OptionGroup title="커피">
          <Option title="옵션 1 · FLAP COFFEE Nago"><p>나고에서 스페셜티 커피, 라떼와 구움과자를 맛볼 수 있어요. 파크 관람 후 낮잠·반납 시간에 여유가 있을 때 들르세요. 8:00–17:00 안내, 목요일 휴무. <Link href={s.flap}>매장 안내</Link></p></Option>
        </OptionGroup>
        <p className={styles.small}><b>추천 이유:</b> 날씨가 좋지 않을 때 야외 해변 시간을 줄이고, 열차·카트나 실내 전시를 중심으로 보낼 수 있어요. 두 테마파크를 모두 돌기보다 한 곳만 고르면 아기 낮잠과 식사 시간을 지키기 쉽습니다.</p>
      </Card>
      <Card title="리조트 복귀 후 · 저녁" label="운전 뒤에는 쉬기">
        <ul>
          <li><b>1순위 · 객실에서 쉬고 호텔 저녁</b> — 씻기·낮잠·아기 식사 후 호텔 안에서 먹기. 브라세리의 연말 뷔페는 편하지만 특별 요금이 높으니 1인 가격과 예약 가능 여부를 확인하세요.</li>
          <li><b>2순위 · 嘉例(카리) 오키나와 이자카야</b> — 호텔 2층의 오키나와 요리·아구 돼지 샤브샤브. 늦은 저녁보다는 아기 저녁 시간에 맞춰 운영 시각·아기의자·유아 음식 반입을 호텔에 확인하고 예약.</li>
          <li><b>3순위 · 실내 수영장 또는 방에서 휴식</b> — 겨울 운영 시간·수영 기저귀 규정은 호텔에 확인하세요. 영업하더라도 아기가 피곤하거나 아프면 객실 휴식이 가장 간단합니다. <Link href={s.orionPool}>호텔 수영장 안내</Link></li>
        </ul>
      </Card>
      <aside className={styles.note}>차량은 아기 체중·키에 맞는 후방보기 카시트를 예약하고, 현장에서 장착을 확인하세요. 일본에서는 6세 미만 카시트 사용이 의무예요. 운전자는 유효한 국제운전면허증과 여권을 챙기고, 반납 전 30–60분 여유를 두세요.</aside>
    </section>

    <section className={styles.section} id="naha">
      <h2 className={styles.sectionTitle}>12.27 일 · 나하에서 하루</h2>
      <p className={styles.sectionIntro}>셔틀 하차가 아사히바시라면 국제거리·마키시 쪽을 중심으로 짧게 이동하세요. 유모차는 큰길과 쇼핑몰, 시장 골목은 아기띠가 편합니다.</p>
      <h3 className={styles.sectionTitle}>커피 후보 5곳</h3>
      <div className={styles.grid}>
        <Card title="1 · HUU’S COFFEE" label="공간 여유"><p>마키시의 여러 층 카페. 핸드드립과 디저트, 2층 좌석이 있고 공식 소개상 좌석 수가 넉넉해 유모차를 세우기 비교적 수월한 후보예요. 좌석 층 이동은 계단일 수 있으니 유모차로 갈 층을 먼저 확인하세요. <Link href={s.huus}>공식 매장 정보</Link></p></Card>
        <Card title="2 · T&M COFFEE" label="원두·라떼"><p>마키시의 스페셜티 커피숍. 드립·에스프레소 음료와 디저트를 찾는다면 후보. 좌석·유모차 진입과 12월 27일 영업은 공식 채널에서 당일 확인하세요. <Link href={s.tm}>매장 안내</Link></p></Card>
      </div>
      <Card title="3 · Good Day for You Naha" label="스콘·케이크"><p>스콘과 케이크, 아이 메뉴가 있는 카페. 아이 공간은 예약제로 안내돼 있어 아기와 천천히 앉고 싶을 때 먼저 문의하세요. 위치·일요일 운영 및 유모차 입장은 방문 전 확인. <Link href={s.goodday}>매장 정보</Link></p></Card>
      <Card title="4 · Cafe Planta" label="유모차·디저트"><p>37석, 유모차 입장 가능 안내가 있는 마키시 카페. 팬케이크와 디저트를 맛보고 싶을 때 추천해요. 안내상 일요일 영업, 수요일 휴무(10:30–18:00)지만 방문일 운영을 확인하세요. <Link href={s.planta}>매장 안내</Link></p></Card>
      <Card title="5 · トックリキワタ珈琲店" label="핸드드립"><p>원두를 고르고 핸드드립·프렌치프레스·라떼로 마실 수 있는 커피 전문점. 키즈 음료도 있어 커피 맛을 우선하고 싶을 때 후보예요. 휴무는 영업 달력 확인, 좌석과 유모차 진입은 전화 문의를 권해요. <Link href={s.tokkuri}>메뉴·영업 안내</Link></p></Card>
      <p className={styles.small}>포토호토(Potohoto)는 커피가 유명하지만 일요일 휴무 안내라 12월 27일 후보에서 제외했어요. 카페 좌석이 만석이면 테이크아웃으로 바꾸고 실내 몰에서 쉬는 방법도 있어요.</p>

      <h3 className={`${styles.sectionTitle} ${styles.sectionTitleSpaced}`}>점심·저녁 후보</h3>
      <div className={styles.grid}>
        <Card title="A · 마이몬 스시" label="초밥"><p>국제거리·현청 앞쪽의 회전초밥. 아이 메뉴·소파석 정보가 있어 가족 식사 후보예요. 혼잡한 저녁은 예약·대기, 유아 의자와 이유식 데우기를 문의하세요. 가격은 성인 기준 예산을 넉넉히 잡는 편이 좋아요. <Link href={s.maimon}>매장·후기 정보</Link></p></Card>
        <Card title="B · POCO CAFE" label="다다미석"><p>국제거리 안 오키나와 음식·디저트 카페. 다다미석이 있어 아기와 앉기 편한 편이고, 유모차는 아래층에 두는 안내가 있어 계단 이동이 가능한지 확인하세요. 음식과 디저트를 한 곳에서 해결하기 좋습니다.</p></Card>
      </div>
      <Card title="시장 간식 · 마키시 공설시장" label="점심·구경"><p>생선·과일·튀김·오키나와 반찬을 둘러보고 일본 시장 분위기를 느끼기 좋아요. 점포별 영업시간이 달라 일요일 4번째 주 운영 여부도 출발 전 확인. 통로가 붐빌 수 있어 아기띠를 권해요. <Link href={s.makishi}>시장 공식 안내</Link></p></Card>
      <h3 className={`${styles.sectionTitle} ${styles.sectionTitleSpaced}`}>쇼핑·간식·실내 휴식</h3>
      <div className={styles.grid}>
        <Card title="국제거리·헤이와도리" label="일본 소품"><p>시사 장식, 야치문 도자기, 가챠, 베니이모 타르트·친스코·흑당·시콰사 과자 구경. 골목 상점은 유모차 회전이 불편할 수 있어 번갈아 보기.</p></Card>
        <Card title="류보 백화점 / 나하 메인플레이스" label="몰·아기용품"><p>비·추위에 쉬기 좋은 실내 쇼핑. 식품관에서 오키나와 과자, 슈퍼·드럭스토어에서 와코도 등 일본 이유식·아기 과자를 볼 수 있어요. 아기 용품 브랜드·수유실 위치는 각 매장 층 안내에서 확인. <Link href={s.ryubo}>류보 층 안내</Link> · <Link href={s.nahamainplace}>나하 메인플레이스 매장</Link></p></Card>
      </div>
      <div className={styles.grid}>
        <Card title="숙소 1 · TOKYU STAY Okinawa-Naha" label="아기 준비 편리"><p>객실에 세탁건조기와 전자레인지가 있어 이유식·젖병 준비가 편한 편. 1세 미만 아기 침대는 수량·객실 타입 제한이 있어 예약 시 꼭 요청하세요. 쓰보가와역 인근. <Link href={s.tokyoStay}>공식 객실·아기 안내</Link></p></Card>
        <Card title="숙소 2 · Hotel JAL City Naha" label="국제거리 중심"><p>국제거리 중심이라 저녁 식사와 쇼핑 동선이 짧아요. 23㎡ 이상 객실에 18개월 이하 아기 침대 대여(예약제), 1층 수유실 안내가 있습니다. 객실 크기·요금·재고를 확인하세요. <Link href={s.jalCity}>공식 어린이 서비스</Link></p></Card>
      </div>
      <aside className={styles.note}>두 호텔 모두 1박 요금은 날짜·객실·조식 포함 여부에 따라 크게 달라져요. 12월 27일 실시간 총액을 비교하고, 50만원 이내인지와 침대 요청 확정 여부를 함께 확인하세요. 가격은 여기서 고정 금액으로 약속하지 않았어요.</aside>
    </section>

    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>11개월 아기 준비</h2>
      <div className={styles.grid}>
        <Card title="이유식은 익숙한 것 + 현지 제품 조금씩"><p>평소 먹던 이유식과 숟가락을 기본으로 챙기고, 컨디션이 돌아오지 않으면 새 음식은 무리하지 않기. 일본 마트·드럭스토어에서 월령 표시가 있는 와코도 구구 키친·큐피 이유식 파우치, 쌀과자 등을 찾아볼 수 있어요. 원재료·알레르기·입자 크기를 확인하고 처음 먹는 것은 조금만 제공하세요. 고기 성분 이유식을 한국에서 반입할 때는 검역 규정을 확인하세요.</p></Card>
        <Card title="식당에서 확인할 말"><p>“ベビーカーでも入れますか？”(유모차로 들어가도 되나요?)<br />“離乳食を温めてもらえますか？”(이유식을 데워 주실 수 있나요?)<br />“子ども用の椅子はありますか？”(아기 의자가 있나요?)</p><p className={styles.small}>일본 식당은 아기 동반을 대체로 받아들이지만, 좁은 매장·카운터석·혼잡 시간은 예외예요. 입장 전에 확인하면 서로 편합니다.</p></Card>
      </div>
      <div className={styles.grid}>
        <Card title="유모차 + 아기띠"><p>공항·수족관·쇼핑몰은 유모차가 편하고, 시장·해변·붐비는 카페는 아기띠가 유용해요. 겨울 바람막이와 레인커버, 엘리베이터 위치 확인.</p></Card>
        <Card title="일본에서 꼭 사볼 간식"><p>베니이모 타르트, 친스코, 흑당 과자, 시콰사 음료·젤리, 오키나와 한정 KitKat. 귀국 전 포장지의 보관·알레르기 표시 확인.</p></Card>
      </div>
      <aside className={styles.note}>여행 직전 아기가 여전히 아프거나 먹는 양이 크게 줄어 있으면 관광보다 수분·익숙한 음식·휴식에 우선순위를 두세요. 증상이 걱정되면 여행 전에 소아과에 상담하고 복용 중인 약은 원래 포장으로 챙기세요.</aside>
    </section>

    <section className={styles.sources}>
      <h2 className={styles.sectionTitle}>공식 출처</h2>
        <div className={styles.sourceList}>
          <Link href={s.shuttle}>오키나와 에어포트 셔틀 시간표</Link>
          <Link href={s.aquarium}>츄라우미 수족관 운영시간</Link>
          <Link href={s.dream}>열대 드림센터 시설·입장료</Link>
          <Link href={s.christmas}>츄라우미 크리스마스 이벤트</Link>
          <Link href={s.orionKids}>오리온 호텔 아동 서비스·이유식</Link>
          <Link href={s.orionPool}>오리온 호텔 풀 안내</Link>
          <Link href={s.tamaya}>TAMAYA 메뉴·운영시간</Link>
          <Link href={s.oceanBlue}>고우리 오션타워·Ocean Blue 공식 안내</Link>
          <Link href={s.kouriShrimp}>KOURI SHRIMP 공식 안내</Link>
          <Link href={s.kouriCafe}>고우리섬 카페 공식 안내</Link>
          <Link href={s.fukurubi}>Cafe FUKURUBI 공식 메뉴·운영시간</Link>
          <Link href={s.pineapple}>나고 파인애플 파크 공식 FAQ</Link>
          <Link href={s.fruits}>오키나와 후르츠 랜드 공식 티켓·운영 정보</Link>
          <Link href={s.tokyoStay}>TOKYU STAY 객실·아기 서비스</Link>
          <Link href={s.jalCity}>JAL City Naha 어린이 서비스</Link>
          <Link href="https://www.maff.go.jp/aqs/english/product/import.html">일본 동식물 검역 안내</Link>
        </div>
      <p className={styles.small}>영업시간·가격·서비스는 변경될 수 있어요. 2026년 12월 예약 및 방문 직전에 각 공식 링크로 다시 확인하세요.</p>
    </section>
  </article>;
}
