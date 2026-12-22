import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { formatPostDate } from "@/lib/dates";
import styles from "./PostCard.module.css";

export default function PostCard({ post, priority = false }) {
  return (
    <article className={styles.card}>
      <Link href={post.path} className={styles.media} tabIndex={-1} aria-hidden="true">
        {post.image ? (
          <Image
            src={post.image.src}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={styles.image}
            priority={priority}
          />
        ) : (
          <span className={styles.placeholder}>
            <Icon name="flask" size={40} />
          </span>
        )}
      </Link>

      <div className={styles.body}>
        <p className={styles.meta}>
          {post.categories[0] ? <span className={styles.category}>{post.categories[0]}</span> : null}
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span>{post.readingMinutes} min read</span>
        </p>

        <h3 className={styles.title}>
          <Link href={post.path} className={styles.titleLink}>
            {post.title}
          </Link>
        </h3>

        {post.excerpt ? <p className={styles.excerpt}>{post.excerpt}</p> : null}

        <span className={styles.more}>
          Read article
          <Icon name="arrowRight" size={16} />
        </span>
      </div>
    </article>
  );
}