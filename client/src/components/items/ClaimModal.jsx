import { useState } from "react";

const ClaimModal = ({ onClose, onSubmit, loading }) => {
  const [form, setForm] = useState({
    proofDescription: "",
    additionalNotes: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="section-heading">
          <div>
            <span className="eyebrow">Claim Request</span>
            <h2>Prove ownership carefully</h2>
          </div>
          <button type="button" className="ghost-button" onClick={onClose}>
            Close
          </button>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="full-span">
            Proof description
            <textarea
              name="proofDescription"
              rows="4"
              value={form.proofDescription}
              onChange={handleChange}
              placeholder="Mention unique marks, stickers, engraving, hidden notes, or identifying details."
              required
            />
          </label>

          <label className="full-span">
            Additional notes
            <textarea
              name="additionalNotes"
              rows="3"
              value={form.additionalNotes}
              onChange={handleChange}
              placeholder="Share pickup timing or any supporting context."
            />
          </label>

          <button className="primary-button full-span" disabled={loading} type="submit">
            {loading ? "Submitting..." : "Submit claim"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ClaimModal;
