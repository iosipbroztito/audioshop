import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Title,
  Pagination,
  PageButton,
  PageInfo,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableData,
  StatusBadge,
  EmptyState,
  LoadingState,
  ErrorState,
} from '../styles/OrderList.styles';

interface OrderResponse {
  id: number;
  status: string;
  full_name: string;
  phone: string;
  email: string;
  address: string;
  created_at: string;
}

const LIMIT = 5;

export const OrderList = () => {
  const [orders, setOrders] = useState<OrderResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    setError(null);

    try {
      const offset = (currentPage - 1) * LIMIT;

      const response = await axios.get<OrderResponse[]>(
        `http://localhost:8000/api/v1/orders`,
        {
          params: {
            offset,
            limit: LIMIT,
          }
        }
      );

      setOrders(response.data);
      setHasMore(response.data.length === LIMIT);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Ошибка загрузки заказов');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [currentPage]);

  return (
    <Container>
      <Title>Список заказов</Title>

      <Pagination>
        <PageButton
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1 || loading}
        >
          ← Назад
        </PageButton>

        <PageButton
          onClick={() => hasMore && setCurrentPage((p) => p + 1)}
          disabled={!hasMore || loading}
        >
          Вперёд →
        </PageButton>

        <PageInfo>Страница {currentPage}</PageInfo>
      </Pagination>

      {error && <ErrorState>{error}</ErrorState>}

      {loading ? (
        <LoadingState>Загрузка...</LoadingState>
      ) : orders.length > 0 ? (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>ФИО</TableCell>
              <TableCell>Телефон</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Адрес</TableCell>
              <TableCell>Статус</TableCell>
              <TableCell>Дата создания</TableCell>
            </TableRow>
          </TableHead>
          <tbody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableData>{order.id}</TableData>
                <TableData>{order.full_name}</TableData>
                <TableData>{order.phone}</TableData>
                <TableData>{order.email}</TableData>
                <TableData>{order.address}</TableData>
                <TableData>
                  <StatusBadge status={order.status}>
                    {order.status}
                  </StatusBadge>
                </TableData>
                <TableData>
                  {new Date(order.created_at).toLocaleString('ru-RU', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </TableData>
              </TableRow>
            ))}
          </tbody>
        </Table>
      ) : (
        <EmptyState>
          <p>Заказов не найдено</p>
        </EmptyState>
      )}

      {orders.length > 0 && (
        <Pagination style={{ marginTop: '1.5rem' }}>
          <PageButton
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1 || loading}
          >
            ← Назад
          </PageButton>

          <PageButton
            onClick={() => hasMore && setCurrentPage((p) => p + 1)}
            disabled={!hasMore || loading}
          >
            Вперёд →
          </PageButton>

          <PageInfo>Страница {currentPage}</PageInfo>
        </Pagination>
      )}
    </Container>
  );
};