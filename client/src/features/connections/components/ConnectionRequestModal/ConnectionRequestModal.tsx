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
    </>
  );
}
