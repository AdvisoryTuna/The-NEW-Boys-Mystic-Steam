import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $Event } from "@package/net/neoforged/bus/api";
import { $LivingEntity } from "@package/net/minecraft/world/entity";

declare module "@package/it/hurts/sskirillss/relics/api/events/relic/base" {
    export class $RelicEvent extends $Event {
        getStack(): $ItemStack;
        setStack(arg0: $ItemStack_): void;
        getBearer(): $LivingEntity;
        setBearer(arg0: $LivingEntity): void;
        constructor(arg0: $LivingEntity, arg1: $ItemStack_);
    }
}
