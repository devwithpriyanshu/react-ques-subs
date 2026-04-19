import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../queries/getProducts';

export const useProducts = () =>
  useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });
