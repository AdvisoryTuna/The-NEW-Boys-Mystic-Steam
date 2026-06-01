import { $AbilityEvent } from "@package/it/hurts/sskirillss/relics/api/events/relic/abilities/ability/base";
import { $ICancellableEvent } from "@package/net/neoforged/bus/api";
import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $RelicEvent } from "@package/it/hurts/sskirillss/relics/api/events/relic/base";

declare module "@package/it/hurts/sskirillss/relics/api/events/relic/leveling" {
    export class $RelicExperienceChangeEvent extends $AbilityEvent implements $ICancellableEvent {
        getDelta(): number;
        setDelta(arg0: number): void;
        getExperienceSource(): string;
        setExperienceSource(arg0: string): void;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $LivingEntity, arg1: $ItemStack_, arg2: string, arg3: string, arg4: number);
    }
    export class $RelicLevelChangeEvent extends $RelicEvent implements $ICancellableEvent {
        getDelta(): number;
        setDelta(arg0: number): void;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $LivingEntity, arg1: $ItemStack_, arg2: number);
    }
    export class $RelicLevelingPointsChangeEvent extends $RelicEvent implements $ICancellableEvent {
        getDelta(): number;
        setDelta(arg0: number): void;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $LivingEntity, arg1: $ItemStack_, arg2: number);
    }
}
