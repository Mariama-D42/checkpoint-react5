import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Card, Button } from "react-bootstrap";

function App() {
  const [count, setCount] = useState(0);

  const user = {
    name: "Mamacita",
    age: 22,
    profession: "Développeur React",
  };

  return (
    <Container className="mt-5">
      <Card className="shadow p-4">
        <h1 className="text-center text-primary">
          Débogage avec React Developer Tools
        </h1>

        <hr />

        <h3>Informations utilisateur</h3>

        <p>
          <strong>Nom :</strong> {user.name}
        </p>

        <p>
          <strong>Âge :</strong> {user.age} ans
        </p>

        <p>
          <strong>Profession :</strong> {user.profession}
        </p>

        <hr />

        <h3>Compteur</h3>

        <p className="fs-4">
          Valeur : <strong>{count}</strong>
        </p>

        <Button
          variant="success"
          onClick={() => setCount(count + 1)}
        >
          Incrémenter
        </Button>

        <Button
          variant="danger"
          className="ms-3"
          onClick={() => setCount(0)}
        >
          Réinitialiser
        </Button>
      </Card>
    </Container>
  );
}

export default App;