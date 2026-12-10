export default function PageContainer({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 pt-6 pb-20 sm:px-8 md:pt-10">{children}</main>
  );
}
