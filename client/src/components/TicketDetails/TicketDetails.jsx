import ReplyEditor from "../ReplyEditor/ReplyEditor";
import styles from "./TicketDetails.module.css";

export default function TicketDetails({ ticket }) {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <span className={styles.ticketId}>CAP-{ticket._id.slice(-4)}</span>
        <h2>{ticket.title}</h2>
      </div>

      <p className={styles.description}>
        {ticket.description || "No description provided."}
      </p>

      <ReplyEditor ticketId={ticket._id} />
    </section>
  );
}
