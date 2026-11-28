import { Avatar, Icon } from "./ui.jsx";

export default function CommunityStrip({ people }) {
  return (
    <section className="community-strip" aria-label="People in your feed">
      <div className="strip-heading">
        <strong>From the community</strong>
        <span>{people.length ? "New voices, familiar faces" : "Your feed is just getting started"}</span>
      </div>
      <div className="community-avatars">
        {people.slice(0, 5).map((person) => (
          <div className="community-person" key={person._id}>
            <Avatar name={person.name} src={person.avatar} ring />
            <span>{person.name?.split(" ")[0] || "Member"}</span>
          </div>
        ))}
        {!people.length && (
          <div className="community-person">
            <span className="add-person"><Icon name="plus" size={19} /></span>
            <span>You</span>
          </div>
        )}
      </div>
    </section>
  );
}
