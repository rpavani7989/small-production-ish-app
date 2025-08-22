import { useEffect, useState } from "react";
import { api } from "../utils/api";
import Nav from "../Components/Nav";
import { FiEdit } from "react-icons/fi";
import { MdDeleteForever } from "react-icons/md";
import LeadEditModal from "../Components/LeadEditModal";

const LeadPage = () => {
    const [items, setItems] = useState([]);
    const [campaigns, setCampaigns] = useState([]);
    const [form, setForm] = useState({ 
        campaign_id: '', 
        name: '', 
        email: '', 
        status: 'new', 
        value: 0 });
    const [error, setError] = useState('');
    const [selectedLead, setSelectedLead] = useState();
    const [openModal, setOpenModel] = useState(false);

    async function load() {
        try {
            const [l, c] = await Promise.all([
                api('/leads', { auth: true }),
                api('/campaigns', { auth: true })
            ]);
            setItems(l); setCampaigns(c);
        } catch (e) { setError(e.message); }
    }
    useEffect(() => { load(); }, []);

    async function save(e) {
        e.preventDefault();
        setError('');
        try {
            const body = { ...form, campaign_id: form.campaign_id ? Number(form.campaign_id) : null };
            await api('/leads', { method: 'POST', auth: true, body });
            setForm({ campaign_id: '', name: '', email: '', status: 'new', value: 0 });
            await load();
        } catch (e) { setError(e.message); }
    }

    async function remove(id) {
        try {
            await api(`/leads/${id}`, { method: 'DELETE', auth: true });
            await load();
        } catch (e) { alert(e.message); }
    }

    function exportCSV() {
        const header = ['id', 'campaign_id', 'name', 'email', 'status', 'value'];
        const rows = items.map(i => [i.id, i.campaign_id || '', i.name, i.email, i.status, i.value]);
        const csv = [header, ...rows].map(r => r.join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'leads.csv'; a.click();
        URL.revokeObjectURL(url);
    }

    const handleOpenModal = (lId) => {
        setSelectedLead(lId)
        setOpenModel(true);
    }

    const handleCloseModal = () => {
        setOpenModel(false);
    }

    return (
        <div>
            <Nav />
            <div className="container">
                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h1>Leads</h1>
                    <div>
                        <button className="btn btn-outline-secondary" onClick={exportCSV}>
                            Export CSV
                        </button>
                    </div>
                </div>

                {/* Error Message */}
                {error && <div className="text-danger mb-3">{error}</div>}

                {/* Form */}
                <form onSubmit={save} className="card card-body mb-4">
                    <div className="row g-3">
                        <div className="col-md-3">
                            <label htmlFor="campaign_id">Campaign :</label>
                            <select
                                className="form-select"
                                value={form.campaign_id}
                                onChange={(e) => setForm({ ...form, campaign_id: e.target.value })}
                            >
                                <option value="">select campaign</option>
                                {campaigns.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-3">
                            <label htmlFor="name">Name :</label>
                            <input
                                className="form-control"
                                placeholder="Name"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                        </div>

                        <div className="col-md-3">
                            <label htmlFor="email">Email :</label>
                            <input
                                className="form-control"
                                placeholder="Email"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                            />
                        </div>

                        <div className="col-md-3">
                            <label htmlFor="status">Status :</label>
                            <select
                                className="form-select"
                                value={form.status}
                                onChange={(e) => setForm({ ...form, status: e.target.value })}
                            >
                                <option>new</option>
                                <option>contacted</option>
                                <option>qualified</option>
                                <option>won</option>
                                <option>lost</option>
                            </select>
                        </div>

                        <div className="col-md-3">
                            <label htmlFor="value">Value :</label>
                            <input
                                type="number"
                                className="form-control"
                                placeholder="Value"
                                value={form.value}
                                onChange={(e) => setForm({ ...form, value: e.target.value })}
                            />
                        </div>

                        <div className="row g-3">
                            <div className="col-md-2">
                                <button type="submit" className="btn btn-primary w-100">Create</button>
                            </div>
                        </div>
                    </div>
                </form>

                {/* Table */}
                <div className="card">
                    <div className="table-responsive">
                        <table className="table table-striped mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th>ID</th>
                                    <th>Campaign</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Status</th>
                                    <th>Value</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {items && items.length > 0 && items.map((i) => (
                                    <tr key={i.id}>
                                        <td>{i.id}</td>
                                        <td>{i.campaign_id || ""}</td>
                                        <td>{i.name}</td>
                                        <td>{i.email}</td>
                                        <td>{i.status}</td>
                                        <td>{i.value}</td>
                                        <td>
                                            <button
                                                className="btn btn-sm btn-info me-2"
                                            onClick={()=>handleOpenModal(i.id)}
                                            >
                                                <FiEdit />
                                            </button>
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => remove(i.id)}
                                            >
                                                <MdDeleteForever />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <LeadEditModal openModal={openModal} lead_id={selectedLead} closeModal={handleCloseModal} reloadLead={load} />
        </div>
    );
}

export default LeadPage;