import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';

function IndexLayout({ children }) {
    return (
        <>
            <Container className="container py-4">
                {children}
            </Container>
        </>
    )
}

export default IndexLayout