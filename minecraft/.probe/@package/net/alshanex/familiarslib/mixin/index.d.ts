import { $Holder } from "@package/net/minecraft/core";
import { $Attribute } from "@package/net/minecraft/world/entity/ai/attributes";

declare module "@package/net/alshanex/familiarslib/mixin" {
    export class $SchoolTypeAccessor {
    }
    export interface $SchoolTypeAccessor {
        getPowerAttribute(): $Holder<$Attribute>;
        getResistanceAttribute(): $Holder<$Attribute>;
        get powerAttribute(): $Holder<$Attribute>;
        get resistanceAttribute(): $Holder<$Attribute>;
    }
}
