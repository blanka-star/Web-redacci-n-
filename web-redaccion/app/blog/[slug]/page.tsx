import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const articles = [
  {
    slug: "certificado-energetico-vivienda",
    category: "Vivienda e inmobiliaria",
    image: "/certificado-energetico.png",
    alt: "Técnico evaluando la eficiencia energética de una vivienda",
    title: "Qué es el certificado energético de una vivienda y cuándo es obligatorio",
    description: "Descubre qué es el certificado energético de una vivienda, cuándo es obligatorio, cómo solicitarlo y cuál es su periodo de validez.",
    intro: "Vender o alquilar una vivienda en España implica realizar una serie de trámites que conviene conocer antes de anunciar el inmueble. Uno de ellos es la obtención del certificado de eficiencia energética, un documento que permite conocer el comportamiento energético de la vivienda y ofrece información de utilidad a sus futuros propietarios o inquilinos.",
    sections: [
      {
        heading: "Qué es el certificado de eficiencia energética",
        paragraphs: [
          "El certificado energético es un documento técnico que recoge información sobre el consumo de energía y las emisiones de dióxido de carbono asociadas a un inmueble. Para establecer su calificación se tienen en cuenta factores como el aislamiento, las ventanas, la orientación y las instalaciones de climatización.",
          "El resultado se representa mediante una escala de letras que va de la A a la G, siendo la A la correspondiente a una mayor eficiencia energética. El documento también incluye recomendaciones para mejorar el comportamiento energético del inmueble.",
          "La calificación no equivale necesariamente al importe que aparecerá en las facturas de suministros, puesto que este también depende de los hábitos de consumo de quienes viven en la casa."
        ]
      },
      {
        heading: "Cuándo es obligatorio tener el certificado energético",
        paragraphs: [
          "La normativa española exige, con determinadas excepciones, disponer del certificado cuando se vende un inmueble o se alquila a un nuevo inquilino. La calificación energética debe aparecer también en la publicidad de la vivienda.",
          "Existen supuestos de exclusión relacionados con determinados edificios protegidos, inmuebles destinados a demolición y edificios independientes de menos de 50 metros cuadrados. Esta última excepción no se aplica automáticamente a cualquier piso de pequeñas dimensiones."
        ]
      },
      {
        heading: "Cómo conseguir el certificado energético",
        paragraphs: [
          "El propietario debe contactar con un profesional habilitado para realizar la certificación. El técnico visitará la vivienda, examinará sus características constructivas y analizará las instalaciones que influyen en su comportamiento energético.",
          "Una vez elaborado el certificado, deberá tramitarse su registro ante el organismo competente de la comunidad autónoma. Los procedimientos y posibles tasas varían según el territorio.",
          "Conviene solicitar varios presupuestos y comprobar que el servicio incluye los trámites necesarios para obtener la documentación correspondiente."
        ]
      },
      {
        heading: "Cuánto tiempo permanece en vigor",
        paragraphs: [
          "Por regla general, el certificado tiene una vigencia máxima de diez años. Si la vivienda obtiene la calificación G, este periodo se reduce a cinco años.",
          "Si se llevan a cabo mejoras importantes, como la sustitución de ventanas o la instalación de un sistema de calefacción más eficiente, puede resultar interesante actualizar la certificación para que refleje las nuevas características del inmueble."
        ]
      }
    ],
    source: "Real Decreto 390/2021 — BOE",
    sourceUrl: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-9176"
  },
  {
    slug: "plantas-balcon-poco-sol",
    category: "Hogar y jardinería",
    image: "/plantas-balcon.png",
    alt: "Balcón de semisombra decorado con helechos y plantas con flores",
    title: "Cómo elegir las mejores plantas para un balcón con poco sol",
    description: "Descubre qué plantas puedes cultivar en un balcón con poco sol y cómo cuidarlas para disfrutar de un espacio verde durante todo el año.",
    intro: "Tener un balcón que recibe pocas horas de sol directo no significa que haya que renunciar a las plantas. Aunque muchas especies necesitan una exposición solar elevada para desarrollarse, otras se adaptan a espacios de semisombra y permiten decorar terrazas y balcones con distintas variedades de hojas y flores.",
    sections: [
      {
        heading: "Conoce la luz que recibe tu balcón",
        paragraphs: [
          "Antes de comprar plantas, conviene observar cómo cambia la iluminación del balcón a lo largo del día. No es lo mismo un espacio que recibe dos horas de sol por la mañana que otro en el que nunca inciden directamente los rayos solares.",
          "También hay que tener en cuenta el viento, la temperatura y la presencia de edificios cercanos. Una planta que se adapta bien a la sombra puede necesitar protección frente a las heladas o las corrientes de aire."
        ]
      },
      {
        heading: "Las mejores plantas para espacios de semisombra",
        paragraphs: [
          "Las begonias son una buena opción para quienes buscan aportar color al balcón. Muchas variedades prefieren una iluminación abundante sin exposición directa al sol más intenso.",
          "Los helechos destacan por sus hojas y pueden desarrollarse bien en ambientes con sombra y cierta humedad. Conviene evitar que el sustrato se seque completamente, pero también que permanezca encharcado.",
          "Las fucsias permiten incorporar flores en tonos rosados, blancos y violetas. Agradecen los ambientes frescos y la protección frente al calor excesivo.",
          "Las heucheras son interesantes por la variedad de colores de sus hojas. La hiedra, por su parte, puede utilizarse para decorar jardineras o cubrir determinadas superficies, siempre controlando su crecimiento."
        ]
      },
      {
        heading: "Cómo regar las plantas de un balcón con poco sol",
        paragraphs: [
          "Las plantas situadas a la sombra suelen perder humedad más lentamente que aquellas expuestas al sol durante muchas horas. Por ello, no siempre necesitan un riego tan frecuente.",
          "Antes de añadir agua, comprueba el estado del sustrato. Las macetas deben disponer de orificios de drenaje que permitan eliminar el exceso de agua.",
          "Durante el invierno puede ser necesario reducir la frecuencia de riego, mientras que en verano conviene prestar atención a las temperaturas y al viento."
        ]
      },
      {
        heading: "Cómo distribuir las plantas para aprovechar el espacio",
        paragraphs: [
          "Combinar macetas de diferentes alturas permite aprovechar mejor la iluminación disponible. Las plantas más altas pueden colocarse al fondo, dejando delante aquellas que necesitan mayor claridad.",
          "Las jardineras colgantes y los soportes verticales son especialmente útiles en balcones pequeños. Elegir especies con necesidades similares facilitará su mantenimiento y permitirá disfrutar de un espacio verde durante buena parte del año."
        ]
      }
    ],
    source: "Universidad de Minnesota — Jardinería a la sombra",
    sourceUrl: "https://es.extension.umn.edu/gardening-minnesota/gardening-shade"
  },
  {
    slug: "reducir-devoluciones-tienda-online",
    category: "Comercio electrónico",
    image: "/devoluciones-tienda.png",
    alt: "Preparación y comprobación de pedidos en una tienda online",
    title: "Cómo reducir las devoluciones en una tienda online",
    description: "Aprende a reducir las devoluciones en tu tienda online mejorando las fichas de producto, la atención al cliente y la gestión de los pedidos.",
    intro: "Las devoluciones forman parte del funcionamiento de cualquier comercio electrónico. Sin embargo, cuando se producen de manera frecuente, pueden afectar a la rentabilidad del negocio y aumentar los costes asociados al transporte, la gestión de pedidos y la atención al cliente. Muchas de ellas pueden prevenirse mejorando la información que recibe el comprador antes de realizar su pedido.",
    sections: [
      {
        heading: "Mejora las descripciones de los productos",
        paragraphs: [
          "Una ficha de producto debe ofrecer información suficiente para que el cliente pueda tomar una decisión de compra. Además de destacar las características principales, es importante especificar las dimensiones, los materiales, las instrucciones de uso y otros detalles relevantes.",
          "Las descripciones demasiado genéricas pueden generar expectativas que no se corresponden con el producto recibido. Una información precisa ayuda a evitar malentendidos y facilita que el comprador elija el artículo adecuado."
        ]
      },
      {
        heading: "Utiliza fotografías representativas",
        paragraphs: [
          "Las imágenes tienen especial importancia en una tienda online, ya que el cliente no puede examinar físicamente el producto antes de comprarlo.",
          "Mostrar diferentes perspectivas, detalles de los materiales y referencias visuales de tamaño permite transmitir una imagen más fiel del artículo.",
          "En productos de moda y complementos, las guías de tallas y las indicaciones sobre medidas reales pueden resultar especialmente útiles."
        ]
      },
      {
        heading: "Revisa los pedidos antes de enviarlos",
        paragraphs: [
          "No todas las devoluciones están relacionadas con las expectativas del comprador. En ocasiones, el problema tiene su origen en un error de preparación del pedido o en un embalaje inadecuado.",
          "Comprobar las referencias, las unidades y el estado de los artículos antes del envío permite detectar incidencias y evitar que lleguen al cliente."
        ]
      },
      {
        heading: "Facilita una atención al cliente eficaz",
        paragraphs: [
          "Resolver las dudas antes de la compra puede evitar devoluciones posteriores. Para ello, es recomendable ofrecer canales de contacto accesibles e incorporar respuestas a las preguntas más frecuentes en las propias fichas de producto.",
          "La política de devoluciones debe ser clara y respetar los derechos de los consumidores. En España, las compras online cuentan generalmente con un plazo de desistimiento de 14 días naturales, sujeto a las excepciones legales."
        ]
      },
      {
        heading: "Analiza los motivos de las devoluciones",
        paragraphs: [
          "Registrar los motivos por los que los compradores devuelven sus pedidos permite conocer qué aspectos del negocio necesitan mejorar.",
          "Si un producto acumula devoluciones por problemas de talla, puede ser necesario revisar su guía de medidas. Si los clientes señalan diferencias entre el artículo y las fotografías, convendrá actualizar el contenido de su ficha.",
          "El objetivo no debe ser dificultar las devoluciones, sino reducir aquellas que pueden evitarse ofreciendo información fiable y una mejor experiencia de compra."
        ]
      }
    ],
    source: "Ley General para la Defensa de los Consumidores y Usuarios — BOE",
    sourceUrl: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555"
  }
];

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug
  }));
}

export async function generateMetadata({
  params
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find(
    (item) => item.slug === slug
  );

  if (!article) return {};

  return {
    title: `${article.title} | Redactiva`,
    description: article.description
  };
}

export default async function BlogArticle({ params }: Props) {
  const { slug } = await params;
  const article = articles.find(
    (item) => item.slug === slug
  );

  if (!article) notFound();

  return (
    <main>
      <header className="header">
        <Link href="/" className="logo">
          REDACTIVA
        </Link>

        <nav className="nav">
          <Link href="/">Inicio</Link>
          <Link href="/#servicios">Servicios</Link>
          <Link href="/#portfolio">Portfolio</Link>
          <Link href="/#blog">Blog</Link>
          <Link href="/#formulario">Contacto</Link>
        </nav>

        <Link
          href="/#formulario"
          className="button buttonDark"
        >
          Solicitar presupuesto
        </Link>
      </header>

      <article
        style={{
          maxWidth: "850px",
          margin: "0 auto",
          padding: "60px 24px",
          color: "#142d44"
        }}
      >
        <Link href="/#blog">
          ← Volver al blog
        </Link>

        <p
          className="eyebrow"
          style={{ marginTop: "40px" }}
        >
          {article.category}
        </p>

        <h1
          style={{
            fontSize: "clamp(32px, 5vw, 52px)",
            lineHeight: 1.15,
            margin: "20px 0"
          }}
        >
          {article.title}
        </h1>

        <p style={{ color: "#65717c" }}>
          Redactiva · Blog editorial
        </p>

        <Image
          src={article.image}
          alt={article.alt}
          width={1672}
          height={941}
          priority
          sizes="(max-width: 850px) 100vw, 850px"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "12px",
            marginTop: "28px"
          }}
        />

        <p style={{ fontSize: "12px", color: "#65717c" }}>
          Imagen ilustrativa generada para Redactiva.
        </p>

        <p
          style={{
            fontSize: "20px",
            lineHeight: 1.8,
            margin: "32px 0"
          }}
        >
          {article.intro}
        </p>

        {article.sections.map((section) => (
          <section
            key={section.heading}
            style={{ margin: "40px 0" }}
          >
            <h2
              style={{
                fontSize: "28px",
                lineHeight: 1.3,
                marginBottom: "20px"
              }}
            >
              {section.heading}
            </h2>

            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                style={{
                  fontSize: "18px",
                  lineHeight: 1.8,
                  marginBottom: "20px"
                }}
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <p style={{ fontSize: "14px" }}>
          Fuente de referencia:{" "}
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {article.source}
          </a>
        </p>

        <div
          style={{
            background: "#142d44",
            color: "#ffffff",
            padding: "40px 28px",
            borderRadius: "16px",
            marginTop: "50px"
          }}
        >
          <h2>¿Necesitas contenido para tu web?</h2>

          <p style={{ margin: "20px 0" }}>
            En Redactiva creamos artículos SEO y
            contenidos profesionales para medios,
            agencias y empresas.
          </p>

          <Link
            href="/#formulario"
            className="button buttonCoral"
          >
            Solicitar presupuesto
          </Link>
        </div>
      </article>

      <footer className="footer">
        <div className="logo">REDACTIVA</div>
        <p>Estudio de redacción digital, SEO y contenidos.</p>
      </footer>
    </main>
  );
}
