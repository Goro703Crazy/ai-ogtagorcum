import SlideLayout from "../SlideLayout";
import aiMistakes from "@/assets/ai-mistakes.jpg";

const mistakes = [
  {
    icon: "⚠️",
    title: "ԱԲ-ի արդյունքների կուրորեն վստահում",
    desc: "ԱԲ մոդելները կարող են վստահորեն տալ սխալ պատասխաններ, հորինել հղումներ և հորինվածքը ներկայացնել որպես փաստ: Միշտ անկախ ստուգեք կարևոր տեղեկատվությունը:",
    severity: "Կրիտիկական",
  },
  {
    icon: "🔒",
    title: "Գաղտնի տվյալների փոխանցում",
    desc: "Գաղտնաբառերի, API բանալիների կամ անձնական բժշկական տվյալների մուտքագրումը հանրային ԱԲ գործիքների մեջ վտանգավոր է: Օգտագործեք կորպորատիվ լուծումներ զգայուն աշխատանքի համար:",
    severity: "Կրիտիկական",
  },
  {
    icon: "📋",
    title: "Պատճենում առանց վերանայման",
    desc: "ԱԲ-ի գեներացրած կոդը կարող է ունենալ անվտանգության խոցելիություններ կամ տրամաբանական սխալներ: Մանրակրկիտ ստուգեք և թեստավորեք նախքան կիրառելը:",
    severity: "Բարձր",
  },
  {
    icon: "🎯",
    title: "Անորոշ կամ երկիմաստ հրահանգներ",
    desc: "Ինչպիսին հարցը, այնպիսին էլ պատասխանը: Անորոշ հրահանգները հանգեցնում են ընդհանուր և անօգուտ պատասխանների: Ժամանակ տրամադրեք հստակ հարցումներ կազմելուն:",
    severity: "Միջին",
  },
  {
    icon: "🧠",
    title: "Չափից ավելի կախվածություն ԱԲ-ից",
    desc: "Ամեն ինչի համար ԱԲ օգտագործելը թուլացնում է քննադատական մտածողությունը: Պահպանեք ձեր հմտությունները և օգտագործեք ԱԲ-ն որպես օգնական, այլ ոչ փոխարինող:",
    severity: "Բարձր",
  },
  {
    icon: "©️",
    title: "Հեղինակային իրավունքի անտեսում",
    desc: "ԱԲ-ի բովանդակությունը կարող է պատահականորեն կրկնօրինակել հեղինակային իրավունքով պաշտպանված նյութեր: Միշտ հաշվի առեք մտավոր սեփականության գործոնը:",
    severity: "Միջին",
  },
];

const severityColor: Record<string, string> = {
  "Կրիտիկական": "bg-destructive/20 text-destructive",
  "Բարձր": "bg-primary/15 text-primary",
  "Միջին": "bg-muted text-muted-foreground",
};

const Slide5Mistakes = () => (
  <SlideLayout>
    <div className="relative w-full h-full bg-background">
      <img
        src={aiMistakes}
        alt="ԱԲ Սխալներ"
        className="absolute inset-0 w-full h-full object-cover opacity-10"
      />
      <div className="absolute inset-0 bg-background/85" />

      <div className="relative z-10 flex flex-col h-full px-24 py-20">
        <span className="animate-fade-up text-destructive font-display text-[20px] tracking-widest uppercase mb-4">
          Գլուխ 04
        </span>
        <h2 className="animate-fade-up-delay-1 font-display font-bold text-[64px] text-foreground mb-4">
          Տարածված սխալներ, որոնցից պետք է խուսափել
        </h2>
        <p className="animate-fade-up-delay-2 text-[22px] text-muted-foreground mb-10 max-w-[800px]">
          Նույնիսկ փորձառու օգտատերերն են ընկնում այս թակարդների մեջ: Այս բացթողումները հասկանալը 
          կօգնի ձեզ օգտագործել ԱԲ-ն ավելի պատասխանատու և արդյունավետ կերպով:
        </p>

        <div className="grid grid-cols-3 gap-5 flex-1">
          {mistakes.map((m, i) => (
            <div
              key={m.title}
              className="p-7 rounded-xl border border-border bg-card/70 backdrop-blur-sm flex flex-col"
              style={{ animationDelay: `${0.15 + i * 0.08}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[32px]">{m.icon}</span>
                <span className={`text-[13px] font-display px-3 py-1 rounded-full ${severityColor[m.severity]}`}>
                  {m.severity}
                </span>
              </div>
              <h3 className="font-display font-semibold text-[22px] text-foreground mb-2">
                {m.title}
              </h3>
              <p className="text-[16px] text-muted-foreground leading-relaxed">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default Slide5Mistakes;