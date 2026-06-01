import { $Level_ } from "@package/net/minecraft/world/level";
import { $IAirCurrent } from "@package/com/dudko/blazinghot/foundation/mixin_interfaces";
import { $BlockPos_, $Vec3i, $Direction_, $Direction } from "@package/net/minecraft/core";
import { $Operation_ } from "@package/com/llamalad7/mixinextras/injector/wrapoperation";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $CallbackInfo } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $LocalFloatRef, $LocalRef } from "@package/com/llamalad7/mixinextras/sugar/ref";
import { $AirCurrentSegmentAccess, $AirCurrentAccess } from "@package/plus/dragons/createdragonsplus/common/kinetics/fan";
import { $List } from "@package/java/util";
import { $FanProcessingType } from "@package/com/simibubi/create/content/kinetics/fan/processing";
import { $AABB, $Vec3_, $Vec3 } from "@package/net/minecraft/world/phys";
export * as processing from "@package/com/simibubi/create/content/kinetics/fan/processing";

declare module "@package/com/simibubi/create/content/kinetics/fan" {
    export class $AirCurrent implements $IAirCurrent, $AirCurrentAccess {
        tick(): void;
        rebuild(): void;
        getSegmentAccessAt(arg0: number): $AirCurrentSegmentAccess;
        wrapOperation$hpk000$sable$transformFlowVector$mixinextras$bridge$38(arg0: $Entity, arg1: $Vec3_, arg2: $Operation_<any>, arg3: $LocalRef<any>, arg4: $LocalFloatRef, arg5: $LocalRef<any>, arg6: $LocalFloatRef): void;
        blazinghot$findAffectedDepots(): void;
        handler$ded000$blazinghot$tickDepots(ci: $CallbackInfo): void;
        handler$hpk000$sable$updateSubLevel(arg0: $CallbackInfo): void;
        getTypeAt(arg0: number): $FanProcessingType;
        redirect$hpk000$sable$reverseProjectAllPositions(arg0: $Entity): $Vec3;
        wrapOperation$hpk000$sable$transformFlowVector(arg0: $Entity, arg1: $Vec3_, arg2: $Operation_<any>, arg3: $Vec3i, arg4: number, arg5: $Vec3_, arg6: number): void;
        redirect$hpk000$sable$reverseProjectEntityBB(arg0: $Entity): $AABB;
        findEntities(): void;
        blazinghot$clearCastingHandlers(): void;
        static isPlayerCreativeFlying(arg0: $Entity): boolean;
        tickAffectedHandlers(): void;
        findAffectedHandlers(): void;
        static getFlowLimit(arg0: $Level_, arg1: $BlockPos_, arg2: number, arg3: $Direction_): number;
        bounds: $AABB;
        maxDistance: number;
        source: $IAirCurrentSource;
        pushing: boolean;
        segments: $List<$AirCurrent$AirCurrentSegment>;
        direction: $Direction;
        constructor(arg0: $IAirCurrentSource);
    }
}
