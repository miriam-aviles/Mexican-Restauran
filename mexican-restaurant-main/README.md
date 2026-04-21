# El Fogon Veracruzano - Mexican Restaurant Website

## Security Guidelines

### Environment Variables

This project uses environment variables for sensitive information. Never commit these to version control.

1. Copy `.env.example` to `.env.local` and fill in your actual values
2. For production, set these variables in your Vercel dashboard

### API Keys and Secrets

- All API keys and secrets are stored as environment variables
- Server-side environment variables are only accessible in Server Components, API Routes, and Server Actions
- Client-side environment variables must be prefixed with `NEXT_PUBLIC_`

### Authentication

- Admin authentication is handled through Supabase
- Role-based access control is implemented for admin routes
- Failed login attempts are rate-limited to prevent brute force attacks

### API Security

- All API routes implement input validation using Zod
- Rate limiting is applied to prevent abuse
- CORS is configured to restrict access to trusted domains
- Security headers are added via middleware

### Database Security

- Database credentials are stored as environment variables
- Queries use parameterized statements to prevent SQL injection
- Row-level security is implemented in Supabase

### Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables in the Vercel dashboard
4. Deploy your application

### Security Best Practices

- Keep all dependencies updated
- Regularly audit your code for security vulnerabilities
- Use HTTPS for all communications
- Implement proper error handling to avoid leaking sensitive information
- Sanitize all user inputs before processing or storing them

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## License

This project is proprietary and confidential.
```

Let's create a security policy file:
