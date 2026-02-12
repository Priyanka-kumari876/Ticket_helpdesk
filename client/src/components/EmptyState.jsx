import styles from "./EmptyState.module.css";

export default function EmptyState() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.icon}>🎫</div>
        <h3 className={styles.title}>No Ticket Selected</h3>
        <p className={styles.description}>
          Select a ticket from the list to view its details and manage
          conversations.
        </p>
      </div>
    </div>
  );
}
