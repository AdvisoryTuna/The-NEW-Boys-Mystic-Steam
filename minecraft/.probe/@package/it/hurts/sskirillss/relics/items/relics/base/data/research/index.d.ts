import { $Multimap } from "@package/com/google/common/collect";
import { $Map_, $Map, $List } from "@package/java/util";
import { $Vec2 } from "@package/net/minecraft/world/phys";

declare module "@package/it/hurts/sskirillss/relics/items/relics/base/data/research" {
    export class $ResearchTemplate$ResearchTemplateBuilder {
        build(): $ResearchTemplate;
        link(arg0: number, arg1: number): $ResearchTemplate$ResearchTemplateBuilder;
        star(arg0: number, arg1: number, arg2: number): $ResearchTemplate$ResearchTemplateBuilder;
        stars(arg0: $Map_<number, $StarData>): $ResearchTemplate$ResearchTemplateBuilder;
        links(arg0: $Multimap<number, number>): $ResearchTemplate$ResearchTemplateBuilder;
    }
    export class $ResearchTemplate {
        static builder(): $ResearchTemplate$ResearchTemplateBuilder;
        getConnectedStars(arg0: $StarData): $List<$StarData>;
        toBuilder(): $ResearchTemplate$ResearchTemplateBuilder;
        getLinks(): $Multimap<number, number>;
        getStars(): $Map<number, $StarData>;
        setStars(arg0: $Map_<number, $StarData>): void;
        setLinks(arg0: $Multimap<number, number>): void;
    }
    export class $StarData {
        getIndex(): number;
        getY(): number;
        setIndex(arg0: number): void;
        setX(arg0: number): void;
        setY(arg0: number): void;
        getPos(): $Vec2;
        getX(): number;
        constructor(arg0: number, arg1: number, arg2: number);
        get pos(): $Vec2;
    }
}
