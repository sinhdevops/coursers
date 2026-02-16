export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <main className="container mx-auto flex-1 px-4">
          {children}
        </main>
  );
}