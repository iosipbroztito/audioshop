import styled from '@emotion/styled';

const colors = {
  bg: '#f8f9fa',
  border: '#e9ecef',
  text: '#212529',
  primary: '#007bff',
  success: '#28a745',
  warning: '#ffc107',
  danger: '#dc3545',
  cardBg: '#ffffff',
  lightText: '#6c757d',
};

export const Container = styled.div`
  max-width: 900px;
  margin: 80px auto 2rem;
  padding: 1.5rem;
  background-color: ${colors.bg};
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
`;

export const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: bold;
  color: ${colors.text};
  margin-bottom: 1.5rem;
`;

export const Pagination = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
`;

export const PageButton = styled.button`
  padding: 0.5rem 1rem;
  border: 1px solid ${colors.border};
  border-radius: 6px;
  background-color: white;
  color: ${colors.text};
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    background-color: ${colors.bg};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const PageInfo = styled.span`
  color: ${colors.lightText};
  font-size: 0.9rem;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin-top: 1.5rem;
  font-size: 0.95rem;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  background-color: white;
`;

export const TableHead = styled.thead`
  background-color: #f0f0f0;
`;

export const TableRow = styled.tr`
  background-color: white;
  
  &:nth-of-type(even) {
    background-color: #f9f9f9;
  }

  &:hover {
    background-color: #f1f3f5;
  }
`;

export const TableCell = styled.th`
  padding: 0.75rem 1rem;
  text-align: left;
  background-color: #f0f0f0;
  border-bottom: 1px solid ${colors.border};
  font-weight: 500;
  color: ${colors.text};
`;

export const TableData = styled.td`
  padding: 0.75rem 1rem;
  border-bottom: 1px solid ${colors.border};
  color: ${colors.text};
`;

export const StatusBadge = styled.span<{ status?: string }>`
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 500;
  background-color: ${({ status }) =>
    status === 'completed' ? '#d4edda' :
    status === 'processing' ? '#fff3cd' :
    status === 'cancelled' ? '#f8d7da' :
    '#e2e3e5'};
  color: ${({ status }) =>
    status === 'completed' ? '#155724' :
    status === 'processing' ? '#856404' :
    status === 'cancelled' ? '#721c24' :
    '#383d41'};
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: ${colors.lightText};
  background-color: ${colors.cardBg};
  border: 1px solid ${colors.border};
  border-radius: 8px;
  margin-top: 1rem;
`;

export const LoadingState = styled.div`
  text-align: center;
  padding: 2rem;
  color: ${colors.lightText};
`;

export const ErrorState = styled.div`
  padding: 1rem;
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c2c7;
  border-radius: 6px;
  margin-bottom: 1rem;
  font-size: 0.9rem;
`;