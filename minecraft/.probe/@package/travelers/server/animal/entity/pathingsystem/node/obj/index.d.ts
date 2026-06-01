import { $CollisionGetter } from "@package/net/minecraft/world/level";
import { $PathType_ } from "@package/net/minecraft/world/level/pathfinder";
import { $BlockPos, $BlockPos_, $BlockPos$MutableBlockPos } from "@package/net/minecraft/core";
import { $FriendlyByteBuf } from "@package/net/minecraft/network";
import { $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $Mob } from "@package/net/minecraft/world/entity";
import { $Enum } from "@package/java/lang";
import { $Vec3 } from "@package/net/minecraft/world/phys";

declare module "@package/travelers/server/animal/entity/pathingsystem/node/obj" {
    export class $TravelersNode {
        reset(): void;
        cloneAndMove(arg0: number, arg1: number, arg2: number): $TravelersNode;
        distanceToSqr(arg0: $BlockPos_): number;
        distanceToSqr(arg0: $TravelersNode): number;
        static createHash(arg0: number, arg1: number, arg2: number): number;
        static createFromStream(arg0: $FriendlyByteBuf): $TravelersNode;
        writeToStream(arg0: $FriendlyByteBuf): void;
        distanceTo(arg0: $TravelersNode): number;
        distanceTo(arg0: $BlockPos_): number;
        inOpenSet(): boolean;
        asVec3(): $Vec3;
        distanceManhattan(arg0: $TravelersNode): number;
        distanceManhattan(arg0: $BlockPos_): number;
        asBlockPos(): $BlockPos;
        distanceToXZ(arg0: $TravelersNode): number;
        cameFrom: $TravelersNode;
        f: number;
        g: number;
        x: number;
        h: number;
        y: number;
        closed: boolean;
        z: number;
        walkedDistance: number;
        costMalus: number;
        type: $TravelersPathType;
        hash: number;
        constructor(arg0: number, arg1: number, arg2: number);
        constructor();
    }
    export class $TravelersPathType extends $Enum<$TravelersPathType> {
        static values(): $TravelersPathType[];
        static valueOf(arg0: string): $TravelersPathType;
        static translate(arg0: $PathType_): $TravelersPathType;
        getMalus(): number;
        static LAVA: $TravelersPathType;
        static DANGER_POWDER_SNOW: $TravelersPathType;
        static LEAVES: $TravelersPathType;
        static BLOCKED: $TravelersPathType;
        static WALKABLE: $TravelersPathType;
        static JUMP: $TravelersPathType;
        static TRAPDOOR: $TravelersPathType;
        static CRAWL: $TravelersPathType;
        static BREACH: $TravelersPathType;
        static POWDER_SNOW: $TravelersPathType;
        static DOOR_WOOD_CLOSED: $TravelersPathType;
        static DUCK: $TravelersPathType;
        static DANGER_TRAPDOOR: $TravelersPathType;
        static DANGER_FIRE: $TravelersPathType;
        static DAMAGE_FIRE: $TravelersPathType;
        static WATER: $TravelersPathType;
        static WATER_BORDER: $TravelersPathType;
        static WALKABLE_DOOR: $TravelersPathType;
        static LIGHT: $TravelersPathType;
        static DOOR_IRON_CLOSED: $TravelersPathType;
        static FENCE: $TravelersPathType;
        static OPEN: $TravelersPathType;
        static RAIL: $TravelersPathType;
        static DAMAGE_OTHER: $TravelersPathType;
        static DOOR_OPEN: $TravelersPathType;
        static UNPASSABLE_RAIL: $TravelersPathType;
        static COCOA: $TravelersPathType;
        static DANGER_OTHER: $TravelersPathType;
        static STICKY_HONEY: $TravelersPathType;
        static DAMAGE_CAUTIOUS: $TravelersPathType;
        get malus(): number;
    }
    /**
     * Values that may be interpreted as {@link $TravelersPathType}.
     */
    export type $TravelersPathType_ = "blocked" | "open" | "walkable" | "walkable_door" | "trapdoor" | "powder_snow" | "danger_powder_snow" | "fence" | "lava" | "water" | "water_border" | "rail" | "unpassable_rail" | "danger_fire" | "damage_fire" | "danger_other" | "damage_other" | "door_open" | "door_wood_closed" | "door_iron_closed" | "breach" | "leaves" | "sticky_honey" | "cocoa" | "damage_cautious" | "danger_trapdoor" | "crawl" | "duck" | "jump" | "light";
    export class $TravelersTarget extends $TravelersNode {
        setReached(arg0: boolean): void;
        updateBest(arg0: number, arg1: $TravelersNode): void;
        isReached(): boolean;
        setTargetPos(arg0: $BlockPos_): void;
        getTargetPos(): $BlockPos;
        static createFromStream(arg0: $FriendlyByteBuf): $TravelersTarget;
        getBestNode(): $TravelersNode;
        cameFrom: $TravelersNode;
        f: number;
        g: number;
        x: number;
        h: number;
        y: number;
        closed: boolean;
        z: number;
        walkedDistance: number;
        costMalus: number;
        type: $TravelersPathType;
        hash: number;
        constructor(arg0: number, arg1: number, arg2: number);
        constructor(arg0: $TravelersNode);
        get bestNode(): $TravelersNode;
    }
    export class $TravelersPathfindingContext {
        level(): $CollisionGetter;
        getBlockState(arg0: $BlockPos_): $BlockState;
        getPathTypeFromState(arg0: number, arg1: number, arg2: number): $TravelersPathType;
        mobPosition(): $BlockPos;
        mutablePos: $BlockPos$MutableBlockPos;
        constructor(arg0: $CollisionGetter, arg1: $Mob);
    }
}
