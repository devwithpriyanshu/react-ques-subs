import { Card, Center, Image, Loader, Text, Title } from '@mantine/core';
import { useParams } from 'react-router';
import { useProducts } from './hooks/useProducts';

const SingleProduct = () => {
  const params = useParams();
  const { data, isPending, error } = useProducts();
  const product = data?.find((obj) => obj.id === Number(params.id));

  if (isPending) {
    return <Loader />;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return product ? (
    <Center mt="xl">
      <Card shadow="sm" padding="lg" radius="md" withBorder w={350}>
        <Card.Section>
          <Image
            src={product.image}
            alt={product.title}
            height={200}
            fit="contain"
          />
        </Card.Section>

        <Title order={4} mt="md">
          {product.title}
        </Title>

        <Text size="sm" c="dimmed" mt="xs">
          {product.description}
        </Text>

        <Text fw={700} mt="md">
          ₹ {product.price}
        </Text>
      </Card>
    </Center>
  ) : (
    <Text>No product found with {params.id}</Text>
  );
};

export default SingleProduct;
