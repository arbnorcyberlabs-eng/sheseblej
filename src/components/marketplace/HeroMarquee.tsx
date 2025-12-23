export const HeroMarquee = () => {
  const text = "ONE MAN'S TRASH IS ANOTHER MAN'S TREASURE • ";
  const repeatedText = text.repeat(8);

  return (
    <div className="bg-foreground text-background overflow-hidden border-b-2 border-foreground">
      <div className="py-3">
        <div className="flex animate-marquee whitespace-nowrap">
          <span className="font-mono text-lg md:text-xl font-bold tracking-widest">
            {repeatedText}
          </span>
          <span className="font-mono text-lg md:text-xl font-bold tracking-widest">
            {repeatedText}
          </span>
        </div>
      </div>
    </div>
  );
};
