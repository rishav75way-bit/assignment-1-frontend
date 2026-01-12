import { Container } from "../components/layout/Container.tsx";
import { AuthCard } from "../features/auth/AuthCard";

export function AuthPage() {
  return (
    <Container>
      <div className="flex justify-center">
        <AuthCard />
      </div>
    </Container>
  );
}
