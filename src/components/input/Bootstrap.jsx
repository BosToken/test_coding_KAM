import Form from 'react-bootstrap/Form';

function InputField({ id, label, type = 'text', value, onChange, ...rest }) {
    return (
        <Form.Group className="mb-3" controlId={id}>
            <Form.Label>{label}</Form.Label>
            <Form.Control
                name={id}
                type={type}
                value={value}
                onChange={onChange}
                {...rest}
            />
        </Form.Group>
    )
}

export default InputField
