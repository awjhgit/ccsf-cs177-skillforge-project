import { useState } from "react";
import Button from "../../../../components/Button/Button";
import "./ConnectionRequestForm.css";

interface ConnectionRequestFormProps {
  profileId: number;
  profileName: string;
  onCancel: () => void;
}

export default function ConnectionRequestForm({
  profileId,
  profileName,
  onCancel,
}: ConnectionRequestFormProps) {
  const INIT_SUBMIT_STATE = false;
  const [isSubmitted, setIsSubmitted] = useState(INIT_SUBMIT_STATE);

  // Set character limits for the request and title inputs
  const [detailsText, setDetailsText] = useState("");
  const [titleText, setTitleText] = useState("");
  const MAX_DETAILS_LENGTH = 500;
  const MAX_TITLE_LENGTH = 100;
  const remainingDetailsCharacters = MAX_DETAILS_LENGTH - detailsText.length;
  const remainingTitleCharacters = MAX_TITLE_LENGTH - titleText.length;

  // Form validation error messages
  const [titleError, setTitleError] = useState("");
  const [detailsError, setDetailsError] = useState("");

  const handleSubmit = () => {
    let hasErrors = false;

    if (!titleText.trim()) {
      setTitleError("Request title is required.");
      hasErrors = true;
    } else setTitleError("");

    if (!detailsText.trim()) {
      setDetailsError("Request details are required.");
      hasErrors = true;
    } else setDetailsError("");

    if (hasErrors) return;

    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section className="request-form-container">
        <p>
          Success! <br/>
          Your request has been submitted to <strong>{profileName}</strong>
        </p>
        <p>
          <strong>Submitted Request:</strong>
        </p>
        <div
          className="submitted-request-summary-container"
          aria-label="Submitted Connection Request Summary"
        >
          <div className="submit-summary-section">
            <strong>Request Title:</strong> <br />
            {titleText}
          </div>
          <div className="submit-summary-section">
            <strong>Request Details:</strong> <br />
            {detailsText}
          </div>
        </div>
        <div className="request-form-buttons-container close-after-submit-button">
          <Button isPrimary={false} text="Close" onClick={onCancel} />
        </div>
      </section>
    );
  }
  return (
    <section className="request-form-container">
      <p>
        Send a connection request to: <strong>{profileName}</strong> (profile
        id:{profileId})...
      </p>
      <div className="request-title-container">
        <label>
          <div className="input-header">Request Title *</div>
          <input
            required
            className="request-title-input"
            placeholder="Reason for connecting"
            onChange={(e) => {
              setTitleText(e.target.value);
              if (e.target.value.trim()) setTitleError("");
            }}
            maxLength={MAX_TITLE_LENGTH}
          />
          {titleError && <div className="form-error">{titleError}</div>}
        </label>
        <div className="remaining-characters">
          {remainingTitleCharacters} characters remaining
        </div>
      </div>
      <div className="request-details-container">
        <label className="details-label">
          <div className="input-header">Request Details *</div>
          <textarea
            required
            className="request-details-input"
            placeholder="Provide any additional context or details"
            onChange={(e) => {
              setDetailsText(e.target.value);
              if (e.target.value.trim()) setDetailsError("");
            }}
            maxLength={MAX_DETAILS_LENGTH}
          />
          {detailsError && <div className="form-error">{detailsError}</div>}
        </label>
        <div className="remaining-characters">
          {remainingDetailsCharacters} characters remaining
        </div>
      </div>
      <div className="request-form-buttons-container">
        <Button
          isPrimary={false}
          type="button"
          text="Cancel"
          onClick={onCancel}
        />
        <Button
          isPrimary={true}
          type="button"
          text="Submit"
          onClick={handleSubmit}
        />
      </div>
    </section>
  );
}
