import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "./Inicio.css";

const Inicio = () => {
  return (
    <Container fluid>
      <Row className="inicio-mb-4">
        <Col>
          <h1 className="inicio-h1"> 
            Bienvenido al Sistema de Horarios
          </h1>
          <p className="inicio-p">
            Gestiona tus horarios, consulta a los docentes y obtén toda la
            información que necesitas de manera eficiente.
          </p>
        </Col>
      </Row>


      <Row className="inicio-mb-4">
        <Col sm={12} md={6} lg={3} className="d-flex">
          <Card className="inicio-card">
            <Card.Body className="inicio-card-body">
              <Card.Title className="inicio-card-title">
                Mi Perfil
              </Card.Title>
              <Card.Text className="inicio-card-text">
                Consulta tus datos personales.
              </Card.Text>
              <Button
                variant="primary"
                className="inicio-btn-dashboard mt-auto" 
                href="/Perfil"
              >
                Mi Perfil
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col sm={12} md={6} lg={3} className="d-flex">
          <Card className="inicio-card">
            <Card.Body className="inicio-card-body">
              <Card.Title className="inicio-card-title">
                Ver Docentes
              </Card.Title>
              <Card.Text className="inicio-card-text">
                Accede a la lista de docentes para obtener detalles.
              </Card.Text>
              <Button
                variant="primary"
                className="inicio-btn-dashboard mt-auto"
                href="/VerDocentes"
              >
                Ver docentes
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col sm={12} md={6} lg={3} className="d-flex">
          <Card className="inicio-card">
            <Card.Body className="inicio-card-body">
              <Card.Title className="inicio-card-title">
                Registrar Horarios
              </Card.Title>
              <Card.Text className="inicio-card-text">
                Ingresa nuevos horarios para cada ciclo académico.
              </Card.Text>
              <Button
                variant="primary"
                className="inicio-btn-dashboard mt-auto"
                href="/RegistrarHorarios"
              >
                Registrar
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col sm={12} md={6} lg={3} className="d-flex">
          <Card className="inicio-card">
            <Card.Body className="inicio-card-body">
              <Card.Title className="inicio-card-title">Ayuda</Card.Title>
              <Card.Text className="inicio-card-text">
                Encuentra respuestas rápidas a tus preguntas frecuentes
                sobre el sistema.
              </Card.Text>
              <Button variant="primary" className="inicio-btn-dashboard mt-auto">
                Ver ayuda
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Inicio;