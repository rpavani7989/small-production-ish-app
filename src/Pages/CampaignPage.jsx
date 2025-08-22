import { useEffect, useState } from "react";
import { api } from "../utils/api";
import Nav from "../Components/Nav";
import { formatDate } from "../utils/dateUtils";
import { MdDeleteForever } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import CampaignEditModal from "../Components/CampaignEditModal";

const CampaignsPage = () => {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ 
        name: '', 
        budget: 0, 
        description: '',
        start_date: '',
        end_date: '',
        status: 'draft' });
    const [error, setError] = useState('');
    const [selectedCamp, setSelectedCamp] = useState();
    const [openModal, setOpenModel] = useState(false);

    async function load() {
        try {
            const data = await api('/campaigns', { auth: true });
            setItems(data);
        } catch (e) { setError(e.message); }
    }
    useEffect(() => { load(); }, []);

    async function save(e) {
        e.preventDefault();
        setError('');
        try {
            await api('/campaigns', { method: 'POST', auth: true, body: form });
            setForm({ name: '', budget: 0, status: 'draft' });
            await load();
        } catch (e) { setError(e.message); }
    }

    async function remove(id) {
        try {
            await api(`/campaigns/${id}`, { method: 'DELETE', auth: true });
            await load();
        } catch (e) { alert(e.message); }
    }

    function exportCSV() {
        const header = ['id', 'name', 'budget', 'status', 'start_date', 'end_date'];
        const rows = items.map(i => [i.id, i.name, i.budget, i.status, i.start_date || '', i.end_date || '']);
        const csv = [header, ...rows].map(r => r.join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'campaigns.csv'; a.click();
        URL.revokeObjectURL(url);
    }

    const handleOpenModal = (cId) => {
        setSelectedCamp(cId)
        setOpenModel(true);
    }

    const handleCloseModal = () => {
        setOpenModel(false);
    }

    return (
        <div>
            <Nav />
            <div className="container mt-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h1>Campaigns</h1>
                    <div>
                        <button className="btn btn-secondary" onClick={exportCSV}>Export CSV</button>
                    </div>
                </div>

                {error && <div className="text-danger mb-3">{error}</div>}

                <form onSubmit={save} className="card p-3 mb-4">
                    <div className="row g-3">
                        <div className="col-md-3">
                            <label htmlFor="name">Name :</label>
                            <input
                                className="form-control"
                                placeholder="Name"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                            />
                        </div>
                        <div className="col-md-3">
                            <label htmlFor="budget">Budget :</label>
                            <input
                                className="form-control"
                                placeholder="Budget"
                                type="number"
                                value={form.budget}
                                onChange={e => setForm({ ...form, budget: e.target.value })}
                            />
                        </div>
                         <div className="col-md-3">
                            <label htmlFor="description">Description :</label>
                            <input
                                className="form-control"
                                placeholder="Description"
                                type="text"
                                value={form.description}
                                onChange={e => setForm({ ...form, description: e.target.value })}
                            />
                        </div>
                        <div className="col-md-3">
                            <label htmlFor="start_date">Start Date :</label>
                            <input
                                className="form-control"
                                type="date"
                                value={form.start_date}
                                onChange={e => setForm({ ...form, start_date: e.target.value })}
                            />
                        </div>
                        <div className="col-md-3">
                            <label htmlFor="end_date">End Date :</label>
                            <input
                                className="form-control"
                                type="date"
                                value={form.end_date}
                                onChange={e => setForm({ ...form, end_date: e.target.value })}
                            />
                        </div>
                        <div className="col-md-3">
                            <label htmlFor="status">Status :</label>
                            <select
                                className="form-select"
                                value={form.status}
                                onChange={e => setForm({ ...form, status: e.target.value })}
                            >
                                <option>draft</option>
                                <option>active</option>
                                <option>paused</option>
                                <option>completed</option>
                            </select>
                        </div>
                        <div className="row g-3">
                            <div className="col-md-2">
                            <button type="submit" className="btn btn-primary w-100">Create</button>
                        </div>
                        </div>
                    </div>
                </form>

                <div className="card">
                    <table className="table table-striped mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Budget</th>
                                <th>Description</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Status</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {items && items.length>0 && items.map(i => (
                                <tr key={i.id}>
                                    <td>{i.id}</td>
                                    <td>{i.name}</td>
                                    <td>{i.budget}</td>
                                    <td>{i.description}</td>
                                    <td>{formatDate(i.start_date)}</td>
                                    <td>{formatDate(i.end_date)}</td>
                                    <td>{i.status}</td>
                                    <td>
                                        <button
                                            className="btn btn-info btn-sm me-2"
                                            onClick={()=>handleOpenModal(i.id)}
                                        >
                                            <FiEdit />
                                        </button>
                                        <button
                                            className="btn btn-danger btn-sm"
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
            <CampaignEditModal openModal={openModal} campaign_id={selectedCamp} closeModal={handleCloseModal} reloadCampaigns={load} />
        </div>
    );
}

export default CampaignsPage;