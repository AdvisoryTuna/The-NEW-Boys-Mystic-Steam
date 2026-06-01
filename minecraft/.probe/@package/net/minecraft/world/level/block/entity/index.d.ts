import { $Services_ } from "@package/net/minecraft/server";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $EntityType_, $Entity, $EntityType, $LivingEntity, $Pose } from "@package/net/minecraft/world/entity";
import { $CallbackInfo, $CallbackInfoReturnable } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $ItemPredicate_ } from "@package/dev/latvian/mods/kubejs/item";
import { $AccessorBlockEntity, $AccessorBlockEntityType } from "@package/com/railwayteam/railways/mixin";
import { $AttachmentHolder } from "@package/net/neoforged/neoforge/attachment";
import { $AccessorBaseContainerBlockEntity, $AccessorBannerBlockEntity } from "@package/net/darkhax/bookshelf/common/mixin/access/block";
import { $VaultBlockEntity } from "@package/net/minecraft/world/level/block/entity/vault";
import { $Operation_ } from "@package/com/llamalad7/mixinextras/injector/wrapoperation";
import { $IBlockEntityExtension } from "@package/net/neoforged/neoforge/common/extensions";
import { $BlockEntityAccessor as $BlockEntityAccessor$1 } from "@package/net/yeoxuhang/ambiance/mixin";
import { $BlockState, $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $RegistryFriendlyByteBuf, $Connection } from "@package/net/minecraft/network";
import { $BlockEntityTypeAccessor as $BlockEntityTypeAccessor$1 } from "@package/net/wanmine/wab/mixin/accessor";
import { $GameProfile } from "@package/com/mojang/authlib";
import { $CampfireBlockEntityAccessor } from "@package/it/hurts/shatterbyte/reliquified_artifacts/mixin/accessor";
import { $InventoryChangeTracker, $InventoryChangeListener, $InventoryChangeEmitter } from "@package/net/caffeinemc/mods/lithium/common/block/entity/inventory_change_tracking";
import { $ChestAccessor } from "@package/einstein/subtle_effects/util";
import { $MutableComponent, $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $MobEffect } from "@package/net/minecraft/world/effect";
import { $SpecialLogicInventory } from "@package/net/fabricmc/fabric/impl/transfer/item";
import { $CommandSourceStack } from "@package/net/minecraft/commands";
import { $ComparatorTracker } from "@package/net/caffeinemc/mods/lithium/common/block/entity/inventory_comparator_tracking";
import { $ExtendedBlockEntityType } from "@package/net/caffeinemc/mods/sodium/client/render/chunk";
import { $LithiumTransferConditionInventory, $LithiumInventory } from "@package/net/caffeinemc/mods/lithium/api/inventory";
import { $BlockEntityTypeAccessor } from "@package/net/neoforged/neoforge/mixins";
import { $RenderDataBlockEntity } from "@package/net/fabricmc/fabric/api/blockview/v2";
import { $BeaconBlockEntityLightSource } from "@package/dev/lambdaurora/lambdynlights/echo";
import { $GameEventListener, $GameEvent, $GameEventListener$Provider, $PositionSource, $GameEvent$Context_, $GameEventListener$DeliveryMode } from "@package/net/minecraft/world/level/gameevent";
import { $BlockEntityRenderPredicate, $BlockEntityRenderPredicate_ } from "@package/net/caffeinemc/mods/sodium/api/blockentity";
import { $UUID_, $Set_, $Map, $List, $Map_, $List_, $Set, $UUID } from "@package/java/util";
import { $BrushableBlockEntityAccessor } from "@package/com/hollingsworth/arsnouveau/common/mixin";
import { $BlockPos, $BlockPos_, $Holder$Reference, $Vec3i, $HolderLookup$Provider, $Holder, $Direction_, $NonNullList, $Direction, $Registry, $HolderGetter, $Holder_ } from "@package/net/minecraft/core";
import { $RenderAttachmentBlockEntity } from "@package/net/fabricmc/fabric/api/rendering/data/v1";
import { $Packet } from "@package/net/minecraft/network/protocol";
import { $Enum, $Iterable, $Record, $Class, $Object } from "@package/java/lang";
import { $AccessorMixinBaseContainerBlockEntity, $AccessorMixinBrushableBlockEntity } from "@package/noobanidus/mods/lootr/common/mixin/accessor";
import { $SectionedEntityMovementListener } from "@package/net/caffeinemc/mods/lithium/common/tracking/entity";
import { $ItemLike_, $Spawner, $BlockGetter, $BaseCommandBlock, $BaseSpawner, $Level_, $Level } from "@package/net/minecraft/world/level";
import { $TrialSpawner$StateAccessor, $TrialSpawner, $TrialSpawnerState_, $TrialSpawnerState } from "@package/net/minecraft/world/level/block/entity/trialspawner";
import { $BlockEntityVisualizer } from "@package/dev/engine_room/flywheel/api/visualization";
import { $AzAnimatorAccessor, $AzAnimator } from "@package/mod/azure/azurelib/common/animation";
import { $CustomData, $ResolvableProfile_, $ResolvableProfile } from "@package/net/minecraft/world/item/component";
import { $ItemEntity } from "@package/net/minecraft/world/entity/item";
import { $ResourceKey, $ResourceLocation_, $ResourceKey_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $ByteBuf } from "@package/io/netty/buffer";
import { $AbstractFurnaceBlockEntityAccess } from "@package/snownee/jade/mixin";
import { $StreamCodec } from "@package/net/minecraft/network/codec";
import { $StructureTemplatePool } from "@package/net/minecraft/world/level/levelgen/structure/pools";
import { $DispenserBlockEntityAccessor } from "@package/net/mehvahdjukaar/moonlight/core/mixins/accessor";
import { $Codec } from "@package/com/mojang/serialization";
import { $RecipeHolder, $AbstractCookingRecipe, $RecipeHolder_, $CampfireCookingRecipe, $RecipeType_, $CraftingInput, $CraftingInput$Positioned } from "@package/net/minecraft/world/item/crafting";
import { $Either } from "@package/com/mojang/datafixers/util";
import { $CompletableFuture, $Executor, $Executor_ } from "@package/java/util/concurrent";
import { $Mesh } from "@package/dev/tr7zw/skinlayers/api";
import { $LevelBlock } from "@package/dev/latvian/mods/kubejs/level";
import { $FormattedCharSequence, $RandomSource, $StringRepresentable } from "@package/net/minecraft/util";
import { $RandomizableContainer, $MenuProvider, $Nameable, $Container, $Clearable, $LockCode_, $WorldlyContainer, $LockCode } from "@package/net/minecraft/world";
import { $CrashReportCategory } from "@package/net/minecraft";
import { $SoundEvent_, $SoundEvent } from "@package/net/minecraft/sounds";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $BeaconLightBehavior_, $BeaconLightBehavior } from "@package/dev/lambdaurora/lambdynlights/api/behavior";
import { $CraftingContainer, $AbstractContainerMenu, $ContainerData, $StackedContentsCompatible, $RecipeCraftingHolder } from "@package/net/minecraft/world/inventory";
import { $DataComponentType, $DataComponentMap$Builder, $DataComponentType_, $DataComponentMap, $DataComponentMap_, $DataComponentPatch_ } from "@package/net/minecraft/core/component";
import { $TransactionContext } from "@package/net/fabricmc/fabric/api/transfer/v1/transaction";
import { $Cullable } from "@package/dev/tr7zw/entityculling/versionless/access";
import { $UpdateReceiver, $LithiumStackList } from "@package/net/caffeinemc/mods/lithium/common/hopper";
import { $BlockEntityAccessor as $BlockEntityAccessor$2 } from "@package/net/hecco/bountifulfares/mixin/util";
import { $Item, $JukeboxSongPlayer, $Item_, $DyeColor, $DyeColor_, $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $SkullSettings } from "@package/dev/tr7zw/skinlayers/accessor";
import { $FilteredText_ } from "@package/net/minecraft/server/network";
import { $PlayerModelPart_, $Inventory, $Player, $StackedContents } from "@package/net/minecraft/world/entity/player";
import { $ModelData } from "@package/net/neoforged/neoforge/client/model/data";
import { $StructureMode, $StructureMode_ } from "@package/net/minecraft/world/level/block/state/properties";
import { $VibrationSystem$User, $VibrationSystem$Data, $VibrationSystem, $VibrationSystem$Listener } from "@package/net/minecraft/world/level/gameevent/vibrations";
import { $Mirror_, $Mirror, $Block, $Block_, $Rotation_, $SculkSpreader, $Rotation } from "@package/net/minecraft/world/level/block";
import { $Vec3, $Vec3_, $AABB } from "@package/net/minecraft/world/phys";
import { $BlockEntityAccessor } from "@package/com/copycatsplus/copycats/mixin/foundation/copycat";
import { $Type } from "@package/com/mojang/datafixers/types";
import { $FabricBlockEntityType, $FabricBlockEntityType$Builder } from "@package/net/fabricmc/fabric/api/object/builder/v1/block/entity";
import { $ETFEntity } from "@package/traben/entity_texture_features/utils";
import { $PistonMovingBlockEntity } from "@package/net/minecraft/world/level/block/piston";
import { $WrappedBlockEntityTickInvokerAccessor } from "@package/net/caffeinemc/mods/lithium/mixin/world/block_entity_ticking/sleeping";
import { $BlockEntityTypeExtension } from "@package/dev/engine_room/flywheel/impl/extension";
import { $Supplier_, $ObjIntConsumer_, $UnaryOperator_, $BooleanSupplier_, $Predicate_, $Function_ } from "@package/java/util/function";
import { $ReferenceArraySet } from "@package/it/unimi/dsi/fastutil/objects";
import { $ServerLevel, $ServerPlayer } from "@package/net/minecraft/server/level";
import { $BootstrapContext } from "@package/net/minecraft/data/worldgen";
import { $SetChangedHandlingBlockEntity, $SleepingBlockEntity } from "@package/net/caffeinemc/mods/lithium/common/block/entity";
import { $LootTable } from "@package/net/minecraft/world/level/storage/loot";
import { $ContainerSingleItem$BlockContainerSingleItem } from "@package/net/minecraft/world/ticks";
import { $TagKey_, $TagKey } from "@package/net/minecraft/tags";
import { $Logger } from "@package/org/slf4j";
import { $ClientboundBlockEntityDataPacket, $ClientGamePacketListener } from "@package/net/minecraft/network/protocol/game";
import { $SupportCache } from "@package/net/caffeinemc/mods/lithium/common/world/blockentity";
import { $EMFEntity } from "@package/traben/entity_model_features/utils";
import { $ETFEntityRenderState } from "@package/traben/entity_texture_features/features/state";
import { $Team } from "@package/net/minecraft/world/scores";
import { $ETFPlayerEntity } from "@package/traben/entity_texture_features/features/player";
import { $FurnaceBEAccessor } from "@package/dev/lopyluna/dndesires/mixins";
export * as trialspawner from "@package/net/minecraft/world/level/block/entity/trialspawner";
export * as vault from "@package/net/minecraft/world/level/block/entity/vault";

declare module "@package/net/minecraft/world/level/block/entity" {
    export class $BeehiveBlockEntity$BeeReleaseStatus extends $Enum<$BeehiveBlockEntity$BeeReleaseStatus> {
        static values(): $BeehiveBlockEntity$BeeReleaseStatus[];
        static valueOf(arg0: string): $BeehiveBlockEntity$BeeReleaseStatus;
        static BEE_RELEASED: $BeehiveBlockEntity$BeeReleaseStatus;
        static EMERGENCY: $BeehiveBlockEntity$BeeReleaseStatus;
        static HONEY_DELIVERED: $BeehiveBlockEntity$BeeReleaseStatus;
    }
    /**
     * Values that may be interpreted as {@link $BeehiveBlockEntity$BeeReleaseStatus}.
     */
    export type $BeehiveBlockEntity$BeeReleaseStatus_ = "honey_delivered" | "bee_released" | "emergency";
    export class $SculkCatalystBlockEntity extends $BlockEntity implements $GameEventListener$Provider<$SculkCatalystBlockEntity$CatalystListener> {
        getListener(): $SculkCatalystBlockEntity$CatalystListener;
        static serverTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $SculkCatalystBlockEntity): void;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get listener(): $SculkCatalystBlockEntity$CatalystListener;
    }
    export class $HopperBlockEntity extends $RandomizableContainerBlockEntity implements $Hopper, $LithiumInventory, $InventoryChangeListener, $UpdateReceiver, $SectionedEntityMovementListener, $InventoryChangeTracker, $SleepingBlockEntity {
        lithium$handleComparatorAdded(arg0: $Container): boolean;
        lithium$handleInventoryRemoved(arg0: $Container): void;
        lithium$handleEntityMovement(arg0: $Class<any>): void;
        static addItem(arg0: $Container, arg1: $ItemEntity): boolean;
        static addItem(arg0: $Container, arg1: $Container, arg2: $ItemStack_, arg3: $Direction_): $ItemStack;
        static pushItemsTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $HopperBlockEntity): void;
        static getContainerAt(arg0: $Level_, arg1: $BlockPos_): $Container;
        lithium$handleInventoryContentModified(arg0: $Container): void;
        isGridAligned(): boolean;
        static getItemsAtAndAbove(arg0: $Level_, arg1: $Hopper): $List<$ItemEntity>;
        isOnCustomCooldown(): boolean;
        static suckInItems(arg0: $Level_, arg1: $Hopper): boolean;
        setCooldown(arg0: number): void;
        getInsertInventory(arg0: $Level_): $Container;
        getLastUpdateTime(): number;
        static entityInside(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $Entity, arg4: $HopperBlockEntity): void;
        lithium$invalidateCacheOnNeighborUpdate(arg0: boolean): void;
        lithium$invalidateCacheOnNeighborUpdate(arg0: $Direction_): void;
        getLevelX(): number;
        getLevelZ(): number;
        getLevelY(): number;
        lithium$getSleepingTicker(): $TickingBlockEntity;
        lithium$startSleeping(): boolean;
        lithium$setTickWrapper(arg0: $WrappedBlockEntityTickInvokerAccessor): void;
        lithium$getTickWrapper(): $WrappedBlockEntityTickInvokerAccessor;
        lithium$setSleepingTicker(arg0: $TickingBlockEntity): void;
        getInsertBlockInventory(arg0: $Level_): $Container;
        getExtractBlockInventory(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_): $Container;
        lithium$invalidateCacheOnUndirectedNeighborUpdate(): void;
        handler$dac003$lithium$setInventoryStackListReplacement(arg0: $NonNullList<any>, arg1: $CallbackInfo): void;
        getSuckAabb(): $AABB;
        generateLootLithium(): void;
        handleStackListReplaced(arg0: $Container): void;
        listenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        listenForContentChangesOnce(arg0: $LithiumStackList, arg1: $InventoryChangeListener): void;
        stopListenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        isSleeping(): boolean;
        sleepOnlyCurrentTick(): void;
        setTicker(arg0: $TickingBlockEntity): void;
        wakeUpNow(): void;
        setInventoryLithium(arg0: $NonNullList<$ItemStack_>): void;
        getInventoryLithium(): $NonNullList<$ItemStack>;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        level: $Level;
        static $assertionsDisabled: boolean;
        static ATTACHMENTS_NBT_KEY: string;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        static HOPPER_CONTAINER_SIZE: number;
        remove: boolean;
        worldPosition: $BlockPos;
        lootTable: $ResourceKey<$LootTable>;
        static MOVE_ITEM_SPEED: number;
        name: $Component;
        lockKey: $LockCode;
        hasComparators: number;
        lootTableSeed: number;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get gridAligned(): boolean;
        get onCustomCooldown(): boolean;
        set cooldown(value: number);
        get lastUpdateTime(): number;
        get levelX(): number;
        get levelZ(): number;
        get levelY(): number;
        get suckAabb(): $AABB;
        get sleeping(): boolean;
        set ticker(value: $TickingBlockEntity);
    }
    export interface $DecoratedPotPattern extends RegistryMarked<RegistryTypes.DecoratedPotPatternTag, RegistryTypes.DecoratedPotPattern> {}
    export class $BlockEntityTicker<T extends $BlockEntity> {
    }
    export interface $BlockEntityTicker<T extends $BlockEntity> {
        tick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: T): void;
    }
    /**
     * Values that may be interpreted as {@link $BlockEntityTicker}.
     */
    export type $BlockEntityTicker_<T> = ((arg0: $Level, arg1: $BlockPos, arg2: $BlockState, arg3: T) => void);
    export class $SkullBlockEntity extends $BlockEntity implements $ETFPlayerEntity, $SkullSettings {
        static clear(): void;
        static setup(arg0: $Services_, arg1: $Executor_): void;
        initialized(): boolean;
        setOwner(arg0: $ResolvableProfile_): void;
        setInitialized(initialized: boolean): void;
        etf$getInventory(): $Inventory;
        etf$isTeammate(player: $Player): boolean;
        etf$getName(): $Component;
        etf$isPartVisible(part: $PlayerModelPart_): boolean;
        etf$getEntity(): $Entity;
        getAnimation(arg0: number): number;
        static animation(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $SkullBlockEntity): void;
        getNoteBlockSound(): $ResourceLocation;
        getUpdatePacket(): $ClientboundBlockEntityDataPacket;
        getOwnerProfile(): $ResolvableProfile;
        static fetchProfileById(arg0: $UUID_, arg1: $Services_, arg2: $BooleanSupplier_): $CompletableFuture<($GameProfile) | undefined>;
        getHeadLayers(): $Mesh;
        static fetchProfileByName(arg0: string, arg1: $Services_): $CompletableFuture<($GameProfile) | undefined>;
        setupHeadLayers(box: $Mesh): void;
        setLastTexture(texture: $ResourceLocation_): void;
        static fetchGameProfile(arg0: $UUID_): $CompletableFuture<($GameProfile) | undefined>;
        static fetchGameProfile(arg0: string): $CompletableFuture<($GameProfile) | undefined>;
        getLastTexture(): $ResourceLocation;
        etf$getUuidAsString(): string;
        getMesh(): $Mesh;
        worldPosition: $BlockPos;
        static CHECKED_MAIN_THREAD_EXECUTOR: $Executor;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        set owner(value: $ResolvableProfile_);
        get noteBlockSound(): $ResourceLocation;
        get updatePacket(): $ClientboundBlockEntityDataPacket;
        get ownerProfile(): $ResolvableProfile;
        get headLayers(): $Mesh;
        set upHeadLayers(value: $Mesh);
        get mesh(): $Mesh;
    }
    export class $LidBlockEntity {
    }
    export interface $LidBlockEntity {
        getOpenNess(arg0: number): number;
    }
    /**
     * Values that may be interpreted as {@link $LidBlockEntity}.
     */
    export type $LidBlockEntity_ = ((arg0: number) => number);
    export class $ComparatorBlockEntity extends $BlockEntity {
        getOutputSignal(): number;
        setOutputSignal(arg0: number): void;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $DecoratedPotPattern extends $Record {
        assetId(): $ResourceLocation;
        constructor(arg0: $ResourceLocation_);
    }
    /**
     * Values that may be interpreted as {@link $DecoratedPotPattern}.
     */
    export type $DecoratedPotPattern_ = RegistryTypes.DecoratedPotPattern | { assetId?: $ResourceLocation_,  } | [assetId?: $ResourceLocation_, ];
    export class $JigsawBlockEntity$JointType extends $Enum<$JigsawBlockEntity$JointType> implements $StringRepresentable {
        static values(): $JigsawBlockEntity$JointType[];
        static valueOf(arg0: string): $JigsawBlockEntity$JointType;
        static byName(arg0: string): ($JigsawBlockEntity$JointType) | undefined;
        getTranslatedName(): $Component;
        getSerializedName(): string;
        getRemappedEnumConstantName(): string;
        static ROLLABLE: $JigsawBlockEntity$JointType;
        static ALIGNED: $JigsawBlockEntity$JointType;
        get translatedName(): $Component;
        get serializedName(): string;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $JigsawBlockEntity$JointType}.
     */
    export type $JigsawBlockEntity$JointType_ = "rollable" | "aligned";
    export class $CommandBlockEntity$Mode extends $Enum<$CommandBlockEntity$Mode> {
        static values(): $CommandBlockEntity$Mode[];
        static valueOf(arg0: string): $CommandBlockEntity$Mode;
        static AUTO: $CommandBlockEntity$Mode;
        static REDSTONE: $CommandBlockEntity$Mode;
        static SEQUENCE: $CommandBlockEntity$Mode;
    }
    /**
     * Values that may be interpreted as {@link $CommandBlockEntity$Mode}.
     */
    export type $CommandBlockEntity$Mode_ = "sequence" | "auto" | "redstone";
    export class $ChestLidController {
        getOpenness(arg0: number): number;
        shouldBeOpen(arg0: boolean): void;
        tickLid(): void;
        constructor();
    }
    export class $BlockEntity$DataComponentInput {
    }
    export interface $BlockEntity$DataComponentInput {
        get<T>(arg0: $Supplier_<$DataComponentType<T>>): T;
        get<T>(arg0: $DataComponentType_<T>): T;
        getOrDefault<T>(arg0: $DataComponentType_<T>, arg1: T): T;
        getOrDefault<T>(arg0: $Supplier_<$DataComponentType<T>>, arg1: T): T;
    }
    export class $BeehiveBlockEntity$BeeData {
    }
    export class $BeaconBlockEntity extends $BlockEntity implements $MenuProvider, $Nameable, $BeaconBlockEntityLightSource {
        getName(): $Component;
        getDisplayName(): $Component;
        lambdynlights$getDynamicLightBeam(): $BeaconLightBehavior;
        lambdynlights$setDynamicLightBeam(beam: $BeaconLightBehavior_): void;
        getCustomName(): $Component;
        static tick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $BeaconBlockEntity): void;
        createMenu(arg0: number, arg1: $Inventory, arg2: $Player): $AbstractContainerMenu;
        static playSound(arg0: $Level_, arg1: $BlockPos_, arg2: $SoundEvent_): void;
        static filterEffect(arg0: $Holder_<$MobEffect>): $Holder<$MobEffect>;
        getBeamSections(): $List<$BeaconBlockEntity$BeaconBeamSection>;
        setCustomName(arg0: $Component_): void;
        lambdynlights$getLevels(): number;
        shouldTriggerClientSideContainerClosingOnOpen(): boolean;
        hasCustomName(): boolean;
        writeClientSideData(arg0: $AbstractContainerMenu, arg1: $RegistryFriendlyByteBuf): void;
        shouldCloseCurrentScreen(): boolean;
        primaryPower: $Holder<$MobEffect>;
        static BEACON_EFFECTS: $List<$List<$Holder<$MobEffect>>>;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        remove: boolean;
        beamSections: $List<$BeaconBlockEntity$BeaconBeamSection>;
        worldPosition: $BlockPos;
        secondaryPower: $Holder<$MobEffect>;
        static DATA_SECONDARY: number;
        name: $Component;
        hasComparators: number;
        static NUM_DATA_VALUES: number;
        static DATA_LEVELS: number;
        levels: number;
        static DATA_PRIMARY: number;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get displayName(): $Component;
    }
    export class $SculkShriekerBlockEntity$VibrationUser implements $VibrationSystem$User {
        requiresAdjacentChunksToBeTicking(): boolean;
        canTriggerAvoidVibration(): boolean;
        getListenableEvents(): $TagKey<$GameEvent>;
        calculateTravelTimeInTicks(arg0: number): number;
        onDataChanged(): void;
        isValidVibration(arg0: $Holder_<$GameEvent>, arg1: $GameEvent$Context_): boolean;
        get listenableEvents(): $TagKey<$GameEvent>;
    }
    export class $SignText {
        getMessage(arg0: number, arg1: boolean): $Component;
        setColor(arg0: $DyeColor_): $SignText;
        getMessages(arg0: boolean): $Component[];
        setMessage(arg0: number, arg1: $Component_): $SignText;
        setMessage(arg0: number, arg1: $Component_, arg2: $Component_): $SignText;
        getRenderMessages(arg0: boolean, arg1: $Function_<$Component, $FormattedCharSequence>): $FormattedCharSequence[];
        hasGlowingText(): boolean;
        getColor(): $DyeColor;
        setHasGlowingText(arg0: boolean): $SignText;
        hasAnyClickCommands(arg0: $Player): boolean;
        hasMessage(arg0: $Player): boolean;
        static DIRECT_CODEC: $Codec<$SignText>;
        static LINES: number;
        constructor();
        constructor(arg0: $Component_[], arg1: $Component_[], arg2: $DyeColor_, arg3: boolean);
    }
    export class $BedBlockEntity extends $BlockEntity {
        setColor(arg0: $DyeColor_): void;
        getColor(): $DyeColor;
        getUpdatePacket(): $ClientboundBlockEntityDataPacket;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        constructor(arg0: $BlockPos_, arg1: $BlockState_, arg2: $DyeColor_);
        get updatePacket(): $ClientboundBlockEntityDataPacket;
    }
    export class $TrappedChestBlockEntity extends $ChestBlockEntity {
        inventoryChangeListeners: $ReferenceArraySet<any>;
        worldPosition: $BlockPos;
        lootTable: $ResourceKey<$LootTable>;
        level: $Level;
        name: $Component;
        static ATTACHMENTS_NBT_KEY: string;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        lockKey: $LockCode;
        hasComparators: number;
        lootTableSeed: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $BlockEntityType<T extends $BlockEntity> implements $BlockEntityTypeAccessor, $ExtendedBlockEntityType<any>, $BlockEntityAccessor$2, $BlockEntityTypeExtension<any>, $FabricBlockEntityType, $AccessorBlockEntityType, $BlockEntityTypeAccessor$1 {
        static getKey(arg0: $BlockEntityType_<never>): $ResourceLocation;
        create(arg0: $BlockPos_, arg1: $BlockState_): $Object;
        isValid(arg0: $BlockState_): boolean;
        sodium$removeRenderPredicate(arg0: $BlockEntityRenderPredicate_<any>): boolean;
        builtInRegistryHolder(): $Holder$Reference<$BlockEntityType<never>>;
        sodium$getRenderPredicates(): $BlockEntityRenderPredicate<any>[];
        sodium$addRenderPredicate(arg0: $BlockEntityRenderPredicate_<any>): void;
        addSupportedBlock(arg0: $Block_): void;
        getBlockEntity(arg0: $BlockGetter, arg1: $BlockPos_): $Object;
        flywheel$getVisualizer(): $BlockEntityVisualizer<any>;
        flywheel$setVisualizer(visualizer: $BlockEntityVisualizer<any>): void;
        neoforge$setValidBlocks(arg0: $Set_<$Block_>): void;
        setValidBlocks(arg0: $Set_<$Block_>): void;
        wab$setValidBlocks(arg0: $Set_<$Block_>): void;
        wab$getValidBlocks(): $Set<$Block>;
        getValidBlocks(): $Set<$Block>;
        static BLAST_FURNACE: $BlockEntityType<$BlastFurnaceBlockEntity>;
        static HANGING_SIGN: $BlockEntityType<$HangingSignBlockEntity>;
        static COMPARATOR: $BlockEntityType<$ComparatorBlockEntity>;
        static VAULT: $BlockEntityType<$VaultBlockEntity>;
        static SKULL: $BlockEntityType<$SkullBlockEntity>;
        static CHISELED_BOOKSHELF: $BlockEntityType<$ChiseledBookShelfBlockEntity>;
        static JIGSAW: $BlockEntityType<$JigsawBlockEntity>;
        static DECORATED_POT: $BlockEntityType<$DecoratedPotBlockEntity>;
        static BEACON: $BlockEntityType<$BeaconBlockEntity>;
        static CRAFTER: $BlockEntityType<$CrafterBlockEntity>;
        validBlocks: $Set<$Block>;
        static FURNACE: $BlockEntityType<$FurnaceBlockEntity>;
        static BEEHIVE: $BlockEntityType<$BeehiveBlockEntity>;
        static PISTON: $BlockEntityType<$PistonMovingBlockEntity>;
        static TRAPPED_CHEST: $BlockEntityType<$TrappedChestBlockEntity>;
        static END_PORTAL: $BlockEntityType<$TheEndPortalBlockEntity>;
        static ENDER_CHEST: $BlockEntityType<$EnderChestBlockEntity>;
        static COMMAND_BLOCK: $BlockEntityType<$CommandBlockEntity>;
        static SIGN: $BlockEntityType<$SignBlockEntity>;
        static STRUCTURE_BLOCK: $BlockEntityType<$StructureBlockEntity>;
        static BELL: $BlockEntityType<$BellBlockEntity>;
        static ENCHANTING_TABLE: $BlockEntityType<$EnchantingTableBlockEntity>;
        static BREWING_STAND: $BlockEntityType<$BrewingStandBlockEntity>;
        static BED: $BlockEntityType<$BedBlockEntity>;
        static MOB_SPAWNER: $BlockEntityType<$SpawnerBlockEntity>;
        static CALIBRATED_SCULK_SENSOR: $BlockEntityType<$CalibratedSculkSensorBlockEntity>;
        static SCULK_CATALYST: $BlockEntityType<$SculkCatalystBlockEntity>;
        static CONDUIT: $BlockEntityType<$ConduitBlockEntity>;
        static CAMPFIRE: $BlockEntityType<$CampfireBlockEntity>;
        static END_GATEWAY: $BlockEntityType<$TheEndGatewayBlockEntity>;
        static SMOKER: $BlockEntityType<$SmokerBlockEntity>;
        static DISPENSER: $BlockEntityType<$DispenserBlockEntity>;
        static SCULK_SHRIEKER: $BlockEntityType<$SculkShriekerBlockEntity>;
        static HOPPER: $BlockEntityType<$HopperBlockEntity>;
        static CHEST: $BlockEntityType<$ChestBlockEntity>;
        static DAYLIGHT_DETECTOR: $BlockEntityType<$DaylightDetectorBlockEntity>;
        static BANNER: $BlockEntityType<$BannerBlockEntity>;
        static SCULK_SENSOR: $BlockEntityType<$SculkSensorBlockEntity>;
        static TRIAL_SPAWNER: $BlockEntityType<$TrialSpawnerBlockEntity>;
        static LECTERN: $BlockEntityType<$LecternBlockEntity>;
        static SHULKER_BOX: $BlockEntityType<$ShulkerBoxBlockEntity>;
        static BRUSHABLE_BLOCK: $BlockEntityType<$BrushableBlockEntity>;
        static JUKEBOX: $BlockEntityType<$JukeboxBlockEntity>;
        static BARREL: $BlockEntityType<$BarrelBlockEntity>;
        static DROPPER: $BlockEntityType<$DropperBlockEntity>;
        constructor(arg0: $BlockEntityType$BlockEntitySupplier_<$Object>, arg1: $Set_<$Block_>, arg2: $Type<never>);
    }
    /**
     * Values that may be interpreted as {@link $BlockEntityType}.
     */
    export type $BlockEntityType_<T> = RegistryTypes.BlockEntityType;
    export class $SmokerBlockEntity extends $AbstractFurnaceBlockEntity {
        dataAccess: $ContainerData;
        cookingTotalTime: number;
        static SLOT_INPUT: number;
        static DATA_COOKING_PROGRESS: number;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        static BURN_COOL_SPEED: number;
        remove: boolean;
        cookingProgress: number;
        static DATA_COOKING_TOTAL_TIME: number;
        static BURN_TIME_STANDARD: number;
        lockKey: $LockCode;
        hasComparators: number;
        litTime: number;
        static SLOT_FUEL: number;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        static DATA_LIT_DURATION: number;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        litDuration: number;
        worldPosition: $BlockPos;
        name: $Component;
        static SLOT_RESULT: number;
        static NUM_DATA_VALUES: number;
        static DATA_LIT_TIME: number;
        items: $NonNullList<$ItemStack>;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $CampfireBlockEntity extends $BlockEntity implements $Clearable, $SleepingBlockEntity, $CampfireBlockEntityAccessor {
        getItems(): $NonNullList<$ItemStack>;
        placeFood(arg0: $LivingEntity, arg1: $ItemStack_, arg2: number): boolean;
        static cookTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $CampfireBlockEntity): void;
        clearContent(): void;
        getCookableRecipe(arg0: $ItemStack_): ($RecipeHolder<$CampfireCookingRecipe>) | undefined;
        static cooldownTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $CampfireBlockEntity): void;
        static particleTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $CampfireBlockEntity): void;
        lithium$getSleepingTicker(): $TickingBlockEntity;
        lithium$setTickWrapper(arg0: $WrappedBlockEntityTickInvokerAccessor): void;
        lithium$getTickWrapper(): $WrappedBlockEntityTickInvokerAccessor;
        lithium$setSleepingTicker(arg0: $TickingBlockEntity): void;
        dowse(): void;
        isSleeping(): boolean;
        lithium$startSleeping(): boolean;
        sleepOnlyCurrentTick(): void;
        setTicker(arg0: $TickingBlockEntity): void;
        wakeUpNow(): void;
        reliquified_artifacts$getItems(): $NonNullList<$ItemStack>;
        reliquified_artifacts$getCookingTime(): number[];
        reliquified_artifacts$getCookingProgress(): number[];
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        cookingTime: number[];
        remove: boolean;
        cookingProgress: number[];
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get items(): $NonNullList<$ItemStack>;
        get sleeping(): boolean;
        set ticker(value: $TickingBlockEntity);
    }
    export class $BarrelBlockEntity extends $RandomizableContainerBlockEntity implements $LithiumInventory, $InventoryChangeTracker {
        updateBlockState(arg0: $BlockState_, arg1: boolean): void;
        handler$cpo000$lithium$setInventoryStackListReplacement(arg0: $NonNullList<any>, arg1: $CallbackInfo): void;
        recheckOpen(): void;
        playSound(arg0: $BlockState_, arg1: $SoundEvent_): void;
        generateLootLithium(): void;
        listenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        listenForContentChangesOnce(arg0: $LithiumStackList, arg1: $InventoryChangeListener): void;
        stopListenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        setInventoryLithium(arg0: $NonNullList<$ItemStack_>): void;
        getInventoryLithium(): $NonNullList<$ItemStack>;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        worldPosition: $BlockPos;
        lootTable: $ResourceKey<$LootTable>;
        level: $Level;
        name: $Component;
        static ATTACHMENTS_NBT_KEY: string;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        lockKey: $LockCode;
        hasComparators: number;
        lootTableSeed: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $BeaconBlockEntity$BeaconBeamSection {
        getHeight(): number;
        getColor(): number;
        increaseHeight(): void;
        color: number;
        constructor(arg0: number);
        get height(): number;
    }
    export class $SculkSensorBlockEntity$VibrationUser implements $VibrationSystem$User {
        requiresAdjacentChunksToBeTicking(): boolean;
        canTriggerAvoidVibration(): boolean;
        getListenableEvents(): $TagKey<$GameEvent>;
        calculateTravelTimeInTicks(arg0: number): number;
        onDataChanged(): void;
        isValidVibration(arg0: $Holder_<$GameEvent>, arg1: $GameEvent$Context_): boolean;
        get listenableEvents(): $TagKey<$GameEvent>;
    }
    export class $PotDecorations extends $Record {
        static load(arg0: $CompoundTag_): $PotDecorations;
        save(arg0: $CompoundTag_): $CompoundTag;
        left(): ($Item) | undefined;
        right(): ($Item) | undefined;
        front(): ($Item) | undefined;
        back(): ($Item) | undefined;
        ordered(): $List<$Item>;
        static CODEC: $Codec<$PotDecorations>;
        static EMPTY: $PotDecorations;
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $PotDecorations>;
        constructor(arg0: ($Item_) | undefined, arg1: ($Item_) | undefined, arg2: ($Item_) | undefined, arg3: ($Item_) | undefined);
        constructor(arg0: $Item_, arg1: $Item_, arg2: $Item_, arg3: $Item_);
    }
    /**
     * Values that may be interpreted as {@link $PotDecorations}.
     */
    export type $PotDecorations_ = { left?: ($Item_) | undefined, back?: ($Item_) | undefined, front?: ($Item_) | undefined, right?: ($Item_) | undefined,  } | [left?: ($Item_) | undefined, back?: ($Item_) | undefined, front?: ($Item_) | undefined, right?: ($Item_) | undefined, ];
    export class $BannerPatternLayers extends $Record {
        layers(): $List<$BannerPatternLayers$Layer>;
        removeLast(): $BannerPatternLayers;
        static CODEC: $Codec<$BannerPatternLayers>;
        static LOGGER: $Logger;
        static EMPTY: $BannerPatternLayers;
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $BannerPatternLayers>;
        constructor(arg0: $List_<$BannerPatternLayers$Layer_>);
    }
    /**
     * Values that may be interpreted as {@link $BannerPatternLayers}.
     */
    export type $BannerPatternLayers_ = { layers?: $List_<$BannerPatternLayers$Layer_>,  } | [layers?: $List_<$BannerPatternLayers$Layer_>, ];
    export class $ChestBlockEntity extends $RandomizableContainerBlockEntity implements $LidBlockEntity, $InventoryChangeEmitter, $ChestAccessor, $LithiumInventory, $InventoryChangeTracker {
        recheckOpen(): void;
        static lidAnimateTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $ChestBlockEntity): void;
        static getOpenCount(arg0: $BlockGetter, arg1: $BlockPos_): number;
        static playSound(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $SoundEvent_): void;
        signalOpenCount(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: number, arg4: number): void;
        getOpenNess(arg0: number): number;
        static swapContents(arg0: $ChestBlockEntity, arg1: $ChestBlockEntity): void;
        handler$daa001$lithium$setInventoryStackListReplacement(arg0: $NonNullList<any>, arg1: $CallbackInfo): void;
        generateLootLithium(): void;
        listenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        listenForContentChangesOnce(arg0: $LithiumStackList, arg1: $InventoryChangeListener): void;
        stopListenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        subtleEffects$getLidController(): $ChestLidController;
        setInventoryLithium(arg0: $NonNullList<$ItemStack_>): void;
        getInventoryLithium(): $NonNullList<$ItemStack>;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        worldPosition: $BlockPos;
        lootTable: $ResourceKey<$LootTable>;
        level: $Level;
        name: $Component;
        static ATTACHMENTS_NBT_KEY: string;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        lockKey: $LockCode;
        hasComparators: number;
        lootTableSeed: number;
        remove: boolean;
        constructor(arg0: $BlockEntityType_<never>, arg1: $BlockPos_, arg2: $BlockState_);
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $BeehiveBlockEntity$Occupant extends $Record {
        static of(arg0: $Entity): $BeehiveBlockEntity$Occupant;
        static create(arg0: number): $BeehiveBlockEntity$Occupant;
        createEntity(arg0: $Level_, arg1: $BlockPos_): $Entity;
        entityData(): $CustomData;
        ticksInHive(): number;
        minTicksInHive(): number;
        static CODEC: $Codec<$BeehiveBlockEntity$Occupant>;
        static LIST_CODEC: $Codec<$List<$BeehiveBlockEntity$Occupant>>;
        static STREAM_CODEC: $StreamCodec<$ByteBuf, $BeehiveBlockEntity$Occupant>;
        constructor(arg0: $CustomData, arg1: number, arg2: number);
    }
    /**
     * Values that may be interpreted as {@link $BeehiveBlockEntity$Occupant}.
     */
    export type $BeehiveBlockEntity$Occupant_ = { minTicksInHive?: number, ticksInHive?: number, entityData?: $CustomData,  } | [minTicksInHive?: number, ticksInHive?: number, entityData?: $CustomData, ];
    export class $CalibratedSculkSensorBlockEntity extends $SculkSensorBlockEntity {
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $BlockEntity extends $AttachmentHolder implements $IBlockEntityExtension, $RenderDataBlockEntity, $RenderAttachmentBlockEntity, $SupportCache, $ComparatorTracker, $SetChangedHandlingBlockEntity, $BlockEntityAccessor$1, $Cullable, $AccessorBlockEntity, $EMFEntity, $ETFEntity, $BlockEntityAccessor, $AzAnimatorAccessor<any, any> {
        getType(): $BlockEntityType<never>;
        setLevel(arg0: $Level_): void;
        getLevel(): $Level;
        components(): $DataComponentMap;
        lithium$hasAnyComparatorNearby(): boolean;
        applyComponentsFromItemStack(arg0: $ItemStack_): void;
        handler$ebn000$yumi_mc_core$yumi$onPopulateCrashDetails(crashReportCategory: $CrashReportCategory, ci: $CallbackInfo): void;
        getPersistentData(): $CompoundTag;
        setTimeout(): void;
        onlyOpCanSetNbt(): boolean;
        emf$isAlive(): boolean;
        emf$isSprinting(): boolean;
        emf$isOnFire(): boolean;
        emf$getVelocity(): $Vec3;
        isForcedVisible(): boolean;
        emf$getPitch(): number;
        emf$isSneaking(): boolean;
        emf$hasVehicle(): boolean;
        emf$getTypeString(): string;
        emf$getVariableMap(): $Map<any, any>;
        emf$isInLava(): boolean;
        emf$isOnGround(): boolean;
        emf$hasPassengers(): boolean;
        emf$isInvisible(): boolean;
        emf$isGlowing(): boolean;
        isOutOfCamera(): boolean;
        emf$prevPitch(): number;
        setOutOfCamera(value: boolean): void;
        setAnimator(arg0: $AzAnimator<any, any>): void;
        getAnimatorOrNull(): $AzAnimator<any, any>;
        static parseCustomNameSafe(arg0: string, arg1: $HolderLookup$Provider): $Component;
        getRenderAttachmentData(): $Object;
        collectImplicitComponents(arg0: $DataComponentMap$Builder): void;
        saveWithFullMetadata(arg0: $HolderLookup$Provider): $CompoundTag;
        saveWithoutMetadata(arg0: $HolderLookup$Provider): $CompoundTag;
        applyImplicitComponents(arg0: $BlockEntity$DataComponentInput): void;
        lithium$onComparatorAdded(arg0: $Direction_, arg1: number): void;
        lithium$isSupported(): boolean;
        saveWithId(arg0: $HolderLookup$Provider): $CompoundTag;
        saveToItem(arg0: $ItemStack_, arg1: $HolderLookup$Provider): void;
        hasLevel(): boolean;
        static loadStatic(arg0: $BlockPos_, arg1: $BlockState_, arg2: $CompoundTag_, arg3: $HolderLookup$Provider): $BlockEntity;
        isRemoved(): boolean;
        saveCustomAndMetadata(arg0: $HolderLookup$Provider): $CompoundTag;
        /**
         * @deprecated
         */
        removeComponentsFromTag(arg0: $CompoundTag_): void;
        setComponents(arg0: $DataComponentMap_): void;
        triggerEvent(arg0: number, arg1: number): boolean;
        getRenderData(): $Object;
        /**
         * @deprecated
         */
        setBlockState(arg0: $BlockState_): void;
        getUpdateTag(arg0: $HolderLookup$Provider): $CompoundTag;
        clearRemoved(): void;
        loadAdditional(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        loadCustomOnly(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        saveAdditional(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        isValidBlockState(arg0: $BlockState_): boolean;
        saveCustomOnly(arg0: $HolderLookup$Provider): $CompoundTag;
        getUpdatePacket(): $Packet<$ClientGamePacketListener>;
        static getPosFromTag(arg0: $CompoundTag_): $BlockPos;
        loadWithComponents(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        static addEntityType(arg0: $CompoundTag_, arg1: $BlockEntityType_<never>): void;
        etf$getUuid(): $UUID;
        etf$getWorld(): $Level;
        etf$canBeBright(): boolean;
        etf$hasCustomName(): boolean;
        etf$getVelocity(): $Vec3;
        etf$getType(): $EntityType<any>;
        etf$getHandItems(): $Iterable<any>;
        etf$distanceTo(entity: $Entity): number;
        etf$getArmorItems(): $Iterable<any>;
        etf$getPose(): $Pose;
        etf$getCustomName(): $Component;
        etf$isBlockEntity(): boolean;
        etf$getBlockPos(): $BlockPos;
        etf$getBlockY(): number;
        etf$getEntityKey(): string;
        etf$getOptifineId(): number;
        getBlockPos(): $BlockPos;
        getBlockState(): $BlockState;
        setRemoved(): void;
        static setChanged(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_): void;
        setChanged(): void;
        fillCrashReportCategory(arg0: $CrashReportCategory): void;
        emf$getZ(): number;
        emf$getX(): number;
        emf$isWet(): boolean;
        emf$getYaw(): number;
        setCulled(value: boolean): void;
        emf$prevY(): number;
        isCulled(): boolean;
        emf$prevX(): number;
        emf$prevZ(): number;
        emf$getY(): number;
        emf$age(): number;
        etf$getNbt(): $CompoundTag;
        etf$getScoreboardTeam(): $Team;
        etf$getItemsEquipped(): $Iterable<any>;
        etf$getOptifineVehicleId(): number;
        collectComponents(): $DataComponentMap;
        applyComponents(arg0: $DataComponentMap_, arg1: $DataComponentPatch_): void;
        emf$isTouchingWater(): boolean;
        hasCustomOutlineRendering(arg0: $Player): boolean;
        onLoad(): void;
        requestModelDataUpdate(): void;
        invalidateCapabilities(): void;
        onDataPacket(arg0: $Connection, arg1: $ClientboundBlockEntityDataPacket, arg2: $HolderLookup$Provider): void;
        getModelData(): $ModelData;
        handleUpdateTag(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        onChunkUnloaded(): void;
        lithium$handleSetChanged(): void;
        etf$getETFRenderState(): $ETFEntityRenderState;
        getAnimator(): ($AzAnimator<$Object, $Object>) | undefined;
        invokeSaveAdditional(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        setWorldPosition(arg0: $BlockPos_): void;
        callSaveMetadata(arg0: $CompoundTag_): void;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockEntityType_<never>, arg1: $BlockPos_, arg2: $BlockState_);
        get type(): $BlockEntityType<never>;
        get persistentData(): $CompoundTag;
        get forcedVisible(): boolean;
        get animatorOrNull(): $AzAnimator<any, any>;
        get renderAttachmentData(): $Object;
        get renderData(): $Object;
        get updatePacket(): $Packet<$ClientGamePacketListener>;
        get blockPos(): $BlockPos;
        get modelData(): $ModelData;
    }
    export class $ShulkerBoxBlockEntity$AnimationStatus extends $Enum<$ShulkerBoxBlockEntity$AnimationStatus> {
        static values(): $ShulkerBoxBlockEntity$AnimationStatus[];
        static valueOf(arg0: string): $ShulkerBoxBlockEntity$AnimationStatus;
        static CLOSED: $ShulkerBoxBlockEntity$AnimationStatus;
        static CLOSING: $ShulkerBoxBlockEntity$AnimationStatus;
        static OPENING: $ShulkerBoxBlockEntity$AnimationStatus;
        static OPENED: $ShulkerBoxBlockEntity$AnimationStatus;
    }
    /**
     * Values that may be interpreted as {@link $ShulkerBoxBlockEntity$AnimationStatus}.
     */
    export type $ShulkerBoxBlockEntity$AnimationStatus_ = "closed" | "opening" | "opened" | "closing";
    export class $ShulkerBoxBlockEntity extends $RandomizableContainerBlockEntity implements $WorldlyContainer, $LithiumInventory, $InventoryChangeTracker, $SleepingBlockEntity {
        isClosed(): boolean;
        static tick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $ShulkerBoxBlockEntity): void;
        getColor(): $DyeColor;
        getAnimationStatus(): $ShulkerBoxBlockEntity$AnimationStatus;
        getProgress(arg0: number): number;
        getBoundingBox(arg0: $BlockState_): $AABB;
        getSlotsForFace(arg0: $Direction_): number[];
        loadFromTag(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        lithium$getSleepingTicker(): $TickingBlockEntity;
        lithium$setTickWrapper(arg0: $WrappedBlockEntityTickInvokerAccessor): void;
        canTakeItemThroughFace(arg0: number, arg1: $ItemStack_, arg2: $Direction_): boolean;
        canPlaceItemThroughFace(arg0: number, arg1: $ItemStack_, arg2: $Direction_): boolean;
        lithium$getTickWrapper(): $WrappedBlockEntityTickInvokerAccessor;
        lithium$setSleepingTicker(arg0: $TickingBlockEntity): void;
        handler$dad004$lithium$setInventoryStackListReplacement(arg0: $NonNullList<any>, arg1: $CallbackInfo): void;
        handler$bph000$supplementaries$supp$preventInsertion(arg0: number, arg1: $ItemStack_, arg2: $Direction_, arg3: $CallbackInfoReturnable<any>): void;
        generateLootLithium(): void;
        listenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        listenForContentChangesOnce(arg0: $LithiumStackList, arg1: $InventoryChangeListener): void;
        stopListenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        isSleeping(): boolean;
        lithium$startSleeping(): boolean;
        sleepOnlyCurrentTick(): void;
        setTicker(arg0: $TickingBlockEntity): void;
        wakeUpNow(): void;
        setInventoryLithium(arg0: $NonNullList<$ItemStack_>): void;
        getInventoryLithium(): $NonNullList<$ItemStack>;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        remove: boolean;
        worldPosition: $BlockPos;
        lootTable: $ResourceKey<$LootTable>;
        static EVENT_SET_OPEN_COUNT: number;
        static CONTAINER_SIZE: number;
        name: $Component;
        static COLUMNS: number;
        static OPENING_TICK_LENGTH: number;
        lockKey: $LockCode;
        hasComparators: number;
        static MAX_LID_HEIGHT: number;
        static MAX_LID_ROTATION: number;
        lootTableSeed: number;
        static ROWS: number;
        constructor(arg0: $DyeColor_, arg1: $BlockPos_, arg2: $BlockState_);
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get closed(): boolean;
        get color(): $DyeColor;
        get animationStatus(): $ShulkerBoxBlockEntity$AnimationStatus;
        get sleeping(): boolean;
        set ticker(value: $TickingBlockEntity);
    }
    export class $DecoratedPotBlockEntity$WobbleStyle extends $Enum<$DecoratedPotBlockEntity$WobbleStyle> {
        static values(): $DecoratedPotBlockEntity$WobbleStyle[];
        static valueOf(arg0: string): $DecoratedPotBlockEntity$WobbleStyle;
        duration: number;
        static POSITIVE: $DecoratedPotBlockEntity$WobbleStyle;
        static NEGATIVE: $DecoratedPotBlockEntity$WobbleStyle;
    }
    /**
     * Values that may be interpreted as {@link $DecoratedPotBlockEntity$WobbleStyle}.
     */
    export type $DecoratedPotBlockEntity$WobbleStyle_ = "positive" | "negative";
    export interface $BannerPattern extends RegistryMarked<RegistryTypes.BannerPatternTag, RegistryTypes.BannerPattern> {}
    export class $BlockEntity$ComponentHelper {
        static COMPONENTS_CODEC: $Codec<$DataComponentMap>;
    }
    export class $BrushableBlockEntity extends $BlockEntity implements $AccessorMixinBrushableBlockEntity, $BrushableBlockEntityAccessor {
        getItem(): $ItemStack;
        unpackLootTable(arg0: $Player): void;
        getHitDirection(): $Direction;
        setLootTable(arg0: $ResourceKey_<$LootTable>, arg1: number): void;
        checkReset(): void;
        brush(arg0: number, arg1: $Player, arg2: $Direction_): boolean;
        wrapOperation$efj000$lootr$tryLoadLootTable(arg0: $CompoundTag_, arg1: string, arg2: number, arg3: $Operation_<any>): boolean;
        setLootTableSeed(arg0: number): void;
        setLootTable(arg0: $ResourceKey_<$LootTable>): void;
        lootr$getLootTable(): $ResourceKey<$LootTable>;
        lootr$getLootTableSeed(): number;
        getLootTable(): $ResourceKey<$LootTable>;
        getLootTableSeed(): number;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        coolDownEndsAtTick: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get item(): $ItemStack;
        get hitDirection(): $Direction;
    }
    export class $EnderChestBlockEntity extends $BlockEntity implements $LidBlockEntity, $ChestAccessor {
        recheckOpen(): void;
        static lidAnimateTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $EnderChestBlockEntity): void;
        getOpenNess(arg0: number): number;
        startOpen(arg0: $Player): void;
        stopOpen(arg0: $Player): void;
        stillValid(arg0: $Player): boolean;
        subtleEffects$getLidController(): $ChestLidController;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $BaseContainerBlockEntity extends $BlockEntity implements $Container, $MenuProvider, $Nameable, $InventoryChangeEmitter, $AccessorMixinBaseContainerBlockEntity, $AccessorBaseContainerBlockEntity, $SpecialLogicInventory {
        getName(): $Component;
        isEmpty(): boolean;
        getDisplayName(): $Component;
        getItem(arg0: number): $ItemStack;
        removeItem(arg0: number, arg1: number): $ItemStack;
        lithium$emitContentModified(): void;
        lithium$emitStackListReplaced(): void;
        lithium$forwardContentChangeOnce(arg0: $InventoryChangeListener, arg1: $LithiumStackList): void;
        lithium$emitFirstComparatorAdded(): void;
        getCustomName(): $Component;
        removeItemNoUpdate(arg0: number): $ItemStack;
        lithium$emitRemoved(): void;
        getItems(): $NonNullList<$ItemStack>;
        clearContent(): void;
        fabric_setSuppress(arg0: boolean): void;
        getDefaultName(): $Component;
        createMenu(arg0: number, arg1: $Inventory, arg2: $Player): $AbstractContainerMenu;
        createMenu(arg0: number, arg1: $Inventory): $AbstractContainerMenu;
        setItem(arg0: number, arg1: $ItemStack_): void;
        fabric_onFinalCommit(arg0: number, arg1: $ItemStack_, arg2: $ItemStack_): void;
        lithium$forwardMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        setItems(arg0: $NonNullList<$ItemStack_>): void;
        static canUnlock(arg0: $Player, arg1: $LockCode_, arg2: $Component_): boolean;
        stillValid(arg0: $Player): boolean;
        canOpen(arg0: $Player): boolean;
        handler$cpp000$lithium$readNbtStackListReplacement(arg0: $CompoundTag_, arg1: $HolderLookup$Provider, arg2: $CallbackInfo): void;
        lithium$stopForwardingMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        wrapOperation$gkk000$fabric_transfer_api_v1$fabric_redirectMarkDirty(arg0: $BaseContainerBlockEntity, arg1: $Operation_<any>): void;
        canTakeItem(arg0: $Container, arg1: number, arg2: $ItemStack_): boolean;
        canPlaceItem(arg0: number, arg1: $ItemStack_): boolean;
        hasAnyMatching(arg0: $Predicate_<$ItemStack>): boolean;
        getMaxStackSize(): number;
        getMaxStackSize(arg0: $ItemStack_): number;
        startOpen(arg0: $Player): void;
        stopOpen(arg0: $Player): void;
        hasAnyOf(arg0: $Set_<$Item_>): boolean;
        countItem(arg0: $Item_): number;
        shouldTriggerClientSideContainerClosingOnOpen(): boolean;
        hasCustomName(): boolean;
        emitCallbackReplaced(): void;
        fabric_onTransfer(arg0: number, arg1: $TransactionContext): void;
        canReceiveTransferCooldown(): boolean;
        setTransferCooldown(arg0: number): void;
        lithium$itemInsertionTestRequiresStackSize1(): boolean;
        getSlots(): number;
        extractItem(slot: number, amount: number, simulate: boolean): $ItemStack;
        getStackInSlot(slot: number): $ItemStack;
        insertItem(slot: number, stack: $ItemStack_, simulate: boolean): $ItemStack;
        isMutable(): boolean;
        getWidth(): number;
        setChanged(): void;
        getSlotLimit(slot: number): number;
        setStackInSlot(slot: number, stack: $ItemStack_): void;
        asContainer(): $Container;
        isItemValid(slot: number, stack: $ItemStack_): boolean;
        getHeight(): number;
        getBlock(level: $Level_): $LevelBlock;
        clear(): void;
        self(): $Container;
        writeClientSideData(arg0: $AbstractContainerMenu, arg1: $RegistryFriendlyByteBuf): void;
        shouldCloseCurrentScreen(): boolean;
        insertItem(stack: $ItemStack_, simulate: boolean): $ItemStack;
        countNonEmpty(): number;
        countNonEmpty(match: $ItemPredicate_): number;
        getAllItems(): $List<$ItemStack>;
        isEmpty(): boolean;
        count(): number;
        count(match: $ItemPredicate_): number;
        clear(match: $ItemPredicate_): void;
        find(match: $ItemPredicate_): number;
        find(): number;
        invokeGetItems(): $NonNullList<$ItemStack>;
        bookshelf$name(arg0: $Component_): void;
        getLockKey(): $LockCode;
        setLockKey(arg0: $LockCode_): void;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        worldPosition: $BlockPos;
        level: $Level;
        name: $Component;
        static ATTACHMENTS_NBT_KEY: string;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        lockKey: $LockCode;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockEntityType_<never>, arg1: $BlockPos_, arg2: $BlockState_);
        get displayName(): $Component;
        get customName(): $Component;
        get defaultName(): $Component;
        set transferCooldown(value: number);
        get slots(): number;
        get mutable(): boolean;
        get width(): number;
        get height(): number;
        get allItems(): $List<$ItemStack>;
    }
    export class $BlockEntityType$Builder<T extends $BlockEntity> implements $FabricBlockEntityType$Builder<any> {
        static of<T extends $BlockEntity>(arg0: $BlockEntityType$BlockEntitySupplier_<T>, ...arg1: $Block_[]): $BlockEntityType$Builder<T>;
        build(): $BlockEntityType<any>;
        build(arg0: $Type<never>): $BlockEntityType<$Object>;
        validBlocks: $Set<$Block>;
    }
    export class $CommandBlockEntity extends $BlockEntity {
        isAutomatic(): boolean;
        getMode(): $CommandBlockEntity$Mode;
        getCommandBlock(): $BaseCommandBlock;
        markConditionMet(): boolean;
        setAutomatic(arg0: boolean): void;
        isConditional(): boolean;
        wasConditionMet(): boolean;
        isPowered(): boolean;
        onModeSwitch(): void;
        setPowered(arg0: boolean): void;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get mode(): $CommandBlockEntity$Mode;
        get commandBlock(): $BaseCommandBlock;
        get conditional(): boolean;
    }
    export class $DecoratedPotPatterns {
        static bootstrap(arg0: $Registry<$DecoratedPotPattern_>): $DecoratedPotPattern;
        static getPatternFromItem(arg0: $Item_): $ResourceKey<$DecoratedPotPattern>;
        static GUSTER: $ResourceKey<$DecoratedPotPattern>;
        static MINER: $ResourceKey<$DecoratedPotPattern>;
        static ITEM_TO_POT_TEXTURE: $Map<$Item, $ResourceKey<$DecoratedPotPattern>>;
        static ARMS_UP: $ResourceKey<$DecoratedPotPattern>;
        static FRIEND: $ResourceKey<$DecoratedPotPattern>;
        static SHEAF: $ResourceKey<$DecoratedPotPattern>;
        static SKULL: $ResourceKey<$DecoratedPotPattern>;
        static SCRAPE: $ResourceKey<$DecoratedPotPattern>;
        static ARCHER: $ResourceKey<$DecoratedPotPattern>;
        static FLOW: $ResourceKey<$DecoratedPotPattern>;
        static BURN: $ResourceKey<$DecoratedPotPattern>;
        static EXPLORER: $ResourceKey<$DecoratedPotPattern>;
        static HEARTBREAK: $ResourceKey<$DecoratedPotPattern>;
        static SNORT: $ResourceKey<$DecoratedPotPattern>;
        static DANGER: $ResourceKey<$DecoratedPotPattern>;
        static ANGLER: $ResourceKey<$DecoratedPotPattern>;
        static BREWER: $ResourceKey<$DecoratedPotPattern>;
        static HEART: $ResourceKey<$DecoratedPotPattern>;
        static BLANK: $ResourceKey<$DecoratedPotPattern>;
        static SHELTER: $ResourceKey<$DecoratedPotPattern>;
        static PLENTY: $ResourceKey<$DecoratedPotPattern>;
        static BLADE: $ResourceKey<$DecoratedPotPattern>;
        static HOWL: $ResourceKey<$DecoratedPotPattern>;
        static MOURNER: $ResourceKey<$DecoratedPotPattern>;
        static PRIZE: $ResourceKey<$DecoratedPotPattern>;
        constructor();
    }
    export class $StructureBlockEntity$UpdateType extends $Enum<$StructureBlockEntity$UpdateType> {
        static values(): $StructureBlockEntity$UpdateType[];
        static valueOf(arg0: string): $StructureBlockEntity$UpdateType;
        static UPDATE_DATA: $StructureBlockEntity$UpdateType;
        static SAVE_AREA: $StructureBlockEntity$UpdateType;
        static LOAD_AREA: $StructureBlockEntity$UpdateType;
        static SCAN_AREA: $StructureBlockEntity$UpdateType;
    }
    /**
     * Values that may be interpreted as {@link $StructureBlockEntity$UpdateType}.
     */
    export type $StructureBlockEntity$UpdateType_ = "update_data" | "save_area" | "load_area" | "scan_area";
    export class $SculkCatalystBlockEntity$CatalystListener implements $GameEventListener {
        bloom(arg0: $ServerLevel, arg1: $BlockPos_, arg2: $BlockState_, arg3: $RandomSource): void;
        getSculkSpreader(): $SculkSpreader;
        getListenerSource(): $PositionSource;
        handleGameEvent(arg0: $ServerLevel, arg1: $Holder_<$GameEvent>, arg2: $GameEvent$Context_, arg3: $Vec3_): boolean;
        getListenerRadius(): number;
        getDeliveryMode(): $GameEventListener$DeliveryMode;
        static PULSE_TICKS: number;
        sculkSpreader: $SculkSpreader;
        constructor(arg0: $BlockState_, arg1: $PositionSource);
        get listenerSource(): $PositionSource;
        get listenerRadius(): number;
        get deliveryMode(): $GameEventListener$DeliveryMode;
    }
    export class $DaylightDetectorBlockEntity extends $BlockEntity {
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export interface $BlockEntityType extends RegistryMarked<RegistryTypes.BlockEntityTypeTag, RegistryTypes.BlockEntityType> {}
    export class $CrafterBlockEntity extends $RandomizableContainerBlockEntity implements $CraftingContainer, $SleepingBlockEntity, $SetChangedHandlingBlockEntity {
        getWidth(): number;
        getHeight(): number;
        getRedstoneSignal(): number;
        setTriggered(arg0: boolean): void;
        static serverTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $CrafterBlockEntity): void;
        fillStackedContents(arg0: $StackedContents): void;
        setCraftingTicksRemaining(arg0: number): void;
        setSlotState(arg0: number, arg1: boolean): void;
        isTriggered(): boolean;
        isSlotDisabled(arg0: number): boolean;
        lithium$getSleepingTicker(): $TickingBlockEntity;
        lithium$setTickWrapper(arg0: $WrappedBlockEntityTickInvokerAccessor): void;
        lithium$getTickWrapper(): $WrappedBlockEntityTickInvokerAccessor;
        lithium$setSleepingTicker(arg0: $TickingBlockEntity): void;
        asPositionedCraftInput(): $CraftingInput$Positioned;
        asCraftInput(): $CraftingInput;
        isSleeping(): boolean;
        lithium$startSleeping(): boolean;
        sleepOnlyCurrentTick(): void;
        setTicker(arg0: $TickingBlockEntity): void;
        wakeUpNow(): void;
        getItems(): $List<$ItemStack>;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        static CONTAINER_WIDTH: number;
        level: $Level;
        static SLOT_ENABLED: number;
        static SLOT_DISABLED: number;
        static ATTACHMENTS_NBT_KEY: string;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        static NUM_DATA: number;
        remove: boolean;
        static CONTAINER_HEIGHT: number;
        worldPosition: $BlockPos;
        lootTable: $ResourceKey<$LootTable>;
        static DATA_TRIGGERED: number;
        static CONTAINER_SIZE: number;
        name: $Component;
        lockKey: $LockCode;
        hasComparators: number;
        containerData: $ContainerData;
        lootTableSeed: number;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get width(): number;
        get height(): number;
        get redstoneSignal(): number;
        set craftingTicksRemaining(value: number);
        get sleeping(): boolean;
        set ticker(value: $TickingBlockEntity);
        get items(): $List<$ItemStack>;
    }
    export class $HangingSignBlockEntity extends $SignBlockEntity {
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $BellBlockEntity$ResonationEndAction {
    }
    export interface $BellBlockEntity$ResonationEndAction {
    }
    /**
     * Values that may be interpreted as {@link $BellBlockEntity$ResonationEndAction}.
     */
    export type $BellBlockEntity$ResonationEndAction_ = (() => void);
    export class $BrewingStandBlockEntity extends $BaseContainerBlockEntity implements $WorldlyContainer, $LithiumInventory, $InventoryChangeTracker, $SleepingBlockEntity, $SetChangedHandlingBlockEntity {
        static serverTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $BrewingStandBlockEntity): void;
        getSlotsForFace(arg0: $Direction_): number[];
        lithium$getSleepingTicker(): $TickingBlockEntity;
        lithium$setTickWrapper(arg0: $WrappedBlockEntityTickInvokerAccessor): void;
        canTakeItemThroughFace(arg0: number, arg1: $ItemStack_, arg2: $Direction_): boolean;
        canPlaceItemThroughFace(arg0: number, arg1: $ItemStack_, arg2: $Direction_): boolean;
        lithium$getTickWrapper(): $WrappedBlockEntityTickInvokerAccessor;
        lithium$setSleepingTicker(arg0: $TickingBlockEntity): void;
        generateLootLithium(): void;
        listenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        listenForContentChangesOnce(arg0: $LithiumStackList, arg1: $InventoryChangeListener): void;
        stopListenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        isSleeping(): boolean;
        lithium$startSleeping(): boolean;
        sleepOnlyCurrentTick(): void;
        setTicker(arg0: $TickingBlockEntity): void;
        wakeUpNow(): void;
        setInventoryLithium(arg0: $NonNullList<$ItemStack_>): void;
        getInventoryLithium(): $NonNullList<$ItemStack>;
        static DATA_BREW_TIME: number;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        dataAccess: $ContainerData;
        static DATA_FUEL_USES: number;
        level: $Level;
        fuel: number;
        brewTime: number;
        static ATTACHMENTS_NBT_KEY: string;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        static FUEL_USES: number;
        remove: boolean;
        worldPosition: $BlockPos;
        name: $Component;
        lockKey: $LockCode;
        hasComparators: number;
        static NUM_DATA_VALUES: number;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get sleeping(): boolean;
        set ticker(value: $TickingBlockEntity);
    }
    export class $StructureBlockEntity extends $BlockEntity {
        getMirror(): $Mirror;
        setSeed(arg0: number): void;
        getSeed(): number;
        setMode(arg0: $StructureMode_): void;
        getMode(): $StructureMode;
        setMirror(arg0: $Mirror_): void;
        setShowAir(arg0: boolean): void;
        getShowAir(): boolean;
        detectSize(): boolean;
        isStructureLoadable(): boolean;
        placeStructureIfSameSize(arg0: $ServerLevel): boolean;
        saveStructure(): boolean;
        saveStructure(arg0: boolean): boolean;
        getStructurePos(): $BlockPos;
        placeStructure(arg0: $ServerLevel): void;
        unloadStructure(): void;
        isPowered(): boolean;
        setIgnoreEntities(arg0: boolean): void;
        getShowBoundingBox(): boolean;
        setShowBoundingBox(arg0: boolean): void;
        setStructurePos(arg0: $BlockPos_): void;
        loadStructureInfo(arg0: $ServerLevel): boolean;
        setIntegrity(arg0: number): void;
        static createRandom(arg0: number): $RandomSource;
        getMetaData(): string;
        getIntegrity(): number;
        setStructureSize(arg0: $Vec3i): void;
        setStructureName(arg0: $ResourceLocation_): void;
        setStructureName(arg0: string): void;
        setRotation(arg0: $Rotation_): void;
        hasStructureName(): boolean;
        isIgnoreEntities(): boolean;
        getStructureSize(): $Vec3i;
        setMetaData(arg0: string): void;
        getStructureName(): string;
        createdBy(arg0: $LivingEntity): void;
        usedBy(arg0: $Player): boolean;
        getRotation(): $Rotation;
        setPowered(arg0: boolean): void;
        worldPosition: $BlockPos;
        level: $Level;
        static AUTHOR_TAG: string;
        static MAX_OFFSET_PER_AXIS: number;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        static MAX_SIZE_PER_AXIS: number;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get structureLoadable(): boolean;
    }
    export class $AbstractFurnaceBlockEntity extends $BaseContainerBlockEntity implements $WorldlyContainer, $RecipeCraftingHolder, $StackedContentsCompatible, $LithiumInventory, $InventoryChangeTracker, $SleepingBlockEntity, $SetChangedHandlingBlockEntity, $SpecialLogicInventory, $Clearable, $AbstractFurnaceBlockEntityAccess, $FurnaceBEAccessor {
        static add(arg0: $Map_<$Item_, number>, arg1: $ItemLike_, arg2: number): void;
        static add(arg0: $Map_<$Item_, number>, arg1: $TagKey_<$Item>, arg2: number): void;
        awardUsedRecipesAndPopExperience(arg0: $ServerPlayer): void;
        static serverTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $AbstractFurnaceBlockEntity): void;
        fillStackedContents(arg0: $StackedContents): void;
        getRecipesToAwardAndPopExperience(arg0: $ServerLevel, arg1: $Vec3_): $List<$RecipeHolder<never>>;
        getBurnDuration(arg0: $ItemStack_): number;
        setRecipeUsed(arg0: $RecipeHolder_<never>): void;
        getSlotsForFace(arg0: $Direction_): number[];
        awardUsedRecipes(arg0: $Player, arg1: $List_<$ItemStack_>): void;
        getRecipeUsed(): $RecipeHolder<never>;
        lithium$getSleepingTicker(): $TickingBlockEntity;
        lithium$setTickWrapper(arg0: $WrappedBlockEntityTickInvokerAccessor): void;
        canTakeItemThroughFace(arg0: number, arg1: $ItemStack_, arg2: $Direction_): boolean;
        canPlaceItemThroughFace(arg0: number, arg1: $ItemStack_, arg2: $Direction_): boolean;
        lithium$getTickWrapper(): $WrappedBlockEntityTickInvokerAccessor;
        lithium$setSleepingTicker(arg0: $TickingBlockEntity): void;
        /**
         * @deprecated
         */
        static getFuel(): $Map<$Item, number>;
        static buildFuels(arg0: $ObjIntConsumer_<$Either<$Item, $TagKey<$Item>>>): void;
        static isFuel(arg0: $ItemStack_): boolean;
        static invalidateCache(): void;
        handler$gkg000$fabric_transfer_api_v1$setStackSuppressUpdate(arg0: number, arg1: $ItemStack_, arg2: $CallbackInfo): void;
        setRecipeUsed(arg0: $Level_, arg1: $ServerPlayer, arg2: $RecipeHolder_<never>): boolean;
        generateLootLithium(): void;
        listenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        listenForContentChangesOnce(arg0: $LithiumStackList, arg1: $InventoryChangeListener): void;
        stopListenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        isSleeping(): boolean;
        lithium$startSleeping(): boolean;
        sleepOnlyCurrentTick(): void;
        setTicker(arg0: $TickingBlockEntity): void;
        wakeUpNow(): void;
        setInventoryLithium(arg0: $NonNullList<$ItemStack_>): void;
        getInventoryLithium(): $NonNullList<$ItemStack>;
        getCookingProgress(): number;
        getCookingTotalTime(): number;
        getCookingTotalTime$D2D(): number;
        getCookingProgress$D2D(): number;
        dataAccess: $ContainerData;
        cookingTotalTime: number;
        static SLOT_INPUT: number;
        static DATA_COOKING_PROGRESS: number;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        static BURN_COOL_SPEED: number;
        remove: boolean;
        cookingProgress: number;
        static DATA_COOKING_TOTAL_TIME: number;
        static BURN_TIME_STANDARD: number;
        lockKey: $LockCode;
        hasComparators: number;
        litTime: number;
        static SLOT_FUEL: number;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        static DATA_LIT_DURATION: number;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        litDuration: number;
        worldPosition: $BlockPos;
        name: $Component;
        static SLOT_RESULT: number;
        static NUM_DATA_VALUES: number;
        static DATA_LIT_TIME: number;
        items: $NonNullList<$ItemStack>;
        constructor(arg0: $BlockEntityType_<never>, arg1: $BlockPos_, arg2: $BlockState_, arg3: $RecipeType_<$AbstractCookingRecipe>);
        get sleeping(): boolean;
        set ticker(value: $TickingBlockEntity);
        get cookingTotalTime$D2D(): number;
        get cookingProgress$D2D(): number;
    }
    export class $EnchantingTableBlockEntity extends $BlockEntity implements $Nameable {
        getName(): $Component;
        getCustomName(): $Component;
        static bookAnimationTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $EnchantingTableBlockEntity): void;
        setCustomName(arg0: $Component_): void;
        getDisplayName(): $Component;
        hasCustomName(): boolean;
        oFlip: number;
        flipA: number;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        remove: boolean;
        worldPosition: $BlockPos;
        rot: number;
        tRot: number;
        flipT: number;
        oOpen: number;
        time: number;
        oRot: number;
        hasComparators: number;
        flip: number;
        open: number;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get name(): $Component;
        get displayName(): $Component;
    }
    export class $BeehiveBlockEntity extends $BlockEntity {
        isEmpty(): boolean;
        isFull(): boolean;
        isSedated(): boolean;
        storeBee(arg0: $BeehiveBlockEntity$Occupant_): void;
        getOccupantCount(): number;
        static serverTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $BeehiveBlockEntity): void;
        emptyAllLivingFromHive(arg0: $Player, arg1: $BlockState_, arg2: $BeehiveBlockEntity$BeeReleaseStatus_): void;
        static getHoneyLevel(arg0: $BlockState_): number;
        addOccupant(arg0: $Entity): void;
        isFireNearby(): boolean;
        static IGNORED_BEE_TAGS: $List<string>;
        worldPosition: $BlockPos;
        level: $Level;
        static MIN_OCCUPATION_TICKS_NECTARLESS: number;
        static MAX_OCCUPANTS: number;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get empty(): boolean;
        get full(): boolean;
        get sedated(): boolean;
        get occupantCount(): number;
        get fireNearby(): boolean;
    }
    export class $TickingBlockEntity {
    }
    export interface $TickingBlockEntity {
        getType(): string;
        tick(): void;
        isRemoved(): boolean;
        getPos(): $BlockPos;
        get type(): string;
        get removed(): boolean;
        get pos(): $BlockPos;
    }
    export class $SpawnerBlockEntity extends $BlockEntity implements $Spawner {
        static serverTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $SpawnerBlockEntity): void;
        setEntityId(arg0: $EntityType_<never>, arg1: $RandomSource): void;
        static clientTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $SpawnerBlockEntity): void;
        getSpawner(): $BaseSpawner;
        worldPosition: $BlockPos;
        spawner: $BaseSpawner;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $BellBlockEntity extends $BlockEntity {
        static serverTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $BellBlockEntity): void;
        onHit(arg0: $Direction_): void;
        static clientTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $BellBlockEntity): void;
        worldPosition: $BlockPos;
        ticks: number;
        level: $Level;
        clickDirection: $Direction;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        shaking: boolean;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $DropperBlockEntity extends $DispenserBlockEntity {
        inventoryChangeListeners: $ReferenceArraySet<any>;
        worldPosition: $BlockPos;
        lootTable: $ResourceKey<$LootTable>;
        level: $Level;
        static CONTAINER_SIZE: number;
        name: $Component;
        static ATTACHMENTS_NBT_KEY: string;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        lockKey: $LockCode;
        hasComparators: number;
        lootTableSeed: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $SignBlockEntity extends $BlockEntity {
        setText(arg0: $SignText, arg1: boolean): boolean;
        static createCommandSourceStack(arg0: $Player, arg1: $Level_, arg2: $BlockPos_): $CommandSourceStack;
        static tick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $SignBlockEntity): void;
        getText(arg0: boolean): $SignText;
        isFacingFrontText(arg0: $Player): boolean;
        getUpdatePacket(): $ClientboundBlockEntityDataPacket;
        getPlayerWhoMayEdit(): $UUID;
        canExecuteClickCommands(arg0: boolean, arg1: $Player): boolean;
        setAllowedPlayerEditor(arg0: $UUID_): void;
        getSignInteractionFailedSoundEvent(): $SoundEvent;
        executeClickCommandsIfPresent(arg0: $Player, arg1: $Level_, arg2: $BlockPos_, arg3: boolean): boolean;
        getFrontText(): $SignText;
        getBackText(): $SignText;
        updateSignText(arg0: $Player, arg1: boolean, arg2: $List_<$FilteredText_>): void;
        getTextLineHeight(): number;
        isWaxed(): boolean;
        createDefaultSignText(): $SignText;
        getMaxTextLineWidth(): number;
        playerIsTooFarAwayToEdit(arg0: $UUID_): boolean;
        updateText(arg0: $UnaryOperator_<$SignText>, arg1: boolean): boolean;
        setWaxed(arg0: boolean): boolean;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        constructor(arg0: $BlockEntityType_<any>, arg1: $BlockPos_, arg2: $BlockState_);
        get updatePacket(): $ClientboundBlockEntityDataPacket;
        get playerWhoMayEdit(): $UUID;
        set allowedPlayerEditor(value: $UUID_);
        get signInteractionFailedSoundEvent(): $SoundEvent;
        get frontText(): $SignText;
        get backText(): $SignText;
        get textLineHeight(): number;
        get maxTextLineWidth(): number;
    }
    export class $JukeboxBlockEntity extends $BlockEntity implements $Clearable, $ContainerSingleItem$BlockContainerSingleItem, $SpecialLogicInventory {
        canTakeItem(arg0: $Container, arg1: number, arg2: $ItemStack_): boolean;
        static tick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $JukeboxBlockEntity): void;
        getSongPlayer(): $JukeboxSongPlayer;
        popOutTheItem(): void;
        canPlaceItem(arg0: number, arg1: $ItemStack_): boolean;
        fabric_setSuppress(arg0: boolean): void;
        getMaxStackSize(): number;
        getComparatorOutput(): number;
        fabric_onFinalCommit(arg0: number, arg1: $ItemStack_, arg2: $ItemStack_): void;
        splitTheItem(arg0: number): $ItemStack;
        tryForcePlaySong(): void;
        onSongChanged(): void;
        handler$zph000$yungsapi$checkIfLevelNull(arg0: $ItemStack_, arg1: $CallbackInfo): void;
        setTheItem(arg0: $ItemStack_): void;
        getTheItem(): $ItemStack;
        setSongItemWithoutPlaying(arg0: $ItemStack_): void;
        getContainerBlockEntity(): $BlockEntity;
        stillValid(arg0: $Player): boolean;
        fabric_onTransfer(arg0: number, arg1: $TransactionContext): void;
        isEmpty(): boolean;
        getItem(arg0: number): $ItemStack;
        removeItem(arg0: number, arg1: number): $ItemStack;
        removeItemNoUpdate(arg0: number): $ItemStack;
        getContainerSize(): number;
        setItem(arg0: number, arg1: $ItemStack_): void;
        removeTheItem(): $ItemStack;
        hasAnyMatching(arg0: $Predicate_<$ItemStack>): boolean;
        getMaxStackSize(arg0: $ItemStack_): number;
        startOpen(arg0: $Player): void;
        stopOpen(arg0: $Player): void;
        hasAnyOf(arg0: $Set_<$Item_>): boolean;
        countItem(arg0: $Item_): number;
        canReceiveTransferCooldown(): boolean;
        setTransferCooldown(arg0: number): void;
        lithium$itemInsertionTestRequiresStackSize1(): boolean;
        getSlots(): number;
        extractItem(slot: number, amount: number, simulate: boolean): $ItemStack;
        getStackInSlot(slot: number): $ItemStack;
        insertItem(slot: number, stack: $ItemStack_, simulate: boolean): $ItemStack;
        isMutable(): boolean;
        getWidth(): number;
        setChanged(): void;
        getSlotLimit(slot: number): number;
        setStackInSlot(slot: number, stack: $ItemStack_): void;
        asContainer(): $Container;
        isItemValid(slot: number, stack: $ItemStack_): boolean;
        getHeight(): number;
        getBlock(level: $Level_): $LevelBlock;
        clear(): void;
        self(): $Container;
        insertItem(stack: $ItemStack_, simulate: boolean): $ItemStack;
        countNonEmpty(): number;
        countNonEmpty(match: $ItemPredicate_): number;
        getAllItems(): $List<$ItemStack>;
        isEmpty(): boolean;
        count(): number;
        count(match: $ItemPredicate_): number;
        clear(match: $ItemPredicate_): void;
        find(match: $ItemPredicate_): number;
        find(): number;
        worldPosition: $BlockPos;
        static SONG_ITEM_TAG_ID: string;
        level: $Level;
        static TICKS_SINCE_SONG_STARTED_TAG_ID: string;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get songPlayer(): $JukeboxSongPlayer;
        get comparatorOutput(): number;
        set songItemWithoutPlaying(value: $ItemStack_);
        get containerBlockEntity(): $BlockEntity;
        get containerSize(): number;
        set transferCooldown(value: number);
        get slots(): number;
        get mutable(): boolean;
        get width(): number;
        get height(): number;
        get allItems(): $List<$ItemStack>;
    }
    export class $BlockEntityType$BlockEntitySupplier<T extends $BlockEntity> {
    }
    export interface $BlockEntityType$BlockEntitySupplier<T extends $BlockEntity> {
        create(arg0: $BlockPos_, arg1: $BlockState_): T;
    }
    /**
     * Values that may be interpreted as {@link $BlockEntityType$BlockEntitySupplier}.
     */
    export type $BlockEntityType$BlockEntitySupplier_<T> = ((arg0: $BlockPos, arg1: $BlockState) => T);
    export class $TheEndPortalBlockEntity extends $BlockEntity {
        shouldRenderFace(arg0: $Direction_): boolean;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockEntityType_<never>, arg1: $BlockPos_, arg2: $BlockState_);
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $BannerPatternLayers$Builder {
        add(arg0: $BannerPatternLayers$Layer_): $BannerPatternLayers$Builder;
        add(arg0: $Holder_<$BannerPattern>, arg1: $DyeColor_): $BannerPatternLayers$Builder;
        addAll(arg0: $BannerPatternLayers_): $BannerPatternLayers$Builder;
        build(): $BannerPatternLayers;
        /**
         * @deprecated
         */
        addIfRegistered(arg0: $HolderGetter<$BannerPattern_>, arg1: $ResourceKey_<$BannerPattern>, arg2: $DyeColor_): $BannerPatternLayers$Builder;
        constructor();
    }
    export class $SculkSensorBlockEntity extends $BlockEntity implements $GameEventListener$Provider<$VibrationSystem$Listener>, $VibrationSystem {
        getListener(): $VibrationSystem$Listener;
        setLastVibrationFrequency(arg0: number): void;
        createVibrationUser(): $VibrationSystem$User;
        getVibrationUser(): $VibrationSystem$User;
        getVibrationData(): $VibrationSystem$Data;
        getLastVibrationFrequency(): number;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockEntityType_<never>, arg1: $BlockPos_, arg2: $BlockState_);
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get listener(): $VibrationSystem$Listener;
        get vibrationUser(): $VibrationSystem$User;
        get vibrationData(): $VibrationSystem$Data;
    }
    export class $TrialSpawnerBlockEntity extends $BlockEntity implements $Spawner, $TrialSpawner$StateAccessor {
        getState(): $TrialSpawnerState;
        setState(arg0: $Level_, arg1: $TrialSpawnerState_): void;
        getTrialSpawner(): $TrialSpawner;
        getUpdatePacket(): $ClientboundBlockEntityDataPacket;
        setEntityId(arg0: $EntityType_<never>, arg1: $RandomSource): void;
        markUpdated(): void;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get trialSpawner(): $TrialSpawner;
        get updatePacket(): $ClientboundBlockEntityDataPacket;
    }
    export class $DispenserBlockEntity extends $RandomizableContainerBlockEntity implements $LithiumInventory, $InventoryChangeTracker, $DispenserBlockEntityAccessor {
        getRandomSlot(arg0: $RandomSource): number;
        insertItem(arg0: $ItemStack_): $ItemStack;
        handler$dab002$lithium$setInventoryStackListReplacement(arg0: $NonNullList<any>, arg1: $CallbackInfo): void;
        generateLootLithium(): void;
        listenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        listenForContentChangesOnce(arg0: $LithiumStackList, arg1: $InventoryChangeListener): void;
        stopListenForMajorInventoryChanges(arg0: $InventoryChangeListener): void;
        setInventoryLithium(arg0: $NonNullList<$ItemStack_>): void;
        getInventoryLithium(): $NonNullList<$ItemStack>;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        worldPosition: $BlockPos;
        lootTable: $ResourceKey<$LootTable>;
        level: $Level;
        static CONTAINER_SIZE: number;
        name: $Component;
        static ATTACHMENTS_NBT_KEY: string;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        lockKey: $LockCode;
        hasComparators: number;
        lootTableSeed: number;
        remove: boolean;
        constructor(arg0: $BlockEntityType_<never>, arg1: $BlockPos_, arg2: $BlockState_);
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $TheEndGatewayBlockEntity extends $TheEndPortalBlockEntity {
        isCoolingDown(): boolean;
        static beamAnimationTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $TheEndGatewayBlockEntity): void;
        static triggerCooldown(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $TheEndGatewayBlockEntity): void;
        getParticleAmount(): number;
        getPortalPosition(arg0: $ServerLevel, arg1: $BlockPos_): $Vec3;
        getSpawnPercent(arg0: number): number;
        setExitPosition(arg0: $BlockPos_, arg1: boolean): void;
        getCooldownPercent(arg0: number): number;
        isSpawning(): boolean;
        static portalTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $TheEndGatewayBlockEntity): void;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get coolingDown(): boolean;
        get particleAmount(): number;
        get spawning(): boolean;
    }
    export class $FurnaceBlockEntity extends $AbstractFurnaceBlockEntity {
        dataAccess: $ContainerData;
        cookingTotalTime: number;
        static SLOT_INPUT: number;
        static DATA_COOKING_PROGRESS: number;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        static BURN_COOL_SPEED: number;
        remove: boolean;
        cookingProgress: number;
        static DATA_COOKING_TOTAL_TIME: number;
        static BURN_TIME_STANDARD: number;
        lockKey: $LockCode;
        hasComparators: number;
        litTime: number;
        static SLOT_FUEL: number;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        static DATA_LIT_DURATION: number;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        litDuration: number;
        worldPosition: $BlockPos;
        name: $Component;
        static SLOT_RESULT: number;
        static NUM_DATA_VALUES: number;
        static DATA_LIT_TIME: number;
        items: $NonNullList<$ItemStack>;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $BannerPatterns {
        static register(arg0: $BootstrapContext<$BannerPattern_>, arg1: $ResourceKey_<$BannerPattern>): void;
        static bootstrap(arg0: $BootstrapContext<$BannerPattern_>): void;
        static GUSTER: $ResourceKey<$BannerPattern>;
        static STRIPE_BOTTOM: $ResourceKey<$BannerPattern>;
        static GLOBE: $ResourceKey<$BannerPattern>;
        static SQUARE_TOP_RIGHT: $ResourceKey<$BannerPattern>;
        static STRIPE_MIDDLE: $ResourceKey<$BannerPattern>;
        static TRIANGLE_TOP: $ResourceKey<$BannerPattern>;
        static HALF_HORIZONTAL_MIRROR: $ResourceKey<$BannerPattern>;
        static STRIPE_TOP: $ResourceKey<$BannerPattern>;
        static DIAGONAL_RIGHT_MIRROR: $ResourceKey<$BannerPattern>;
        static STRIPE_CENTER: $ResourceKey<$BannerPattern>;
        static STRAIGHT_CROSS: $ResourceKey<$BannerPattern>;
        static SQUARE_BOTTOM_LEFT: $ResourceKey<$BannerPattern>;
        static SKULL: $ResourceKey<$BannerPattern>;
        static RHOMBUS_MIDDLE: $ResourceKey<$BannerPattern>;
        static CIRCLE_MIDDLE: $ResourceKey<$BannerPattern>;
        static HALF_HORIZONTAL: $ResourceKey<$BannerPattern>;
        static GRADIENT: $ResourceKey<$BannerPattern>;
        static FLOW: $ResourceKey<$BannerPattern>;
        static BASE: $ResourceKey<$BannerPattern>;
        static HALF_VERTICAL_MIRROR: $ResourceKey<$BannerPattern>;
        static STRIPE_RIGHT: $ResourceKey<$BannerPattern>;
        static CREEPER: $ResourceKey<$BannerPattern>;
        static STRIPE_LEFT: $ResourceKey<$BannerPattern>;
        static BRICKS: $ResourceKey<$BannerPattern>;
        static TRIANGLES_BOTTOM: $ResourceKey<$BannerPattern>;
        static SQUARE_TOP_LEFT: $ResourceKey<$BannerPattern>;
        static FLOWER: $ResourceKey<$BannerPattern>;
        static STRIPE_SMALL: $ResourceKey<$BannerPattern>;
        static TRIANGLE_BOTTOM: $ResourceKey<$BannerPattern>;
        static CURLY_BORDER: $ResourceKey<$BannerPattern>;
        static TRIANGLES_TOP: $ResourceKey<$BannerPattern>;
        static DIAGONAL_RIGHT: $ResourceKey<$BannerPattern>;
        static STRIPE_DOWNLEFT: $ResourceKey<$BannerPattern>;
        static DIAGONAL_LEFT_MIRROR: $ResourceKey<$BannerPattern>;
        static STRIPE_DOWNRIGHT: $ResourceKey<$BannerPattern>;
        static PIGLIN: $ResourceKey<$BannerPattern>;
        static GRADIENT_UP: $ResourceKey<$BannerPattern>;
        static DIAGONAL_LEFT: $ResourceKey<$BannerPattern>;
        static BORDER: $ResourceKey<$BannerPattern>;
        static MOJANG: $ResourceKey<$BannerPattern>;
        static HALF_VERTICAL: $ResourceKey<$BannerPattern>;
        static CROSS: $ResourceKey<$BannerPattern>;
        static SQUARE_BOTTOM_RIGHT: $ResourceKey<$BannerPattern>;
        constructor();
    }
    export class $RandomizableContainerBlockEntity extends $BaseContainerBlockEntity implements $RandomizableContainer {
        setLootTableSeed(arg0: number): void;
        setLootTable(arg0: $ResourceKey_<$LootTable>): void;
        getLootTable(): $ResourceKey<$LootTable>;
        getLootTableSeed(): number;
        unpackLootTable(arg0: $Player): void;
        tryLoadLootTable(arg0: $CompoundTag_): boolean;
        trySaveLootTable(arg0: $CompoundTag_): boolean;
        setLootTable(arg0: $ResourceKey_<$LootTable>, arg1: number): void;
        wrapOperation$efl000$lootr$setLootTable(arg0: $RandomizableContainer, arg1: $ResourceKey_<any>, arg2: $Operation_<any>): void;
        handler$efl000$lootr$unpackLootTable(arg0: $Player, arg1: $CallbackInfo): void;
        wrapOperation$efl000$lootr$tryLoadLootTable(arg0: $RandomizableContainer, arg1: number, arg2: $Operation_<any>): void;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        worldPosition: $BlockPos;
        lootTable: $ResourceKey<$LootTable>;
        level: $Level;
        name: $Component;
        static ATTACHMENTS_NBT_KEY: string;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        lockKey: $LockCode;
        hasComparators: number;
        lootTableSeed: number;
        remove: boolean;
        constructor(arg0: $BlockEntityType_<never>, arg1: $BlockPos_, arg2: $BlockState_);
    }
    export class $BlastFurnaceBlockEntity extends $AbstractFurnaceBlockEntity {
        dataAccess: $ContainerData;
        cookingTotalTime: number;
        static SLOT_INPUT: number;
        static DATA_COOKING_PROGRESS: number;
        inventoryHandlingTypeListeners: $ReferenceArraySet<any>;
        static BURN_COOL_SPEED: number;
        remove: boolean;
        cookingProgress: number;
        static DATA_COOKING_TOTAL_TIME: number;
        static BURN_TIME_STANDARD: number;
        lockKey: $LockCode;
        hasComparators: number;
        litTime: number;
        static SLOT_FUEL: number;
        inventoryChangeListeners: $ReferenceArraySet<any>;
        static DATA_LIT_DURATION: number;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        litDuration: number;
        worldPosition: $BlockPos;
        name: $Component;
        static SLOT_RESULT: number;
        static NUM_DATA_VALUES: number;
        static DATA_LIT_TIME: number;
        items: $NonNullList<$ItemStack>;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $BannerPattern extends $Record {
        translationKey(): string;
        assetId(): $ResourceLocation;
        static CODEC: $Codec<$Holder<$BannerPattern>>;
        static DIRECT_CODEC: $Codec<$BannerPattern>;
        static DIRECT_STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $BannerPattern>;
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $Holder<$BannerPattern>>;
        constructor(arg0: $ResourceLocation_, arg1: string);
    }
    /**
     * Values that may be interpreted as {@link $BannerPattern}.
     */
    export type $BannerPattern_ = RegistryTypes.BannerPattern | { assetId?: $ResourceLocation_, translationKey?: string,  } | [assetId?: $ResourceLocation_, translationKey?: string, ];
    export class $LecternBlockEntity extends $BlockEntity implements $Clearable, $MenuProvider {
        getDisplayName(): $Component;
        onBookItemRemove(): void;
        setPage(arg0: number): void;
        hasBook(): boolean;
        getPage(): number;
        setBook(arg0: $ItemStack_, arg1: $Player): void;
        setBook(arg0: $ItemStack_): void;
        getBook(): $ItemStack;
        clearContent(): void;
        getRedstoneSignal(): number;
        createMenu(arg0: number, arg1: $Inventory, arg2: $Player): $AbstractContainerMenu;
        shouldTriggerClientSideContainerClosingOnOpen(): boolean;
        writeClientSideData(arg0: $AbstractContainerMenu, arg1: $RegistryFriendlyByteBuf): void;
        shouldCloseCurrentScreen(): boolean;
        worldPosition: $BlockPos;
        static NUM_SLOTS: number;
        static DATA_PAGE: number;
        level: $Level;
        book: $ItemStack;
        static ATTACHMENTS_NBT_KEY: string;
        page: number;
        hasComparators: number;
        static SLOT_BOOK: number;
        static NUM_DATA: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get displayName(): $Component;
        get redstoneSignal(): number;
    }
    export class $BannerBlockEntity extends $BlockEntity implements $Nameable, $AccessorBannerBlockEntity {
        getName(): $Component;
        getItem(): $ItemStack;
        getCustomName(): $Component;
        getUpdatePacket(): $ClientboundBlockEntityDataPacket;
        getPatterns(): $BannerPatternLayers;
        getBaseColor(): $DyeColor;
        fromItem(arg0: $ItemStack_, arg1: $DyeColor_): void;
        getDisplayName(): $Component;
        hasCustomName(): boolean;
        setName(arg0: $Component_): void;
        static MAX_PATTERNS: number;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_, arg2: $DyeColor_);
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get item(): $ItemStack;
        get customName(): $Component;
        get updatePacket(): $ClientboundBlockEntityDataPacket;
        get patterns(): $BannerPatternLayers;
        get baseColor(): $DyeColor;
        get displayName(): $Component;
    }
    export class $Hopper {
        static SUCK_AABB: $AABB;
    }
    export interface $Hopper extends $Container {
        isGridAligned(): boolean;
        getSuckAabb(): $AABB;
        getLevelX(): number;
        getLevelZ(): number;
        getLevelY(): number;
        get gridAligned(): boolean;
        get suckAabb(): $AABB;
        get levelX(): number;
        get levelZ(): number;
        get levelY(): number;
    }
    export class $ChiseledBookShelfBlockEntity extends $BlockEntity implements $Container, $LithiumTransferConditionInventory {
        isEmpty(): boolean;
        count(): number;
        getItem(arg0: number): $ItemStack;
        removeItem(arg0: number, arg1: number): $ItemStack;
        canTakeItem(arg0: $Container, arg1: number, arg2: $ItemStack_): boolean;
        removeItemNoUpdate(arg0: number): $ItemStack;
        getContainerSize(): number;
        clearContent(): void;
        canPlaceItem(arg0: number, arg1: $ItemStack_): boolean;
        setItem(arg0: number, arg1: $ItemStack_): void;
        getMaxStackSize(): number;
        getLastInteractedSlot(): number;
        stillValid(arg0: $Player): boolean;
        lithium$itemInsertionTestRequiresStackSize1(): boolean;
        hasAnyMatching(arg0: $Predicate_<$ItemStack>): boolean;
        getMaxStackSize(arg0: $ItemStack_): number;
        startOpen(arg0: $Player): void;
        stopOpen(arg0: $Player): void;
        hasAnyOf(arg0: $Set_<$Item_>): boolean;
        countItem(arg0: $Item_): number;
        canReceiveTransferCooldown(): boolean;
        setTransferCooldown(arg0: number): void;
        getSlots(): number;
        extractItem(slot: number, amount: number, simulate: boolean): $ItemStack;
        getStackInSlot(slot: number): $ItemStack;
        insertItem(slot: number, stack: $ItemStack_, simulate: boolean): $ItemStack;
        isMutable(): boolean;
        getWidth(): number;
        setChanged(): void;
        getSlotLimit(slot: number): number;
        setStackInSlot(slot: number, stack: $ItemStack_): void;
        asContainer(): $Container;
        isItemValid(slot: number, stack: $ItemStack_): boolean;
        getHeight(): number;
        getBlock(level: $Level_): $LevelBlock;
        clear(): void;
        self(): $Container;
        insertItem(stack: $ItemStack_, simulate: boolean): $ItemStack;
        countNonEmpty(): number;
        countNonEmpty(match: $ItemPredicate_): number;
        getAllItems(): $List<$ItemStack>;
        isEmpty(): boolean;
        count(): number;
        count(match: $ItemPredicate_): number;
        clear(match: $ItemPredicate_): void;
        find(match: $ItemPredicate_): number;
        find(): number;
        worldPosition: $BlockPos;
        static MAX_BOOKS_IN_STORAGE: number;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get containerSize(): number;
        get lastInteractedSlot(): number;
        set transferCooldown(value: number);
        get slots(): number;
        get mutable(): boolean;
        get width(): number;
        get height(): number;
        get allItems(): $List<$ItemStack>;
    }
    export class $ConduitBlockEntity extends $BlockEntity {
        isActive(): boolean;
        static serverTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $ConduitBlockEntity): void;
        getActiveRotation(arg0: number): number;
        static clientTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $ConduitBlockEntity): void;
        isHunting(): boolean;
        worldPosition: $BlockPos;
        tickCount: number;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        static VALID_BLOCKS: $Block[];
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get active(): boolean;
        get hunting(): boolean;
    }
    export class $ContainerOpenersCounter {
        onClose(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_): void;
        decrementOpeners(arg0: $Player, arg1: $Level_, arg2: $BlockPos_, arg3: $BlockState_): void;
        incrementOpeners(arg0: $Player, arg1: $Level_, arg2: $BlockPos_, arg3: $BlockState_): void;
        getOpenerCount(): number;
        recheckOpeners(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_): void;
        onOpen(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_): void;
        isOwnContainer(arg0: $Player): boolean;
        openerCountChanged(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: number, arg4: number): void;
        constructor();
        get openerCount(): number;
    }
    export class $JigsawBlockEntity extends $BlockEntity {
        getName(): $ResourceLocation;
        setName(arg0: $ResourceLocation_): void;
        getPool(): $ResourceKey<$StructureTemplatePool>;
        getTarget(): $ResourceLocation;
        setTarget(arg0: $ResourceLocation_): void;
        generate(arg0: $ServerLevel, arg1: number, arg2: boolean): void;
        getFinalState(): string;
        setPool(arg0: $ResourceKey_<$StructureTemplatePool>): void;
        setJoint(arg0: $JigsawBlockEntity$JointType_): void;
        getJoint(): $JigsawBlockEntity$JointType;
        setSelectionPriority(arg0: number): void;
        getPlacementPriority(): number;
        getSelectionPriority(): number;
        setPlacementPriority(arg0: number): void;
        setFinalState(arg0: string): void;
        static TARGET: string;
        worldPosition: $BlockPos;
        level: $Level;
        static FINAL_STATE: string;
        static SELECTION_PRIORITY: string;
        static POOL: string;
        static PLACEMENT_PRIORITY: string;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        static JOINT: string;
        remove: boolean;
        static NAME: string;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
    }
    export class $CalibratedSculkSensorBlockEntity$VibrationUser extends $SculkSensorBlockEntity$VibrationUser {
    }
    export class $BannerPatternLayers$Layer extends $Record {
        pattern(): $Holder<$BannerPattern>;
        color(): $DyeColor;
        description(): $MutableComponent;
        static CODEC: $Codec<$BannerPatternLayers$Layer>;
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $BannerPatternLayers$Layer>;
        constructor(arg0: $Holder_<$BannerPattern>, arg1: $DyeColor_);
    }
    /**
     * Values that may be interpreted as {@link $BannerPatternLayers$Layer}.
     */
    export type $BannerPatternLayers$Layer_ = { color?: $DyeColor_, pattern?: $Holder_<$BannerPattern>,  } | [color?: $DyeColor_, pattern?: $Holder_<$BannerPattern>, ];
    export class $DecoratedPotBlockEntity extends $BlockEntity implements $RandomizableContainer, $ContainerSingleItem$BlockContainerSingleItem {
        static createDecoratedPotItem(arg0: $PotDecorations_): $ItemStack;
        wobble(arg0: $DecoratedPotBlockEntity$WobbleStyle_): void;
        getPotAsItem(): $ItemStack;
        setLootTableSeed(arg0: number): void;
        setLootTable(arg0: $ResourceKey_<$LootTable>): void;
        getDecorations(): $PotDecorations;
        splitTheItem(arg0: number): $ItemStack;
        setFromItem(arg0: $ItemStack_): void;
        getDirection(): $Direction;
        getLootTable(): $ResourceKey<$LootTable>;
        getLootTableSeed(): number;
        setTheItem(arg0: $ItemStack_): void;
        getTheItem(): $ItemStack;
        getContainerBlockEntity(): $BlockEntity;
        unpackLootTable(arg0: $Player): void;
        tryLoadLootTable(arg0: $CompoundTag_): boolean;
        trySaveLootTable(arg0: $CompoundTag_): boolean;
        setLootTable(arg0: $ResourceKey_<$LootTable>, arg1: number): void;
        wrapOperation$efl000$lootr$setLootTable(arg0: $RandomizableContainer, arg1: $ResourceKey_<any>, arg2: $Operation_<any>): void;
        handler$efl000$lootr$unpackLootTable(arg0: $Player, arg1: $CallbackInfo): void;
        wrapOperation$efl000$lootr$tryLoadLootTable(arg0: $RandomizableContainer, arg1: number, arg2: $Operation_<any>): void;
        stillValid(arg0: $Player): boolean;
        canTakeItem(arg0: $Container, arg1: number, arg2: $ItemStack_): boolean;
        canPlaceItem(arg0: number, arg1: $ItemStack_): boolean;
        hasAnyMatching(arg0: $Predicate_<$ItemStack>): boolean;
        getMaxStackSize(): number;
        getMaxStackSize(arg0: $ItemStack_): number;
        startOpen(arg0: $Player): void;
        stopOpen(arg0: $Player): void;
        hasAnyOf(arg0: $Set_<$Item_>): boolean;
        countItem(arg0: $Item_): number;
        clearContent(): void;
        removeTheItem(): $ItemStack;
        canReceiveTransferCooldown(): boolean;
        setTransferCooldown(arg0: number): void;
        lithium$itemInsertionTestRequiresStackSize1(): boolean;
        getSlots(): number;
        extractItem(slot: number, amount: number, simulate: boolean): $ItemStack;
        getStackInSlot(slot: number): $ItemStack;
        insertItem(slot: number, stack: $ItemStack_, simulate: boolean): $ItemStack;
        isMutable(): boolean;
        getWidth(): number;
        setChanged(): void;
        getSlotLimit(slot: number): number;
        setStackInSlot(slot: number, stack: $ItemStack_): void;
        asContainer(): $Container;
        isItemValid(slot: number, stack: $ItemStack_): boolean;
        getHeight(): number;
        getBlock(level: $Level_): $LevelBlock;
        clear(): void;
        self(): $Container;
        insertItem(stack: $ItemStack_, simulate: boolean): $ItemStack;
        countNonEmpty(): number;
        countNonEmpty(match: $ItemPredicate_): number;
        getAllItems(): $List<$ItemStack>;
        isEmpty(): boolean;
        count(): number;
        count(match: $ItemPredicate_): number;
        clear(match: $ItemPredicate_): void;
        find(match: $ItemPredicate_): number;
        find(): number;
        static TAG_SHERDS: string;
        worldPosition: $BlockPos;
        lootTable: $ResourceKey<$LootTable>;
        lastWobbleStyle: $DecoratedPotBlockEntity$WobbleStyle;
        static TAG_ITEM: string;
        level: $Level;
        wobbleStartedAtTick: number;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        static EVENT_POT_WOBBLES: number;
        lootTableSeed: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get potAsItem(): $ItemStack;
        get decorations(): $PotDecorations;
        set fromItem(value: $ItemStack_);
        get direction(): $Direction;
        get containerBlockEntity(): $BlockEntity;
        set transferCooldown(value: number);
        get slots(): number;
        get mutable(): boolean;
        get width(): number;
        get height(): number;
        get allItems(): $List<$ItemStack>;
        get empty(): boolean;
    }
    export class $SculkShriekerBlockEntity extends $BlockEntity implements $GameEventListener$Provider<$VibrationSystem$Listener>, $VibrationSystem {
        getVibrationUser(): $VibrationSystem$User;
        getVibrationData(): $VibrationSystem$Data;
        static tryGetPlayer(arg0: $Entity): $ServerPlayer;
        tryShriek(arg0: $ServerLevel, arg1: $ServerPlayer): void;
        tryRespond(arg0: $ServerLevel): void;
        getListener(): $VibrationSystem$Listener;
        worldPosition: $BlockPos;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get vibrationUser(): $VibrationSystem$User;
        get vibrationData(): $VibrationSystem$Data;
        get listener(): $VibrationSystem$Listener;
    }
}
