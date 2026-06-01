import { $Level, $Level_ } from "@package/net/minecraft/world/level";
import { $TagKey } from "@package/net/minecraft/tags";
import { $CompoundTag } from "@package/net/minecraft/nbt";
import { $Fluid } from "@package/net/minecraft/world/level/material";
import { $SerializableDataTicket } from "@package/software/bernie/geckolib/constant/dataticket";
import { $ParticleColor, $ParticleColor$IntWrapper } from "@package/com/hollingsworth/arsnouveau/client/particle";
import { $EntityDimensions, $EntityType_, $Entity$RemovalReason, $LivingEntity, $Pose, $PortalProcessor, $Entity } from "@package/net/minecraft/world/entity";
import { $FluidType } from "@package/net/neoforged/neoforge/fluids";
import { $Projectile } from "@package/net/minecraft/world/entity/projectile";
import { $UUID, $Stack, $Set } from "@package/java/util";
import { $GeoEntity } from "@package/software/bernie/geckolib/animatable";
import { $AnimatableManager$ControllerRegistrar_ } from "@package/software/bernie/geckolib/animation";
import { $RandomSource } from "@package/net/minecraft/util";
import { $ConfiguredSpellSound } from "@package/com/hollingsworth/arsnouveau/api/sound";
import { $SynchedEntityData, $EntityDataAccessor } from "@package/net/minecraft/network/syncher";
import { $Object2DoubleMap } from "@package/it/unimi/dsi/fastutil/objects";
import { $HolderLookup$Provider, $BlockPos } from "@package/net/minecraft/core";
import { $ParticleEmitter } from "@package/com/hollingsworth/arsnouveau/api/particle";
import { $FriendlyByteBuf } from "@package/net/minecraft/network";
import { $AtomicInteger } from "@package/java/util/concurrent/atomic";
import { $SpellResolver } from "@package/com/hollingsworth/arsnouveau/api/spell";
import { $AnimatableInstanceCache } from "@package/software/bernie/geckolib/animatable/instance";
import { $Object } from "@package/java/lang";
import { $Vec3_, $HitResult, $Vec3, $BlockHitResult } from "@package/net/minecraft/world/phys";
import { $EntityInLevelCallback } from "@package/net/minecraft/world/level/entity";

declare module "@package/com/hollingsworth/arsnouveau/common/entity" {
    /**
     * @deprecated
     */
    export class $ColoredProjectile extends $Projectile {
        setColor(arg0: $ParticleColor): void;
        getColor(): $ParticleColor;
        /**
         * @deprecated
         */
        isRainbow(): boolean;
        getParticleColor(): $ParticleColor;
        /**
         * @deprecated
         */
        getParticleColorWrapper(): $ParticleColor$IntWrapper;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        firstTick: boolean;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static ENTITY_COUNTER: $AtomicInteger;
        uuid: $UUID;
        ars_Nouveau$motions: $Stack<any>;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        an_isRewinding: boolean;
        noPhysics: boolean;
        yo: number;
        leftOwner: boolean;
        static FLAG_ONFIRE: number;
        static BOARDING_COOLDOWN: number;
        removalReason: $Entity$RemovalReason;
        yRotO: number;
        static CONTENTS_SLOT_INDEX: number;
        level: $Level;
        yRot: number;
        moveDist: number;
        static ID_TAG: string;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        boardingCooldown: number;
        zo: number;
        create_diesel_generators$turretPos: $BlockPos;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        walkDist: number;
        xOld: number;
        noCulling: boolean;
        wasInPowderSnow: boolean;
        rainbowStartTick: number;
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        invulnerableTime: number;
        static UUID_TAG: string;
        static BLUE: $EntityDataAccessor<number>;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        portalProcess: $PortalProcessor;
        verticalCollision: boolean;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        verticalCollisionBelow: boolean;
        random: $RandomSource;
        yOld: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        eyeHeight: number;
        minorHorizontalCollision: boolean;
        static DEFAULT_BB_HEIGHT: number;
        levelCallback: $EntityInLevelCallback;
        ownerUUID: $UUID;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        flyDist: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        ars_nouveau$luminance: number;
        hasBeenShot: boolean;
        static GREEN: $EntityDataAccessor<number>;
        static RED: $EntityDataAccessor<number>;
        cachedOwner: $Entity;
        static PASSENGERS_TAG: string;
        blocksBuilding: boolean;
        stringUUID: string;
        static PARTICLE_TAG: $EntityDataAccessor<$CompoundTag>;
        wasOnFire: boolean;
        zOld: number;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        static BASE_SAFE_FALL_DISTANCE: number;
        wasTouchingWater: boolean;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        constructor(arg0: $EntityType_<$ColoredProjectile>, arg1: $Level_, arg2: $LivingEntity);
        constructor(arg0: $EntityType_<$ColoredProjectile>, arg1: $Level_, arg2: number, arg3: number, arg4: number);
        constructor(arg0: $EntityType_<$ColoredProjectile>, arg1: $Level_);
        get rainbow(): boolean;
        get particleColor(): $ParticleColor;
        get particleColorWrapper(): $ParticleColor$IntWrapper;
    }
    export class $EntityProjectileSpell extends $ColoredProjectile implements $GeoEntity {
        resolver(): $SpellResolver;
        getExpirationTime(): number;
        getAnimatableInstanceCache(): $AnimatableInstanceCache;
        registerControllers(arg0: $AnimatableManager$ControllerRegistrar_): void;
        shoot(arg0: $Entity, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        setResolver(arg0: $SpellResolver): void;
        getHitResult(): $HitResult;
        setGravity(arg0: boolean): $EntityProjectileSpell;
        bounce(arg0: $BlockHitResult): void;
        /**
         * @deprecated
         */
        writeSpawnData(arg0: $FriendlyByteBuf): void;
        /**
         * @deprecated
         */
        readSpawnData(arg0: $FriendlyByteBuf): void;
        sendResolveParticles(): void;
        canBounce(): boolean;
        transformHitResult(arg0: $HitResult): $HitResult;
        tickNextPosition(): void;
        getParticleDelay(): number;
        canTraversePortals(): boolean;
        getNextHitPosition(): $Vec3;
        buildEmitters(): void;
        traceAnyHit(arg0: $HitResult, arg1: $Vec3_, arg2: $Vec3_): void;
        playParticles(): void;
        getTick(arg0: $Object): number;
        getAnimData<D>(arg0: $SerializableDataTicket<D>): D;
        triggerAnim(arg0: string, arg1: string): void;
        stopTriggeredAnim(arg0: string, arg1: string): void;
        setAnimData<D>(arg0: $SerializableDataTicket<D>, arg1: D): void;
        animatableCacheOverride(): $AnimatableInstanceCache;
        getBoneResetTime(): number;
        shouldPlayAnimsWhileGamePaused(): boolean;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static ENTITY_COUNTER: $AtomicInteger;
        ars_Nouveau$motions: $Stack<any>;
        an_isRewinding: boolean;
        noPhysics: boolean;
        yo: number;
        leftOwner: boolean;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        static ID_TAG: string;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        resolveEmitter: $ParticleEmitter;
        boardingCooldown: number;
        zo: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        walkDist: number;
        noCulling: boolean;
        rainbowStartTick: number;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        static UUID_TAG: string;
        static BLUE: $EntityDataAccessor<number>;
        portalProcess: $PortalProcessor;
        verticalCollision: boolean;
        verticalCollisionBelow: boolean;
        eyeHeight: number;
        pierceLeft: number;
        static DEFAULT_BB_HEIGHT: number;
        /**
         * @deprecated
         */
        spellResolver: $SpellResolver;
        flyDist: number;
        ars_nouveau$luminance: number;
        tickEmitter: $ParticleEmitter;
        static RED: $EntityDataAccessor<number>;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        flairEmitter: $ParticleEmitter;
        wasOnFire: boolean;
        zOld: number;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        static SPELL_RESOLVER: $EntityDataAccessor<$SpellResolver>;
        onSpawnEmitter: $ParticleEmitter;
        wasTouchingWater: boolean;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        uuid: $UUID;
        static OWNER_ID: $EntityDataAccessor<number>;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        static BOARDING_COOLDOWN: number;
        yRotO: number;
        static CONTENTS_SLOT_INDEX: number;
        level: $Level;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        /**
         * @deprecated
         */
        expireTime: number;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        hurtMarked: boolean;
        resolveSound: $ConfiguredSpellSound;
        entityData: $SynchedEntityData;
        invulnerableTime: number;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        prismRedirect: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        random: $RandomSource;
        yOld: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        levelCallback: $EntityInLevelCallback;
        ownerUUID: $UUID;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        hitList: $Set<$BlockPos>;
        hasBeenShot: boolean;
        static GREEN: $EntityDataAccessor<number>;
        cachedOwner: $Entity;
        blocksBuilding: boolean;
        static PARTICLE_TAG: $EntityDataAccessor<$CompoundTag>;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        castSound: $ConfiguredSpellSound;
        age: number;
        numSensitive: number;
        constructor(arg0: $Level_, arg1: number, arg2: number, arg3: number);
        constructor(arg0: $EntityType_<$EntityProjectileSpell>, arg1: $Level_, arg2: $SpellResolver);
        constructor(arg0: $Level_, arg1: $SpellResolver);
        constructor(arg0: $Level_, arg1: $LivingEntity);
        constructor(arg0: $EntityType_<$EntityProjectileSpell>, arg1: $Level_);
        constructor(arg0: $EntityType_<$EntityProjectileSpell>, arg1: $Level_, arg2: number, arg3: number, arg4: number);
        constructor(arg0: $EntityType_<$EntityProjectileSpell>, arg1: $Level_, arg2: $LivingEntity);
        get expirationTime(): number;
        get animatableInstanceCache(): $AnimatableInstanceCache;
        get hitResult(): $HitResult;
        set gravity(value: boolean);
        get particleDelay(): number;
        get nextHitPosition(): $Vec3;
        get boneResetTime(): number;
    }
}
