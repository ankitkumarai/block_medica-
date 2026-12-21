import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import {
  getTrackedRequests,
  subscribeToTrackedRequests,
} from "../data/requestTracker";

const requests = [
  { id: "SC-4912", name: "Bignya Bhuyan", panchayat: "Pattapur", medicines: "1. Glycomet GP1 - 60 Tablets 2...", date: "2026-06-09", status: "DELIVERED" },
  { id: "SC-8174", name: "Sulata Pradhan", panchayat: "Adapada", medicines: "1. Panlod 40mg - 30 Capsules...", date: "2026-06-10", status: "DISPATCHED" },
  { id: "SC-9241", name: "Kalu Charan Sahu", panchayat: "Podamari", medicines: "1. Atorvas 10mg - 30 Tablets 2...", date: "2026-06-11", status: "APPROVED" },
];

export default function PatientDashboardPage() {
  const [query, setQuery] = useState("");
  const [submittedRequests, setSubmittedRequests] = useState(getTrackedRequests);

  useEffect(
    () => subscribeToTrackedRequests(() => setSubmittedRequests(getTrackedRequests())),
    [],
  );

  const allRequests = [...submittedRequests, ...requests];
  const visibleRequests = allRequests.filter((request) =>
    `${request.id} ${request.name} ${request.panchayat}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <section id="tracker" className="tracker-page">
      <div className="tracker-shell">
        <div className="tracker-heading">
          <h1>Request Tracking Dashboard</h1>
          <p>Search or track the status of medicine aid applications in real time.</p>
        </div>

        <div className="tracker-search">
          <div className="tracker-search-input">
            <Search className="tracker-search-icon" />
            <input
              aria-label="Search request ID"
              placeholder="Enter Request ID to search. (e.g. SC-7489)"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <button type="button" onClick={() => setQuery(query.trim())}>Track</button>
        </div>

        <div className="tracker-table-card">
          <h2>Recent Medicine Requests</h2>
          <div className="tracker-table-wrap">
            <table className="tracker-table">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Patient Name</th>
                  <th>Gram Panchayat</th>
                  <th>Medicines</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleRequests.map((request) => (
                  <tr key={request.id}>
                    <td className="tracker-request-id">{request.id}</td>
                    <td>{request.name}</td>
                    <td>{request.panchayat}</td>
                    <td className="tracker-medicines">{request.medicines ?? request.medicine}</td>
                    <td>{request.date}</td>
                    <td>
                      <span className={`tracker-status tracker-status-${request.status.toLowerCase()}`}>
                        {request.status}
                      </span>
                    </td>
                    <td>
                      <button type="button" className="tracker-review">Review</button>
                    </td>
                  </tr>
                ))}
                {visibleRequests.length === 0 && (
                  <tr>
                    <td className="tracker-empty-state" colSpan="7">
                      No requests found for that ID or search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
