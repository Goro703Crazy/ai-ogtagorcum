import SlideLayout from "../SlideLayout";
import aiFuture from "@/assets/ai-future.jpg";

const Slide6Future = () => (
  <SlideLayout>
    <div className="relative w-full h-full bg-background overflow-hidden">
      <img
        src={aiFuture}
        alt="ԱԲ Ապագան"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-40">
        <span className="animate-fade-up text-primary font-display text-[20px] tracking-widest uppercase mb-8">
          Հայացք դեպի ապագա
        </span>
        <h2 className="animate-fade-up-delay-1 font-display font-bold text-[80px] leading-[1.1] text-foreground mb-8">
          ԱԲ-ի ապագան
          <span className="block text-primary">Ձեր ձեռքերում է</span>
        </h2>
        <p className="animate-fade-up-delay-2 text-[26px] text-secondary-foreground max-w-[900px] leading-relaxed mb-14">
          ԱԲ տեխնոլոգիան կշարունակի զարգանալ արագ տեմպերով: Նրանք, ովքեր կսովորեն օգտագործել այն խելամտորեն՝ 
          համադրելով մարդկային ստեղծարարությունը մեքենայական արդյունավետության հետ, 
          կկերտեն աշխատանքի, կրթության և նորարարության ապագան:
        </p>

        <div className="animate-fade-up-delay-3 grid grid-cols-3 gap-8 max-w-[1100px] mb-16">
          {[
            { stat: "97%", label: "բիզնեսների կօգտագործեն ԱԲ մինչև 2028թ." },
            { stat: "$15.7Տ", label: "ԱԲ-ի կանխատեսվող ներդրումը համաշխարհային ՀՆԱ-ում" },
            { stat: "40%", label: "արտադրողականության աճ՝ ճիշտ ԱԲ օգտագործման դեպքում" },
          ].map((item) => (
            <div key={item.stat} className="text-center">
              <div className="font-display font-bold text-[56px] text-primary leading-none mb-2">
                {item.stat}
              </div>
              <div className="text-[18px] text-muted-foreground">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="animate-fade-up-delay-4 flex flex-col items-center gap-4">
          <p className="text-[22px] text-foreground font-display font-medium">
            Սովորե՛ք։ Փորձարկե՛ք։ Ստեղծե՛ք։
          </p>
          <div className="flex items-center gap-3 text-muted-foreground text-[18px]">
            <span className="w-12 h-px bg-primary/50" />
            Շնորհակալություն ուշադրության համար
            <span className="w-12 h-px bg-primary/50" />
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default Slide6Future;