import styled, { createGlobalStyle } from 'styled-components';
import { Typography, Paper, Button, Alert } from 'elevate-ui';

export const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    font-family: 'Montserrat', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background-color: #f5f5f5;
  }

  * {
    box-sizing: border-box;
  }
`;

export const StyledPaper = styled(Paper)`
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  }
`;

export const StyledButton = styled(Button)`
  border-radius: 6px;
  text-transform: none;
  font-weight: 500;
  padding: 12px 24px;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }
`;

export const StyledAlert = styled(Alert)`
  border-radius: 8px;
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

export const StyledTypography = styled(Typography)`
  line-height: 1.6;
`;

export const TableContainer = styled.div`
  .monitr-health-table {
    border-collapse: collapse;
    width: 100%;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    border-radius: 8px;
    overflow: hidden;
    
    .rt-table {
      border: 1px solid #e1e5e9;
      border-radius: 8px;
      overflow: hidden;
    }
    
    .rt-thead {
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border-bottom: 2px solid #dee2e6;
    }
    
    .rt-th {
      padding: 16px 12px;
      font-weight: 600;
      font-size: 13px;
      color: #495057;
      text-transform: uppercase;
      letter-spacing: 1px;
      border-right: 1px solid #dee2e6;
      position: relative;
      
      &:last-child {
        border-right: none;
      }
      
      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: linear-gradient(90deg, #007bff, #0056b3);
        opacity: 0;
        transition: opacity 0.2s ease;
      }
      
      &:hover::after {
        opacity: 1;
      }
    }
    
    .rt-td {
      padding: 14px 12px;
      border-right: 1px solid #f1f3f4;
      border-bottom: 1px solid #f1f3f4;
      text-align: center;
      transition: background-color 0.2s ease;
      
      &:first-child {
        text-align: left;
        font-weight: 500;
      }
      
      &:last-child {
        border-right: none;
      }
    }
    
    .rt-tbody .rt-tr-group:last-child .rt-td {
      border-bottom: none;
    }
    
    .rt-tbody .rt-tr-group:hover .rt-td {
      background-color: #f8f9fa;
    }
    
    .rt-tbody .rt-tr-group:nth-child(even) .rt-td {
      background-color: #fdfdfd;
    }
    
    .rt-tbody .rt-tr-group:has(.rt-td:empty) {
      display: none;
    }
    
    .rt-tbody .rt-tr-group.-padRow {
      display: none !important;
    }
  }
`;

export const StatusCell = styled(Typography)`
  display: inline-block;
  transition: all 0.2s ease;
  border-radius: 4px;
  padding: 4px 8px;
  
  &:hover {
    opacity: 0.8;
    transform: scale(1.05);
  }
`;

export const LoadingIndicator = styled(Typography)`
  color: #007bff;
  font-style: italic;
  font-size: 11px;
  margin-left: 8px;
  animation: pulse 1.5s ease-in-out infinite alternate;
  
  @keyframes pulse {
    from {
      opacity: 0.6;
    }
    to {
      opacity: 1;
    }
  }
`;

export const LogoImage = styled.img`
  height: 100px;
  margin-bottom: 24px;
  transition: transform 0.2s ease;
  
  &:hover {
    transform: scale(1.02);
  }
`;

export const DashboardContainer = styled.div`
  min-height: 100vh;
`;

export const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
`;

export const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #007bff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
