import SlideLayout from "../SlideLayout";
import aiBestPractices from "@/assets/ai-best-practices.jpg";

const practices = [
  {
    num: "01",
    title: "Գրեք հստակ և կոնկրետ հրահանգներ (Prompts)",
    desc: "Եղեք մանրամասն ձեր հրահանգներում: «Գրիր շների մասին» ասելու փոխարեն, ասեք՝ «գրիր 300 բառանոց տեղեկատվական հոդված շուն ունենալու առողջարար օգուտների մասին՝ նախատեսված սկսնակ տերերի համար»:",
  },
  {
    num: "02",
    title: "Միշտ ստուգեք ԱԲ-ի տված տեղեկությունը",
    desc: "ԱԲ-ն կարող է գեներացնել հավաստի թվացող, բայց սխալ տեղեկատվություն (հալյուցինացիաներ): Օգտագործելուց առաջ վերստուգեք փաստերը, վիճակագրությունը և պնդումները վստահելի աղբյուրների հետ:",
  },
  {
    num: "03",
    title: "Օգտագործեք ԱԲ-ն որպես գործընկեր, ոչ թե փոխարինող",
    desc: "Դիտարկեք ԱԲ-ն որպես հզոր օգնական, որն ուժեղացնում է ձեր հնարավորությունները: Համատեղեք ԱԲ-ի արագությունը ձեր ստեղծագործական մտքի, դատողության և մասնագիտական փորձի հետ:",
  },
  {
    num: "04",
    title: "Կատարելագործեք ձեր մոտեցումը",
    desc: "Մի բավարարվեք առաջին իսկ արդյունքով: Տվեք հետադարձ կապ, ուղղեք հրահանգները և փորձեք նորից: Բազմափուլ զրույցները հաճախ հանգեցնում են զգալիորեն ավելի լավ արդյունքների:",
  },
  {
    num: "05",
    title: "Հարգեք գաղտնիությունը և էթիկան",
    desc: "Երբեք մի մուտքագրեք զգայուն անձնական տվյալներ, բիզնես գաղտնիքներ կամ հեղինակային իրավունքով պաշտպանված նյութեր՝ առանց համապատասխան թույլտվության:",
  },
];

const Slide4BestPractices = () => (
  <SlideLayout>
    <div className="relative w-full h-full bg-background flex">
      {/* Left image */}
      <div className="w-[550px] relative">
        <img
          src={aiBestPractices}
          alt="Լավագույն փորձառություններ"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-background via-background/50 to-transparent" />
      </div>

      {/* Right content */}
      <div className="flex-1 flex flex-col justify-center px-20 py-16">
        <span className="animate-fade-up text-primary font-display text-[20px] tracking-widest uppercase mb-4">
          Գլուխ 03
        </span>
        <h2 className="animate-fade-up-delay-1 font-display font-bold text-[60px] leading-tight text-foreground mb-10">
          ԱԲ-ն արդյունավետ օգտագործելու
          <br />
          <span className="text-primary">Լավագույն կանոնները</span>
        </h2>

        <div className="space-y-7">
          {practices.map((p, i) => (
            <div
              key={p.num}
              className="flex gap-6 items-start"
              style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            >
              <span className="font-display font-bold text-[36px] text-primary/30 leading-none mt-1 shrink-0">
                {p.num}
              </span>
              <div>
                <h3 className="font-display font-semibold text-[22px] text-foreground mb-1">
                  {p.title}
                </h3>
                <p className="text-[16px] text-muted-foreground leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default Slide4BestPractices;