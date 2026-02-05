import styled from "@emotion/styled";

const colors = {
  headerBg: "#f0f0f0",
  rowBg: "#ffffff",  
  rowAlt: "#f9f9f9", 
  rowHover: "#f1f3f5",
  border: "#e0e0e0",
  buttonBg: "#28a745",
  buttonHover: "#218838",
  buttonText: "#fff",
};

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin-top: 1.5rem;
  font-size: 0.95rem;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
`;

export const TableHead = styled.thead``;

export const TableRow = styled.tr`
  background-color: ${colors.rowBg}; /* Белый фон по умолчанию для всех строк */
  
  &:nth-of-type(even) {
    background-color: ${colors.rowAlt}; /* Светло-серый для четных строк */
  }

  &:hover {
    background-color: ${colors.rowHover}; /* Цвет при наведении */
  }
`;

export const TableCell = styled.th`
  padding: 0.75rem 1rem;
  text-align: left;
  background-color: ${colors.headerBg};
  border-bottom: 1px solid ${colors.border};
  font-weight: 500;
  color: #333; /* Добавляем цвет текста для заголовков */
`;

export const TableData = styled.td`
  padding: 0.75rem 1rem;
  border-bottom: 1px solid ${colors.border};
  color: #333; /* Добавляем цвет текста для ячеек */
`;

export const CartButton = styled.button`
  padding: 0.35rem 0.7rem;
  background-color: ${colors.buttonBg};
  color: ${colors.buttonText};
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 500;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${colors.buttonHover};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const StatusBadge = styled.span<{ status?: string }>`
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.85rem;
  background-color: #e2e3e5;
  color: #383d41;
`;