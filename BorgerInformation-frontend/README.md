# BorgerInformation frontend

React- og Vite-applikation.

## Lokal udvikling

```bash
npm ci
npm run dev
```

Frontend bruger `http://localhost:7070` til backend under udvikling. Et
produktionsbuild bruger `/api` på samme domæne som frontend.

Kør frontend-testene med `npm test`.

## Deployment

GitHub Actions bygger frontend og kopierer filerne til
`/home/jetty/deployment/site/frontend` på Dropletten ved ændringer i frontend
eller deployment-workflowet på `master`. Eksisterende filer i mappen slettes
ikke. Workflowet deployer kun committed kode, ikke lokale ændringer.

### GitHub og SSH

1. Opret et separat SSH-nøglepar uden adgangskode til deployment, og tilføj den
   offentlige nøgle til `jetty`-brugerens `~/.ssh/authorized_keys` på Dropletten.
   Kontrollér, at `jetty` kan logge ind med nøglen og skrive til
   `/home/jetty/deployment/site`. Del aldrig den private nøgle i chat eller Git.
2. Tilføj følgende under repositoryets **Settings → Secrets and variables →
   Actions → New repository secret**:
   - `FRONTEND_DEPLOY_HOST`: Droplettens offentlige IP eller DNS-navn.
   - `FRONTEND_DEPLOY_SSH_KEY`: hele den private deployment-nøgle.
   - `FRONTEND_DEPLOY_KNOWN_HOSTS`: serverens verificerede SSH-hostnøgle i
     `known_hosts`-format, med samme hostnavn eller IP som ovenfor.
3. Kontrollér hostnøglens fingerprint via Droplettens konsol, eksempelvis med
   `sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub`. Sammenlign det med
   fingerprintet for nøglen i `FRONTEND_DEPLOY_KNOWN_HOSTS`, før den gemmes.
   Brug ikke en uverificeret `ssh-keyscan`-nøgle som eneste tillidsgrundlag.

### Caddy

Den eksisterende Caddy-container monterer `site` som `/srv`. Servér kun
`/srv/frontend`, ikke hele `/srv`, da den også indeholder backend-filer. Når
første build er kopieret til frontend-mappen, kan Caddy-konfigurationen i
`/home/jetty/deployment/Caddyfile` ændres til:

```caddyfile
borgerhub.dk {
    handle_path /api/* {
        reverse_proxy borgerhub_app:7070
    }

    @backend path /auth /auth/* /createuser /users /users/* /createCategory /categories /categories/* /events /events/*
    handle @backend {
        reverse_proxy borgerhub_app:7070
    }

    handle {
        root * /srv/frontend
        try_files {path} /index.html
        file_server
    }
}
```

De eksisterende API-stier videresendes fortsat uden `/api`. Nye backend-ruter
uden `/api` skal også føjes til `@backend`, hvis de skal være tilgængelige
direkte. Validér og genindlæs konfigurationen i den eksisterende Caddy-container
efter ændringen:

```bash
sudo docker exec deployment_caddy_run_26d8fabd8476 caddy validate --config /etc/caddy/Caddyfile
sudo docker exec deployment_caddy_run_26d8fabd8476 caddy reload --config /etc/caddy/Caddyfile
```

Kør kun `reload`, hvis valideringen lykkes. Kontrollér derefter frontend og
login på `https://borgerhub.dk`. Containerens navn kan ændre sig ved genstart;
find det aktuelle navn med `docker ps`, hvis kommandoerne fejler.
