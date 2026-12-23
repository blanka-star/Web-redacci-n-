
const services = [
  {
    title: "Redacción para medios digitales",
    text: "Artículos de actualidad, información de servicio y contenidos especializados adaptados a las necesidades de cada medio.",
  },
  {
    title: "Artículos SEO para blogs",
    text: "Contenidos originales, documentados y optimizados para buscadores, adaptados a tu público objetivo.",
  },
  {
    title: "Producción editorial recurrente",
    text: "Packs de artículos con entregas periódicas para medios, agencias y empresas que necesitan publicar contenido de forma continua.",
  },
  {
    title: "Textos web y fichas de producto",
    text: "Contenidos claros y naturales para páginas corporativas, tiendas online y proyectos digitales.",
  },
  {
    title: "Actualización y revisión de contenidos",
    text: "Revisión, ampliación y optimización de artículos y textos ya publicados.",
  },
];

const portfolio = [
  {
    category: "Decoración y lifestyle",
    title: "Cómo crear una zona chill out para el jardín, terraza, patio o balcón",
    medium: "Tendenzias",
    url: "https://tendenzias.com/hogar/como-crear-una-zona-chill-out-para-jardin-terraza-patio-balcon/",
  },
  {
    category: "Moda y consumo",
    title: "Catálogo de Zara para mujer",
    medium: "Tendenzias",
    url: "https://tendenzias.com/moda/catalogo-zara-mujer/",
  },
  {
    category: "Hogar",
    title: "Cómo decorar un baño sin taladrar",
    medium: "Tendenzias",
    url: "https://tendenzias.com/lifestyle/decorar-un-bano-sin-taladrar/",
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
          <a href="#portfolio">Portfolio</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#formulario">Contacto</a>
        </nav>

        <a className="button buttonDark" href="#formulario">
          Solicitar presupuesto
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="heroContent">
          <p className="eyebrow">
            Redacción profesional · SEO · Desde 2007
          </p>

          <h1>
            Contenidos de calidad para medios digitales, agencias y empresas.
          </h1>

          <p className="heroText">
            Artículos SEO, contenidos de actualidad y redacción especializada.
            Experiencia editorial, rigor periodístico y entregas adaptadas
            a las necesidades de tu proyecto.
          </p>

          <div className="heroButtons">
            <a className="button buttonDark" href="#formulario">
              Solicitar presupuesto
            </a>

            <a className="button buttonOutline" href="#portfolio">
              Ver trabajos publicados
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
          <h2>Soluciones de redacción para tu proyecto</h2>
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
          <p className="eyebrow">Sobre mí</p>
          <h2>Soy Blanca Espada, redactora profesional</h2>

          <p>
            Desde 2007 me dedico a la redacción de contenidos para blogs,
            páginas web y medios digitales. A lo largo de mi trayectoria
            profesional he trabajado en temáticas tan diversas como moda,
            consumo, tecnología, formación, medio ambiente y actualidad.
          </p>

          <p>
            Licenciada en Audiovisuales y con formación en redacción
            periodística, cuento con experiencia en documentación,
            optimización SEO, WordPress y edición de contenidos digitales.
          </p>

          <p>
            Con Redactiva ofrezco un servicio de redacción independiente
            para empresas, agencias y medios que necesitan contenidos
            originales, bien documentados y adaptados a sus lectores.
          </p>

          <p>
            Trabajo tanto a partir de un briefing como de forma autónoma,
            investigando cada tema y adaptando la redacción al estilo
            editorial de cada proyecto.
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

      <section className="services" id="portfolio">
        <div className="sectionHeading">
          <p className="eyebrow">Portfolio</p>
          <h2>Una selección de mis trabajos publicados</h2>
          <p>
            Artículos de diferentes temáticas que forman parte de
            mi trayectoria como redactora digital.
          </p>
        </div>

        <div
          className="serviceGrid"
          style={{
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
          }}
        >
          {portfolio.map((article) => (
            <article className="serviceCard" key={article.url}>
              <p className="eyebrow">{article.category}</p>

              <h3>{article.title}</h3>

              <p>Publicado en {article.medium}</p>

              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "20px",
                  fontWeight: 600,
                  color: "#142d44",
                }}
              >
                Leer artículo →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <div>
          <p className="ctaSmall">¿Tienes un proyecto?</p>
          <h2>Hablemos de tus próximos contenidos</h2>
          <p>
            Tanto si necesitas un artículo puntual como una colaboración
            editorial recurrente, prepararé una propuesta adaptada a tu
            proyecto.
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
                <option>Redacción para medios digitales</option>
                <option>Packs de artículos semanales</option>
                <option>Textos para páginas web</option>
                <option>Fichas de producto</option>
                <option>Revisión y actualización de contenidos</option>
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
              placeholder="Temática, número de artículos, extensión, frecuencia de publicación, plazos..."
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

        <p>Redacción profesional, SEO y contenidos digitales.</p>

        <a href="mailto:blancaebarba77@gmail.com">
          blancaebarba77@gmail.com
        </a>
      </footer>
    </main>
  );
}
