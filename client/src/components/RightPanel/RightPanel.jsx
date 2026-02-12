import styles from "./RightPanel.module.css";

export default function RightPanel({ ticket }) {
  return (
    <aside className={styles.panel}>
      <label>Status</label>
      <select value={ticket.status}>
        <option>To Do</option>
        <option>In Progress</option>
        <option>Done</option>
      </select>

      <label>Priority</label>
      <select value={ticket.priority}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <label>Ticket Type</label>
      <select>
        <option>Task</option>
      </select>
    </aside>
  );
}
