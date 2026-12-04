<div align="center">

# 🎤 Lo que 100 Mexicanos dicen

**El juego de encuestas por equipos para la sala de tu casa: la TV es el tablero, un celular es el presentador y todos los demás juegan desde el suyo.**

[![Versión](https://img.shields.io/badge/versión-1.0.0-ff9f1c?style=for-the-badge)](https://github.com/maycuca/02_100MexicanosDicen)
[![Java](https://img.shields.io/badge/Java-25-c4201c?style=for-the-badge&logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-4-6db33f?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19-149eca?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![SQLite](https://img.shields.io/badge/SQLite-local-003b57?style=for-the-badge&logo=sqlite&logoColor=white)](https://sqlite.org/)
[![Docker](https://img.shields.io/badge/Docker-AWS-2496ed?style=for-the-badge&logo=docker&logoColor=white)](docs/despliegue-aws.md)

[![Pruebas backend](https://img.shields.io/badge/pruebas_backend-464_✓-3c8a3c?style=flat-square)](#-calidad)
[![Pruebas frontend](https://img.shields.io/badge/pruebas_frontend-178_✓-3c8a3c?style=flat-square)](#-calidad)
[![E2E](https://img.shields.io/badge/pruebas_e2e-40_✓-3c8a3c?style=flat-square)](#-calidad)
[![Temas](https://img.shields.io/badge/temas-5-ff5d8f?style=flat-square)](#-cinco-temas)
[![Red local](https://img.shields.io/badge/en_tu_Wi--Fi_o_en_internet-ffd23f?style=flat-square)](#-privacidad-y-red)

<br>

<img src="docs/img/tablero.jpg" alt="Tablero en la TV con el tema Noche de cempasúchil: Equipo Verde en turno con una X, dos respuestas reveladas, 48 puntos en juego y la cuenta regresiva" width="900">

</div>

---

## ✨ Qué puedes hacer

| | |
|---|---|
| 📺 **Convertir tu TV en el tablero** | Respuestas ocultas que se voltean, puntos en juego, la X gigante de cada equipo, la cuenta regresiva y sonidos de programa de concurso. |
| 📱 **Entrar escaneando un QR** | Sin cuentas ni apps: cada quien escanea el QR de **Jugadores**, escribe su nombre y elige **Equipo Rojo** o **Equipo Verde**. |
| 🎙️ **Conducir desde tu celular** | El presentador ve todas las respuestas, las revela, marca fallos y X, controla el temporizador (▶ ❚❚ ↺) y puede **cambiar la pregunta** si ya salió. |
| 🔔 **Ganar el buzzer** | En el cara a cara, el más rápido aprieta **¡YO!** en su celular y su tiempo empieza a correr. El celular vibra cuando le toca a tu equipo. |
| ⟲ **Reiniciar el cara a cara** | ¿Alguien apretó el buzzer antes de tiempo? El presentador reinicia el cara a cara con la misma pregunta y los mismos jugadores. |
| 🎨 **Elegir el tema** | Cinco temas, del vino con cempasúchil al negro total. Se elige en la TV y lo ven todos los celulares de la sala. |
| 🏆 **Festejar al final** | Confeti, trofeo, marcador que cuenta hasta el puntaje final y música de fiesta. Cada celular dice si su equipo ganó. |
| 🏷️ **Ponerle nombre a tu equipo** | El primero que entra a cada equipo es el **capitán** y elige el nombre. |
| 🧪 **Probar sin celulares** | Con **Prueba local** juegas todo en pestañas de una sola computadora. |
| ☁️ **Jugar por internet** | Con Docker se despliega en un servidor (AWS Lightsail o EC2) y se juega con datos móviles desde cualquier lugar. |
| ❓ **100 preguntas** | Cine, música, tele, fiestas, comida, deportes y frases de todos los días, todas originales. |

## 🖼️ Capturas

<table>
  <tr>
    <td width="50%"><img src="docs/img/titulo.jpg" alt="Pantalla de título con papel picado y el menú EMPEZAR / AJUSTES"></td>
    <td width="50%"><img src="docs/img/qr.png" alt="Pantalla de la TV con los QR de presentador y jugadores y los jugadores de cada equipo"></td>
  </tr>
  <tr>
    <td align="center"><b>Pantalla de título de videojuego</b></td>
    <td align="center"><b>Escanea y únete a un equipo</b></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/img/resultados.jpg" alt="Resultados en la TV: gana Equipo Verde con confeti y trofeo"></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><b>Resultados de fiesta</b></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="33%"><img src="docs/img/presentador.png" alt="Pantalla del presentador con el temporizador, la pregunta en una marquesina, las respuestas y el botón de X" width="260"></td>
    <td align="center" width="33%"><img src="docs/img/jugador.png" alt="Celular de un jugador cuando le toca a su equipo, con la cuenta regresiva" width="260"></td>
    <td align="center" width="33%"><img src="docs/img/jugador-resultado.png" alt="Celular de un jugador del equipo ganador: ¡Ganaron!" width="260"></td>
  </tr>
  <tr>
    <td align="center"><b>El presentador lo controla todo</b></td>
    <td align="center"><b>¡Le toca a tu equipo!</b></td>
    <td align="center"><b>¡Ganaron!</b></td>
  </tr>
</table>

> El diseño es de **programa de concurso**: botones gruesos en 3D que se hunden al tocarlos, contornos marcados, la fuente redonda **Baloo 2** (incluida en la app), fichas que se voltean con rebote y papel picado. El logotipo, los sonidos y la música son originales y se generan en el navegador. Con «reducir movimiento» activado en el dispositivo no hay animaciones.

## 🎨 Cinco temas

Se eligen en **AJUSTES → Tema** antes de pulsar **EMPEZAR**. La TV, el presentador y los jugadores usan el mismo.

<table>
  <tr>
    <td align="center" width="20%"><img src="docs/img/temas/cempasuchil.jpg" alt="Tablero con el tema Noche de cempasúchil"></td>
    <td align="center" width="20%"><img src="docs/img/temas/feria.jpg" alt="Tablero con el tema Atardecer de feria"></td>
    <td align="center" width="20%"><img src="docs/img/temas/talavera.jpg" alt="Tablero con el tema Terracota y talavera"></td>
    <td align="center" width="20%"><img src="docs/img/temas/mercado.jpg" alt="Tablero con el tema claro Mercado de día"></td>
    <td align="center" width="20%"><img src="docs/img/temas/oscuro.jpg" alt="Tablero con el Modo oscuro"></td>
  </tr>
  <tr>
    <td align="center"><b>Noche de cempasúchil</b><br><sub>vino y cempasúchil · por defecto</sub></td>
    <td align="center"><b>Atardecer de feria</b><br><sub>cacao y naranja</sub></td>
    <td align="center"><b>Terracota y talavera</b><br><sub>barro, mostaza y azul</sub></td>
    <td align="center"><b>Mercado de día</b><br><sub>claro, crema y naranja</sub></td>
    <td align="center"><b>Modo oscuro</b><br><sub>negro total para OLED</sub></td>
  </tr>
</table>

Todos cumplen el contraste WCAG AA; una prueba lo revisa en cada tema.

## 🎮 Cómo se juega

1. **Cara a cara.** Un jugador de cada equipo compite por el buzzer. Quien lo gana empieza su tiempo.
   - Si su equipo abre la **#1**, se queda con el turno.
   - Si abre otra, falla o se le acaba el tiempo, el otro equipo tiene su oportunidad con el **tiempo completo**: gana el turno si abre una respuesta **más alta**, y si falla, el turno regresa al primero.
   - Si alguien aprieta antes de tiempo, el presentador pulsa **⟲ Reiniciar cara a cara**.
2. **Tres X.** El equipo en turno intenta abrir todo el tablero antes de su tercera X.
3. **Robo.** Con tres X, el otro equipo tiene **una** oportunidad: si acierta, se roba los puntos; si falla, se los queda el equipo de las tres X.
4. **Final.** Las dos últimas rondas valen **doble** y **triple**. Gana quien llegue a la meta o tenga más puntos al terminar.

## 🚀 Empezar

**Requisitos:** Java 25, Node.js 22 o superior, y la laptop y los celulares en la **misma red Wi-Fi**.

```bash
git clone https://github.com/maycuca/02_100MexicanosDicen.git
cd 02_100MexicanosDicen

# Terminal 1: backend en :8080
cd backend && ./mvnw spring-boot:run

# Terminal 2: frontend en :5173 (visible en tu red)
cd frontend && npm install && npm run dev
```

Abre **http://localhost:5173/cienMexicanos/** en la laptop conectada a la TV, pulsa **EMPEZAR** y escaneen los QR con sus celulares. 🎉

<details>
<summary><b>¿Tienes otra versión de Java por defecto?</b></summary>

En macOS selecciona el JDK 25 antes de arrancar el backend:

```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 25)
```
</details>

<details>
<summary><b>Los QR apuntan a una IP equivocada</b></summary>

Si la laptop tiene varias redes, indica la IP de tu Wi-Fi al arrancar el backend:

```bash
./mvnw spring-boot:run -Dspring-boot.run.arguments=--app.lan-address=192.168.x.y
```
</details>

<details>
<summary><b>Probar sin celulares</b></summary>

En **AJUSTES** pon **Prueba local** en **Sí** y pulsa **EMPEZAR**. En lugar de los QR verás las URL con **Copiar** y **Abrir en pestaña nueva**. Cada pestaña es una sesión distinta, así que en una sola computadora puedes tener la TV, el presentador y varios jugadores.
</details>

<details>
<summary><b>Jugar por internet (Docker en AWS)</b></summary>

Un solo contenedor sirve el juego, la API y el tiempo real en el puerto 80:

```bash
cp .env.example .env        # PUBLIC_IP=<IP pública del servidor>
docker compose up -d --build
```

La guía completa para **AWS Lightsail** o **EC2** (IP estática, firewall, actualizar y respaldar) está en [`docs/despliegue-aws.md`](docs/despliegue-aws.md). Por ahora es HTTP, sin HTTPS.
</details>

<details>
<summary><b>Ajustes de la partida</b></summary>

| Ajuste | Opciones | Por defecto |
|---|---|---|
| Rondas | 3 a 8 | 5 |
| Meta de puntos | 50 a 1000 | 300 |
| Temporizador | sin temporizador o de 10 a 60 s | 10 s |
| X automática | marca una X cuando se acaba el tiempo | Sí |
| Tema | Noche de cempasúchil, Atardecer de feria, Terracota y talavera, Mercado de día, Modo oscuro | Noche de cempasúchil |
| Sonido | sonidos y música en la TV | Sí |
| Prueba local | jugar en pestañas de una sola computadora | No |

Se guardan en el navegador de la TV y caben en pantalla sin desplazarse, desde una TV hasta un celular.
</details>

## 🔒 Privacidad y red

- **En tu casa no necesita internet.** Con la laptop y tu Wi-Fi basta: sin cuentas ni servicios externos. La fuente, los sonidos y la música van dentro de la app.
- **En internet, tú controlas el servidor.** Si lo despliegas con Docker, todo corre en tu propia instancia.
- **Nadie hace trampa.** La TV y los celulares de los jugadores nunca reciben el texto de las respuestas ocultas; solo el presentador ve el tablero completo.
- **QR de presentador de un solo uso.** Si alguien más lo escanea, ya no sirve. En la pantalla de QR de la TV se puede generar uno nuevo.
- **Salas temporales.** Las partidas viven en memoria y se cierran tras 2 horas sin actividad o cuando el presentador regresa al **Menú principal**; entonces cada celular borra su sesión.
- La base SQLite (`backend/data/`) guarda el banco de preguntas y el historial de partidas, y nunca se sube al repositorio.

## 🧱 Arquitectura

```
02_100MexicanosDicen/
├── backend/            Java 25 · Spring Boot 4 · STOMP sobre WebSocket · SQLite + Flyway
├── frontend/           React 19 · TypeScript · Vite 8 · React Router · Web Audio
├── specs/              Constitución y especificaciones 001–013: la fuente de verdad
├── postman/            Colección de pruebas del contrato
├── docs/               Guía de despliegue en AWS y capturas de este README
├── Dockerfile          Imagen única: frontend compilado + backend
└── docker-compose.yml  Puerto 80 y la base en ./data
```

- **El servidor es el árbitro.** Las reglas viven en `backend/…/game/domain` (código puro, sin framework). Los clientes solo muestran el estado que reciben.
- **Tiempo real.** Cada cambio se publica por STOMP con un número de versión, así la TV y los celulares nunca muestran un estado viejo.
- **Contrato primero.** La API está descrita en [OpenAPI](specs/001-juego-base/contracts/openapi.yaml) y los mensajes en [AsyncAPI](specs/001-juego-base/contracts/asyncapi.yaml) (v0.12.0); los tipos del frontend se generan de ahí.
- **Temas con tokens.** Cada tema define sus colores en `:root[data-theme='…']` de [`theme.css`](frontend/src/shared/ui/theme.css); el tema viaja con el estado de la sala.
- **Sonido sin archivos.** Los efectos, el júbilo del público y la música final se sintetizan con Web Audio, así que funcionan sin internet.

## ✅ Calidad

| Módulo | Comando | Resultado |
|---|---|---|
| Backend | `./mvnw verify` | 243 pruebas ✓ |
| Backend | `./mvnw verify -Pacceptance` | 221 pruebas de aceptación (HTTP + STOMP) ✓ |
| Frontend | `npm test` | 178 pruebas ✓ (incluye el contraste de los cinco temas) |
| Frontend | `npm run e2e` | 40 pruebas de partida completa (TV + presentador + jugadores) ✓ |
| Frontend | `npm run lint` · `npm run build` | sin avisos ✓ |
| Contrato | colección Postman | 134 peticiones, 235 aserciones, 0 fallos ✓ |

Cada criterio de aceptación está ligado a sus pruebas en el `traceability.md` de su especificación.

## 🛠️ Cómo se construyó

El proyecto sigue **desarrollo guiado por especificaciones (SDD)**. Primero se escriben la [constitución](specs/constitution.md) y la especificación de cada feature en [`specs/`](specs): historias, criterios de aceptación y contratos. Después las implementan agentes de [Claude Code](https://claude.com/claude-code) especializados (`backend-dev`, `frontend-dev` y `qa-tester`, en [`.claude/agents/`](.claude/agents)), coordinados según [`CLAUDE.md`](CLAUDE.md).

| Spec | Qué agregó |
|---|---|
| [001](specs/001-juego-base/spec.md) | Juego base: salas, QR, buzzer, tablero, robo y revancha |
| [002](specs/002-experiencia-de-juego/spec.md) | Equipo en turno, X por equipo, temporizador, sonidos y vibración |
| [003](specs/003-pantalla-de-titulo/spec.md) | Pantalla de título de videojuego y capitanes que nombran a su equipo |
| [004](specs/004-prueba-local/spec.md) | Prueba local en pestañas, sin celulares |
| [005](specs/005-control-del-presentador/spec.md) | Temporizador manual, júbilo y regresar al menú principal |
| [006](specs/006-reglas-cara-a-cara/spec.md) | Cara a cara automático |
| [007](specs/007-celebracion-y-cierre/spec.md) | Resultados de fiesta y "¡Gracias por jugar!" |
| [008](specs/008-pregunta-del-presentador/spec.md) | Pregunta destacada y "Cambiar pregunta" |
| [009](specs/009-despliegue-aws/spec.md) | Despliegue en AWS con Docker |
| [010](specs/010-pantalla-y-ajustes/spec.md) | Pantalla siempre encendida, sonido activado y turnos de 10 s |
| [011](specs/011-reiniciar-cara-a-cara/spec.md) | Reiniciar el cara a cara y temporizador que arranca con el buzzer |
| [012](specs/012-estilo-videojuego/spec.md) | Estilo de videojuego y cinco temas elegibles |
| [013](specs/013-contexto-cienmexicanos/spec.md) | Toda la aplicación bajo el contexto `/cienMexicanos` |

## 🗺️ Lo que viene

- HTTPS para el despliegue en internet (dominio y certificado).
- Probar la partida con celulares reales en distintas redes (sonido en Safari de iOS y vibración en Android).
- Más preguntas: se agregan con una nueva migración en `backend/src/main/resources/db/migration/`.

---

<div align="center">
<sub>Hecho con ☕ y mucha fiesta por <a href="https://github.com/maycuca">@maycuca</a></sub>
</div>
