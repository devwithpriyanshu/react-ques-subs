import { Card, Group, Image, SimpleGrid, Stack, Text } from '@mantine/core';
import { NavLink } from 'react-router';
import { useProducts } from './hooks/useProducts';

const Products = () => {
  const { data, isPending, error } = useProducts();

  if (isPending) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    data && (
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 5 }}>
        {data.map((prod) => (
          <NavLink key={prod.id} to={`/products/${prod.id}`}>
            <Card shadow="sm" padding="lg" withBorder>
              <Card.Section>
                <Image src={prod.image} alt={prod.category} height={160} />
              </Card.Section>
              <Stack>
                <Text fw={500}>{prod.title}</Text>
                <Text>{prod.price}$</Text>
              </Stack>
            </Card>
          </NavLink>
        ))}
      </SimpleGrid>
    )
  );
};

export default Products;
