export const metadata = { title: 'POC RAG' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: 'system-ui', maxWidth: 640, margin: '40px auto', padding: 16 }}>{children}</body>
    </html>
  );
}
