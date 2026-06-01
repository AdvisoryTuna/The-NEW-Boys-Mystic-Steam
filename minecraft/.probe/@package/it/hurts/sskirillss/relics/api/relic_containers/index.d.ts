import { $Function } from "@package/java/util/function";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { RegistryTypes, RegistryMarked } from "@special/types";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $List } from "@package/java/util";
import { $Record } from "@package/java/lang";

declare module "@package/it/hurts/sskirillss/relics/api/relic_containers" {
    export class $RelicContainer {
        gatherRelics(): $Function<$LivingEntity, $List<$ItemStack>>;
        gatherAbilityReferences(): $Function<$Player, $List<$AbilityReference>>;
        gatherRelicReferences(): $Function<$Player, $List<$RelicStackReference>>;
        constructor();
    }
    /**
     * Values that may be interpreted as {@link $RelicContainer}.
     */
    export type $RelicContainer_ = RegistryTypes.RelicsRelicContainers;
    export class $RelicStackReference {
    }
    export interface $RelicStackReference {
        getStack(arg0: $Player): $ItemStack;
    }
    /**
     * Values that may be interpreted as {@link $RelicStackReference}.
     */
    export type $RelicStackReference_ = ((arg0: $Player) => $ItemStack_);
    export interface $RelicContainer extends RegistryMarked<RegistryTypes.RelicsRelicContainersTag, RegistryTypes.RelicsRelicContainers> {}
    export class $AbilityReference extends $Record {
        ability(): string;
        stackReference(): $RelicStackReference;
        constructor(ability: string, stackReference: $RelicStackReference_);
    }
    /**
     * Values that may be interpreted as {@link $AbilityReference}.
     */
    export type $AbilityReference_ = { stackReference?: $RelicStackReference_, ability?: string,  } | [stackReference?: $RelicStackReference_, ability?: string, ];
}
