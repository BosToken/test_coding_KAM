import { useMemo, useState } from "react";
import Form from "react-bootstrap/Form";
import Pagination from "react-bootstrap/Pagination";
import Table from "react-bootstrap/Table";

function DataTable({ columns, data, rowKey = "id", pageSize = 10 }) {
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  const filteredData = useMemo(() => {
    if (!keyword.trim()) return data;

    const search = keyword.toLowerCase();

    return data.filter(
      (row) =>
        row.site_name?.toLowerCase().includes(search) ||
        row.user?.toLowerCase().includes(search),
    );
  }, [data, keyword]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const start = (safePage - 1) * pageSize;
  const pageData = filteredData.slice(start, start + pageSize);

  return (
    <>
      <div className="d-flex justify-content-end mb-3">
        <Form.Control
          type="text"
          placeholder="Cari Site Name atau User..."
          style={{ maxWidth: 320 }}
          value={keyword}
          onChange={(e) => {
            setKeyword(e.target.value);
            setPage(1);
          }}
        />
      </div>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pageData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center text-muted">
                Belum ada data
              </td>
            </tr>
          ) : (
            pageData.map((row) => (
              <tr key={row[rowKey]}>
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </Table>

      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
        <small className="text-muted">
          {filteredData.length === 0
            ? "Menampilkan 0 data"
            : `Menampilkan ${start + 1}-${start + pageData.length} dari ${data.length} data`}
        </small>

        {totalPages > 1 && (
          <Pagination className="mb-0">
            <Pagination.Prev
              disabled={safePage === 1}
              onClick={() => setPage(safePage - 1)}
            />
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (number) => (
                <Pagination.Item
                  key={number}
                  active={number === safePage}
                  onClick={() => setPage(number)}
                >
                  {number}
                </Pagination.Item>
              ),
            )}
            <Pagination.Next
              disabled={safePage === totalPages}
              onClick={() => setPage(safePage + 1)}
            />
          </Pagination>
        )}
      </div>
    </>
  );
}

export default DataTable;
