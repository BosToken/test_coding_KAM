import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function ModalDialog({
    show,
    onHide,
    title,
    children,
    footer,
    size,
    centered = true,
}) {
    return (
        <Modal show={show} onHide={onHide} size={size} centered={centered}>
            <Modal.Header closeButton>
                <Modal.Title className="h5">{title}</Modal.Title>
            </Modal.Header>

            <Modal.Body>{children}</Modal.Body>

            {footer !== null && (
                <Modal.Footer>
                    {footer ?? (
                        <Button variant="secondary" onClick={onHide}>
                            Tutup
                        </Button>
                    )}
                </Modal.Footer>
            )}
        </Modal>
    )
}

export function ConfirmModal({
    show,
    onHide,
    title = 'Konfirmasi',
    children,
    confirmLabel = 'Hapus',
    loadingLabel = 'Memproses...',
    cancelLabel = 'Batal',
    variant = 'danger',
    loading = false,
    onConfirm,
}) {
    return (
        <ModalDialog
            show={show}
            onHide={onHide}
            title={title}
            footer={
                <>
                    <Button variant="secondary" onClick={onHide} disabled={loading}>
                        {cancelLabel}
                    </Button>
                    <Button variant={variant} onClick={onConfirm} disabled={loading}>
                        {loading ? loadingLabel : confirmLabel}
                    </Button>
                </>
            }
        >
            {children}
        </ModalDialog>
    )
}

export default ModalDialog
