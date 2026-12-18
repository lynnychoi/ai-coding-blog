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

export default function OkinawaGuide() {
  return <article className={styles.page}>
    <header className={styles.hero}>
      <p className={styles.eyebrow}>TRAVEL NOTES · WITH BABY</p>
      <h1 className={styles.title}>장소 · 식사 · 아기 정보</h1>
      <p className={styles.lead}>한곳을 정답처럼 고르지 않고, 날씨와 아기 컨디션에 맞춰 고를 수 있도록 가까운 선택지와 이유를 적었어요.</p>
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
        <Card title="점심 1 · 이노(イノー)" label="식사 선택"><p>해양박공원 안의 오키나와 요리 뷔페. 메뉴를 나눠 먹기 편한 선택지지만, 크리스마스 운영·요금·유아용 의자와 혼잡 여부는 당일 전에 확인하세요.</p></Card>
        <Card title="점심 2 · 오션블루" label="가벼운 식사"><p>수족관 안 대형 수조를 보며 쉬어가기 좋은 카페. 좌석 대기 가능성이 있어, 아기 식사 시간을 우선하면 이노와 비교해 선택하세요.</p></Card>
      </div>
      <div className={styles.grid}>
        <Card title="크리스마스 수조 · 산타 촬영"><p>공식 행사 안내에는 12월 24·25일 10:00, 12:00, 14:00 회차가 올라와 있어요. 수조 전시와 촬영은 무료 안내지만, 촬영 대기·당일 변경을 확인하고 하나만 골라 관람하면 부담이 적어요. <Link href={s.christmas}>2026 크리스마스 행사</Link></p></Card>
        <Card title="무료 돌고래 쇼"><p>오키짱 극장은 수족관 외부라 날씨와 바람이 괜찮을 때 선택하세요. 공연 시각은 날짜별 공식 일정 확인. 유모차 이동은 편하지만 객석에서 아기를 안고 관람할 수 있어 겉옷을 챙기세요. <Link href="https://oki-churaumi.jp/area/surrounding-area/okityan-theater/">공연 안내</Link></p></Card>
      </div>
      <Card title="별도 실내 선택 · 열대 드림센터" label="식물원"><p>수족관 옆 온실 식물원으로 난·열대 꽃과 과일, 카페를 볼 수 있어요. 공식 안내는 약 1시간 체험, 성인 ¥760·중학생 이하 무료. 시설 대부분은 유모차 이동 가능하고 엘리베이터도 있어요. 2026년 7월부터 매주 수요일 휴관(12월 25일은 금요일). 수족관과 둘 다 보기보다 아기 컨디션에 맞춰 하나를 고르세요. <Link href={s.dream}>시설·요금 안내</Link> · <Link href={s.dreamAccess}>유모차·접근성 안내</Link></p></Card>
      <aside className={styles.note}>저녁은 리조트 브라세리 뷔페가 가장 간편하지만, 12월 24일–1월 3일 성인 특별 메뉴가 ¥8,000으로 안내돼요. 예약과 아기 요금은 직접 확인하세요. 부담되면 호텔의 다른 식당이나 객실 휴식으로 바꿔도 충분합니다. <Link href={s.orionHoliday}>연말 메뉴</Link> · <Link href={s.orionRestaurant}>레스토랑 안내</Link></aside>
    </section>

    <section className={styles.section} id="north">
      <h2 className={styles.sectionTitle}>12.26 토 · 북부 렌터카 8시간</h2>
      <p className={styles.sectionIntro}>아래 A·B 중 하나만 고르는 날이에요. A는 바다 풍경과 식사, B는 비·추위에 대응하기 좋은 테마파크 중심이에요. 실제 이동 시간은 도로·주차·수유·기저귀 교체 시간을 포함해 여유 있게 잡으세요.</p>
      <Card title="코스 A · 고우리섬과 바다" label="날씨가 맑을 때">
        <ul>
          <li><b>점심 · 쿠루마에비 키친 TAMAYA</b> — 고우리대교 바로 근처. 직접 키운 보리새우를 튀김·새우덮밥 등으로 먹는 식당이에요. 11:30–18:00 L.O., 공식 안내상 연중무휴. 식사와 기저귀 교체 뒤 다리 전망을 보러 가기 좋아요. <Link href={s.tamaya}>공식 영업 안내</Link></li>
          <li><b>고우리대교 전망</b> — 다리를 건너며 바다 풍경을 보고, 바람이 강하면 차에서 내리는 시간을 짧게 하세요. 해변은 모래 구간과 계단이 있어 유모차보다 아기띠가 편합니다.</li>
          <li><b>실내 선택 · 고우리 오션타워</b> — 조개 전시관·실내 전망 공간과 카페가 있어 바람이 차가울 때 쉬기 좋아요. 성인 입장료와 운영 시각은 방문 전 확인. 카페에서 피자·과일 디저트도 선택할 수 있어 아이와 나눠 먹기 편합니다. <Link href="https://www.kouri-oceantower.com/english/">공식 시설 안내</Link></li>
          <li><b>간단 대안 · 쉬림프 웨건</b> — 새우 플레이트와 바다 전망이 매력적이지만, 테라스 이동에 계단·대기가 있을 수 있어 유모차 중심이면 TAMAYA를 우선 추천해요. 포장 가능 여부는 당일 확인.</li>
          <li><b>커피 · FLAP COFFEE Nago</b> — 스페셜티 원두, 핸드드립·라떼와 구움과자. 유아 동반 후기가 있고 나고 시내 쪽이라 복귀 전에 들르는 후보예요. 목요일 휴무 안내가 있어 토요일 영업을 출발 전에 재확인하세요. <Link href={s.flap}>매장 안내</Link></li>
        </ul>
        <p className={styles.small}>추천 이유: 전망과 오키나와 북부의 바다를 경험하면서, 식사는 다리 근처 한 곳으로 묶어 차 이동을 줄일 수 있어요. 다만 비·강풍에는 바깥 관람이 짧아질 수 있습니다.</p>
      </Card>
      <Card title="코스 B · 나고 실내·테마파크" label="비·추위 대안">
        <p>나고 파인애플 파크와 오키나와 후르츠 랜드는 가까워 같은 날 둘 다 가능하지만, 8시간 렌터카와 아기 낮잠을 생각하면 <b>둘 중 한 곳만 여유 있게</b> 보는 편을 추천해요.</p>
        <ul>
          <li><b>선택 1 · 나고 파인애플 파크</b> — 자동 운전 파인애플 카트와 파인애플 열차, 실내 전시·상점. 공식 요금은 성인 ¥1,500, 4세 미만 무료, 10:00–18:00(최종 입장 17:30), 관람 약 60분 이상. 유모차 이용 가능, 0세도 카트 탑승 가능으로 안내돼 있어요. 바깥 산책 구간도 있으니 비옷·겉옷 준비. <Link href={s.pineapple}>공식 FAQ·운영 정보</Link></li>
          <li><b>점심 선택</b> — 파크 안 레스토랑 Palm Tree(11:00–17:00 안내)에서 쉬거나, 메뉴가 맞지 않으면 오키나와 소바집 우둔(御殿) 나고점으로 이동. 우둔은 아기 음식 반입·좌식 공간·수유실 안내가 있어 가족 식사에 적합하지만, 지점 운영시간과 유아 의자는 방문 전 전화로 확인하세요. <Link href={s.udun}>우둔 안내</Link></li>
          <li><b>선택 2 · 오키나와 후르츠 랜드</b> — 열대 과일 농원 배경의 퀴즈형 스토리 탐험과 새 체험, 과일 카페. 공식 요금은 성인 ¥1,200, 4세 미만 무료, 10:00–18:00(최종 입장 17:30). 비에도 둘러볼 수 있지만 정원·이동 구간이 있어 우산보다 유모차 레인커버가 편해요. 유모차 대여는 제한 수량. <Link href={s.fruits}>공식 입장·운영 안내</Link></li>
          <li><b>커피 대안 · FLAP COFFEE Nago</b> — 영업 중이고 낮잠·시간이 맞을 때만 들르기. 커피만 마시러 우회하는 곳으로 잡지는 않는 편이 좋아요.</li>
        </ul>
        <p className={styles.small}>추천 이유: 실내 전시·차량형 어트랙션이 있어 날씨가 나쁠 때 고우리 해변보다 일정 조정이 쉬워요. 둘 다 입장료·추가 구매가 생길 수 있어 한 곳 선택이 아기에게도 덜 피곤합니다.</p>
      </Card>
      <Card title="리조트 복귀 후 · 저녁 선택" label="운전 뒤에는 쉬기">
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
        <Card title="B · POCO CAFE" label="좌식 선택"><p>국제거리 안 오키나와 음식·디저트 카페. 다다미석이 있어 아기와 앉기 편한 편이고, 유모차는 아래층에 두는 안내가 있어 계단 이동이 가능한지 확인하세요. 음식과 디저트를 한 곳에서 해결하기 좋습니다.</p></Card>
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
