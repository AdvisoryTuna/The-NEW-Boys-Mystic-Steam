import { $ShufflingList$WeightedEntry, $ShufflingList, $BehaviorControl } from "@package/net/minecraft/world/entity/ai/behavior";
import { $List_, $List } from "@package/java/util";
import { $Villager } from "@package/net/minecraft/world/entity/npc";

declare module "@package/net/hecco/bountifulfares/mixin/gameplay" {
    export class $ShufflingListAccessor {
    }
    export interface $ShufflingListAccessor {
        getEntries(): $List<$ShufflingList$WeightedEntry<$BehaviorControl<$Villager>>>;
        get entries(): $List<$ShufflingList$WeightedEntry<$BehaviorControl<$Villager>>>;
    }
    /**
     * Values that may be interpreted as {@link $ShufflingListAccessor}.
     */
    export type $ShufflingListAccessor_ = (() => $List_<$ShufflingList$WeightedEntry<$BehaviorControl<$Villager>>>);
    export class $RunOneAccessor {
    }
    export interface $RunOneAccessor {
        getBehaviors(): $ShufflingList<$BehaviorControl<$Villager>>;
        get behaviors(): $ShufflingList<$BehaviorControl<$Villager>>;
    }
    /**
     * Values that may be interpreted as {@link $RunOneAccessor}.
     */
    export type $RunOneAccessor_ = (() => $ShufflingList<$BehaviorControl<$Villager>>);
}
