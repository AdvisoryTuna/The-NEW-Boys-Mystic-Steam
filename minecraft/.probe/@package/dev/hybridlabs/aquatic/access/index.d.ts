import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";

declare module "@package/dev/hybridlabs/aquatic/access" {
    export class $CustomPlayerEntityData {
    }
    export interface $CustomPlayerEntityData {
        hybrid_aquatic$getHurtTime(): number;
        hybrid_aquatic$setHurtTime(arg0: number): void;
    }
    export class $CustomFishingBobberEntityData {
    }
    export interface $CustomFishingBobberEntityData {
        hybrid_aquatic$setLureItem(arg0: $ItemStack_): void;
        hybrid_aquatic$getLureItem(): $ItemStack;
    }
}
