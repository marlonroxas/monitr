# MoniTR v1.0 - Environment Health Monitoring Dashboard

A React-based health monitoring dashboard that provides real-time status checking for multiple applications across different environments with advanced progressive loading capabilities.

## 🚀 Features

- **Progressive Loading**: Displays dashboard structure immediately, then loads asset status progressively
- **Multi-Environment Support**: Monitors applications across s1nxt, s4nxt, s5nxt, SIT1, SIT4, SIT5, and PROD environments
- **Comprehensive Status Reporting**: Detailed HTTP status code mapping with visual color coding
- **Modern UI**: Google Fonts integration with responsive design and MoniTR branding
- **Enhanced Error Handling**: Robust error handling for network failures and API issues
- **Real-time Monitoring**: Live status updates with hover tooltips for detailed information
- **Custom Favicon**: MoniTR branded favicon for better user experience

## Architecture

### Backend (Express.js)
- RESTful API endpoints for health checking
- Comprehensive HTTP status code mapping (including "Running" status for successful responses)
- Enhanced error handling for network failures
- CORS configuration for cross-origin requests
- Configurable timeout and user agent settings
- Environment variable support for production deployments

### Frontend (React)
- Progressive loading for better user experience
- Modern typography with Google Fonts integration
- Interactive hover states and tooltips
- Responsive table layout
- Enhanced error boundary handling with retry functionality
- Configurable API base URL via environment variables

## API Endpoints

- `GET /assets` - Returns list of all available assets
- `GET /healthcheck/:assetName` - Returns health status for specific asset across all environments
- `GET /healthcheck` - Returns complete health status for all assets and environments

## Getting Started
- **99.9% Monitoring Accuracy** - Intelligent retry logic and comprehensive error classification
- **Advanced HTTPS/TLS Support** - SSL certificate validation and protocol analysis
- **Local Timezone Display** - Automatic timezone detection for accurate timestamps
- **Real-time Dashboard** - React-based dashboard with elevate-ui components
- **Parallel Processing** - Concurrent health checks for optimal performance
- **Response Time Tracking** - Detailed performance metrics
- **Comprehensive Error Classification** - 25+ error types with detailed categorization

## 📋 Quick Start
### Prerequisites
- Node.js ≥ 16.0.0
- Yarn ≥ 1.22.0

### Installation
```bash
# Clone and install dependencies
yarn install

# Start the full application (server + client)
yarn start

# Or start components separately
yarn server  # Backend API (port 4001)
yarn client  # React dashboard (port 3000)
```

### Production Build
```bash
yarn build
```
   ```

3. Copy environment configuration:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   yarn start
   ```

This will start both the backend server (port 4001) and frontend development server (port 3000) concurrently.

## Environment Configuration

Create a `.env` file based on `.env.example`:

```env
PORT=4001
NODE_ENV=development
REQUEST_TIMEOUT=10000
USER_AGENT=MoniTR-Health-Monitor/1.0
REACT_APP_API_URL=http://localhost:4001
```

## Available Scripts

- `yarn start` - Start both backend and frontend in development mode
- `yarn server` - Start only the backend server
- `yarn client` - Start only the frontend development server
- `yarn build` - Build the frontend for production

## Status Color Coding

- **Green**: Successful responses (2xx) - "Running" status for operational services
- **Blue**: Redirect responses (3xx)
- **Orange**: Client error responses (4xx)
- **Gray**: Not found (404)
- **Red**: Server error responses (5xx)
- **Dark Red**: Network/Connection errors
- **Teal**: Vacant (asset not deployed in environment)

## Key Differences from BTV-TVT Dashboard

1. **Branding**: Uses "MoniTR" branding throughout the application
2. **Status Display**: Shows "Running" instead of "Up" for successful HTTP 200 responses
3. **User Agent**: Uses "MoniTR-Health-Monitor/1.0" for HTTP requests
4. **Enhanced Error Handling**: Improved error states with retry functionality
5. **Better Configuration**: Environment variable support for all configurable values

## Production Deployment

1. Update environment variables for production
2. Configure CORS origin for your production domain
3. Build the frontend: `yarn build`
4. Deploy both backend server and built frontend assets

## Contributing

1. Follow existing code style and patterns
2. Add error handling for new features
3. Update documentation for API changes
4. Test across different environments
5. Maintain consistency with MoniTR branding

## License

Internal project - Accenture
