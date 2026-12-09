# DEV TLS certificates (mkcert)

Files (local):

- `dev-cert.pem` / `dev-key.pem` — Vite HTTPS (localhost, 127.0.0.1, ::1, 192.168.50.5)
- `mkcert-rootCA.pem` — share with LAN peers so browsers trust the cert

## Regenerate (host machine)

```bash
mkcert -install
mkcert -cert-file certs/dev-cert.pem -key-file certs/dev-key.pem localhost 127.0.0.1 ::1 192.168.50.5
```

Copy `rootCA.pem` from `mkcert -CAROOT` to `certs/mkcert-rootCA.pem`.

## LAN peer trust (Windows)

1. Copy `mkcert-rootCA.pem` to the other PC  
2. Rename to `mkcert-rootCA.crt` if needed  
3. Double-click → Install Certificate → **Local Machine** → Place in **Trusted Root Certification Authorities**  
4. Open https://192.168.50.5:5173/

Do **not** commit `dev-key.pem`.
