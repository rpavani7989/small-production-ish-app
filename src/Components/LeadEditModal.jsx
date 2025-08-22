import { useEffect, useState } from "react";
import { api } from "../utils/api";
import { formatDate2 } from "../utils/dateUtils";

const LeadEditModal = ({ openModal, closeModal, lead_id, reloadLead }) => {
    const [campaigns, setCampaigns] = useState([]);
    const [form, setForm] = useState({
        campaign_id: '',
        name: '',
        email: '',
        status: 'new',
        value: 0
    });
    const [error, setError] = useState('');


    async function edit(e) {
        e.preventDefault();
        setError('');
        try {
            await api(`/leads/${lead_id}`, {
                method: 'PUT',
                auth: true,
                body: form
            });
            if (reloadLead) await reloadLead(); // refresh parent list
            closeModal();
        } catch (e) {
            setError(e.message);
        }
    }

    async function load() {
        try {
            const [l, c] = await Promise.all([
                api(`/leads/${lead_id}`, { auth: true }),
                api('/campaigns', { auth: true })
            ]);
            setCampaigns(c);
            setForm({
                campaign_id: l.campaign_id,
                name: l.name,
                email: l.email,
                status: l.status,
                value: l.value, 
            });
        } catch (e) { setError(e.message); }
    }

    useEffect(() => {
        if (openModal && lead_id) load();
    }, [lead_id, openModal]);

    return (
        <div className={`modal fade ${openModal ? 'show d-block' : ''}`} role="dialog">
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5">Edit Campaign</h1>
                        <button type="button" className="btn-close" aria-label="Close" onClick={closeModal}></button>
                    </div>
                    <div className="modal-body">
                        {error && <div className="alert alert-danger">{error}</div>}
                        <form onSubmit={edit} className="card card-body mb-4">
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
                                        <button type="submit" className="btn btn-primary w-100">Update</button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeadEditModal;
