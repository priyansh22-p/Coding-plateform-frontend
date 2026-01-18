import { useState, useEffect, useMemo } from "react";
import axiosClient from "../utils/axiosClient";
import { FileText, Download, X, Copy } from "lucide-react";

const SubmissionHistory = ({ problemId }) => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [page, setPage] = useState(1);
  const perPage = 8;

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        const response = await axiosClient.get(`/problem/submittedProblem/${problemId}`);
        setSubmissions(Array.isArray(response.data) ? response.data : []);
        setError(null);
      } catch (err) {
        setError("Failed to fetch submission history");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (problemId) fetchSubmissions();
  }, [problemId]);

  const formatMemory = (memory) => {
    if (memory == null) return "-";
    if (memory < 1024) return `${memory} kB`;
    return `${(memory / 1024).toFixed(2)} MB`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleString();
  };

  const totalPages = Math.max(1, Math.ceil(submissions.length / perPage));
  const visible = useMemo(() => submissions.slice((page - 1) * perPage, page * perPage), [page, submissions]);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text || "");
      alert("Code copied to clipboard");
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  const handleDownload = (code, language = "txt", id = "submission") => {
    const blob = new Blob([code || ""], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${id || "submission"}.${language}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64 bg-slate-900 text-slate-100">
        <div className="text-center">
          <div className="loading loading-dots text-blue-400"></div>
          <div className="mt-2 text-sm text-slate-400">Loading submissions…</div>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="bg-slate-900 text-white p-6">
        <div className="alert alert-error shadow-lg max-w-3xl mx-auto">
          <div>
            <FileText className="h-6 w-6" />
            <span>{error}</span>
          </div>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 py-10 px-6">
      <div className="max-w-6xl mx-auto bg-slate-800/70 backdrop-blur-sm rounded-xl shadow-xl border border-slate-700 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white">Submission History</h2>
          <p className="text-sm text-slate-400">All your submissions for this problem</p>
        </div>

        {/* Table */}
        {submissions.length === 0 ? (
          <div className="alert alert-info bg-slate-800 text-slate-100 border border-slate-700">
            <div>
              <FileText className="h-6 w-6" />
              <span>No submissions yet.</span>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table w-full text-slate-200">
              <thead className="bg-slate-800 text-slate-300 border-b border-slate-700">
                <tr>
                  <th>#</th>
                  <th>Language</th>
                  <th>Status</th>
                  <th>Runtime</th>
                  <th>Memory</th>
                  <th>Passed</th>
                  <th>Submitted</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((sub, index) => (
                  <tr
                    key={sub._id}
                    className="hover:bg-slate-700/60 transition-colors duration-150"
                  >
                    <td>{(page - 1) * perPage + index + 1}</td>
                    <td className="font-mono">{sub.language || "-"}</td>
                    <td>
                      <span
                        className={`badge ${
                          sub.status?.toLowerCase() === "accepted"
                            ? "bg-green-600 text-white"
                            : sub.status?.toLowerCase() === "wrong"
                            ? "bg-red-600 text-white"
                            : "bg-slate-600 text-white"
                        }`}
                      >
                        {sub.status || "unknown"}
                      </span>
                    </td>
                    <td className="font-mono">{sub.runtime ?? "-"}s</td>
                    <td className="font-mono">{formatMemory(sub.memory)}</td>
                    <td className="font-mono">
                      {sub.testCasesPassed ?? 0}/{sub.testCasesTotal ?? 0}
                    </td>
                    <td>{formatDate(sub.createdAt)}</td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          className="btn btn-ghost btn-sm text-blue-400 hover:text-blue-300"
                          onClick={() => setSelectedSubmission(sub)}
                        >
                          View
                        </button>
                        <button
                          className="btn btn-ghost btn-sm text-blue-400 hover:text-blue-300"
                          onClick={() => handleCopy(sub.code)}
                        >
                          <Copy size={14} />
                        </button>
                        <button
                          className="btn btn-ghost btn-sm text-blue-400 hover:text-blue-300"
                          onClick={() =>
                            handleDownload(
                              sub.code,
                              (sub.language || "txt").toLowerCase(),
                              sub._id
                            )
                          }
                        >
                          <Download size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-4 border-t border-slate-700 text-slate-400">
          <div className="text-sm">
            Showing {submissions.length} submissions — page {page} of {totalPages}
          </div>
          <div className="btn-group">
            <button
              className="btn btn-sm bg-slate-700 text-slate-200 hover:bg-slate-600"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Prev
            </button>
            <button
              className="btn btn-sm bg-slate-700 text-slate-200 hover:bg-slate-600"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedSubmission && (
        <div className="modal modal-open">
          <div className="modal-box w-11/12 max-w-4xl bg-slate-900 text-slate-100 border border-slate-700 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-700 px-4 py-3">
              <div className="flex items-center gap-3">
                <FileText className="text-blue-400" />
                <div>
                  <div className="font-medium text-white">
                    {selectedSubmission.language || "Code"}
                  </div>
                  <div className="text-xs text-slate-400">
                    {formatDate(selectedSubmission.createdAt)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="btn btn-ghost btn-sm text-blue-400 hover:text-blue-300"
                  onClick={() => handleCopy(selectedSubmission.code)}
                >
                  <Copy size={14} />
                </button>
                <button
                  className="btn btn-ghost btn-sm text-blue-400 hover:text-blue-300"
                  onClick={() =>
                    handleDownload(
                      selectedSubmission.code,
                      (selectedSubmission.language || "txt").toLowerCase(),
                      selectedSubmission._id
                    )
                  }
                >
                  <Download size={14} />
                </button>
                <button
                  className="btn btn-ghost btn-sm text-red-400 hover:text-red-300"
                  onClick={() => setSelectedSubmission(null)}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="px-4 py-4 bg-slate-950 overflow-y-auto max-h-[60vh]">
              <pre className="text-sm leading-relaxed text-slate-100 whitespace-pre-wrap">
                <code>{selectedSubmission.code}</code>
              </pre>
            </div>

            <div className="p-4 border-t border-slate-700 text-right">
              <button
                className="btn btn-sm bg-slate-800 text-white hover:bg-slate-700"
                onClick={() => setSelectedSubmission(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubmissionHistory;
