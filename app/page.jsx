import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Who is your teen really talking to?</h1>
      <p>Teens get friend requests from people with attractive photos. Show them how to check where a photo comes from.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Teach the habit of checking; do not use it to track people down.</small></p>
    </main>
  );
}
