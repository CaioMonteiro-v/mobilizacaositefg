# Fabio Garcia — Mobilização Digital

Site de mobilização digital com mapa de calor de Mato Grosso, ranking de lideranças, links rastreáveis, cadastros, eventos e integração com WhatsApp.

## Como rodar

```bash
npm install
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:3001

Em produção:

```bash
npm run build
npm start
```

## Funcionalidades

1. **Mapa de calor (MT)** — OpenStreetMap/CARTO + Leaflet Heat, com pontos por cidade
2. **Ranking de lideranças** — ordenado por quantidade de números cadastrados
3. **WhatsApp** — botões que abrem conversa direta (`wa.me`)
4. **Links parametrizados** — `/cadastro/:codigo` rastreia a origem do cadastro
5. **Registro de cadastros** — tabela com nome, telefone, data/hora e total da liderança
6. **Eventos** — nome, data, hora, local e descrição

## Configuração

WhatsApp oficial: `https://bit.ly/FalaFabio` (em `server/seed.ts` → `siteConfig.whatsappLink`).

Os dados ficam em `server/data/db.json` (criado automaticamente na primeira execução).

## Fotos das lideranças

Ao clicar em um município no mapa, o painel mostra capa, foto do coordenador e fotos das lideranças.

- Coloque fotos reais em `public/fotos/` (ex.: `ogeda.jpg`) e capas em `public/capas/`
- Referencie no perfil em `server/seed.ts` (`coordenadorFoto`, `capa`, `liderancas[].foto`)
- Sem foto customizada, o sistema gera um avatar ilustrado estável pelo nome

## Design

Paleta suave de rosa pétala e sálvia, tipografia Cormorant Garamond + Nunito, foco em delicadeza e usabilidade.
