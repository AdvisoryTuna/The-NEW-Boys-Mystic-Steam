import { $SmartAnimalBase } from "@package/travelers/server/animal/entity";
import { $PathNavigationRegion } from "@package/net/minecraft/world/level";
import { $Int2ObjectMap } from "@package/it/unimi/dsi/fastutil/ints";
import { $BlockPos_ } from "@package/net/minecraft/core";
import { $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $Mob } from "@package/net/minecraft/world/entity";
import { $TravelersPathfindingContext, $TravelersTarget, $TravelersNode, $TravelersPathType } from "@package/travelers/server/animal/entity/pathingsystem/node/obj";
export * as obj from "@package/travelers/server/animal/entity/pathingsystem/node/obj";

declare module "@package/travelers/server/animal/entity/pathingsystem/node" {
    export class $TravelersNodeEvaluator {
        done(): void;
        getContext(): $TravelersPathfindingContext;
        copy(): $TravelersNodeEvaluator;
        prepare(arg0: $PathNavigationRegion, arg1: $SmartAnimalBase): void;
        getTarget(arg0: number, arg1: number, arg2: number): $TravelersTarget;
        setEntityHeight(arg0: number): void;
        setEntityDepth(arg0: number): void;
        getEntityWidth(): number;
        getEntityHeight(): number;
        getEntityDepth(): number;
        setEntityWidth(arg0: number): void;
        getNodes(): $Int2ObjectMap<$TravelersNode>;
        getNeighbors(arg0: $TravelersNode[], arg1: $TravelersNode): number;
        setContext(arg0: $TravelersPathfindingContext): void;
        getStart(): $TravelersNode;
        markDirty(arg0: $BlockPos_): void;
        static isBurningBlock(arg0: $BlockState_): boolean;
        setCanOpenDoors(arg0: boolean): void;
        setCanPassDoors(arg0: boolean): void;
        setCanFloat(arg0: boolean): void;
        setCanWalkOverFences(arg0: boolean): void;
        getPathType(arg0: $TravelersPathfindingContext, arg1: number, arg2: number, arg3: number): $TravelersPathType;
        getPathType(arg0: $Mob, arg1: $BlockPos_): $TravelersPathType;
        isCanFloat(): boolean;
        getMob(): $SmartAnimalBase;
        setMob(arg0: $SmartAnimalBase): void;
        isCanWalkOverFences(): boolean;
        isCanPassDoors(): boolean;
        isCanOpenDoors(): boolean;
        getPathTypeOfMob(arg0: $TravelersPathfindingContext, arg1: number, arg2: number, arg3: number, arg4: $SmartAnimalBase): $TravelersPathType;
        constructor();
        get nodes(): $Int2ObjectMap<$TravelersNode>;
        get start(): $TravelersNode;
    }
}
