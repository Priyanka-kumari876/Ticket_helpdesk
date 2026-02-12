import Sidebar from "../components/Sidebar/Sidebar";
import TicketList from "../components/TicketList/TicketList";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <Sidebar />
      <TicketList />
      <div />
    </div>
  );
}
