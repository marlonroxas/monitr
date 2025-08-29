import React, { useEffect, useState, useCallback } from 'react';
import { 
  Table, 
  ThemeProvider
} from 'elevate-ui';
import {
  GlobalStyle,
  StyledPaper,
  StyledButton,
  StyledAlert,
  StyledTypography,
  TableContainer,
  StatusCell,
  LoadingIndicator,
  LogoImage,
  DashboardContainer,
  LoadingContainer,
  LoadingSpinner
} from './styles';

const loadGoogleFonts = () => {
  if (document.head.querySelector('link[href*="fonts.googleapis.com"]')) {
    return;
  }
  
  const fontLink = document.createElement('link');
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap';
  fontLink.rel = 'stylesheet';
  fontLink.onerror = () => console.warn('Failed to load Google Fonts');
  document.head.appendChild(fontLink);
};

loadGoogleFonts();

const monitrTheme = {
  colors: {
    primary: '#007bff',
    secondary: '#6c757d',
    success: '#28a745',
    warning: '#fd7e14',
    danger: '#dc3545',
    info: '#17a2b8',
    light: '#f8f9fa',
    dark: '#343a40'
  },
  typography: {
    fontFamily: 'Montserrat, Roboto, sans-serif'
  }
};

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4001';
const environments = ['s1nxt', 's4nxt', 's5nxt', 'SIT1', 'SIT4', 'SIT5', 'PROD'];

function getStatusColor(statusData) {
  let status;
  if (typeof statusData === 'string') {
    status = statusData;
  } else if (statusData && statusData.displayStatus) {
    status = statusData.displayStatus;
  } else {
    return '#343a40';
  }
  
  const statusLower = status?.toLowerCase();
  
  const colorMap = {
    'running': '#28a745',
    'up': '#28a745',
    'created': '#28a745',
    'accepted': '#28a745',
    'no content': '#28a745',
    
    'moved permanently': '#007bff',
    'found (redirect)': '#007bff',
    'not modified': '#007bff',
    'redirect': '#007bff',
    
    'bad request': '#fd7e14',
    'unauthorized': '#fd7e14',
    'forbidden': '#fd7e14',
    'unprocessable entity': '#fd7e14',
    'too many requests': '#fd7e14',
    'request timeout': '#fd7e14',
    "i'm a teapot": '#fd7e14',
    'client error': '#fd7e14',
    
    'not found': '#6c757d',
    
    'internal server error': '#dc3545',
    'bad gateway': '#dc3545',
    'service unavailable': '#dc3545',
    'gateway timeout': '#dc3545',
    'insufficient storage': '#dc3545',
    'web server is down': '#dc3545',
    'server error': '#dc3545',
    
    'dns error': '#721c24',
    'connection refused': '#721c24',
    'network timeout': '#721c24',
    'protocol error': '#721c24',
    'ssl certificate expired': '#721c24',
    'ssl verification failed': '#721c24',
    'network error': '#721c24',
    'down': '#721c24',
    
    'vacant': '#17a2b8'
  };
  
  return colorMap[statusLower] || '#343a40';
}

function normalizeStatus(statusData, isVacant) {
  if (isVacant) return 'Vacant';
  if (!statusData) return 'Loading...';
  
  // Handle both old string format and new object format
  if (typeof statusData === 'string') {
    return statusData;
  }
  
  // New object format
  return statusData.displayStatus || 'Unknown';
}

function getTooltipText(statusData) {
  if (!statusData || typeof statusData === 'string') {
    return statusData || 'No status information';
  }
  
  let tooltip = `Status: ${statusData.displayStatus}`;
  
  if (statusData.statusCode !== null) {
    tooltip += `\nHTTP Code: ${statusData.statusCode}`;
  }
  
  if (statusData.url) {
    tooltip += `\nURL: ${statusData.url}`;
  }
  
  if (statusData.timestamp) {
    tooltip += `\nChecked: ${statusData.timestamp}`;
  }
  
  if (statusData.responseTime) {
    tooltip += `\nResponse Time: ${statusData.responseTime}ms`;
  }
  
  if (statusData.error) {
    tooltip += `\nError: ${statusData.error}`;
  }
  return tooltip;
}

function getAssetSummary(assetName, assetStatuses, environments) {
  const assetData = assetStatuses[assetName] || {};
  const envStatuses = environments.map(env => {
    const statusData = assetData[env];
    if (!statusData) return { env, status: 'Loading...', healthStatus: 'unknown' };
    
    const displayStatus = normalizeStatus(statusData, false);
    const healthStatus = statusData?.healthStatus || 'unknown';
    return { env, status: displayStatus, healthStatus };
  });

  // Count health statuses
  const healthCounts = envStatuses.reduce((acc, item) => {
    const health = item.healthStatus;
    acc[health] = (acc[health] || 0) + 1;
    return acc;
  }, {});

  // Build summary text
  let summary = `Asset: ${assetName}\n`;
  summary += `Total Environments: ${environments.length}\n\n`;
  
  // Health status summary
  if (healthCounts.healthy > 0) summary += `✅ Healthy: ${healthCounts.healthy}\n`;
  if (healthCounts.warning > 0) summary += `⚠️ Warning: ${healthCounts.warning}\n`;
  if (healthCounts.error > 0) summary += `🔴 Error: ${healthCounts.error}\n`;
  if (healthCounts.critical > 0) summary += `🚨 Critical: ${healthCounts.critical}\n`;
  if (healthCounts.unknown > 0) summary += `❓ Unknown: ${healthCounts.unknown}\n`;
  
  summary += `\nEnvironment Details:\n`;
  envStatuses.forEach(({ env, status, healthStatus }) => {
    const statusIcon = {
      'healthy': '✅',
      'warning': '⚠️',
      'error': '🔴',
      'critical': '🚨',
      'unknown': '❓'
    }[healthStatus] || '❓';
    
    summary += `${statusIcon} ${env.toUpperCase()}: ${status}\n`;
  });

  return summary;
}

function App() {
  const [assetNames, setAssetNames] = useState([]);
  const [assetStatuses, setAssetStatuses] = useState({});
  const [loadingAssets, setLoadingAssets] = useState(new Set());
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAssetData = useCallback(async (asset) => {
    try {
      const response = await fetch(`${API_BASE_URL}/healthcheck/${asset}`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching data for asset ${asset}:`, error);
      throw error;
    }
  }, []);

  useEffect(() => {
    async function initializeAndFetchProgressively() {
      try {
        setError(null);
        
        const assetsResponse = await fetch(`${API_BASE_URL}/assets`);
        if (!assetsResponse.ok) {
          throw new Error(`Failed to fetch assets: ${assetsResponse.statusText}`);
        }
        
        const assetsData = await assetsResponse.json();
        const allAssets = assetsData.assets;
        
        if (!Array.isArray(allAssets) || allAssets.length === 0) {
          throw new Error('No assets found');
        }
        
        setAssetNames(allAssets);
        setIsInitialLoading(false);
        
        const initialStatuses = {};
        allAssets.forEach(asset => {
          initialStatuses[asset] = {};
          environments.forEach(env => {
            initialStatuses[asset][env] = null;
          });
        });
        setAssetStatuses(initialStatuses);
        
        const fetchPromises = allAssets.map(async (asset) => {
          setLoadingAssets(prev => new Set([...prev, asset]));
          
          try {
            const data = await fetchAssetData(asset);
            
            setAssetStatuses(prev => ({
              ...prev,
              [asset]: data.environments
            }));
            
          } catch (error) {
            console.error(`Failed to fetch asset ${asset}:`, error);
          } finally {
            setLoadingAssets(prev => {
              const newSet = new Set(prev);
              newSet.delete(asset);
              return newSet;
            });
          }
        });
        
        await Promise.all(fetchPromises);
        
      } catch (error) {
        console.error('Error initializing dashboard:', error);
        setError(error.message);
        setIsInitialLoading(false);
      }
    }
    
    initializeAndFetchProgressively();
  }, [fetchAssetData]);

  if (error) {
    return (
      <ThemeProvider theme={monitrTheme}>
        <GlobalStyle />
        <DashboardContainer>
          <StyledPaper style={{ padding: '30px', maxWidth: '600px', margin: '50px auto' }}>
            <StyledTypography variant="h1" style={{ color: monitrTheme.colors.danger, marginBottom: '20px', textAlign: 'center' }}>
              MoniTR Dashboard Error
            </StyledTypography>
            <StyledAlert type="error" style={{ marginBottom: '30px' }}>
              Failed to load dashboard: {error}
            </StyledAlert>
            <div style={{ textAlign: 'center' }}>
              <StyledButton 
                onClick={() => window.location.reload()} 
                color="primary"
                size="large"
              >
                Retry Dashboard
              </StyledButton>
            </div>
          </StyledPaper>
        </DashboardContainer>
      </ThemeProvider>
    );
  }

  if (isInitialLoading) {
    return (
      <ThemeProvider theme={monitrTheme}>
        <GlobalStyle />
        <DashboardContainer>
          <StyledPaper style={{ padding: '40px', maxWidth: '500px', margin: '50px auto' }}>
            <LoadingContainer>
              <LoadingSpinner />
              <StyledTypography variant="h1" style={{ color: monitrTheme.colors.dark, marginBottom: '16px', textAlign: 'center' }}>
                MoniTR Health Dashboard
              </StyledTypography>
              <StyledTypography variant="body1" style={{ color: monitrTheme.colors.secondary, fontSize: '16px', textAlign: 'center' }}>
                Loading dashboard...
              </StyledTypography>
            </LoadingContainer>
          </StyledPaper>
        </DashboardContainer>
      </ThemeProvider>
    );
  }

  const tableColumns = [
    {
      Header: 'Assets',
      accessor: 'asset',
      Cell: ({ value }) => {
        const assetSummary = getAssetSummary(value, assetStatuses, environments);
        
        return (
          <div>
            <StyledTypography 
              variant="body2" 
              style={{ 
                fontWeight: '500', 
                color: monitrTheme.colors.dark,
                cursor: 'pointer',
                textDecoration: 'underline dotted',
                textDecorationColor: monitrTheme.colors.primary,
                textUnderlineOffset: '2px'
              }}
              title={assetSummary}
              onMouseEnter={(e) => {
                e.target.style.opacity = '0.8';
                e.target.style.color = monitrTheme.colors.primary;
              }}
              onMouseLeave={(e) => {
                e.target.style.opacity = '1';
                e.target.style.color = monitrTheme.colors.dark;
              }}
            >
              {value}
            </StyledTypography>
            {loadingAssets.has(value) && (
              <LoadingIndicator 
                variant="caption" 
                style={{ 
                  marginLeft: 8, 
                  color: monitrTheme.colors.primary, 
                  fontStyle: 'italic'
                }}
              >
                (Checking...)
              </LoadingIndicator>
            )}
          </div>
        );
      }
    },
    ...environments.map(env => ({
      Header: env.toUpperCase(),
      accessor: env,
      Cell: ({ original }) => {
        const statusData = assetStatuses[original.asset]?.[env];
        const isLoading = statusData === null;
        const displayStatus = isLoading ? 'Loading...' : normalizeStatus(statusData, false);
        const color = isLoading ? monitrTheme.colors.secondary : getStatusColor(statusData);
        const tooltipText = isLoading ? 'Loading...' : getTooltipText(statusData);
        
        return (
          <StatusCell
            variant="body2"
            style={{
              color: color,
              fontStyle: isLoading ? 'italic' : 'normal',
              cursor: isLoading ? 'default' : 'pointer',
              textDecoration: isLoading ? 'none' : 'underline dotted',
              textDecorationColor: color,
              textUnderlineOffset: '2px',
              fontWeight: '500',
              textAlign: 'center'
            }}
            title={tooltipText}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.target.style.opacity = '0.8';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.opacity = '1';
            }}
          >
            {displayStatus}
          </StatusCell>
        );
      }
    }))
  ];

  const tableData = assetNames.map(asset => ({
    asset,
    ...environments.reduce((acc, env) => {
      acc[env] = assetStatuses[asset]?.[env];
      return acc;
    }, {})
  }));

  return (
    <ThemeProvider theme={monitrTheme}>
      <GlobalStyle />
      <DashboardContainer>
        <StyledPaper>
          <LogoImage
            src="/MoniTR - logo.jpg"
            alt="MoniTR Logo"
          />
          <TableContainer>
            <Table
              data={tableData}
              columns={tableColumns}
              showPagination={false}
              showPageSizeOptions={false}
              defaultPageSize={tableData.length}
              minRows={tableData.length}
              className="monitr-health-table"
              style={{
                width: '100%',
                fontFamily: monitrTheme.typography.fontFamily
              }}
            />
          </TableContainer>
          
          {loadingAssets.size > 0 && (
            <StyledAlert 
              type="info" 
              style={{ 
                marginTop: '24px'
              }}
            >
              <StyledTypography variant="body2" style={{ fontWeight: '500', textAlign: 'center' }}>
                Currently checking: {Array.from(loadingAssets).join(', ')}
              </StyledTypography>
            </StyledAlert>
          )}
        </StyledPaper>
      </DashboardContainer>
    </ThemeProvider>
  );
}

export default App;
