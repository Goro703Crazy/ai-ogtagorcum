import SlideLayout from "../SlideLayout";
import aiHero from "@/assets/ai-hero.jpg";

const Slide1Title = () => (
  <SlideLayout>
    <div className="relative w-full h-full overflow-hidden bg-background">
      {/* Background image */}
      <img
        src={aiHero}
        alt="AI Neural Network"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-40 text-center">
        <div className="animate-fade-up">
          <span className="inline-block px-8 py-3 rounded-full border border-primary/40 text-primary font-body text-[22px] tracking-widest uppercase mb-12">
            Սիսիան 2026
          </span>
        </div>
        <h1 className="animate-fade-up-delay-1 font-display font-bold text-[110px] leading-[1.05] tracking-tight text-foreground mb-8">
          Տիրապետելով
          <span className="block text-primary">Արհեստական Բանականությանը</span>
        </h1>
        <p className="animate-fade-up-delay-2 text-[28px] text-muted-foreground max-w-[900px] leading-relaxed">
          Ամբողջական ուղեցույց՝ հասկանալու և արդյունավետորեն օգտագործելու ԱԲ (AI) գործիքները 
          ձեր ամենօրյա աշխատանքում, կրթության մեջ և մասնագիտական կյանքում:
        </p>
        <div className="animate-fade-up-delay-3 mt-16 flex items-center gap-3 text-muted-foreground text-[20px]">
          <span className="w-12 h-px bg-primary/50" />
          Դիտելու համար հաջորդ էջերը օգտագործեք սլաքները
          <span className="w-12 h-px bg-primary/50" />
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default Slide1Title;
