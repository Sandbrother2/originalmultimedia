# Vercel Deployment Guide for Original Media Production

## Prerequisites
- GitHub account
- Vercel account (sign up at vercel.com)
- Your code pushed to a GitHub repository

## Step 1: Prepare Your Repository

Make sure these files are in your repository root:
- `/vercel.json` ✅ (already created)
- `/api/index.py` ✅ (serverless function)
- `/api/requirements.txt` ✅ (Python dependencies)
- `/frontend/` folder with React app ✅

## Step 2: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit for Vercel deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## Step 3: Deploy to Vercel

### Option A: Using Vercel Dashboard (Easiest)

1. Go to https://vercel.com/new
2. Click "Import Project"
3. Select your GitHub repository
4. Vercel will auto-detect the configuration from `vercel.json`
5. Click "Deploy"

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

## Step 4: Configure Environment Variables

In Vercel Dashboard:
1. Go to your project → Settings → Environment Variables
2. Add these variables:

```
RESEND_API_KEY = re_RySjvFWT_PBmKJkKaK3jCoDsEgjBTcxaq
RECIPIENT_EMAIL = info@originalmultimedia.com
SENDER_EMAIL = bookings@resend.dev
```

3. Click "Save"
4. Redeploy your project

## Step 5: Configure Custom Domain (www.originalmultimedia.com)

1. In Vercel Dashboard → Settings → Domains
2. Add domain: `www.originalmultimedia.com`
3. Follow Vercel's DNS configuration instructions:
   - Add CNAME record: `www` → `cname.vercel-dns.com`
   - OR add A record for root domain

### DNS Configuration Example:

**For www.originalmultimedia.com:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**For originalmultimedia.com (root):**
```
Type: A
Name: @
Value: 76.76.21.21
```

## Step 6: Verify Deployment

1. Visit your Vercel URL (e.g., `your-project.vercel.app`)
2. Test the booking form
3. Verify emails are being sent to info@originalmultimedia.com

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json` and `requirements.txt`

### API Not Working
- Verify environment variables are set
- Check Function logs in Vercel dashboard
- Ensure `/api/index.py` is in the repository

### Blank Page
- Check browser console for errors
- Verify `frontend/build` folder is created during build
- Check Vercel build logs

### Email Not Sending
- Verify RESEND_API_KEY is set correctly
- Check Function logs for errors
- Test with a simple booking submission

## Important Notes

1. **Serverless Functions**: The backend runs as a Vercel serverless function, not a traditional server
2. **MongoDB**: If you want database functionality, you'll need to:
   - Add `MONGO_URL` environment variable
   - Install `motor` in `api/requirements.txt`
   - Update `/api/index.py` to include database operations

3. **Email Limits**: Free Resend tier = 100 emails/day

4. **Cold Starts**: First API call may be slow (serverless cold start)

## Custom Domain Setup Complete Checklist

- [ ] Domain DNS configured
- [ ] SSL certificate active (Vercel handles automatically)
- [ ] www.originalmultimedia.com resolves correctly
- [ ] Booking form works on custom domain
- [ ] Emails sent to info@originalmultimedia.com

## Support

If you encounter issues:
1. Check Vercel's documentation: https://vercel.com/docs
2. Review Function logs in Vercel dashboard
3. Test API endpoint directly: `https://your-site.vercel.app/api/health`
