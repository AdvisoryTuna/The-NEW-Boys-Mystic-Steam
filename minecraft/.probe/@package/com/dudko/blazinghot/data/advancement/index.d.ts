import { $UnaryOperator_ } from "@package/java/util/function";
import { $Player } from "@package/net/minecraft/world/entity/player";

declare module "@package/com/dudko/blazinghot/data/advancement" {
    export class $BlazingAdvancement$Builder {
    }
    export class $BlazingAdvancement {
        isAlreadyAwardedTo(player: $Player): boolean;
        awardTo(player: $Player): void;
        constructor(id: string, b: $UnaryOperator_<$BlazingAdvancement$Builder>);
    }
}
