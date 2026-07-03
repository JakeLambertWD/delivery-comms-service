import {
  Container,
  Text,
  Flex,
  Card,
  Badge,
  Loader,
  Alert,
  Stack,
  Button,
} from '@mantine/core';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import catImage from '../assets/cat-image.png';

export default function Welcome() {
  const { userId } = useParams();
  const [delivery, setDelivery] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDelivery = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/comms/your-next-delivery/${userId}`,
        );
        if (!response.ok) {
          throw new Error('Failed to load delivery info');
        }
        const data = await response.json();
        setDelivery(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDelivery();
  }, [userId]);

  if (loading) {
    return (
      <Container size="md" py={60} style={{ textAlign: 'center' }}>
        <Loader size="lg" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container size="md" py={60}>
        <Alert color="red" title="Error" icon="⚠️">
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container size="md" py={60}>
      <Card
        shadow="md"
        p={0}
        radius="md"
        w={752}
        mx="auto"
        withBorder
        pos="relative"
        style={{ overflow: 'visible' }}
      >
        <Flex>
          <img src={catImage} alt={delivery?.title} width={339} height={244} />

          <Stack py="xl" px="md" gap={5}>
            <Text c="#0D8112" fw={700} fz={16}>
              {delivery?.title}
            </Text>
            <Text c="#585858" fw={300} fz={12}>
              {delivery?.message}
            </Text>
            <Text fz={13} fw={700}>
              Total Price: £{delivery?.totalPrice.toFixed(2)}
            </Text>

            <Flex gap="md" flex={1} align="flex-end">
              <Button variant="filled" color="#0D8112" flex={1}>
                SEE DETAILS
              </Button>
              <Button variant="outline" color="#0D8112" flex={1}>
                EDIT DELIVERY
              </Button>
            </Flex>
          </Stack>
        </Flex>

        {delivery?.freeGift && (
          <Badge
            color="#FFB8EF"
            size="xl"
            radius="xs"
            c="#773E75"
            pos="absolute"
            top={-15}
            right={-15}
            style={{ transform: 'rotate(10deg)' }}
          >
            Free Gift!
          </Badge>
        )}
      </Card>
    </Container>
  );
}
