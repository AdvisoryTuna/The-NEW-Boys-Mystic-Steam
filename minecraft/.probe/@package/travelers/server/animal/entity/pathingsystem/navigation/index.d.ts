import { $SmartAnimalBase } from "@package/travelers/server/animal/entity";
import { $Level_ } from "@package/net/minecraft/world/level";
import { $TravelersNodeEvaluator } from "@package/travelers/server/animal/entity/pathingsystem/node";
import { $BlockPos_ } from "@package/net/minecraft/core";
import { $Stream } from "@package/java/util/stream";
import { $TravelersPath } from "@package/travelers/server/animal/entity/pathingsystem";
import { $CompletableFuture } from "@package/java/util/concurrent";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $Set_ } from "@package/java/util";

declare module "@package/travelers/server/animal/entity/pathingsystem/navigation" {
    export class $TravelersPathNavigation {
        stop(): void;
        isDone(): boolean;
        isFrozen(): boolean;
        getPath(): $TravelersPath;
        isInProgress(): boolean;
        getNodeEvaluator(): $TravelersNodeEvaluator;
        tick(): void;
        setMaxVisitedNodesMultiplier(arg0: number): void;
        moveTo(arg0: $TravelersPath): void;
        moveTo(arg0: number, arg1: number, arg2: number, arg3: number): $CompletableFuture<$TravelersPath>;
        moveTo(arg0: $Entity): $CompletableFuture<$TravelersPath>;
        moveTo(arg0: number, arg1: number, arg2: number): $CompletableFuture<$TravelersPath>;
        shouldRecomputePathAsync(arg0: $BlockPos_): $CompletableFuture<boolean>;
        recomputePath(arg0: boolean): void;
        recomputePath(): void;
        shouldRecomputePath(arg0: $BlockPos_): boolean;
        setFrozen(arg0: boolean): void;
        setCanFloat(arg0: boolean): void;
        isStableDestination(arg0: $BlockPos_): boolean;
        isStuck(): boolean;
        createPath(arg0: $Set_<$BlockPos_>, arg1: number): $CompletableFuture<$TravelersPath>;
        createPath(arg0: $BlockPos_, arg1: number): $CompletableFuture<$TravelersPath>;
        createPath(arg0: $Entity, arg1: number): $CompletableFuture<$TravelersPath>;
        createPath(arg0: $BlockPos_, arg1: number, arg2: number): $CompletableFuture<$TravelersPath>;
        createPath(arg0: number, arg1: number, arg2: number, arg3: number): $CompletableFuture<$TravelersPath>;
        createPath(arg0: $Stream<$BlockPos_>, arg1: number): $CompletableFuture<$TravelersPath>;
        canFloat(): boolean;
        isLookingForPath(): boolean;
        constructor(arg0: $SmartAnimalBase, arg1: $Level_);
        get done(): boolean;
        get path(): $TravelersPath;
        get inProgress(): boolean;
        get nodeEvaluator(): $TravelersNodeEvaluator;
        set maxVisitedNodesMultiplier(value: number);
        get stuck(): boolean;
        get lookingForPath(): boolean;
    }
}
