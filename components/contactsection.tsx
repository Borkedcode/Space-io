"use client"
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

function ContactSection() {
    return (
        <Container className='my-5 py-5'>
            <Row className='my-3 py-5'>
                <Col md={12} className="mb-3">
                    <Card 
                        className="text-center p-4"
                        style={{
                            backgroundColor: "#111",   // hitam
                            color: "yellow",           // teks kuning
                            border: "1px solid yellow"
                        }}
                    >
                        <h2 style={{ color: "yellow" }}>Contact Us</h2>
                        <p style={{ color: "yellow" }}>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                        </p>

                        <Form className="mt-3 p-4 text-start">

                            {/* Name */}
                            <Form.Group className="mb-3" controlId="formName">
                                <Form.Label style={{ color: "yellow" }}>Name</Form.Label>
                                <Form.Control 
                                    type="text" 
                                    placeholder="Enter your name"
                                    required
                                    style={{
                                        backgroundColor: "#222",
                                        color: "yellow",
                                        border: "1px solid yellow"
                                    }}
                                />
                            </Form.Group>

                            {/* Email */}
                            <Form.Group className="mb-3" controlId="formEmail">
                                <Form.Label style={{ color: "yellow" }}>Email</Form.Label>
                                <Form.Control 
                                    type="email" 
                                    placeholder="Enter your email"
                                    required
                                    style={{
                                        backgroundColor: "#222",
                                        color: "yellow",
                                        border: "1px solid yellow"
                                    }}
                                />
                            </Form.Group>

                            {/* Message */}
                            <Form.Group className="mb-3" controlId="formMessage">
                                <Form.Label style={{ color: "yellow" }}>Message</Form.Label>
                                <Form.Control 
                                    as="textarea" 
                                    rows={15} 
                                    placeholder="Enter your message"
                                    required
                                    style={{
                                        backgroundColor: "#222",
                                        color: "yellow",
                                        border: "1px solid yellow"
                                    }}
                                />
                            </Form.Group>

                            <Button 
                                variant="warning"
                                type="submit"
                                className="fw-bold"
                            >
                                Submit
                            </Button>
                        </Form> 
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default ContactSection;
