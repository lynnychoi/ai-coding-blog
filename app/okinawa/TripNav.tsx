import styles from "./travel.module.css";

export default function TripNav({ active }: { active: "schedule" | "guide" }) {
  return (
    <nav className={styles.subnav} aria-label="오키나와 여행 페이지">
      <a className={active === "schedule" ? styles.active : ""} href="/okinawa">일정표</a>
      <a className={active === "guide" ? styles.active : ""} href="/okinawa/guide">장소 · 식사 · 아기 정보</a>
    </nav>
  );
}
