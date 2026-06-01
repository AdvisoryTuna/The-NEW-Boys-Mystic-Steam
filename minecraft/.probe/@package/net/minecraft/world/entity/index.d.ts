import { $Goal, $PanicGoal, $GoalSelector } from "@package/net/minecraft/world/entity/ai/goal";
import { $Long2ObjectMap, $LongSet } from "@package/it/unimi/dsi/fastutil/longs";
import { $Sensing } from "@package/net/minecraft/world/entity/ai/sensing";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $LevelRenderer } from "@package/net/minecraft/client/renderer";
import { $ListTag, $CompoundTag_, $Tag, $CompoundTag, $Tag_ } from "@package/net/minecraft/nbt";
import { $MarkerEntityExt } from "@package/com/moulberry/axiom/hooks";
import { $SpellData, $AbstractSpell_ } from "@package/io/redspace/ironsspellbooks/api/spells";
import { $CallbackInfo, $CallbackInfoReturnable } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $ParticleOptions, $ParticleOptions_ } from "@package/net/minecraft/core/particles";
import { $CustomPacketPayload } from "@package/net/minecraft/network/protocol/common/custom";
import { $VoxelShape } from "@package/net/minecraft/world/phys/shapes";
import { $FeatureElement, $FeatureFlag, $FeatureFlagSet } from "@package/net/minecraft/world/flag";
import { $CellHasher } from "@package/dev/lambdaurora/lambdynlights/engine";
import { $ItemPredicate_ } from "@package/dev/latvian/mods/kubejs/item";
import { $EntityExtension as $EntityExtension$1 } from "@package/dev/ryanhcode/sable/mixinterface/entity/entity_collision";
import { $AttachmentHolder } from "@package/net/neoforged/neoforge/attachment";
import { $Panda, $Fox, $SnowGolem, $Wolf, $Animal, $Cod, $Chicken, $Cat, $Squid, $Sheep, $Bee, $Dolphin, $Parrot, $Turtle, $Salmon, $Pufferfish, $IronGolem, $Ocelot, $PolarBear, $Cow, $Pig, $TropicalFish, $MushroomCow, $Rabbit } from "@package/net/minecraft/world/entity/animal";
import { $ILivingEntityExtension, $IEntityExtension } from "@package/net/neoforged/neoforge/common/extensions";
import { $Operation_ } from "@package/com/llamalad7/mixinextras/injector/wrapoperation";
import { $BlockState, $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $Brain$Provider, $Brain } from "@package/net/minecraft/world/entity/ai";
import { $GameProfile } from "@package/com/mojang/authlib";
import { $LambDynamicLight } from "@package/com/hollingsworth/arsnouveau/common/light";
import { $IsInsideStructureTracker$Access, $IsInsideStructureTracker } from "@package/corgitaco/corgilib/entity";
import { $EntityAccessor as $EntityAccessor$1 } from "@package/net/createmod/ponder/mixin/accessor";
import { $ScriptType } from "@package/dev/latvian/mods/kubejs/script";
import { $Axolotl } from "@package/net/minecraft/world/entity/animal/axolotl";
import { $EntityAccessor } from "@package/einstein/subtle_effects/mixin/common/entity";
import { $LivingEntityExtensions as $LivingEntityExtensions$1 } from "@package/artifacts/extensions/pocketpiston";
import { $Component_, $HoverEvent, $Component } from "@package/net/minecraft/network/chat";
import { $Breeze } from "@package/net/minecraft/world/entity/monster/breeze";
import { $FluidLogicAccessor, $EntityTickerAccessor } from "@package/einstein/subtle_effects/util";
import { $PartEntity } from "@package/net/neoforged/neoforge/entity";
import { $MobEffectInstance, $MobEffect } from "@package/net/minecraft/world/effect";
import { $EntityExtension as $EntityExtension$2 } from "@package/foundry/veil/ext";
import { $TheFasterEntityCollisionContext } from "@package/dev/ryanhcode/sable/mixinhelpers/entity/entity_collision";
import { $Snowball, $Projectile, $ShulkerBullet, $FishingHook, $WitherSkull, $DragonFireball, $SmallFireball, $SpectralArrow, $LargeFireball, $FireworkRocketEntity, $ThrownExperienceBottle, $EyeOfEnder, $Arrow, $ThrownEgg, $ThrownPotion, $ThrownTrident, $EvokerFangs, $ProjectileDeflection, $LlamaSpit, $ThrownEnderpearl } from "@package/net/minecraft/world/entity/projectile";
import { $CommandSourceStack, $CommandSource } from "@package/net/minecraft/commands";
import { $DamageContainer } from "@package/net/neoforged/neoforge/common/damagesource";
import { $Endimatable, $PlayableEndimation, $Endimatable$EndimatedState, $PlayableEndimation_ } from "@package/com/teamabnormals/blueprint/core/endimator";
import { $SubLevelEntityCollision$CollisionInfo } from "@package/dev/ryanhcode/sable/sublevel/entity_collision";
import { $Allay } from "@package/net/minecraft/world/entity/animal/allay";
import { $EntityDropChanceAccessor } from "@package/com/soytutta/mynethersdelight/common/utility";
import { $Husk, $Evoker, $Drowned, $WitherSkeleton, $Creeper, $Shulker, $Endermite, $Spider, $Blaze, $EnderMan, $MagmaCube, $Witch, $Bogged, $Vindicator, $Zombie, $Strider, $Guardian, $Slime, $ZombifiedPiglin, $Stray, $Silverfish, $Zoglin, $CaveSpider, $Skeleton, $Illusioner, $ZombieVillager, $Pillager, $ElderGuardian, $Ravager, $Phantom, $Vex, $Ghast, $Giant } from "@package/net/minecraft/world/entity/monster";
import { $Vector3d, $Vector3f, $Quaternionf } from "@package/org/joml";
import { $EntityCapability } from "@package/net/neoforged/neoforge/capabilities";
import { $AccessorEntity as $AccessorEntity$1 } from "@package/net/darkhax/bookshelf/common/mixin/access/entity";
import { $GameEvent, $DynamicGameEventListener } from "@package/net/minecraft/world/level/gameevent";
import { $MobAccessorMixin } from "@package/com/hollingsworth/arsnouveau/common/mixin/jar";
import { $AccessorEntity as $AccessorEntity$2 } from "@package/top/theillusivec4/curios/mixin/core";
import { $Attribute, $AttributeMap, $AttributeSupplier$Builder, $AttributeInstance, $AttributeModifier$Operation_ } from "@package/net/minecraft/world/entity/ai/attributes";
import { $LivingEntityAccessor } from "@package/com/simibubi/create/foundation/mixin/accessor";
import { $Painting, $ArmorStand, $ItemFrame, $GlowItemFrame, $LeashFenceKnotEntity } from "@package/net/minecraft/world/entity/decoration";
import { $HashMap, $UUID_, $Set_, $List, $Collection_, $List_, $UUID, $Stack, $Map, $Map_, $Collection, $Set } from "@package/java/util";
import { $MagicData } from "@package/io/redspace/ironsspellbooks/api/magic";
import { $Warden } from "@package/net/minecraft/world/entity/monster/warden";
import { $Donkey, $Llama, $Mule, $ZombieHorse, $Horse, $SkeletonHorse, $TraderLlama } from "@package/net/minecraft/world/entity/animal/horse";
import { $LivingAccessor, $EntityAccessor as $EntityAccessor$7, $MobAccessor as $MobAccessor$2 } from "@package/com/hollingsworth/arsnouveau/common/mixin";
import { $HolderLookup$Provider, $Direction, $Holder_, $Position, $BlockPos, $HolderSet_, $BlockPos_, $Holder$Reference, $Vec3i, $Holder, $Direction$Axis_, $RegistryAccess, $Registry } from "@package/net/minecraft/core";
import { $LightSourceSettingEntry } from "@package/dev/lambdaurora/lambdynlights/config";
import { $Enchantment } from "@package/net/minecraft/world/item/enchantment";
import { $FluidDefinition, $FluidDefinition_ } from "@package/einstein/subtle_effects/data";
import { $MobAccessor, $LivingEntityAccessor as $LivingEntityAccessor$4, $EntityAccessor as $EntityAccessor$5 } from "@package/artifacts/mixin/accessors";
import { $Packet } from "@package/net/minecraft/network/protocol";
import { $Hoglin } from "@package/net/minecraft/world/entity/monster/hoglin";
import { $Enum, $Iterable, $Class, $Object, $Record } from "@package/java/lang";
import { $EntityAccessor as $EntityAccessor$2 } from "@package/dev/tr7zw/transition/mixin";
import { $ChunkPos, $Level_, $LevelReader, $EntityGetter, $Level, $ServerLevelAccessor, $Explosion, $LevelAccessor, $BlockGetter } from "@package/net/minecraft/world/level";
import { $Sniffer } from "@package/net/minecraft/world/entity/animal/sniffer";
import { $Int2ObjectMap } from "@package/it/unimi/dsi/fastutil/ints";
import { $EntityVisualizer } from "@package/dev/engine_room/flywheel/api/visualization";
import { $AzAnimatorAccessor, $AzAnimator } from "@package/mod/azure/azurelib/common/animation";
import { $Fluid, $FluidState, $PushReaction } from "@package/net/minecraft/world/level/material";
import { $CustomData } from "@package/net/minecraft/world/item/component";
import { $ImmutableList, $ImmutableSet } from "@package/com/google/common/collect";
import { $PrimedTnt, $ItemEntity, $FallingBlockEntity } from "@package/net/minecraft/world/entity/item";
import { $MagicEntityKJS } from "@package/com/squoshi/irons_spells_js/spell";
import { $KubeRayTraceResult, $EntityPotionEffectsJS } from "@package/dev/latvian/mods/kubejs/entity";
import { $SynchedEntityData$Builder, $SyncedDataHolder, $EntityDataAccessor_, $EntityDataAccessor, $SynchedEntityData, $SynchedEntityData$DataValue_ } from "@package/net/minecraft/network/syncher";
import { $ITransmogPreview } from "@package/io/redspace/ironslib/patreon/transmog";
import { $FoodProperties_ } from "@package/net/minecraft/world/food";
import { $EntityStickExtension, $LivingEntityStickExtension } from "@package/dev/ryanhcode/sable/mixinterface/entity/entities_stick_sublevels";
import { $Tadpole, $Frog } from "@package/net/minecraft/world/entity/animal/frog";
import { $ResourceKey, $ResourceKey_, $ResourceLocation, $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $ByteBuf } from "@package/io/netty/buffer";
import { $CapeData, $ICapeDataProvider } from "@package/io/redspace/ironslib/game/client";
import { $DimensionTransition_, $DimensionTransition } from "@package/net/minecraft/world/level/portal";
import { $EntityAccess } from "@package/snownee/jade/mixin";
import { $ExtensionHolder } from "@package/dev/tr7zw/transition/mc/extending";
import { $ChangeSubscriber$CountChangeSubscriber } from "@package/net/caffeinemc/mods/lithium/common/util/change_tracking";
import { $StreamCodec } from "@package/net/minecraft/network/codec";
import { $DamageSource, $DamageSources, $DamageSource_, $CombatTracker } from "@package/net/minecraft/world/damagesource";
import { $Triple, $Triple_ } from "@package/com/supermartijn642/fusion/util";
import { $Codec, $Dynamic } from "@package/com/mojang/serialization";
import { $Either } from "@package/com/mojang/datafixers/util";
import { $BreezeWindCharge, $WindCharge } from "@package/net/minecraft/world/entity/projectile/windcharge";
import { $FluidType, $FluidType_ } from "@package/net/neoforged/neoforge/fluids";
import { $LivingEntityInvoker } from "@package/dev/shadowsoffire/apotheosis/mixin";
import { $LivingEntityExtensions } from "@package/artifacts/extensions/ability";
import { $SyncedSpellData } from "@package/io/redspace/ironsspellbooks/capabilities/magic";
import { $DisplayAccessor } from "@package/com/moulberry/axiom/mixin";
import { $LevelBlock } from "@package/dev/latvian/mods/kubejs/level";
import { $AccessorWalkAnimationState, $AccessorEntity } from "@package/com/railwayteam/railways/mixin/client";
import { $DynamicLightHandlerHolder } from "@package/dev/lambdaurora/lambdynlights/accessor";
import { $StringRepresentable$EnumCodec, $FormattedCharSequence_, $Brightness, $FormattedCharSequence, $RandomSource, $Brightness_, $OptionEnum, $StringRepresentable } from "@package/net/minecraft/util";
import { $InteractionHand_, $Nameable, $Container, $InteractionResult, $DifficultyInstance, $InteractionHand } from "@package/net/minecraft/world";
import { $CrashReportCategory, $BlockUtil$FoundRectangle } from "@package/net/minecraft";
import { $SoundEvent, $SoundSource, $SoundSource_, $SoundEvent_ } from "@package/net/minecraft/sounds";
import { $EntityAccessor as $EntityAccessor$8 } from "@package/net/caffeinemc/mods/lithium/mixin/block/hopper";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $Bat } from "@package/net/minecraft/world/entity/ambient";
import { $LocalRef } from "@package/com/llamalad7/mixinextras/sugar/ref";
import { $TargetingConditions } from "@package/net/minecraft/world/entity/ai/targeting";
import { $Cullable } from "@package/dev/tr7zw/entityculling/versionless/access";
import { $EntityAccess as $EntityAccess$1, $EntityInLevelCallback, $EntityTypeTest } from "@package/net/minecraft/world/level/entity";
import { $SoundAction, $IShearable, $EffectCure } from "@package/net/neoforged/neoforge/common";
import { $IExtensibleEnum, $ExtensionInfo } from "@package/net/neoforged/fml/common/asm/enumextension";
import { $EntityExtension } from "@package/com/supermartijn642/fusion/extensions";
import { $ProjectileWeaponItem, $ItemStack_, $ItemStack, $ItemDisplayContext_, $ItemDisplayContext, $Item, $Item_ } from "@package/net/minecraft/world/item";
import { $FluidWalkGraceAccessor } from "@package/it/hurts/sskirillss/relics/misc/mixin";
import { $LivingEntityAccessor as $LivingEntityAccessor$2 } from "@package/jp/jurassicsaga/mixin/entity";
import { $EquipmentEntity, $EquipmentEntity$TickableEnchantmentTrackingEntity, $NavigatingEntity, $EquipmentEntity$EquipmentTrackingEntity } from "@package/net/caffeinemc/mods/lithium/common/entity";
import { $ReputationEventType } from "@package/net/minecraft/world/entity/ai/village";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $EntityExtension as $EntityExtension$3 } from "@package/dev/ryanhcode/sable/mixinterface";
import { $EntityMovementExtension, $LivingEntityMovementExtension } from "@package/dev/ryanhcode/sable/mixinterface/entity/entity_sublevel_collision";
import { $AtomicInteger } from "@package/java/util/concurrent/atomic";
import { $InjectedEntityTypeExtension } from "@package/dev/architectury/extensions/injected";
import { $EntityAccessor as $EntityAccessor$6, $LivingEntityAccessor as $LivingEntityAccessor$3 } from "@package/io/redspace/ironsspellbooks/mixin";
import { $EnchantmentLocationBasedEffect } from "@package/net/minecraft/world/item/enchantment/effects";
import { $Portal_, $Mirror_, $Portal$Transition, $Rotation_, $Block_ } from "@package/net/minecraft/world/level/block";
import { $EntityKJS, $EntityTypeKJS, $LivingEntityKJS } from "@package/dev/latvian/mods/kubejs/core";
import { $Transformation } from "@package/com/mojang/math";
import { $AABB_, $Vec3_, $HitResult, $AABB, $Vec3, $Vec2 } from "@package/net/minecraft/world/phys";
import { $MinecartFurnace, $MinecartHopper, $MinecartChest, $MinecartTNT, $MinecartCommandBlock, $Boat, $ChestBoat, $MinecartSpawner, $Minecart } from "@package/net/minecraft/world/entity/vehicle";
import { $ETFEntity } from "@package/traben/entity_texture_features/utils";
import { $EnderDragon, $EndCrystal } from "@package/net/minecraft/world/entity/boss/enderdragon";
import { $MoveControl, $LookControl, $JumpControl, $BodyRotationControl } from "@package/net/minecraft/world/entity/ai/control";
import { $IRewindable } from "@package/com/hollingsworth/arsnouveau/common/event/timed";
import { $IDataManager, $TrackedData } from "@package/com/teamabnormals/blueprint/common/world/storage/tracking";
import { $EndimationEffectHandler } from "@package/com/teamabnormals/blueprint/core/endimator/effects";
import { $Goat } from "@package/net/minecraft/world/entity/animal/goat";
import { $FabricEntityTypeImpl, $FabricEntityTypeImpl$Builder, $FabricEntityTypeImpl$Builder$Mob, $FabricEntityTypeImpl$Builder$Living } from "@package/net/fabricmc/fabric/impl/object/builder";
import { $ChunkRebuildStatus } from "@package/dev/lambdaurora/lambdynlights/engine/scheduler";
import { $EntityArrayList } from "@package/dev/latvian/mods/kubejs/player";
import { $FabricEntityType$Builder } from "@package/net/fabricmc/fabric/api/object/builder/v1/entity";
import { $EntityTypeExtension } from "@package/dev/engine_room/flywheel/impl/extension";
import { $IntFunction, $Predicate_, $Function_, $Supplier_, $BiConsumer_, $ToIntFunction_, $Consumer_, $Predicate, $Consumer, $BiPredicate_ } from "@package/java/util/function";
import { $ServerEntity, $ServerLevel, $ServerPlayer } from "@package/net/minecraft/server/level";
import { $PathType_ } from "@package/net/minecraft/world/level/pathfinder";
import { $Object2DoubleMap } from "@package/it/unimi/dsi/fastutil/objects";
import { $ParticleEmitter } from "@package/foundry/veil/api/quasar/particle";
import { $PathNavigation } from "@package/net/minecraft/world/entity/ai/navigation";
import { $Heightmap$Types_, $Heightmap$Types } from "@package/net/minecraft/world/level/levelgen";
import { $LootParams, $LootTable } from "@package/net/minecraft/world/level/storage/loot";
import { $SpatialLookupEntry } from "@package/dev/lambdaurora/lambdynlights/engine/lookup";
import { $DynamicLightSource } from "@package/dev/lambdaurora/lambdynlights";
import { $TagKey_, $TagKey } from "@package/net/minecraft/tags";
import { $EntityAccessor as $EntityAccessor$3, $SpawnPlacementsAccessor } from "@package/com/github/eterdelta/crittersandcompanions/mixin";
import { $Logger } from "@package/org/slf4j";
import { $MobAccessor as $MobAccessor$1 } from "@package/com/hollingsworth/nuggets/mixin";
import { LocalPlayer, AbstractClientPlayer } from "@package/net/minecraft/client/player";
import { $DisplayAccessor as $DisplayAccessor$1 } from "@package/dev/tr7zw/entityculling/mixin";
import { $PiglinBrute, $Piglin } from "@package/net/minecraft/world/entity/monster/piglin";
import { $EntityAnchorArgument$Anchor_ } from "@package/net/minecraft/commands/arguments";
import { $LivingEntityAccessor as $LivingEntityAccessor$1, $EntityAccessor as $EntityAccessor$4 } from "@package/net/mehvahdjukaar/supplementaries/mixins";
import { $IEntity } from "@package/com/jesz/createdieselgenerators/mixin_interfaces";
import { $EMFEntity } from "@package/traben/entity_model_features/utils";
import { $VecDeltaCodec, $ClientboundAddEntityPacket, $ClientGamePacketListener } from "@package/net/minecraft/network/protocol/game";
import { $SubLevel } from "@package/dev/ryanhcode/sable/sublevel";
import { $Villager, $WanderingTrader } from "@package/net/minecraft/world/entity/npc";
import { $ISilkLeashState } from "@package/com/github/eterdelta/crittersandcompanions/extension";
import { $ETFEntityRenderState } from "@package/traben/entity_texture_features/features/state";
import { $LEInvoker } from "@package/dev/shadowsoffire/apothic_attributes/util";
import { $Armadillo } from "@package/net/minecraft/world/entity/animal/armadillo";
import { $Stream } from "@package/java/util/stream";
import { $Camel } from "@package/net/minecraft/world/entity/animal/camel";
import { $IMagicEntity } from "@package/io/redspace/ironsspellbooks/api/entity";
import { $PotionContents_ } from "@package/net/minecraft/world/item/alchemy";
import { $PlayerTeam, $ScoreHolder, $Team } from "@package/net/minecraft/world/scores";
import { $WitherBoss } from "@package/net/minecraft/world/entity/boss/wither";
export * as ai from "@package/net/minecraft/world/entity/ai";
export * as animal from "@package/net/minecraft/world/entity/animal";
export * as projectile from "@package/net/minecraft/world/entity/projectile";
export * as npc from "@package/net/minecraft/world/entity/npc";
export * as boss from "@package/net/minecraft/world/entity/boss";
export * as player from "@package/net/minecraft/world/entity/player";
export * as monster from "@package/net/minecraft/world/entity/monster";
export * as decoration from "@package/net/minecraft/world/entity/decoration";
export * as vehicle from "@package/net/minecraft/world/entity/vehicle";
export * as schedule from "@package/net/minecraft/world/entity/schedule";
export * as ambient from "@package/net/minecraft/world/entity/ambient";
export * as raid from "@package/net/minecraft/world/entity/raid";
export * as item from "@package/net/minecraft/world/entity/item";

declare module "@package/net/minecraft/world/entity" {
    export class $GlowSquid extends $Squid {
        static checkGlowSquidSpawnRules(arg0: $EntityType_<$LivingEntity>, arg1: $ServerLevelAccessor, arg2: $MobSpawnType_, arg3: $BlockPos_, arg4: $RandomSource): boolean;
        getDarkTicksRemaining(): number;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        static MAX_WEARING_ARMOR_CHANCE: number;
        lastHurtByPlayerTime: number;
        static PRESERVE_ITEM_DROP_CHANCE_THRESHOLD: number;
        autoSpinAttackItemStack: $ItemStack;
        lerpYRot: number;
        static DEFAULT_BASE_GRAVITY: number;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static USE_ITEM_INTERVAL: number;
        static ENTITY_COUNTER: $AtomicInteger;
        lerpYHeadRot: number;
        static DEFAULT_WALK_TARGET_VALUE: number;
        static MAX_PICKUP_LOOT_CHANCE: number;
        ars_Nouveau$motions: $Stack<any>;
        navigation: $PathNavigation;
        useItem: $ItemStack;
        yHeadRot: number;
        an_isRewinding: boolean;
        noPhysics: boolean;
        fallFlyTicks: number;
        autoSpinAttackDmg: number;
        yo: number;
        static DATA_LIVING_ENTITY_FLAGS: $EntityDataAccessor<number>;
        yBodyRotO: number;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        zza: number;
        rotOffs: number;
        tentacleAngle: number;
        goalSelector: $GoalSelector;
        handDropChances: number[];
        swingingArm: $InteractionHand;
        static ID_TAG: string;
        oldTentacleAngle: number;
        armorDropChances: number[];
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        zBodyRot: number;
        boardingCooldown: number;
        zo: number;
        xBodyRot: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        walkDist: number;
        lastHurt: number;
        noCulling: boolean;
        walkAnimation: $WalkAnimationState;
        appliedScale: number;
        yya: number;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        oAttackAnim: number;
        yHeadRotO: number;
        static UUID_TAG: string;
        hurtDuration: number;
        zBodyRotO: number;
        static DEATH_DURATION: number;
        portalProcess: $PortalProcessor;
        dead: boolean;
        verticalCollision: boolean;
        static RANDOM_SPAWN_BONUS_ID: $ResourceLocation;
        verticalCollisionBelow: boolean;
        static DEFAULT_BABY_SCALE: number;
        eyeHeight: number;
        static ATTRIBUTES_FIELD: string;
        static UPDATE_GOAL_SELECTOR_EVERY_N_TICKS: number;
        static DEFAULT_BB_HEIGHT: number;
        xxa: number;
        lerpHeadSteps: number;
        flyDist: number;
        ars_nouveau$luminance: number;
        brain: $Brain<never>;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        wasOnFire: boolean;
        autoSpinAttackTicks: number;
        attackAnim: number;
        noActionTime: number;
        zOld: number;
        timeOffs: number;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        static LIVING_ENTITY_FLAG_SPIN_ATTACK: number;
        wasTouchingWater: boolean;
        rotA: number;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        damageContainers: $Stack<$DamageContainer>;
        castingSpell: $SpellData;
        static DEFAULT_EQUIPMENT_DROP_CHANCE: number;
        static ARMOR_SLOT_OFFSET: number;
        run: number;
        swingTime: number;
        static BODY_ARMOR_OFFSET: number;
        uuid: $UUID;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        static MAX_ENCHANTED_ARMOR_CHANCE: number;
        static MAX_ENCHANTED_WEAPON_CHANCE: number;
        jumpControl: $JumpControl;
        hasUsedSingleAttack: boolean;
        animStepO: number;
        lastHurtByPlayer: $Player;
        static BOARDING_COOLDOWN: number;
        static PRESERVE_ITEM_DROP_CHANCE: number;
        static SWING_DURATION: number;
        yRotO: number;
        static MIN_MOVEMENT_DISTANCE: number;
        static CONTENTS_SLOT_INDEX: number;
        static BASE_JUMP_POWER: number;
        level: $Level;
        static PICKUP_REACH: number;
        ambientSoundTime: number;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        oRun: number;
        targetSelector: $GoalSelector;
        lookControl: $LookControl;
        drinkTime: number;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        hurtTime: number;
        xpReward: number;
        swinging: boolean;
        hurtMarked: boolean;
        attackStrengthTicker: number;
        useItemRemaining: number;
        entityData: $SynchedEntityData;
        static SLEEPING_DIMENSIONS: $EntityDimensions;
        deathTime: number;
        static EQUIPMENT_SLOT_OFFSET: number;
        invulnerableTime: number;
        jumping: boolean;
        moveControl: $MoveControl;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        irons_lib$transmogPreview: boolean;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static ARMOR_SLOTS: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        static LIVING_ENTITY_FLAG_OFF_HAND: number;
        random: $RandomSource;
        lerpSteps: number;
        static PLAYER_HURT_EXPERIENCE_TIME: number;
        yOld: number;
        static HAND_SLOTS: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        xBodyRotO: number;
        static LIVING_ENTITY_FLAG_IS_USING: number;
        tentacleMovement: number;
        spells: $HashMap<any, any>;
        bodyArmorDropChance: number;
        levelCallback: $EntityInLevelCallback;
        oldTentacleMovement: number;
        static EXTRA_RENDER_CULLING_SIZE_WITH_BIG_HAT: number;
        lerpX: number;
        lerpZ: number;
        lerpY: number;
        lerpXRot: number;
        removeArrowTime: number;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        animStep: number;
        yBodyRot: number;
        blocksBuilding: boolean;
        deathScore: number;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        invulnerableDuration: number;
        removeStingerTime: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        constructor(arg0: $EntityType_<$GlowSquid>, arg1: $Level_);
        get darkTicksRemaining(): number;
    }
    export class $LivingEntity extends $Entity implements $Attackable, $ILivingEntityExtension, $LivingEntityAccessor$1, $MagicEntityKJS, $ICapeDataProvider, $ITransmogPreview, $EquipmentEntity, $ChangeSubscriber$CountChangeSubscriber<any>, $EquipmentEntity$TickableEnchantmentTrackingEntity, $EquipmentEntity$EquipmentTrackingEntity, $LEInvoker, $EntityDropChanceAccessor, $ISilkLeashState, $LivingAccessor, $LivingEntityKJS, $LivingEntityAccessor, $LivingEntityStickExtension, $LivingEntityMovementExtension, $LivingEntityExtensions, $LivingEntityAccessor$4, $LivingEntityExtensions$1, $LivingEntityInvoker, $LivingEntityAccessor$3, $LivingEntityAccessor$2 {
        getAttributes(): $AttributeMap;
        getAttribute(arg0: $Holder_<$Attribute>): $AttributeInstance;
        isBlocking(): boolean;
        getAttributeValue(arg0: $Holder_<$Attribute>): number;
        lithium$notifyCount(arg0: $ItemStack_, arg1: number, arg2: number): void;
        lithium$forceUnsubscribe(arg0: $ItemStack_, arg1: number): void;
        irons_lib$getCapeData(): $CapeData;
        lithium$onEquipmentChanged(): void;
        sable$getInheritedVelocity(): $Vector3d;
        getLeashedByEntities(): $Set<any>;
        sable$getLerpTarget(): $Vec3;
        getLeashingEntities(): $Set<any>;
        getUseItem(): $ItemStack;
        eat(arg0: $Level_, arg1: $ItemStack_, arg2: $FoodProperties_): $ItemStack;
        eat(arg0: $Level_, arg1: $ItemStack_): $ItemStack;
        attackable(): boolean;
        sable$applyLerp(): void;
        sable$setupLerp(): void;
        lithium$notify(arg0: $ItemStack_, arg1: number): void;
        callGenerateLoot(arg0: $DamageSource_): $List<any>;
        sendLeashState(): void;
        getMainArm(): $HumanoidArm;
        doPush(arg0: $Entity): void;
        hurtArmor(arg0: $DamageSource_, arg1: number): void;
        isHolding(arg0: $Predicate_<$ItemStack>): boolean;
        isHolding(arg0: $Item_): boolean;
        isImmobile(): boolean;
        travel(arg0: $Vec3_): void;
        getSpeed(): number;
        canUseSlot(arg0: $EquipmentSlot_): boolean;
        aiStep(): void;
        tickRidden(arg0: $Player, arg1: $Vec3_): void;
        startSleeping(arg0: $BlockPos_): void;
        onItemPickup(arg0: $ItemEntity): void;
        canTakeItem(arg0: $ItemStack_): boolean;
        getProjectile(arg0: $ItemStack_): $ItemStack;
        getTicksUsingItem(): number;
        getUsedItemHand(): $InteractionHand;
        randomTeleport(arg0: number, arg1: number, arg2: number, arg3: boolean): boolean;
        getDismountPoses(): $ImmutableList<$Pose>;
        stopUsingItem(): void;
        clearSleepingPos(): void;
        static getSlotForHand(arg0: $InteractionHand_): $EquipmentSlot;
        hasLineOfSight(arg0: $Entity): boolean;
        canDisableShield(): boolean;
        updateUsingItem(arg0: $ItemStack_): void;
        completeUsingItem(): void;
        startUsingItem(arg0: $InteractionHand_): void;
        getBedOrientation(): $Direction;
        onLeaveCombat(): void;
        getAttackAnim(arg0: number): number;
        onEnterCombat(): void;
        getFallFlyingTicks(): number;
        getFlyingSpeed(): number;
        pushEntities(): void;
        getRiddenInput(arg0: $Player, arg1: $Vec3_): $Vec3;
        getJumpBoostPower(): number;
        isAutoSpinAttack(): boolean;
        getJumpPower(arg0: number): number;
        getJumpPower(): number;
        /**
         * @deprecated
         */
        jumpInLiquid(arg0: $TagKey_<$Fluid>): void;
        doHurtTarget(arg0: $Entity): boolean;
        tickHeadTurn(arg0: number, arg1: number): number;
        getRiddenSpeed(arg0: $Player): number;
        /**
         * @deprecated
         */
        goDownInWater(): void;
        getWaterSlowDown(): number;
        canStandOnFluid(arg0: $FluidState): boolean;
        isSensitiveToWater(): boolean;
        jumpFromGround(): void;
        dismountVehicle(arg0: $Entity): void;
        serverAiStep(): void;
        wrapOperation$gcj000$geckolib$allowLazyStackIdParity(arg0: $ItemStack_, arg1: $ItemStack_, arg2: $Operation_<any>): boolean;
        handler$jgo000$irons_spellbooks$handleEquipmentChanges(arg0: $CallbackInfoReturnable<any>): void;
        handler$cei000$fabric_entity_events_v1$injectElytraTick(arg0: $CallbackInfo): void;
        modifyExpressionValue$gfg001$ars_nouveau$elytraOverride(arg0: boolean): boolean;
        skipDropExperience(): void;
        getMaxHealth(): number;
        brainProvider(): $Brain$Provider<never>;
        updateInvisibilityStatus(): void;
        shouldDiscardFriction(): boolean;
        getVisibilityPercent(arg0: $Entity): number;
        getArmorCoverPercentage(): number;
        removeEffectParticles(): void;
        static areAllEffectsAmbient(arg0: $Collection_<$MobEffectInstance>): boolean;
        getActiveEffectsMap(): $Map<$Holder<$MobEffect>, $MobEffectInstance>;
        getAbsorptionAmount(): number;
        isInvertedHealAndHarm(): boolean;
        removeEffectNoUpdate(arg0: $Holder_<$MobEffect>): $MobEffectInstance;
        isAlwaysExperienceDropper(): boolean;
        setLastHurtByPlayer(arg0: $Player): void;
        getLastHurtMobTimestamp(): number;
        getLastHurtByMobTimestamp(): number;
        triggerOnDeathMobEffects(arg0: $Entity$RemovalReason_): void;
        static createLivingAttributes(): $AttributeSupplier$Builder;
        /**
         * @deprecated
         */
        canBreatheUnderwater(): boolean;
        shouldDropExperience(): boolean;
        getExperienceReward(arg0: $ServerLevel, arg1: $Entity): number;
        getBaseExperienceReward(): number;
        take(arg0: $Entity, arg1: number): void;
        artifacts$hasTickingAbilities(): boolean;
        forceAddEffect(arg0: $MobEffectInstance, arg1: $Entity): void;
        redirect$eio000$apothic_attributes$apoth_sunderingHasEffect(arg0: $LivingEntity, arg1: $Holder_<any>): boolean;
        redirect$eio000$apothic_attributes$apoth_sunderingGetAmplifier(arg0: $MobEffectInstance): number;
        redirect$eio000$apothic_attributes$apoth_sunderingApplyEffect(arg0: number, arg1: number, arg2: $DamageSource_, arg3: number): number;
        modifyExpressionValue$gfg000$ars_nouveau$eytraValidOverride(arg0: boolean): boolean;
        dropCustomDeathLoot(arg0: $ServerLevel, arg1: $DamageSource_, arg2: boolean): void;
        getLastClimbablePos(): ($BlockPos) | undefined;
        getComfortableFallDistance(arg0: number): number;
        wasExperienceConsumed(): boolean;
        sendEffectToPassengers(arg0: $MobEffectInstance): void;
        getDamageAfterMagicAbsorb(arg0: $DamageSource_, arg1: number): number;
        calculateFallDamage(arg0: number, arg1: number): number;
        getLastDamageSource(): $DamageSource;
        removeEffectsCuredBy(arg0: $EffectCure): boolean;
        getCurrentSwingDuration(): number;
        getDamageAfterArmorAbsorb(arg0: $DamageSource_, arg1: number): number;
        setAbsorptionAmount(arg0: number): void;
        hurtCurrentlyUsedShield(arg0: number): void;
        getAttributeBaseValue(arg0: $Holder_<$Attribute>): number;
        isDamageSourceBlocked(arg0: $DamageSource_): boolean;
        getArmorAndBodyArmorSlots(): $Iterable<$ItemStack>;
        handler$gef000$curios$curio$canFreeze(arg0: $CallbackInfoReturnable<any>): void;
        handler$hhf001$sable$recreateFromPacket(arg0: $ClientboundAddEntityPacket, arg1: $CallbackInfo): void;
        lithium$updateHasTickableEnchantments(arg0: $ItemStack_, arg1: $ItemStack_): void;
        lithium$notifyAfterEnchantmentChange(arg0: $ItemStack_, arg1: number): void;
        handler$jgo001$irons_spellbooks$onEffectUpdated(arg0: $MobEffectInstance, arg1: boolean, arg2: $Entity, arg3: $CallbackInfo): void;
        handler$jgo001$irons_spellbooks$onEffectRemoved(arg0: $MobEffectInstance, arg1: $CallbackInfo): void;
        handler$jgo001$irons_spellbooks$onEffectAdded(arg0: $MobEffectInstance, arg1: $Entity, arg2: $CallbackInfo): void;
        handler$gfj000$ars_nouveau$decreaseAirSupply(arg0: number, arg1: $CallbackInfoReturnable<any>): void;
        handler$jgo000$irons_spellbooks$isCurrentlyGlowing(arg0: $CallbackInfoReturnable<any>): void;
        wrapOperation$bmj000$supplementaries$supp$onTravel(arg0: $LivingEntity, arg1: $FluidState, arg2: $Operation_<any>): boolean;
        handler$eae000$notenoughanimations$tickHeadTurn(f: number, g: number, info: $CallbackInfoReturnable<any>): void;
        wrapOperation$him000$sable$onDismountVehicle(arg0: $LivingEntity, arg1: number, arg2: number, arg3: number, arg4: $Operation_<any>): void;
        static resetForwardDirectionOfRelativePortalPosition(arg0: $Vec3_): $Vec3;
        modifyExpressionValue$eph000$relics$onAiStep(arg0: boolean): boolean;
        internalSetAbsorptionAmount(arg0: number): void;
        getMaxHeadRotationRelativeToBody(): number;
        getFluidFallingAdjustedMovement(arg0: number, arg1: boolean, arg2: $Vec3_): $Vec3;
        isSuppressingSlidingDownLadder(): boolean;
        wouldNotSuffocateAtTargetPose(arg0: $Pose_): boolean;
        apoth_setInternalAbsorption(arg0: number): void;
        redirect$him000$sable$maxAltitude(arg0: number, arg1: number, arg2: $Entity): number;
        lithium$onEquipmentReplaced(arg0: $ItemStack_, arg1: $ItemStack_): void;
        irons_lib$setTransmogPreview(arg0: boolean): void;
        irons_lib$isTransmogPreview(): boolean;
        addEffect(arg0: $MobEffectInstance): boolean;
        addEffect(arg0: $MobEffectInstance, arg1: $Entity): boolean;
        getEffect(arg0: $Holder_<$MobEffect>): $MobEffectInstance;
        canAttack(arg0: $LivingEntity): boolean;
        canAttack(arg0: $LivingEntity, arg1: $TargetingConditions): boolean;
        getHealth(): number;
        hurtHelmet(arg0: $DamageSource_, arg1: number): void;
        setSpeed(arg0: number): void;
        die(arg0: $DamageSource_): void;
        makeSound(arg0: $SoundEvent_): void;
        knockback(arg0: number, arg1: number, arg2: number): void;
        heal(arg0: number): void;
        getHurtDir(): number;
        getHitbox(): $AABB;
        hasInfiniteMaterials(): boolean;
        artifacts$setTickingAbilities(hasTickingAbilities: boolean): void;
        artifacts$getPocketPistonLength(): number;
        handler$him000$sable$jumpFromGround(arg0: $CallbackInfo): void;
        localvar$eph000$relics$setBlockFriction(arg0: number): number;
        handler$gfj000$ars_nouveau$getJumpPower(arg0: $CallbackInfoReturnable<any>): void;
        getScale(): number;
        setHealth(arg0: number): void;
        makeBrain(arg0: $Dynamic<never>): $Brain<never>;
        tickDeath(): void;
        isBaby(): boolean;
        getBrain(): $Brain<never>;
        handler$hjd000$sable$beforeAnimation(arg0: $Vec3_, arg1: $CallbackInfo): void;
        handleRelativeFrictionAndCalculateMovement(arg0: $Vec3_, arg1: number): $Vec3;
        wrapOperation$iki000$artifacts$travel(state: $BlockState_, level: $LevelReader, pos: $BlockPos_, entity: $Entity, original: $Operation_<any>): number;
        handler$coa000$lithium$handleStopRiding(arg0: $CallbackInfo): void;
        getItemInHand(arg0: $InteractionHand_): $ItemStack;
        isDeadOrDying(): boolean;
        isUsingItem(): boolean;
        releaseUsingItem(): void;
        getOffhandItem(): $ItemStack;
        getMainHandItem(): $ItemStack;
        swing(arg0: $InteractionHand_): void;
        swing(arg0: $InteractionHand_, arg1: boolean): void;
        isSleeping(): boolean;
        hasEffect(arg0: $Holder_<$MobEffect>): boolean;
        handler$eph000$relics$onEffectUpdated(arg0: $MobEffectInstance, arg1: boolean, arg2: $Entity, arg3: $CallbackInfo): void;
        handler$eph000$relics$canBeSeenByAnyone(arg0: $CallbackInfoReturnable<any>): void;
        handler$eph000$relics$onEffectRemoved(arg0: $MobEffectInstance, arg1: $CallbackInfo): void;
        handler$eph000$relics$onEffectAdded(arg0: $MobEffectInstance, arg1: $Entity, arg2: $CallbackInfo): void;
        handler$jgo000$irons_spellbooks$updateInvisibilityStatus(arg0: $CallbackInfo): void;
        handler$jgo000$irons_spellbooks$changeSummonHurtCredit(arg0: $DamageSource_, arg1: number, arg2: $CallbackInfoReturnable<any>): void;
        redirect$eio000$apothic_attributes$apoth_applyProtPen(arg0: number, arg1: number, arg2: $DamageSource_, arg3: number): number;
        redirect$him000$sable$maxAltitude$mixinextras$bridge$523(arg0: number, arg1: number, arg2: $LocalRef<any>): number;
        redirect$ced000$fabric_entity_events_v1$beforeEntityKilled(arg0: $LivingEntity, arg1: $DamageSource_, arg2: number): boolean;
        isAffectedByFluids(): boolean;
        hasLandedInLiquid(): boolean;
        decreaseAirSupply(arg0: number): number;
        setLastHurtByMob(arg0: $LivingEntity): void;
        tickEffects(): void;
        getSleepingPos(): ($BlockPos) | undefined;
        removeFrost(): void;
        getAgeScale(): number;
        getLastAttacker(): $LivingEntity;
        getLastHurtMob(): $LivingEntity;
        onChangedBlock(arg0: $ServerLevel, arg1: $BlockPos_): void;
        getSwimAmount(arg0: number): number;
        setLastHurtMob(arg0: $Entity): void;
        getNoActionTime(): number;
        setNoActionTime(arg0: number): void;
        doesEmitEquipEvent(arg0: $EquipmentSlot_): boolean;
        onEquipItem(arg0: $EquipmentSlot_, arg1: $ItemStack_, arg2: $ItemStack_): void;
        tryAddFrost(): void;
        setDiscardFriction(arg0: boolean): void;
        sanitizeScale(arg0: number): number;
        shouldDropLoot(): boolean;
        canAttackType(arg0: $EntityType_<never>): boolean;
        getLastHurtByMob(): $LivingEntity;
        increaseAirSupply(arg0: number): number;
        removeAllEffects(): boolean;
        stopSleeping(): void;
        getItemBySlot(arg0: $EquipmentSlot_): $ItemStack;
        /**
         * @deprecated
         */
        canBeAffected(arg0: $MobEffectInstance): boolean;
        onEffectAdded(arg0: $MobEffectInstance, arg1: $Entity): void;
        canBeSeenAsEnemy(): boolean;
        canBeSeenByAnyone(): boolean;
        removeEffect(arg0: $Holder_<$MobEffect>): boolean;
        getMaxAbsorption(): number;
        onEffectUpdated(arg0: $MobEffectInstance, arg1: boolean, arg2: $Entity): void;
        blockUsingShield(arg0: $LivingEntity): void;
        getActiveEffects(): $Collection<$MobEffectInstance>;
        setSleepingPos(arg0: $BlockPos_): void;
        isFallFlying(): boolean;
        onEffectRemoved(arg0: $MobEffectInstance): void;
        createWitherRose(arg0: $LivingEntity): void;
        dropFromLootTable(arg0: $DamageSource_, arg1: boolean): void;
        dropEquipment(): void;
        getCombatTracker(): $CombatTracker;
        getLootTable(): $ResourceKey<$LootTable>;
        getKnockback(arg0: $Entity, arg1: $DamageSource_): number;
        getLootTableSeed(): number;
        getSoundVolume(): number;
        getVoicePitch(): number;
        getKillCredit(): $LivingEntity;
        dropAllDeathLoot(arg0: $ServerLevel, arg1: $DamageSource_): void;
        dropExperience(arg0: $Entity): void;
        getDeathSound(): $SoundEvent;
        playHurtSound(arg0: $DamageSource_): void;
        actuallyHurt(arg0: $DamageSource_, arg1: number): void;
        blockedByShield(arg0: $LivingEntity): void;
        indicateDamage(arg0: number, arg1: number): void;
        getHurtSound(arg0: $DamageSource_): $SoundEvent;
        setItemSlot(arg0: $EquipmentSlot_, arg1: $ItemStack_): void;
        playBlockFallSound(): void;
        getEatingSound(arg0: $ItemStack_): $SoundEvent;
        getFallSounds(): $LivingEntity$Fallsounds;
        getArrowCount(): number;
        updateSwingTime(): void;
        setArrowCount(arg0: number): void;
        getStingerCount(): number;
        getDrinkingSound(arg0: $ItemStack_): $SoundEvent;
        setItemInHand(arg0: $InteractionHand_, arg1: $ItemStack_): void;
        getArmorSlots(): $Iterable<$ItemStack>;
        getHandSlots(): $Iterable<$ItemStack>;
        hasItemInSlot(arg0: $EquipmentSlot_): boolean;
        getArmorValue(): number;
        getAllSlots(): $Iterable<$ItemStack>;
        doHurtEquipment(arg0: $DamageSource_, arg1: number, ...arg2: $EquipmentSlot_[]): void;
        verifyEquippedItem(arg0: $ItemStack_): void;
        setStingerCount(arg0: number): void;
        onClimbable(): boolean;
        lerpHeadRotationStep(arg0: number, arg1: number): void;
        checkAutoSpinAttack(arg0: $AABB_, arg1: $AABB_): void;
        doAutoAttackOnTouch(arg0: $LivingEntity): void;
        updateEffectVisibility(): void;
        isAffectedByPotions(): boolean;
        triggerItemUseEffects(arg0: $ItemStack_, arg1: number): void;
        getDefaultDimensions(arg0: $Pose_): $EntityDimensions;
        getUseItemRemainingTicks(): number;
        getEquipmentSlotForItem(arg0: $ItemStack_): $EquipmentSlot;
        onEquippedItemBroken(arg0: $Item_, arg1: $EquipmentSlot_): void;
        shouldRiderFaceForward(arg0: $Player): boolean;
        getLocalBoundsForPose(arg0: $Pose_): $AABB;
        setLivingEntityFlag(arg0: number, arg1: boolean): void;
        equipmentHasChanged(arg0: $ItemStack_, arg1: $ItemStack_): boolean;
        setRecordPlayingNearby(arg0: $BlockPos_, arg1: boolean): void;
        calculateEntityAnimation(arg0: boolean): void;
        updateWalkAnimation(arg0: number): void;
        activeLocationDependentEnchantments(): $Map<$Enchantment, $Set<$EnchantmentLocationBasedEffect>>;
        self(): $LivingEntity;
        canDrownInFluidType(arg0: $FluidType_): boolean;
        sinkInFluid(arg0: $FluidType_): void;
        jumpInFluid(arg0: $FluidType_): void;
        moveInFluid(arg0: $FluidState, arg1: $Vec3_, arg2: number): boolean;
        onDamageTaken(arg0: $DamageContainer): void;
        getMagicData(): $MagicData;
        foodEaten(eatenStack: $ItemStack_, food: $FoodProperties_): void;
        rayTrace(): $KubeRayTraceResult;
        setEquipment(slot: $EquipmentSlot_, item: $ItemStack_): void;
        damageHeldItem(hand: $InteractionHand_, amount: number, onBroken: $Consumer_<$ItemStack>): void;
        damageHeldItem(hand: $InteractionHand_, amount: number): void;
        damageHeldItem(): void;
        isUndead(): boolean;
        setOffHandItem(item: $ItemStack_): void;
        /**
         * Sets the entity's maximum health to specified HP.
         * 
         * @param hp The new maximum health of the entity.
         */
        setMaxHealth(hp: number): void;
        rayTraceEntity(filter: $Predicate_<$Entity>): $Entity;
        getOffHandItem(): $ItemStack;
        getHeldItem(hand: $InteractionHand_): $ItemStack;
        getEquipment(slot: $EquipmentSlot_): $ItemStack;
        setHeldItem(hand: $InteractionHand_, item: $ItemStack_): void;
        setLegsArmorItem(item: $ItemStack_): void;
        getPotionEffects(): $EntityPotionEffectsJS;
        setFeetArmorItem(item: $ItemStack_): void;
        getAttributeBaseValue(attribute: $Holder_<$Attribute>): number;
        getMainHandItem(): $ItemStack;
        getLegsArmorItem(): $ItemStack;
        getAttributeTotalValue(attribute: $Holder_<$Attribute>): number;
        isHoldingInAnyHand(itemPredicate: $ItemPredicate_): boolean;
        getTotalMovementSpeed(): number;
        getReachDistance(): number;
        setAttributeBaseValue(attribute: $Holder_<$Attribute>, value: number): void;
        setMainHandItem(item: $ItemStack_): void;
        modifyAttribute(attribute: $Holder_<$Attribute>, id: $ResourceLocation_, amount: number, operation: $AttributeModifier$Operation_): void;
        removeAttribute(attribute: $Holder_<$Attribute>, id: $ResourceLocation_): void;
        getFeetArmorItem(): $ItemStack;
        getHeadArmorItem(): $ItemStack;
        canEntityBeSeen(entity: $LivingEntity): boolean;
        setChestArmorItem(item: $ItemStack_): void;
        damageEquipment(slot: $EquipmentSlot_): void;
        damageEquipment(slot: $EquipmentSlot_, amount: number, onBroken: $Consumer_<$ItemStack>): void;
        damageEquipment(slot: $EquipmentSlot_, amount: number): void;
        getChestArmorItem(): $ItemStack;
        setHeadArmorItem(item: $ItemStack_): void;
        setDefaultMovementSpeed(speed: number): void;
        getDefaultMovementSpeed(): number;
        setMovementSpeedAddition(speed: number): void;
        swing(hand: $InteractionHand_): void;
        swing(): void;
        setDefaultMovementSpeedMultiplier(speed: number): void;
        setTotalMovementSpeedMultiplier(speed: number): void;
        invokeShouldDropLoot(): boolean;
        getLastHurtByPlayerTime(): number;
        setLivingEntityFlagInvoker(arg0: number, arg1: boolean): void;
        callOnEffectUpdated(arg0: $MobEffectInstance, arg1: boolean, arg2: $Entity): void;
        getLastHurtByPlayer(): $Player;
        callActuallyHurt(arg0: $DamageSource_, arg1: number): void;
        callGetSoundVolume(): number;
        callGetDeathSound(): $SoundEvent;
        callGetJumpPower(): number;
        callCheckTotemDeathProtection(arg0: $DamageSource_): boolean;
        create$callSpawnItemParticles(arg0: $ItemStack_, arg1: number): void;
        isJumping(): boolean;
        setJumping(arg0: boolean): void;
        setUseItem(arg0: $ItemStack_): void;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        lastHurtByPlayerTime: number;
        autoSpinAttackItemStack: $ItemStack;
        lerpYRot: number;
        static DEFAULT_BASE_GRAVITY: number;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static USE_ITEM_INTERVAL: number;
        static ENTITY_COUNTER: $AtomicInteger;
        lerpYHeadRot: number;
        ars_Nouveau$motions: $Stack<any>;
        useItem: $ItemStack;
        yHeadRot: number;
        an_isRewinding: boolean;
        noPhysics: boolean;
        fallFlyTicks: number;
        autoSpinAttackDmg: number;
        yo: number;
        static DATA_LIVING_ENTITY_FLAGS: $EntityDataAccessor<number>;
        yBodyRotO: number;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        zza: number;
        rotOffs: number;
        swingingArm: $InteractionHand;
        static ID_TAG: string;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        boardingCooldown: number;
        zo: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        walkDist: number;
        lastHurt: number;
        noCulling: boolean;
        walkAnimation: $WalkAnimationState;
        appliedScale: number;
        yya: number;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        oAttackAnim: number;
        yHeadRotO: number;
        static UUID_TAG: string;
        hurtDuration: number;
        static DEATH_DURATION: number;
        portalProcess: $PortalProcessor;
        dead: boolean;
        verticalCollision: boolean;
        verticalCollisionBelow: boolean;
        static DEFAULT_BABY_SCALE: number;
        eyeHeight: number;
        static ATTRIBUTES_FIELD: string;
        static DEFAULT_BB_HEIGHT: number;
        xxa: number;
        lerpHeadSteps: number;
        flyDist: number;
        ars_nouveau$luminance: number;
        brain: $Brain<never>;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        wasOnFire: boolean;
        autoSpinAttackTicks: number;
        attackAnim: number;
        noActionTime: number;
        zOld: number;
        timeOffs: number;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        static LIVING_ENTITY_FLAG_SPIN_ATTACK: number;
        wasTouchingWater: boolean;
        rotA: number;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        damageContainers: $Stack<$DamageContainer>;
        static ARMOR_SLOT_OFFSET: number;
        run: number;
        swingTime: number;
        static BODY_ARMOR_OFFSET: number;
        uuid: $UUID;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        animStepO: number;
        lastHurtByPlayer: $Player;
        static BOARDING_COOLDOWN: number;
        static SWING_DURATION: number;
        yRotO: number;
        static MIN_MOVEMENT_DISTANCE: number;
        static CONTENTS_SLOT_INDEX: number;
        static BASE_JUMP_POWER: number;
        level: $Level;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        oRun: number;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        hurtTime: number;
        swinging: boolean;
        hurtMarked: boolean;
        attackStrengthTicker: number;
        useItemRemaining: number;
        entityData: $SynchedEntityData;
        static SLEEPING_DIMENSIONS: $EntityDimensions;
        deathTime: number;
        static EQUIPMENT_SLOT_OFFSET: number;
        invulnerableTime: number;
        jumping: boolean;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        irons_lib$transmogPreview: boolean;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static ARMOR_SLOTS: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        static LIVING_ENTITY_FLAG_OFF_HAND: number;
        random: $RandomSource;
        lerpSteps: number;
        static PLAYER_HURT_EXPERIENCE_TIME: number;
        yOld: number;
        static HAND_SLOTS: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        static LIVING_ENTITY_FLAG_IS_USING: number;
        levelCallback: $EntityInLevelCallback;
        static EXTRA_RENDER_CULLING_SIZE_WITH_BIG_HAT: number;
        lerpX: number;
        lerpZ: number;
        lerpY: number;
        lerpXRot: number;
        removeArrowTime: number;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        animStep: number;
        yBodyRot: number;
        blocksBuilding: boolean;
        deathScore: number;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        invulnerableDuration: number;
        removeStingerTime: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        constructor(arg0: $EntityType_<$LivingEntity>, arg1: $Level_);
        get attributes(): $AttributeMap;
        get blocking(): boolean;
        get leashedByEntities(): $Set<any>;
        get leashingEntities(): $Set<any>;
        get mainArm(): $HumanoidArm;
        get immobile(): boolean;
        get ticksUsingItem(): number;
        get usedItemHand(): $InteractionHand;
        get dismountPoses(): $ImmutableList<$Pose>;
        get bedOrientation(): $Direction;
        get fallFlyingTicks(): number;
        get flyingSpeed(): number;
        get jumpBoostPower(): number;
        get autoSpinAttack(): boolean;
        get waterSlowDown(): number;
        get sensitiveToWater(): boolean;
        get armorCoverPercentage(): number;
        get activeEffectsMap(): $Map<$Holder<$MobEffect>, $MobEffectInstance>;
        get invertedHealAndHarm(): boolean;
        get alwaysExperienceDropper(): boolean;
        get lastHurtMobTimestamp(): number;
        get lastHurtByMobTimestamp(): number;
        get baseExperienceReward(): number;
        get lastClimbablePos(): ($BlockPos) | undefined;
        get lastDamageSource(): $DamageSource;
        get currentSwingDuration(): number;
        get armorAndBodyArmorSlots(): $Iterable<$ItemStack>;
        get maxHeadRotationRelativeToBody(): number;
        get suppressingSlidingDownLadder(): boolean;
        get hurtDir(): number;
        get hitbox(): $AABB;
        get scale(): number;
        get baby(): boolean;
        get deadOrDying(): boolean;
        get usingItem(): boolean;
        get offhandItem(): $ItemStack;
        get sleeping(): boolean;
        get affectedByFluids(): boolean;
        get ageScale(): number;
        get lastAttacker(): $LivingEntity;
        set discardFriction(value: boolean);
        get maxAbsorption(): number;
        get activeEffects(): $Collection<$MobEffectInstance>;
        get fallFlying(): boolean;
        get combatTracker(): $CombatTracker;
        get lootTable(): $ResourceKey<$LootTable>;
        get lootTableSeed(): number;
        get soundVolume(): number;
        get voicePitch(): number;
        get killCredit(): $LivingEntity;
        get deathSound(): $SoundEvent;
        get fallSounds(): $LivingEntity$Fallsounds;
        get armorSlots(): $Iterable<$ItemStack>;
        get handSlots(): $Iterable<$ItemStack>;
        get armorValue(): number;
        get allSlots(): $Iterable<$ItemStack>;
        get affectedByPotions(): boolean;
        get useItemRemainingTicks(): number;
        get magicData(): $MagicData;
        get undead(): boolean;
        get potionEffects(): $EntityPotionEffectsJS;
        get totalMovementSpeed(): number;
        get reachDistance(): number;
        set movementSpeedAddition(value: number);
        set defaultMovementSpeedMultiplier(value: number);
        set totalMovementSpeedMultiplier(value: number);
    }
    export class $SpawnGroupData {
    }
    export interface $SpawnGroupData {
    }
    export class $Display$TextDisplay$CachedInfo extends $Record {
        lines(): $List<$Display$TextDisplay$CachedLine>;
        width(): number;
        constructor(arg0: $List_<$Display$TextDisplay$CachedLine_>, arg1: number);
    }
    /**
     * Values that may be interpreted as {@link $Display$TextDisplay$CachedInfo}.
     */
    export type $Display$TextDisplay$CachedInfo_ = { lines?: $List_<$Display$TextDisplay$CachedLine_>, width?: number,  } | [lines?: $List_<$Display$TextDisplay$CachedLine_>, width?: number, ];
    export class $EntityAttachments$Builder {
        build(arg0: number, arg1: number): $EntityAttachments;
        attach(arg0: $EntityAttachment_, arg1: $Vec3_): $EntityAttachments$Builder;
        attach(arg0: $EntityAttachment_, arg1: number, arg2: number, arg3: number): $EntityAttachments$Builder;
        constructor();
    }
    export class $EntityEvent {
        static STOP_ATTACKING: number;
        static REDUCED_DEBUG_INFO: number;
        static OFFER_FLOWER: number;
        static MAINHAND_BREAK: number;
        static DEATH: number;
        static DOLPHIN_LOOKING_FOR_TREASURE: number;
        static JUMP: number;
        static SHAKE_WETNESS: number;
        static SILVERFISH_MERGE_ANIM: number;
        static TRUSTING_SUCCEEDED: number;
        static HONEY_SLIDE: number;
        static HEAD_BREAK: number;
        static STOP_OFFER_FLOWER: number;
        static TRUSTING_FAILED: number;
        static EAT_GRASS: number;
        static TALISMAN_ACTIVATE: number;
        static TENDRILS_SHIVER: number;
        static SONIC_CHARGE: number;
        static OFFHAND_BREAK: number;
        static FEET_BREAK: number;
        static PERMISSION_LEVEL_GAMEMASTERS: number;
        static VILLAGER_ANGRY: number;
        static CANCEL_SHAKE_WETNESS: number;
        static LOVE_HEARTS: number;
        static ZOMBIE_CONVERTING: number;
        static PERMISSION_LEVEL_ALL: number;
        static POOF: number;
        static RAVAGER_STUNNED: number;
        static TELEPORT: number;
        static FISHING_ROD_REEL_IN: number;
        static ARMADILLO_PEEK: number;
        static SQUID_ANIM_SYNCH: number;
        static GUARDIAN_ATTACK_SOUND: number;
        static START_RAM: number;
        static VILLAGER_HAPPY: number;
        static SHIELD_DISABLED: number;
        static ARMORSTAND_WOBBLE: number;
        static IN_LOVE_HEARTS: number;
        static BODY_BREAK: number;
        static START_ATTACKING: number;
        static FIREWORKS_EXPLODE: number;
        static ATTACK_BLOCKED: number;
        static USE_ITEM_COMPLETE: number;
        static TAMING_FAILED: number;
        static SNIFFER_DIGGING_SOUND: number;
        static CHEST_BREAK: number;
        static END_RAM: number;
        static PERMISSION_LEVEL_ADMINS: number;
        static TAMING_SUCCEEDED: number;
        static FOX_EAT: number;
        static FULL_DEBUG_INFO: number;
        static PERMISSION_LEVEL_OWNERS: number;
        static LEGS_BREAK: number;
        static SWAP_HANDS: number;
        static PERMISSION_LEVEL_MODERATORS: number;
        static VILLAGER_SWEAT: number;
        static HONEY_JUMP: number;
        static WITCH_HAT_MAGIC: number;
        constructor();
    }
    export class $Entity extends $AttachmentHolder implements $SyncedDataHolder, $Nameable, $EntityAccess$1, $CommandSource, $ScoreHolder, $IEntityExtension, $EntityAccessor, $EntityTickerAccessor, $FluidLogicAccessor, $EntityExtension$2, $EntityAccessor$4, $ExtensionHolder, $EntityAccessor$2, $EntityAccessor$8, $EntityExtension, $IsInsideStructureTracker$Access, $EntityAccessor$1, $Cullable, $AccessorEntity$1, $FluidWalkGraceAccessor, $AccessorEntity, $EMFEntity, $ETFEntity, $EntityAccessor$3, $AccessorEntity$2, $EntityAccessor$7, $IRewindable, $LambDynamicLight, $DynamicLightSource, $EntityKJS, $EntityStickExtension, $EntityExtension$1, $EntityExtension$3, $EntityAccessor$5, $IDataManager, $Endimatable, $AzAnimatorAccessor<any, any>, $EntityAccess, $EntityAccessor$6, $IEntity, $EntityMovementExtension {
        getSlot(arg0: number): $SlotAccess;
        getName(): $Component;
        remove(arg0: $Entity$RemovalReason_): void;
        load(arg0: $CompoundTag_): void;
        position(): $Vec3;
        getValue(arg0: $TrackedData<any>): $Object;
        getTypeName(): $Component;
        clean(): void;
        isAlive(): boolean;
        getId(): number;
        save(arg0: $CompoundTag_): boolean;
        setValue(arg0: $TrackedData<any>, arg1: $Object): void;
        getEntityType(): $EntityType<never>;
        is(arg0: $Entity): boolean;
        getEntries(arg0: boolean): $Set<any>;
        pick(arg0: number, arg1: number, arg2: boolean): $HitResult;
        isActive(): boolean;
        collide(arg0: $Vec3_): $Vec3;
        rotate(arg0: $Rotation_): number;
        move(arg0: $MoverType_, arg1: $Vec3_): void;
        addMotion(arg0: number, arg1: number, arg2: number): void;
        push(arg0: $Vec3_): void;
        push(arg0: $Entity): void;
        getDimensions(arg0: $Pose_): $EntityDimensions;
        setLevel(arg0: $Level_): void;
        getDisplayName(): $Component;
        isDirty(): boolean;
        getExtension(key: $Object, type: $Class<any>): $Object;
        isSupportedBy(arg0: $BlockPos_): boolean;
        mirror(arg0: $Mirror_): number;
        hasPermissions(arg0: number): boolean;
        getCapability<T, C>(arg0: $EntityCapability<T, C>, arg1: C): T;
        getCapability<T>(arg0: $EntityCapability<T, void>): T;
        setExtension(key: $Object, value: $Object): void;
        getPosition(arg0: number): $Vec3;
        kill(): void;
        getY(arg0: number): number;
        getY(): number;
        discard(): void;
        setId(arg0: number): void;
        setUUID(arg0: $UUID_): void;
        getCommandSenderWorld(): $Level;
        sable$getCollisionInfo(): $SubLevelEntityCollision$CollisionInfo;
        sable$vanillaCollide(arg0: $Vec3_): $Vec3;
        sable$getPlotPosition(): $Vec3;
        sable$getInBlockStatePos(): $BlockPos;
        sable$setPlotPosition(arg0: $Vec3_): void;
        /**
         * @deprecated
         */
        getBlockStateOnLegacy(): $BlockState;
        wrapMethod$gen000$ars_nouveau$wrapGravity(arg0: $Operation_<any>): number;
        absMoveTo(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void;
        absMoveTo(arg0: number, arg1: number, arg2: number): void;
        maxUpStep(): number;
        getPose(): $Pose;
        hasPose(arg0: $Pose_): boolean;
        getOnPos(): $BlockPos;
        getOnPos(arg0: number): $BlockPos;
        setRot(arg0: number, arg1: number): void;
        sable$plotLerpTo(arg0: $Vec3_, arg1: number): void;
        setLuminance(luminance: number): void;
        getLuminance(): number;
        dynamicLightTick(): void;
        distanceToSqr(arg0: number, arg1: number, arg2: number): number;
        distanceToSqr(arg0: $Vec3_): number;
        /**
         * Measures the **square** of a distance of entity to another entity.
         */
        distanceToEntitySqr(arg0: $Entity): number;
        /**
         * @deprecated
         */
        isEyeInFluid(arg0: $TagKey_<$Fluid>): boolean;
        getBlockStateOn(): $BlockState;
        rideTick(): void;
        canFreeze(): boolean;
        lerpTo(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        isPushable(): boolean;
        getEyeY(): number;
        stopRiding(): void;
        isPickable(): boolean;
        lerpHeadTo(arg0: number, arg1: number): void;
        getGravity(): number;
        isFree(arg0: number, arg1: number, arg2: number): boolean;
        isInLava(): boolean;
        setYHeadRot(arg0: number): void;
        lerpTargetX(): number;
        isShiftKeyDown(): boolean;
        lerpTargetZ(): number;
        /**
         * Sets the entity's body yaw.
         */
        setBodyYaw(arg0: number): void;
        isVisuallySwimming(): boolean;
        lerpTargetYRot(): number;
        recreateFromPacket(arg0: $ClientboundAddEntityPacket): void;
        makeBoundingBox(): $AABB;
        igniteForTicks(arg0: number): void;
        lerpTargetY(): number;
        lerpTargetXRot(): number;
        canUsePortal(arg0: boolean): boolean;
        getViewYRot(arg0: number): number;
        isEffectiveAi(): boolean;
        /**
         * @deprecated
         */
        getFluidHeight(arg0: $TagKey_<$Fluid>): number;
        moveRelative(arg0: number, arg1: $Vec3_): void;
        resetFallDistance(): void;
        getInBlockState(): $BlockState;
        setTicksFrozen(arg0: number): void;
        getFluidTypeHeight(arg0: $FluidType_): number;
        isFullyFrozen(): boolean;
        isSprinting(): boolean;
        isPassenger(): boolean;
        addDeltaMovement(arg0: $Vec3_): void;
        shouldShowName(): boolean;
        getBlockJumpFactor(): number;
        getDefaultGravity(): number;
        refreshDimensions(): void;
        removeTag(arg0: string): boolean;
        reapplyPosition(): void;
        damageSources(): $DamageSources;
        addAdditionalSaveData(arg0: $CompoundTag_): void;
        readAdditionalSaveData(arg0: $CompoundTag_): void;
        sendSystemMessage(arg0: $Component_): void;
        killedEntity(arg0: $ServerLevel, arg1: $LivingEntity): boolean;
        getEncodeId(): string;
        saveWithoutId(arg0: $CompoundTag_): $CompoundTag;
        getEyeInFluidType(): $FluidType;
        /**
         * @deprecated
         */
        isPushedByFluid(): boolean;
        getForgePersistentData(): $CompoundTag;
        getPickResult(): $ItemStack;
        onAddedToLevel(): void;
        canStartSwimming(): boolean;
        setOnGround(arg0: boolean): void;
        isAddedToLevel(): boolean;
        onRemovedFromLevel(): void;
        getCustomName(): $Component;
        createCommandSourceStack(): $CommandSourceStack;
        handler$gen000$ars_nouveau$getTeamColor(arg0: $CallbackInfoReturnable<any>): void;
        handler$hfp000$sliceanddice$baseTick(arg0: $CallbackInfo): void;
        handler$ggg001$ars_nouveau$onRemove(arg0: $CallbackInfo): void;
        getBlockSpeedFactor(): number;
        isInWaterRainOrBubble(): boolean;
        setTimeout(): void;
        ars_nouveau$dynamicLightTick(): void;
        static getCollisionHorizontalEscapeVector(arg0: number, arg1: number, arg2: number): $Vec3;
        ars_nouveau$getDynamicLightZ(): number;
        ars_nouveau$getDynamicLightWorld(): $Level;
        ars_nouveau$resetDynamicLight(): void;
        fudgePositionAfterSizeChange(arg0: $EntityDimensions_): boolean;
        updateFluidHeightAndDoFluidPushing(): void;
        /**
         * @deprecated
         */
        updateFluidHeightAndDoFluidPushing(arg0: $TagKey_<$Fluid>, arg1: number): boolean;
        subtleEffects$getLastTouchedFluid(): $FluidDefinition;
        hasExactlyOnePlayerPassenger(): boolean;
        subtleEffects$setLastTouchedFluid(arg0: $FluidDefinition_): void;
        ars_nouveau$getDynamicLightX(): number;
        sable$setLastTrackingSubLevelID(arg0: $UUID_): void;
        ars_nouveau$updateDynamicLight(arg0: $LevelRenderer): boolean;
        ars_nouveau$getDynamicLightY(): number;
        getIsInsideStructureTracker(): $IsInsideStructureTracker;
        updateDynamicLightPreviousCoordinates(): void;
        ars_nouveau$shouldUpdateDynamicLight(): boolean;
        lambdynlights$setTrackedLitChunkPos(trackedLitChunkPos: $LongSet): void;
        ars_nouveau$scheduleTrackedChunksRebuild(arg0: $LevelRenderer): void;
        lambdynlights$getTrackedLitChunkPos(): $LongSet;
        tick(): void;
        isVisuallyCrawling(): boolean;
        placePortalTicket(arg0: $BlockPos_): void;
        static getViewScale(): number;
        setAsInsidePortal(arg0: $Portal_, arg1: $BlockPos_): void;
        addPassenger(arg0: $Entity): void;
        static setViewScale(arg0: number): void;
        shouldBlockExplode(arg0: $Explosion, arg1: $BlockGetter, arg2: $BlockPos_, arg3: $BlockState_, arg4: number): boolean;
        getFirstPassenger(): $Entity;
        getScoreboardName(): string;
        canAddPassenger(arg0: $Entity): boolean;
        getAttachments(): $EntityAttachments;
        isInvisibleTo(arg0: $Player): boolean;
        makeStuckInBlock(arg0: $BlockState_, arg1: $Vec3_): void;
        canControlVehicle(): boolean;
        canCollideWith(arg0: $Entity): boolean;
        hasPassenger(arg0: $Predicate_<$Entity>): boolean;
        hasPassenger(arg0: $Entity): boolean;
        getRotationVector(): $Vec2;
        changeDimension(arg0: $DimensionTransition_): $Entity;
        showVehicleHealth(): boolean;
        positionRider(arg0: $Entity): void;
        positionRider(arg0: $Entity, arg1: $Entity$MoveFunction_): void;
        canBeCollidedWith(): boolean;
        removeVehicle(): void;
        removePassenger(arg0: $Entity): void;
        isDescending(): boolean;
        setSwimming(arg0: boolean): void;
        copyPosition(arg0: $Entity): void;
        startRiding(arg0: $Entity): boolean;
        startRiding(arg0: $Entity, arg1: boolean): boolean;
        isAttackable(): boolean;
        setInvulnerable(arg0: boolean): void;
        getPickRadius(): number;
        setShiftKeyDown(arg0: boolean): void;
        onAboveBubbleCol(arg0: boolean): void;
        restoreFrom(arg0: $Entity): void;
        veil$getEmitters(): $List<any>;
        onlyOpCanSetNbt(): boolean;
        isAlwaysTicking(): boolean;
        setFluidTypeHeight(arg0: $FluidType_, arg1: number): void;
        veil$addEmitter(arg0: $ParticleEmitter): void;
        /**
         * @deprecated
         */
        fixupDimensions(): void;
        broadcastToPlayer(arg0: $ServerPlayer): boolean;
        setLevelCallback(arg0: $EntityInLevelCallback): void;
        getKnownMovement(): $Vec3;
        startSeenByPlayer(arg0: $ServerPlayer): void;
        checkDespawn(): void;
        acceptsFailure(): boolean;
        setIsInPowderSnow(arg0: boolean): void;
        shouldInformAdmins(): boolean;
        getAddEntityPacket(arg0: $ServerEntity): $Packet<$ClientGamePacketListener>;
        shouldBeSaved(): boolean;
        trackingPosition(): $Vec3;
        teleportRelative(arg0: number, arg1: number, arg2: number): void;
        createHoverEvent(): $HoverEvent;
        onExplosionHit(arg0: $Entity): void;
        getPermissionLevel(): number;
        unsetRemoved(): void;
        stopSeenByPlayer(arg0: $ServerPlayer): void;
        getRootVehicle(): $Entity;
        mayInteract(arg0: $Level_, arg1: $BlockPos_): boolean;
        getRemovalReason(): $Entity$RemovalReason;
        ignoreExplosion(arg0: $Explosion): boolean;
        getMotionDirection(): $Direction;
        getLeashOffset(arg0: number): $Vec3;
        getLeashOffset(): $Vec3;
        acceptsSuccess(): boolean;
        emf$isAlive(): boolean;
        getDynamicLightY(): number;
        emf$isSprinting(): boolean;
        emf$isOnFire(): boolean;
        setRewinding(arg0: boolean): void;
        getDynamicLightId(): number;
        emf$getVelocity(): $Vec3;
        isForcedVisible(): boolean;
        emf$getPitch(): number;
        emf$isSneaking(): boolean;
        emf$hasVehicle(): boolean;
        emf$getTypeString(): string;
        setFusionModel(layerIndex: number, model: $Triple_<any, any, any>): void;
        getDynamicLightX(): number;
        emf$getVariableMap(): $Map<any, any>;
        getFusionModel(layerIndex: number): $Triple<any, any, any>;
        emf$isInLava(): boolean;
        emf$isOnGround(): boolean;
        emf$hasPassengers(): boolean;
        isRewinding(): boolean;
        emf$isInvisible(): boolean;
        getDynamicLightZ(): number;
        emf$isGlowing(): boolean;
        isOutOfCamera(): boolean;
        resetDynamicLight(): void;
        emf$prevPitch(): number;
        setOutOfCamera(value: boolean): void;
        getEndimatedState(): $Endimatable$EndimatedState;
        setAnimator(arg0: $AzAnimator<any, any>): void;
        setTurretPos(arg0: $BlockPos_): void;
        sable$setPosField(arg0: $Vec3_): void;
        getAnimatorOrNull(): $AzAnimator<any, any>;
        getTurretPos(): $BlockPos;
        getDirtyEntries(): $Set<any>;
        chunkPosition(): $ChunkPos;
        modifyReturnValue$iik000$artifacts$isInvulnerableTo(original: boolean, damageSource: $DamageSource_): boolean;
        handler$eca001$yumi_mc_core$yumi$onPopulateCrashDetails(crashReportCategory: $CrashReportCategory, ci: $CallbackInfo): void;
        handler$hmb000$sable$updateFluidHeightAndDoFluidPushing(arg0: $TagKey_<any>, arg1: number, arg2: $CallbackInfoReturnable<any>): void;
        modifyReturnValue$dep000$blazinghot$isInLavaInjector(original: boolean): boolean;
        handler$hik000$sable$onPositionRider(arg0: $Entity, arg1: $CallbackInfo): void;
        handler$khj001$createdieselgenerators$load(arg0: $CompoundTag_, arg1: $CallbackInfo): void;
        redirect$hik000$sable$fixPassengerSaving(arg0: $CompoundTag_, arg1: string, arg2: $Tag_): $Tag;
        handler$ggg006$ars_nouveau$onTick(arg0: $CallbackInfo): void;
        handler$keb000$axiom$onTurn(d: number, e: number, ci: $CallbackInfo): void;
        handler$ggg000$ars_nouveau$removed(arg0: $CallbackInfo): void;
        handler$hjb000$sable$tickInject(arg0: $CallbackInfo): void;
        handler$gfm005$ars_nouveau$onTick(arg0: $CallbackInfo): void;
        moveTo(arg0: number, arg1: number, arg2: number): void;
        moveToBlockPos(arg0: $BlockPos_, arg1: number, arg2: number): void;
        moveTo(arg0: $Vec3_, arg1: number, arg2: number): void;
        setPositionAndRotation(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void;
        moveTo(arg0: $Vec3_): void;
        isRemoved(): boolean;
        isFlapping(): boolean;
        onFlap(): void;
        getPassengerRidingPosition(arg0: $Entity): $Vec3;
        calculateViewVector(arg0: number, arg1: number): $Vec3;
        getRemainingFireTicks(): number;
        checkSupportingBlock(arg0: boolean, arg1: $Vec3_): void;
        setOnGroundWithMovement(arg0: boolean, arg1: $Vec3_): void;
        limitPistonMovement(arg0: $Vec3_): $Vec3;
        maybeBackOffFromEdge(arg0: $Vec3_, arg1: $MoverType_): $Vec3;
        setSharedFlagOnFire(arg0: boolean): void;
        setRemainingFireTicks(arg0: number): void;
        handler$bin000$veil$remove(arg0: $CallbackInfo): void;
        getDimensionChangingDelay(): number;
        spawnSprintParticle(): void;
        processPortalCooldown(): void;
        handler$hhd000$sable$checkInsideBlocks(arg0: $CallbackInfo): void;
        wrapOperation$hjb000$sable$moveInject(arg0: $Entity, arg1: boolean, arg2: $Vec3_, arg3: $Operation_<any>): void;
        redirect$hjb000$sable$collideRedirect(arg0: $Entity, arg1: $Vec3_): $Vec3;
        handler$epe000$relics$getBlockSpeedFactor(arg0: $CallbackInfoReturnable<any>): void;
        updateInWaterStateAndDoFluidPushing(): boolean;
        wrapOperation$hjb000$sable$updateEntityAfterFallOn(arg0: $Block_, arg1: $BlockGetter, arg2: $Entity, arg3: $Operation_<any>): void;
        handler$gic002$lambdynlights_runtime$onRemove(ci: $CallbackInfo): void;
        handler$jea000$apotheosis$apoth_getTeamColor(arg0: $CallbackInfoReturnable<any>): void;
        handler$jhg000$irons_spellbooks$changeGlowOutline(arg0: $CallbackInfoReturnable<any>): void;
        wrapOperation$hmb000$sable$occludeFluidOnEyes(arg0: $Level_, arg1: $BlockPos_, arg2: $Operation_<any>): $FluidState;
        handler$gfm000$ars_nouveau$anSetDeltaMovement(arg0: number, arg1: number, arg2: number, arg3: $CallbackInfo): void;
        handler$gfm000$ars_nouveau$anSetDeltaMovement(arg0: $Vec3_, arg1: $CallbackInfo): void;
        handler$kck000$axiom$isIgnoringBlockTriggers(cir: $CallbackInfoReturnable<any>): void;
        handler$jgi000$irons_spellbooks$isInvisibleTo(arg0: $Player, arg1: $CallbackInfoReturnable<any>): void;
        lerpPositionAndRotationStep(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        getDismountLocationForPassenger(arg0: $LivingEntity): $Vec3;
        /**
         * Gets the entity's body yaw (if the entity is a `LivingEntity`), or the entity's visual rotation (if the entity is an item entity or an item frame).
         */
        getBodyYaw(): number;
        isControlledByLocalInstance(): boolean;
        getPassengerAttachmentPoint(arg0: $Entity, arg1: $EntityDimensions_, arg2: number): $Vec3;
        getRandomY(): number;
        gameEvent(arg0: $Holder_<$GameEvent>, arg1: $Entity): void;
        gameEvent(arg0: $Holder_<$GameEvent>): void;
        isDiscrete(): boolean;
        getRandomZ(arg0: number): number;
        getRandomX(arg0: number): number;
        isSilent(): boolean;
        getRandom(): $RandomSource;
        markHurt(): void;
        setPose(arg0: $Pose_): void;
        playSound(arg0: $SoundEvent_): void;
        playSound(arg0: $SoundEvent_, arg1: number, arg2: number): void;
        getServer(): $MinecraftServer;
        onGround(): boolean;
        getVehicle(): $Entity;
        hasCustomName(): boolean;
        etf$getUuid(): $UUID;
        etf$getWorld(): $Level;
        etf$canBeBright(): boolean;
        etf$hasCustomName(): boolean;
        etf$getVelocity(): $Vec3;
        etf$getType(): $EntityType<any>;
        etf$getHandItems(): $Iterable<any>;
        etf$distanceTo(entity: $Entity): number;
        getBoundingBox(): $AABB;
        etf$getArmorItems(): $Iterable<any>;
        getBbHeight(): number;
        etf$getPose(): $Pose;
        etf$getCustomName(): $Component;
        etf$isBlockEntity(): boolean;
        etf$getBlockPos(): $BlockPos;
        etf$getBlockY(): number;
        etf$getEntityKey(): string;
        etf$getOptifineId(): number;
        canTrample(arg0: $BlockState_, arg1: $BlockPos_, arg2: number): boolean;
        isAlliedTo(arg0: $Team): boolean;
        isOnSameTeam(arg0: $Entity): boolean;
        revive(): void;
        getTeam(): $PlayerTeam;
        dismountTo(arg0: number, arg1: number, arg2: number): void;
        sable$setTrackingSubLevel(arg0: $SubLevel): void;
        canChangeDimensions(arg0: $Level_, arg1: $Level_): boolean;
        getPistonPushReaction(): $PushReaction;
        moveTowardsClosestSpace(arg0: number, arg1: number, arg2: number): void;
        isSuppressingBounce(): boolean;
        hasControllingPassenger(): boolean;
        hasIndirectPassenger(arg0: $Entity): boolean;
        onInsideBubbleColumn(arg0: boolean): void;
        touchingUnloadedChunk(): boolean;
        getRopeHoldPosition(arg0: number): $Vec3;
        countPlayerPassengers(): number;
        skipAttackInteraction(arg0: $Entity): boolean;
        getControlledVehicle(): $Entity;
        isIgnoringBlockTriggers(): boolean;
        dismountsUnderwater(): boolean;
        getSelfAndPassengers(): $Stream<any>;
        displayFireAnimation(): boolean;
        getHandHoldingItemAngle(arg0: $Item_): $Vec3;
        isSteppingCarefully(): boolean;
        handler$jgi001$irons_spellbooks$isAlliedTo(arg0: $Entity, arg1: $CallbackInfoReturnable<any>): void;
        handler$ehj000$familiarslib$isAlliedTo(arg0: $Entity, arg1: $CallbackInfoReturnable<any>): void;
        setInvisible(arg0: boolean): void;
        addTag(arg0: string): boolean;
        unRide(): void;
        setRemoved(arg0: $Entity$RemovalReason_): void;
        closerThan(arg0: $Entity, arg1: number): boolean;
        closerThan(arg0: $Entity, arg1: number, arg2: number): boolean;
        nextStep(): number;
        getTags(): $Set<string>;
        isVehicle(): boolean;
        setPosRaw(arg0: number, arg1: number, arg2: number): void;
        isOnRails(): boolean;
        lavaHurt(): void;
        isSwimming(): boolean;
        turn(arg0: number, arg1: number): void;
        handler$khj000$createdieselgenerators$save(arg0: $CompoundTag_, arg1: $CallbackInfoReturnable<any>): void;
        wrapOperation$hmb000$sable$inWaterCheck(arg0: $Entity, arg1: boolean, arg2: $Operation_<any>): void;
        handler$iec000$sable$subLevelFluidOnEyes(arg0: $CallbackInfo): void;
        handler$hmg000$sable$calculateViewVector(arg0: number, arg1: number, arg2: $CallbackInfoReturnable<any>): void;
        canSpawnSprintParticle(): boolean;
        shouldRenderAtSqrDistance(arg0: number): boolean;
        isHorizontalCollisionMinor(arg0: $Vec3_): boolean;
        processFlappingMovement(): void;
        getMovementEmission(): $Entity$MovementEmission;
        fillCrashReportCategory(arg0: $CrashReportCategory): void;
        doWaterSplashEffect(): void;
        isPassengerOfSameVehicle(arg0: $Entity): boolean;
        canBeHitByProjectile(): boolean;
        getVehicleAttachmentPoint(arg0: $Entity): $Vec3;
        getNearestViewDirection(): $Direction;
        /**
         * @deprecated
         */
        couldAcceptPassenger(): boolean;
        setCustomNameVisible(arg0: boolean): void;
        repositionEntityAfterLoad(): boolean;
        adjustSpawnLocation(arg0: $ServerLevel, arg1: $BlockPos_): $BlockPos;
        playCombinationStepSounds(arg0: $BlockState_, arg1: $BlockState_, arg2: $BlockPos_, arg3: $BlockPos_): void;
        playMuffledStepSound(arg0: $BlockState_, arg1: $BlockPos_): void;
        emf$getZ(): number;
        emf$getX(): number;
        emf$isWet(): boolean;
        emf$getYaw(): number;
        getMotions(): $Stack<any>;
        setCulled(value: boolean): void;
        emf$prevY(): number;
        isCulled(): boolean;
        emf$prevX(): number;
        emf$prevZ(): number;
        emf$getY(): number;
        emf$age(): number;
        setDataMap(arg0: $Map_<any, any>): void;
        getPos(): $Position;
        getDataMap(): $Map<any, any>;
        lerpMotion(arg0: number, arg1: number, arg2: number): void;
        getForward(): $Vec3;
        thunderHit(arg0: $ServerLevel, arg1: $LightningBolt): void;
        canRide(arg0: $Entity): boolean;
        isFreezing(): boolean;
        deflection(arg0: $Projectile): $ProjectileDeflection;
        canSprint(): boolean;
        distanceTo(arg0: $Entity): number;
        etf$getNbt(): $CompoundTag;
        getBbWidth(): number;
        isOnFire(): boolean;
        setAirSupply(arg0: number): void;
        checkInsideBlocks(): void;
        getSwimSplashSound(): $SoundEvent;
        isNoGravity(): boolean;
        isInWaterOrRain(): boolean;
        isInWaterOrBubble(): boolean;
        setOldPosAndRot(): void;
        getEyeHeight(arg0: $Pose_): number;
        getEyeHeight(): number;
        setCustomName(arg0: $Component_): void;
        playSwimSound(arg0: number): void;
        dampensVibrations(): boolean;
        setNoGravity(arg0: boolean): void;
        applyGravity(): void;
        saveAsPassenger(arg0: $CompoundTag_): boolean;
        newDoubleList(...arg0: number[]): $ListTag;
        playStepSound(arg0: $BlockPos_, arg1: $BlockState_): void;
        setGlowing(arg0: boolean): void;
        onInsideBlock(arg0: $BlockState_): void;
        playerTouch(arg0: $Player): void;
        getViewXRot(arg0: number): number;
        newFloatList(...arg0: number[]): $ListTag;
        isCrouching(): boolean;
        getUpVector(arg0: number): $Vec3;
        shouldRender(arg0: number, arg1: number, arg2: number): boolean;
        getSwimSound(): $SoundEvent;
        static collideBoundingBox(arg0: $Entity, arg1: $Vec3_, arg2: $AABB_, arg3: $Level_, arg4: $List_<$VoxelShape>): $Vec3;
        absRotateTo(arg0: number, arg1: number): void;
        calculateUpVector(arg0: number, arg1: number): $Vec3;
        getEntityData(): $SynchedEntityData;
        waterSwimSound(): void;
        onClientRemoval(): void;
        isColliding(arg0: $BlockPos_, arg1: $BlockState_): boolean;
        onPassengerTurned(arg0: $Entity): void;
        getTeamColor(): number;
        getPositionCodec(): $VecDeltaCodec;
        handlePortal(): void;
        updateSwimming(): void;
        getFireImmuneTicks(): number;
        ejectPassengers(): void;
        checkBelowWorld(): void;
        setPortalCooldown(): void;
        setPortalCooldown(arg0: number): void;
        isOnPortalCooldown(): boolean;
        getPortalCooldown(): number;
        hasGlowingTag(): boolean;
        setBoundingBox(arg0: $AABB_): void;
        igniteForSeconds(arg0: number): void;
        /**
         * @deprecated
         */
        getOnPosLegacy(): $BlockPos;
        getPersistentData(): $CompoundTag;
        baseTick(): void;
        setPos(arg0: $Vec3_): void;
        setPos(arg0: number, arg1: number, arg2: number): void;
        isInWater(): boolean;
        fireImmune(): boolean;
        isInWall(): boolean;
        clearFire(): void;
        isInLiquid(): boolean;
        getBlockPosBelowThatAffectsMyMovement(): $BlockPos;
        etf$getScoreboardTeam(): $Team;
        etf$getItemsEquipped(): $Iterable<any>;
        etf$getOptifineVehicleId(): number;
        getLightProbePosition(arg0: number): $Vec3;
        sable$getTrackingSubLevel(): $SubLevel;
        getHorizontalFacing(): $Direction;
        isSpectator(): boolean;
        blockPosition(): $BlockPos;
        registryAccess(): $RegistryAccess;
        isGlowing(): boolean;
        isUnderWater(): boolean;
        getLookAngle(): $Vec3;
        getViewVector(arg0: number): $Vec3;
        getEyePosition(): $Vec3;
        getEyePosition(arg0: number): $Vec3;
        getZ(): number;
        getZ(arg0: number): number;
        getX(): number;
        getX(arg0: number): number;
        interactAt(arg0: $Player, arg1: $Vec3_, arg2: $InteractionHand_): $InteractionResult;
        getUuid(): $UUID;
        interact(arg0: $Player, arg1: $InteractionHand_): $InteractionResult;
        getBlockX(): number;
        getBlockY(): number;
        getBlockZ(): number;
        lookAt(arg0: $EntityAnchorArgument$Anchor_, arg1: $Vec3_): void;
        subtleEffects$cancelNextWaterSplash(): void;
        subtleEffects$getFluidDefinitionHeight(): $Object2DoubleMap<any>;
        handler$hhe000$sable$recreateFromPacket(arg0: $ClientboundAddEntityPacket, arg1: $CallbackInfo): void;
        isInFluidType(arg0: $BiPredicate_<$FluidType, number>, arg1: boolean): boolean;
        isInFluidType(): boolean;
        checkFallDamage(arg0: number, arg1: boolean, arg2: $BlockState_, arg3: $BlockPos_): void;
        getDeltaMovement(): $Vec3;
        extinguish(): void;
        getTicksFrozen(): number;
        getAirSupply(): number;
        getPercentFrozen(): number;
        getMaxAirSupply(): number;
        defineSynchedData(arg0: $SynchedEntityData$Builder): void;
        getSoundSource(): $SoundSource;
        isInvisible(): boolean;
        getStringUuid(): string;
        getSharedFlag(arg0: number): boolean;
        setSharedFlag(arg0: number, arg1: boolean): void;
        isInvulnerableTo(arg0: $DamageSource_): boolean;
        isInvulnerable(): boolean;
        sable$getLastTrackingSubLevelID(): $UUID;
        captureDrops(): $Collection<$ItemEntity>;
        captureDrops(arg0: $Collection_<$ItemEntity>): $Collection<$ItemEntity>;
        spawnAtLocation(arg0: $ItemStack_, arg1: number): $ItemEntity;
        spawnAtLocation(arg0: $ItemStack_): $ItemEntity;
        setDeltaMovement(arg0: $Vec3_): void;
        setMotion(arg0: number, arg1: number, arg2: number): void;
        getWeaponItem(): $ItemStack;
        getYHeadRot(): number;
        awardKillScore(arg0: $Entity, arg1: number, arg2: $DamageSource_): void;
        handleDamageEvent(arg0: $DamageSource_): void;
        causeFallDamage(arg0: number, arg1: number, arg2: $DamageSource_): boolean;
        getMaxFallDistance(): number;
        onBelowWorld(): void;
        handleEntityEvent(arg0: number): void;
        setSprinting(arg0: boolean): void;
        animateHurt(arg0: number): void;
        getControllingPassenger(): $LivingEntity;
        syncPacketPositionCodec(arg0: number, arg1: number, arg2: number): void;
        getMaxHeightFluidType(): $FluidType;
        onSyncedDataUpdated(arg0: $List_<$SynchedEntityData$DataValue_<never>>): void;
        onSyncedDataUpdated(arg0: $EntityDataAccessor_<never>): void;
        getBoundingBoxForCulling(): $AABB;
        getPreciseBodyRotation(arg0: number): number;
        getRelativePortalPosition(arg0: $Direction$Axis_, arg1: $BlockUtil$FoundRectangle): $Vec3;
        getFluidJumpThreshold(): number;
        getTicksRequiredToFreeze(): number;
        isCustomNameVisible(): boolean;
        checkSlowFallDistance(): void;
        tryCheckInsideBlocks(): void;
        localvar$ein000$apothic_attributes$apoth_checkFallDamageWithGravity(arg0: number): number;
        subtleEffects$getTickers(): $Int2ObjectMap<any>;
        shouldFusionRecomputeModel(layerIndex: number): boolean;
        markFusionRecomputeModels(): void;
        getDynamicLightPrevY(): number;
        getIndirectPassengers(): $Iterable<any>;
        getDynamicLightPrevX(): number;
        relics$hasFluidWalkGrace(): boolean;
        getLastDynamicLuminance(): number;
        setLastDynamicLuminance(luminance: number): void;
        emf$isTouchingWater(): boolean;
        getDynamicLightPrevZ(): number;
        sable$getCollisionContext(): $TheFasterEntityCollisionContext;
        sable$setPosSuperRaw(arg0: $Vec3_): void;
        ars_nouveau$getLuminance(): number;
        getDynamicLightLevel(): $Level;
        getPassengersAndSelf(): $Stream<any>;
        updateInWaterStateAndDoWaterCurrentPushing(): void;
        setSilent(arg0: boolean): void;
        isInRain(): boolean;
        /**
         * @deprecated
         */
        getLightLevelDependentMagicValue(): number;
        static getDefaultPassengerAttachmentPoint(arg0: $Entity, arg1: $Entity, arg2: $EntityAttachments): $Vec3;
        handler$hik000$sable$moveRelative(arg0: number, arg1: $Vec3_, arg2: $CallbackInfo): void;
        handler$hjb000$sable$moveInject(arg0: $MoverType_, arg1: $Vec3_, arg2: $CallbackInfo): void;
        getPrimaryStepSoundBlockPos(arg0: $BlockPos_): $BlockPos;
        getSwimHighSpeedSplashSound(): $SoundEvent;
        handler$imn000$blueprint$read(arg0: $CompoundTag_, arg1: $CallbackInfo): void;
        handler$hik000$sable$onRidingTick(arg0: $CallbackInfo): void;
        removeAfterChangingDimensions(): void;
        updateDynamicGameEventListener(arg0: $BiConsumer_<$DynamicGameEventListener<never>, $ServerLevel>): void;
        getBlockExplosionResistance(arg0: $Explosion, arg1: $BlockGetter, arg2: $BlockPos_, arg3: $BlockState_, arg4: $FluidState, arg5: number): number;
        playEntityOnFireExtinguishedSound(): void;
        alwaysAccepts(): boolean;
        getFeedbackDisplayName(): $Component;
        hasCustomOutlineRendering(arg0: $Player): boolean;
        canBeRiddenUnderFluidType(arg0: $FluidType_, arg1: $Entity): boolean;
        getSoundFromFluidType(arg0: $FluidType_, arg1: $SoundAction): $SoundEvent;
        copyAttachmentsFrom(arg0: $Entity, arg1: boolean): void;
        getFluidMotionScale(arg0: $FluidType_): number;
        canHydrateInFluidType(arg0: $FluidType_): boolean;
        canFluidExtinguish(arg0: $FluidType_): boolean;
        canSwimInFluidType(arg0: $FluidType_): boolean;
        isPushedByFluid(arg0: $FluidType_): boolean;
        /**
         * @deprecated
         */
        deserializeNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        shouldRiderSit(): boolean;
        canRiderInteract(): boolean;
        getClassification(arg0: boolean): $MobCategory;
        sendPairingData(arg0: $ServerPlayer, arg1: $Consumer_<$CustomPacketPayload>): void;
        isEyeInFluidType(arg0: $FluidType_): boolean;
        isMultipartEntity(): boolean;
        getFluidFallDistanceModifier(arg0: $FluidType_): number;
        getParts(): $PartEntity<never>[];
        getPickedResult(arg0: $HitResult): $ItemStack;
        isInFluidType(arg0: $FluidState): boolean;
        isInFluidType(arg0: $BiPredicate_<$FluidType, number>): boolean;
        isInFluidType(arg0: $FluidType_): boolean;
        etf$getETFRenderState(): $ETFEntityRenderState;
        ars_nouveau$setDynamicLightEnabled(arg0: boolean): void;
        ars_nouveau$isDynamicLightEnabled(): boolean;
        lambdynlights$updateDynamicLight(renderer: $LevelRenderer): boolean;
        lambdynlights$scheduleTrackedChunksRebuild(renderer: $LevelRenderer): void;
        /**
         * Checks if the entity is a `LivingEntity`.
         */
        isLiving(): this is $LivingEntity;
        /**
         * If the entity is a player, gets the player's profile, otherwise returns `null`.
         */
        getProfile(): $GameProfile;
        rayTrace(distance: number, fluids: boolean): $KubeRayTraceResult;
        rayTrace(distance: number): $KubeRayTraceResult;
        setPosition(block: $LevelBlock): void;
        setPosition(x: number, y: number, z: number): void;
        getLevel(): $Level;
        getType(): string;
        getScriptType(): $ScriptType;
        /**
         * Gets the entity's custom name, or entity ID if entity has no custom name.
         */
        getUsername(): string;
        /**
         * Checks if the entity is a player entity.
         */
        isPlayer(): this is $Player;
        /**
         * Checks if the entity is a server-side player.
         */
        isServerPlayer(): this is $ServerPlayer;
        /**
         * Checks if the entity is a client-side player.
         */
        isClientPlayer(): this is AbstractClientPlayer;
        /**
         * Gets a block at the position of the entity.
         */
        getBlock(): $LevelBlock;
        /**
         * Measures the distance of entity to the point at specified `x`, `y` and `z`.
         */
        distanceTo(x: number, y: number, z: number): number;
        /**
         * Measures the distance of entity to the point at specified 3D position vector.
         */
        distanceTo(position: $Vec3_): number;
        /**
         * Gets the item stack corresponding to either:
         * - the item contained in the item entity,
         * - the item in the item frame.
         * Will be `null` if the entity is neither an item entity nor an item frame.
         */
        getItem(): $ItemStack;
        /**
         * Checks if the entity is an item frame entity.
         */
        isFrame(): this is $ItemFrame;
        rayTraceEntity(distance: number, filter: $Predicate_<$Entity>): $Entity;
        getServer(): $MinecraftServer;
        /**
         * Teleports an entity to a dimension of specified ID, to specified coordinates and rotation.
         * 
         * @param x The `x` target coordinate.
         * @param y The `y` target coordinate.
         * @param z The `z` target coordinate.
         * @param yaw The entity's target yaw.
         * @param pitch The entity's target pitch.
         */
        teleportTo(x: number, y: number, z: number, yaw: number, pitch: number): void;
        /**
         * Teleports an entity to a dimension of specified ID, to specified coordinates and rotation.
         * 
         * @param dimension A `ResourceLocation` of the target dimension. It can be a string representing the dimension ID.
         * @param x The `x` target coordinate.
         * @param y The `y` target coordinate.
         * @param z The `z` target coordinate.
         * @param yaw The entity's target yaw.
         * @param pitch The entity's target pitch.
         */
        teleportTo(dimension: $ResourceLocation_, x: number, y: number, z: number, yaw: number, pitch: number): boolean;
        /**
         * Teleports an entity to specified coordinates.
         * 
         * @param x The `x` target coordinate.
         * @param y The `y` target coordinate.
         * @param z The `z` target coordinate.
         */
        teleportTo(x: number, y: number, z: number): void;
        /**
         * Gets the name of the team entity is in, or `''` (empty string) if the entity is not part of any team
         */
        getTeamName(): string;
        /**
         * Gets a list of all passengers of the entity.
         */
        getPassengers(): $EntityArrayList;
        /**
         * Checks if the entity is a monster.
         */
        isMonster(): boolean;
        getMotionY(): number;
        /**
         * Checks if the entity is an animal.
         */
        isAnimal(): boolean;
        getMotionZ(): number;
        /**
         * @deprecated
         * Replaced by `entity.getTeamName()`
         */
        getTeamId(): string;
        /**
         * Gets the entity's facing direction.
         * If the entity faces more than 45 degrees up or down, the resulting facing direction is respectively `up` or `down`.
         * Otherwise, the resulting facing direction is determined by whichever cardinal direction is closer to entity's yaw.
         */
        getFacing(): $Direction;
        setMotionZ(z: number): void;
        /**
         * @deprecated
         * Replaced by `entity.distanceToBlockSqr(pos)`.
         */
        getDistanceSq(pos: $BlockPos_): number;
        /**
         * @deprecated
         * Replaced by `entity.distanceToSqr(x, y, z)`.
         */
        getDistanceSq(x: number, y: number, z: number): number;
        getMotionX(): number;
        setRotation(yaw: number, pitch: number): void;
        /**
         * @deprecated
         * Replaced by `entity.distanceTo(x, y, z)`.
         */
        getDistance(x: number, y: number, z: number): number;
        mergeNbt(tag: $CompoundTag_): $Entity;
        setMotionY(y: number): void;
        setMotionX(x: number): void;
        /**
         * Teleports an entity to a specified `ServerLevel`, to specified coordinates and rotation.
         * 
         * @param level A `ServerLevel` to teleport the entity to.
         * @param x The `x` target coordinate.
         * @param y The `y` target coordinate.
         * @param z The `z` target coordinate.
         * @param yaw The entity's target yaw.
         * @param pitch The entity's target pitch.
         */
        teleportToLevel(level: $ServerLevel, x: number, y: number, z: number, yaw: number, pitch: number): boolean;
        /**
         * Measures the **square** of a distance of entity to the block at specified `BlockPos`.
         */
        distanceToBlockSqr(pos: $BlockPos_): number;
        /**
         * Checks if the entity is an ambient creature.
         */
        isAmbientCreature(): boolean;
        setPositionAndRotation(x: number, y: number, z: number, yaw: number, pitch: number): void;
        /**
         * Checks if the entity is a water creature.
         */
        isWaterCreature(): boolean;
        /**
         * Checks if the entity is a peaceful creature (not a monster).
         */
        isPeacefulCreature(): boolean;
        /**
         * Runs the specified console command with permission level of the entity. The command won't output any logs in chat nor console.
         * 
         * @param command The console command. Slash at the beginning is optional.
         */
        runCommandSilent(command: string): void;
        setY(y: number): void;
        setNbt(nbt: $CompoundTag_): void;
        setX(x: number): void;
        /**
         * Damages an entity by a given amount of HP dealing a specific type of damage.
         * 
         * @param hp The amount of damage to deal.
         * @param source The damage source. It may be a string specifying a damage source, like `'minecraft:cramming'`.
         */
        damage(hp: number, source: $DamageSource_): boolean;
        /**
         * Damages an entity by a given amount of HP dealing generic damage.
         * 
         * @param hp The amount of damage to deal.
         */
        damage(hp: number): boolean;
        spawn(): void;
        /**
         * @deprecated
         * Replaced by `entity.damage(hp, damageSource)`
         */
        attack(source: $DamageSource_, hp: number): boolean;
        /**
         * @deprecated
         * Replaced by `entity.damage(hp)`
         */
        attack(hp: number): boolean;
        /**
         * Checks, whether the entity is a reference to yourself - that is - the client player you are controlling.
         */
        isSelf(): this is LocalPlayer;
        /**
         * Checks if the entity is an item entity.
         */
        isItem(): this is $ItemEntity;
        setZ(z: number): void;
        getNbt(): $CompoundTag;
        /**
         * Checks, whether the entity is part of any team.
         */
        isOnScoreboardTeam(): boolean;
        /**
         * Checks, whether the entity is part of a team called `teamName`.
         * 
         * @param teamName The name of the team to check.
         */
        isOnScoreboardTeam(teamName: string): boolean;
        /**
         * Measures the distance of entity to block at specified `BlockPos`.
         */
        distanceToBlock(pos: $BlockPos_): number;
        getName(): $Component;
        /**
         * Runs the specified console command with permission level of the entity.
         * 
         * @param command The console command. Slash at the beginning is optional.
         */
        runCommand(command: string): void;
        getDisplayName(): $Component;
        /**
         * Sends a message in chat to the entity.
         * 
         * @param message A text component. It may be a string, which will be implicitly wrapped into a text component.
         */
        tell(message: $Component_): void;
        endimateTick(): void;
        resetEndimation(): void;
        getEffectHandler(): $EndimationEffectHandler;
        getAnimationTick(): number;
        onEndimationEnd(arg0: $PlayableEndimation_, arg1: $PlayableEndimation_): void;
        setAnimationTick(arg0: number): void;
        onEndimationStart(arg0: $PlayableEndimation_, arg1: $PlayableEndimation_): void;
        getPlayingEndimation(): $PlayableEndimation;
        setPlayingEndimation(arg0: $PlayableEndimation_): void;
        isNoEndimationPlaying(): boolean;
        isEndimationPlaying(arg0: $PlayableEndimation_): boolean;
        getAnimator(): ($AzAnimator<$Object, $CompoundTag>) | undefined;
        getDynamicLightChunksToRebuild(forced: boolean): $Long2ObjectMap<$ChunkRebuildStatus>;
        setDynamicLightEnabled(enabled: boolean): void;
        setActivePostShader(id: $ResourceLocation_): void;
        setStatusMessage(message: $Component_): void;
        isDynamicLightEnabled(): boolean;
        splitIntoDynamicLightEntries(cellHasher: $CellHasher): $Stream<$SpatialLookupEntry>;
        setRemovalReason(arg0: $Entity$RemovalReason_): void;
        getChangeListener(): $EntityInLevelCallback;
        invokeCanRide(arg0: $Entity): boolean;
        getFirstTick(): boolean;
        callGetTypeName(): $Component;
        callGetBlockPosBelowThatAffectsMyMovement(): $BlockPos;
        playExtinguishedSound(): void;
        invokeCanAddPassenger(arg0: $Entity): boolean;
        catnip$callSetLevel(arg0: $Level_): void;
        transition$setRawPosition(arg0: $Vec3_): void;
        bookshelf$createHoverEvent(): $HoverEvent;
        transition$getRawPosition(): $Vec3;
        getBoardingCooldown(): number;
        doWaterSplashingEffects(): void;
        setBoardingCooldown(arg0: number): void;
        invokeGetLeashOffset(): $Vec3;
        getYRot(): number;
        setXRot(arg0: number): void;
        setYRot(arg0: number): void;
        getXRot(): number;
        subtleEffects$setTouchingWater(arg0: boolean): void;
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
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        invulnerableTime: number;
        static UUID_TAG: string;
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
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        flyDist: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        ars_nouveau$luminance: number;
        static PASSENGERS_TAG: string;
        blocksBuilding: boolean;
        stringUUID: string;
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
        constructor(arg0: $EntityType_<never>, arg1: $Level_);
        get typeName(): $Component;
        get alive(): boolean;
        get entityType(): $EntityType<never>;
        get active(): boolean;
        get dirty(): boolean;
        set UUID(value: $UUID_);
        get commandSenderWorld(): $Level;
        get blockStateOnLegacy(): $BlockState;
        get blockStateOn(): $BlockState;
        get pushable(): boolean;
        get eyeY(): number;
        get pickable(): boolean;
        get gravity(): number;
        get inLava(): boolean;
        get visuallySwimming(): boolean;
        get effectiveAi(): boolean;
        get inBlockState(): $BlockState;
        get fullyFrozen(): boolean;
        get passenger(): boolean;
        get blockJumpFactor(): number;
        get defaultGravity(): number;
        get encodeId(): string;
        get forgePersistentData(): $CompoundTag;
        get pickResult(): $ItemStack;
        get addedToLevel(): boolean;
        get blockSpeedFactor(): number;
        get inWaterRainOrBubble(): boolean;
        get isInsideStructureTracker(): $IsInsideStructureTracker;
        get visuallyCrawling(): boolean;
        get firstPassenger(): $Entity;
        get scoreboardName(): string;
        get attachments(): $EntityAttachments;
        get rotationVector(): $Vec2;
        get descending(): boolean;
        get attackable(): boolean;
        get pickRadius(): number;
        get alwaysTicking(): boolean;
        get knownMovement(): $Vec3;
        get permissionLevel(): number;
        get rootVehicle(): $Entity;
        get motionDirection(): $Direction;
        get dynamicLightY(): number;
        get dynamicLightId(): number;
        get forcedVisible(): boolean;
        get dynamicLightX(): number;
        get dynamicLightZ(): number;
        get endimatedState(): $Endimatable$EndimatedState;
        get animatorOrNull(): $AzAnimator<any, any>;
        get dirtyEntries(): $Set<any>;
        get flapping(): boolean;
        set sharedFlagOnFire(value: boolean);
        get dimensionChangingDelay(): number;
        get controlledByLocalInstance(): boolean;
        get randomY(): number;
        get discrete(): boolean;
        get bbHeight(): number;
        get team(): $PlayerTeam;
        get pistonPushReaction(): $PushReaction;
        get suppressingBounce(): boolean;
        get controlledVehicle(): $Entity;
        get ignoringBlockTriggers(): boolean;
        get selfAndPassengers(): $Stream<any>;
        get steppingCarefully(): boolean;
        get tags(): $Set<string>;
        get onRails(): boolean;
        get movementEmission(): $Entity$MovementEmission;
        get nearestViewDirection(): $Direction;
        get motions(): $Stack<any>;
        get forward(): $Vec3;
        get freezing(): boolean;
        get bbWidth(): number;
        get onFire(): boolean;
        get swimSplashSound(): $SoundEvent;
        get inWaterOrRain(): boolean;
        get inWaterOrBubble(): boolean;
        get crouching(): boolean;
        get swimSound(): $SoundEvent;
        get teamColor(): number;
        get positionCodec(): $VecDeltaCodec;
        get fireImmuneTicks(): number;
        get onPortalCooldown(): boolean;
        get onPosLegacy(): $BlockPos;
        get persistentData(): $CompoundTag;
        get inWater(): boolean;
        get inWall(): boolean;
        get inLiquid(): boolean;
        get blockPosBelowThatAffectsMyMovement(): $BlockPos;
        get horizontalFacing(): $Direction;
        get spectator(): boolean;
        get underWater(): boolean;
        get lookAngle(): $Vec3;
        get blockX(): number;
        get blockY(): number;
        get blockZ(): number;
        get percentFrozen(): number;
        get maxAirSupply(): number;
        get soundSource(): $SoundSource;
        get stringUuid(): string;
        get weaponItem(): $ItemStack;
        get maxFallDistance(): number;
        get controllingPassenger(): $LivingEntity;
        get maxHeightFluidType(): $FluidType;
        get boundingBoxForCulling(): $AABB;
        get fluidJumpThreshold(): number;
        get ticksRequiredToFreeze(): number;
        get dynamicLightPrevY(): number;
        get indirectPassengers(): $Iterable<any>;
        get dynamicLightPrevX(): number;
        get dynamicLightPrevZ(): number;
        get dynamicLightLevel(): $Level;
        get passengersAndSelf(): $Stream<any>;
        get inRain(): boolean;
        get lightLevelDependentMagicValue(): number;
        get swimHighSpeedSplashSound(): $SoundEvent;
        get feedbackDisplayName(): $Component;
        get multipartEntity(): boolean;
        get parts(): $PartEntity<never>[];
        get living(): boolean;
        get profile(): $GameProfile;
        get type(): string;
        get scriptType(): $ScriptType;
        get username(): string;
        get player(): boolean;
        get serverPlayer(): boolean;
        get clientPlayer(): boolean;
        get block(): $LevelBlock;
        get frame(): boolean;
        get teamName(): string;
        get passengers(): $EntityArrayList;
        get monster(): boolean;
        get animal(): boolean;
        get teamId(): string;
        get facing(): $Direction;
        get ambientCreature(): boolean;
        get waterCreature(): boolean;
        get peacefulCreature(): boolean;
        get self(): boolean;
        get effectHandler(): $EndimationEffectHandler;
        get noEndimationPlaying(): boolean;
        set activePostShader(value: $ResourceLocation_);
        set statusMessage(value: $Component_);
        get changeListener(): $EntityInLevelCallback;
    }
    export class $Display$ColorInterpolator extends $Record implements $Display$IntInterpolator {
    }
    /**
     * Values that may be interpreted as {@link $Display$ColorInterpolator}.
     */
    export type $Display$ColorInterpolator_ = { previous?: number, current?: number,  } | [previous?: number, current?: number, ];
    export class $SpawnPlacements$Data extends $Record {
    }
    /**
     * Values that may be interpreted as {@link $SpawnPlacements$Data}.
     */
    export type $SpawnPlacements$Data_ = { predicate?: $SpawnPlacements$SpawnPredicate_<never>, placement?: $SpawnPlacementType_, heightMap?: $Heightmap$Types_,  } | [predicate?: $SpawnPlacements$SpawnPredicate_<never>, placement?: $SpawnPlacementType_, heightMap?: $Heightmap$Types_, ];
    export class $Display$TextDisplay$LineSplitter {
    }
    export interface $Display$TextDisplay$LineSplitter {
        split(arg0: $Component_, arg1: number): $Display$TextDisplay$CachedInfo;
    }
    /**
     * Values that may be interpreted as {@link $Display$TextDisplay$LineSplitter}.
     */
    export type $Display$TextDisplay$LineSplitter_ = ((arg0: $Component, arg1: number) => $Display$TextDisplay$CachedInfo_);
    export class $EntityType<T extends $Entity> implements $FeatureElement, $EntityTypeTest<$Entity, T>, $EntityTypeExtension<any>, $FabricEntityTypeImpl, $InjectedEntityTypeExtension, $DynamicLightHandlerHolder<any>, $EntityTypeKJS {
        static getKey(arg0: $EntityType_<never>): $ResourceLocation;
        toShortString(): string;
        static create(arg0: $CompoundTag_, arg1: $Level_): ($Entity) | undefined;
        create(arg0: $Level_): T;
        create(arg0: $ServerLevel, arg1: $Consumer_<T>, arg2: $BlockPos_, arg3: $MobSpawnType_, arg4: boolean, arg5: boolean): T;
        is(arg0: $HolderSet_<$EntityType<never>>): boolean;
        is(arg0: $TagKey_<$EntityType<never>>): boolean;
        getDimensions(): $EntityDimensions;
        getDescription(): $Component;
        getWidth(): number;
        getHeight(): number;
        getCategory(): $MobCategory;
        getSpawnAABB(arg0: number, arg1: number, arg2: number): $AABB;
        isBlockDangerous(arg0: $BlockState_): boolean;
        trackDeltas(): boolean;
        updateInterval(): number;
        getBaseClass(): $Class<$Entity>;
        requiredFeatures(): $FeatureFlagSet;
        /**
         * @deprecated
         */
        builtInRegistryHolder(): $Holder$Reference<$EntityType<never>>;
        static by(arg0: $CompoundTag_): ($EntityType<never>) | undefined;
        getDefaultLootTable(): $ResourceKey<$LootTable>;
        static getYOffset(arg0: $LevelReader, arg1: $BlockPos_, arg2: boolean, arg3: $AABB_): number;
        canSummon(): boolean;
        kjs$getId(): string;
        getTags(): $Stream<$TagKey<$EntityType<never>>>;
        handler$egb000$fabric_object_builder_api_v1$alwaysUpdateVelocity(arg0: $CallbackInfoReturnable<any>): void;
        spawn(arg0: $ServerLevel, arg1: $ItemStack_, arg2: $Player, arg3: $BlockPos_, arg4: $MobSpawnType_, arg5: boolean, arg6: boolean): T;
        spawn(arg0: $ServerLevel, arg1: $BlockPos_, arg2: $MobSpawnType_): T;
        spawn(arg0: $ServerLevel, arg1: $Consumer_<T>, arg2: $BlockPos_, arg3: $MobSpawnType_, arg4: boolean, arg5: boolean): T;
        canSerialize(): boolean;
        fireImmune(): boolean;
        kjs$asHolder(): $Holder<any>;
        fabric_setAlwaysUpdateVelocity(arg0: boolean): void;
        static appendCustomEntityStackConfig<T extends $Entity>(arg0: $Consumer_<T>, arg1: $ServerLevel, arg2: $ItemStack_, arg3: $Player): $Consumer<T>;
        getDescriptionId(): string;
        kjs$getKey(): $ResourceKey<any>;
        tryCast(arg0: $Entity): T;
        static updateCustomEntityTag(arg0: $Level_, arg1: $Player, arg2: $Entity, arg3: $CustomData): void;
        static loadEntitiesRecursive(arg0: $List_<$Tag_>, arg1: $Level_): $Stream<$Entity>;
        flywheel$getVisualizer(): $EntityVisualizer<any>;
        flywheel$setVisualizer(visualizer: $EntityVisualizer<any>): void;
        lambdynlights$getSetting(): $LightSourceSettingEntry;
        static appendCustomNameConfig<T extends $Entity>(arg0: $Consumer_<T>, arg1: $ItemStack_): $Consumer<T>;
        lambdynlights$getName(): $Component;
        canSpawnFarFromPlayer(): boolean;
        clientTrackingRange(): number;
        static loadEntityRecursive(arg0: $CompoundTag_, arg1: $Level_, arg2: $Function_<$Entity, $Entity>): $Entity;
        static appendDefaultStackConfig<T extends $Entity>(arg0: $Consumer_<T>, arg1: $ServerLevel, arg2: $ItemStack_, arg3: $Player): $Consumer<T>;
        lambdynlights$getId(): $ResourceLocation;
        static createDefaultStackConfig<T extends $Entity>(arg0: $ServerLevel, arg1: $ItemStack_, arg2: $Player): $Consumer<T>;
        static byString(arg0: string): ($EntityType<never>) | undefined;
        isEnabled(arg0: $FeatureFlagSet): boolean;
        arch$holder(): $Holder<$EntityType<never>>;
        kjs$getRegistry(): $Registry<$EntityType<never>>;
        kjs$getRegistryId(): $ResourceKey<$Registry<$EntityType<never>>>;
        arch$registryName(): $ResourceLocation;
        specialEquals(o: $Object, shallow: boolean): boolean;
        getTags(): $List<$ResourceLocation>;
        getTagKeys(): $List<$TagKey<T>>;
        getIdLocation(): $ResourceLocation;
        getMod(): string;
        hasTag(tag: $ResourceLocation_): boolean;
        static MOOSHROOM: $EntityType<$MushroomCow>;
        static MAGMA_CUBE: $EntityType<$MagmaCube>;
        static SILVERFISH: $EntityType<$Silverfish>;
        static MULE: $EntityType<$Mule>;
        static HOGLIN: $EntityType<$Hoglin>;
        static LEASH_KNOT: $EntityType<$LeashFenceKnotEntity>;
        static HUSK: $EntityType<$Husk>;
        static VINDICATOR: $EntityType<$Vindicator>;
        static WARDEN: $EntityType<$Warden>;
        static OMINOUS_ITEM_SPAWNER: $EntityType<$OminousItemSpawner>;
        static HOPPER_MINECART: $EntityType<$MinecartHopper>;
        static PILLAGER: $EntityType<$Pillager>;
        static SHULKER_BULLET: $EntityType<$ShulkerBullet>;
        static VILLAGER: $EntityType<$Villager>;
        static AREA_EFFECT_CLOUD: $EntityType<$AreaEffectCloud>;
        static PAINTING: $EntityType<$Painting>;
        static TURTLE: $EntityType<$Turtle>;
        static TRADER_LLAMA: $EntityType<$TraderLlama>;
        static SMALL_FIREBALL: $EntityType<$SmallFireball>;
        static TNT: $EntityType<$PrimedTnt>;
        static CAVE_SPIDER: $EntityType<$CaveSpider>;
        static SLIME: $EntityType<$Slime>;
        static DROWNED: $EntityType<$Drowned>;
        static FIREBALL: $EntityType<$LargeFireball>;
        static EVOKER: $EntityType<$Evoker>;
        static MARKER: $EntityType<$Marker>;
        static ENDERMITE: $EntityType<$Endermite>;
        static EXPERIENCE_BOTTLE: $EntityType<$ThrownExperienceBottle>;
        static AXOLOTL: $EntityType<$Axolotl>;
        static COMMAND_BLOCK_MINECART: $EntityType<$MinecartCommandBlock>;
        static PLAYER: $EntityType<$Player>;
        static ITEM: $EntityType<$ItemEntity>;
        static TEXT_DISPLAY: $EntityType<$Display$TextDisplay>;
        static SALMON: $EntityType<$Salmon>;
        static ZOMBIE: $EntityType<$Zombie>;
        static GOAT: $EntityType<$Goat>;
        static STRIDER: $EntityType<$Strider>;
        static PANDA: $EntityType<$Panda>;
        static OCELOT: $EntityType<$Ocelot>;
        static ENDERMAN: $EntityType<$EnderMan>;
        static CHEST_MINECART: $EntityType<$MinecartChest>;
        static ZOMBIE_VILLAGER: $EntityType<$ZombieVillager>;
        static LLAMA: $EntityType<$Llama>;
        static ENDER_DRAGON: $EntityType<$EnderDragon>;
        static WITCH: $EntityType<$Witch>;
        static EXPERIENCE_ORB: $EntityType<$ExperienceOrb>;
        static ARMADILLO: $EntityType<$Armadillo>;
        static ITEM_FRAME: $EntityType<$ItemFrame>;
        static WITHER: $EntityType<$WitherBoss>;
        static ARROW: $EntityType<$Arrow>;
        static CREEPER: $EntityType<$Creeper>;
        static BOGGED: $EntityType<$Bogged>;
        static ILLUSIONER: $EntityType<$Illusioner>;
        static BREEZE: $EntityType<$Breeze>;
        static CAMEL: $EntityType<$Camel>;
        static COD: $EntityType<$Cod>;
        static ZOMBIE_HORSE: $EntityType<$ZombieHorse>;
        static FURNACE_MINECART: $EntityType<$MinecartFurnace>;
        static RAVAGER: $EntityType<$Ravager>;
        static BOAT: $EntityType<$Boat>;
        static SHULKER: $EntityType<$Shulker>;
        static SNIFFER: $EntityType<$Sniffer>;
        static BEE: $EntityType<$Bee>;
        static ITEM_DISPLAY: $EntityType<$Display$ItemDisplay>;
        static PHANTOM: $EntityType<$Phantom>;
        static BLAZE: $EntityType<$Blaze>;
        static SKELETON_HORSE: $EntityType<$SkeletonHorse>;
        static COW: $EntityType<$Cow>;
        static WANDERING_TRADER: $EntityType<$WanderingTrader>;
        static END_CRYSTAL: $EntityType<$EndCrystal>;
        static PIG: $EntityType<$Pig>;
        static ZOGLIN: $EntityType<$Zoglin>;
        static BREEZE_WIND_CHARGE: $EntityType<$BreezeWindCharge>;
        static WOLF: $EntityType<$Wolf>;
        static IRON_GOLEM: $EntityType<$IronGolem>;
        static FROG: $EntityType<$Frog>;
        static SHEEP: $EntityType<$Sheep>;
        static VEX: $EntityType<$Vex>;
        static ENDER_PEARL: $EntityType<$ThrownEnderpearl>;
        static BLOCK_DISPLAY: $EntityType<$Display$BlockDisplay>;
        static TRIDENT: $EntityType<$ThrownTrident>;
        static PIGLIN_BRUTE: $EntityType<$PiglinBrute>;
        static POLAR_BEAR: $EntityType<$PolarBear>;
        static MINECART: $EntityType<$Minecart>;
        static LIGHTNING_BOLT: $EntityType<$LightningBolt>;
        static POTION: $EntityType<$ThrownPotion>;
        static FISHING_BOBBER: $EntityType<$FishingHook>;
        static CHEST_BOAT: $EntityType<$ChestBoat>;
        static SQUID: $EntityType<$Squid>;
        static DRAGON_FIREBALL: $EntityType<$DragonFireball>;
        static ELDER_GUARDIAN: $EntityType<$ElderGuardian>;
        static HORSE: $EntityType<$Horse>;
        static TNT_MINECART: $EntityType<$MinecartTNT>;
        static ARMOR_STAND: $EntityType<$ArmorStand>;
        static PARROT: $EntityType<$Parrot>;
        static EVOKER_FANGS: $EntityType<$EvokerFangs>;
        static FOX: $EntityType<$Fox>;
        static GIANT: $EntityType<$Giant>;
        static STRAY: $EntityType<$Stray>;
        static SPECTRAL_ARROW: $EntityType<$SpectralArrow>;
        static CAT: $EntityType<$Cat>;
        static RABBIT: $EntityType<$Rabbit>;
        static DONKEY: $EntityType<$Donkey>;
        static EYE_OF_ENDER: $EntityType<$EyeOfEnder>;
        static SPAWNER_MINECART: $EntityType<$MinecartSpawner>;
        static GLOW_ITEM_FRAME: $EntityType<$GlowItemFrame>;
        static INTERACTION: $EntityType<$Interaction>;
        static TROPICAL_FISH: $EntityType<$TropicalFish>;
        static ALLAY: $EntityType<$Allay>;
        static SPIDER: $EntityType<$Spider>;
        static SKELETON: $EntityType<$Skeleton>;
        static WITHER_SKELETON: $EntityType<$WitherSkeleton>;
        static CHICKEN: $EntityType<$Chicken>;
        static ZOMBIFIED_PIGLIN: $EntityType<$ZombifiedPiglin>;
        static SNOWBALL: $EntityType<$Snowball>;
        static GLOW_SQUID: $EntityType<$GlowSquid>;
        static SNOW_GOLEM: $EntityType<$SnowGolem>;
        static WITHER_SKULL: $EntityType<$WitherSkull>;
        static PUFFERFISH: $EntityType<$Pufferfish>;
        static GUARDIAN: $EntityType<$Guardian>;
        static EGG: $EntityType<$ThrownEgg>;
        static LLAMA_SPIT: $EntityType<$LlamaSpit>;
        static WIND_CHARGE: $EntityType<$WindCharge>;
        static FALLING_BLOCK: $EntityType<$FallingBlockEntity>;
        static PIGLIN: $EntityType<$Piglin>;
        static GHAST: $EntityType<$Ghast>;
        static BAT: $EntityType<$Bat>;
        static DOLPHIN: $EntityType<$Dolphin>;
        static TADPOLE: $EntityType<$Tadpole>;
        static FIREWORK_ROCKET: $EntityType<$FireworkRocketEntity>;
        constructor(arg0: $EntityType$EntityFactory_<T>, arg1: $MobCategory_, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean, arg6: $ImmutableSet<$Block_>, arg7: $EntityDimensions_, arg8: number, arg9: number, arg10: number, arg11: $FeatureFlagSet);
        constructor(arg0: $EntityType$EntityFactory_<T>, arg1: $MobCategory_, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean, arg6: $ImmutableSet<$Block_>, arg7: $EntityDimensions_, arg8: number, arg9: number, arg10: number, arg11: $FeatureFlagSet, arg12: $Predicate_<$EntityType<never>>, arg13: $ToIntFunction_<$EntityType<never>>, arg14: $ToIntFunction_<$EntityType<never>>);
        get dimensions(): $EntityDimensions;
        get description(): $Component;
        get width(): number;
        get height(): number;
        get category(): $MobCategory;
        get baseClass(): $Class<$Entity>;
        get defaultLootTable(): $ResourceKey<$LootTable>;
        get descriptionId(): string;
        get tagKeys(): $List<$TagKey<T>>;
        get idLocation(): $ResourceLocation;
        get mod(): string;
    }
    /**
     * Values that may be interpreted as {@link $EntityType}.
     */
    export type $EntityType_<T> = RegistryTypes.EntityType;
    export class $LerpingModel {
    }
    export interface $LerpingModel {
        getModelRotationValues(): $Map<string, $Vector3f>;
        get modelRotationValues(): $Map<string, $Vector3f>;
    }
    /**
     * Values that may be interpreted as {@link $LerpingModel}.
     */
    export type $LerpingModel_ = (() => $Map_<string, $Vector3f>);
    export class $Display$TransformationInterpolator extends $Record implements $Display$GenericInterpolator<$Transformation> {
    }
    /**
     * Values that may be interpreted as {@link $Display$TransformationInterpolator}.
     */
    export type $Display$TransformationInterpolator_ = { previous?: $Transformation, current?: $Transformation,  } | [previous?: $Transformation, current?: $Transformation, ];
    export class $SpawnPlacements implements $SpawnPlacementsAccessor {
        /**
         * @deprecated
         */
        static register<T extends $Mob>(arg0: $EntityType_<T>, arg1: $SpawnPlacementType_, arg2: $Heightmap$Types_, arg3: $SpawnPlacements$SpawnPredicate_<T>): void;
        static fireSpawnPlacementEvent(): void;
        static checkSpawnRules<T extends $Entity>(arg0: $EntityType_<T>, arg1: $ServerLevelAccessor, arg2: $MobSpawnType_, arg3: $BlockPos_, arg4: $RandomSource): boolean;
        static isSpawnPositionOk(arg0: $EntityType_<never>, arg1: $LevelReader, arg2: $BlockPos_): boolean;
        static hasPlacement(arg0: $EntityType_<never>): boolean;
        static getHeightmapType(arg0: $EntityType_<never>): $Heightmap$Types;
        static getPlacementType(arg0: $EntityType_<never>): $SpawnPlacementType;
        static invokeRegister$crittersandcompanions_$md$7c0e7e$0(arg0: $EntityType_<any>, arg1: $SpawnPlacementType_, arg2: $Heightmap$Types_, arg3: $SpawnPlacements$SpawnPredicate_<any>): void;
        constructor();
    }
    export class $Display$FloatInterpolator {
        static constant(arg0: number): $Display$FloatInterpolator;
    }
    export interface $Display$FloatInterpolator {
        get(arg0: number): number;
    }
    /**
     * Values that may be interpreted as {@link $Display$FloatInterpolator}.
     */
    export type $Display$FloatInterpolator_ = ((arg0: number) => number);
    export class $Display$IntInterpolator {
        static constant(arg0: number): $Display$IntInterpolator;
    }
    export interface $Display$IntInterpolator {
        get(arg0: number): number;
    }
    /**
     * Values that may be interpreted as {@link $Display$IntInterpolator}.
     */
    export type $Display$IntInterpolator_ = ((arg0: number) => number);
    export class $Leashable {
        static tickLeash<E extends $Entity>(arg0: E): void;
        static LEASH_TAG: string;
        static LEASH_ELASTIC_DIST: number;
        static LEASH_TOO_FAR_DIST: number;
    }
    export interface $Leashable {
        getLeashHolder(): $Entity;
        setLeashedTo(arg0: $Entity, arg1: boolean): void;
        leashTooFarBehaviour(): void;
        closeRangeLeashBehaviour(arg0: $Entity): void;
        handleLeashAtDistance(arg0: $Entity, arg1: number): boolean;
        setDelayedLeashHolderId(arg0: number): void;
        elasticRangeLeashBehaviour(arg0: $Entity, arg1: number): void;
        canHaveALeashAttachedToIt(): boolean;
        writeLeashData(arg0: $CompoundTag_, arg1: $Leashable$LeashData): void;
        readLeashData(arg0: $CompoundTag_): $Leashable$LeashData;
        getLeashData(): $Leashable$LeashData;
        setLeashData(arg0: $Leashable$LeashData): void;
        canBeLeashed(): boolean;
        mayBeLeashed(): boolean;
        isLeashed(): boolean;
        dropLeash(arg0: boolean, arg1: boolean): void;
        get leashHolder(): $Entity;
        set delayedLeashHolderId(value: number);
        get leashed(): boolean;
    }
    export class $EntityAttachment$Fallback {
        static ZERO: $List<$Vec3>;
        static AT_CENTER: $EntityAttachment$Fallback;
        static AT_FEET: $EntityAttachment$Fallback;
        static AT_HEIGHT: $EntityAttachment$Fallback;
    }
    export interface $EntityAttachment$Fallback {
        create(arg0: number, arg1: number): $List<$Vec3>;
    }
    /**
     * Values that may be interpreted as {@link $EntityAttachment$Fallback}.
     */
    export type $EntityAttachment$Fallback_ = ((arg0: number, arg1: number) => $List_<$Vec3_>);
    export class $Display$BillboardConstraints extends $Enum<$Display$BillboardConstraints> implements $StringRepresentable {
        static values(): $Display$BillboardConstraints[];
        static valueOf(arg0: string): $Display$BillboardConstraints;
        getId(): number;
        getSerializedName(): string;
        getRemappedEnumConstantName(): string;
        static CENTER: $Display$BillboardConstraints;
        static CODEC: $Codec<$Display$BillboardConstraints>;
        static VERTICAL: $Display$BillboardConstraints;
        static FIXED: $Display$BillboardConstraints;
        static BY_ID: $IntFunction<$Display$BillboardConstraints>;
        static HORIZONTAL: $Display$BillboardConstraints;
        get id(): number;
        get serializedName(): string;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $Display$BillboardConstraints}.
     */
    export type $Display$BillboardConstraints_ = "fixed" | "vertical" | "horizontal" | "center";
    export class $Attackable {
    }
    export interface $Attackable {
        getLastAttacker(): $LivingEntity;
        get lastAttacker(): $LivingEntity;
    }
    /**
     * Values that may be interpreted as {@link $Attackable}.
     */
    export type $Attackable_ = (() => $LivingEntity);
    export class $Display$GenericInterpolator<T> {
        static constant<T>(arg0: T): $Display$GenericInterpolator<T>;
    }
    export interface $Display$GenericInterpolator<T> {
        get(arg0: number): T;
    }
    /**
     * Values that may be interpreted as {@link $Display$GenericInterpolator}.
     */
    export type $Display$GenericInterpolator_<T> = ((arg0: number) => T);
    export class $HasCustomInventoryScreen {
    }
    export interface $HasCustomInventoryScreen {
        openCustomInventoryScreen(arg0: $Player): void;
    }
    /**
     * Values that may be interpreted as {@link $HasCustomInventoryScreen}.
     */
    export type $HasCustomInventoryScreen_ = ((arg0: $Player) => void);
    export class $PowerableMob {
    }
    export interface $PowerableMob {
        isPowered(): boolean;
        get powered(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $PowerableMob}.
     */
    export type $PowerableMob_ = (() => boolean);
    export class $SpawnPlacementType {
    }
    export interface $SpawnPlacementType {
        isSpawnPositionOk(arg0: $LevelReader, arg1: $BlockPos_, arg2: $EntityType_<never>): boolean;
        adjustSpawnPosition(arg0: $LevelReader, arg1: $BlockPos_): $BlockPos;
    }
    /**
     * Values that may be interpreted as {@link $SpawnPlacementType}.
     */
    export type $SpawnPlacementType_ = ((arg0: $LevelReader, arg1: $BlockPos, arg2: $EntityType<never>) => boolean);
    export class $Interaction extends $Entity implements $Attackable, $Targeting {
        getTarget(): $LivingEntity;
        getWidth(): number;
        getHeight(): number;
        setHeight(arg0: number): void;
        setWidth(arg0: number): void;
        getLastAttacker(): $LivingEntity;
        setResponse(arg0: boolean): void;
        getResponse(): boolean;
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
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        invulnerableTime: number;
        static UUID_TAG: string;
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
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        flyDist: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        ars_nouveau$luminance: number;
        static PASSENGERS_TAG: string;
        blocksBuilding: boolean;
        stringUUID: string;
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
        constructor(arg0: $EntityType_<never>, arg1: $Level_);
        get target(): $LivingEntity;
        get lastAttacker(): $LivingEntity;
    }
    export class $FlyingMob extends $Mob {
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        static MAX_WEARING_ARMOR_CHANCE: number;
        lastHurtByPlayerTime: number;
        static PRESERVE_ITEM_DROP_CHANCE_THRESHOLD: number;
        autoSpinAttackItemStack: $ItemStack;
        lerpYRot: number;
        static DEFAULT_BASE_GRAVITY: number;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static USE_ITEM_INTERVAL: number;
        static ENTITY_COUNTER: $AtomicInteger;
        lerpYHeadRot: number;
        static MAX_PICKUP_LOOT_CHANCE: number;
        ars_Nouveau$motions: $Stack<any>;
        navigation: $PathNavigation;
        useItem: $ItemStack;
        yHeadRot: number;
        an_isRewinding: boolean;
        noPhysics: boolean;
        fallFlyTicks: number;
        autoSpinAttackDmg: number;
        yo: number;
        static DATA_LIVING_ENTITY_FLAGS: $EntityDataAccessor<number>;
        yBodyRotO: number;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        zza: number;
        rotOffs: number;
        goalSelector: $GoalSelector;
        handDropChances: number[];
        swingingArm: $InteractionHand;
        static ID_TAG: string;
        armorDropChances: number[];
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        boardingCooldown: number;
        zo: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        walkDist: number;
        lastHurt: number;
        noCulling: boolean;
        walkAnimation: $WalkAnimationState;
        appliedScale: number;
        yya: number;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        oAttackAnim: number;
        yHeadRotO: number;
        static UUID_TAG: string;
        hurtDuration: number;
        static DEATH_DURATION: number;
        portalProcess: $PortalProcessor;
        dead: boolean;
        verticalCollision: boolean;
        static RANDOM_SPAWN_BONUS_ID: $ResourceLocation;
        verticalCollisionBelow: boolean;
        static DEFAULT_BABY_SCALE: number;
        eyeHeight: number;
        static ATTRIBUTES_FIELD: string;
        static UPDATE_GOAL_SELECTOR_EVERY_N_TICKS: number;
        static DEFAULT_BB_HEIGHT: number;
        xxa: number;
        lerpHeadSteps: number;
        flyDist: number;
        ars_nouveau$luminance: number;
        brain: $Brain<never>;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        wasOnFire: boolean;
        autoSpinAttackTicks: number;
        attackAnim: number;
        noActionTime: number;
        zOld: number;
        timeOffs: number;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        static LIVING_ENTITY_FLAG_SPIN_ATTACK: number;
        wasTouchingWater: boolean;
        rotA: number;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        damageContainers: $Stack<$DamageContainer>;
        static DEFAULT_EQUIPMENT_DROP_CHANCE: number;
        static ARMOR_SLOT_OFFSET: number;
        run: number;
        swingTime: number;
        static BODY_ARMOR_OFFSET: number;
        uuid: $UUID;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        static MAX_ENCHANTED_ARMOR_CHANCE: number;
        static MAX_ENCHANTED_WEAPON_CHANCE: number;
        jumpControl: $JumpControl;
        animStepO: number;
        lastHurtByPlayer: $Player;
        static BOARDING_COOLDOWN: number;
        static PRESERVE_ITEM_DROP_CHANCE: number;
        static SWING_DURATION: number;
        yRotO: number;
        static MIN_MOVEMENT_DISTANCE: number;
        static CONTENTS_SLOT_INDEX: number;
        static BASE_JUMP_POWER: number;
        level: $Level;
        static PICKUP_REACH: number;
        ambientSoundTime: number;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        oRun: number;
        targetSelector: $GoalSelector;
        lookControl: $LookControl;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        hurtTime: number;
        xpReward: number;
        swinging: boolean;
        hurtMarked: boolean;
        attackStrengthTicker: number;
        useItemRemaining: number;
        entityData: $SynchedEntityData;
        static SLEEPING_DIMENSIONS: $EntityDimensions;
        deathTime: number;
        static EQUIPMENT_SLOT_OFFSET: number;
        invulnerableTime: number;
        jumping: boolean;
        moveControl: $MoveControl;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        irons_lib$transmogPreview: boolean;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static ARMOR_SLOTS: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        static LIVING_ENTITY_FLAG_OFF_HAND: number;
        random: $RandomSource;
        lerpSteps: number;
        static PLAYER_HURT_EXPERIENCE_TIME: number;
        yOld: number;
        static HAND_SLOTS: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        static LIVING_ENTITY_FLAG_IS_USING: number;
        bodyArmorDropChance: number;
        levelCallback: $EntityInLevelCallback;
        static EXTRA_RENDER_CULLING_SIZE_WITH_BIG_HAT: number;
        lerpX: number;
        lerpZ: number;
        lerpY: number;
        lerpXRot: number;
        removeArrowTime: number;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        animStep: number;
        yBodyRot: number;
        blocksBuilding: boolean;
        deathScore: number;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        invulnerableDuration: number;
        removeStingerTime: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        constructor(arg0: $EntityType_<$FlyingMob>, arg1: $Level_);
    }
    export class $Display$TextDisplay$Align extends $Enum<$Display$TextDisplay$Align> implements $StringRepresentable {
        static values(): $Display$TextDisplay$Align[];
        static valueOf(arg0: string): $Display$TextDisplay$Align;
        getSerializedName(): string;
        getRemappedEnumConstantName(): string;
        static CENTER: $Display$TextDisplay$Align;
        static CODEC: $Codec<$Display$TextDisplay$Align>;
        static LEFT: $Display$TextDisplay$Align;
        static RIGHT: $Display$TextDisplay$Align;
        get serializedName(): string;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $Display$TextDisplay$Align}.
     */
    export type $Display$TextDisplay$Align_ = "center" | "left" | "right";
    export interface $EntityType extends RegistryMarked<RegistryTypes.EntityTypeTag, RegistryTypes.EntityType> {}
    export class $Display$BlockDisplay$BlockRenderState extends $Record {
        blockState(): $BlockState;
        constructor(arg0: $BlockState_);
    }
    /**
     * Values that may be interpreted as {@link $Display$BlockDisplay$BlockRenderState}.
     */
    export type $Display$BlockDisplay$BlockRenderState_ = { blockState?: $BlockState_,  } | [blockState?: $BlockState_, ];
    export class $SpawnPlacementTypes {
        static IN_LAVA: $SpawnPlacementType;
        static IN_WATER: $SpawnPlacementType;
        static NO_RESTRICTIONS: $SpawnPlacementType;
        static ON_GROUND: $SpawnPlacementType;
    }
    export interface $SpawnPlacementTypes {
    }
    export class $TamableAnimal extends $Animal implements $OwnableEntity {
        isOwnedBy(arg0: $LivingEntity): boolean;
        setOwnerUUID(arg0: $UUID_): void;
        isInSittingPose(): boolean;
        isTame(): boolean;
        spawnTamingParticles(arg0: boolean): void;
        applyTamingSideEffects(): void;
        unableToMoveToOwner(): boolean;
        tryToTeleportToOwner(): void;
        shouldTryTeleportToOwner(): boolean;
        tame(arg0: $Player): void;
        setTame(arg0: boolean, arg1: boolean): void;
        getOwnerUUID(): $UUID;
        setInSittingPose(arg0: boolean): void;
        wantsToAttack(arg0: $LivingEntity, arg1: $LivingEntity): boolean;
        isOrderedToSit(): boolean;
        canFlyToOwner(): boolean;
        setOrderedToSit(arg0: boolean): void;
        getOwner(): $LivingEntity;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        static MAX_WEARING_ARMOR_CHANCE: number;
        lastHurtByPlayerTime: number;
        static PRESERVE_ITEM_DROP_CHANCE_THRESHOLD: number;
        autoSpinAttackItemStack: $ItemStack;
        lerpYRot: number;
        static DEFAULT_BASE_GRAVITY: number;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static USE_ITEM_INTERVAL: number;
        static ENTITY_COUNTER: $AtomicInteger;
        static DATA_FLAGS_ID: $EntityDataAccessor<number>;
        lerpYHeadRot: number;
        static DEFAULT_WALK_TARGET_VALUE: number;
        static MAX_PICKUP_LOOT_CHANCE: number;
        ars_Nouveau$motions: $Stack<any>;
        navigation: $PathNavigation;
        useItem: $ItemStack;
        yHeadRot: number;
        an_isRewinding: boolean;
        noPhysics: boolean;
        fallFlyTicks: number;
        autoSpinAttackDmg: number;
        yo: number;
        forcedAgeTimer: number;
        static DATA_LIVING_ENTITY_FLAGS: $EntityDataAccessor<number>;
        yBodyRotO: number;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        zza: number;
        rotOffs: number;
        goalSelector: $GoalSelector;
        handDropChances: number[];
        swingingArm: $InteractionHand;
        static ID_TAG: string;
        armorDropChances: number[];
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        boardingCooldown: number;
        zo: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        walkDist: number;
        lastHurt: number;
        noCulling: boolean;
        walkAnimation: $WalkAnimationState;
        appliedScale: number;
        yya: number;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        oAttackAnim: number;
        yHeadRotO: number;
        static UUID_TAG: string;
        hurtDuration: number;
        static TELEPORT_WHEN_DISTANCE_IS_SQ: number;
        static DEATH_DURATION: number;
        portalProcess: $PortalProcessor;
        dead: boolean;
        verticalCollision: boolean;
        static RANDOM_SPAWN_BONUS_ID: $ResourceLocation;
        verticalCollisionBelow: boolean;
        static DEFAULT_BABY_SCALE: number;
        eyeHeight: number;
        static ATTRIBUTES_FIELD: string;
        static UPDATE_GOAL_SELECTOR_EVERY_N_TICKS: number;
        static DEFAULT_BB_HEIGHT: number;
        xxa: number;
        lerpHeadSteps: number;
        flyDist: number;
        ars_nouveau$luminance: number;
        brain: $Brain<never>;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        wasOnFire: boolean;
        autoSpinAttackTicks: number;
        attackAnim: number;
        noActionTime: number;
        zOld: number;
        static BABY_START_AGE: number;
        timeOffs: number;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        static LIVING_ENTITY_FLAG_SPIN_ATTACK: number;
        forcedAge: number;
        wasTouchingWater: boolean;
        rotA: number;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        damageContainers: $Stack<$DamageContainer>;
        castingSpell: $SpellData;
        static DEFAULT_EQUIPMENT_DROP_CHANCE: number;
        static ARMOR_SLOT_OFFSET: number;
        run: number;
        swingTime: number;
        static BODY_ARMOR_OFFSET: number;
        uuid: $UUID;
        static PARENT_AGE_AFTER_BREEDING: number;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        static MAX_ENCHANTED_ARMOR_CHANCE: number;
        static MAX_ENCHANTED_WEAPON_CHANCE: number;
        jumpControl: $JumpControl;
        static DATA_OWNERUUID_ID: $EntityDataAccessor<($UUID) | undefined>;
        hasUsedSingleAttack: boolean;
        animStepO: number;
        lastHurtByPlayer: $Player;
        static BOARDING_COOLDOWN: number;
        static PRESERVE_ITEM_DROP_CHANCE: number;
        static SWING_DURATION: number;
        yRotO: number;
        static MIN_MOVEMENT_DISTANCE: number;
        static CONTENTS_SLOT_INDEX: number;
        static BASE_JUMP_POWER: number;
        level: $Level;
        static PICKUP_REACH: number;
        ambientSoundTime: number;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        oRun: number;
        targetSelector: $GoalSelector;
        lookControl: $LookControl;
        drinkTime: number;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        hurtTime: number;
        xpReward: number;
        swinging: boolean;
        hurtMarked: boolean;
        attackStrengthTicker: number;
        useItemRemaining: number;
        entityData: $SynchedEntityData;
        static SLEEPING_DIMENSIONS: $EntityDimensions;
        deathTime: number;
        static EQUIPMENT_SLOT_OFFSET: number;
        invulnerableTime: number;
        jumping: boolean;
        moveControl: $MoveControl;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        irons_lib$transmogPreview: boolean;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static ARMOR_SLOTS: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        static LIVING_ENTITY_FLAG_OFF_HAND: number;
        random: $RandomSource;
        lerpSteps: number;
        static PLAYER_HURT_EXPERIENCE_TIME: number;
        yOld: number;
        static HAND_SLOTS: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        static LIVING_ENTITY_FLAG_IS_USING: number;
        spells: $HashMap<any, any>;
        bodyArmorDropChance: number;
        levelCallback: $EntityInLevelCallback;
        static EXTRA_RENDER_CULLING_SIZE_WITH_BIG_HAT: number;
        lerpX: number;
        lerpZ: number;
        lerpY: number;
        lerpXRot: number;
        removeArrowTime: number;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        animStep: number;
        yBodyRot: number;
        blocksBuilding: boolean;
        deathScore: number;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        invulnerableDuration: number;
        removeStingerTime: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        age: number;
        constructor(arg0: $EntityType_<$TamableAnimal>, arg1: $Level_);
        get owner(): $LivingEntity;
    }
    export class $PlayerRideable {
    }
    export interface $PlayerRideable {
    }
    export class $Crackiness {
        byDamage(arg0: number, arg1: number): $Crackiness$Level;
        byDamage(arg0: $ItemStack_): $Crackiness$Level;
        byFraction(arg0: number): $Crackiness$Level;
        static GOLEM: $Crackiness;
        static WOLF_ARMOR: $Crackiness;
    }
    export class $Interaction$PlayerAction extends $Record {
    }
    /**
     * Values that may be interpreted as {@link $Interaction$PlayerAction}.
     */
    export type $Interaction$PlayerAction_ = { player?: $UUID_, timestamp?: number,  } | [player?: $UUID_, timestamp?: number, ];
    export class $MobCategory extends $Enum<$MobCategory> implements $StringRepresentable, $IExtensibleEnum {
        getName(): string;
        static values(): $MobCategory[];
        static valueOf(arg0: string): $MobCategory;
        isPersistent(): boolean;
        static getExtensionInfo(): $ExtensionInfo;
        isFriendly(): boolean;
        getNoDespawnDistance(): number;
        getDespawnDistance(): number;
        getMaxInstancesPerChunk(): number;
        getSerializedName(): string;
        getRemappedEnumConstantName(): string;
        static HYBRID_AQUATIC_CEPHALOPOD: $MobCategory;
        static WATER_CREATURE: $MobCategory;
        static WATER_AMBIENT: $MobCategory;
        static HYBRID_AQUATIC_CRUSTACEAN: $MobCategory;
        static CODEC: $Codec<$MobCategory>;
        static AMBIENT: $MobCategory;
        static HYBRID_AQUATIC_MINIBOSS: $MobCategory;
        static MISC: $MobCategory;
        static HYBRID_AQUATIC_CRITTER: $MobCategory;
        static HYBRID_AQUATIC_SHARK: $MobCategory;
        static HYBRID_AQUATIC_MINION: $MobCategory;
        static UNDERGROUND_WATER_CREATURE: $MobCategory;
        static HYBRID_AQUATIC_JELLY: $MobCategory;
        static AXOLOTLS: $MobCategory;
        static HYBRID_AQUATIC_RIVER_FISH: $MobCategory;
        static CREATURE: $MobCategory;
        static HYBRID_AQUATIC_MAMMAL: $MobCategory;
        static MONSTER: $MobCategory;
        static HYBRID_AQUATIC_FISH: $MobCategory;
        get persistent(): boolean;
        static get extensionInfo(): $ExtensionInfo;
        get friendly(): boolean;
        get noDespawnDistance(): number;
        get despawnDistance(): number;
        get maxInstancesPerChunk(): number;
        get serializedName(): string;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $MobCategory}.
     */
    export type $MobCategory_ = string | "monster" | "creature" | "ambient" | "axolotls" | "underground_water_creature" | "water_creature" | "water_ambient" | "misc" | "hybrid_aquatic:cephalopod" | "hybrid_aquatic:critter" | "hybrid_aquatic:crustacean" | "hybrid_aquatic:fish" | "hybrid_aquatic:jelly" | "hybrid_aquatic:mammal" | "hybrid_aquatic:miniboss" | "hybrid_aquatic:minion" | "hybrid_aquatic:river_fish" | "hybrid_aquatic:shark" | string;
    export class $Display$TextDisplay$TextRenderState extends $Record {
        flags(): number;
        text(): $Component;
        lineWidth(): number;
        backgroundColor(): $Display$IntInterpolator;
        textOpacity(): $Display$IntInterpolator;
        constructor(arg0: $Component_, arg1: number, arg2: $Display$IntInterpolator_, arg3: $Display$IntInterpolator_, arg4: number);
    }
    /**
     * Values that may be interpreted as {@link $Display$TextDisplay$TextRenderState}.
     */
    export type $Display$TextDisplay$TextRenderState_ = { text?: $Component_, lineWidth?: number, backgroundColor?: $Display$IntInterpolator_, textOpacity?: $Display$IntInterpolator_, flags?: number,  } | [text?: $Component_, lineWidth?: number, backgroundColor?: $Display$IntInterpolator_, textOpacity?: $Display$IntInterpolator_, flags?: number, ];
    export class $Display$BlockDisplay extends $Display {
        setBlockState(arg0: $BlockState_): void;
        getBlockState(): $BlockState;
        blockRenderState(): $Display$BlockDisplay$BlockRenderState;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static ENTITY_COUNTER: $AtomicInteger;
        ars_Nouveau$motions: $Stack<any>;
        static DATA_BLOCK_STATE_ID: $EntityDataAccessor<$BlockState>;
        static NO_BRIGHTNESS_OVERRIDE: number;
        an_isRewinding: boolean;
        static TAG_POS_ROT_INTERPOLATION_DURATION: string;
        noPhysics: boolean;
        yo: number;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        static TAG_WIDTH: string;
        static TAG_TRANSFORMATION: string;
        static TAG_SHADOW_RADIUS: string;
        static DATA_VIEW_RANGE_ID: $EntityDataAccessor<number>;
        static ID_TAG: string;
        static TAG_TRANSFORMATION_INTERPOLATION_DURATION: string;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        boardingCooldown: number;
        zo: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        static DATA_SHADOW_STRENGTH_ID: $EntityDataAccessor<number>;
        walkDist: number;
        noCulling: boolean;
        static DATA_SCALE_ID: $EntityDataAccessor<$Vector3f>;
        static TAG_SHADOW_STRENGTH: string;
        static DATA_SHADOW_RADIUS_ID: $EntityDataAccessor<number>;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        static UUID_TAG: string;
        portalProcess: $PortalProcessor;
        verticalCollision: boolean;
        static DATA_RIGHT_ROTATION_ID: $EntityDataAccessor<$Quaternionf>;
        verticalCollisionBelow: boolean;
        static DATA_TRANSLATION_ID: $EntityDataAccessor<$Vector3f>;
        static DATA_BRIGHTNESS_OVERRIDE_ID: $EntityDataAccessor<number>;
        static TAG_GLOW_COLOR_OVERRIDE: string;
        eyeHeight: number;
        static DEFAULT_BB_HEIGHT: number;
        flyDist: number;
        ars_nouveau$luminance: number;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        static TAG_BLOCK_STATE: string;
        wasOnFire: boolean;
        zOld: number;
        static DATA_HEIGHT_ID: $EntityDataAccessor<number>;
        updateRenderState: boolean;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        wasTouchingWater: boolean;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        static TAG_BRIGHTNESS: string;
        uuid: $UUID;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        static BOARDING_COOLDOWN: number;
        yRotO: number;
        static CONTENTS_SLOT_INDEX: number;
        static TAG_HEIGHT: string;
        level: $Level;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        static LOGGER: $Logger;
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        static DATA_WIDTH_ID: $EntityDataAccessor<number>;
        static DATA_GLOW_COLOR_OVERRIDE_ID: $EntityDataAccessor<number>;
        invulnerableTime: number;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        static TAG_TRANSFORMATION_START_INTERPOLATION: string;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        random: $RandomSource;
        static DATA_BILLBOARD_RENDER_CONSTRAINTS_ID: $EntityDataAccessor<number>;
        yOld: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        levelCallback: $EntityInLevelCallback;
        static TAG_VIEW_RANGE: string;
        static DATA_LEFT_ROTATION_ID: $EntityDataAccessor<$Quaternionf>;
        static TAG_BILLBOARD: string;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        blocksBuilding: boolean;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        constructor(arg0: $EntityType_<never>, arg1: $Level_);
    }
    export class $ItemSteerable {
    }
    export interface $ItemSteerable {
        boost(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $ItemSteerable}.
     */
    export type $ItemSteerable_ = (() => boolean);
    export class $PlayerRideableJumping {
    }
    export interface $PlayerRideableJumping extends $PlayerRideable {
        onPlayerJump(arg0: number): void;
        getJumpCooldown(): number;
        handleStartJump(arg0: number): void;
        handleStopJump(): void;
        canJump(): boolean;
        get jumpCooldown(): number;
    }
    export class $Marker extends $Entity implements $MarkerEntityExt {
        axiom$getData(): $CompoundTag;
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
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        invulnerableTime: number;
        static UUID_TAG: string;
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
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        flyDist: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        ars_nouveau$luminance: number;
        static PASSENGERS_TAG: string;
        blocksBuilding: boolean;
        stringUUID: string;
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
        constructor(arg0: $EntityType_<never>, arg1: $Level_);
    }
    export class $SpawnPlacements$SpawnPredicate<T extends $Entity> {
    }
    export interface $SpawnPlacements$SpawnPredicate<T extends $Entity> {
        test(arg0: $EntityType_<T>, arg1: $ServerLevelAccessor, arg2: $MobSpawnType_, arg3: $BlockPos_, arg4: $RandomSource): boolean;
    }
    /**
     * Values that may be interpreted as {@link $SpawnPlacements$SpawnPredicate}.
     */
    export type $SpawnPlacements$SpawnPredicate_<T> = ((arg0: $EntityType<T>, arg1: $ServerLevelAccessor, arg2: $MobSpawnType, arg3: $BlockPos, arg4: $RandomSource) => boolean);
    export class $EquipmentSlot$Type extends $Enum<$EquipmentSlot$Type> {
        static values(): $EquipmentSlot$Type[];
        static valueOf(arg0: string): $EquipmentSlot$Type;
        static ANIMAL_ARMOR: $EquipmentSlot$Type;
        static HUMANOID_ARMOR: $EquipmentSlot$Type;
        static HAND: $EquipmentSlot$Type;
    }
    /**
     * Values that may be interpreted as {@link $EquipmentSlot$Type}.
     */
    export type $EquipmentSlot$Type_ = "hand" | "humanoid_armor" | "animal_armor";
    export class $Display$TextDisplay extends $Display {
        getFlags(): number;
        setText(arg0: $Component_): void;
        setFlags(arg0: number): void;
        getText(): $Component;
        static getAlign(arg0: number): $Display$TextDisplay$Align;
        getBackgroundColor(): number;
        setTextOpacity(arg0: number): void;
        getLineWidth(): number;
        textRenderState(): $Display$TextDisplay$TextRenderState;
        setBackgroundColor(arg0: number): void;
        cacheDisplay(arg0: $Display$TextDisplay$LineSplitter_): $Display$TextDisplay$CachedInfo;
        getTextOpacity(): number;
        setLineWidth(arg0: number): void;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        static FLAG_SHADOW: number;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static ENTITY_COUNTER: $AtomicInteger;
        ars_Nouveau$motions: $Stack<any>;
        static NO_BRIGHTNESS_OVERRIDE: number;
        an_isRewinding: boolean;
        static TAG_POS_ROT_INTERPOLATION_DURATION: string;
        noPhysics: boolean;
        yo: number;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        static TAG_WIDTH: string;
        static TAG_TRANSFORMATION: string;
        static TAG_SHADOW_RADIUS: string;
        static DATA_VIEW_RANGE_ID: $EntityDataAccessor<number>;
        static ID_TAG: string;
        static TAG_TRANSFORMATION_INTERPOLATION_DURATION: string;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        static DATA_STYLE_FLAGS_ID: $EntityDataAccessor<number>;
        static TAG_TEXT: string;
        boardingCooldown: number;
        zo: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        static DATA_SHADOW_STRENGTH_ID: $EntityDataAccessor<number>;
        walkDist: number;
        noCulling: boolean;
        static DATA_SCALE_ID: $EntityDataAccessor<$Vector3f>;
        static TAG_SHADOW_STRENGTH: string;
        static DATA_SHADOW_RADIUS_ID: $EntityDataAccessor<number>;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        static UUID_TAG: string;
        portalProcess: $PortalProcessor;
        static DATA_TEXT_ID: $EntityDataAccessor<$Component>;
        verticalCollision: boolean;
        static DATA_LINE_WIDTH_ID: $EntityDataAccessor<number>;
        static DATA_RIGHT_ROTATION_ID: $EntityDataAccessor<$Quaternionf>;
        verticalCollisionBelow: boolean;
        static DATA_TRANSLATION_ID: $EntityDataAccessor<$Vector3f>;
        static DATA_BRIGHTNESS_OVERRIDE_ID: $EntityDataAccessor<number>;
        static TAG_GLOW_COLOR_OVERRIDE: string;
        eyeHeight: number;
        static DEFAULT_BB_HEIGHT: number;
        static FLAG_ALIGN_LEFT: number;
        flyDist: number;
        ars_nouveau$luminance: number;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        static DATA_BACKGROUND_COLOR_ID: $EntityDataAccessor<number>;
        wasOnFire: boolean;
        zOld: number;
        static DATA_HEIGHT_ID: $EntityDataAccessor<number>;
        updateRenderState: boolean;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        wasTouchingWater: boolean;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        static DATA_TEXT_OPACITY_ID: $EntityDataAccessor<number>;
        static TAG_BRIGHTNESS: string;
        uuid: $UUID;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        static FLAG_ALIGN_RIGHT: number;
        static BOARDING_COOLDOWN: number;
        yRotO: number;
        static CONTENTS_SLOT_INDEX: number;
        static TAG_HEIGHT: string;
        level: $Level;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        static INITIAL_BACKGROUND: number;
        static LOGGER: $Logger;
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        static DATA_WIDTH_ID: $EntityDataAccessor<number>;
        static DATA_GLOW_COLOR_OVERRIDE_ID: $EntityDataAccessor<number>;
        invulnerableTime: number;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        static TAG_TRANSFORMATION_START_INTERPOLATION: string;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        random: $RandomSource;
        static DATA_BILLBOARD_RENDER_CONSTRAINTS_ID: $EntityDataAccessor<number>;
        yOld: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        static FLAG_SEE_THROUGH: number;
        levelCallback: $EntityInLevelCallback;
        static FLAG_USE_DEFAULT_BACKGROUND: number;
        static TAG_VIEW_RANGE: string;
        static DATA_LEFT_ROTATION_ID: $EntityDataAccessor<$Quaternionf>;
        static TAG_BILLBOARD: string;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        blocksBuilding: boolean;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        constructor(arg0: $EntityType_<never>, arg1: $Level_);
    }
    export class $Display$LinearFloatInterpolator extends $Record implements $Display$FloatInterpolator {
    }
    /**
     * Values that may be interpreted as {@link $Display$LinearFloatInterpolator}.
     */
    export type $Display$LinearFloatInterpolator_ = { previous?: number, current?: number,  } | [previous?: number, current?: number, ];
    export class $EquipmentSlot extends $Enum<$EquipmentSlot> implements $StringRepresentable {
        getName(): string;
        static values(): $EquipmentSlot[];
        static valueOf(arg0: string): $EquipmentSlot;
        limit(arg0: $ItemStack_): $ItemStack;
        getType(): $EquipmentSlot$Type;
        getIndex(): number;
        getIndex(arg0: number): number;
        isArmor(): boolean;
        static byName(arg0: string): $EquipmentSlot;
        getFilterFlag(): number;
        getSerializedName(): string;
        getRemappedEnumConstantName(): string;
        static CHEST: $EquipmentSlot;
        static HEAD: $EquipmentSlot;
        static CODEC: $StringRepresentable$EnumCodec<$EquipmentSlot>;
        static OFFHAND: $EquipmentSlot;
        static MAINHAND: $EquipmentSlot;
        static LEGS: $EquipmentSlot;
        static NO_COUNT_LIMIT: number;
        static BODY: $EquipmentSlot;
        static FEET: $EquipmentSlot;
        get type(): $EquipmentSlot$Type;
        get armor(): boolean;
        get filterFlag(): number;
        get serializedName(): string;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $EquipmentSlot}.
     */
    export type $EquipmentSlot_ = "mainhand" | "offhand" | "feet" | "legs" | "chest" | "head" | "body";
    export class $VariantHolder<T> {
    }
    export interface $VariantHolder<T> {
        getVariant(): T;
        setVariant(arg0: T): void;
    }
    export class $EquipmentUser {
    }
    export interface $EquipmentUser {
        equip(arg0: $ResourceKey_<$LootTable>, arg1: $LootParams, arg2: $Map_<$EquipmentSlot_, number>): void;
        equip(arg0: $ResourceKey_<$LootTable>, arg1: $LootParams, arg2: number, arg3: $Map_<$EquipmentSlot_, number>): void;
        equip(arg0: $EquipmentTable_, arg1: $LootParams): void;
        setDropChance(arg0: $EquipmentSlot_, arg1: number): void;
        resolveSlot(arg0: $ItemStack_, arg1: $List_<$EquipmentSlot_>): $EquipmentSlot;
        getItemBySlot(arg0: $EquipmentSlot_): $ItemStack;
        setItemSlot(arg0: $EquipmentSlot_, arg1: $ItemStack_): void;
    }
    export class $WalkAnimationState implements $AccessorWalkAnimationState {
        update(arg0: number, arg1: number): void;
        position(arg0: number): number;
        position(): number;
        isMoving(): boolean;
        setSpeed(arg0: number): void;
        speed(arg0: number): number;
        speed(): number;
        setPosition(arg0: number): void;
        setSpeedOld(arg0: number): void;
        getSpeedOld(): number;
        speedOld: number;
        constructor();
        get moving(): boolean;
    }
    export class $SlotAccess {
        static of(arg0: $Supplier_<$ItemStack>, arg1: $Consumer_<$ItemStack>): $SlotAccess;
        static forEquipmentSlot(arg0: $LivingEntity, arg1: $EquipmentSlot_): $SlotAccess;
        static forEquipmentSlot(arg0: $LivingEntity, arg1: $EquipmentSlot_, arg2: $Predicate_<$ItemStack>): $SlotAccess;
        static forContainer(arg0: $Container, arg1: number): $SlotAccess;
        static forContainer(arg0: $Container, arg1: number, arg2: $Predicate_<$ItemStack>): $SlotAccess;
        static NULL: $SlotAccess;
    }
    export interface $SlotAccess {
        get(): $ItemStack;
        set(arg0: $ItemStack_): boolean;
    }
    export class $LightningBolt extends $Entity {
        getCause(): $ServerPlayer;
        setCause(arg0: $ServerPlayer): void;
        setVisualOnly(arg0: boolean): void;
        getDamage(): number;
        getBlocksSetOnFire(): number;
        getHitEntities(): $Stream<$Entity>;
        setDamage(arg0: number): void;
        handler$ghb000$architectury$handleLightning(ci: $CallbackInfo, list: $List_<any>): void;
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
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        invulnerableTime: number;
        seed: number;
        static UUID_TAG: string;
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
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        flyDist: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        ars_nouveau$luminance: number;
        static PASSENGERS_TAG: string;
        blocksBuilding: boolean;
        stringUUID: string;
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
        constructor(arg0: $EntityType_<$LightningBolt>, arg1: $Level_);
        set visualOnly(value: boolean);
        get blocksSetOnFire(): number;
        get hitEntities(): $Stream<$Entity>;
    }
    export class $LivingEntity$Fallsounds extends $Record {
        big(): $SoundEvent;
        small(): $SoundEvent;
        constructor(small: $SoundEvent_, big: $SoundEvent_);
    }
    /**
     * Values that may be interpreted as {@link $LivingEntity$Fallsounds}.
     */
    export type $LivingEntity$Fallsounds_ = { small?: $SoundEvent_, big?: $SoundEvent_,  } | [small?: $SoundEvent_, big?: $SoundEvent_, ];
    export class $Display$ItemDisplay extends $Display {
        getItemStack(): $ItemStack;
        getItemTransform(): $ItemDisplayContext;
        setItemTransform(arg0: $ItemDisplayContext_): void;
        itemRenderState(): $Display$ItemDisplay$ItemRenderState;
        setItemStack(arg0: $ItemStack_): void;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static ENTITY_COUNTER: $AtomicInteger;
        ars_Nouveau$motions: $Stack<any>;
        static NO_BRIGHTNESS_OVERRIDE: number;
        an_isRewinding: boolean;
        static TAG_POS_ROT_INTERPOLATION_DURATION: string;
        noPhysics: boolean;
        yo: number;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        static TAG_WIDTH: string;
        static TAG_TRANSFORMATION: string;
        static TAG_SHADOW_RADIUS: string;
        static DATA_VIEW_RANGE_ID: $EntityDataAccessor<number>;
        static ID_TAG: string;
        static TAG_TRANSFORMATION_INTERPOLATION_DURATION: string;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        boardingCooldown: number;
        zo: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        static DATA_SHADOW_STRENGTH_ID: $EntityDataAccessor<number>;
        walkDist: number;
        noCulling: boolean;
        static DATA_SCALE_ID: $EntityDataAccessor<$Vector3f>;
        static TAG_SHADOW_STRENGTH: string;
        static DATA_SHADOW_RADIUS_ID: $EntityDataAccessor<number>;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        static UUID_TAG: string;
        portalProcess: $PortalProcessor;
        verticalCollision: boolean;
        static DATA_RIGHT_ROTATION_ID: $EntityDataAccessor<$Quaternionf>;
        verticalCollisionBelow: boolean;
        static DATA_TRANSLATION_ID: $EntityDataAccessor<$Vector3f>;
        static DATA_ITEM_DISPLAY_ID: $EntityDataAccessor<number>;
        static DATA_BRIGHTNESS_OVERRIDE_ID: $EntityDataAccessor<number>;
        static TAG_GLOW_COLOR_OVERRIDE: string;
        eyeHeight: number;
        static DEFAULT_BB_HEIGHT: number;
        flyDist: number;
        ars_nouveau$luminance: number;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        wasOnFire: boolean;
        zOld: number;
        static DATA_HEIGHT_ID: $EntityDataAccessor<number>;
        updateRenderState: boolean;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        wasTouchingWater: boolean;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        static TAG_BRIGHTNESS: string;
        uuid: $UUID;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        static BOARDING_COOLDOWN: number;
        yRotO: number;
        static CONTENTS_SLOT_INDEX: number;
        static TAG_HEIGHT: string;
        level: $Level;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        static LOGGER: $Logger;
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        static DATA_WIDTH_ID: $EntityDataAccessor<number>;
        static DATA_GLOW_COLOR_OVERRIDE_ID: $EntityDataAccessor<number>;
        invulnerableTime: number;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        static TAG_TRANSFORMATION_START_INTERPOLATION: string;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        random: $RandomSource;
        static DATA_BILLBOARD_RENDER_CONSTRAINTS_ID: $EntityDataAccessor<number>;
        yOld: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        levelCallback: $EntityInLevelCallback;
        static TAG_VIEW_RANGE: string;
        static DATA_LEFT_ROTATION_ID: $EntityDataAccessor<$Quaternionf>;
        static TAG_BILLBOARD: string;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        blocksBuilding: boolean;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        static DATA_ITEM_STACK_ID: $EntityDataAccessor<$ItemStack>;
        constructor(arg0: $EntityType_<never>, arg1: $Level_);
    }
    export class $EntitySelector$MobCanWearArmorEntitySelector implements $Predicate<$Entity> {
        test(arg0: $Entity): boolean;
        or(arg0: $Predicate_<$Entity>): $Predicate<$Entity>;
        negate(): $Predicate<$Entity>;
        and(arg0: $Predicate_<$Entity>): $Predicate<$Entity>;
        constructor(arg0: $ItemStack_);
    }
    export class $Entity$MovementEmission extends $Enum<$Entity$MovementEmission> {
        static values(): $Entity$MovementEmission[];
        static valueOf(arg0: string): $Entity$MovementEmission;
        emitsSounds(): boolean;
        emitsEvents(): boolean;
        emitsAnything(): boolean;
        static ALL: $Entity$MovementEmission;
        static EVENTS: $Entity$MovementEmission;
        sounds: boolean;
        static SOUNDS: $Entity$MovementEmission;
        static NONE: $Entity$MovementEmission;
        events: boolean;
    }
    /**
     * Values that may be interpreted as {@link $Entity$MovementEmission}.
     */
    export type $Entity$MovementEmission_ = "none" | "sounds" | "events" | "all";
    export class $AnimationState {
        isStarted(): boolean;
        start(arg0: number): void;
        stop(): void;
        updateTime(arg0: number, arg1: number): void;
        getAccumulatedTime(): number;
        startIfStopped(arg0: number): void;
        ifStarted(arg0: $Consumer_<$AnimationState>): void;
        fastForward(arg0: number, arg1: number): void;
        animateWhen(arg0: boolean, arg1: number): void;
        constructor();
        get started(): boolean;
        get accumulatedTime(): number;
    }
    /**
     * @deprecated
     */
    export class $Shearable {
    }
    export interface $Shearable extends $IShearable {
        /**
         * @deprecated
         */
        shear(arg0: $SoundSource_): void;
        /**
         * @deprecated
         */
        readyForShearing(): boolean;
    }
    export class $AreaEffectCloud extends $Entity implements $TraceableEntity {
        getOwner(): $LivingEntity;
        setOwner(arg0: $LivingEntity): void;
        getDuration(): number;
        setDuration(arg0: number): void;
        addEffect(arg0: $MobEffectInstance): void;
        setWaiting(arg0: boolean): void;
        isWaiting(): boolean;
        getRadiusOnUse(): number;
        getParticle(): $ParticleOptions;
        getDurationOnUse(): number;
        setRadiusPerTick(arg0: number): void;
        setRadiusOnUse(arg0: number): void;
        getRadiusPerTick(): number;
        getWaitTime(): number;
        setParticle(arg0: $ParticleOptions_): void;
        setWaitTime(arg0: number): void;
        setDurationOnUse(arg0: number): void;
        setPotionContents(arg0: $PotionContents_): void;
        setRadius(arg0: number): void;
        getRadius(): number;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        firstTick: boolean;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static ENTITY_COUNTER: $AtomicInteger;
        static DEFAULT_WIDTH: number;
        uuid: $UUID;
        ars_Nouveau$motions: $Stack<any>;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        an_isRewinding: boolean;
        noPhysics: boolean;
        yo: number;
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
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        invulnerableTime: number;
        static UUID_TAG: string;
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
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        flyDist: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        ars_nouveau$luminance: number;
        static HEIGHT: number;
        static PASSENGERS_TAG: string;
        blocksBuilding: boolean;
        stringUUID: string;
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
        constructor(arg0: $EntityType_<$AreaEffectCloud>, arg1: $Level_);
        constructor(arg0: $Level_, arg1: number, arg2: number, arg3: number);
        set potionContents(value: $PotionContents_);
    }
    export class $PathfinderMob extends $Mob implements $IMagicEntity {
        self(): $PathfinderMob;
        setTeleportLocationBehindTarget(arg0: number): boolean;
        shouldStayCloseToLeashHolder(): boolean;
        setBurningDashDirectionData(): void;
        getHasUsedSingleAttack(): boolean;
        setHasUsedSingleAttack(arg0: boolean): void;
        startDrinkingPotion(): void;
        notifyDangerousProjectile(arg0: $Projectile): void;
        handler$cdm001$irons_spells_js$init(arg0: $EntityType_<any>, arg1: $Level_, arg2: $CallbackInfo): void;
        isPathFinding(): boolean;
        isDrinkingPotion(): boolean;
        castComplete(): void;
        followLeashSpeed(): number;
        setSyncedSpellData(arg0: $SyncedSpellData): void;
        getMagicData(): $MagicData;
        getWalkTargetValue(arg0: $BlockPos_, arg1: $LevelReader): number;
        getWalkTargetValue(arg0: $BlockPos_): number;
        isPanicking(): boolean;
        setDrinkingPotion(arg0: boolean): void;
        initiateCastSpell(arg0: $AbstractSpell_, arg1: number): void;
        cancelCast(): void;
        isCasting(): boolean;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        static MAX_WEARING_ARMOR_CHANCE: number;
        lastHurtByPlayerTime: number;
        static PRESERVE_ITEM_DROP_CHANCE_THRESHOLD: number;
        autoSpinAttackItemStack: $ItemStack;
        lerpYRot: number;
        static DEFAULT_BASE_GRAVITY: number;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static USE_ITEM_INTERVAL: number;
        static ENTITY_COUNTER: $AtomicInteger;
        lerpYHeadRot: number;
        static DEFAULT_WALK_TARGET_VALUE: number;
        static MAX_PICKUP_LOOT_CHANCE: number;
        ars_Nouveau$motions: $Stack<any>;
        navigation: $PathNavigation;
        useItem: $ItemStack;
        yHeadRot: number;
        an_isRewinding: boolean;
        noPhysics: boolean;
        fallFlyTicks: number;
        autoSpinAttackDmg: number;
        yo: number;
        static DATA_LIVING_ENTITY_FLAGS: $EntityDataAccessor<number>;
        yBodyRotO: number;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        zza: number;
        rotOffs: number;
        goalSelector: $GoalSelector;
        handDropChances: number[];
        swingingArm: $InteractionHand;
        static ID_TAG: string;
        armorDropChances: number[];
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        boardingCooldown: number;
        zo: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        walkDist: number;
        lastHurt: number;
        noCulling: boolean;
        walkAnimation: $WalkAnimationState;
        appliedScale: number;
        yya: number;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        oAttackAnim: number;
        yHeadRotO: number;
        static UUID_TAG: string;
        hurtDuration: number;
        static DEATH_DURATION: number;
        portalProcess: $PortalProcessor;
        dead: boolean;
        verticalCollision: boolean;
        static RANDOM_SPAWN_BONUS_ID: $ResourceLocation;
        verticalCollisionBelow: boolean;
        static DEFAULT_BABY_SCALE: number;
        eyeHeight: number;
        static ATTRIBUTES_FIELD: string;
        static UPDATE_GOAL_SELECTOR_EVERY_N_TICKS: number;
        static DEFAULT_BB_HEIGHT: number;
        xxa: number;
        lerpHeadSteps: number;
        flyDist: number;
        ars_nouveau$luminance: number;
        brain: $Brain<never>;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        wasOnFire: boolean;
        autoSpinAttackTicks: number;
        attackAnim: number;
        noActionTime: number;
        zOld: number;
        timeOffs: number;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        static LIVING_ENTITY_FLAG_SPIN_ATTACK: number;
        wasTouchingWater: boolean;
        rotA: number;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        damageContainers: $Stack<$DamageContainer>;
        castingSpell: $SpellData;
        static DEFAULT_EQUIPMENT_DROP_CHANCE: number;
        static ARMOR_SLOT_OFFSET: number;
        run: number;
        swingTime: number;
        static BODY_ARMOR_OFFSET: number;
        uuid: $UUID;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        static MAX_ENCHANTED_ARMOR_CHANCE: number;
        static MAX_ENCHANTED_WEAPON_CHANCE: number;
        jumpControl: $JumpControl;
        hasUsedSingleAttack: boolean;
        animStepO: number;
        lastHurtByPlayer: $Player;
        static BOARDING_COOLDOWN: number;
        static PRESERVE_ITEM_DROP_CHANCE: number;
        static SWING_DURATION: number;
        yRotO: number;
        static MIN_MOVEMENT_DISTANCE: number;
        static CONTENTS_SLOT_INDEX: number;
        static BASE_JUMP_POWER: number;
        level: $Level;
        static PICKUP_REACH: number;
        ambientSoundTime: number;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        oRun: number;
        targetSelector: $GoalSelector;
        lookControl: $LookControl;
        drinkTime: number;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        hurtTime: number;
        xpReward: number;
        swinging: boolean;
        hurtMarked: boolean;
        attackStrengthTicker: number;
        useItemRemaining: number;
        entityData: $SynchedEntityData;
        static SLEEPING_DIMENSIONS: $EntityDimensions;
        deathTime: number;
        static EQUIPMENT_SLOT_OFFSET: number;
        invulnerableTime: number;
        jumping: boolean;
        moveControl: $MoveControl;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        irons_lib$transmogPreview: boolean;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static ARMOR_SLOTS: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        static LIVING_ENTITY_FLAG_OFF_HAND: number;
        random: $RandomSource;
        lerpSteps: number;
        static PLAYER_HURT_EXPERIENCE_TIME: number;
        yOld: number;
        static HAND_SLOTS: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        static LIVING_ENTITY_FLAG_IS_USING: number;
        spells: $HashMap<any, any>;
        bodyArmorDropChance: number;
        levelCallback: $EntityInLevelCallback;
        static EXTRA_RENDER_CULLING_SIZE_WITH_BIG_HAT: number;
        lerpX: number;
        lerpZ: number;
        lerpY: number;
        lerpXRot: number;
        removeArrowTime: number;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        animStep: number;
        yBodyRot: number;
        blocksBuilding: boolean;
        deathScore: number;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        invulnerableDuration: number;
        removeStingerTime: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        constructor(arg0: $EntityType_<$PathfinderMob>, arg1: $Level_);
        set teleportLocationBehindTarget(value: number);
        get pathFinding(): boolean;
        set syncedSpellData(value: $SyncedSpellData);
        get magicData(): $MagicData;
        get panicking(): boolean;
        get casting(): boolean;
    }
    export class $Display$RenderState extends $Record {
        brightnessOverride(): number;
        billboardConstraints(): $Display$BillboardConstraints;
        shadowStrength(): $Display$FloatInterpolator;
        transformation(): $Display$GenericInterpolator<$Transformation>;
        shadowRadius(): $Display$FloatInterpolator;
        glowColorOverride(): number;
        constructor(arg0: $Display$GenericInterpolator_<$Transformation>, arg1: $Display$BillboardConstraints_, arg2: number, arg3: $Display$FloatInterpolator_, arg4: $Display$FloatInterpolator_, arg5: number);
    }
    /**
     * Values that may be interpreted as {@link $Display$RenderState}.
     */
    export type $Display$RenderState_ = { brightnessOverride?: number, glowColorOverride?: number, billboardConstraints?: $Display$BillboardConstraints_, shadowStrength?: $Display$FloatInterpolator_, transformation?: $Display$GenericInterpolator_<$Transformation>, shadowRadius?: $Display$FloatInterpolator_,  } | [brightnessOverride?: number, glowColorOverride?: number, billboardConstraints?: $Display$BillboardConstraints_, shadowStrength?: $Display$FloatInterpolator_, transformation?: $Display$GenericInterpolator_<$Transformation>, shadowRadius?: $Display$FloatInterpolator_, ];
    export class $RelativeMovement extends $Enum<$RelativeMovement> {
        static unpack(arg0: number): $Set<$RelativeMovement>;
        static values(): $RelativeMovement[];
        static valueOf(arg0: string): $RelativeMovement;
        static pack(arg0: $Set_<$RelativeMovement_>): number;
        static ROTATION: $Set<$RelativeMovement>;
        static ALL: $Set<$RelativeMovement>;
        static Y_ROT: $RelativeMovement;
        static X_ROT: $RelativeMovement;
        static X: $RelativeMovement;
        static Y: $RelativeMovement;
        static Z: $RelativeMovement;
    }
    /**
     * Values that may be interpreted as {@link $RelativeMovement}.
     */
    export type $RelativeMovement_ = "x" | "y" | "z" | "y_rot" | "x_rot";
    export class $Display$PosRotInterpolationTarget {
    }
    export class $OminousItemSpawner extends $Entity {
        static create(arg0: $Level_, arg1: $ItemStack_): $OminousItemSpawner;
        getItem(): $ItemStack;
        addParticles(): void;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        firstTick: boolean;
        static TICKS_BEFORE_ABOUT_TO_SPAWN_SOUND: number;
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
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        invulnerableTime: number;
        static UUID_TAG: string;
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
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        flyDist: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        ars_nouveau$luminance: number;
        static PASSENGERS_TAG: string;
        blocksBuilding: boolean;
        stringUUID: string;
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
        constructor(arg0: $EntityType_<$OminousItemSpawner>, arg1: $Level_);
        get item(): $ItemStack;
    }
    export class $EntityType$Builder<T extends $Entity> implements $FabricEntityTypeImpl$Builder, $FabricEntityType$Builder<any> {
        static of<T extends $Entity>(arg0: $EntityType$EntityFactory_<T>, arg1: $MobCategory_): $EntityType$Builder<T>;
        build(arg0: string): $EntityType<$Object>;
        build(): $EntityType<any>;
        attach(arg0: $EntityAttachment_, arg1: number, arg2: number, arg3: number): $EntityType$Builder<$Object>;
        attach(arg0: $EntityAttachment_, arg1: $Vec3_): $EntityType$Builder<$Object>;
        updateInterval(arg0: number): $EntityType$Builder<$Object>;
        ridingOffset(arg0: number): $EntityType$Builder<$Object>;
        nameTagOffset(arg0: number): $EntityType$Builder<$Object>;
        static createNothing<T extends $Entity>(arg0: $MobCategory_): $EntityType$Builder<T>;
        vehicleAttachment(arg0: $Vec3_): $EntityType$Builder<$Object>;
        requiredFeatures(...arg0: $FeatureFlag[]): $EntityType$Builder<$Object>;
        fabric_setLivingEntityBuilder(arg0: $FabricEntityTypeImpl$Builder$Living<any>): void;
        setShouldReceiveVelocityUpdates(arg0: boolean): $EntityType$Builder<$Object>;
        sized(arg0: number, arg1: number): $EntityType$Builder<$Object>;
        noSummon(): $EntityType$Builder<$Object>;
        eyeHeight(arg0: number): $EntityType$Builder<$Object>;
        fabric_setMobEntityBuilder(arg0: $FabricEntityTypeImpl$Builder$Mob<any>): void;
        fireImmune(): $EntityType$Builder<$Object>;
        noSave(): $EntityType$Builder<$Object>;
        alwaysUpdateVelocity(arg0: boolean): $EntityType$Builder<any>;
        spawnDimensionsScale(arg0: number): $EntityType$Builder<$Object>;
        passengerAttachments(...arg0: $Vec3_[]): $EntityType$Builder<$Object>;
        passengerAttachments(...arg0: number[]): $EntityType$Builder<$Object>;
        canSpawnFarFromPlayer(): $EntityType$Builder<$Object>;
        clientTrackingRange(arg0: number): $EntityType$Builder<$Object>;
        immuneTo(...arg0: $Block_[]): $EntityType$Builder<$Object>;
        setTrackingRange(arg0: number): $EntityType$Builder<$Object>;
        setUpdateInterval(arg0: number): $EntityType$Builder<$Object>;
        set shouldReceiveVelocityUpdates(value: boolean);
        set trackingRange(value: number);
    }
    export class $Display$TextDisplay$CachedLine extends $Record {
        width(): number;
        contents(): $FormattedCharSequence;
        constructor(arg0: $FormattedCharSequence_, arg1: number);
    }
    /**
     * Values that may be interpreted as {@link $Display$TextDisplay$CachedLine}.
     */
    export type $Display$TextDisplay$CachedLine_ = { width?: number, contents?: $FormattedCharSequence_,  } | [width?: number, contents?: $FormattedCharSequence_, ];
    export class $EquipmentTable extends $Record {
        lootTable(): $ResourceKey<$LootTable>;
        slotDropChances(): $Map<$EquipmentSlot, number>;
        static CODEC: $Codec<$EquipmentTable>;
        static DROP_CHANCES_CODEC: $Codec<$Map<$EquipmentSlot, number>>;
        constructor(arg0: $ResourceKey_<$LootTable>, arg1: $Map_<$EquipmentSlot_, number>);
    }
    /**
     * Values that may be interpreted as {@link $EquipmentTable}.
     */
    export type $EquipmentTable_ = { slotDropChances?: $Map_<$EquipmentSlot_, number>, lootTable?: $ResourceKey_<$LootTable>,  } | [slotDropChances?: $Map_<$EquipmentSlot_, number>, lootTable?: $ResourceKey_<$LootTable>, ];
    export class $PortalProcessor {
        isSamePortal(arg0: $Portal_): boolean;
        isInsidePortalThisTick(): boolean;
        getPortalLocalTransition(): $Portal$Transition;
        setAsInsidePortalThisTick(arg0: boolean): void;
        processPortalTeleportation(arg0: $ServerLevel, arg1: $Entity, arg2: boolean): boolean;
        getPortalDestination(arg0: $ServerLevel, arg1: $Entity): $DimensionTransition;
        updateEntryPosition(arg0: $BlockPos_): void;
        hasExpired(): boolean;
        getPortalTime(): number;
        getEntryPosition(): $BlockPos;
        constructor(arg0: $Portal_, arg1: $BlockPos_);
        get insidePortalThisTick(): boolean;
        get portalLocalTransition(): $Portal$Transition;
        set asInsidePortalThisTick(value: boolean);
        get portalTime(): number;
        get entryPosition(): $BlockPos;
    }
    export class $MobSpawnType extends $Enum<$MobSpawnType> {
        static values(): $MobSpawnType[];
        static valueOf(arg0: string): $MobSpawnType;
        static ignoresLightRequirements(arg0: $MobSpawnType_): boolean;
        static isSpawner(arg0: $MobSpawnType_): boolean;
        static CONVERSION: $MobSpawnType;
        static STRUCTURE: $MobSpawnType;
        static BUCKET: $MobSpawnType;
        static DISPENSER: $MobSpawnType;
        static SPAWNER: $MobSpawnType;
        static EVENT: $MobSpawnType;
        static MOB_SUMMONED: $MobSpawnType;
        static NATURAL: $MobSpawnType;
        static SPAWN_EGG: $MobSpawnType;
        static PATROL: $MobSpawnType;
        static CHUNK_GENERATION: $MobSpawnType;
        static TRIAL_SPAWNER: $MobSpawnType;
        static BREEDING: $MobSpawnType;
        static REINFORCEMENT: $MobSpawnType;
        static COMMAND: $MobSpawnType;
        static TRIGGERED: $MobSpawnType;
        static JOCKEY: $MobSpawnType;
    }
    /**
     * Values that may be interpreted as {@link $MobSpawnType}.
     */
    export type $MobSpawnType_ = "natural" | "chunk_generation" | "spawner" | "structure" | "breeding" | "mob_summoned" | "jockey" | "event" | "conversion" | "reinforcement" | "triggered" | "bucket" | "spawn_egg" | "command" | "dispenser" | "patrol" | "trial_spawner";
    export class $ExperienceOrb extends $Entity {
        getValue(): number;
        getIcon(): number;
        static award(arg0: $ServerLevel, arg1: $Vec3_, arg2: number): void;
        static getExperienceValue(arg0: number): number;
        static tryMergeToExisting(arg0: $ServerLevel, arg1: $Vec3_, arg2: number): boolean;
        repairPlayerItems(arg0: $ServerPlayer, arg1: number): number;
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
        static FLAG_ONFIRE: number;
        static BOARDING_COOLDOWN: number;
        removalReason: $Entity$RemovalReason;
        yRotO: number;
        static CONTENTS_SLOT_INDEX: number;
        level: $Level;
        yRot: number;
        count: number;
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
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        invulnerableTime: number;
        static UUID_TAG: string;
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
        value: number;
        static DEFAULT_BB_HEIGHT: number;
        levelCallback: $EntityInLevelCallback;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        flyDist: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        ars_nouveau$luminance: number;
        static PASSENGERS_TAG: string;
        blocksBuilding: boolean;
        stringUUID: string;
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
        constructor(arg0: $Level_, arg1: number, arg2: number, arg3: number, arg4: number);
        constructor(arg0: $EntityType_<$ExperienceOrb>, arg1: $Level_);
        get icon(): number;
    }
    export class $Display$LinearIntInterpolator extends $Record implements $Display$IntInterpolator {
    }
    /**
     * Values that may be interpreted as {@link $Display$LinearIntInterpolator}.
     */
    export type $Display$LinearIntInterpolator_ = { previous?: number, current?: number,  } | [previous?: number, current?: number, ];
    export class $EntityDimensions extends $Record {
        scale(arg0: number, arg1: number): $EntityDimensions;
        scale(arg0: number): $EntityDimensions;
        fixed(): boolean;
        static fixed(arg0: number, arg1: number): $EntityDimensions;
        height(): number;
        width(): number;
        withEyeHeight(arg0: number): $EntityDimensions;
        makeBoundingBox(arg0: $Vec3_): $AABB;
        makeBoundingBox(arg0: number, arg1: number, arg2: number): $AABB;
        withAttachments(arg0: $EntityAttachments$Builder): $EntityDimensions;
        eyeHeight(): number;
        static scalable(arg0: number, arg1: number): $EntityDimensions;
        attachments(): $EntityAttachments;
        constructor(arg0: number, arg1: number, arg2: boolean);
        constructor(arg0: number, arg1: number, arg2: number, arg3: $EntityAttachments, arg4: boolean);
    }
    /**
     * Values that may be interpreted as {@link $EntityDimensions}.
     */
    export type $EntityDimensions_ = { eyeHeight?: number, height?: number, fixed?: boolean, attachments?: $EntityAttachments, width?: number,  } | [eyeHeight?: number, height?: number, fixed?: boolean, attachments?: $EntityAttachments, width?: number, ];
    export class $EntityAttachment extends $Enum<$EntityAttachment> {
        static values(): $EntityAttachment[];
        static valueOf(arg0: string): $EntityAttachment;
        createFallbackPoints(arg0: number, arg1: number): $List<$Vec3>;
        static VEHICLE: $EntityAttachment;
        static NAME_TAG: $EntityAttachment;
        static PASSENGER: $EntityAttachment;
        static WARDEN_CHEST: $EntityAttachment;
    }
    /**
     * Values that may be interpreted as {@link $EntityAttachment}.
     */
    export type $EntityAttachment_ = "passenger" | "vehicle" | "name_tag" | "warden_chest";
    export class $TraceableEntity {
    }
    export interface $TraceableEntity {
        getOwner(): $Entity;
        get owner(): $Entity;
    }
    /**
     * Values that may be interpreted as {@link $TraceableEntity}.
     */
    export type $TraceableEntity_ = (() => $Entity);
    export class $HumanoidArm extends $Enum<$HumanoidArm> implements $OptionEnum, $StringRepresentable {
        static values(): $HumanoidArm[];
        static valueOf(arg0: string): $HumanoidArm;
        getKey(): string;
        getId(): number;
        getOpposite(): $HumanoidArm;
        getSerializedName(): string;
        getCaption(): $Component;
        getRemappedEnumConstantName(): string;
        static CODEC: $Codec<$HumanoidArm>;
        static LEFT: $HumanoidArm;
        static BY_ID: $IntFunction<$HumanoidArm>;
        static RIGHT: $HumanoidArm;
        get key(): string;
        get id(): number;
        get opposite(): $HumanoidArm;
        get serializedName(): string;
        get caption(): $Component;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $HumanoidArm}.
     */
    export type $HumanoidArm_ = "left" | "right";
    export class $EntityType$EntityFactory<T extends $Entity> {
    }
    export interface $EntityType$EntityFactory<T extends $Entity> {
        create(arg0: $EntityType_<T>, arg1: $Level_): T;
    }
    /**
     * Values that may be interpreted as {@link $EntityType$EntityFactory}.
     */
    export type $EntityType$EntityFactory_<T> = ((arg0: $EntityType<T>, arg1: $Level) => T);
    export class $MoverType extends $Enum<$MoverType> {
        static values(): $MoverType[];
        static valueOf(arg0: string): $MoverType;
        static PLAYER: $MoverType;
        static PISTON: $MoverType;
        static SHULKER_BOX: $MoverType;
        static SELF: $MoverType;
        static SHULKER: $MoverType;
    }
    /**
     * Values that may be interpreted as {@link $MoverType}.
     */
    export type $MoverType_ = "self" | "player" | "piston" | "shulker_box" | "shulker";
    export class $Entity$RemovalReason extends $Enum<$Entity$RemovalReason> {
        static values(): $Entity$RemovalReason[];
        static valueOf(arg0: string): $Entity$RemovalReason;
        shouldDestroy(): boolean;
        shouldSave(): boolean;
        static UNLOADED_TO_CHUNK: $Entity$RemovalReason;
        static UNLOADED_WITH_PLAYER: $Entity$RemovalReason;
        static DISCARDED: $Entity$RemovalReason;
        static CHANGED_DIMENSION: $Entity$RemovalReason;
        static KILLED: $Entity$RemovalReason;
    }
    /**
     * Values that may be interpreted as {@link $Entity$RemovalReason}.
     */
    export type $Entity$RemovalReason_ = "killed" | "discarded" | "unloaded_to_chunk" | "unloaded_with_player" | "changed_dimension";
    export class $Saddleable {
    }
    export interface $Saddleable {
        isSaddled(): boolean;
        getSaddleSoundEvent(): $SoundEvent;
        isSaddleable(): boolean;
        equipSaddle(arg0: $ItemStack_, arg1: $SoundSource_): void;
        get saddled(): boolean;
        get saddleSoundEvent(): $SoundEvent;
        get saddleable(): boolean;
    }
    export class $Targeting {
    }
    export interface $Targeting {
        getTarget(): $LivingEntity;
        get target(): $LivingEntity;
    }
    /**
     * Values that may be interpreted as {@link $Targeting}.
     */
    export type $Targeting_ = (() => $LivingEntity);
    export class $Pose extends $Enum<$Pose> {
        static values(): $Pose[];
        static valueOf(arg0: string): $Pose;
        id(): number;
        static SLEEPING: $Pose;
        static SNIFFING: $Pose;
        static EMERGING: $Pose;
        static INHALING: $Pose;
        static FALL_FLYING: $Pose;
        static LONG_JUMPING: $Pose;
        static BY_ID: $IntFunction<$Pose>;
        static DYING: $Pose;
        static CROAKING: $Pose;
        static STREAM_CODEC: $StreamCodec<$ByteBuf, $Pose>;
        static STANDING: $Pose;
        static SWIMMING: $Pose;
        static SITTING: $Pose;
        static SHOOTING: $Pose;
        static SLIDING: $Pose;
        static USING_TONGUE: $Pose;
        static CROUCHING: $Pose;
        static ROARING: $Pose;
        static DIGGING: $Pose;
        static SPIN_ATTACK: $Pose;
    }
    /**
     * Values that may be interpreted as {@link $Pose}.
     */
    export type $Pose_ = "standing" | "fall_flying" | "sleeping" | "swimming" | "spin_attack" | "crouching" | "long_jumping" | "dying" | "croaking" | "using_tongue" | "sitting" | "roaring" | "sniffing" | "emerging" | "digging" | "sliding" | "shooting" | "inhaling";
    export class $OwnableEntity {
    }
    export interface $OwnableEntity {
        getOwner(): $LivingEntity;
        level(): $EntityGetter;
        getOwnerUUID(): $UUID;
        get owner(): $LivingEntity;
        get ownerUUID(): $UUID;
    }
    export class $EquipmentSlotGroup extends $Enum<$EquipmentSlotGroup> implements $StringRepresentable {
        static bySlot(arg0: $EquipmentSlot_): $EquipmentSlotGroup;
        static values(): $EquipmentSlotGroup[];
        test(arg0: $EquipmentSlot_): boolean;
        static valueOf(arg0: string): $EquipmentSlotGroup;
        getSerializedName(): string;
        getRemappedEnumConstantName(): string;
        static HEAD: $EquipmentSlotGroup;
        static CODEC: $Codec<$EquipmentSlotGroup>;
        static OFFHAND: $EquipmentSlotGroup;
        static ARMOR: $EquipmentSlotGroup;
        static MAINHAND: $EquipmentSlotGroup;
        static LEGS: $EquipmentSlotGroup;
        static BY_ID: $IntFunction<$EquipmentSlotGroup>;
        static ANY: $EquipmentSlotGroup;
        static HAND: $EquipmentSlotGroup;
        static FEET: $EquipmentSlotGroup;
        static STREAM_CODEC: $StreamCodec<$ByteBuf, $EquipmentSlotGroup>;
        static CHEST: $EquipmentSlotGroup;
        static BODY: $EquipmentSlotGroup;
        get serializedName(): string;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $EquipmentSlotGroup}.
     */
    export type $EquipmentSlotGroup_ = "any" | "mainhand" | "offhand" | "hand" | "feet" | "legs" | "chest" | "head" | "armor" | "body";
    export class $Display extends $Entity implements $DisplayAccessor$1, $DisplayAccessor {
        getWidth(): number;
        getHeight(): number;
        setPosRotInterpolationDuration(arg0: number): void;
        getPosRotInterpolationDuration(): number;
        getPackedBrightnessOverride(): number;
        calculateInterpolationProgress(arg0: number): number;
        getTransformationInterpolationDelay(): number;
        getTransformationInterpolationDuration(): number;
        setTransformationInterpolationDelay(arg0: number): void;
        setTransformationInterpolationDuration(arg0: number): void;
        updateRenderSubState(arg0: boolean, arg1: number): void;
        setGlowColorOverride(arg0: number): void;
        setBillboardConstraints(arg0: $Display$BillboardConstraints_): void;
        getBillboardConstraints(): $Display$BillboardConstraints;
        getBrightnessOverride(): $Brightness;
        getGlowColorOverride(): number;
        setBrightnessOverride(arg0: $Brightness_): void;
        static createTransformation(arg0: $SynchedEntityData): $Transformation;
        setHeight(arg0: number): void;
        setWidth(arg0: number): void;
        static getDataPosRotInterpolationId$axiom_$md$7c0e7e$1(): $EntityDataAccessor<any>;
        setViewRange(arg0: number): void;
        renderState(): $Display$RenderState;
        getViewRange(): number;
        getShadowRadius(): number;
        setShadowRadius(arg0: number): void;
        setTransformation(arg0: $Transformation): void;
        getShadowStrength(): number;
        setShadowStrength(arg0: number): void;
        static getDataTransformationInterpolationDurationId$axiom_$md$7c0e7e$0(): $EntityDataAccessor<any>;
        invokeSetWidth(arg0: number): void;
        invokeSetHeight(arg0: number): void;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static ENTITY_COUNTER: $AtomicInteger;
        ars_Nouveau$motions: $Stack<any>;
        static NO_BRIGHTNESS_OVERRIDE: number;
        an_isRewinding: boolean;
        static TAG_POS_ROT_INTERPOLATION_DURATION: string;
        noPhysics: boolean;
        yo: number;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        static TAG_WIDTH: string;
        static TAG_TRANSFORMATION: string;
        static TAG_SHADOW_RADIUS: string;
        static DATA_VIEW_RANGE_ID: $EntityDataAccessor<number>;
        static ID_TAG: string;
        static TAG_TRANSFORMATION_INTERPOLATION_DURATION: string;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        boardingCooldown: number;
        zo: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        static DATA_SHADOW_STRENGTH_ID: $EntityDataAccessor<number>;
        walkDist: number;
        noCulling: boolean;
        static DATA_SCALE_ID: $EntityDataAccessor<$Vector3f>;
        static TAG_SHADOW_STRENGTH: string;
        static DATA_SHADOW_RADIUS_ID: $EntityDataAccessor<number>;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        static UUID_TAG: string;
        portalProcess: $PortalProcessor;
        verticalCollision: boolean;
        static DATA_RIGHT_ROTATION_ID: $EntityDataAccessor<$Quaternionf>;
        verticalCollisionBelow: boolean;
        static DATA_TRANSLATION_ID: $EntityDataAccessor<$Vector3f>;
        static DATA_BRIGHTNESS_OVERRIDE_ID: $EntityDataAccessor<number>;
        static TAG_GLOW_COLOR_OVERRIDE: string;
        eyeHeight: number;
        static DEFAULT_BB_HEIGHT: number;
        flyDist: number;
        ars_nouveau$luminance: number;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        wasOnFire: boolean;
        zOld: number;
        static DATA_HEIGHT_ID: $EntityDataAccessor<number>;
        updateRenderState: boolean;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        wasTouchingWater: boolean;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        static TAG_BRIGHTNESS: string;
        uuid: $UUID;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        static BOARDING_COOLDOWN: number;
        yRotO: number;
        static CONTENTS_SLOT_INDEX: number;
        static TAG_HEIGHT: string;
        level: $Level;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        static LOGGER: $Logger;
        hurtMarked: boolean;
        entityData: $SynchedEntityData;
        static DATA_WIDTH_ID: $EntityDataAccessor<number>;
        static DATA_GLOW_COLOR_OVERRIDE_ID: $EntityDataAccessor<number>;
        invulnerableTime: number;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        static TAG_TRANSFORMATION_START_INTERPOLATION: string;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        random: $RandomSource;
        static DATA_BILLBOARD_RENDER_CONSTRAINTS_ID: $EntityDataAccessor<number>;
        yOld: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        levelCallback: $EntityInLevelCallback;
        static TAG_VIEW_RANGE: string;
        static DATA_LEFT_ROTATION_ID: $EntityDataAccessor<$Quaternionf>;
        static TAG_BILLBOARD: string;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        blocksBuilding: boolean;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        constructor(arg0: $EntityType_<never>, arg1: $Level_);
        get packedBrightnessOverride(): number;
        static get dataPosRotInterpolationId$axiom_$md$7c0e7e$1(): $EntityDataAccessor<any>;
        set transformation(value: $Transformation);
        static get dataTransformationInterpolationDurationId$axiom_$md$7c0e7e$0(): $EntityDataAccessor<any>;
    }
    export class $Crackiness$Level extends $Enum<$Crackiness$Level> {
        static values(): $Crackiness$Level[];
        static valueOf(arg0: string): $Crackiness$Level;
        static HIGH: $Crackiness$Level;
        static MEDIUM: $Crackiness$Level;
        static LOW: $Crackiness$Level;
        static NONE: $Crackiness$Level;
    }
    /**
     * Values that may be interpreted as {@link $Crackiness$Level}.
     */
    export type $Crackiness$Level_ = "none" | "low" | "medium" | "high";
    export class $Mob extends $LivingEntity implements $EquipmentUser, $Leashable, $Targeting, $EquipmentEntity, $NavigatingEntity, $MobAccessor$1, $EntityDropChanceAccessor, $MobAccessor$2, $MobAccessorMixin, $MobAccessor {
        getTarget(): $LivingEntity;
        setTarget(arg0: $LivingEntity): void;
        shouldPassengersInheritMalus(): boolean;
        handler$kbi004$jurassicsaga$aiStep(arg0: $CallbackInfo): void;
        populateDefaultEquipmentSlots(arg0: $RandomSource, arg1: $DifficultyInstance): void;
        lithium$setRegisteredToWorld(arg0: $PathNavigation): void;
        setItemSlotAndDropWhenKilled(arg0: $EquipmentSlot_, arg1: $ItemStack_): void;
        playAmbientSound(): void;
        isSpawnCancelled(): boolean;
        getNavigation(): $PathNavigation;
        equip(arg0: $ResourceKey_<$LootTable>, arg1: $Map_<$EquipmentSlot_, number>): void;
        equip(arg0: $EquipmentTable_): void;
        convertTo<T extends $Mob>(arg0: $EntityType_<T>, arg1: boolean): T;
        /**
         * @deprecated
         */
        finalizeSpawn(arg0: $ServerLevelAccessor, arg1: $DifficultyInstance, arg2: $MobSpawnType_, arg3: $SpawnGroupData): $SpawnGroupData;
        getDefaultLootTable(): $ResourceKey<$LootTable>;
        lithium$updateNavigationRegistration(): void;
        getMaxHeadXRot(): number;
        registerGoals(): void;
        static checkMobSpawnRules(arg0: $EntityType_<$Mob>, arg1: $LevelAccessor, arg2: $MobSpawnType_, arg3: $BlockPos_, arg4: $RandomSource): boolean;
        canPickUpLoot(): boolean;
        setBodyArmorItem(arg0: $ItemStack_): void;
        isBodyArmorItem(arg0: $ItemStack_): boolean;
        isWearingBodyArmor(): boolean;
        isMaxGroupSizeReached(arg0: number): boolean;
        isWithinMeleeAttackRange(arg0: $LivingEntity): boolean;
        setPathfindingMalus(arg0: $PathType_, arg1: number): void;
        getAmbientSoundInterval(): number;
        static createMobAttributes(): $AttributeSupplier$Builder;
        equipItemIfPossible(arg0: $ItemStack_): $ItemStack;
        getPathfindingMalus(arg0: $PathType_): number;
        clampHeadRotationToBody(): void;
        canFireProjectileWeapon(arg0: $ProjectileWeaponItem): boolean;
        canReplaceCurrentItem(arg0: $ItemStack_, arg1: $ItemStack_): boolean;
        isPersistenceRequired(): boolean;
        requiresCustomPersistence(): boolean;
        static getEquipmentForSlot(arg0: $EquipmentSlot_, arg1: number): $Item;
        enchantSpawnedArmor(arg0: $ServerLevelAccessor, arg1: $RandomSource, arg2: $EquipmentSlot_, arg3: $DifficultyInstance): void;
        getMaxSpawnClusterSize(): number;
        onOffspringSpawnedFromEgg(arg0: $Player, arg1: $Mob): void;
        enchantSpawnedWeapon(arg0: $ServerLevelAccessor, arg1: $RandomSource, arg2: $DifficultyInstance): void;
        canReplaceEqualItem(arg0: $ItemStack_, arg1: $ItemStack_): boolean;
        isWithinRestriction(): boolean;
        isWithinRestriction(arg0: $BlockPos_): boolean;
        getAttackBoundingBox(): $AABB;
        dropPreservedEquipment(): void;
        dropPreservedEquipment(arg0: $Predicate_<$ItemStack>): $Set<$EquipmentSlot>;
        getEquipmentDropChance(arg0: $EquipmentSlot_): number;
        leashTooFarBehaviour(): void;
        shouldDespawnInPeaceful(): boolean;
        checkSpawnObstruction(arg0: $LevelReader): boolean;
        setPersistenceRequired(): void;
        redirect$jbg000$moonlight$fixSpawnAnimX(arg0: $Mob, arg1: number): number;
        populateDefaultEquipmentEnchantments(arg0: $ServerLevelAccessor, arg1: $RandomSource, arg2: $DifficultyInstance): void;
        playAttackSound(): void;
        setSpawnCancelled(arg0: boolean): void;
        removeFreeWill(): void;
        isAggressive(): boolean;
        wantsToPickUp(arg0: $ItemStack_): boolean;
        sendDebugPackets(): void;
        isLeftHanded(): boolean;
        onPathfindingDone(): void;
        getRestrictCenter(): $BlockPos;
        getRestrictRadius(): number;
        setAggressive(arg0: boolean): void;
        getHeadRotSpeed(): number;
        onPathfindingStart(): void;
        getAmbientSound(): $SoundEvent;
        createNavigation(arg0: $Level_): $PathNavigation;
        updateControlFlags(): void;
        stopInPlace(): void;
        customServerAiStep(): void;
        setDropChance(arg0: $EquipmentSlot_, arg1: number): void;
        getPickupReach(): $Vec3i;
        mobInteract(arg0: $Player, arg1: $InteractionHand_): $InteractionResult;
        getLeashData(): $Leashable$LeashData;
        setLeftHanded(arg0: boolean): void;
        setLeashData(arg0: $Leashable$LeashData): void;
        setGuaranteedDrop(arg0: $EquipmentSlot_): void;
        getMaxHeadYRot(): number;
        canBeLeashed(): boolean;
        getSpawnType(): $MobSpawnType;
        getMoveControl(): $MoveControl;
        canHoldItem(arg0: $ItemStack_): boolean;
        isSunBurnTick(): boolean;
        removeAllGoals(arg0: $Predicate_<$Goal>): void;
        createBodyControl(): $BodyRotationControl;
        getTargetFromBrain(): $LivingEntity;
        getJumpControl(): $JumpControl;
        setCanPickUpLoot(arg0: boolean): void;
        removeWhenFarAway(arg0: number): boolean;
        getLookControl(): $LookControl;
        getBodyArmorItem(): $ItemStack;
        clearRestriction(): void;
        hasRestriction(): boolean;
        handler$jee000$apotheosis$apoth_dropBonusLootTables(arg0: $DamageSource_, arg1: boolean, arg2: $CallbackInfo): void;
        modifyExpressionValue$gdd000$crittersandcompanions$checkAndHandleImportantInteractions(arg0: boolean, arg1: $ItemStack_): boolean;
        lithium$isRegisteredToWorld(): boolean;
        lithium$getRegisteredNavigation(): $PathNavigation;
        lookAt(arg0: $Entity, arg1: number, arg2: number): void;
        modifyExpressionValue$heb000$create$mobRidingContraptionsMaintainTheirAttackBox(arg0: $Entity): $Entity;
        spawnAnim(): void;
        isNoAi(): boolean;
        setNoAi(arg0: boolean): void;
        setZza(arg0: number): void;
        ate(): void;
        setYya(arg0: number): void;
        setXxa(arg0: number): void;
        getSensing(): $Sensing;
        pickUpItem(arg0: $ItemEntity): void;
        restrictTo(arg0: $BlockPos_, arg1: number): void;
        dropLeash(arg0: boolean, arg1: boolean): void;
        checkSpawnRules(arg0: $LevelAccessor, arg1: $MobSpawnType_): boolean;
        setBaby(arg0: boolean): void;
        equip(arg0: $ResourceKey_<$LootTable>, arg1: $LootParams, arg2: $Map_<$EquipmentSlot_, number>): void;
        equip(arg0: $ResourceKey_<$LootTable>, arg1: $LootParams, arg2: number, arg3: $Map_<$EquipmentSlot_, number>): void;
        equip(arg0: $EquipmentTable_, arg1: $LootParams): void;
        resolveSlot(arg0: $ItemStack_, arg1: $List_<$EquipmentSlot_>): $EquipmentSlot;
        getLeashHolder(): $Entity;
        setLeashedTo(arg0: $Entity, arg1: boolean): void;
        closeRangeLeashBehaviour(arg0: $Entity): void;
        handleLeashAtDistance(arg0: $Entity, arg1: number): boolean;
        setDelayedLeashHolderId(arg0: number): void;
        elasticRangeLeashBehaviour(arg0: $Entity, arg1: number): void;
        canHaveALeashAttachedToIt(): boolean;
        writeLeashData(arg0: $CompoundTag_, arg1: $Leashable$LeashData): void;
        readLeashData(arg0: $CompoundTag_): $Leashable$LeashData;
        mayBeLeashed(): boolean;
        isLeashed(): boolean;
        callGetAmbientSound(): $SoundEvent;
        getGoalSelector(): $GoalSelector;
        callMobInteract(arg0: $Player, arg1: $InteractionHand_): $InteractionResult;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        static MAX_WEARING_ARMOR_CHANCE: number;
        lastHurtByPlayerTime: number;
        static PRESERVE_ITEM_DROP_CHANCE_THRESHOLD: number;
        autoSpinAttackItemStack: $ItemStack;
        lerpYRot: number;
        static DEFAULT_BASE_GRAVITY: number;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static USE_ITEM_INTERVAL: number;
        static ENTITY_COUNTER: $AtomicInteger;
        lerpYHeadRot: number;
        static MAX_PICKUP_LOOT_CHANCE: number;
        ars_Nouveau$motions: $Stack<any>;
        navigation: $PathNavigation;
        useItem: $ItemStack;
        yHeadRot: number;
        an_isRewinding: boolean;
        noPhysics: boolean;
        fallFlyTicks: number;
        autoSpinAttackDmg: number;
        yo: number;
        static DATA_LIVING_ENTITY_FLAGS: $EntityDataAccessor<number>;
        yBodyRotO: number;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        zza: number;
        rotOffs: number;
        goalSelector: $GoalSelector;
        handDropChances: number[];
        swingingArm: $InteractionHand;
        static ID_TAG: string;
        armorDropChances: number[];
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        boardingCooldown: number;
        zo: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        walkDist: number;
        lastHurt: number;
        noCulling: boolean;
        walkAnimation: $WalkAnimationState;
        appliedScale: number;
        yya: number;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        oAttackAnim: number;
        yHeadRotO: number;
        static UUID_TAG: string;
        hurtDuration: number;
        static DEATH_DURATION: number;
        portalProcess: $PortalProcessor;
        dead: boolean;
        verticalCollision: boolean;
        static RANDOM_SPAWN_BONUS_ID: $ResourceLocation;
        verticalCollisionBelow: boolean;
        static DEFAULT_BABY_SCALE: number;
        eyeHeight: number;
        static ATTRIBUTES_FIELD: string;
        static UPDATE_GOAL_SELECTOR_EVERY_N_TICKS: number;
        static DEFAULT_BB_HEIGHT: number;
        xxa: number;
        lerpHeadSteps: number;
        flyDist: number;
        ars_nouveau$luminance: number;
        brain: $Brain<never>;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        wasOnFire: boolean;
        autoSpinAttackTicks: number;
        attackAnim: number;
        noActionTime: number;
        zOld: number;
        timeOffs: number;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        static LIVING_ENTITY_FLAG_SPIN_ATTACK: number;
        wasTouchingWater: boolean;
        rotA: number;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        damageContainers: $Stack<$DamageContainer>;
        static DEFAULT_EQUIPMENT_DROP_CHANCE: number;
        static ARMOR_SLOT_OFFSET: number;
        run: number;
        swingTime: number;
        static BODY_ARMOR_OFFSET: number;
        uuid: $UUID;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        static MAX_ENCHANTED_ARMOR_CHANCE: number;
        static MAX_ENCHANTED_WEAPON_CHANCE: number;
        jumpControl: $JumpControl;
        animStepO: number;
        lastHurtByPlayer: $Player;
        static BOARDING_COOLDOWN: number;
        static PRESERVE_ITEM_DROP_CHANCE: number;
        static SWING_DURATION: number;
        yRotO: number;
        static MIN_MOVEMENT_DISTANCE: number;
        static CONTENTS_SLOT_INDEX: number;
        static BASE_JUMP_POWER: number;
        level: $Level;
        static PICKUP_REACH: number;
        ambientSoundTime: number;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        oRun: number;
        targetSelector: $GoalSelector;
        lookControl: $LookControl;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        hurtTime: number;
        xpReward: number;
        swinging: boolean;
        hurtMarked: boolean;
        attackStrengthTicker: number;
        useItemRemaining: number;
        entityData: $SynchedEntityData;
        static SLEEPING_DIMENSIONS: $EntityDimensions;
        deathTime: number;
        static EQUIPMENT_SLOT_OFFSET: number;
        invulnerableTime: number;
        jumping: boolean;
        moveControl: $MoveControl;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        irons_lib$transmogPreview: boolean;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static ARMOR_SLOTS: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        static LIVING_ENTITY_FLAG_OFF_HAND: number;
        random: $RandomSource;
        lerpSteps: number;
        static PLAYER_HURT_EXPERIENCE_TIME: number;
        yOld: number;
        static HAND_SLOTS: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        static LIVING_ENTITY_FLAG_IS_USING: number;
        bodyArmorDropChance: number;
        levelCallback: $EntityInLevelCallback;
        static EXTRA_RENDER_CULLING_SIZE_WITH_BIG_HAT: number;
        lerpX: number;
        lerpZ: number;
        lerpY: number;
        lerpXRot: number;
        removeArrowTime: number;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        animStep: number;
        yBodyRot: number;
        blocksBuilding: boolean;
        deathScore: number;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        invulnerableDuration: number;
        removeStingerTime: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        constructor(arg0: $EntityType_<$Mob>, arg1: $Level_);
        get defaultLootTable(): $ResourceKey<$LootTable>;
        get maxHeadXRot(): number;
        get wearingBodyArmor(): boolean;
        get ambientSoundInterval(): number;
        get maxSpawnClusterSize(): number;
        get attackBoundingBox(): $AABB;
        get restrictCenter(): $BlockPos;
        get restrictRadius(): number;
        get headRotSpeed(): number;
        get ambientSound(): $SoundEvent;
        get pickupReach(): $Vec3i;
        set guaranteedDrop(value: $EquipmentSlot_);
        get maxHeadYRot(): number;
        get spawnType(): $MobSpawnType;
        get sunBurnTick(): boolean;
        get targetFromBrain(): $LivingEntity;
        get sensing(): $Sensing;
        set baby(value: boolean);
        get leashHolder(): $Entity;
        set delayedLeashHolderId(value: number);
        get leashed(): boolean;
    }
    export class $Leashable$LeashData {
        setLeashHolder(arg0: $Entity): void;
        delayedLeashHolderId: number;
        leashHolder: $Entity;
        delayedLeashInfo: $Either<$UUID, $BlockPos>;
        constructor(arg0: number);
        constructor(arg0: $Entity);
        constructor(arg0: $Either<$UUID_, $BlockPos_>);
    }
    export class $Entity$MoveFunction {
    }
    export interface $Entity$MoveFunction {
        accept(arg0: $Entity, arg1: number, arg2: number, arg3: number): void;
    }
    /**
     * Values that may be interpreted as {@link $Entity$MoveFunction}.
     */
    export type $Entity$MoveFunction_ = ((arg0: $Entity, arg1: number, arg2: number, arg3: number) => void);
    export class $EntityAttachments {
        get(arg0: $EntityAttachment_, arg1: number, arg2: number): $Vec3;
        scale(arg0: number, arg1: number, arg2: number): $EntityAttachments;
        static builder(): $EntityAttachments$Builder;
        getNullable(arg0: $EntityAttachment_, arg1: number, arg2: number): $Vec3;
        static createDefault(arg0: number, arg1: number): $EntityAttachments;
        getClamped(arg0: $EntityAttachment_, arg1: number, arg2: number): $Vec3;
        constructor(arg0: $Map_<$EntityAttachment_, $List_<$Vec3_>>);
    }
    export class $EntitySelector {
        static pushableBy(arg0: $Entity): $Predicate<$Entity>;
        static notRiding(arg0: $Entity): $Predicate<$Entity>;
        static withinDistance(arg0: number, arg1: number, arg2: number, arg3: number): $Predicate<$Entity>;
        static ENTITY_STILL_ALIVE: $Predicate<$Entity>;
        static NO_SPECTATORS: $Predicate<$Entity>;
        static ENTITY_NOT_BEING_RIDDEN: $Predicate<$Entity>;
        static LIVING_ENTITY_STILL_ALIVE: $Predicate<$Entity>;
        static CAN_BE_COLLIDED_WITH: $Predicate<$Entity>;
        static NO_CREATIVE_OR_SPECTATOR: $Predicate<$Entity>;
        static CONTAINER_ENTITY_SELECTOR: $Predicate<$Entity>;
    }
    /**
     * Values that may be interpreted as {@link $EntitySelector}.
     */
    export type $EntitySelector_ = string;
    export class $AgeableMob extends $PathfinderMob {
        getAge(): number;
        setAge(arg0: number): void;
        static getSpeedUpSecondsWhenFeeding(arg0: number): number;
        ageBoundaryReached(): void;
        getBreedOffspring(arg0: $ServerLevel, arg1: $AgeableMob): $AgeableMob;
        ageUp(arg0: number, arg1: boolean): void;
        ageUp(arg0: number): void;
        canBreed(): boolean;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        static MAX_WEARING_ARMOR_CHANCE: number;
        lastHurtByPlayerTime: number;
        static PRESERVE_ITEM_DROP_CHANCE_THRESHOLD: number;
        autoSpinAttackItemStack: $ItemStack;
        lerpYRot: number;
        static DEFAULT_BASE_GRAVITY: number;
        xRot: number;
        wasEyeInWater: boolean;
        hasImpulse: boolean;
        static USE_ITEM_INTERVAL: number;
        static ENTITY_COUNTER: $AtomicInteger;
        lerpYHeadRot: number;
        static DEFAULT_WALK_TARGET_VALUE: number;
        static MAX_PICKUP_LOOT_CHANCE: number;
        ars_Nouveau$motions: $Stack<any>;
        navigation: $PathNavigation;
        useItem: $ItemStack;
        yHeadRot: number;
        an_isRewinding: boolean;
        noPhysics: boolean;
        fallFlyTicks: number;
        autoSpinAttackDmg: number;
        yo: number;
        forcedAgeTimer: number;
        static DATA_LIVING_ENTITY_FLAGS: $EntityDataAccessor<number>;
        yBodyRotO: number;
        static FLAG_ONFIRE: number;
        removalReason: $Entity$RemovalReason;
        zza: number;
        rotOffs: number;
        goalSelector: $GoalSelector;
        handDropChances: number[];
        swingingArm: $InteractionHand;
        static ID_TAG: string;
        armorDropChances: number[];
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_1_0: number;
        xRotO: number;
        boardingCooldown: number;
        zo: number;
        static DATA_POSE: $EntityDataAccessor<$Pose>;
        walkDist: number;
        lastHurt: number;
        noCulling: boolean;
        walkAnimation: $WalkAnimationState;
        appliedScale: number;
        yya: number;
        forgeFluidTypeHeight: $Object2DoubleMap<$FluidType>;
        oAttackAnim: number;
        yHeadRotO: number;
        static UUID_TAG: string;
        hurtDuration: number;
        static DEATH_DURATION: number;
        portalProcess: $PortalProcessor;
        dead: boolean;
        verticalCollision: boolean;
        static RANDOM_SPAWN_BONUS_ID: $ResourceLocation;
        verticalCollisionBelow: boolean;
        static DEFAULT_BABY_SCALE: number;
        eyeHeight: number;
        static ATTRIBUTES_FIELD: string;
        static UPDATE_GOAL_SELECTOR_EVERY_N_TICKS: number;
        static DEFAULT_BB_HEIGHT: number;
        xxa: number;
        lerpHeadSteps: number;
        flyDist: number;
        ars_nouveau$luminance: number;
        brain: $Brain<never>;
        static PASSENGERS_TAG: string;
        stringUUID: string;
        wasOnFire: boolean;
        autoSpinAttackTicks: number;
        attackAnim: number;
        noActionTime: number;
        zOld: number;
        static BABY_START_AGE: number;
        timeOffs: number;
        static DATA_SHARED_FLAGS_ID: $EntityDataAccessor<number>;
        static LIVING_ENTITY_FLAG_SPIN_ATTACK: number;
        forcedAge: number;
        wasTouchingWater: boolean;
        rotA: number;
        horizontalCollision: boolean;
        dimensions: $EntityDimensions;
        firstTick: boolean;
        damageContainers: $Stack<$DamageContainer>;
        castingSpell: $SpellData;
        static DEFAULT_EQUIPMENT_DROP_CHANCE: number;
        static ARMOR_SLOT_OFFSET: number;
        run: number;
        swingTime: number;
        static BODY_ARMOR_OFFSET: number;
        uuid: $UUID;
        stuckSpeedMultiplier: $Vec3;
        tickCount: number;
        static MAX_ENCHANTED_ARMOR_CHANCE: number;
        static MAX_ENCHANTED_WEAPON_CHANCE: number;
        jumpControl: $JumpControl;
        hasUsedSingleAttack: boolean;
        animStepO: number;
        lastHurtByPlayer: $Player;
        static BOARDING_COOLDOWN: number;
        static PRESERVE_ITEM_DROP_CHANCE: number;
        static SWING_DURATION: number;
        yRotO: number;
        static MIN_MOVEMENT_DISTANCE: number;
        static CONTENTS_SLOT_INDEX: number;
        static BASE_JUMP_POWER: number;
        level: $Level;
        static PICKUP_REACH: number;
        ambientSoundTime: number;
        yRot: number;
        moveDist: number;
        mainSupportingBlockPos: ($BlockPos) | undefined;
        static FLAG_FALL_FLYING: number;
        oRun: number;
        targetSelector: $GoalSelector;
        lookControl: $LookControl;
        drinkTime: number;
        create_diesel_generators$turretPos: $BlockPos;
        xOld: number;
        wasInPowderSnow: boolean;
        hurtTime: number;
        xpReward: number;
        swinging: boolean;
        hurtMarked: boolean;
        attackStrengthTicker: number;
        useItemRemaining: number;
        entityData: $SynchedEntityData;
        static SLEEPING_DIMENSIONS: $EntityDimensions;
        deathTime: number;
        static EQUIPMENT_SLOT_OFFSET: number;
        invulnerableTime: number;
        jumping: boolean;
        moveControl: $MoveControl;
        static BASE_TICKS_REQUIRED_TO_FREEZE: number;
        fallDistance: number;
        irons_lib$transmogPreview: boolean;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_5: number;
        static MAX_ENTITY_TAG_COUNT: number;
        static ARMOR_SLOTS: number;
        static DELTA_AFFECTED_BY_BLOCKS_BELOW_0_2: number;
        static LIVING_ENTITY_FLAG_OFF_HAND: number;
        random: $RandomSource;
        lerpSteps: number;
        static PLAYER_HURT_EXPERIENCE_TIME: number;
        yOld: number;
        static HAND_SLOTS: number;
        static DEFAULT_BB_WIDTH: number;
        /**
         * @deprecated
         */
        fluidHeight: $Object2DoubleMap<$TagKey<$Fluid>>;
        minorHorizontalCollision: boolean;
        static LIVING_ENTITY_FLAG_IS_USING: number;
        spells: $HashMap<any, any>;
        bodyArmorDropChance: number;
        levelCallback: $EntityInLevelCallback;
        static EXTRA_RENDER_CULLING_SIZE_WITH_BIG_HAT: number;
        lerpX: number;
        lerpZ: number;
        lerpY: number;
        lerpXRot: number;
        removeArrowTime: number;
        walkDistO: number;
        static FREEZE_HURT_FREQUENCY: number;
        isInPowderSnow: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        animStep: number;
        yBodyRot: number;
        blocksBuilding: boolean;
        deathScore: number;
        static TOTAL_AIR_SUPPLY: number;
        xo: number;
        static FLAG_GLOWING: number;
        invulnerableDuration: number;
        removeStingerTime: number;
        static BASE_SAFE_FALL_DISTANCE: number;
        age: number;
        constructor(arg0: $EntityType_<$AgeableMob>, arg1: $Level_);
    }
    export class $ItemBasedSteering {
        boost(arg0: $RandomSource): boolean;
        addAdditionalSaveData(arg0: $CompoundTag_): void;
        readAdditionalSaveData(arg0: $CompoundTag_): void;
        boostFactor(): number;
        onSynced(): void;
        hasSaddle(): boolean;
        tickBoost(): void;
        setSaddle(arg0: boolean): void;
        constructor(arg0: $SynchedEntityData, arg1: $EntityDataAccessor_<number>, arg2: $EntityDataAccessor_<boolean>);
        set saddle(value: boolean);
    }
    export class $NeutralMob {
        static TAG_ANGRY_AT: string;
        static TAG_ANGER_TIME: string;
    }
    export interface $NeutralMob {
        getTarget(): $LivingEntity;
        setTarget(arg0: $LivingEntity): void;
        setRemainingPersistentAngerTime(arg0: number): void;
        getRemainingPersistentAngerTime(): number;
        readPersistentAngerSaveData(arg0: $Level_, arg1: $CompoundTag_): void;
        setLastHurtByPlayer(arg0: $Player): void;
        playerDied(arg0: $Player): void;
        canAttack(arg0: $LivingEntity): boolean;
        stopBeingAngry(): void;
        setLastHurtByMob(arg0: $LivingEntity): void;
        getLastHurtByMob(): $LivingEntity;
        updatePersistentAnger(arg0: $ServerLevel, arg1: boolean): void;
        addPersistentAngerSaveData(arg0: $CompoundTag_): void;
        startPersistentAngerTimer(): void;
        setPersistentAngerTarget(arg0: $UUID_): void;
        getPersistentAngerTarget(): $UUID;
        isAngryAtAllPlayers(arg0: $Level_): boolean;
        isAngryAt(arg0: $LivingEntity): boolean;
        isAngry(): boolean;
        forgetCurrentTargetAndRefreshUniversalAnger(): void;
        set lastHurtByPlayer(value: $Player);
        get angry(): boolean;
    }
    export class $AgeableMob$AgeableMobGroupData implements $SpawnGroupData {
        isShouldSpawnBaby(): boolean;
        getGroupSize(): number;
        getBabySpawnChance(): number;
        increaseGroupSizeByOne(): void;
        constructor(arg0: number);
        constructor(arg0: boolean);
        get shouldSpawnBaby(): boolean;
        get groupSize(): number;
        get babySpawnChance(): number;
    }
    export class $ReputationEventHandler {
    }
    export interface $ReputationEventHandler {
        onReputationEventFrom(arg0: $ReputationEventType, arg1: $Entity): void;
    }
    /**
     * Values that may be interpreted as {@link $ReputationEventHandler}.
     */
    export type $ReputationEventHandler_ = ((arg0: $ReputationEventType, arg1: $Entity) => void);
    export class $TamableAnimal$TamableAnimalPanicGoal extends $PanicGoal {
        static WATER_CHECK_DISTANCE_VERTICAL: number;
        speedModifier: number;
        posX: number;
        mob: $PathfinderMob;
        posY: number;
        posZ: number;
        this$0: $TamableAnimal;
    }
    export class $Display$ItemDisplay$ItemRenderState extends $Record {
        itemTransform(): $ItemDisplayContext;
        itemStack(): $ItemStack;
        constructor(arg0: $ItemStack_, arg1: $ItemDisplayContext_);
    }
    /**
     * Values that may be interpreted as {@link $Display$ItemDisplay$ItemRenderState}.
     */
    export type $Display$ItemDisplay$ItemRenderState_ = { itemStack?: $ItemStack_, itemTransform?: $ItemDisplayContext_,  } | [itemStack?: $ItemStack_, itemTransform?: $ItemDisplayContext_, ];
}
