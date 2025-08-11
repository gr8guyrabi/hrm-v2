export default async function UserDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div>
      <h1>User</h1>
      <p>user details</p>
    </div>
  );
}
