const bookingUrl = "https://sites.appbarber.com.br/links/viksman";
const instagramUrl = "https://www.instagram.com/viksbarbearia/";

const featuredServices = [
  { number: "01", name: "Corte", price: "R$ 40", note: "Tesoura ou máquina. Sempre no detalhe." },
  { number: "02", name: "Barba", price: "R$ 35", note: "Desenho, acabamento e cuidado." },
  { number: "03", name: "Corte + barba", price: "R$ 75", note: "Visual completo em uma visita." },
  { number: "04", name: "Tratamentos", price: "a partir de R$ 15", note: "Hidratação, selagem, luzes e mais." },
];

const allServices = [
  ["Corte simples", "R$ 25"], ["Cavanhaque", "R$ 20"], ["Sobrancelha", "R$ 15"],
  ["Acabamento / pezinho", "R$ 15"], ["Pigmentação", "R$ 40"], ["Limpeza facial", "R$ 25"],
  ["Hidratação térmica", "R$ 15"], ["Depilação à cera", "R$ 10"], ["Selagem / botox", "R$ 80"],
  ["Platinado", "R$ 120"], ["Luzes", "R$ 100"],
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="inicio">
        <nav className="nav" aria-label="Navegação principal">
          <a className="brand" href="#inicio" aria-label="Viks Man — início">
            <img src="/vks-mark.png" alt="VKS" />
            <span>MAN</span>
          </a>
          <div className="nav-links">
            <a href="#servicos">Serviços</a>
            <a href="#assina">AssinaViks</a>
            <a href="#local">Local</a>
          </div>
          <a className="nav-cta" href={bookingUrl} target="_blank" rel="noreferrer">
            Agendar <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <div className="hero-index" aria-hidden="true">01</div>
        <div className="hero-content">
          <p className="eyebrow"><span /> BARBEARIA CONTEMPORÂNEA · BETIM</p>
          <h1>
            Corte preciso.<br />
            <em>Presença</em> em dia.
          </h1>
          <div className="hero-bottom">
            <p>Um bom corte não precisa explicar nada.<br />Ele chega antes de você.</p>
            <a className="primary-cta" href={bookingUrl} target="_blank" rel="noreferrer">
              <span>Agendar horário</span>
              <span className="arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          <span>Role para descobrir</span><i />
        </div>
      </section>

      <section className="manifesto section-pad">
        <div className="section-label reveal"><span>02</span> O MÉTODO</div>
        <div className="manifesto-grid">
          <p className="manifesto-lead reveal">Sem pressa.<br />Sem fórmula.</p>
          <div className="manifesto-copy reveal">
            <p>Cada rosto pede uma leitura. Cada rotina, um corte que funcione também fora da cadeira.</p>
            <p>Na Viks Man, técnica e escuta trabalham juntas para entregar um visual limpo, preciso e seu.</p>
          </div>
        </div>
        <div className="blue-rule reveal"><span>VIKS MAN · BETIM · DESDE SEMPRE NO DETALHE</span></div>
      </section>

      <section className="work-statement" aria-label="Filosofia de trabalho">
        <div className="work-number">03</div>
        <div className="work-word work-word-one">FORMA</div>
        <div className="work-orbit" aria-hidden="true"><span>VKS</span></div>
        <div className="work-word work-word-two">FUNÇÃO</div>
        <p>O corte certo respeita seu cabelo,<br />seu rosto e o tempo que você tem.</p>
      </section>

      <section className="services section-pad" id="servicos">
        <div className="section-head reveal">
          <div className="section-label"><span>04</span> SERVIÇOS</div>
          <h2>O essencial,<br /><em>bem feito.</em></h2>
          <p>Escolha o ponto de partida. Os detalhes a gente resolve na cadeira.</p>
        </div>
        <div className="service-list">
          {featuredServices.map((service) => (
            <article className="service-row reveal" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.name}</h3>
              <p>{service.note}</p>
              <strong>{service.price}</strong>
              <a href={bookingUrl} target="_blank" rel="noreferrer" aria-label={`Agendar ${service.name}`}>↗</a>
            </article>
          ))}
        </div>
        <details className="all-services reveal">
          <summary><span>Ver todos os serviços</span><i>+</i></summary>
          <div className="all-services-grid">
            {allServices.map(([name, price]) => <p key={name}><span>{name}</span><strong>{price}</strong></p>)}
          </div>
          <small>Valores sujeitos a atualização. Confirme no agendamento.</small>
        </details>
      </section>

      <section className="membership" id="assina">
        <div className="membership-top reveal">
          <div className="section-label light"><span>05</span> ASSINAVIKS</div>
          <p>4X POR MÊS · SEGUNDA A QUINTA</p>
        </div>
        <div className="membership-title reveal">
          <h2>Visual em dia.<br /><em>O mês inteiro.</em></h2>
          <p>Você escolhe o plano.<br />A constância fica com a gente.</p>
        </div>
        <div className="plans">
          <article className="plan reveal">
            <span>01</span><h3>Corte</h3><p>4 vezes ao mês</p><strong><small>R$</small> 130</strong>
          </article>
          <article className="plan featured reveal">
            <span>02 · COMPLETO</span><h3>Corte + barba</h3><p>4 vezes ao mês</p><strong><small>R$</small> 230</strong>
          </article>
          <article className="plan reveal">
            <span>03</span><h3>Barba</h3><p>4 vezes ao mês</p><strong><small>R$</small> 110</strong>
          </article>
        </div>
        <a className="membership-cta reveal" href={bookingUrl} target="_blank" rel="noreferrer"><span>Quero conhecer os planos</span><b>↗</b></a>
      </section>

      <section className="location section-pad" id="local">
        <div className="section-label reveal"><span>06</span> ONDE ENCONTRAR</div>
        <div className="location-grid">
          <div className="location-title reveal">
            <p>VIKS MAN / VIKS BARBEARIA</p>
            <h2>Rua do Rosário,<br /><em>497.</em></h2>
            <p className="district">Angola · Betim / MG</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Rua+do+Ros%C3%A1rio+497+Angola+Betim+MG" target="_blank" rel="noreferrer">Abrir no mapa <span>↗</span></a>
          </div>
          <div className="hours reveal">
            <p className="mini-title">HORÁRIOS</p>
            <div><span>Segunda — sexta</span><strong>09h — 20h</strong></div>
            <div><span>Sábado</span><strong>08h — 18h</strong></div>
            <div className="amenities"><span>Estacionamento</span><span>Wi-Fi</span><span>Acessibilidade</span><span>Atendimento infantil</span></div>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-mark" aria-hidden="true">VKS</div>
        <p>SEU PRÓXIMO CORTE COMEÇA AQUI.</p>
        <h2>Vamos marcar?</h2>
        <div className="final-actions">
          <a className="book-big" href={bookingUrl} target="_blank" rel="noreferrer">Agendar horário <span>↗</span></a>
          <a href={instagramUrl} target="_blank" rel="noreferrer">Ver Instagram ↗</a>
        </div>
      </section>

      <footer>
        <a className="footer-brand" href="#inicio"><img src="/vks-mark.png" alt="VKS" /><span>MAN</span></a>
        <p>Rua do Rosário, 497 · Betim/MG</p>
        <p>© {new Date().getFullYear()} Viks Man</p>
      </footer>

      <a className="mobile-book" href={bookingUrl} target="_blank" rel="noreferrer">Agendar horário <span>↗</span></a>
    </main>
  );
}
