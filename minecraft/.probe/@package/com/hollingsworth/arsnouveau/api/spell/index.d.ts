import { $Glyph } from "@package/com/hollingsworth/arsnouveau/common/items";
import { $Codec, $MapCodec } from "@package/com/mojang/serialization";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $ConcurrentHashMap } from "@package/java/util/concurrent";
import { $Entity, $LivingEntity } from "@package/net/minecraft/world/entity";
import { $DelayedSpellEvent, $SpellCastEvent } from "@package/com/hollingsworth/arsnouveau/api/event";
import { $List, $Map_, $Set_, $List_, $Map, $Set } from "@package/java/util";
import { $TimelineMap, $TimelineMap_, $IParticleTimeline, $TimelineEntryData, $IParticleTimelineType_ } from "@package/com/hollingsworth/arsnouveau/api/particle/timelines";
import { $DocAssets$BlitInfo, $DocAssets$BlitInfo_ } from "@package/com/hollingsworth/arsnouveau/api/documentation";
import { $ConfiguredSpellSound } from "@package/com/hollingsworth/arsnouveau/api/sound";
import { $InteractionHand_ } from "@package/net/minecraft/world";
import { $Supplier_, $Supplier } from "@package/java/util/function";
import { $BlockPos_ } from "@package/net/minecraft/core";
import { $ServerLevel } from "@package/net/minecraft/server/level";
import { $RegistryFriendlyByteBuf } from "@package/net/minecraft/network";
import { $ISummon } from "@package/com/hollingsworth/arsnouveau/api/entity";
import { $IWrappedCaster } from "@package/com/hollingsworth/arsnouveau/api/spell/wrapped_caster";
import { $SpellPartConfigUtil$AugmentLimits, $SpellPartConfigUtil$ComboLimits, $SpellPartConfigUtil$AugmentCosts } from "@package/com/hollingsworth/arsnouveau/common/util";
import { $ISpellModifier } from "@package/com/hollingsworth/arsnouveau/api/item";
import { $Record, $Cloneable, $Comparable, $Object, $Iterable } from "@package/java/lang";
import { $ModConfigSpec$DoubleValue, $ModConfigSpec$Builder, $ModConfigSpec$BooleanValue, $ModConfigSpec$IntValue, $ModConfigSpec } from "@package/net/neoforged/neoforge/common";
import { $Level, $Level_ } from "@package/net/minecraft/world/level";
import { $Serializable } from "@package/java/io";
import { $Item_, $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $ParticleColor } from "@package/com/hollingsworth/arsnouveau/client/particle";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $UseOnContext } from "@package/net/minecraft/world/item/context";
import { $ParticleEmitter } from "@package/com/hollingsworth/arsnouveau/api/particle";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $HitResult, $Vec3, $EntityHitResult, $Vec3_, $BlockHitResult } from "@package/net/minecraft/world/phys";
import { $BlockEntity } from "@package/net/minecraft/world/level/block/entity";
import { $StreamCodec } from "@package/net/minecraft/network/codec";
export * as wrapped_caster from "@package/com/hollingsworth/arsnouveau/api/spell/wrapped_caster";

declare module "@package/com/hollingsworth/arsnouveau/api/spell" {
    export class $SpellTier {
        /**
         * @deprecated
         */
        static createTier(arg0: $ResourceLocation_, arg1: number): $SpellTier;
        static createTier(arg0: $ResourceLocation_, arg1: number, arg2: $Supplier_<$DocAssets$BlitInfo>): $SpellTier;
        static ONE: $SpellTier;
        static CREATIVE: $SpellTier;
        docInfo: $Supplier<$DocAssets$BlitInfo>;
        id: $ResourceLocation;
        static SPELL_TIER_MAP: $ConcurrentHashMap<number, $SpellTier>;
        static TWO: $SpellTier;
        value: number;
        static THREE: $SpellTier;
    }
    export class $SpellContext implements $Cloneable {
        clone(): $Object;
        stop(): void;
        delay(arg0: $DelayedSpellEvent): void;
        /**
         * @deprecated
         */
        getType(): $SpellContext$CasterType;
        getPreviousContext(): $SpellContext;
        setCasterTool(arg0: $ItemStack_): void;
        withParent(arg0: $SpellContext): $SpellContext;
        /**
         * @deprecated
         */
        getColors(): $ParticleColor;
        /**
         * @deprecated
         */
        setColors(arg0: $ParticleColor): void;
        setCanceled(arg0: boolean, arg1: $CancelReason_): boolean;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        rehydrate(arg0: $ServerLevel): void;
        getCancelReason(): $CancelReason;
        setCurrentIndex(arg0: number): void;
        getRemainingSpell(): $Spell;
        getSpell(): $Spell;
        getCasterTool(): $ItemStack;
        resetCastCounter(): $SpellContext;
        hasNextPart(): boolean;
        getCurrentIndex(): number;
        getUnwrappedCaster(): $LivingEntity;
        getAttachment<T extends $IContextAttachment>(arg0: $ResourceLocation_): T;
        withWrappedCaster(arg0: $IWrappedCaster): $SpellContext;
        makeChildContext(): $SpellContext;
        static fromEntity(arg0: $Spell, arg1: $LivingEntity, arg2: $ItemStack_): $SpellContext;
        withSpell(arg0: $Spell): $SpellContext;
        getParticleTimeline<T extends $IParticleTimeline<T>>(arg0: $IParticleTimelineType_<T>): T;
        getCaster(): $IWrappedCaster;
        isDelayed(): boolean;
        nextPart(): $AbstractSpellPart;
        getOrCreateAttachment<T extends $IContextAttachment>(arg0: $ResourceLocation_, arg1: T): T;
        getDelayedSpellEvent(): $DelayedSpellEvent;
        static dehydrated(arg0: $Spell): $SpellContext;
        setCaster(arg0: $LivingEntity): void;
        withColors(arg0: $ParticleColor): $SpellContext;
        castingTile: $BlockEntity;
        attachments: $Map<$ResourceLocation, $IContextAttachment>;
        static CODEC: $MapCodec<$SpellContext>;
        level: $Level;
        static STREAM: $StreamCodec<$RegistryFriendlyByteBuf, $SpellContext>;
        tag: $CompoundTag;
        constructor(arg0: $Level_, arg1: $Spell, arg2: $LivingEntity, arg3: $IWrappedCaster);
        constructor(arg0: $Level_, arg1: $Spell, arg2: $LivingEntity, arg3: $IWrappedCaster, arg4: $ItemStack_);
        get type(): $SpellContext$CasterType;
        get previousContext(): $SpellContext;
        get cancelReason(): $CancelReason;
        get remainingSpell(): $Spell;
        get spell(): $Spell;
        get unwrappedCaster(): $LivingEntity;
        get delayed(): boolean;
        get delayedSpellEvent(): $DelayedSpellEvent;
    }
    export class $AbstractAugment extends $AbstractSpellPart implements $ISpellModifier {
        applyModifiers(arg0: $SpellStats$Builder, arg1: $AbstractSpellPart, arg2: $HitResult, arg3: $Level_, arg4: $LivingEntity, arg5: $SpellContext): $SpellStats$Builder;
        /**
         * @deprecated
         */
        applyModifiers(arg0: $SpellStats$Builder, arg1: $AbstractSpellPart): $SpellStats$Builder;
        getCostForPart(arg0: $AbstractSpellPart): number;
        getCompatibleAugments(): $Set<$AbstractAugment>;
        spellSchools: $List<$SpellSchool>;
        static CODEC: $Codec<$AbstractSpellPart>;
        compatibleAugments: $Set<$AbstractAugment>;
        invalidCombinations: $SpellPartConfigUtil$ComboLimits;
        static STREAM: $StreamCodec<$RegistryFriendlyByteBuf, $AbstractSpellPart>;
        static STREAM_LIST: $StreamCodec<$RegistryFriendlyByteBuf, $List<$AbstractSpellPart>>;
        PER_SPELL_LIMIT: $ModConfigSpec$IntValue;
        augmentCosts: $SpellPartConfigUtil$AugmentCosts;
        glyphItem: $Glyph;
        STARTER_SPELL: $ModConfigSpec$BooleanValue;
        CONFIG: $ModConfigSpec;
        COST: $ModConfigSpec$IntValue;
        augmentLimits: $SpellPartConfigUtil$AugmentLimits;
        name: string;
        augmentDescriptions: $Map<$AbstractAugment, $Component>;
        ENABLED: $ModConfigSpec$BooleanValue;
        GLYPH_TIER: $ModConfigSpec$IntValue;
        constructor(arg0: string, arg1: string);
        constructor(arg0: $ResourceLocation_, arg1: string);
    }
    export class $CastResolveType {
        static SUCCESS: $CastResolveType;
        id: string;
        wasSuccess: boolean;
        static FAILURE: $CastResolveType;
        static SUCCESS_NO_EXPEND: $CastResolveType;
        constructor(arg0: string, arg1: boolean);
    }
    export class $IContextAttachment {
    }
    export interface $IContextAttachment extends $Serializable {
        id(): $ResourceLocation;
    }
    /**
     * Values that may be interpreted as {@link $IContextAttachment}.
     */
    export type $IContextAttachment_ = (() => $ResourceLocation_);
    export class $CancelReason extends $Record {
        id(): $ResourceLocation;
        static FILTER_FAILED: $CancelReason;
        static TERMINATED: $CancelReason;
        static NEW_CONTEXT: $CancelReason;
        constructor(id: $ResourceLocation_);
    }
    /**
     * Values that may be interpreted as {@link $CancelReason}.
     */
    export type $CancelReason_ = { id?: $ResourceLocation_,  } | [id?: $ResourceLocation_, ];
    export class $SpellContext$CasterType {
        static OTHER: $SpellContext$CasterType;
        static PLAYER: $SpellContext$CasterType;
        static ENTITY: $SpellContext$CasterType;
        static LIVING_ENTITY: $SpellContext$CasterType;
        static TURRET: $SpellContext$CasterType;
        id: string;
        static RUNE: $SpellContext$CasterType;
        constructor(arg0: string);
    }
    export class $SpellResolver implements $Cloneable {
        clone(): $SpellResolver;
        resume(arg0: $Level_): void;
        postEvent(): $SpellCastEvent;
        onCast(arg0: $ItemStack_, arg1: $Level_): boolean;
        hasFocus(arg0: $Item_): boolean;
        hasFocus(arg0: $ItemStack_): boolean;
        getResolveCost(): number;
        getCastStats(): $SpellStats;
        onResolveEffect(arg0: $Level_, arg1: $HitResult): void;
        onCastOnBlock(arg0: $UseOnContext): boolean;
        onCastOnBlock(arg0: $BlockHitResult): boolean;
        onCastOnEntity(arg0: $ItemStack_, arg1: $Entity, arg2: $InteractionHand_): boolean;
        getNewResolver(arg0: $SpellContext): $SpellResolver;
        expendMana(): void;
        withSilent(arg0: boolean): $SpellResolver;
        canCast(arg0: $LivingEntity): boolean;
        static rehydratedFromTag(arg0: $CompoundTag_, arg1: $ServerLevel): $SpellResolver;
        getExpendedCost(): number;
        castType: $AbstractCastMethod;
        spell: $Spell;
        silent: boolean;
        static CODEC: $MapCodec<$SpellResolver>;
        spellContext: $SpellContext;
        static STREAM: $StreamCodec<$RegistryFriendlyByteBuf, $SpellResolver>;
        hitResult: $HitResult;
        previousResolver: $SpellResolver;
        constructor(arg0: $SpellContext);
        get resolveCost(): number;
        get castStats(): $SpellStats;
        get expendedCost(): number;
    }
    export class $Spell {
        name(): string;
        size(): number;
        get(arg0: number): $AbstractSpellPart;
        indexOf(arg0: $AbstractSpellPart): number;
        isEmpty(): boolean;
        add(...arg0: $AbstractSpellPart[]): $Spell;
        add(arg0: $AbstractSpellPart): $Spell;
        add(arg0: $AbstractSpellPart, arg1: number): $Spell;
        /**
         * @deprecated
         */
        color(): $ParticleColor;
        recipe(): $Iterable<$AbstractSpellPart>;
        getDisplayString(): string;
        isValid(): boolean;
        static fromJson(arg0: string): $Spell;
        toJson(): string;
        withName(arg0: string): $Spell;
        mutable(): $Spell$Mutable;
        /**
         * @deprecated
         */
        sound(): $ConfiguredSpellSound;
        withColor(arg0: $ParticleColor): $Spell;
        getCost(): number;
        particleTimeline(): $TimelineMap;
        withSound(arg0: $ConfiguredSpellSound): $Spell;
        serializeRecipe(): $List<$ResourceLocation>;
        setRecipe(arg0: $List_<$AbstractSpellPart>): $Spell;
        unsafeList(): $List<$AbstractSpellPart>;
        getBuffsAtIndex(arg0: number, arg1: $LivingEntity, arg2: $AbstractAugment): number;
        static fromBinaryBase64(arg0: string): $Spell;
        toBinaryBase64(): string;
        withTimeline(arg0: $TimelineMap_): $Spell;
        getAugments(arg0: number, arg1: $LivingEntity): $List<$AbstractAugment>;
        getCastMethod(): $AbstractCastMethod;
        getInstanceCount(arg0: $AbstractSpellPart): number;
        static CODEC: $MapCodec<$Spell>;
        static STREAM: $StreamCodec<$RegistryFriendlyByteBuf, $Spell>;
        constructor(arg0: $List_<$AbstractSpellPart>);
        /**
         * @deprecated
         */
        constructor(arg0: string, arg1: $ParticleColor, arg2: $ConfiguredSpellSound, arg3: $List_<$AbstractSpellPart>);
        constructor(arg0: string, arg1: $ParticleColor, arg2: $ConfiguredSpellSound, arg3: $List_<$AbstractSpellPart>, arg4: $TimelineMap_);
        constructor(arg0: string, arg1: $ParticleColor, arg2: $ConfiguredSpellSound, arg3: $List_<$AbstractSpellPart>, arg4: ($TimelineMap_) | undefined);
        constructor();
        constructor(...arg0: $AbstractSpellPart[]);
        constructor(arg0: $List_<$AbstractSpellPart>, arg1: string);
        get empty(): boolean;
        get displayString(): string;
        get valid(): boolean;
        get cost(): number;
        get castMethod(): $AbstractCastMethod;
    }
    export class $SpellStats {
        getDamageModifier(): number;
        addTooltip(arg0: $List_<$Component_>): $List<$Component>;
        isSensitive(): boolean;
        hasBuff(arg0: $AbstractAugment): boolean;
        setAugments(arg0: $List_<$AbstractAugment>): void;
        getDurationMultiplier(): number;
        getBuffCount(arg0: $AbstractAugment): number;
        getAccMultiplier(): number;
        getDurationInTicks(): number;
        setAmpMultiplier(arg0: number): void;
        getAmpMultiplier(): number;
        getAoeMultiplier(): number;
        isRandomized(): boolean;
        setDamageModifier(arg0: number): void;
        getAugments(): $List<$AbstractAugment>;
        setDurationMultiplier(arg0: number): void;
        setModifierItems(arg0: $List_<$ItemStack_>): void;
        setAccMultiplier(arg0: number): void;
        getModifierItems(): $List<$ItemStack>;
        get sensitive(): boolean;
        get durationInTicks(): number;
        get aoeMultiplier(): number;
        get randomized(): boolean;
    }
    export class $SpellSchool {
        getId(): string;
        getIcon(): $DocAssets$BlitInfo;
        getSubSchools(): $Set<$SpellSchool>;
        getSpellParts(): $Set<$AbstractSpellPart>;
        getTexturePath(): $ResourceLocation;
        getTextComponent(): $Component;
        isPartOfSchool(arg0: $AbstractSpellPart): boolean;
        setSubSchools(arg0: $Set_<$SpellSchool>): void;
        withSubSchool(arg0: $SpellSchool): $SpellSchool;
        setSpellParts(arg0: $Set_<$AbstractSpellPart>): void;
        addSpellPart(arg0: $AbstractSpellPart): boolean;
        constructor(arg0: string);
        constructor(arg0: string, arg1: $DocAssets$BlitInfo_);
        get id(): string;
        get icon(): $DocAssets$BlitInfo;
        get texturePath(): $ResourceLocation;
        get textComponent(): $Component;
    }
    export class $Spell$Mutable {
        add(...arg0: $AbstractSpellPart[]): $Spell$Mutable;
        add(arg0: number, arg1: $AbstractSpellPart): $Spell$Mutable;
        add(arg0: $AbstractSpellPart): $Spell$Mutable;
        immutable(): $Spell;
        setRecipe(arg0: $List_<$AbstractSpellPart>): $Spell$Mutable;
        color: $ParticleColor;
        particleTimeline: $TimelineMap;
        sound: $ConfiguredSpellSound;
        recipe: $List<$AbstractSpellPart>;
        name: string;
        constructor(arg0: $List_<$AbstractSpellPart>, arg1: string, arg2: $ParticleColor, arg3: $ConfiguredSpellSound, arg4: $TimelineMap_);
        constructor(arg0: $List_<$AbstractSpellPart>, arg1: string, arg2: $ParticleColor, arg3: $ConfiguredSpellSound);
    }
    export class $AbstractSpellPart implements $Comparable<$AbstractSpellPart> {
        getName(): string;
        compareTo(arg0: $AbstractSpellPart): number;
        isEnabled(): boolean;
        getTypeName(): $Component;
        getLocaleName(): string;
        getRegistryName(): $ResourceLocation;
        buildConfig(arg0: $ModConfigSpec$Builder): void;
        getBookDescription(): string;
        contextCanceled(arg0: $SpellContext): boolean;
        getLocalizationKey(): string;
        getAugmentLangKey(arg0: $AbstractAugment): $Component;
        getTypeIcon(): $DocAssets$BlitInfo;
        defaultTier(): $SpellTier;
        getAugmentLimit(arg0: $ResourceLocation_): number;
        onContextCanceled(arg0: $SpellContext): void;
        getConfigTier(): $SpellTier;
        getBookDescLang(): $Component;
        getTypeIndex(): number;
        getCastingCost(): number;
        shouldShowInUnlock(): boolean;
        addAugmentDescriptions(arg0: $Map_<$AbstractAugment, string>): void;
        shouldShowInSpellBook(): boolean;
        createStaticEmitter(arg0: $TimelineEntryData, arg1: $Vec3_): $ParticleEmitter;
        defaultedStarterGlyph(): boolean;
        getGlyph(): $Glyph;
        spellSchools: $List<$SpellSchool>;
        static CODEC: $Codec<$AbstractSpellPart>;
        compatibleAugments: $Set<$AbstractAugment>;
        invalidCombinations: $SpellPartConfigUtil$ComboLimits;
        static STREAM: $StreamCodec<$RegistryFriendlyByteBuf, $AbstractSpellPart>;
        static STREAM_LIST: $StreamCodec<$RegistryFriendlyByteBuf, $List<$AbstractSpellPart>>;
        PER_SPELL_LIMIT: $ModConfigSpec$IntValue;
        augmentCosts: $SpellPartConfigUtil$AugmentCosts;
        glyphItem: $Glyph;
        STARTER_SPELL: $ModConfigSpec$BooleanValue;
        CONFIG: $ModConfigSpec;
        COST: $ModConfigSpec$IntValue;
        augmentLimits: $SpellPartConfigUtil$AugmentLimits;
        name: string;
        augmentDescriptions: $Map<$AbstractAugment, $Component>;
        ENABLED: $ModConfigSpec$BooleanValue;
        GLYPH_TIER: $ModConfigSpec$IntValue;
        constructor(arg0: string, arg1: string);
        constructor(arg0: $ResourceLocation_, arg1: string);
        get enabled(): boolean;
        get typeName(): $Component;
        get localeName(): string;
        get registryName(): $ResourceLocation;
        get bookDescription(): string;
        get localizationKey(): string;
        get typeIcon(): $DocAssets$BlitInfo;
        get configTier(): $SpellTier;
        get bookDescLang(): $Component;
        get typeIndex(): number;
        get castingCost(): number;
        get glyph(): $Glyph;
    }
    export class $AbstractEffect extends $AbstractSpellPart {
        applyEnchantments(arg0: $Level_, arg1: $SpellStats, arg2: $ItemStack_): void;
        canSummon(arg0: $LivingEntity): boolean;
        getPlayer(arg0: $LivingEntity, arg1: $ServerLevel): $Player;
        onResolve(arg0: $HitResult, arg1: $Level_, arg2: $LivingEntity, arg3: $SpellStats, arg4: $SpellContext, arg5: $SpellResolver): void;
        addExtendTimeConfig(arg0: $ModConfigSpec$Builder, arg1: number): void;
        getBaseHarvestLevel(arg0: $SpellStats): number;
        addDurationDownConfig(arg0: $ModConfigSpec$Builder, arg1: number): void;
        canBlockBeHarvested(arg0: $SpellStats, arg1: $Level_, arg2: $BlockPos_): boolean;
        applySummoningSickness(arg0: $LivingEntity, arg1: number): void;
        addDefaultPotionConfig(arg0: $ModConfigSpec$Builder): void;
        summonLivingEntity(arg0: $HitResult, arg1: $Level_, arg2: $LivingEntity, arg3: $SpellStats, arg4: $SpellContext, arg5: $SpellResolver, arg6: $ISummon): void;
        addGenericInt(arg0: $ModConfigSpec$Builder, arg1: number, arg2: string, arg3: string): void;
        addDamageConfig(arg0: $ModConfigSpec$Builder, arg1: number): void;
        isRealPlayer(arg0: $Entity): boolean;
        addAmpConfig(arg0: $ModConfigSpec$Builder, arg1: number): void;
        addPotionConfig(arg0: $ModConfigSpec$Builder, arg1: number): void;
        addGenericDouble(arg0: $ModConfigSpec$Builder, arg1: number, arg2: string, arg3: string): void;
        isNotFakePlayer(arg0: $Entity): boolean;
        addRandomizeConfig(arg0: $ModConfigSpec$Builder, arg1: number): void;
        onResolveBlock(arg0: $BlockHitResult, arg1: $Level_, arg2: $LivingEntity, arg3: $SpellStats, arg4: $SpellContext, arg5: $SpellResolver): void;
        onResolveEntity(arg0: $EntityHitResult, arg1: $Level_, arg2: $LivingEntity, arg3: $SpellStats, arg4: $SpellContext, arg5: $SpellResolver): void;
        safelyGetHitPos(arg0: $HitResult): $Vec3;
        DURATION_DOWN_TIME: $ModConfigSpec$IntValue;
        spellSchools: $List<$SpellSchool>;
        invalidCombinations: $SpellPartConfigUtil$ComboLimits;
        EXTEND_TIME: $ModConfigSpec$IntValue;
        PER_SPELL_LIMIT: $ModConfigSpec$IntValue;
        glyphItem: $Glyph;
        CONFIG: $ModConfigSpec;
        GENERIC_DOUBLE: $ModConfigSpec$DoubleValue;
        COST: $ModConfigSpec$IntValue;
        RANDOMIZE_CHANCE: $ModConfigSpec$DoubleValue;
        augmentLimits: $SpellPartConfigUtil$AugmentLimits;
        augmentDescriptions: $Map<$AbstractAugment, $Component>;
        GLYPH_TIER: $ModConfigSpec$IntValue;
        static CODEC: $Codec<$AbstractSpellPart>;
        compatibleAugments: $Set<$AbstractAugment>;
        static STREAM: $StreamCodec<$RegistryFriendlyByteBuf, $AbstractSpellPart>;
        static STREAM_LIST: $StreamCodec<$RegistryFriendlyByteBuf, $List<$AbstractSpellPart>>;
        augmentCosts: $SpellPartConfigUtil$AugmentCosts;
        STARTER_SPELL: $ModConfigSpec$BooleanValue;
        POTION_TIME: $ModConfigSpec$IntValue;
        DAMAGE: $ModConfigSpec$DoubleValue;
        AMP_VALUE: $ModConfigSpec$DoubleValue;
        GENERIC_INT: $ModConfigSpec$IntValue;
        name: string;
        ENABLED: $ModConfigSpec$BooleanValue;
        constructor(arg0: string, arg1: string);
        constructor(arg0: $ResourceLocation_, arg1: string);
    }
    export class $SpellStats$Builder {
        build(): $SpellStats;
        build(arg0: $AbstractSpellPart, arg1: $HitResult, arg2: $Level_, arg3: $LivingEntity, arg4: $SpellContext): $SpellStats;
        setAmplification(arg0: number): $SpellStats$Builder;
        addItem(arg0: $ItemStack_): $SpellStats$Builder;
        setItems(arg0: $List_<$ItemStack_>): $SpellStats$Builder;
        addAOE(arg0: number): $SpellStats$Builder;
        addItemsFromEntity(arg0: $LivingEntity): $SpellStats$Builder;
        setAugments(arg0: $List_<$AbstractAugment>): $SpellStats$Builder;
        addAccelerationModifier(arg0: number): $SpellStats$Builder;
        addDurationModifier(arg0: number): $SpellStats$Builder;
        setSensitive(): $SpellStats$Builder;
        addAmplification(arg0: number): $SpellStats$Builder;
        setDamageModifier(arg0: number): $SpellStats$Builder;
        randomize(): $SpellStats$Builder;
        /**
         * @deprecated
         */
        setDurationModifier(arg0: number): $SpellStats$Builder;
        setAccelerationModifier(arg0: number): $SpellStats$Builder;
        setAOE(arg0: number): $SpellStats$Builder;
        addAugment(arg0: $AbstractAugment): $SpellStats$Builder;
        addDamageModifier(arg0: number): $SpellStats$Builder;
        constructor();
        set amplification(value: number);
        set items(value: $List_<$ItemStack_>);
        set augments(value: $List_<$AbstractAugment>);
        set damageModifier(value: number);
        set durationModifier(value: number);
        set accelerationModifier(value: number);
        set AOE(value: number);
    }
    export class $AbstractCastMethod extends $AbstractSpellPart {
        onCast(arg0: $ItemStack_, arg1: $LivingEntity, arg2: $Level_, arg3: $SpellStats, arg4: $SpellContext, arg5: $SpellResolver): $CastResolveType;
        onCastOnBlock(arg0: $BlockHitResult, arg1: $LivingEntity, arg2: $SpellStats, arg3: $SpellContext, arg4: $SpellResolver): $CastResolveType;
        onCastOnBlock(arg0: $UseOnContext, arg1: $SpellStats, arg2: $SpellContext, arg3: $SpellResolver): $CastResolveType;
        onCastOnEntity(arg0: $ItemStack_, arg1: $LivingEntity, arg2: $Entity, arg3: $InteractionHand_, arg4: $SpellStats, arg5: $SpellContext, arg6: $SpellResolver): $CastResolveType;
        spellSchools: $List<$SpellSchool>;
        static CODEC: $Codec<$AbstractSpellPart>;
        compatibleAugments: $Set<$AbstractAugment>;
        invalidCombinations: $SpellPartConfigUtil$ComboLimits;
        static STREAM: $StreamCodec<$RegistryFriendlyByteBuf, $AbstractSpellPart>;
        static STREAM_LIST: $StreamCodec<$RegistryFriendlyByteBuf, $List<$AbstractSpellPart>>;
        PER_SPELL_LIMIT: $ModConfigSpec$IntValue;
        augmentCosts: $SpellPartConfigUtil$AugmentCosts;
        glyphItem: $Glyph;
        STARTER_SPELL: $ModConfigSpec$BooleanValue;
        CONFIG: $ModConfigSpec;
        COST: $ModConfigSpec$IntValue;
        augmentLimits: $SpellPartConfigUtil$AugmentLimits;
        name: string;
        augmentDescriptions: $Map<$AbstractAugment, $Component>;
        ENABLED: $ModConfigSpec$BooleanValue;
        GLYPH_TIER: $ModConfigSpec$IntValue;
        constructor(arg0: string, arg1: string);
        constructor(arg0: $ResourceLocation_, arg1: string);
    }
}
