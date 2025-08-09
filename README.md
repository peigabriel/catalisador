# Catalisador 30 Dias (Vercel-ready)

Projeto Vite + React pronto para deploy na Vercel.

## Rodar localmente
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```
Saída em `dist/`.

## Deploy na Vercel
- Framework Preset: **Vite**
- Build Command: **npm run build**
- Output Directory: **dist**

## Problemas comuns
- `NOT_FOUND (404)`: o deploy finalizou mas a página não existe. Verifique se o output está em `dist/`.
- `ROUTER_CANNOT_MATCH (502)`: geralmente acontece quando o projeto não gerou arquivos estáticos (build falhou). Veja os Build Logs.
- `FUNCTION_*` / `MIDDLEWARE_*`: este projeto é **estático**. Se aparecer algo assim, há arquivos em `/api` ou `vercel.json` pedindo funções. Remova-os.
- `DEPLOYMENT_DISABLED (402)`: limite do plano/conta. Veja a aba **Usage** na Vercel.
