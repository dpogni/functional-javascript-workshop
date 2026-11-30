// Styled with Tailwind utilities (reference solution).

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
    <article className="mx-auto max-w-sm rounded-xl border border-slate-200 bg-white p-6 text-center shadow-md">
      <img src={AVATAR} alt={name} className="mx-auto size-24 rounded-full" />
      <h2 className="mt-4 text-xl font-semibold text-slate-900">{name}</h2>
      <p className="text-sm font-medium text-indigo-600">{role}</p>
      <p className="mt-3 leading-relaxed text-slate-600">{bio}</p>
      <a
        href={`mailto:${email}`}
        className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white"
      >
        Contact
      </a>
    </article>
  );
}
