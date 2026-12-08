# Changelog

## [1.4.1] - 2026-12-08

### Corrigido
- Ajustado `vercel.json` na branch `main` (`git.deploymentEnabled["gh-pages"] = false` e `installCommand: "npm install"`) para impedir que a Vercel tente executar `vite build` sobre a branch estática `gh-pages` (que não possui `package.json`), além de incluir manifesto estático na própria `gh-pages` caso um redeploy manual seja acionado nela.
