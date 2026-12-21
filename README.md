# Nexus ERP

A desktop-first ERP interface for NEXUS STEEL TRADING, based on the supplied product brief.

## Run

The login API uses Vercel serverless functions. For local development, install the Vercel CLI and run:

```powershell
npm install -g vercel
vercel dev
```

Set `NEXUS_ADMIN_PASSWORD=admin` and `NEXUS_SESSION_SECRET` in a local `.env.local` file (ignored by Git) before starting. Generate a session secret with:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

For deployment, add both values under **Vercel → Project Settings → Environment Variables** and redeploy. The login username is `yosef` (case-insensitive). The password is read from the environment and is never stored in the repository.

> **Showcase only:** `admin` is a weak password. Use a unique, strong password before sharing the deployment. This demo gate does not protect the static mock ERP data or replace production authentication and server-side authorization.

## Implementation Checklist

- [x] NEXUS STEEL TRADING responsive ERP shell
- [x] Business dashboard with revenue, stock, orders, and profit metrics
- [x] Inventory product list and product search
- [x] Add-product workflow
- [x] Purchasing module and operational checklist
- [x] Sales module and operational checklist
- [x] Accounting and finance module
- [x] Customer and supplier CRM
- [x] Warehouse and stock movement area
- [x] Employee management area
- [x] Point-of-sale product grid and working cart
- [x] Reports and analytics module
- [x] Logistics and delivery module
- [x] Configuration and system settings
- [x] User/profile and system-status areas
- [x] Responsive sidebar and mobile navigation
- [x] Global search shortcuts
- [x] Quick-add modal
- [x] Toast feedback for actions
- [x] Server-validated username/password login with an HTTP-only session cookie
- [x] Sign-out and session expiry
- [x] Environment-based credentials (no password committed)
