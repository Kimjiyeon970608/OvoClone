interface FooterProps {}

export default function Footer({}: FooterProps) {
  return (
    <footer className="py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm text-muted-foreground max-w-2xl mx-auto" data-testid="text-footer">
          Convallis diam nisl vulputate rhoncus neque bibendum. Amet euismod arcu non semper eu rhoncus dolor amet sed.met euismod arcu
        </p>
      </div>
    </footer>
  );
}
