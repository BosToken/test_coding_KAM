import {
  Chart as ChartJS,
  CategoryScale,
  ArcElement,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { Doughnut } from "react-chartjs-2";
import DataTable from "../components/table/Bootstrap";
import { checkHealth } from "../api/stat";
import {
  getRecords,
  getRecordsDetail,
  deleteRecord,
  storeRecord,
} from "../api/record";
import { useState, useEffect, useCallback, useMemo } from "react";

import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import BadgeBootstrap from "../components/badge/Bootstrap";
import ModalDialog, { ConfirmModal } from "../components/modal/Bootstrap";
import AlertBootstrap from "../components/alert/Bootstrap";
import CardBootstrap from "../components/card/Bootstrap";
import ButtonBootstrap from "../components/button/Bootstrap";
import Spinner from "react-bootstrap/Spinner";

const parsePayload = (payload) =>
  typeof payload === "string" ? JSON.parse(payload) : payload;

function Dashboard({ onLogout }) {
  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
    ArcElement,
  );
  const [health, setHealth] = useState({});
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");

  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    site_name: "",
    user: "",
    revenue: "",
    payload: '{"status":"active","region":"us-east"}',
  });

  const [pendapatanPersitus, setPendapatanPersitus] = useState([]);

  const [confirmTarget, setConfirmTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleApiError = useCallback(
    (err, message) => {
      if (err.response?.status === 401) {
        onLogout();
        return;
      }
      setError(message);
    },
    [onLogout],
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [healthData, recordData] = await Promise.all([
          checkHealth(),
          getRecords(),
        ]);
        setHealth(healthData);
        setRecords(recordData);
        setPendapatanPersitus(recordData);
      } catch (err) {
        handleApiError(err, "Gagal memuat data dashboard.");
      }
    };

    fetchData();
  }, [handleApiError]);

  const handleView = useCallback(
    async (id) => {
      setError("");
      setDetailLoading(true);
      setDetail({ id });

      try {
        const data = await getRecordsDetail(id);
        setDetail({ ...data, payload: parsePayload(data.payload) });
      } catch (err) {
        setDetail(null);
        handleApiError(err, "Gagal memuat detail record.");
      } finally {
        setDetailLoading(false);
      }
    },
    [handleApiError],
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreate = async () => {
    setSaving(true);

    try {
      const created = await storeRecord({
        ...form,
        revenue: Number(form.revenue),
      });

      setRecords((prev) => [created, ...prev]);

      setShowCreateModal(false);

      setForm({
        site_name: "",
        user: "",
        revenue: "",
        payload: '{"status":"active","region":"us-east"}',
      });
    } catch (err) {
      handleApiError(err, "Gagal menambah revenue.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = useCallback(async () => {
    if (!confirmTarget) return;

    setError("");
    setDeleting(true);

    try {
      await deleteRecord(confirmTarget.id);
      setRecords((current) =>
        current.filter((row) => row.id !== confirmTarget.id),
      );
      setConfirmTarget(null);
    } catch (err) {
      setConfirmTarget(null);
      handleApiError(err, "Gagal menghapus record.");
    } finally {
      setDeleting(false);
    }
  }, [confirmTarget, handleApiError]);

  const columns = useMemo(
    () => [
      { key: "id", label: "ID" },
      { key: "site_name", label: "Site Name" },
      { key: "user", label: "User" },
      { key: "revenue", label: "Revenue" },
      { key: "created_at", label: "Created At" },
      {
        key: "action",
        label: "Action",
        render: (row) => (
          <div className="d-flex gap-2">
            <ButtonBootstrap
              size="sm"
              variant="outline-primary"
              onClick={() => handleView(row.id)}
            >
              View
            </ButtonBootstrap>
            <ButtonBootstrap
              size="sm"
              variant="outline-danger"
              onClick={() => setConfirmTarget(row)}
            >
              Delete
            </ButtonBootstrap>
          </div>
        ),
      },
    ],
    [handleView],
  );

  const revenuePerSite = useMemo(() => {
    const grouped = {};

    pendapatanPersitus.forEach((item) => {
      const site = item.site_name;

      grouped[site] = (grouped[site] || 0) + Number(item.revenue || 0);
    });

    return grouped;
  }, [pendapatanPersitus]);

  const revenuePerUser = useMemo(() => {
    return records.reduce((acc, item) => {
      acc[item.user] = (acc[item.user] || 0) + Number(item.revenue || 0);
      return acc;
    }, {});
  }, [records]);

  const chartData = {
    labels: Object.keys(revenuePerSite),
    datasets: [
      {
        label: "Pendapatan",
        data: Object.values(revenuePerSite),
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  const doughnutData = {
    labels: Object.keys(revenuePerUser),
    datasets: [
      {
        data: Object.values(revenuePerUser),
        backgroundColor: [
          "#36A2EB",
          "#FF6384",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#8BC34A",
          "#607D8B",
        ],
        borderWidth: 1,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Dashboard</h1>

          <div className="d-flex align-items-center gap-2">
            <BadgeBootstrap bg={health.status === "healthy" ? "success" : "secondary"}>
              {`${health.status} server` || "-"}
            </BadgeBootstrap>
          </div>
        </div>

        <div className="d-flex gap-2">
          <ButtonBootstrap
            variant="primary"
            onClick={() => setShowCreateModal(true)}
          >
            + Tambah Revenue
          </ButtonBootstrap>

          <ButtonBootstrap variant="outline-danger" onClick={onLogout}>
            Logout
          </ButtonBootstrap>
        </div>
      </div>

      {error && (
        <AlertBootstrap
          variant="danger"
          dismissible
          onClose={() => setError("")}
        >
          {error}
        </AlertBootstrap>
      )}

      <Row className="g-4 mb-4">
        <Col lg={8}>
          <CardBootstrap label="Pendapatan per Situs">
            <Bar data={chartData} options={chartOptions} />
          </CardBootstrap>
        </Col>

        <Col lg={4}>
          <CardBootstrap label="Distribusi Pendapatan per User">
            <div style={{ width: "100%", maxWidth: "320px" }}>
              <Doughnut data={doughnutData} options={doughnutOptions} />
            </div>
          </CardBootstrap>
        </Col>
      </Row>

      <CardBootstrap label="Record Table">
        <DataTable columns={columns} data={records} pageSize={10} />
      </CardBootstrap>

      <ModalDialog
        show={Boolean(detail)}
        onHide={() => setDetail(null)}
        title="Detail Record"
      >
        {detailLoading ? (
          <div className="text-center py-3">
            <Spinner animation="border" size="sm" /> Memuat...
          </div>
        ) : (
          <dl className="row mb-0">
            <dt className="col-4">ID</dt>
            <dd className="col-8">{detail?.id}</dd>

            <dt className="col-4">Site</dt>
            <dd className="col-8">{detail?.site_name}</dd>

            <dt className="col-4">User</dt>
            <dd className="col-8">{detail?.user}</dd>

            <dt className="col-4">Revenue</dt>
            <dd className="col-8">{detail?.revenue}</dd>

            <dt className="col-4">Created At</dt>
            <dd className="col-8">{detail?.created_at}</dd>

            <dt className="col-4">Payload</dt>
            <dd className="col-8">
              <pre className="bg-light p-2 rounded mb-0 small">
                {JSON.stringify(detail?.payload, null, 2)}
              </pre>
            </dd>
          </dl>
        )}
      </ModalDialog>

      <ModalDialog
        show={showCreateModal}
        onHide={() => setShowCreateModal(false)}
        title="Tambah Revenue"
        footer={
          <>
            <ButtonBootstrap
              variant="secondary"
              onClick={() => setShowCreateModal(false)}
            >
              Batal
            </ButtonBootstrap>

            <ButtonBootstrap
              variant="primary"
              onClick={handleCreate}
              disabled={saving}
            >
              {saving ? "Menyimpan..." : "Simpan"}
            </ButtonBootstrap>
          </>
        }
      >
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Site Name</Form.Label>

            <Form.Control
              name="site_name"
              value={form.site_name}
              onChange={handleInputChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>User</Form.Label>

            <Form.Control
              name="user"
              value={form.user}
              onChange={handleInputChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Revenue</Form.Label>

            <Form.Control
              type="number"
              step="0.01"
              name="revenue"
              value={form.revenue}
              onChange={handleInputChange}
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Payload (JSON)</Form.Label>

            <Form.Control
              as="textarea"
              rows={6}
              name="payload"
              value={form.payload}
              onChange={handleInputChange}
            />
          </Form.Group>
        </Form>
      </ModalDialog>

      <ConfirmModal
        show={Boolean(confirmTarget)}
        onHide={() => setConfirmTarget(null)}
        title="Hapus Record"
        confirmLabel="Hapus"
        loadingLabel="Menghapus..."
        cancelLabel="Batal"
        loading={deleting}
        onConfirm={handleDelete}
      >
        Yakin mau menghapus <strong>{confirmTarget?.site_name}</strong> (ID{" "}
        {confirmTarget?.id})? Tindakan ini tidak bisa dibatalkan.
      </ConfirmModal>
    </div>
  );
}

export default Dashboard;
