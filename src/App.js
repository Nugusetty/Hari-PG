import React, { useState, useEffect } from "react";

function App() {
  const [roomNumber, setRoomNumber] = useState("");
  const [PersonName, setPersonName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [rentAmount, setRentAmount] = useState("");
  const [rentDate, setRentDate] = useState("");
  const [notes, setNotes] = useState("");

  const [records, setRecords] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);

  // Load records from localStorage on first render
  useEffect(() => {
    const stored = localStorage.getItem("hariPgRecords");
    if (stored) {
      setRecords(JSON.parse(stored));
    }
  }, []);

  // Save records to localStorage when they change
  useEffect(() => {
    localStorage.setItem("hariPgRecords", JSON.stringify(records));
  }, [records]);

  const handleAddRecord = (e) => {
    e.preventDefault();

    if (
      !roomNumber ||
      !PersonName ||
      !mobileNumber ||
      !rentAmount ||
      !rentDate
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const newRecord = {
      id: Date.now(),
      roomNumber,
      PersonName,
      mobileNumber,
      rentAmount,
      rentDate,
      notes,
    };

    setRecords((prev) => [...prev, newRecord]);

    // Clear form
    setRoomNumber("");
    setPersonName("");
    setMobileNumber("");
    setRentAmount("");
    setRentDate("");
    setNotes("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this record?")) {
      setRecords((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Hari PG </h1>
        <p>Rent Management & Receipt Generator</p>
      </header>

      <section className="card">
        <h2>Add Rent Record</h2>
        <form className="form-grid" onSubmit={handleAddRecord}>
          <div className="form-group">
            <label>Room Number *</label>
            <input
              type="text"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              placeholder="e.g. 101"
            />
          </div>

          <div className="form-group">
            <label>Person Name *</label>
            <input
              type="text"
              value={PersonName}
              onChange={(e) => setPersonName(e.target.value)}
              placeholder="e.g. Hari"
            />
          </div>

          <div className="form-group">
            <label>Mobile Number *</label>
            <input
              type="tel"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder="e.g. 9010646051"
            />
          </div>

          <div className="form-group">
            <label>Rent Amount (₹) *</label>
            <input
              type="number"
              value={rentAmount}
              onChange={(e) => setRentAmount(e.target.value)}
              placeholder="e.g. 6500"
            />
          </div>

          <div className="form-group">
            <label>Rent Date *</label>
            <input
              type="date"
              value={rentDate}
              onChange={(e) => setRentDate(e.target.value)}
            />
          </div>

          <div className="form-group form-group-full">
            <label>Notes (optional)</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Advance, Maintenance, etc."
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Save Record
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Rent Records</h2>
        {records.length === 0 ? (
          <p className="empty-text">No records yet. Add a rent record above.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Room</th>
                  <th>PersonName</th>
                  <th>Mobile</th>
                  <th>Rent (₹)</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {records.map((rec, index) => (
                  <tr key={rec.id}>
                    <td>{index + 1}</td>
                    <td>{rec.roomNumber}</td>
                    <td>{rec.PersonName}</td>
                    <td>{rec.mobileNumber}</td>
                    <td>{rec.rentAmount}</td>
                    <td>{rec.rentDate}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-link"
                        onClick={() => setSelectedRecord(rec)}
                      >
                        Receipt
                      </button>
                      <button
                        type="button"
                        className="btn-link btn-danger"
                        onClick={() => handleDelete(rec.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selectedRecord && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="receipt" id="receipt">
              <h2>Hari PG</h2>
              <p className="receipt-subtitle">Rent Receipt</p>
              <p className="recaddresseipt-">
                Address: [29, PR Layout, Chandra Layout, Marathahalli,
                Bengaluru, Karnataka 560037]
              </p>
              <hr />

              <div className="receipt-row">
                <span>PersonName:</span>
                <span>{selectedRecord.PersonName}</span>
              </div>
              <div className="receipt-row">
                <span>Room Number:</span>
                <span>{selectedRecord.roomNumber}</span>
              </div>
              <div className="receipt-row">
                <span>Mobile Number:</span>
                <span>{selectedRecord.mobileNumber}</span>
              </div>
              <div className="receipt-row">
                <span>Rent Amount (₹):</span>
                <span>{selectedRecord.rentAmount}</span>
              </div>
              <div className="receipt-row">
                <span>Rent Date:</span>
                <span>{selectedRecord.rentDate}</span>
              </div>
              {selectedRecord.notes && (
                <div className="receipt-row">
                  <span>Notes:</span>
                  <span>{selectedRecord.notes}</span>
                </div>
              )}

              <div className="receipt-sign">
                <p>Signature</p>
                <p>__Hari Kumar___</p>
              </div>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={handlePrint}
              >
                Print / Save as PDF
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setSelectedRecord(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="app-footer">
        <small>Hari PG Hostel – Simple Rent Manager</small>
      </footer>
    </div>
  );
}

export default App;
