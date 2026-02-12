import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import styles from "./TicketList.module.css";

export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/tickets").then((res) => setTickets(res.data));
  }, []);

  return (
    <div className={styles.list}>
      {tickets.map((t) => (
        <div
          key={t._id}
          className={styles.ticket}
          onClick={() => navigate(`/tickets/${t._id}`)}
        >
          <div className={styles.id}>CAP-{t._id.slice(-4)}</div>
          <div className={styles.title}>{t.title}</div>
          <div className={styles.meta}>
            {t.status} • {t.priority}
          </div>
          <div
            className={`${styles.priority} ${
              t.priority === "High"
                ? styles.priorityHigh
                : t.priority === "Medium"
                  ? styles.priorityMedium
                  : styles.priorityLow
            }`}
          >
            {t.priority}
          </div>
        </div>
      ))}
    </div>
  );
}
