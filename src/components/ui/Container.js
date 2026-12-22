import { cn } from "@/lib/utils";
import styles from "./Container.module.css";

export default function Container({ as: Tag = "div", className, children, ...rest }) {
  return (
    <Tag className={cn(styles.container, className)} {...rest}>
      {children}
    </Tag>
  );
}
