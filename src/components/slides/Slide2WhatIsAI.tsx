import SlideLayout from "../SlideLayout";
import aiCollaboration from "@/assets/ai-collaboration.jpg";

const Slide2WhatIsAI = () => (
  <SlideLayout>
    <div className="relative w-full h-full bg-background flex">
      {/* Left content */}
      <div className="flex-1 flex flex-col justify-center px-24 py-20">
        <span className="animate-fade-up text-primary font-display text-[20px] tracking-widest uppercase mb-6">
          Գլուխ 01
        </span>
        <h2 className="animate-fade-up-delay-1 font-display font-bold text-[72px] leading-[1.1] text-foreground mb-10">
          Ի՞նչ է Արհեստական
          <br />
          Բանականությունը
        </h2>
        <div className="space-y-6 max-w-[700px]">
          <p className="animate-fade-up-delay-2 text-[24px] text-secondary-foreground leading-relaxed">
            Արհեստական Բանականությունը (ԱԲ) համակարգչային համակարգեր են, որոնք նախագծված են 
            կատարելու այնպիսի առաջադրանքներ, որոնք սովորաբար պահանջում են մարդկային բանականություն, 
            ինչպիսիք են լեզվի ընկալումը, օրինաչափությունների ճանաչումը, որոշումների կայացումը և բովանդակության ստեղծումը:
          </p>
          <div className="animate-fade-up-delay-3 grid grid-cols-2 gap-6 mt-10">
            {[
              { title: "Մեքենայական ուսուցում", desc: "Համակարգեր, որոնք սովորում և կատարելագործվում են տվյալների միջոցով՝ առանց ուղղակի ծրագրավորման" },
              { title: "Բնական լեզվի մշակում", desc: "Մարդկային լեզվի հասկացում և ստեղծում (ChatGPT, Claude)" },
              { title: "Համակարգչային տեսողություն", desc: "Պատկերներից և տեսանյութերից տեսողական տվյալների մեկնաբանում և վերլուծություն" },
              { title: "Գեներատիվ ԱԲ", desc: "Նոր բովանդակության ստեղծում՝ տեքստ, պատկերներ, կոդ, երաժշտություն և այլն" },
            ].map((item, i) => (
              <div
                key={item.title}
                className="p-6 rounded-lg border border-border bg-card"
                style={{ animationDelay: `${0.2 + i * 0.1}s` }}
              >
                <h3 className="font-display font-semibold text-[20px] text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-[16px] text-muted-foreground leading-snug">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Right image */}
      <div className="w-[600px] relative">
        <img
          src={aiCollaboration}
          alt="AI Collaboration"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
      </div>
    </div>
  </SlideLayout>
);

export default Slide2WhatIsAI;
