import { $Function_, $Function, $ToIntFunction } from "@package/java/util/function";
import { $NoteBlockInstrument } from "@package/net/minecraft/world/level/block/state/properties";
import { $PushReaction, $MapColor } from "@package/net/minecraft/world/level/material";
import { $BlockBehaviour$StateArgumentPredicate, $BlockBehaviour$OffsetFunction_, $BlockBehaviour$Properties, $BlockState, $BlockBehaviour$OffsetFunction, $BlockBehaviour$StatePredicate } from "@package/net/minecraft/world/level/block/state";
import { $ResourceKey_, $ResourceKey } from "@package/net/minecraft/resources";
import { $EntityType, $LivingEntity } from "@package/net/minecraft/world/entity";
import { $SoundType } from "@package/net/minecraft/world/level/block";
import { $FeatureFlagSet } from "@package/net/minecraft/world/flag";
import { $AttributeSupplier } from "@package/net/minecraft/world/entity/ai/attributes";
import { $Map } from "@package/java/util";
import { $LootTable } from "@package/net/minecraft/world/level/storage/loot";

declare module "@package/net/fabricmc/fabric/mixin/object/builder" {
    export class $DefaultAttributeRegistryAccessor {
        static getRegistry(): $Map<$EntityType<$LivingEntity>, $AttributeSupplier>;
        static get registry(): $Map<$EntityType<$LivingEntity>, $AttributeSupplier>;
    }
    export interface $DefaultAttributeRegistryAccessor {
    }
    export class $AbstractBlockSettingsAccessor {
    }
    export interface $AbstractBlockSettingsAccessor {
        getDestroyTime(): number;
        getLuminance(): $ToIntFunction<$BlockState>;
        getFriction(): number;
        getLiquid(): boolean;
        getExplosionResistance(): number;
        getIsRedstoneConductor(): $BlockBehaviour$StatePredicate;
        getSpawnTerrainParticles(): boolean;
        getEmissiveRendering(): $BlockBehaviour$StatePredicate;
        getIsRandomlyTicking(): boolean;
        setRequiredFeatures(arg0: $FeatureFlagSet): void;
        getRequiredFeatures(): $FeatureFlagSet;
        setIsRandomlyTicking(arg0: boolean): void;
        setSpawnTerrainParticles(arg0: boolean): void;
        getMapColor(): $Function<$BlockState, $MapColor>;
        getHasCollision(): boolean;
        getSpeedFactor(): number;
        getJumpFactor(): number;
        isRequiresCorrectToolForDrops(): boolean;
        setRequiresCorrectToolForDrops(arg0: boolean): void;
        getDrops(): $ResourceKey<$LootTable>;
        getSoundType(): $SoundType;
        setHasCollision(arg0: boolean): void;
        setOffsetFunction(arg0: $BlockBehaviour$OffsetFunction_): void;
        setForceSolidOff(arg0: boolean): void;
        setForceSolidOn(arg0: boolean): void;
        getIgnitedByLava(): boolean;
        setMapColor(arg0: $Function_<$BlockState, $MapColor>): void;
        setIgnitedByLava(arg0: boolean): void;
        getReplaceable(): boolean;
        getPushReaction(): $PushReaction;
        setDynamicShape(arg0: boolean): void;
        getIsValidSpawn(): $BlockBehaviour$StateArgumentPredicate<$EntityType<never>>;
        getHasPostProcess(): $BlockBehaviour$StatePredicate;
        getForceSolidOn(): boolean;
        setCanOcclude(arg0: boolean): void;
        getIsSuffocating(): $BlockBehaviour$StatePredicate;
        getForceSolidOff(): boolean;
        getInstrument(): $NoteBlockInstrument;
        getCanOcclude(): boolean;
        setReplaceable(arg0: boolean): void;
        getDynamicShape(): boolean;
        getOffsetFunction(): $BlockBehaviour$OffsetFunction;
        getIsViewBlocking(): $BlockBehaviour$StatePredicate;
        getIsAir(): boolean;
        setIsAir(arg0: boolean): void;
        setLiquid(arg0: boolean): void;
        setDrops(arg0: $ResourceKey_<$LootTable>): void;
        get destroyTime(): number;
        get luminance(): $ToIntFunction<$BlockState>;
        get friction(): number;
        get explosionResistance(): number;
        get isRedstoneConductor(): $BlockBehaviour$StatePredicate;
        get emissiveRendering(): $BlockBehaviour$StatePredicate;
        get speedFactor(): number;
        get jumpFactor(): number;
        get soundType(): $SoundType;
        get pushReaction(): $PushReaction;
        get isValidSpawn(): $BlockBehaviour$StateArgumentPredicate<$EntityType<never>>;
        get hasPostProcess(): $BlockBehaviour$StatePredicate;
        get isSuffocating(): $BlockBehaviour$StatePredicate;
        get instrument(): $NoteBlockInstrument;
        get isViewBlocking(): $BlockBehaviour$StatePredicate;
    }
    export class $AbstractBlockAccessor {
    }
    export interface $AbstractBlockAccessor {
        getProperties(): $BlockBehaviour$Properties;
        get properties(): $BlockBehaviour$Properties;
    }
    /**
     * Values that may be interpreted as {@link $AbstractBlockAccessor}.
     */
    export type $AbstractBlockAccessor_ = (() => $BlockBehaviour$Properties);
}
