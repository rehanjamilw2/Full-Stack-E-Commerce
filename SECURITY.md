# 🔒 Security Guidelines

## ⚠️ IMPORTANT: Before Open Sourcing

This project contains sensitive configuration files. Follow these guidelines to securely open source your project.

---

## 📁 Files to Keep Private (DO NOT COMMIT)

### Backend:
- ✅ `backend/.env` - Contains secrets and API keys
- ✅ `backend/uploads/` - User uploaded files
- ✅ `backend/node_modules/` - Dependencies

### Frontend:
- ✅ `frontend/.env` - Contains API keys
- ✅ `frontend/node_modules/` - Dependencies
- ✅ `frontend/dist/` - Build output

### Root:
- ✅ `.env` files
- ✅ `node_modules/`
- ✅ `package-lock.json` (optional)

---

## 🔐 Sensitive Information to Protect

### 1. **JWT Secret**
Location: `backend/.env`
```env
JWT_SECRET=your_super_secret_key_CHANGE_THIS
```
**Action:** Generate a new random string for production:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 2. **Database Credentials**
Location: `backend/.env`
```env
MONGODB_URI=mongodb://username:password@host:port/database
```
**Action:** Use environment variables in production, never commit credentials.

### 3. **Payment Gateway Keys**
Location: `backend/.env` and `frontend/.env`
```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
PAYPAL_CLIENT_ID=...
PAYPAL_SECRET=...
```
**Action:** Get your own keys from Stripe/PayPal dashboards.

### 4. **Email Credentials**
Location: `backend/.env`
```env
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```
**Action:** Use app-specific passwords, not your main password.

### 5. **Cloudinary Keys**
Location: `backend/.env`
```env
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```
**Action:** Create your own Cloudinary account.

---

## ✅ Safe to Commit

These files are safe and should be committed:

- ✅ `backend/.env.example` - Template without secrets
- ✅ `frontend/.env.example` - Template without secrets
- ✅ `backend/server.js` - Source code
- ✅ `frontend/src/` - Source code
- ✅ `package.json` - Dependencies list
- ✅ All documentation files

---

## 🚀 Deployment Security

### Environment Variables in Production

When deploying to production (Heroku, Vercel, Railway, etc.):

1. **Set environment variables in the platform's dashboard**
2. **Never commit `.env` files**
3. **Use strong, random secrets**

### Example for Production:

```bash
# Generate strong JWT secret
JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")

# Set in your hosting platform
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=generated_secret_above
FRONTEND_URL=https://yourdomain.com
```

---

## 📋 Pre-Commit Checklist

Before committing code to GitHub:

- [ ] Remove all `.env` files
- [ ] Remove `node_modules/` folders
- [ ] Remove `package-lock.json` (optional)
- [ ] Remove uploaded files in `backend/uploads/`
- [ ] Check `.gitignore` is properly configured
- [ ] Verify `.env.example` files exist
- [ ] Remove any hardcoded API keys in source code
- [ ] Update README with setup instructions

---

## 🔍 Check for Accidental Commits

### Check if .env was committed:
```bash
git log --all --full-history -- "**/.env"
```

### Remove .env from git history (if accidentally committed):
```bash
# Remove from git history
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch backend/.env frontend/.env" \
  --prune-empty --tag-name-filter cat -- --all

# Force push to GitHub
git push origin --force --all
```

### Rotate compromised secrets:
If you accidentally committed secrets:
1. **Change all passwords immediately**
2. **Regenerate all API keys**
3. **Update MongoDB password**
4. **Change JWT secret**

---

## 🛡️ Best Practices

### 1. **Use .env.example**
Keep a template file with placeholder values:
```env
# .env.example (SAFE TO COMMIT)
JWT_SECRET=your_secret_here
MONGODB_URI=mongodb://localhost:27017/db
```

### 2. **Add to .gitignore**
```gitignore
.env
.env.local
.env.*.local
```

### 3. **Use Secret Management Services**
For production:
- AWS Secrets Manager
- Azure Key Vault
- HashiCorp Vault
- Doppler
- GitHub Secrets (for CI/CD)

### 4. **Enable GitHub Secret Scanning**
Go to: Repository Settings → Security → Enable secret scanning

### 5. **Use Pre-commit Hooks**
Install `husky` to prevent committing secrets:
```bash
npm install husky --save-dev
npx husky install
```

---

## 📧 Default Credentials (Development Only)

The project includes default admin credentials for development:

```
Email: admin@eshop.com
Password: admin123
```

**⚠️ CHANGE THESE IN PRODUCTION!**

Create a script to change default credentials:
```bash
cd backend
npm run create-admin  # Create new admin with custom credentials
```

---

## 🔐 Security Checklist for Production

- [ ] Change default admin password
- [ ] Use strong JWT secret (64+ characters)
- [ ] Enable HTTPS
- [ ] Use environment variables for all secrets
- [ ] Enable CORS only for your domain
- [ ] Set up rate limiting
- [ ] Enable MongoDB authentication
- [ ] Use strong database passwords
- [ ] Regular security audits
- [ ] Keep dependencies updated
- [ ] Enable two-factor authentication (if available)

---

## 🚨 If Secrets Are Leaked

1. **Immediately change all compromised credentials**
2. **Regenerate all API keys**
3. **Update MongoDB credentials**
4. **Change JWT secret**
5. **Notify affected users (if user data compromised)**
6. **Review access logs for suspicious activity**

---

## 📚 Additional Resources

- [GitHub Security Features](https://docs.github.com/en/code-security)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [MongoDB Security Checklist](https://www.mongodb.com/docs/manual/administration/security-checklist/)

---

## 📞 Security Contact

If you discover a security vulnerability, please report it responsibly:

- **DO NOT** create a public GitHub issue
- **DO** email: security@yourdomain.com (add your email)
- Give reasonable time for fixes before public disclosure

---

**Stay Secure! 🔒**
