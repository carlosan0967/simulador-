# Simulador de Partidos Europeos (Frontend + Backend)

Aplicación web completa (base escalable) para simular partidos entre equipos de **Premier League, La Liga, Bundesliga, Serie A y Ligue 1**.

## Stack

- **Frontend:** React + Vite + Framer Motion + Chart.js
- **Backend:** Node.js + Express
- **Estilo:** CSS moderno, dark mode, glassmorphism y acentos neón

## Estructura del proyecto

```bash
simulador-/
  backend/
    src/
      data/
      routes/
      services/
  frontend/
    src/
      components/
      services/
      styles/
      utils/
```

## Funcionalidades incluidas

- Selector de equipo local y visitante.
- Simulación avanzada con:
  - forma reciente
  - goles promedio a favor/en contra
  - ataque/defensa
  - ventaja de local
- Probabilidades de victoria/empate.
- Timeline minuto a minuto (0 a 90) con eventos.
- Gráficos de posesión y estadísticas de partido.
- Historial de enfrentamientos (API real o fallback con nombres reales de los equipos seleccionados).
- Modo torneo (8, 16 o 32 equipos):
  - fase de grupos
  - clasificación automática
  - eliminatorias con prórroga/penales
  - rondas nombradas correctamente (`Octavos`, `Cuartos`, `Semifinal`, `Final`) según tamaño.
- Persistencia en `localStorage`:
  - simulaciones
  - torneos
- Modo oscuro/claro.

## Datos reales y fallback

El backend intenta consumir API-Football cuando existe la variable de entorno `FOOTBALL_API_KEY`.

Si no hay API key o falla la API, se usa un dataset simulado realista para que la app siga funcionando.

### Variables de entorno backend

Crea `backend/.env`:

```env
PORT=4000
FOOTBALL_API_KEY=tu_api_key
FOOTBALL_SEASON=2025
```

## Ejecución local

### 1) Backend

```bash
cd backend
npm install
npm run dev
```

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Opcional: crear `frontend/.env` si cambias URL del backend:

```env
VITE_API_URL=http://localhost:4000/api
```

## API principal (backend)

- `GET /api/health`
- `GET /api/teams`
- `POST /api/simulation/match` -> `{ homeTeamId, awayTeamId }`
- `POST /api/tournament/simulate` -> `{ teamIds: number[] }`

## Algoritmo resumido

La simulación combina:

1. Potencia ofensiva y defensiva de ambos equipos.
2. Promedios de gol recientes.
3. Forma reciente y ventaja de local.
4. Muestreo Poisson para generar goles realistas.
5. Estadísticas derivadas (posesión, tiros, faltas, tarjetas).
6. Eventos minuto a minuto ordenados por tiempo.
7. En eliminatorias, desempate por prórroga y penales.

## Próximos pasos recomendados

- Conectar más endpoints reales (alineaciones, xG, lesiones).
- Ranking global persistido en base de datos.
- Bracket visual completo con animaciones para knockout.
- Autenticación para guardar progreso por usuario.
