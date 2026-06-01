import { $ChunkPos, $Level_ } from "@package/net/minecraft/world/level";
import { $BlockPos, $BlockPos_ } from "@package/net/minecraft/core";
import { $WorldBorderExtension } from "@package/dev/ryanhcode/sable/mixinterface/world_border";
import { $Operation_ } from "@package/com/llamalad7/mixinextras/injector/wrapoperation";
import { $DynamicLike } from "@package/com/mojang/serialization";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $CallbackInfoReturnable } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $VoxelShape } from "@package/net/minecraft/world/phys/shapes";
import { $Enum } from "@package/java/lang";
import { $List } from "@package/java/util";
import { $Vec3_, $AABB_ } from "@package/net/minecraft/world/phys";

declare module "@package/net/minecraft/world/level/border" {
    export class $BorderChangeListener$DelegateBorderChangeListener implements $BorderChangeListener {
        onBorderSetWarningBlocks(arg0: $WorldBorder, arg1: number): void;
        onBorderSetDamageSafeZOne(arg0: $WorldBorder, arg1: number): void;
        onBorderSetDamagePerBlock(arg0: $WorldBorder, arg1: number): void;
        onBorderSetWarningTime(arg0: $WorldBorder, arg1: number): void;
        onBorderSizeLerping(arg0: $WorldBorder, arg1: number, arg2: number, arg3: number): void;
        onBorderSizeSet(arg0: $WorldBorder, arg1: number): void;
        onBorderCenterSet(arg0: $WorldBorder, arg1: number, arg2: number): void;
        constructor(arg0: $WorldBorder);
    }
    export class $WorldBorder$MovingBorderExtent implements $WorldBorder$BorderExtent {
    }
    export class $BorderStatus extends $Enum<$BorderStatus> {
        static values(): $BorderStatus[];
        static valueOf(arg0: string): $BorderStatus;
        getColor(): number;
        static GROWING: $BorderStatus;
        static SHRINKING: $BorderStatus;
        static STATIONARY: $BorderStatus;
        get color(): number;
    }
    /**
     * Values that may be interpreted as {@link $BorderStatus}.
     */
    export type $BorderStatus_ = "growing" | "shrinking" | "stationary";
    export class $BorderChangeListener {
    }
    export interface $BorderChangeListener {
        onBorderSetWarningBlocks(arg0: $WorldBorder, arg1: number): void;
        onBorderSetDamageSafeZOne(arg0: $WorldBorder, arg1: number): void;
        onBorderSetDamagePerBlock(arg0: $WorldBorder, arg1: number): void;
        onBorderSetWarningTime(arg0: $WorldBorder, arg1: number): void;
        onBorderSizeLerping(arg0: $WorldBorder, arg1: number, arg2: number, arg3: number): void;
        onBorderSizeSet(arg0: $WorldBorder, arg1: number): void;
        onBorderCenterSet(arg0: $WorldBorder, arg1: number, arg2: number): void;
    }
    export class $WorldBorder$StaticBorderExtent implements $WorldBorder$BorderExtent {
    }
    export class $WorldBorder$Settings {
        getSize(): number;
        write(arg0: $CompoundTag_): void;
        static read(arg0: $DynamicLike<never>, arg1: $WorldBorder$Settings): $WorldBorder$Settings;
        getSafeZone(): number;
        getSizeLerpTime(): number;
        getSizeLerpTarget(): number;
        getWarningTime(): number;
        getWarningBlocks(): number;
        getCenterX(): number;
        getCenterZ(): number;
        getDamagePerBlock(): number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number);
        constructor(arg0: $WorldBorder);
        get size(): number;
        get safeZone(): number;
        get sizeLerpTime(): number;
        get sizeLerpTarget(): number;
        get warningTime(): number;
        get warningBlocks(): number;
        get centerX(): number;
        get centerZ(): number;
        get damagePerBlock(): number;
    }
    export class $WorldBorder$BorderExtent {
    }
    export interface $WorldBorder$BorderExtent {
        getSize(): number;
        update(): $WorldBorder$BorderExtent;
        getMinX(): number;
        getStatus(): $BorderStatus;
        getLerpRemainingTime(): number;
        onAbsoluteMaxSizeChange(): void;
        getCollisionShape(): $VoxelShape;
        getLerpSpeed(): number;
        onCenterChange(): void;
        getLerpTarget(): number;
        getMinZ(): number;
        getMaxX(): number;
        getMaxZ(): number;
        get size(): number;
        get minX(): number;
        get status(): $BorderStatus;
        get lerpRemainingTime(): number;
        get collisionShape(): $VoxelShape;
        get lerpSpeed(): number;
        get lerpTarget(): number;
        get minZ(): number;
        get maxX(): number;
        get maxZ(): number;
    }
    export class $WorldBorder implements $WorldBorderExtension {
        getSize(): number;
        setSize(arg0: number): void;
        getMinX(): number;
        getStatus(): $BorderStatus;
        addListener(arg0: $BorderChangeListener): void;
        removeListener(arg0: $BorderChangeListener): void;
        getListeners(): $List<$BorderChangeListener>;
        getDistanceToBorder(arg0: $Entity): number;
        getDistanceToBorder(arg0: number, arg1: number): number;
        tick(): void;
        getLerpRemainingTime(): number;
        clampToBounds(arg0: $Vec3_): $BlockPos;
        clampToBounds(arg0: number, arg1: number, arg2: number): $BlockPos;
        clampToBounds(arg0: $BlockPos_): $BlockPos;
        handler$hme000$sable$isInsideCloseToBorder(arg0: $Entity, arg1: $AABB_, arg2: $CallbackInfoReturnable<any>): void;
        handler$hme000$sable$isWithinBounds(arg0: number, arg1: number, arg2: number, arg3: $CallbackInfoReturnable<any>): void;
        setAbsoluteMaxSize(arg0: number): void;
        isInsideCloseToBorder(arg0: $Entity, arg1: $AABB_): boolean;
        getCollisionShape(): $VoxelShape;
        applySettings(arg0: $WorldBorder$Settings): void;
        getAbsoluteMaxSize(): number;
        getLerpSpeed(): number;
        setDamageSafeZone(arg0: number): void;
        setWarningTime(arg0: number): void;
        getLerpTarget(): number;
        lerpSizeBetween(arg0: number, arg1: number, arg2: number): void;
        setDamagePerBlock(arg0: number): void;
        getWarningTime(): number;
        getWarningBlocks(): number;
        setWarningBlocks(arg0: number): void;
        createSettings(): $WorldBorder$Settings;
        isWithinBounds(arg0: number, arg1: number): boolean;
        isWithinBounds(arg0: $ChunkPos): boolean;
        isWithinBounds(arg0: number, arg1: number, arg2: number): boolean;
        isWithinBounds(arg0: $Vec3_): boolean;
        isWithinBounds(arg0: $BlockPos_): boolean;
        isWithinBounds(arg0: $AABB_): boolean;
        getCenterX(): number;
        getCenterZ(): number;
        getDamageSafeZone(): number;
        getDamagePerBlock(): number;
        sable$setLevel(arg0: $Level_): void;
        setCenter(arg0: number, arg1: number): void;
        getMinZ(): number;
        getMaxX(): number;
        getMaxZ(): number;
        wrapOperation$daj000$lithium$getUpdatedArea(arg0: $WorldBorder$BorderExtent, arg1: $Operation_<any>): $WorldBorder$BorderExtent;
        absoluteMaxSize: number;
        static DEFAULT_SETTINGS: $WorldBorder$Settings;
        static MAX_SIZE: number;
        static MAX_CENTER_COORDINATE: number;
        constructor();
        get minX(): number;
        get status(): $BorderStatus;
        get listeners(): $List<$BorderChangeListener>;
        get lerpRemainingTime(): number;
        get collisionShape(): $VoxelShape;
        get lerpSpeed(): number;
        get lerpTarget(): number;
        get centerX(): number;
        get centerZ(): number;
        get minZ(): number;
        get maxX(): number;
        get maxZ(): number;
    }
}
