import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $RelicEvent } from "@package/it/hurts/sskirillss/relics/api/events/relic/base";

declare module "@package/it/hurts/sskirillss/relics/api/events/relic/abilities/synergy/base" {
    export class $SynergyEvent extends $RelicEvent {
        getSynergy(): string;
        setSynergy(arg0: string): void;
        constructor(arg0: $LivingEntity, arg1: $ItemStack_, arg2: string);
    }
}
