// TODO: style this card with Tailwind classes to match the design in README.md.
// The markup is done; you only add className attributes.

const AVATAR =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#c7d2fe"/><circle cx="48" cy="38" r="18" fill="#6366f1"/><rect x="18" y="62" width="60" height="34" rx="17" fill="#6366f1"/></svg>'
  );

export default function ProfileCard({
  name = 'Ada Lovelace',
  role = 'Staff Engineer',
  bio = 'Writes the first algorithms for the Analytical Engine and leads the platform team.',
  email = 'ada@example.com',
}) {
  return (
    <article>
      <img src={AVATAR} alt={name} />
      <h2>{name}</h2>
      <p>{role}</p>
      <p>{bio}</p>
      <a href={`mailto:${email}`}>Contact</a>
    </article>
  );
}
