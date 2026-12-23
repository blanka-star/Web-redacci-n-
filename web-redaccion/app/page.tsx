
const services = [
  {
    title: "Redacción para medios digitales",
    text: "Artículos de actualidad, información de servicio y contenidos especializados adaptados a cada medio.",
  },
  {
    title: "Artículos SEO para blogs",
    text: "Contenidos originales, documentados y optimizados para buscadores.",
  },
  {
    title: "Producción editorial recurrente",
    text: "Packs de artículos con entregas periódicas para medios, agencias y empresas.",
  },
  {
    title: "Textos web y fichas de producto",
    text: "Contenidos para páginas corporativas, tiendas online y proyectos digitales.",
  },
  {
    title: "Actualización y revisión de contenidos",
    text: "Revisión, ampliación y optimización de artículos ya publicados.",
  },
];

 const portfolio = [
  {
    category: "Belleza",
    title: "Ventajas e inconvenientes de los champús sin sulfatos",
    medium: "Tendenzias",
    image: "/01-tendenzias.png",
    url: "https://tendenzias.com/belleza/champu-sin-sulfatos-ventajas-e-inconvenientes/",
  },
  {
    category: "Medio ambiente y energía",
    title: "¿Qué tipo de gasolina contamina menos?",
    medium: "El Blog Verde",
    image: "/02-combustible.png",
    url: "https://elblogverde.com/descubriendo-el-combustible-del-futuro-que-tipo-de-gasolina-contamina-menos/",
  },
  {
    category: "Economía y pensiones",
    title: "El sistema de pensiones y su sostenibilidad",
    medium: "OKDIARIO",
    image: "/03-pensiones.png",
    url: "https://okdiario.com/economia/santiago-nino-becerra-economista-sistema-pensiones-no-sostenible-no-esta-recaudando-lo-que-tiene-que-recaudar-pagarlas-21452350",
  },
  {
    category: "Consumo y distribución",
    title: "La expansión de los supermercados Action en España",
    medium: "OKDIARIO",
    image: "/04-consumo.png",
    url: "https://okdiario.com/economia/consumo/llegado-reventar-lidl-carrefour-supermercado-holandes-que-esta-expandiendo-espana-tiene-ofertas-nunca-vistas-21406541",
  },
  {
    category: "Salud y nutrición",
    title: "Cinco tipos de arroz y diabetes",
    medium: "Metabolic",
    image: "/05-metabolic.png",
    url: "https://okdiario.com/metabolic/dietetica/si-tienes-diabetes-estos-5-tipos-de-arroz-son-mejores-que-el-blanco-12775872/",
  },
  {
    category: "Historia y cultura",
    title: "El misterio de la desaparición de Agatha Christie",
    medium: "SobreHistoria",
    image: "/06-sobrehistoria.png",
    url: "https://sobrehistoria.com/el-misterio-de-la-desaparicion-de-agatha-christie-que-ocurrio-esos-dias/",
  },
];

const process = [
  "Cuéntanos tu proyecto",
  "Definimos el enfoque",
  "Preparamos tus contenidos",
  "Recibes tus textos listos",
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <div className="logo">REDACTIVA</div>

        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#packs">Packs SEO</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#blog">Blog</a>
          <a href="#sobre-mi">Sobre Redactiva</a>
          <a href="#formulario">Contacto</a>
        </nav>

        <a className="button buttonDark" href="#formulario">
          Solicitar presupuesto
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="heroContent">
          <p className="eyebrow">
            Estudio de redacción digital y SEO
          </p>

          <h1>
            Contenidos de calidad para medios digitales, agencias y empresas.
          </h1>

          <p className="heroText">
            Artículos SEO, contenidos de actualidad y redacción especializada.
            Experiencia editorial desde 2007, rigor periodístico y entregas
            adaptadas a las necesidades de tu proyecto.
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
<section className="services" id="packs">
  <div className="sectionHeading">
    <p className="eyebrow">Packs de artículos SEO</p>
    <h2>Contenido profesional cada semana</h2>
    <p>
      Soluciones de redacción recurrente para medios digitales,
      agencias, empresas y blogs.
    </p>
  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
      gap: "24px"
    }}
  >
    {[
      {
        name: "Pack Esencial",
        price: "75 €",
        volume: "5 artículos semanales",
        text: "Para blogs, pequeñas empresas y proyectos que necesitan publicar con regularidad."
      },
      {
        name: "Pack Profesional",
        price: "300 €",
        volume: "20 artículos semanales",
        text: "Para agencias, medios digitales y empresas con una producción de contenido constante."
      },
      {
        name: "Pack Editorial",
        price: "450 €",
        volume: "30 artículos semanales",
        text: "Para medios y proyectos digitales con un elevado volumen de publicación."
      },
      {
        name: "Pack a medida",
        price: "Consultar",
        volume: "Volumen personalizado",
        text: "Adaptamos las tarifas, la frecuencia y las entregas a las necesidades de tu proyecto."
      }
    ].map((pack) => (
      <article
        className="serviceCard"
        key={pack.name}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px"
        }}
      >
        <h3>{pack.name}</h3>

        <p
          style={{
            fontSize: "36px",
            fontWeight: 700,
            color: "#142d44"
          }}
        >
          {pack.price}
        </p>

        <p>
          {pack.price === "Consultar"
            ? "Presupuesto personalizado"
            : "Por semana"}
        </p>

        <strong>{pack.volume}</strong>

        <p>{pack.text}</p>

        <a
          className="button buttonDark"
          href="#formulario"
          style={{ marginTop: "auto" }}
        >
          Solicitar presupuesto
        </a>
      </article>
    ))}
  </div>

  <div
    style={{
      marginTop: "40px",
      padding: "30px",
      background: "#ffffff",
      borderRadius: "12px"
    }}
  >
    <h3>¿Qué incluyen nuestros packs?</h3>

    <ul
      style={{
        lineHeight: 2,
        paddingLeft: "22px",
        marginTop: "16px"
      }}
    >
      <li>Artículos de 600 a 800 palabras.</li>
      <li>Documentación y redacción original.</li>
      <li>Titular y estructura optimizados para SEO.</li>
      <li>Subtítulos H2, H3 y metadescripción.</li>
      <li>Adaptación a la línea editorial del cliente.</li>
      <li>Una ronda de correcciones.</li>
      <li>Entregas semanales programadas.</li>
    </ul>

    <h3 style={{ marginTop: "25px" }}>
      ¿Necesitas otro volumen de contenidos?
    </h3>

    <p style={{ marginTop: "12px", lineHeight: 1.8 }}>
      Las tarifas son orientativas. Ofrecemos presupuestos
      personalizados en función del volumen, la temática,
      la frecuencia de entrega y la duración de la
      colaboración. Los servicios adicionales y los
      impuestos aplicables se detallarán en el presupuesto.
    </p>

    <a
      className="button buttonCoral"
      href="#formulario"
      style={{ marginTop: "20px" }}
    >
      Solicitar una propuesta personalizada
    </a>
  </div>
</section>
      <section className="strategy" id="sobre-mi">
        <div>
          <p className="eyebrow">Sobre Redactiva</p>
          <h2>Experiencia editorial al servicio de tu proyecto</h2>

          <p>
            Redactiva es un estudio independiente de redacción digital
            especializado en la creación de contenidos para medios,
            agencias y empresas.
          </p>

          <h3 style={{ marginTop: "24px" }}>
            Blanca Espada, fundadora de Redactiva
          </h3>

          <p>
            Desde 2007 me dedico a la redacción de contenidos para blogs,
            páginas web y medios digitales. A lo largo de mi trayectoria
            profesional he trabajado en temáticas como moda, consumo,
            tecnología, formación, medio ambiente y actualidad.
          </p>

          <p>
            Licenciada en Audiovisuales y con formación en redacción
            periodística, cuento con experiencia en documentación,
            optimización SEO, WordPress y edición de contenidos digitales.
          </p>

          <p>
            Redactiva nace con el objetivo de ofrecer un servicio editorial
            profesional y flexible, capaz de adaptarse a las necesidades
            y al crecimiento de cada proyecto.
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
          <h2>Trabajos publicados</h2>

          <p>
            Una selección de artículos de Blanca Espada publicados
            en medios digitales y portales especializados.
          </p>
        </div>

        <div
          className="serviceGrid"
          style={{
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          }}
        >
          {portfolio.map((article) => (
            <article
              className="serviceCard"
              key={article.image}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                overflow: "hidden",
              }}
            >
              <a
                href={article.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ampliar captura: ${article.title}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#ffffff",
                  border: "1px solid #e8e4de",
                  borderRadius: "10px",
                  overflow: "hidden",
                  height: "210px",
                  padding: "8px",
                }}
              >
                <img
                  src={article.image}
                  alt={`Captura del artículo ${article.title}, firmado por Blanca Espada`}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </a>

              <p className="eyebrow">{article.category}</p>

              <h3>{article.title}</h3>

              {article.medium && <p>{article.medium}</p>}

              <a
href={article.url}                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginTop: "auto",
                  color: "#142d44",
                  fontWeight: 600,
                }}
              >
                Leer artículo completo →
              </a>
            </article>
          ))}
        </div>
      </section>
<section className="services" id="blog">
  <div className="sectionHeading">
    <p className="eyebrow">Blog</p>
    <h2>Contenidos de nuestra redacción</h2>
    <p>
      Una selección de artículos originales sobre
      diferentes sectores y temáticas.
    </p>
  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
      gap: "24px"
    }}
  >
    {[
      {
        category: "Vivienda e inmobiliaria",
        title: "Qué es el certificado energético de una vivienda y cuándo es obligatorio",
        image: "/certificado-energetico.png",
        url: "/blog/certificado-energetico-vivienda"
      },
      {
        category: "Hogar y jardinería",
        title: "Cómo elegir las mejores plantas para un balcón con poco sol",
        image: "/plantas-balcon.png",
        url: "/blog/plantas-balcon-poco-sol"
      },
      {
        category: "Comercio electrónico",
        title: "Cómo reducir las devoluciones en una tienda online",
        image: "/devoluciones-tienda.png",
        url: "/blog/reducir-devoluciones-tienda-online"
      }
    ].map((article) => (
      <article
        className="serviceCard"
        key={article.url}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px"
        }}
      >
        <a href={article.url}>
          <img
            src={article.image}
            alt={article.title}
            loading="lazy"
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              objectFit: "cover",
              borderRadius: "8px"
            }}
          />
        </a>

        <p className="eyebrow">
          {article.category}
        </p>

        <h3>{article.title}</h3>

        <a
          href={article.url}
          style={{
            marginTop: "auto",
            color: "#142d44",
            fontWeight: 600
          }}
        >
          Leer artículo completo →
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
            editorial recurrente, buscaremos una solución adaptada a tu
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
          <h2>Cuéntanos qué necesitas</h2>

          <p>
            Explícanos brevemente tu proyecto y recibirás una propuesta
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
            <label htmlFor="message">Cuéntanos sobre tu proyecto</label>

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

        <p>Estudio de redacción digital, SEO y contenidos.</p>

        <a href="mailto:blancaebarba77@gmail.com">
          blancaebarba77@gmail.com
        </a>
      </footer>
    </main>
  );
}
