import { $SoundEvent } from "@package/net/minecraft/sounds";
import { $Item } from "@package/net/minecraft/world/item";
import { $RandomSource } from "@package/net/minecraft/util";

declare module "@package/com/teamabnormals/blueprint/core/api" {
    export class $EggLayer {
    }
    export interface $EggLayer {
        getEggItem(): $Item;
        setBirdJockey(arg0: boolean): void;
        setEggTimer(arg0: number): void;
        isBirdJockey(): boolean;
        getNextEggTime(arg0: $RandomSource): number;
        getEggTimer(): number;
        getEggLayingSound(): $SoundEvent;
        get eggItem(): $Item;
        get eggLayingSound(): $SoundEvent;
    }
}
