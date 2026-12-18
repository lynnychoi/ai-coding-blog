import type { Metadata } from "next";
import TripNav from "./TripNav";
import { days, sourceLinks } from "./travel-data";
import styles from "./travel.module.css";

export const metadata: Metadata = {
  title: "오키나와 가족 여행 일정 | Lynn.ai",
  description: "2026년 12월 24일부터 28일까지, 11개월 아기와 함께하는 오키나와 여행 일정",
  openGraph: { title: "오키나와 가족 여행 일정", description: "2026.12.24–28 · 아기와 함께 보는 일정표", url: "https://ai-coding-blog.vercel.app/okinawa", siteName: "Lynn.ai", locale: "ko_KR", type: "article" },
};

export default function OkinawaSchedule() {
  return <article className={styles.page}>
    <header className={styles.hero}>
      <p className={styles.eyebrow}>FAMILY TRIP · OKINAWA</p>
      <h1 className={styles.title}>오키나와 여행</h1>
      <p className={styles.lead}>2026년 12월 24일–28일 · 부부와 11개월 아기<br />모토부 리조트 3박 + 나하 1박</p>
    </header>
    <TripNav active="schedule" />
    <div className={styles.summary}>
      <div><strong>12.24–26</strong><span>오리온 모토부 리조트</span></div>
      <div><strong>12.26</strong><span>렌터카 8시간 · 북부 선택 코스</span></div>
      <div><strong>12.27–28</strong><span>나하 1박 · 12.28 13:30 출발</span></div>
    </div>
    {days.map(day => <section className={styles.day} key={day.date}>
      <div className={styles.dayHead}><h2 className={styles.dayDate}>{day.date}</h2><span className={styles.dayWeek}>{day.weekday}</span></div>
      <p className={styles.area}>{day.area}</p>
      {day.stops.map((stop, index) => <div className={styles.stop} key={`${day.date}-${index}`}>
        <h3 className={styles.stopTitle}>{stop.title}</h3>{stop.time && <span className={styles.time}>{stop.time}</span>}
        {stop.detail && <p className={styles.stopDetail}>{stop.detail}</p>}
      </div>)}
      {(day.date === "12.25" || day.date === "12.26" || day.date === "12.27") && <a className={styles.detailLink} href={`/okinawa/guide#${day.date === "12.25" ? "aquarium" : day.date === "12.26" ? "north" : "naha"}`}>이 날 자세히 보기</a>}
    </section>)}
    <aside className={styles.note}>셔틀 시각은 2026년 10월 15일–2027년 1월 31일 공식 시간표 기준입니다. 도로 상황과 운행 변경을 출발 전에 다시 확인하세요. <a className={styles.link} href={sourceLinks.shuttle} target="_blank" rel="noreferrer">공식 시간표</a></aside>
    <a className={styles.detailLink} href="/okinawa/guide">식사 · 카페 · 아기 정보와 선택 코스 보기</a>
  </article>;
}
