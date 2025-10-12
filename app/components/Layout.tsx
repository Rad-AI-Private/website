import Navigation from "./Navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-5"
        style={{
          backgroundImage:
            "url('https://www.transparenttextures.com/patterns/cubes.png')",
        }}
      />
      <div className="relative z-10">
        <Navigation />
        <main>{children}</main>
        <footer className="py-6 text-center text-muted-foreground">
          <p>RadAI © 2025</p>
        </footer>
      </div>
    </div>
  );
}
