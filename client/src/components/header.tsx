interface HeaderProps {}

export default function Header({}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-background">
      <div className="flex justify-between items-center">
        <div className="text-foreground text-sm font-medium" data-testid="text-branding">
          Alien
        </div>
        <div className="text-foreground text-sm" data-testid="text-menu">
          #Menu
        </div>
      </div>
    </header>
  );
}
