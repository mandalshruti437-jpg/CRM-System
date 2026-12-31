
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const initialClients = [
  { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", phone: "9876543210", company: "Tech Solutions" },
  { id: 2, name: "Priya Patel", email: "priya@gmail.com", phone: "9876543211", company: "Green World" },
  { id: 3, name: "Amit Singh", email: "amit@gmail.com", phone: "9876543212", company: "Amit Enterprises" }
];

const initialLeads = [
  { id: 1, name: "Neha Shah", email: "neha@gmail.com", phone: "9876543213", source: "Website", status: "New", assigned: "Not Assigned", followup: "2027-01-02", notes: "Interested in services" },
  { id: 2, name: "Rohit Verma", email: "rohit@gmail.com", phone: "9876543214", source: "Facebook", status: "Contacted", assigned: "Rahul", followup: "2027-01-03", notes: "Call again" },
  { id: 3, name: "Sneha Gupta", email: "sneha@gmail.com", phone: "9876543215", source: "Referral", status: "Converted", assigned: "Priya", followup: "2027-01-04", notes: "Deal completed" }
];

function App() {
  const [page, setPage] = useState("Dashboard");
  const [clients, setClients] = useState(() =>
    JSON.parse(localStorage.getItem("crmClients")) || initialClients
  );
  const [leads, setLeads] = useState(() =>
    JSON.parse(localStorage.getItem("crmLeads")) || initialLeads
  );

  const [clientForm, setClientForm] = useState({
    name: "", email: "", phone: "", company: ""
  });

  const [leadForm, setLeadForm] = useState({
    name: "", email: "", phone: "", source: "Website",
    status: "New", assigned: "Not Assigned",
    followup: "", notes: ""
  });

  const [editClient, setEditClient] = useState(null);
  const [editLead, setEditLead] = useState(null);

  const saveClients = (data) => {
    setClients(data);
    localStorage.setItem("crmClients", JSON.stringify(data));
  };

  const saveLeads = (data) => {
    setLeads(data);
    localStorage.setItem("crmLeads", JSON.stringify(data));
  };

  const addClient = (e) => {
    e.preventDefault();
    if (editClient) {
      saveClients(clients.map(c =>
        c.id === editClient ? { ...clientForm, id: editClient } : c
      ));
      setEditClient(null);
    } else {
      saveClients([...clients, { ...clientForm, id: Date.now() }]);
    }
    setClientForm({ name: "", email: "", phone: "", company: "" });
  };

  const deleteClient = (id) => {
    if (window.confirm("Delete this client?")) {
      saveClients(clients.filter(c => c.id !== id));
    }
  };

  const addLead = (e) => {
    e.preventDefault();
    if (editLead) {
      saveLeads(leads.map(l =>
        l.id === editLead ? { ...leadForm, id: editLead } : l
      ));
      setEditLead(null);
    } else {
      saveLeads([...leads, { ...leadForm, id: Date.now() }]);
    }
    setLeadForm({
      name: "", email: "", phone: "", source: "Website",
      status: "New", assigned: "Not Assigned",
      followup: "", notes: ""
    });
  };

  const deleteLead = (id) => {
    if (window.confirm("Delete this lead?")) {
      saveLeads(leads.filter(l => l.id !== id));
    }
  };

  const updateLead = (id, field, value) => {
    saveLeads(leads.map(l =>
      l.id === id ? { ...l, [field]: value } : l
    ));
  };

  const menu = [
    "Dashboard",
    "Client Management",
    "Lead Management",
    "Lead Assignment",
    "Follow-up Management",
    "Lead Conversion"
  ];

  const converted = leads.filter(l => l.status === "Converted").length;
  const pending = leads.filter(l =>
    l.followup && l.status !== "Converted" && l.status !== "Lost"
  ).length;

  return (
    <div className="crm-container">

      <aside className="sidebar">
        <h3 className="text-white text-center py-4">CRM System</h3>
        {menu.map(item => (
          <button
            key={item}
            className={`menu-btn ${page === item ? "active" : ""}`}
            onClick={() => setPage(item)}
          >
            {item}
          </button>
        ))}
      </aside>

      <main className="main-content">
        <nav className="topbar">
          <h4>{page}</h4>
          <span>Welcome, Admin 👋</span>
        </nav>

        {page === "Dashboard" && (
          <>
            <h3 className="mb-4">CRM Dashboard</h3>
            <div className="row g-3">
              <div className="col-md-3">
                <div className="stat-card bg-primary">
                  <h5>Total Clients</h5>
                  <h2>{clients.length}</h2>
                </div>
              </div>
              <div className="col-md-3">
                <div className="stat-card bg-success">
                  <h5>Total Leads</h5>
                  <h2>{leads.length}</h2>
                </div>
              </div>
              <div className="col-md-3">
                <div className="stat-card bg-warning">
                  <h5>Converted Leads</h5>
                  <h2>{converted}</h2>
                </div>
              </div>
              <div className="col-md-3">
                <div className="stat-card bg-info">
                  <h5>Pending Follow-ups</h5>
                  <h2>{pending}</h2>
                </div>
              </div>
            </div>

            <h4 className="mt-5">Recent Leads</h4>
            <LeadTable leads={leads} onEdit={(l) => {
              setLeadForm(l);
              setEditLead(l.id);
              setPage("Lead Management");
            }} onDelete={deleteLead} />
          </>
        )}

        {page === "Client Management" && (
          <>
            <h3>Client Management</h3>
            <form className="form-box" onSubmit={addClient}>
              <div className="row g-3">
                {["name", "email", "phone", "company"].map(field => (
                  <div className="col-md-6" key={field}>
                    <input
                      className="form-control"
                      placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                      type={field === "email" ? "email" : "text"}
                      required
                      value={clientForm[field]}
                      onChange={e => setClientForm({
                        ...clientForm, [field]: e.target.value
                      })}
                    />
                  </div>
                ))}
              </div>
              <button className="btn btn-primary mt-3">
                {editClient ? "Update Client" : "Add Client"}
              </button>
            </form>

            <h4 className="mt-4">Client Records</h4>
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th><th>Name</th><th>Email</th>
                    <th>Phone</th><th>Company</th><th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map(c => (
                    <tr key={c.id}>
                      <td>{c.id}</td><td>{c.name}</td>
                      <td>{c.email}</td><td>{c.phone}</td>
                      <td>{c.company}</td>
                      <td>
                        <button className="btn btn-sm btn-warning me-2"
                          onClick={() => {
                            setClientForm(c);
                            setEditClient(c.id);
                          }}>Edit</button>
                        <button className="btn btn-sm btn-danger"
                          onClick={() => deleteClient(c.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {page === "Lead Management" && (
          <>
            <h3>Lead Management</h3>
            <form className="form-box" onSubmit={addLead}>
              <div className="row g-3">
                <div className="col-md-6">
                  <input className="form-control" placeholder="Lead Name"
                    required value={leadForm.name}
                    onChange={e => setLeadForm({...leadForm, name:e.target.value})}/>
                </div>
                <div className="col-md-6">
                  <input className="form-control" type="email" placeholder="Email"
                    required value={leadForm.email}
                    onChange={e => setLeadForm({...leadForm, email:e.target.value})}/>
                </div>
                <div className="col-md-6">
                  <input className="form-control" placeholder="Phone"
                    required value={leadForm.phone}
                    onChange={e => setLeadForm({...leadForm, phone:e.target.value})}/>
                </div>
                <div className="col-md-6">
                  <select className="form-select" value={leadForm.source}
                    onChange={e => setLeadForm({...leadForm, source:e.target.value})}>
                    <option>Website</option>
                    <option>Facebook</option>
                    <option>Instagram</option>
                    <option>Referral</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <select className="form-select" value={leadForm.status}
                    onChange={e => setLeadForm({...leadForm, status:e.target.value})}>
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Qualified</option>
                    <option>Converted</option>
                    <option>Lost</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <input className="form-control" type="date"
                    value={leadForm.followup}
                    onChange={e => setLeadForm({...leadForm, followup:e.target.value})}/>
                </div>
                <div className="col-md-6">
                  <input className="form-control" placeholder="Notes"
                    value={leadForm.notes}
                    onChange={e => setLeadForm({...leadForm, notes:e.target.value})}/>
                </div>
              </div>
              <button className="btn btn-primary mt-3">
                {editLead ? "Update Lead" : "Add Lead"}
              </button>
            </form>

            <h4 className="mt-4">Lead Records</h4>
            <LeadTable leads={leads} onEdit={l => {
              setLeadForm(l);
              setEditLead(l.id);
            }} onDelete={deleteLead}/>
          </>
        )}

        {page === "Lead Assignment" && (
          <>
            <h3>Lead Assignment</h3>
            <p>Assign leads to your sales team.</p>
            <LeadTable leads={leads} onEdit={l => {
              setLeadForm(l);
              setEditLead(l.id);
              setPage("Lead Management");
            }} onDelete={deleteLead}/>
            {leads.map(l => (
              <div className="form-box mt-2" key={l.id}>
                <strong>{l.name}</strong>
                <select className="form-select mt-2"
                  value={l.assigned}
                  onChange={e => updateLead(l.id, "assigned", e.target.value)}>
                  <option>Not Assigned</option>
                  <option>Rahul</option>
                  <option>Priya</option>
                  <option>Amit</option>
                  <option>Sneha</option>
                </select>
              </div>
            ))}
          </>
        )}

        {page === "Follow-up Management" && (
          <>
            <h3>Follow-up Management</h3>
            <div className="table-responsive">
              <table className="table table-bordered table-striped mt-4">
                <thead className="table-dark">
                  <tr>
                    <th>Lead</th><th>Phone</th><th>Follow-up Date</th>
                    <th>Notes</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map(l => (
                    <tr key={l.id}>
                      <td>{l.name}</td><td>{l.phone}</td>
                      <td>
                        <input type="date" className="form-control"
                          value={l.followup}
                          onChange={e => updateLead(l.id, "followup", e.target.value)}/>
                      </td>
                      <td>
                        <input className="form-control" value={l.notes}
                          onChange={e => updateLead(l.id, "notes", e.target.value)}/>
                      </td>
                      <td>{l.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {page === "Lead Conversion" && (
          <>
            <h3>Lead Status / Conversion</h3>
            <div className="table-responsive mt-4">
              <table className="table table-bordered table-striped">
                <thead className="table-dark">
                  <tr><th>Name</th><th>Email</th><th>Current Status</th><th>Update Status</th></tr>
                </thead>
                <tbody>
                  {leads.map(l => (
                    <tr key={l.id}>
                      <td>{l.name}</td><td>{l.email}</td>
                      <td><span className="badge bg-success">{l.status}</span></td>
                      <td>
                        <select className="form-select"
                          value={l.status}
                          onChange={e => updateLead(l.id, "status", e.target.value)}>
                          <option>New</option>
                          <option>Contacted</option>
                          <option>Qualified</option>
                          <option>Converted</option>
                          <option>Lost</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

      </main>
    </div>
  );
}

function LeadTable({ leads, onEdit, onDelete }) {
  return (
    <div className="table-responsive mt-3">
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Phone</th>
            <th>Source</th><th>Status</th><th>Assigned</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {leads.map(l => (
            <tr key={l.id}>
              <td>{l.id}</td><td>{l.name}</td><td>{l.email}</td>
              <td>{l.phone}</td><td>{l.source}</td><td>{l.status}</td>
              <td>{l.assigned}</td>
              <td>
                <button className="btn btn-sm btn-warning me-1"
                  onClick={() => onEdit(l)}>Edit</button>
                <button className="btn btn-sm btn-danger"
                  onClick={() => onDelete(l.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
