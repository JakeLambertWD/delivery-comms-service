import { Container, Title, Button } from '@mantine/core';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <Container size="md" py={60}>
      <Title order={1}>Hello World</Title>
      <p>Welcome to the KatKin Delivery Service!</p>
      <Button
        onClick={() =>
          navigate('/welcome/ff535484-6880-4653-b06e-89983ecf4ed5')
        }
      >
        View Sample Delivery
      </Button>
    </Container>
  );
}
