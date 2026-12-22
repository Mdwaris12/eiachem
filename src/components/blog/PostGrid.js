import PostCard from "./PostCard";
import styles from "./PostGrid.module.css";

export default function PostGrid({ posts, priorityCount = 0 }) {
  return (
    <ul className={styles.grid}>
      {posts.map((post, index) => (
        <li key={post.id}>
          <PostCard post={post} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  );
}