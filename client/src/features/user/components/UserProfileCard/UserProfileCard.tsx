import type { UserProfile } from "../../types";
import { getFullName, getNameInitials } from "../../utils/userName";
import Button from "../../../../components/Button/Button";
import "./UserProfileCard.css";

interface UserProfileCardProps {
  profile: UserProfile | null;
  onConnectClick: (profile: UserProfile) => void;
  onViewProfileClick: (profile: UserProfile) => void;
}

export default function UserProfileCard({
  profile,
  onConnectClick,
  onViewProfileClick,
}: UserProfileCardProps) {
  if (!profile) {
    return (
      <section className="profile-card-container">
        <p>Select a user to view profile details.</p>
      </section>
    );
  }

  return (
    <section className="profile-card-container">
      <div className="profile-card-header">
        <div className="profile-avatar">{getNameInitials(profile.name)}</div>
        <div className="profile-name">{getFullName(profile.name)}</div>
      </div>
      <div className="profile-skill-tags-container">
        {profile.skills.map((skill) => (
          <span key={skill} className="profile-skill-tag">
            {skill}
          </span>
        ))}
      </div>
      <div className="profile-description">{profile.description}</div>
      <div className="profile-card-footer">
        <div className="profile-external-links">
          {profile.links.map((link, index) => (
            <a
              href={link.url}
              key={index}
              target="_blank"
              rel="noreferrer"
              aria-label={`${profile.name}: ${link.label}`}
              title={link.label}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="card-buttons">
        <Button
          isPrimary={false}
          type="button"
          text="View Profile"
          onClick={() => onViewProfileClick(profile)}
        />
        <Button
          isPrimary={true}
          type="button"
          text="Connect"
          onClick={() => onConnectClick(profile)}
        />
      </div>
    </section>
  );
}
