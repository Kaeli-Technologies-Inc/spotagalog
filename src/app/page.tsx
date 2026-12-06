const fontWeights = [
  ["Thin", "100"],
  ["Light", "300"],
  ["Regular", "400"],
  ["Medium", "500"],
  ["Bold", "700"],
  ["Extrabold", "800"],
  ["Black", "900"],
  ["Ultra", "1000"],
] as const;

const specimenText =
  "Whereas disregard and contempt for human rights have resulted";

export default function Home() {
  return (
    <main className="min-h-screen bg-background py-6 text-foreground">
      <div className="space-y-6">
        <p className="text-sm font-thin leading-tight">{specimenText}</p>
        <p className="text-md font-light leading-tight">{specimenText}</p>
        <p className="text-lg font-normal leading-tight">{specimenText}</p>
        <p className="text-xl font-medium leading-tight">{specimenText}</p>
        <p className="text-2xl font-bold leading-tight">{specimenText}</p>
        <p className="text-3xl font-extrabold leading-tight">{specimenText}</p>
        <p className="text-4xl font-black leading-tight">{specimenText}</p>
        <p className="text-5xl font-ultra leading-tight">{specimenText}</p>
      </div>
    </main>
  );
}
