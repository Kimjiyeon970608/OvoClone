interface MarqueeTextProps {
  text: string;
}

export default function MarqueeText({ text }: MarqueeTextProps) {
  const repeatedText = Array(10).fill(text).join("    ");
  
  return (
    <div className="marquee py-8 border-t border-b border-black">
      <div className="marquee-content text-4xl font-bold" data-testid="text-marquee">
        {repeatedText}
      </div>
    </div>
  );
}
