import { useEffect, useState } from "react";
import api from "../../services/api";
import styles from "./ReplyEditor.module.css";

export default function ReplyEditor({ ticketId }) {
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);

  useEffect(() => {
    api.get(`/comments/${ticketId}`).then((res) => setComments(res.data));
  }, [ticketId]);

  const submit = async () => {
    const { data } = await api.post("/comments", {
      ticketId,
      content,
      isPrivate,
    });
    setComments([...comments, data]);
    setContent("");
  };

  return (
    <>
      <div className={styles.tabs}>
        <button onClick={() => setIsPrivate(false)}>Public Reply</button>
        <button onClick={() => setIsPrivate(true)}>Private Note</button>
      </div>

      <textarea
        rows="4"
        placeholder="Write a reply..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button onClick={submit}>Send</button>

      {comments.map((c) => (
        <div key={c._id} className={styles.comment}>
          <strong>{c.author?.name}</strong>
          {c.isPrivate && " (Private)"}
          <p>{c.content}</p>
        </div>
      ))}
    </>
  );
}
