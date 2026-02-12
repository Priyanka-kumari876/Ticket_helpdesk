import styles from "./Sidebar.module.css";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>TH</div>
      <nav>
        <div className={styles.icon} data-tooltip="Tickets">
          🎫
        </div>
        <div className={styles.icon} data-tooltip="Dashboard">
          📊
        </div>
        <div className={styles.icon} data-tooltip="Settings">
          ⚙️
        </div>
      </nav>
    </aside>
  );
}
