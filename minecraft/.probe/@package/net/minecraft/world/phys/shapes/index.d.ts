import { $Item_, $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $FluidState } from "@package/net/minecraft/world/level/material";
import { $VoxelShapeAccessor as $VoxelShapeAccessor$2 } from "@package/com/copycatsplus/copycats/mixin/copycat";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $VoxelShapeAccessor } from "@package/team/creative/creativecore/mixin";
import { $CallbackInfo, $CallbackInfoReturnable } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $FastVoxelShapeIterable } from "@package/dev/ryanhcode/sable/mixinterface/voxel_shape_iteration";
import { $Iterator, $List, $SequencedCollection, $BitSet } from "@package/java/util";
import { $VoxelShapeAccessor as $VoxelShapeAccessor$1 } from "@package/fuzs/diagonalblocks/mixin/accessor";
import { $Predicate_ } from "@package/java/util/function";
import { $BitSetDiscreteVoxelShapeAccessor as $BitSetDiscreteVoxelShapeAccessor$1, $ArrayVoxelShapeInvoker } from "@package/net/caffeinemc/mods/lithium/mixin/minimal_nonvanilla/collisions/empty_space";
import { $Direction$Axis_, $BlockPos_, $Direction_, $AxisCycle_, $Direction$Axis, $Direction } from "@package/net/minecraft/core";
import { $OffsetVoxelShapeCache } from "@package/net/caffeinemc/mods/lithium/common/shapes";
import { $SubShapeAccess, $DiscreteVSAccess, $VoxelShapeAccess, $BitSetDVSAccess, $ArrayVSAccess, $SliceShapeAccess } from "@package/malte0811/ferritecore/mixin/accessors";
import { $AbstractDoubleList, $DoubleList } from "@package/it/unimi/dsi/fastutil/doubles";
import { $Iterable_, $Object } from "@package/java/lang";
import { $DiscreteVoxelShapeAccessor, $BitSetDiscreteVoxelShapeAccessor } from "@package/dev/ryanhcode/sable/mixin/voxel_shape_iteration";
import { $AABB_, $Vec3, $AABB, $Vec3_, $BlockHitResult } from "@package/net/minecraft/world/phys";

declare module "@package/net/minecraft/world/phys/shapes" {
    export class $ArrayVoxelShape extends $VoxelShape implements $ArrayVoxelShapeInvoker, $VoxelShapeAccess, $ArrayVSAccess {
        static init$lithium_$md$7c0e7e$0(arg0: $DiscreteVoxelShape, arg1: $DoubleList, arg2: $DoubleList, arg3: $DoubleList): $ArrayVoxelShape;
        getYPoints(): $DoubleList;
        getXPoints(): $DoubleList;
        setXPoints(arg0: $DoubleList): void;
        setYPoints(arg0: $DoubleList): void;
        getZPoints(): $DoubleList;
        setZPoints(arg0: $DoubleList): void;
        shape: $DiscreteVoxelShape;
        constructor(arg0: $DiscreteVoxelShape, arg1: number[], arg2: number[], arg3: number[]);
        constructor(arg0: $DiscreteVoxelShape, arg1: $DoubleList, arg2: $DoubleList, arg3: $DoubleList);
    }
    export class $BitSetDiscreteVoxelShape extends $DiscreteVoxelShape implements $BitSetDiscreteVoxelShapeAccessor$1, $DiscreteVoxelShapeAccessor, $BitSetDiscreteVoxelShapeAccessor, $DiscreteVSAccess, $BitSetDVSAccess {
        static join(arg0: $DiscreteVoxelShape, arg1: $DiscreteVoxelShape, arg2: $IndexMerger, arg3: $IndexMerger, arg4: $IndexMerger, arg5: $BooleanOp_): $BitSetDiscreteVoxelShape;
        getIndex(arg0: number, arg1: number, arg2: number): number;
        static forAllBoxes(arg0: $DiscreteVoxelShape, arg1: $DiscreteVoxelShape$IntLineConsumer_, arg2: boolean): void;
        static withFilledBounds(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number): $BitSetDiscreteVoxelShape;
        isInterior(arg0: number, arg1: number, arg2: number): boolean;
        invokeIsXZRectangleFull(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): boolean;
        invokeIsZStripFull(arg0: number, arg1: number, arg2: number, arg3: number): boolean;
        invokeClearZStrip(arg0: number, arg1: number, arg2: number, arg3: number): void;
        getZMin(): number;
        getStorage(): $BitSet;
        getXMin(): number;
        getYMin(): number;
        getYMax(): number;
        getZMax(): number;
        getXMax(): number;
        zSize: number;
        ySize: number;
        xSize: number;
        constructor(arg0: $DiscreteVoxelShape);
        constructor(arg0: number, arg1: number, arg2: number);
        get ZMin(): number;
        get storage(): $BitSet;
        get XMin(): number;
        get YMin(): number;
        get YMax(): number;
        get ZMax(): number;
        get XMax(): number;
    }
    export class $SubShape extends $DiscreteVoxelShape implements $DiscreteVSAccess, $SubShapeAccess {
        getParent(): $DiscreteVoxelShape;
        getStartZ(): number;
        getEndZ(): number;
        getEndX(): number;
        getEndY(): number;
        getStartX(): number;
        getStartY(): number;
        zSize: number;
        ySize: number;
        xSize: number;
        constructor(arg0: $DiscreteVoxelShape, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number);
        get parent(): $DiscreteVoxelShape;
        get startZ(): number;
        get endZ(): number;
        get endX(): number;
        get endY(): number;
        get startX(): number;
        get startY(): number;
    }
    export class $EntityCollisionContext implements $CollisionContext {
        getEntity(): $Entity;
        canStandOnFluid(arg0: $FluidState, arg1: $FluidState): boolean;
        isDescending(): boolean;
        isHoldingItem(arg0: $Item_): boolean;
        isAbove(arg0: $VoxelShape, arg1: $BlockPos_, arg2: boolean): boolean;
        handler$cpc000$lithium$isHolding(arg0: $Item_, arg1: $CallbackInfoReturnable<any>): void;
        handler$cpc000$lithium$canWalkOnFluid(arg0: $FluidState, arg1: $FluidState, arg2: $CallbackInfoReturnable<any>): void;
        getHeldItem(): $ItemStack;
        static EMPTY: $CollisionContext;
        constructor(arg0: boolean, arg1: number, arg2: $ItemStack_, arg3: $Predicate_<$FluidState>, arg4: $Entity);
        /**
         * @deprecated
         */
        constructor(arg0: $Entity);
        get entity(): $Entity;
        get descending(): boolean;
        get heldItem(): $ItemStack;
    }
    export class $Shapes {
        static join(arg0: $VoxelShape, arg1: $VoxelShape, arg2: $BooleanOp_): $VoxelShape;
        static empty(): $VoxelShape;
        static create(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): $VoxelShape;
        static create(arg0: $AABB_): $VoxelShape;
        static box(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): $VoxelShape;
        static block(): $VoxelShape;
        static collide(arg0: $Direction$Axis_, arg1: $AABB_, arg2: $Iterable_<$VoxelShape>, arg3: number): number;
        static or(arg0: $VoxelShape, arg1: $VoxelShape): $VoxelShape;
        static or(arg0: $VoxelShape, ...arg1: $VoxelShape[]): $VoxelShape;
        static getFaceShape(arg0: $VoxelShape, arg1: $Direction_): $VoxelShape;
        static joinUnoptimized(arg0: $VoxelShape, arg1: $VoxelShape, arg2: $BooleanOp_): $VoxelShape;
        static joinIsNotEmpty(arg0: $VoxelShape, arg1: $VoxelShape, arg2: $BooleanOp_): boolean;
        static createIndexMerger(arg0: number, arg1: $DoubleList, arg2: $DoubleList, arg3: boolean, arg4: boolean): $IndexMerger;
        static faceShapeOccludes(arg0: $VoxelShape, arg1: $VoxelShape): boolean;
        static blockOccudes(arg0: $VoxelShape, arg1: $VoxelShape, arg2: $Direction_): boolean;
        static mergedFaceOccludes(arg0: $VoxelShape, arg1: $VoxelShape, arg2: $Direction_): boolean;
        static lcm(arg0: number, arg1: number): number;
        static findBits(arg0: number, arg1: number): number;
        static INFINITY: $VoxelShape;
        static BIG_EPSILON: number;
        static EPSILON: number;
        constructor();
    }
    export class $CollisionContext {
        static of(arg0: $Entity): $CollisionContext;
        static empty(): $CollisionContext;
    }
    export interface $CollisionContext {
        canStandOnFluid(arg0: $FluidState, arg1: $FluidState): boolean;
        isDescending(): boolean;
        isHoldingItem(arg0: $Item_): boolean;
        isAbove(arg0: $VoxelShape, arg1: $BlockPos_, arg2: boolean): boolean;
        get descending(): boolean;
    }
    export class $VoxelShape implements $OffsetVoxelShapeCache, $VoxelShapeAccessor$1, $VoxelShapeAccessor$2, $FastVoxelShapeIterable, $VoxelShapeAccessor, $VoxelShapeAccess {
        get(arg0: $Direction$Axis_, arg1: number): number;
        min(arg0: $Direction$Axis_): number;
        min(arg0: $Direction$Axis_, arg1: number, arg2: number): number;
        max(arg0: $Direction$Axis_, arg1: number, arg2: number): number;
        max(arg0: $Direction$Axis_): number;
        isEmpty(): boolean;
        bounds(): $AABB;
        optimize(): $VoxelShape;
        collide(arg0: $Direction$Axis_, arg1: $AABB_, arg2: number): number;
        move(arg0: number, arg1: number, arg2: number): $VoxelShape;
        clip(arg0: $Vec3_, arg1: $Vec3_, arg2: $BlockPos_): $BlockHitResult;
        forAllBoxes(arg0: $Shapes$DoubleLineConsumer_): void;
        getFaceShape(arg0: $Direction_): $VoxelShape;
        lithium$getOffsetSimplifiedShape(arg0: number, arg1: $Direction_): $VoxelShape;
        toAabbs(): $List<$AABB>;
        closestPointTo(arg0: $Vec3_): ($Vec3) | undefined;
        getCoords(arg0: $Direction$Axis_): $DoubleList;
        forAllEdges(arg0: $Shapes$DoubleLineConsumer_): void;
        singleEncompassing(): $VoxelShape;
        lithium$setShape(arg0: number, arg1: $Direction_, arg2: $VoxelShape): void;
        sable$allBoxes(): $Iterator<any>;
        collideX(arg0: $AxisCycle_, arg1: $AABB_, arg2: number): number;
        findIndex(arg0: $Direction$Axis_, arg1: number): number;
        getShape(): $DiscreteVoxelShape;
        diagonalfences$setShape(arg0: $DiscreteVoxelShape): void;
        copycats$callGetCoords(arg0: $Direction$Axis_): $DoubleList;
        diagonalfences$getShape(): $DiscreteVoxelShape;
        diagonalfences$callGetCoords(arg0: $Direction$Axis_): $DoubleList;
        copycats$getShape(): $DiscreteVoxelShape;
        copycats$setShape(arg0: $DiscreteVoxelShape): void;
        setFaces(arg0: $VoxelShape[]): void;
        setShape(arg0: $DiscreteVoxelShape): void;
        getFaces(): $VoxelShape[];
        shape: $DiscreteVoxelShape;
        constructor(arg0: $DiscreteVoxelShape);
        get empty(): boolean;
    }
    export class $CubePointRange extends $AbstractDoubleList {
        handler$cpe000$lithium$initScale(arg0: number, arg1: $CallbackInfo): void;
        /**
         * @deprecated
         */
        remove(arg0: $Object): boolean;
        get(arg0: number): number;
        peek(arg0: number): number;
        pop(): number;
        reversed(): $SequencedCollection<number>;
        constructor(arg0: number);
    }
    export class $DiscreteVoxelShape$IntLineConsumer {
    }
    export interface $DiscreteVoxelShape$IntLineConsumer {
        consume(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
    }
    /**
     * Values that may be interpreted as {@link $DiscreteVoxelShape$IntLineConsumer}.
     */
    export type $DiscreteVoxelShape$IntLineConsumer_ = ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => void);
    export class $BooleanOp {
        static SAME: $BooleanOp;
        static OR: $BooleanOp;
        static TRUE: $BooleanOp;
        static NOT_AND: $BooleanOp;
        static ONLY_SECOND: $BooleanOp;
        static FIRST: $BooleanOp;
        static CAUSED_BY: $BooleanOp;
        static NOT_SAME: $BooleanOp;
        static NOT_OR: $BooleanOp;
        static AND: $BooleanOp;
        static FALSE: $BooleanOp;
        static SECOND: $BooleanOp;
        static CAUSES: $BooleanOp;
        static ONLY_FIRST: $BooleanOp;
        static NOT_FIRST: $BooleanOp;
        static NOT_SECOND: $BooleanOp;
    }
    export interface $BooleanOp {
        apply(arg0: boolean, arg1: boolean): boolean;
    }
    /**
     * Values that may be interpreted as {@link $BooleanOp}.
     */
    export type $BooleanOp_ = ((arg0: boolean, arg1: boolean) => boolean);
    export class $IndirectMerger implements $IndexMerger {
        size(): number;
        getList(): $DoubleList;
        forMergedIndexes(arg0: $IndexMerger$IndexConsumer_): boolean;
        constructor(arg0: $DoubleList, arg1: $DoubleList, arg2: boolean, arg3: boolean);
        get list(): $DoubleList;
    }
    export class $DiscreteVoxelShape$IntFaceConsumer {
    }
    export interface $DiscreteVoxelShape$IntFaceConsumer {
        consume(arg0: $Direction_, arg1: number, arg2: number, arg3: number): void;
    }
    /**
     * Values that may be interpreted as {@link $DiscreteVoxelShape$IntFaceConsumer}.
     */
    export type $DiscreteVoxelShape$IntFaceConsumer_ = ((arg0: $Direction, arg1: number, arg2: number, arg3: number) => void);
    export class $CubeVoxelShape extends $VoxelShape {
        shape: $DiscreteVoxelShape;
        constructor(arg0: $DiscreteVoxelShape);
    }
    export class $NonOverlappingMerger extends $AbstractDoubleList implements $IndexMerger {
        getList(): $DoubleList;
        forMergedIndexes(arg0: $IndexMerger$IndexConsumer_): boolean;
        /**
         * @deprecated
         */
        remove(arg0: $Object): boolean;
        get(arg0: number): number;
        peek(arg0: number): number;
        pop(): number;
        reversed(): $SequencedCollection<number>;
        constructor(arg0: $DoubleList, arg1: $DoubleList, arg2: boolean);
        get list(): $DoubleList;
    }
    export class $DiscreteVoxelShape implements $DiscreteVoxelShapeAccessor, $DiscreteVSAccess {
        getSize(arg0: $Direction$Axis_): number;
        isEmpty(): boolean;
        fill(arg0: number, arg1: number, arg2: number): void;
        isFull(arg0: number, arg1: number, arg2: number): boolean;
        isFull(arg0: $AxisCycle_, arg1: number, arg2: number, arg3: number): boolean;
        forAllBoxes(arg0: $DiscreteVoxelShape$IntLineConsumer_, arg1: boolean): void;
        forAllEdges(arg0: $DiscreteVoxelShape$IntLineConsumer_, arg1: boolean): void;
        forAllFaces(arg0: $DiscreteVoxelShape$IntFaceConsumer_): void;
        lastFull(arg0: $Direction$Axis_): number;
        lastFull(arg0: $Direction$Axis_, arg1: number, arg2: number): number;
        firstFull(arg0: $Direction$Axis_): number;
        firstFull(arg0: $Direction$Axis_, arg1: number, arg2: number): number;
        isFullWide(arg0: $AxisCycle_, arg1: number, arg2: number, arg3: number): boolean;
        isFullWide(arg0: number, arg1: number, arg2: number): boolean;
        getZSize(): number;
        getYSize(): number;
        getXSize(): number;
        zSize: number;
        ySize: number;
        xSize: number;
        constructor(arg0: number, arg1: number, arg2: number);
        get empty(): boolean;
        get ZSize(): number;
        get YSize(): number;
        get XSize(): number;
    }
    export class $OffsetDoubleList extends $AbstractDoubleList {
        /**
         * @deprecated
         */
        remove(arg0: $Object): boolean;
        get(arg0: number): number;
        peek(arg0: number): number;
        pop(): number;
        reversed(): $SequencedCollection<number>;
        constructor(arg0: $DoubleList, arg1: number);
    }
    export class $IndexMerger$IndexConsumer {
    }
    export interface $IndexMerger$IndexConsumer {
        merge(arg0: number, arg1: number, arg2: number): boolean;
    }
    /**
     * Values that may be interpreted as {@link $IndexMerger$IndexConsumer}.
     */
    export type $IndexMerger$IndexConsumer_ = ((arg0: number, arg1: number, arg2: number) => boolean);
    export class $IdenticalMerger implements $IndexMerger {
        size(): number;
        getList(): $DoubleList;
        forMergedIndexes(arg0: $IndexMerger$IndexConsumer_): boolean;
        constructor(arg0: $DoubleList);
        get list(): $DoubleList;
    }
    export class $DiscreteCubeMerger implements $IndexMerger {
        size(): number;
        getList(): $DoubleList;
        forMergedIndexes(arg0: $IndexMerger$IndexConsumer_): boolean;
        constructor(arg0: number, arg1: number);
        get list(): $DoubleList;
    }
    export class $IndexMerger {
    }
    export interface $IndexMerger {
        size(): number;
        getList(): $DoubleList;
        forMergedIndexes(arg0: $IndexMerger$IndexConsumer_): boolean;
        get list(): $DoubleList;
    }
    export class $SliceShape extends $VoxelShape implements $SliceShapeAccess, $VoxelShapeAccess {
        getDelegate(): $VoxelShape;
        getAxis(): $Direction$Axis;
        shape: $DiscreteVoxelShape;
        constructor(arg0: $VoxelShape, arg1: $Direction$Axis_, arg2: number);
        get delegate(): $VoxelShape;
        get axis(): $Direction$Axis;
    }
    export class $Shapes$DoubleLineConsumer {
    }
    export interface $Shapes$DoubleLineConsumer {
        consume(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
    }
    /**
     * Values that may be interpreted as {@link $Shapes$DoubleLineConsumer}.
     */
    export type $Shapes$DoubleLineConsumer_ = ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => void);
}
