import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import TicketDetails from "../components/TicketDetails/TicketDetails";
import RightPanel from "../components/RightPanel/RightPanel";
import styles from "./Ticket.module.css";

export default function Ticket() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    api.get(`/tickets/${id}`).then((res) => setTicket(res.data));
  }, [id]);

  if (!ticket) return null;

  return (
    <div className={styles.wrapper}>
      <TicketDetails ticket={ticket} />
      <RightPanel ticket={ticket} />
    </div>
  );
}
