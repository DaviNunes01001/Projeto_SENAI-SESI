
import styles from "./Home.module.css";

// Apresenta os principais usos da plataforma na página inicial.
export default function Home({ onNavigate }) {
  function handleQuestoesNavigation(event) {
    if (typeof onNavigate === "function") {
      onNavigate(event, "/questoes");
      return;
    }

    window.location.href = "/questoes";
  }

  function handleQuestoesCardKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleQuestoesNavigation(event);
    }
  }


  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1>Estude Matemática com questões organizadas</h1>
        <p>
          Projeto SESI SENAI para busca e estudo de questões de matemática.
        </p>
      </section>

      <section className={styles.section}>
        <div className={styles.grid}>
          <article className={`${styles.card} ${styles.cardStatic}`}>
            <header className={styles.cardHeader}>
              <span className={styles.cardIndex} aria-hidden="true">01</span>
              <h2>Tópicos</h2>
            </header>
            <p>O site tem como temática central o estudo de geometria espacial com foco em pirâmides, como cobrado no ENEM e em outros vestibulares.</p>
            <span className={styles.cardTag}>Conteúdo-base</span>
          </article>

          <article
            className={`${styles.card} ${styles.cardNavigable}`}
            role="link"
            tabIndex={0}
            onClick={handleQuestoesNavigation}
            onKeyDown={handleQuestoesCardKeyDown}
            aria-label="Abrir página de questões"
          >
            <header className={styles.cardHeader}>
              <span className={styles.cardIndex} aria-hidden="true">02</span>
              <h2>Questões</h2>
            </header>
            <p>Consulte nossa aba de questões disponíveis pela API, com mais de 30 questões sobre geometria.</p>
            <span className={styles.cardBadge}>Acesso rápido</span>
            <span className={styles.cardAction}>Acessar questões</span>
          </article>

          <article className={`${styles.card} ${styles.cardStatic}`}>
            <header className={styles.cardHeader}>
              <span className={styles.cardIndex} aria-hidden="true">03</span>
              <h2>Pesquisa e prova</h2>
            </header>
            <p>Filtre questões e monte listas de estudo.</p>
            <span className={styles.cardTag}>Organização</span>
          </article>

          <article className={`${styles.card} ${styles.cardStatic}`}>
            <header className={styles.cardHeader}>
              <span className={styles.cardIndex} aria-hidden="true">04</span>
              <h2>Vantagem</h2>
            </header>
            <p>Melhore, aprenda e se destaque!</p>
            <span className={styles.cardTag}>Resultado</span>
          </article>

          <article className={`${styles.card} ${styles.cardStatic}`}>
            <header className={styles.cardHeader}>
              <span className={styles.cardIndex} aria-hidden="true">05</span>
              <h2>Profissionais</h2>
            </header>
            <p>Veja as questões corrigidas passo a passo, com comentários detalhados feitos por nossos profissionais.</p>
            <span className={styles.cardTag}>Suporte</span>
          </article>

          <article className={`${styles.card} ${styles.cardStatic}`}>
            <header className={styles.cardHeader}>
              <span className={styles.cardIndex} aria-hidden="true">06</span>
              <h2>Facilidade</h2>
            </header>
            <p>Um site simples e de fácil utilização para todos.</p>
            <span className={styles.cardTag}>Acessibilidade</span>
          </article>
        </div>
      </section>
    </main>
  );
}
