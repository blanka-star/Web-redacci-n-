const services = [
  {
    title: "Artículos SEO",
    text: "Contenido optimizado para atraer tráfico cualificado y mejorar tu posicionamiento.",
  },
  {
    title: "Textos para páginas web",
    text: "Textos claros, persuasivos y alineados con tu marca para convertir visitantes en clientes.",
  },
  {
    title: "Fichas de producto",
    text: "Descripciones que informan, destacan beneficios y ayudan a vender mejor.",
  },
  {
    title: "Revisión y mejora de textos",
    text: "Corrijo, optimizo y mejoro tus textos para que comuniquen con más claridad.",
  },
  {
    title: "Contenidos para marcas y negocios",
    text: "Contenido estratégico para blogs, newsletters, redes sociales y otros canales.",
  },
];

const process = [
  "Cuéntame tu proyecto",
  "Definimos el enfoque",
  "Redacto tu contenido",
  "Recibes tu texto listo",
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <div className="logo">REDACTIVA</div>

        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#sobre-mi">Sobre nosotros</a>
          <a href="#formulario">Contacto</a>
        </nav>

        <a className="button buttonDark" href="#formulario">
          Solicitar presupuesto
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="heroContent">
          <p className="eyebrow">Redacción profesional · SEO · Contenidos</p>

          <h1>
            Redacción digital que
            <br />
            posiciona, conecta y convierte.
          </h1>

          <p className="heroText">
            Artículos SEO, textos web, fichas de producto y contenidos
            profesionales adaptados a tu marca.
          </p>

          <div className="heroButtons">
            <a className="button buttonDark" href="#servicios">
              Ver servicios
            </a>

            <a className="button buttonOutline" href="#formulario">
              Contactar
            </a>
          </div>
        </div>

        <div className="heroVisual">
          <img
            src="/redactiva-hero.png"
            alt="Espacio de trabajo de Redactiva"
            className="heroImage"
          />
        </div>
      </section>

      <section className="services" id="servicios">
        <div className="sectionHeading">
          <p className="eyebrow">Servicios</p>
          <h2>Textos pensados para conseguir resultados</h2>
        </div>

        <div className="serviceGrid">
          {services.map((service) => (
            <article className="serviceCard" key={service.title}>
              <div className="serviceIcon">✎</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="strategy" id="sobre-mi">
        <div>
          <p className="eyebrow">Sobre Redactiva</p>
          <h2>Contenido profesional con estrategia</h2>

          <p>
            En Redactiva creamos contenidos que no solo suenan bien. Cada texto
            responde a un objetivo: comunicar con claridad, construir confianza
            y generar resultados.
          </p>

          <p>
            Trabajamos para entender la marca, la audiencia y sus objetivos, y
            convertir todo eso en textos útiles, naturales y preparados para
            funcionar en internet.
          </p>
        </div>

        <div className="process">
          <h2>Así es el proceso</h2>

          <div className="processGrid">
            {process.map((step, index) => (
              <div className="processStep" key={step}>
                <span>{index + 1}</span>
                <h3>{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div>
          <p className="ctaSmall">¿Tienes un proyecto?</p>
          <h2>¿Hablamos sobre lo que necesitas?</h2>
          <p>
            Cuéntame qué contenido buscas y prepararemos una propuesta adaptada
            a tu proyecto.
          </p>
        </div>

        <a className="button buttonCoral" href="#formulario">
          Pedir presupuesto
        </a>
      </section>

      <section className="contactSection" id="formulario">
        <div className="contactIntro">
          <p className="eyebrow">Contacto</p>
          <h2>Cuéntame qué necesitas</h2>

          <p>
            Explícame brevemente tu proyecto y te responderé con una propuesta
            adaptada a lo que buscas.
          </p>
        </div>

        <form
          className="contactForm"
          action="https://formspree.io/f/mvkozrer"
          method="POST"
        >
          <div className="formRow">
            <div className="formGroup">
              <label htmlFor="name">Nombre</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Tu nombre"
                required
              />
            </div>

            <div className="formGroup">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="tu@email.com"
                required
              />
            </div>
          </div>

          <div className="formRow">
            <div className="formGroup">
              <label htmlFor="project">Empresa o proyecto</label>
              <input
                id="project"
                name="project"
                type="text"
                placeholder="Nombre de tu proyecto"
              />
            </div>

            <div className="formGroup">
              <label htmlFor="service">¿Qué necesitas?</label>

              <select id="service" name="service">
                <option>Artículos SEO</option>
                <option>Textos para página web</option>
                <option>Fichas de producto</option>
                <option>Revisión y mejora de textos</option>
                <option>Contenido recurrente</option>
                <option>Otro</option>
              </select>
            </div>
          </div>

          <div className="formGroup">
            <label htmlFor="budget">Presupuesto aproximado</label>

            <select id="budget" name="budget">
              <option>Prefiero comentarlo</option>
              <option>Menos de 200 €</option>
              <option>200 € - 500 €</option>
              <option>500 € - 1.000 €</option>
              <option>Más de 1.000 €</option>
            </select>
          </div>

          <div className="formGroup">
            <label htmlFor="message">Cuéntame sobre tu proyecto</label>

            <textarea
              id="message"
              name="message"
              rows={7}
              placeholder="Qué necesitas, qué tipo de negocio tienes, plazos, objetivos..."
              required
            />
          </div>

          <button className="button buttonDark" type="submit">
            Enviar solicitud
          </button>
        </form>
      </section>

      <footer className="footer">
        <div className="logo">REDACTIVA</div>

        <p>Redacción digital, SEO y contenidos profesionales.</p>

        <p>blancaebarba77@gmail.com</p>
      </footer>
    </main>
  );
}