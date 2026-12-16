"use client";

import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";



export default function Home() {
  // State variables
  const [employees, setEmployees] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [reason, setReason] = useState("");
  const [requests, setRequests] = useState([]);
  
  useEffect(() => {
  async function fetchEmployees() {
    const { data, error } = await supabase
      .from("employees")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Error fetching employees:", error);
      setLoadError(error.message);
      setLoading(false);
      return;
    }

    setEmployees(data);

    const manager = data.find(
      (employee) => employee.role === "manager"
    );

    setCurrentUser(manager || data[0] || null);
    setLoading(false);
  }

  fetchEmployees();
}, []);

  useEffect(() => {
  if (employees.length > 0) {
    fetchRequests();
  }
}, [employees]);

 async function fetchRequests() {
  const { data, error } = await supabase
    .from("coverage_requests")
    .select("*, responses(*)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching requests:", error);
    return;
  }

  const formattedRequests = data.map((request) => ({
    id: request.id,

    employeeId: request.employee_id,

    employeeName: employees.find(
      (employee) => employee.id === request.employee_id
    )?.name || "Unknown",

    date: request.date,
    startTime: request.start_time.slice(0, 5),
    endTime: request.end_time.slice(0, 5),
    reason: request.reason,
    status: request.status,

    responses: request.responses.map((response) => ({
      employeeId: response.employee_id,

      employeeName: employees.find(
        (employee) => employee.id === response.employee_id
      )?.name || "Unknown",

      decision: response.decision,
    })),

    assignedEmployeeId: request.assigned_employee_id,

    assignedEmployeeName: employees.find(
      (employee) =>
        employee.id === request.assigned_employee_id
    )?.name || null,
  }));

  setRequests(formattedRequests);
}



async function handleSubmit(e) {
  e.preventDefault();

  if (endTime <= startTime) {
    alert("End time must be after start time.");
    return;
  }

  const { error } = await supabase
    .from("coverage_requests")
    .insert({
      employee_id: currentUser.id,
      date: date,
      start_time: startTime,
      end_time: endTime,
      reason: reason,
      status: "pending",
    });

  if (error) {
    console.error("Error submitting request:", error);
    alert("Failed to submit coverage request.");
    return;
  }

  await fetchRequests();

  setDate("");
  setStartTime("");
  setEndTime("");
  setReason("");

  alert("Coverage request submitted!");
}


  // Find employees who are potentially available
  function getEligibleEmployees(request) {
    const day = new Date(
      request.date + "T00:00:00"
    ).toLocaleDateString("en-US", {
      weekday: "long",
    });

    return employees.filter(
      (employee) =>
        employee.role === "employee" &&
        employee.id !== request.employeeId &&
        employee.availability.includes(day)
    );
  }
  async function handleResponse(requestId, decision) {
  const request = requests.find(
    (item) => item.id === requestId
  );

  if (
    !request ||
    request.status !== "pending" ||
    !getEligibleEmployees(request).some(
      (employee) => employee.id === currentUser.id
    )
  ) {
    return;
  }

  const { error } = await supabase
    .from("responses")
    .upsert(
      {
        request_id: requestId,
        employee_id: currentUser.id,
        decision: decision,
      },
      {
        onConflict: "request_id,employee_id",
      }
    );

  if (error) {
    console.error("Error saving response:", error);
    alert("Failed to save response.");
    return;
  }

  await fetchRequests();
}


async function handleApproval(requestId, response) {
  if (currentUser.role !== "manager") {
    return;
  }

  const request = requests.find(
    (item) => item.id === requestId
  );

  if (!request || request.status !== "pending") {
    return;
  }

  const acceptedResponse = request.responses.find(
    (item) =>
      item.employeeId === response.employeeId &&
      item.decision === "accepted"
  );

  if (!acceptedResponse) {
    return;
  }

  const { data, error } = await supabase
    .from("coverage_requests")
    .update({
      status: "resolved",
      assigned_employee_id: acceptedResponse.employeeId,
    })
    .eq("id", requestId)
    .eq("status", "pending")
    .select("id")
    .single();

  if (error || !data) {
    console.error("Error approving request:", error);
    alert("Failed to approve coverage request.");
    return;
  }

  await fetchRequests();

  alert("Coverage request resolved!");
}


  if (loading) {
  return (
    <main className="p-8">
      <h1>Loading ShiftSync...</h1>
    </main>
  );
}

if (loadError || !currentUser) {
  return (
    <main className="p-8">
      <h1>Unable to load employees.</h1>
      <p>{loadError || "No employees found."}</p>
    </main>
  );
}

  // Determine which requests the current user can see
  const visibleRequests = requests.filter(
    (request) =>
      currentUser.role === "manager" ||
      request.employeeId === currentUser.id ||
      getEligibleEmployees(request).some(
        (employee) => employee.id === currentUser.id
      )
  );

  return (
    <main className="min-h-screen bg-gray-100 p-8 text-gray-900">
      {/* Application title */}
      <h1 className="text-3xl font-bold">ShiftSync</h1>

      <p className="mt-2 text-gray-600">
        Employee Shift Coverage Management
      </p>

      {/* User selection dropdown */}
      <div className="mt-6">
        <label className="block font-semibold">
          Select User
        </label>

        <select
          className="mt-2 rounded-lg border bg-white p-3"
          value={currentUser.id}
          onChange={(e) => {
            const selectedUser = employees.find(
              (employee) =>
                employee.id === Number(e.target.value)
            );

            setCurrentUser(selectedUser);
          }}
        >
          {employees.map((employee) => (
            <option
              key={employee.id}
              value={employee.id}
            >
              {employee.name} - {employee.role}
            </option>
          ))}
        </select>
      </div>

      {/* Welcome card */}
      <div className="mt-6 rounded-lg bg-white p-6 shadow">
        <h2 className="text-xl font-bold">
          Welcome, {currentUser.name}
        </h2>

        <p>Role: {currentUser.role}</p>

        {currentUser.role === "employee" && (
          <p className="mt-2 text-gray-600">
            Available: {currentUser.availability.join(", ")}
          </p>
        )}
      </div>

      {/* Coverage request form - employees only */}
      {currentUser.role === "employee" && (
        <div className="mt-6 rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold">
            Request Shift Coverage
          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="block font-semibold">
                Shift Date
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded border p-2"
                required
              />
            </div>

            <div>
              <label className="block font-semibold">
                Start Time
              </label>

              <input
                type="time"
                value={startTime}
                onChange={(e) =>
                  setStartTime(e.target.value)
                }
                className="w-full rounded border p-2"
                required
              />
            </div>

            <div>
              <label className="block font-semibold">
                End Time
              </label>

              <input
                type="time"
                value={endTime}
                onChange={(e) =>
                  setEndTime(e.target.value)
                }
                className="w-full rounded border p-2"
                required
              />
            </div>

            <div>
              <label className="block font-semibold">
                Reason (Optional)
              </label>

              <textarea
                value={reason}
                onChange={(e) =>
                  setReason(e.target.value)
                }
                className="w-full rounded border p-2"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
            >
              Submit Request
            </button>
          </form>
        </div>
      )}

      {/* Coverage requests list */}
      <div className="mt-6 rounded-lg bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">
          Coverage Requests
        </h2>

        {visibleRequests.length === 0 && (
          <p>No coverage requests available.</p>
        )}

        {visibleRequests.map((request) => (
          <div
            key={request.id}
            className="mb-3 rounded-lg border p-4"
          >
            <p>
              <strong>Employee:</strong>{" "}
              {request.employeeName}
            </p>

            <p>
              <strong>Date:</strong> {request.date}
            </p>

            <p>
              <strong>Shift:</strong>{" "}
              {request.startTime} - {request.endTime}
            </p>

            <p>
              <strong>Reason:</strong>{" "}
              {request.reason || "Not provided"}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span
              className={
                request.status === "resolved"
                  ? "font-semibold text-green-600"
                  : "font-semibold text-yellow-600"
              }
            >
              {request.status}
            </span>
            </p>

                        {/* Display eligible employees */}
            <p className="mt-3 font-semibold">
              Eligible Employees:
            </p>

            {getEligibleEmployees(request).length === 0 ? (
              <p className="text-red-600">
                No available employees.
              </p>
            ) : (
              <ul className="ml-5 list-disc">
                {getEligibleEmployees(request).map(
                  (employee) => (
                    <li key={employee.id}>
                      {employee.name}
                    </li>
                  )
                )}
              </ul>
            )}

            {/* Step 6.3: Accept and Decline buttons */}
            {currentUser.role === "employee" &&
              request.status === "pending" &&
              getEligibleEmployees(request).some(
                (employee) => employee.id === currentUser.id
              ) && (
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() =>
                      handleResponse(request.id, "accepted")
                    }
                    className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                  >
                    Accept
                  </button>

                  <button
                    onClick={() =>
                      handleResponse(request.id, "declined")
                    }
                    className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                  >
                    Decline
                  </button>
                </div>
              )}

                        {/* Display employee responses */}
            <div className="mt-4">
              <p className="font-semibold">
                Employee Responses:
              </p>

              {request.responses.length === 0 && (
                <p className="text-gray-500">
                  No responses yet.
                </p>
              )}

              {request.responses.map((response) => (
                <div
                  key={response.employeeId}
                  className="mt-2 flex items-center justify-between"
                >
                  <p>
                    {response.employeeName}:{" "}
                    <span
                      className={
                        response.decision === "accepted"
                          ? "font-semibold text-green-600"
                          : "font-semibold text-red-600"
                      }
                    >
                      {response.decision}
                    </span>
                  </p>

                  {/* Manager approval button */}
                  {currentUser.role === "manager" &&
                    request.status === "pending" &&
                    response.decision === "accepted" && (
                      <button
                        onClick={() =>
                          handleApproval(request.id, response)
                        }
                        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                      >
                        Approve
                      </button>
                    )}
                </div>
              ))}
            </div>

            {/* Display assigned replacement */}
            {request.status === "resolved" && (
              <div className="mt-4 rounded-lg border border-green-300 bg-green-50 p-4">
                <p className="font-bold text-green-700">
                  Coverage Resolved
                </p>

                <p>
                  Assigned Employee:{" "}
                  {request.assignedEmployeeName}
                </p>

                <p>
                  This shift has been approved by the manager.
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
