import { useEffect, useState } from "react";
import { api } from "../utils/api";
import { formatDate2 } from "../utils/dateUtils";

const CampaignEditModal = ({ openModal, closeModal, campaign_id, reloadCampaigns }) => {
    const [form, setForm] = useState({
        name: '',
        budget: 0,
        description: '',
        start_date: '',
        end_date: '',
        status: 'draft'
    });
    const [error, setError] = useState('');

    async function edit(e) {
        e.preventDefault();
        setError('');
        try {
            await api(`/campaigns/${campaign_id}`, { 
                method: 'PUT', 
                auth: true, 
                body: form 
            });
            if (reloadCampaigns) await reloadCampaigns(); // refresh parent list
            closeModal();
        } catch (e) { 
            setError(e.message); 
        }
    }

    async function load() {
        try {
            const data = await api(`/campaigns/${campaign_id}`, { auth: true });
            console.log("Data ", data)
            setForm({
                name: data.name || '',
                budget: data.budget || 0,
                description: data.description || '',
                start_date: formatDate2(data.start_date) || '',
                end_date: formatDate2(data.end_date) || '',
                status: data.status || 'draft'
            });
            console.log("FORM ", form)
        } catch (e) { 
            setError(e.message); 
        }
    }

    useEffect(() => { 
        if (openModal && campaign_id) load(); 
    }, [campaign_id, openModal]);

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
                        <form onSubmit={edit} className="card p-3 mb-4">
                            <div className="row g-3">
                                <div className="col-md-4">
                                    <label htmlFor="name">Name :</label>
                                    <input
                                        className="form-control"
                                        placeholder="Name"
                                        value={form.name}
                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label htmlFor="budget">Budget :</label>
                                    <input
                                        className="form-control"
                                        placeholder="Budget"
                                        type="number"
                                        value={form.budget}
                                        onChange={e => setForm({ ...form, budget: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label htmlFor="description">Description :</label>
                                    <input
                                        className="form-control"
                                        placeholder="Description"
                                        type="text"
                                        value={form.description}
                                        onChange={e => setForm({ ...form, description: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label htmlFor="start_date">Start Date :</label>
                                    <input
                                        className="form-control"
                                        type="date"
                                        value={form.start_date}
                                        onChange={e => setForm({ ...form, start_date: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label htmlFor="end_date">End Date :</label>
                                    <input
                                        className="form-control"
                                        type="date"
                                        value={form.end_date}
                                        onChange={e => setForm({ ...form, end_date: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-4">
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
                                <div className="d-flex justify-content-center g-3">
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

export default CampaignEditModal;
