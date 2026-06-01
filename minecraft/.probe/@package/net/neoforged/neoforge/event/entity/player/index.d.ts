import { $Future } from "@package/java/util/concurrent";
import { $Entity, $ExperienceOrb, $LivingEntity } from "@package/net/minecraft/world/entity";
import { $List, $List_ } from "@package/java/util";
import { $LogicalSide } from "@package/net/neoforged/fml";
import { $AdvancementHolder_, $AdvancementHolder, $AdvancementProgress } from "@package/net/minecraft/advancements";
import { $InteractionResult, $InteractionResultHolder, $InteractionHand, $ItemInteractionResult_, $InteractionHand_, $InteractionResult_, $ItemInteractionResult, $Container } from "@package/net/minecraft/world";
import { $TriState_, $TriState } from "@package/net/neoforged/neoforge/common/util";
import { $ClientInformation, $ServerLevel, $ServerPlayer, $ClientInformation_ } from "@package/net/minecraft/server/level";
import { $BlockPos, $BlockPos_, $Direction_, $NonNullList, $Direction } from "@package/net/minecraft/core";
import { $BlockState_, $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $EnchantmentInstance } from "@package/net/minecraft/world/item/enchantment";
import { $Connection } from "@package/net/minecraft/network";
import { $GameProfile } from "@package/com/mojang/authlib";
import { $AbstractContainerMenu } from "@package/net/minecraft/world/inventory";
import { $Enum, $Runnable_ } from "@package/java/lang";
import { $MerchantOffer } from "@package/net/minecraft/world/item/trading";
import { $File, $File_ } from "@package/java/io";
import { $GameType, $GameType_, $Level, $BlockGetter, $Level_ } from "@package/net/minecraft/world/level";
import { $ICancellableEvent, $Event } from "@package/net/neoforged/bus/api";
import { $ItemStack_, $ItemStack, $Item$TooltipContext, $TooltipFlag } from "@package/net/minecraft/world/item";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $Player$BedSleepingProblem_, $Player, $Player$BedSleepingProblem } from "@package/net/minecraft/world/entity/player";
import { $ItemEntity } from "@package/net/minecraft/world/entity/item";
import { $ServerboundPlayerActionPacket$Action_ } from "@package/net/minecraft/network/protocol/game";
import { $FishingHook } from "@package/net/minecraft/world/entity/projectile";
import { $AbstractVillager } from "@package/net/minecraft/world/entity/npc";
import { $UseOnContext } from "@package/net/minecraft/world/item/context";
import { $ResourceKey_, $ResourceKey } from "@package/net/minecraft/resources";
import { $LivingEvent } from "@package/net/neoforged/neoforge/event/entity/living";
import { $Gui$HeartType_, $Gui$HeartType } from "@package/net/minecraft/client/gui";
import { $DimensionTransition, $DimensionTransition_ } from "@package/net/minecraft/world/level/portal";
import { $Vec3, $Vec3_, $BlockHitResult } from "@package/net/minecraft/world/phys";

declare module "@package/net/neoforged/neoforge/event/entity/player" {
    export class $PlayerHeartTypeEvent extends $PlayerEvent {
        getType(): $Gui$HeartType;
        setType(arg0: $Gui$HeartType_): void;
        getOriginalType(): $Gui$HeartType;
        constructor(arg0: $Player, arg1: $Gui$HeartType_);
        get originalType(): $Gui$HeartType;
    }
    export class $PlayerContainerEvent extends $PlayerEvent {
        getContainer(): $AbstractContainerMenu;
        constructor(arg0: $Player, arg1: $AbstractContainerMenu);
        get container(): $AbstractContainerMenu;
    }
    export class $ItemTooltipEvent extends $PlayerEvent {
        getContext(): $Item$TooltipContext;
        getFlags(): $TooltipFlag;
        getToolTip(): $List<$Component>;
        getItemStack(): $ItemStack;
        constructor(arg0: $ItemStack_, arg1: $Player, arg2: $List_<$Component_>, arg3: $TooltipFlag, arg4: $Item$TooltipContext);
        get context(): $Item$TooltipContext;
        get flags(): $TooltipFlag;
        get toolTip(): $List<$Component>;
        get itemStack(): $ItemStack;
    }
    export class $PlayerEvent extends $LivingEvent {
        constructor(arg0: $Player);
    }
    export class $SweepAttackEvent extends $PlayerEvent implements $ICancellableEvent {
        getTarget(): $Entity;
        setCanceled(arg0: boolean): void;
        isVanillaSweep(): boolean;
        setSweeping(arg0: boolean): void;
        isSweeping(): boolean;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $Entity, arg2: boolean);
        get target(): $Entity;
        get vanillaSweep(): boolean;
    }
    export class $AdvancementEvent$AdvancementEarnEvent extends $AdvancementEvent {
        constructor(arg0: $Player, arg1: $AdvancementHolder_);
    }
    export class $PlayerEvent$ItemCraftedEvent extends $PlayerEvent {
        getInventory(): $Container;
        getCrafting(): $ItemStack;
        constructor(arg0: $Player, arg1: $ItemStack_, arg2: $Container);
        get inventory(): $Container;
        get crafting(): $ItemStack;
    }
    export class $ItemFishedEvent extends $PlayerEvent implements $ICancellableEvent {
        getDrops(): $NonNullList<$ItemStack>;
        damageRodBy(arg0: number): void;
        getRodDamage(): number;
        getHookEntity(): $FishingHook;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $List_<$ItemStack_>, arg1: number, arg2: $FishingHook);
        get drops(): $NonNullList<$ItemStack>;
        get rodDamage(): number;
        get hookEntity(): $FishingHook;
    }
    export class $AttackEntityEvent extends $PlayerEvent implements $ICancellableEvent {
        getTarget(): $Entity;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $Entity);
        get target(): $Entity;
    }
    export class $PlayerEnchantItemEvent extends $PlayerEvent {
        getEnchantments(): $List<$EnchantmentInstance>;
        getEnchantedItem(): $ItemStack;
        constructor(arg0: $Player, arg1: $ItemStack_, arg2: $List_<$EnchantmentInstance>);
        get enchantments(): $List<$EnchantmentInstance>;
        get enchantedItem(): $ItemStack;
    }
    export class $PlayerWakeUpEvent extends $PlayerEvent {
        updateLevel(): boolean;
        wakeImmediately(): boolean;
        constructor(arg0: $Player, arg1: boolean, arg2: boolean);
    }
    export class $ArrowNockEvent extends $PlayerEvent implements $ICancellableEvent {
        getLevel(): $Level;
        getAction(): $InteractionResultHolder<$ItemStack>;
        getBow(): $ItemStack;
        hasAmmo(): boolean;
        getHand(): $InteractionHand;
        setAction(arg0: $InteractionResultHolder<$ItemStack_>): void;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $ItemStack_, arg2: $InteractionHand_, arg3: $Level_, arg4: boolean);
        get level(): $Level;
        get bow(): $ItemStack;
        get hand(): $InteractionHand;
    }
    export class $PlayerInteractEvent$RightClickItem extends $PlayerInteractEvent implements $ICancellableEvent {
        getCancellationResult(): $InteractionResult;
        setCancellationResult(arg0: $InteractionResult_): void;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $InteractionHand_);
    }
    export class $CriticalHitEvent extends $PlayerEvent {
        getTarget(): $Entity;
        disableSweep(): boolean;
        isCriticalHit(): boolean;
        setDamageMultiplier(arg0: number): void;
        getVanillaMultiplier(): number;
        setCriticalHit(arg0: boolean): void;
        setDisableSweep(arg0: boolean): void;
        isVanillaCritical(): boolean;
        getDamageMultiplier(): number;
        constructor(arg0: $Player, arg1: $Entity, arg2: number, arg3: boolean);
        get target(): $Entity;
        get vanillaMultiplier(): number;
        get vanillaCritical(): boolean;
    }
    export class $PlayerInteractEvent$LeftClickBlock$Action extends $Enum<$PlayerInteractEvent$LeftClickBlock$Action> {
        static values(): $PlayerInteractEvent$LeftClickBlock$Action[];
        static convert(arg0: $ServerboundPlayerActionPacket$Action_): $PlayerInteractEvent$LeftClickBlock$Action;
        static valueOf(arg0: string): $PlayerInteractEvent$LeftClickBlock$Action;
        static ABORT: $PlayerInteractEvent$LeftClickBlock$Action;
        static STOP: $PlayerInteractEvent$LeftClickBlock$Action;
        static CLIENT_HOLD: $PlayerInteractEvent$LeftClickBlock$Action;
        static START: $PlayerInteractEvent$LeftClickBlock$Action;
    }
    /**
     * Values that may be interpreted as {@link $PlayerInteractEvent$LeftClickBlock$Action}.
     */
    export type $PlayerInteractEvent$LeftClickBlock$Action_ = "start" | "stop" | "abort" | "client_hold";
    export class $PlayerXpEvent$PickupXp extends $PlayerXpEvent implements $ICancellableEvent {
        getOrb(): $ExperienceOrb;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $ExperienceOrb);
        get orb(): $ExperienceOrb;
    }
    export class $PlayerSpawnPhantomsEvent extends $PlayerEvent {
        setResult(arg0: $PlayerSpawnPhantomsEvent$Result_): void;
        getResult(): $PlayerSpawnPhantomsEvent$Result;
        setPhantomsToSpawn(arg0: number): void;
        getPhantomsToSpawn(): number;
        shouldSpawnPhantoms(arg0: $ServerLevel, arg1: $BlockPos_): boolean;
        constructor(arg0: $Player, arg1: number);
    }
    export class $UseItemOnBlockEvent extends $Event implements $ICancellableEvent {
        getLevel(): $Level;
        getSide(): $LogicalSide;
        getCancellationResult(): $ItemInteractionResult;
        getUsePhase(): $UseItemOnBlockEvent$UsePhase;
        getUseOnContext(): $UseOnContext;
        cancelWithResult(arg0: $ItemInteractionResult_): void;
        setCancellationResult(arg0: $ItemInteractionResult_): void;
        getPos(): $BlockPos;
        getItemStack(): $ItemStack;
        getHand(): $InteractionHand;
        getFace(): $Direction;
        getPlayer(): $Player;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $UseOnContext, arg1: $UseItemOnBlockEvent$UsePhase_);
        get level(): $Level;
        get side(): $LogicalSide;
        get usePhase(): $UseItemOnBlockEvent$UsePhase;
        get useOnContext(): $UseOnContext;
        get pos(): $BlockPos;
        get itemStack(): $ItemStack;
        get hand(): $InteractionHand;
        get face(): $Direction;
        get player(): $Player;
    }
    export class $TradeWithVillagerEvent extends $PlayerEvent {
        getAbstractVillager(): $AbstractVillager;
        getMerchantOffer(): $MerchantOffer;
        constructor(arg0: $Player, arg1: $MerchantOffer, arg2: $AbstractVillager);
        get abstractVillager(): $AbstractVillager;
        get merchantOffer(): $MerchantOffer;
    }
    export class $PlayerEvent$LoadFromFile extends $PlayerEvent {
        getPlayerDirectory(): $File;
        getPlayerUUID(): string;
        getPlayerFile(arg0: string): $File;
        constructor(arg0: $Player, arg1: $File_, arg2: string);
        get playerDirectory(): $File;
        get playerUUID(): string;
    }
    export class $ItemEntityPickupEvent$Post extends $ItemEntityPickupEvent {
        getOriginalStack(): $ItemStack;
        getCurrentStack(): $ItemStack;
        constructor(arg0: $Player, arg1: $ItemEntity, arg2: $ItemStack_);
        get originalStack(): $ItemStack;
        get currentStack(): $ItemStack;
    }
    export class $ItemEntityPickupEvent$Pre extends $ItemEntityPickupEvent {
        canPickup(): $TriState;
        setCanPickup(arg0: $TriState_): void;
        constructor(arg0: $Player, arg1: $ItemEntity);
    }
    export class $PlayerSetSpawnEvent extends $PlayerEvent implements $ICancellableEvent {
        getNewSpawn(): $BlockPos;
        getSpawnLevel(): $ResourceKey<$Level>;
        isForced(): boolean;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $ResourceKey_<$Level>, arg2: $BlockPos_, arg3: boolean);
        get newSpawn(): $BlockPos;
        get spawnLevel(): $ResourceKey<$Level>;
        get forced(): boolean;
    }
    export class $PlayerEvent$SaveToFile extends $PlayerEvent {
        getPlayerDirectory(): $File;
        getPlayerUUID(): string;
        getPlayerFile(arg0: string): $File;
        constructor(arg0: $Player, arg1: $File_, arg2: string);
        get playerDirectory(): $File;
        get playerUUID(): string;
    }
    export class $PlayerEvent$BreakSpeed extends $PlayerEvent implements $ICancellableEvent {
        getState(): $BlockState;
        getPosition(): ($BlockPos) | undefined;
        getOriginalSpeed(): number;
        getNewSpeed(): number;
        setNewSpeed(arg0: number): void;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $BlockState_, arg2: number, arg3: $BlockPos_);
        get state(): $BlockState;
        get position(): ($BlockPos) | undefined;
        get originalSpeed(): number;
    }
    export class $PlayerRespawnPositionEvent extends $PlayerEvent {
        getOriginalDimensionTransition(): $DimensionTransition;
        setCopyOriginalSpawnPosition(arg0: boolean): void;
        getDimensionTransition(): $DimensionTransition;
        copyOriginalSpawnPosition(): boolean;
        setDimensionTransition(arg0: $DimensionTransition_): void;
        isFromEndFight(): boolean;
        setRespawnLevel(arg0: $ResourceKey_<$Level>): void;
        constructor(arg0: $ServerPlayer, arg1: $DimensionTransition_, arg2: boolean);
        get originalDimensionTransition(): $DimensionTransition;
        get fromEndFight(): boolean;
        set respawnLevel(value: $ResourceKey_<$Level>);
    }
    export class $PlayerContainerEvent$Close extends $PlayerContainerEvent {
        constructor(arg0: $Player, arg1: $AbstractContainerMenu);
    }
    export class $PlayerDestroyItemEvent extends $PlayerEvent {
        getOriginal(): $ItemStack;
        getHand(): $InteractionHand;
        constructor(arg0: $Player, arg1: $ItemStack_, arg2: $InteractionHand_);
        get original(): $ItemStack;
        get hand(): $InteractionHand;
    }
    export class $ArrowLooseEvent extends $PlayerEvent implements $ICancellableEvent {
        getLevel(): $Level;
        getCharge(): number;
        getBow(): $ItemStack;
        hasAmmo(): boolean;
        setCharge(arg0: number): void;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $ItemStack_, arg2: $Level_, arg3: number, arg4: boolean);
        get level(): $Level;
        get bow(): $ItemStack;
    }
    export class $PlayerEvent$TabListNameFormat extends $PlayerEvent {
        getDisplayName(): $Component;
        setDisplayName(arg0: $Component_): void;
        constructor(arg0: $Player);
    }
    export class $PlayerEvent$PlayerLoggedOutEvent extends $PlayerEvent {
        constructor(arg0: $Player);
    }
    export class $PlayerEvent$Clone extends $PlayerEvent {
        isWasDeath(): boolean;
        getOriginal(): $Player;
        constructor(arg0: $Player, arg1: $Player, arg2: boolean);
        get wasDeath(): boolean;
        get original(): $Player;
    }
    export class $PlayerInteractEvent$LeftClickBlock extends $PlayerInteractEvent implements $ICancellableEvent {
        getUseItem(): $TriState;
        getAction(): $PlayerInteractEvent$LeftClickBlock$Action;
        setUseItem(arg0: $TriState_): void;
        setCanceled(arg0: boolean): void;
        getUseBlock(): $TriState;
        setUseBlock(arg0: $TriState_): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $BlockPos_, arg2: $Direction_, arg3: $PlayerInteractEvent$LeftClickBlock$Action_);
        get action(): $PlayerInteractEvent$LeftClickBlock$Action;
    }
    export class $PlayerSpawnPhantomsEvent$Result extends $Enum<$PlayerSpawnPhantomsEvent$Result> {
        static values(): $PlayerSpawnPhantomsEvent$Result[];
        static valueOf(arg0: string): $PlayerSpawnPhantomsEvent$Result;
        static DENY: $PlayerSpawnPhantomsEvent$Result;
        static ALLOW: $PlayerSpawnPhantomsEvent$Result;
        static DEFAULT: $PlayerSpawnPhantomsEvent$Result;
    }
    /**
     * Values that may be interpreted as {@link $PlayerSpawnPhantomsEvent$Result}.
     */
    export type $PlayerSpawnPhantomsEvent$Result_ = "allow" | "default" | "deny";
    export class $PlayerEvent$ItemSmeltedEvent extends $PlayerEvent {
        getSmelting(): $ItemStack;
        constructor(arg0: $Player, arg1: $ItemStack_);
        get smelting(): $ItemStack;
    }
    export class $PlayerInteractEvent$EntityInteract extends $PlayerInteractEvent implements $ICancellableEvent {
        getTarget(): $Entity;
        getCancellationResult(): $InteractionResult;
        setCancellationResult(arg0: $InteractionResult_): void;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $InteractionHand_, arg2: $Entity);
        get target(): $Entity;
    }
    export class $PlayerInteractEvent$RightClickBlock extends $PlayerInteractEvent implements $ICancellableEvent {
        getUseItem(): $TriState;
        getCancellationResult(): $InteractionResult;
        setUseItem(arg0: $TriState_): void;
        setCanceled(arg0: boolean): void;
        setCancellationResult(arg0: $InteractionResult_): void;
        getUseBlock(): $TriState;
        setUseBlock(arg0: $TriState_): void;
        getHitVec(): $BlockHitResult;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $InteractionHand_, arg2: $BlockPos_, arg3: $BlockHitResult);
        get hitVec(): $BlockHitResult;
    }
    export class $CanContinueSleepingEvent extends $LivingEvent {
        setContinueSleeping(arg0: boolean): void;
        mayContinueSleeping(): boolean;
        getProblem(): $Player$BedSleepingProblem;
        constructor(arg0: $LivingEntity, arg1: $Player$BedSleepingProblem_);
        set continueSleeping(value: boolean);
        get problem(): $Player$BedSleepingProblem;
    }
    export class $PlayerEvent$StopTracking extends $PlayerEvent {
        getTarget(): $Entity;
        constructor(arg0: $Player, arg1: $Entity);
        get target(): $Entity;
    }
    export class $PlayerEvent$NameFormat extends $PlayerEvent {
        getUsername(): $Component;
        getDisplayname(): $Component;
        setDisplayname(arg0: $Component_): void;
        constructor(arg0: $Player, arg1: $Component_);
        get username(): $Component;
    }
    export class $PlayerEvent$PlayerLoggedInEvent extends $PlayerEvent {
        constructor(arg0: $Player);
    }
    export class $AnvilRepairEvent extends $PlayerEvent {
        getLeft(): $ItemStack;
        getRight(): $ItemStack;
        getOutput(): $ItemStack;
        getBreakChance(): number;
        setBreakChance(arg0: number): void;
        constructor(arg0: $Player, arg1: $ItemStack_, arg2: $ItemStack_, arg3: $ItemStack_);
        get left(): $ItemStack;
        get right(): $ItemStack;
        get output(): $ItemStack;
    }
    export class $PermissionsChangedEvent extends $PlayerEvent implements $ICancellableEvent {
        getOldLevel(): number;
        getNewLevel(): number;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $ServerPlayer, arg1: number, arg2: number);
        get oldLevel(): number;
        get newLevel(): number;
    }
    export class $PlayerXpEvent$LevelChange extends $PlayerXpEvent implements $ICancellableEvent {
        setLevels(arg0: number): void;
        getLevels(): number;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: number);
    }
    export class $PlayerEvent$PlayerChangeGameModeEvent extends $PlayerEvent implements $ICancellableEvent {
        getNewGameMode(): $GameType;
        getCurrentGameMode(): $GameType;
        setNewGameMode(arg0: $GameType_): void;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $GameType_, arg2: $GameType_);
        get currentGameMode(): $GameType;
    }
    export class $PlayerXpEvent extends $PlayerEvent {
        constructor(arg0: $Player);
    }
    export class $AdvancementEvent$AdvancementProgressEvent extends $AdvancementEvent {
        getAdvancementProgress(): $AdvancementProgress;
        getCriterionName(): string;
        getProgressType(): $AdvancementEvent$AdvancementProgressEvent$ProgressType;
        constructor(arg0: $Player, arg1: $AdvancementHolder_, arg2: $AdvancementProgress, arg3: string, arg4: $AdvancementEvent$AdvancementProgressEvent$ProgressType_);
        get advancementProgress(): $AdvancementProgress;
        get criterionName(): string;
        get progressType(): $AdvancementEvent$AdvancementProgressEvent$ProgressType;
    }
    export class $ItemEntityPickupEvent extends $Event {
        getItemEntity(): $ItemEntity;
        getPlayer(): $Player;
        constructor(arg0: $Player, arg1: $ItemEntity);
        get itemEntity(): $ItemEntity;
        get player(): $Player;
    }
    export class $PlayerNegotiationEvent extends $Event {
        getConnection(): $Connection;
        getProfile(): $GameProfile;
        enqueueWork(arg0: $Runnable_): void;
        enqueueWork(arg0: $Future<void>): void;
        constructor(arg0: $Connection, arg1: $GameProfile, arg2: $List_<$Future<void>>);
        get connection(): $Connection;
        get profile(): $GameProfile;
    }
    export class $CanPlayerSleepEvent extends $PlayerEvent {
        getState(): $BlockState;
        getLevel(): $Level;
        setProblem(arg0: $Player$BedSleepingProblem_): void;
        getVanillaProblem(): $Player$BedSleepingProblem;
        getPos(): $BlockPos;
        getProblem(): $Player$BedSleepingProblem;
        constructor(arg0: $ServerPlayer, arg1: $BlockPos_, arg2: $Player$BedSleepingProblem_);
        get state(): $BlockState;
        get level(): $Level;
        get vanillaProblem(): $Player$BedSleepingProblem;
        get pos(): $BlockPos;
    }
    export class $PlayerInteractEvent extends $PlayerEvent {
        getLevel(): $Level;
        getSide(): $LogicalSide;
        getPos(): $BlockPos;
        getItemStack(): $ItemStack;
        getHand(): $InteractionHand;
        getFace(): $Direction;
        get level(): $Level;
        get side(): $LogicalSide;
        get pos(): $BlockPos;
        get itemStack(): $ItemStack;
        get hand(): $InteractionHand;
        get face(): $Direction;
    }
    export class $PlayerInteractEvent$EntityInteractSpecific extends $PlayerInteractEvent implements $ICancellableEvent {
        getTarget(): $Entity;
        getCancellationResult(): $InteractionResult;
        setCancellationResult(arg0: $InteractionResult_): void;
        getLocalPos(): $Vec3;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $InteractionHand_, arg2: $Entity, arg3: $Vec3_);
        get target(): $Entity;
        get localPos(): $Vec3;
    }
    export class $PlayerEvent$StartTracking extends $PlayerEvent {
        getTarget(): $Entity;
        constructor(arg0: $Player, arg1: $Entity);
        get target(): $Entity;
    }
    export class $PlayerXpEvent$XpChange extends $PlayerXpEvent implements $ICancellableEvent {
        getAmount(): number;
        setAmount(arg0: number): void;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: number);
    }
    export class $AdvancementEvent$AdvancementProgressEvent$ProgressType extends $Enum<$AdvancementEvent$AdvancementProgressEvent$ProgressType> {
        static values(): $AdvancementEvent$AdvancementProgressEvent$ProgressType[];
        static valueOf(arg0: string): $AdvancementEvent$AdvancementProgressEvent$ProgressType;
        static GRANT: $AdvancementEvent$AdvancementProgressEvent$ProgressType;
        static REVOKE: $AdvancementEvent$AdvancementProgressEvent$ProgressType;
    }
    /**
     * Values that may be interpreted as {@link $AdvancementEvent$AdvancementProgressEvent$ProgressType}.
     */
    export type $AdvancementEvent$AdvancementProgressEvent$ProgressType_ = "grant" | "revoke";
    export class $BonemealEvent extends $Event implements $ICancellableEvent {
        getState(): $BlockState;
        getStack(): $ItemStack;
        getLevel(): $Level;
        setCanceled(arg0: boolean): void;
        isValidBonemealTarget(): boolean;
        setSuccessful(arg0: boolean): void;
        getPos(): $BlockPos;
        isSuccessful(): boolean;
        getPlayer(): $Player;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $Level_, arg2: $BlockPos_, arg3: $BlockState_, arg4: $ItemStack_);
        get state(): $BlockState;
        get stack(): $ItemStack;
        get level(): $Level;
        get validBonemealTarget(): boolean;
        get pos(): $BlockPos;
        get player(): $Player;
    }
    export class $PlayerFlyableFallEvent extends $PlayerEvent {
        getMultiplier(): number;
        setMultiplier(arg0: number): void;
        setDistance(arg0: number): void;
        getDistance(): number;
        constructor(arg0: $Player, arg1: number, arg2: number);
    }
    export class $PlayerEvent$HarvestCheck extends $PlayerEvent {
        getLevel(): $BlockGetter;
        getPos(): $BlockPos;
        setCanHarvest(arg0: boolean): void;
        canHarvest(): boolean;
        getTargetBlock(): $BlockState;
        constructor(arg0: $Player, arg1: $BlockState_, arg2: $BlockGetter, arg3: $BlockPos_, arg4: boolean);
        get level(): $BlockGetter;
        get pos(): $BlockPos;
        get targetBlock(): $BlockState;
    }
    export class $ClientInformationUpdatedEvent extends $PlayerEvent {
        getOldInformation(): $ClientInformation;
        getUpdatedInformation(): $ClientInformation;
        constructor(arg0: $ServerPlayer, arg1: $ClientInformation_, arg2: $ClientInformation_);
        get oldInformation(): $ClientInformation;
        get updatedInformation(): $ClientInformation;
    }
    export class $PlayerInteractEvent$LeftClickEmpty extends $PlayerInteractEvent {
        constructor(arg0: $Player);
    }
    export class $PlayerInteractEvent$RightClickEmpty extends $PlayerInteractEvent {
        constructor(arg0: $Player, arg1: $InteractionHand_);
    }
    export class $PlayerContainerEvent$Open extends $PlayerContainerEvent {
        constructor(arg0: $Player, arg1: $AbstractContainerMenu);
    }
    export class $PlayerEvent$PlayerRespawnEvent extends $PlayerEvent {
        isEndConquered(): boolean;
        constructor(arg0: $Player, arg1: boolean);
        get endConquered(): boolean;
    }
    export class $UseItemOnBlockEvent$UsePhase extends $Enum<$UseItemOnBlockEvent$UsePhase> {
        static values(): $UseItemOnBlockEvent$UsePhase[];
        static valueOf(arg0: string): $UseItemOnBlockEvent$UsePhase;
        static ITEM_BEFORE_BLOCK: $UseItemOnBlockEvent$UsePhase;
        static BLOCK: $UseItemOnBlockEvent$UsePhase;
        static ITEM_AFTER_BLOCK: $UseItemOnBlockEvent$UsePhase;
    }
    /**
     * Values that may be interpreted as {@link $UseItemOnBlockEvent$UsePhase}.
     */
    export type $UseItemOnBlockEvent$UsePhase_ = "item_before_block" | "block" | "item_after_block";
    export class $AdvancementEvent extends $PlayerEvent {
        getAdvancement(): $AdvancementHolder;
        constructor(arg0: $Player, arg1: $AdvancementHolder_);
        get advancement(): $AdvancementHolder;
    }
    export class $PlayerEvent$PlayerChangedDimensionEvent extends $PlayerEvent {
        getFrom(): $ResourceKey<$Level>;
        getTo(): $ResourceKey<$Level>;
        constructor(arg0: $Player, arg1: $ResourceKey_<$Level>, arg2: $ResourceKey_<$Level>);
        get from(): $ResourceKey<$Level>;
        get to(): $ResourceKey<$Level>;
    }
}
