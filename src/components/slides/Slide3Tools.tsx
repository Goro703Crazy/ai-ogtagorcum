import SlideLayout from "../SlideLayout";
import aiTools from "@/assets/ai-tools.jpg";

const tools = [
  {
    name: "ChatGPT / Claude",
    category: "Տեքստ և Զրույց",
    desc: "Ընդհանուր նշանակության ԱԲ օգնականներ՝ գրելու, մտագրոհի, կոդավորման, վերլուծության և բարդ հարցերին պատասխանելու համար:",
  },
  {
    name: "Midjourney / DALL-E",
    category: "Պատկերների ստեղծում",
    desc: "Ստեղծեք տպավորիչ վիզուալներ, պատկերազարդումներ և կոնցեպտուալ արվեստ տեքստային նկարագրություններից՝ վայրկյանների ընթացքում:",
  },
  {
    name: "GitHub Copilot",
    category: "Կոդի օգնական",
    desc: "ԱԲ-ի վրա հիմնված կոդի լրացում և գեներացում, որը հասկանում է ձեր ամբողջ նախագծի համատեքստը:",
  },
  {
    name: "Notion AI / Jasper",
    category: "Գրավոր խոսք և Բովանդակություն",
    desc: "Բովանդակության ավտոմատ ստեղծում, ամփոփում և խմբագրում բլոգների, մարքեթինգի և փաստաթղթավորման համար:",
  },
  {
    name: "Runway / Sora",
    category: "Տեսանյութերի ստեղծում",
    desc: "Տեքստային հրահանգների կամ պատկերների վերափոխում բարձրորակ տեսանյութերի՝ ԱԲ-ի վրա հիմնված խմբագրման միջոցով:",
  },
  {
    name: "ElevenLabs / Suno",
    category: "Աուդիո և Երաժշտություն",
    desc: "Իրական ձայնային ձայնագրությունների գեներացում, ձայնի կլոնավորում և օրիգինալ երաժշտական հորինվածքների ստեղծում տեքստից:",
  },
];

const Slide3Tools = () => (
  <SlideLayout>
    <div className="relative w-full h-full bg-background">
      {/* Background */}
      <img
        src={aiTools}
        alt="ԱԲ Գործիքներ"
        className="absolute inset-0 w-full h-full object-cover opacity-15"
      />
      <div className="absolute inset-0 bg-background/80" />

      <div className="relative z-10 flex flex-col h-full px-24 py-20">
        <span className="animate-fade-up text-primary font-display text-[20px] tracking-widest uppercase mb-4">
          Գլուխ 02
        </span>
        <h2 className="animate-fade-up-delay-1 font-display font-bold text-[64px] text-foreground mb-4">
          Հանրահայտ ԱԲ գործիքները 2026-ում
        </h2>
        <p className="animate-fade-up-delay-2 text-[22px] text-muted-foreground mb-12 max-w-[800px]">
          Արհեստական բանականության էկոհամակարգը պայթյունավտանգ զարգացում է ապրել՝ առաջարկելով հզոր գործիքներ բոլոր ոլորտներում:
          Ահա ամենաազդեցիկները, որոնց մասին պետք է իմանաք:
        </p>

        <div className="grid grid-cols-3 gap-6 flex-1">
          {tools.map((tool, i) => (
            <div
              key={tool.name}
              className="p-8 rounded-xl border border-border bg-card/80 backdrop-blur-sm flex flex-col hover:border-primary/40 transition-colors"
              style={{ animationDelay: `${0.15 + i * 0.08}s` }}
            >
              <span className="text-[14px] text-primary font-display tracking-wider uppercase mb-3">
                {tool.category}
              </span>
              <h3 className="font-display font-semibold text-[26px] text-foreground mb-3">
                {tool.name}
              </h3>
              <p className="text-[17px] text-muted-foreground leading-relaxed">
                {tool.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default Slide3Tools;