# Botiquín

App para saber qué medicamentos tienes en casa, para qué sirven y cuándo vencen. Funciona en Android, iOS y web con el mismo código.

| Buscar | Ficha | Mi botiquín |
| --- | --- | --- |
| ![Resultados al buscar paracetamol](docs/busqueda.jpg) | ![Ficha de Advil guardada en el botiquín](docs/ficha.jpg) | ![Botiquín agrupado por vencimiento](docs/botiquin.jpg) |

![Botiquín en escritorio](docs/escritorio.jpg)

## Qué hace

- **Busca medicamentos reales** en [openFDA](https://open.fda.gov/apis/drug/label/), la API pública de la FDA de Estados Unidos.
- **Entiende nombres en español**: «paracetamol» se busca como «acetaminophen», aunque esté a medio escribir.
- **Muestra la ficha oficial** en secciones: para qué sirve, cómo se usa, advertencias, interacciones y más.
- **Avisa de lo vencido y lo que vence en los próximos 60 días.**
- **Detecta ingredientes repetidos** entre productos distintos, para no tomar dosis doble sin querer.
- **Guarda todo en el dispositivo**, sin cuentas ni servidor propio.

## Tecnologías

Expo 58, React Native 0.88, React 19, TypeScript, Expo Router, styled-components, AsyncStorage, Jest y React Native Testing Library.

## Decisiones técnicas

- **Vencimiento por mes:** las cajas indican mes y año, así que un producto sirve hasta el último día de ese mes.
- **Búsquedas canceladas:** cada tecla espera 350 ms y cancela la consulta anterior, para que una respuesta lenta no pise a una más nueva.
- **Fichas legibles:** openFDA entrega párrafos enormes. `src/lib/labelText.ts` los separa en viñetas y párrafos cortos.
- **Almacenamiento defensivo:** si falla la lectura de lo guardado, la app no escribe encima; si hay datos dañados, descarta solo esos.
- **Accesibilidad:** el contraste de ambos temas se comprueba en las pruebas, y la app se puede usar con teclado.

## Cómo ejecutarla

```bash
npm install
npm start
```

| Comando | Para qué |
| --- | --- |
| `npm run web` | Abrir en el navegador |
| `npm test` | Ejecutar las pruebas |
| `npm run typecheck` | Comprobar los tipos |
| `npm run build:web` | Generar la versión web en `dist/` |

`vercel.json` ya incluye lo necesario para publicar la versión web en Vercel.

## Estructura

```
src/
  app/         Rutas (Expo Router)
  screens/     Pantallas
  components/  Componentes de interfaz
  hooks/       Búsqueda y carga de fichas
  providers/   Estado del botiquín
  lib/         Lógica sin interfaz: API, fechas, textos
  theme/       Colores y tipografías
```

## Aviso

La información es de referencia, está en inglés y corresponde a productos de Estados Unidos. No reemplaza la opinión de un profesional de la salud.
