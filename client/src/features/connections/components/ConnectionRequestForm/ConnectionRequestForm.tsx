import { useState } from "react";
import Button from "../../../../components/Button/Button";
import "./ConnectionRequestForm.css";

interface ConnectionRequestFormProps {
  profileId: number;
  profileName: string;
}

export default function ConnectionRequestForm({
  profileId,
  profileName,
}: ConnectionRequestFormProps) {
  // Set character limits for the request and title inputs
  const [detailsText, setDetailsText] = useState("");
  const [titleText, setTitleText] = useState("");
  const MAX_DETAILS_LENGTH = 500;
  const MAX_TITLE_LENGTH = 100;
  const remainingDetailsCharacters = MAX_DETAILS_LENGTH - detailsText.length;
  const remainingTitleCharacters = MAX_TITLE_LENGTH - titleText.length;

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
            className="request-title-input"
            placeholder="Reason for connecting"
            onChange={(e) => setTitleText(e.target.value)}
            maxLength={MAX_TITLE_LENGTH}
          />
        </label>
        <div className="remaining-characters">
          {remainingTitleCharacters} characters remaining
        </div>
      </div>
      <div className="request-details-container">
        <label className="details-label">
          <div className="input-header">Request Details *</div>
          <textarea
            className="request-details-input"
            placeholder="Provide any additional context or details"
            onChange={(e) => setDetailsText(e.target.value)}
            maxLength={MAX_DETAILS_LENGTH}
          />
        </label>
        <div className="remaining-characters">
          {remainingDetailsCharacters} characters remaining
        </div>
      </div>
      <div className="request-form-buttons-container">
        <Button isPrimary={false} text="Cancel" onClick={() => {}} />
        <Button isPrimary={true} text="Submit" onClick={() => {}} />
      </div>
    </section>
  );
}
