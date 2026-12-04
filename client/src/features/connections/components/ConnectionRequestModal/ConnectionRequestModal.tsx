import Button from "../../../../components/Button/Button";
import "./ConnectionRequestModal.css";

interface ConnectionRequestModalProps {
  profileId: number;
  profileName: string;
}

export default function ConnectionRequestModal({
  profileId,
  profileName,
}: ConnectionRequestModalProps) {
  return (
    <>
      <p>
        Send a request to {profileName} (profile id:{profileId})...
      </p>
      <div className="request-header-container">
        <label>
          <div className="request-header-label">Title *</div>
          <input
            className="request-header-input"
            placeholder="Reason for connecting"
          />
        </label>
      </div>
      <div className="request-details-container">
        <label>
          <div className="request-details-header">Request Details *</div>
          <textarea
            className="request-details-input"
            placeholder="Provide any additional context or details"
          />
        </label>
      </div>
      <div className="remaining-characters">Remaining characters</div>
      <div className="request-form-buttons-container">
        <Button isPrimary={true} text="Submit Request" onClick={()=>{}} />
        <Button isPrimary={false} text="Cancel" onClick={()=>{}} />
      </div>
    </>
  );
}
