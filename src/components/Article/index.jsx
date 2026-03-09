import styles from "./article.module.css";

const Article = () => {
  return (
    <div className={styles.article}>
      <h3 className={styles.title}>Article</h3>
      <p className={styles.content}>
        Article content goes here, and I hope this line is long enough!
      </p>
    </div>
  );
};
export default Article;
