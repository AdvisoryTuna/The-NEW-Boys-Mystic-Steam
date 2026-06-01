import { $Item } from "@package/net/minecraft/world/item";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $EntityType_, $Entity, $SpawnPlacementType_, $SpawnPlacements$SpawnPredicate_ } from "@package/net/minecraft/world/entity";
import { $Map } from "@package/java/util";
import { $Vec3, $Vec3_ } from "@package/net/minecraft/world/phys";
import { $Heightmap$Types_ } from "@package/net/minecraft/world/level/levelgen";
import { $ItemPropertyFunction } from "@package/net/minecraft/client/renderer/item";

declare module "@package/com/github/eterdelta/crittersandcompanions/mixin" {
    export class $SpawnPlacementsAccessor {
        static invokeRegister<T extends $Entity>(arg0: $EntityType_<T>, arg1: $SpawnPlacementType_, arg2: $Heightmap$Types_, arg3: $SpawnPlacements$SpawnPredicate_<T>): void;
    }
    export interface $SpawnPlacementsAccessor {
    }
    export class $EntityAccessor {
    }
    export interface $EntityAccessor {
        invokeGetLeashOffset(): $Vec3;
    }
    /**
     * Values that may be interpreted as {@link $EntityAccessor}.
     */
    export type $EntityAccessor_ = (() => $Vec3_);
    export class $ItemPropertiesAccessor {
        static getPROPERTIES(): $Map<$Item, $Map<$ResourceLocation, $ItemPropertyFunction>>;
        static get PROPERTIES(): $Map<$Item, $Map<$ResourceLocation, $ItemPropertyFunction>>;
    }
    export interface $ItemPropertiesAccessor {
    }
}
