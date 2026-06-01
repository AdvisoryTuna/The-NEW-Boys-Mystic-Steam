import { $AbilityEvent } from "@package/it/hurts/sskirillss/relics/api/events/relic/abilities/ability/base";
import { $ICancellableEvent } from "@package/net/neoforged/bus/api";
import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
export * as base from "@package/it/hurts/sskirillss/relics/api/events/relic/abilities/ability/base";

declare module "@package/it/hurts/sskirillss/relics/api/events/relic/abilities/ability" {
    export class $AbilityModeSwitchEvent extends $AbilityEvent implements $ICancellableEvent {
        getFromMode(): string;
        getToMode(): string;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $LivingEntity, arg1: $ItemStack_, arg2: string, arg3: string, arg4: string);
        get fromMode(): string;
        get toMode(): string;
    }
}
