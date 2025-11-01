export const metadata = {
  title: "Parents' Online Safety Corner",
  description: "Teens get friend requests from people with attractive photos. Show them how to check where a photo comes from.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
