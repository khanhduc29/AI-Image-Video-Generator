import { Container, Title } from "@mantine/core";
import { AppTabs } from "../components/AppTabs";

export default function Home() {
  return (
    <Container size="md" py="xl">
      <Title order={2} ta="center" mb="lg">
        AI Image & Video Generator
      </Title>
      <AppTabs />
    </Container>
  );
}
