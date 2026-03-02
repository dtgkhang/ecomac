import SlideContainer from "@/components/slide/SlideContainer";
import MarketDefinitionSlide from "@/components/slide/slides/MarketDefinitionSlide";
import MarketEconomySlide from "@/components/slide/slides/MarketEconomySlide";
import MarketSubjectsSlide from "@/components/slide/slides/MarketSubjectsSlide";
import GameIntroSlide from "@/components/slide/slides/GameIntroSlide";

export default function ExplorePage() {
    const stations = [
        { id: "def", title: "Trạm Khái Niệm", component: <MarketDefinitionSlide key="slide1" /> },
        { id: "eco", title: "Trạm Quy Luật", component: <MarketEconomySlide key="slide2" /> },
        { id: "sub", title: "Trạm Chủ Thể", component: <MarketSubjectsSlide key="slide3" /> },
        { id: "game", title: "Đấu Trường", component: <GameIntroSlide key="slide4" /> },
    ];

    return (
        <main className="min-h-[100dvh] bg-slate-900 overflow-hidden">
            <SlideContainer stations={stations} />
        </main>
    );
}
