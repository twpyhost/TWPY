import HeroSection from "@/components/ui/HeroSection";
import RibbonTag from "@/components/ui/RibbonTag";
import { fadeDelay } from "@/lib/fadeDelay";

const QUICK_FACTS = [
  { label: "FORMATO RANKED", value: "ELIMINACIÓN DOBLE", detail: "FT2 salvo las finales indicadas" },
  { label: "FINALES RANKED", value: "FT3", detail: "Winners, Losers y Grand Finals" },
  { label: "INICIO RANKED", value: "15:00 HS", detail: "Puntual, salvo aviso de los organizadores" },
  { label: "BRACKET", value: "CHALLONGE", detail: "Barajado el día del torneo" },
];

const ACCENT_BORDER = {
  primary: "border-primary-500",
  cyan: "border-tekken-blue-400",
};

export const metadata = {
  title: "Reglamento",
  description: "Reglamento del circuito ranked y de los eventos Dojo de Tekken Warriors Paraguay.",
};

const SECTIONS = [
  {
    id: "r-formato",
    index: "01",
    title: "FORMATO DE TORNEO",
    accent: "primary",
    rules: [
      {
        n: "01",
        content: (
          <>
            <strong className="text-white">Doble eliminación.</strong> Todos empiezan en la llave
            de ganadores. Con la primera derrota pasás a la llave de perdedores; con la segunda,
            quedás fuera del torneo.
          </>
        ),
      },
      {
        n: "02",
        scope: "Ranked",
        content: (
          <>
            <strong className="text-white">Series a FT2.</strong> La final de ganadores, la final
            de perdedores y la gran final se juegan a FT3.
          </>
        ),
      },
      {
        n: "03",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Series a FT2 o FT3.</strong> Gana quien llegue primero a
            dos partidas (FT2) o tres (FT3). La organización define antes del inicio si se juega a
            FT3 desde el Top 4 o Top 8. Por defecto se aplica el Top 4: van a FT3 la final de
            ganadores, la semifinal y la final de perdedores, y la gran final. Con el Top 8
            también van a FT3 las semifinales de ganadores, la primera ronda y los cuartos de final
            de perdedores. Las demás series son a FT2.
          </>
        ),
      },
      {
        n: "04",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Gran final y reinicio de la llave.</strong> Si quien
            viene de ganadores gana la primera serie a FT3, se lleva el torneo. Si gana quien viene
            de perdedores, se juega una segunda serie a FT3 que decide el torneo. Para esa segunda
            serie se pueden elegir otros personajes y volver a usar las opciones previas al juego.
          </>
        ),
      },
    ],
  },
  {
    id: "r-horarios",
    index: "02",
    title: "HORARIOS Y SETUPS",
    accent: "primary",
    rules: [
      {
        n: "05",
        scope: "Ranked",
        content: (
          <>
            El torneo inicia puntualmente a las <strong className="text-white">15:00 hs</strong>,
            salvo que los organizadores dispongan lo contrario por problemas logísticos u otros
            inconvenientes.
          </>
        ),
      },
      {
        n: "06",
        content: "Los organizadores y ayudantes determinan en qué setup juega cada player.",
      },
      {
        n: "07",
        scope: "Ranked",
        critical: true,
        content: (
          <>
            Cuando un player llega al setup, su contrincante tiene <strong>5 minutos</strong> para
            presentarse y comenzar el FT. Si no llega en ese plazo, o no consigue control o arcade
            para jugar, queda descalificado.
          </>
        ),
      },
      {
        n: "08",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Llamado al puesto.</strong> Presentate listo para
            jugar a la hora del llamado. Si no estás listo en los 10 minutos posteriores al
            llamado, la organización puede darte por perdida la serie.
          </>
        ),
      },
    ],
  },
  {
    id: "r-equipamiento",
    index: "03",
    title: "EQUIPAMIENTO",
    accent: "primary",
    rules: [
      {
        n: "09",
        content: (
          <>
            Llevá tu propio control o arcade compatible con la plataforma anunciada, con sus cables
            USB y adaptadores. En el circuito ranked se usa PS5 o PC. Si no tenés control ni
            arcade, coordiná con los demás participantes lo antes posible antes del inicio.
            La administración no se hace responsable de los inconvenientes por no llevar equipo propio.
          </>
        ),
      },
      {
        n: "10",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Plataforma.</strong> La organización elige entre
            PlayStation 5, Xbox Series X|S o PC (Steam).
          </>
        ),
      },
      {
        n: "11",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Controles.</strong> No se permite usar turbo, macros ni
            funciones programadas fuera de las opciones del juego. Se prohíbe que una sola entrada
            ejecute una secuencia, que un botón combine dirección y ataque, o que se usen
            combinaciones que no se puedan asignar en el juego. La organización puede
            inspeccionar el control y aplicar sanciones, incluida la descalificación.
          </>
        ),
      },
    ],
  },
  {
    id: "r-juego",
    index: "04",
    title: "EN LA PARTIDA",
    accent: "cyan",
    rules: [
      {
        n: "12",
        scope: "Ranked",
        content: (
          <>
            La elección de lado (<strong className="text-white">Player 1 o Player 2</strong>) se
            define de común acuerdo. Si no hay acuerdo, se juega un FT3 de piedra, papel o tijera
            (hakembó).
          </>
        ),
      },
      {
        n: "13",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Lado y selección inicial.</strong> Acordá con tu
            rival quién juega a la izquierda (J1) y quién a la derecha (J2). Si no hay acuerdo,
            el lado lo elige quien gane dos de tres en hakembó (piedra, papel o tijera).
            Los lados se mantienen toda la serie. Cada jugador elige su personaje y el escenario
            sale al azar. La serie comienza al entrar en la pantalla VS.
          </>
        ),
      },
      {
        n: "14",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Selección a ciegas.</strong> Antes de la primera
            partida, cualquiera puede pedir que ambos le digan su personaje en privado a la
            organización. El árbitro verifica ambas elecciones. Si alguien elige deliberadamente
            un personaje distinto del que declaró, pierde esa partida.
          </>
        ),
      },
      {
        n: "15",
        scope: "Ranked",
        content: (
          <>
            Los stages se eligen <strong className="text-white">al azar</strong>. Quien pierde el
            match puede cambiar de personaje si lo considera necesario, pero debe volver a poner
            stage al azar. De lo contrario, los organizadores pueden intervenir y amonestar al
            player por incumplimiento.
          </>
        ),
      },
      {
        n: "16",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Cambios entre partidas.</strong> Quien gana
            mantiene su personaje hasta que pierda una partida. Quien pierde puede conservar el
            personaje y sortear otro escenario, o cambiar de personaje y sortear otro escenario.
          </>
        ),
      },
      {
        n: "17",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Configuración.</strong> Se juega en modo Versus (VS),
            a tres rondas ganadas de cinco, con 60 segundos por ronda, escenario aleatorio e
            indicadores de combate activados. Se usa la configuración de torneo predeterminada y
            el ajuste predefinido 1 en la consola de transmisión. Se permite el Estilo especial
            (Special Style).
          </>
        ),
      },
      {
        n: "18",
        scope: "Ranked",
        content: (
          <>
            Solo se permiten los <strong className="text-white">costumes por defecto</strong> del
            juego. Está prohibido el uso de costumes personalizados.
          </>
        ),
      },
      {
        n: "19",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Trajes.</strong> No se permite la personalización de
            personajes. Se permiten los trajes predefinidos salvo los que Bandai Namco
            Entertainment restrinja por dar una ventaja indebida. No se puede repetir el mismo
            traje predefinido: si ambos quieren usarlo, quien gane una mano de hakembó se lo queda
            durante toda la serie.
            Si se usa un traje no permitido, la partida puede quedar sin puntuar. Uno de los
            jugadores debe mantener la dirección hacia adelante durante las rondas restantes
            para volver al menú y repetir la partida.
          </>
        ),
      },
      {
        n: "20",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Personajes DLC.</strong> Se habilitan a partir de su
            lanzamiento oficial para la zona horaria del evento, no durante el acceso anticipado.
          </>
        ),
      },
    ],
  },
  {
    id: "r-arbitraje",
    index: "05",
    title: "INCIDENCIAS Y ARBITRAJE",
    accent: "cyan",
    rules: [
      {
        n: "21",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Resultado e infracciones.</strong> Gana la partida
            quien indique el juego o a quien el árbitro adjudique la victoria por una infracción
            del rival. Si el juego declara empate por doble K. O. o por agotarse el tiempo,
            repetí la partida con los mismos personajes y sin sumar al marcador. Avisá de las
            infracciones o interrupciones antes de empezar o reanudar una partida; si ocurre
            durante el juego, avisá de inmediato. Si nadie reporta el incidente antes de que
            termine la partida, el resultado cuenta.
          </>
        ),
      },
      {
        n: "22",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Pausas e interrupciones.</strong> Quien causa una
            pausa, incluso por desconexión de su control o por accidente, pierde la ronda. Si la
            pausa ocurre durante un movimiento o animación y la ronda termina al reanudar sin
            que nadie haga una entrada, se mantiene el resultado de la ronda. Si la interrupción
            es ajena a ambos jugadores, como un fallo del juego o un control de otra persona,
            el árbitro indica que se repita la partida y se restablezca el marcador de rondas.
            Para restablecerlo, los jugadores mantienen la dirección hacia adelante cuando
            corresponda para ceder las rondas necesarias.
          </>
        ),
      },
    ],
  },
  {
    id: "r-conducta",
    index: "06",
    title: "CONDUCTA",
    accent: "primary",
    rules: [
      {
        n: "23",
        content: (
          <>
            Se exige <strong className="text-white">buen comportamiento</strong> durante toda la
            realización de los torneos.
          </>
        ),
      },
      {
        n: "24",
        scope: "Solo Dojo",
        content: (
          <>
            <strong className="text-white">Asesoramiento y notas.</strong> Si la organización no
            publica otras reglas, cada jugador puede designar a una persona como entrenador.
            Solo quien perdió la última partida puede consultar a su entrenador o leer notas
            escritas: una vez por serie por cada opción, hasta un minuto por consulta o lectura.
            No se permiten dispositivos electrónicos personales durante la serie. Recibir
            consejos durante una partida puede costar esa partida; si se reincide tras una
            advertencia arbitral, se pierde la siguiente.
          </>
        ),
      },
    ],
  },
  {
    id: "r-resultados",
    index: "07",
    title: "BRACKET Y RESULTADOS",
    accent: "primary",
    rules: [
      {
        n: "25",
        content: (
          <>
            Los brackets se organizan vía <strong className="text-white">Challonge</strong> y se
            barajan el día del torneo con las personas que abonaron la inscripción.
          </>
        ),
      },
      {
        n: "26",
        content:
          "Al terminar cada FT, acercate a los encargados del Challonge para reportar los resultados de las partidas.",
      },
    ],
  },
];

export default function ReglamentoPage() {
  const totalRules = SECTIONS.reduce((sum, s) => sum + s.rules.length, 0);
  let ruleIndex = 0;

  return (
    <>
      <HeroSection className="px-5 pb-6 pt-11 sm:px-8 sm:pt-16 lg:px-14 lg:pt-[84px]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-8">
          <div className="flex flex-col gap-1.5">
            <RibbonTag>NORMATIVA OFICIAL &middot; TEKKEN 8</RibbonTag>
            <h1 className="-ml-1.5 m-0 font-display text-[clamp(58px,8.4vw,116px)] italic leading-[.88] tracking-[0.01em] [text-shadow:0_0_34px_rgba(230,0,0,.65),0_0_90px_rgba(245,10,100,.38)]">
              REGLAMENTO
            </h1>
            <p className="m-0 mt-2 max-w-[600px] font-body text-base leading-[1.6] text-white/70">
              Reglamento de Tekken Warriors Paraguay. Las reglas marcadas «Solo Dojo» o «Ranked»
              se aplican únicamente a esa modalidad. Las demás son comunes. Inscribirse implica
              aceptar el reglamento.
            </p>
          </div>
          <div className="flex flex-col items-start gap-0.5 border-l-[3px] border-primary-500 pl-4">
            <span className="font-display text-[56px] leading-[.9]">{totalRules}</span>
            <span className="font-display text-[15px] tracking-[0.22em] text-white/60">
              REGLAS
            </span>
          </div>
        </div>
      </HeroSection>

      <section className="bg-black px-5 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1240px]">
          <div className="mt-10 grid grid-cols-1 gap-3.5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_FACTS.map((fact, index) => (
              <div
                key={fact.label}
                style={fadeDelay(index)}
                className="animate-fade-up border border-white/10 bg-dark-gray-3-700 p-5"
              >
                <span className="block font-display text-sm tracking-[0.24em] text-white/60">
                  {fact.label}
                </span>
                <span className="mt-1 block font-display text-[34px] leading-none">
                  {fact.value}
                </span>
                <span className="mt-1.5 block font-body text-[13.5px] text-white/60">
                  {fact.detail}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-start gap-10 lg:flex-nowrap">
            <aside className="sticky top-[100px] hidden animate-fade-up flex-none flex-col gap-3.5 lg:flex lg:w-[216px]">
              <span className="font-display text-[15px] tracking-[0.22em] text-white/45">
                ÍNDICE
              </span>
              <div className="flex flex-col gap-0.5">
                {SECTIONS.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-baseline gap-2.5 border-l-2 border-white/[.14] px-3 py-2 font-display text-lg tracking-[0.1em] text-white/80 transition-colors duration-300 hover:border-primary-500 hover:bg-primary-500/10 hover:text-white"
                  >
                    <span className="text-xs tracking-[0.14em] text-primary-500">
                      {section.index}
                    </span>
                    {section.title}
                  </a>
                ))}
              </div>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col gap-10">
              {SECTIONS.map((section) => {
                // Mismo delay que la primera regla de la seccion: el subtitulo
                // entra junto con su contenido en vez de aparecer instantaneo.
                // Se lee antes del map de reglas, que es el que incrementa
                // ruleIndex.
                const headingDelay = fadeDelay(ruleIndex, { step: 25, max: 300 });

                return (
                  <div key={section.id} id={section.id} className="scroll-mt-[100px]">
                    <RibbonTag
                      variant={section.accent === "cyan" ? "cyan" : "primary"}
                      style={headingDelay}
                      className="mb-3.5 animate-fade-up"
                    >
                      {section.title}
                    </RibbonTag>
                    <div className="flex flex-col gap-0.5">
                      {section.rules.map((rule) => (
                        <div
                          key={rule.n}
                          style={fadeDelay(ruleIndex++, { step: 25, max: 300 })}
                          className={`grid animate-fade-up grid-cols-[56px_1fr] items-start gap-4 border-l-[3px] px-5 py-4 transition-all duration-300 hover:translate-x-1.5 hover:bg-primary-500/10 ${ACCENT_BORDER[section.accent]} ${
                            rule.critical ? "bg-primary-500/10" : "bg-white/[.04]"
                          }`}
                        >
                          <span className="font-display text-4xl leading-[.8] text-white/25">
                            {rule.n}
                          </span>
                          <div className="flex flex-col gap-2.5">
                            {rule.critical && <RibbonTag variant="white">DESCALIFICACIÓN</RibbonTag>}
                            <p className="m-0 font-body text-base leading-[1.62] text-white/90">
                              {rule.scope && (
                                <>
                                  <strong className="text-white/75">{rule.scope}:</strong>{" "}
                                </>
                              )}
                              {rule.content}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
