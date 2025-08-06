# Deployment Guide

## 🚀 Quick Deployment Options

### Option 1: Vercel (Recommended)

1. **Connect to Vercel**
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Set Environment Variables**
   - Go to your Vercel dashboard
   - Add `OPENAI_API_KEY` with your OpenAI API key

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Option 2: Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `.next` folder to Netlify
   - Or use Netlify CLI:
   ```bash
   npm i -g netlify-cli
   netlify deploy
   ```

3. **Set Environment Variables**
   - Add `OPENAI_API_KEY` in Netlify dashboard

### Option 3: Railway

1. **Connect to Railway**
   - Connect your GitHub repository
   - Railway will auto-deploy

2. **Set Environment Variables**
   - Add `OPENAI_API_KEY` in Railway dashboard

## 🔧 Environment Variables

### Required
- `OPENAI_API_KEY` - Your OpenAI API key

### Optional
- `NODE_ENV` - Set to `production` for production builds

## 📋 Pre-deployment Checklist

- [ ] OpenAI API key is configured
- [ ] All dependencies are installed (`npm install`)
- [ ] Build passes locally (`npm run build`)
- [ ] Tests pass (if any)
- [ ] Environment variables are set in deployment platform

## 🐛 Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### API Key Issues
- Verify your OpenAI API key is valid
- Check that the key has access to Whisper and GPT-4 APIs
- Ensure the key is properly set in environment variables

### Deployment Issues
- Check deployment platform logs
- Verify all environment variables are set
- Ensure Node.js version is 18+

## 🔒 Security Notes

- Never commit your `.env` file
- Use environment variables for all sensitive data
- Enable HTTPS in production
- Consider rate limiting for API endpoints

## 📊 Monitoring

### Vercel Analytics
- Built-in analytics with Vercel
- Monitor API usage and performance

### Custom Monitoring
- Add logging to track API calls
- Monitor OpenAI API usage and costs
- Set up alerts for errors

## 🔄 Continuous Deployment

The repository includes GitHub Actions for automatic deployment:

1. **Push to main branch** triggers deployment
2. **Pull requests** create preview deployments
3. **Environment variables** are automatically included

### Required Secrets
- `VERCEL_TOKEN` - Vercel deployment token
- `ORG_ID` - Vercel organization ID
- `PROJECT_ID` - Vercel project ID
- `OPENAI_API_KEY` - OpenAI API key 