import { $NonNullList } from "@package/net/minecraft/core";
import { $ItemStack } from "@package/net/minecraft/world/item";

declare module "@package/it/hurts/shatterbyte/reliquified_artifacts/mixin/accessor" {
    export class $CampfireBlockEntityAccessor {
    }
    export interface $CampfireBlockEntityAccessor {
        reliquified_artifacts$getItems(): $NonNullList<$ItemStack>;
        reliquified_artifacts$getCookingTime(): number[];
        reliquified_artifacts$getCookingProgress(): number[];
    }
}
