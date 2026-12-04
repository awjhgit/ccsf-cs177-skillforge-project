import "./ProfileDetails.css";

interface ProfileDetailsProps{
  profileId: number;
}
export default function ProfileDetails({profileId}:ProfileDetailsProps) {

  return (
    <section className="profile-details-container">
      <p>Profile ID = {profileId}</p>
    </section>
  );
}
