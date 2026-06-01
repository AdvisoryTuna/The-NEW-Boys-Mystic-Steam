import { $ListTag, $CompoundTag, $ListTag_, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $CastSource, $ICastData, $CastSource_, $AbstractSpell_, $ICastDataSerializable } from "@package/io/redspace/ironsspellbooks/api/spells";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $SpinAttackType, $SpinAttackType_ } from "@package/io/redspace/ironsspellbooks/player";
import { $UUID, $List, $Map_, $Map } from "@package/java/util";
import { $MagicData } from "@package/io/redspace/ironsspellbooks/api/magic";
import { $SpellSelection } from "@package/io/redspace/ironsspellbooks/gui/overlays";
import { $INBTSerializable } from "@package/net/neoforged/neoforge/common/util";
import { $HolderLookup$Provider } from "@package/net/minecraft/core";
import { $ServerPlayer, $ServerLevel } from "@package/net/minecraft/server/level";
import { $ISerializable } from "@package/io/redspace/ironsspellbooks/api/network";
import { $FriendlyByteBuf } from "@package/net/minecraft/network";
import { $Enum } from "@package/java/lang";
import { $Vec3 } from "@package/net/minecraft/world/phys";

declare module "@package/io/redspace/ironsspellbooks/capabilities/magic" {
    export class $SyncedSpellData {
        static write(arg0: $FriendlyByteBuf, arg1: $SyncedSpellData): void;
        static read(arg0: $FriendlyByteBuf): $SyncedSpellData;
        getPersistentData(arg0: $ServerPlayer): $SyncedSpellData;
        learnSpell(arg0: $AbstractSpell_, arg1: boolean): void;
        learnSpell(arg0: $AbstractSpell_): void;
        doSync(): void;
        setHeartstopAccumulatedDamage(arg0: number): void;
        getHeartstopAccumulatedDamage(): number;
        getCastingSpellLevel(): number;
        saveNBTData(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        loadNBTData(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        getCastingSpellId(): string;
        setSpinAttackType(arg0: $SpinAttackType_): void;
        getEvasionHitsRemaining(): number;
        getCastingEquipmentSlot(): string;
        setEvasionHitsRemaining(arg0: number): void;
        isCasting(): boolean;
        syncToPlayer(arg0: $ServerPlayer): void;
        subtractEvasionHit(): void;
        setIsCasting(arg0: boolean, arg1: string, arg2: number, arg3: string): void;
        forgetAllSpells(): void;
        setSpellSelection(arg0: $SpellSelection): void;
        getSpinAttackType(): $SpinAttackType;
        addHeartstopDamage(arg0: number): void;
        isSpellLearned(arg0: $AbstractSpell_): boolean;
        getSpellSelection(): $SpellSelection;
        getServerPlayerId(): number;
        constructor(arg0: $LivingEntity);
        constructor(arg0: number);
        get castingSpellLevel(): number;
        get castingSpellId(): string;
        get castingEquipmentSlot(): string;
        get casting(): boolean;
        get serverPlayerId(): number;
    }
    export class $PlayerRecasts {
        removeAll(arg0: $RecastResult_): void;
        tick(arg0: number): void;
        getRemainingRecastsForSpell(arg0: $AbstractSpell_): number;
        getRemainingRecastsForSpell(arg0: string): number;
        saveNBTData(arg0: $HolderLookup$Provider): $ListTag;
        loadNBTData(arg0: $ListTag_, arg1: $HolderLookup$Provider): void;
        decrementRecastCount(arg0: string): void;
        decrementRecastCount(arg0: $AbstractSpell_): void;
        syncToPlayer(arg0: $RecastInstance): void;
        hasRecastsActive(): boolean;
        hasRecastForSpell(arg0: string): boolean;
        hasRecastForSpell(arg0: $AbstractSpell_): boolean;
        syncAllToPlayer(): void;
        addRecast(arg0: $RecastInstance, arg1: $MagicData): boolean;
        getRecastInstance(arg0: string): $RecastInstance;
        removeRecast(arg0: string): void;
        removeRecast(arg0: $RecastInstance, arg1: $RecastResult_): void;
        tickRecasts(): void;
        getActiveRecasts(): $List<$RecastInstance>;
        forceAddRecast(arg0: $RecastInstance): void;
        getAllRecasts(): $List<$RecastInstance>;
        syncRemoveToPlayer(arg0: string): void;
        isRecastActive(arg0: $RecastInstance): boolean;
        constructor(arg0: $Map_<string, $RecastInstance>);
        constructor(arg0: $ServerPlayer);
        constructor();
        get activeRecasts(): $List<$RecastInstance>;
        get allRecasts(): $List<$RecastInstance>;
    }
    export class $RecastResult extends $Enum<$RecastResult> {
        static values(): $RecastResult[];
        static valueOf(arg0: string): $RecastResult;
        isSuccess(): boolean;
        isFailure(): boolean;
        static USER_CANCEL: $RecastResult;
        static DEATH: $RecastResult;
        static COMMAND: $RecastResult;
        static TIMEOUT: $RecastResult;
        static COUNTERSPELL: $RecastResult;
        static USED_ALL_RECASTS: $RecastResult;
        get success(): boolean;
        get failure(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $RecastResult}.
     */
    export type $RecastResult_ = "timeout" | "counterspell" | "death" | "used_all_recasts" | "command" | "user_cancel";
    export class $PlayerCooldowns {
        addCooldown(arg0: $AbstractSpell_, arg1: number): void;
        addCooldown(arg0: $AbstractSpell_, arg1: number, arg2: number): void;
        addCooldown(arg0: string, arg1: number): void;
        addCooldown(arg0: string, arg1: number, arg2: number): void;
        tick(arg0: number): void;
        saveNBTData(): $ListTag;
        loadNBTData(arg0: $ListTag_): void;
        getCooldownPercent(arg0: $AbstractSpell_): number;
        isOnCooldown(arg0: $AbstractSpell_): boolean;
        removeCooldown(arg0: string): boolean;
        decrementCooldown(arg0: $CooldownInstance, arg1: number): boolean;
        syncToPlayer(arg0: $ServerPlayer): void;
        clearCooldowns(): void;
        hasCooldownsActive(): boolean;
        getSpellCooldowns(): $Map<string, $CooldownInstance>;
        setTickBuffer(arg0: number): void;
        static SPELL_ID: string;
        static COOLDOWN_REMAINING: string;
        static SPELL_COOLDOWN: string;
        constructor();
        get spellCooldowns(): $Map<string, $CooldownInstance>;
        set tickBuffer(value: number);
    }
    export class $CooldownInstance {
        decrement(): void;
        getCooldownPercent(): number;
        getSpellCooldown(): number;
        getCooldownRemaining(): number;
        decrementBy(arg0: number): void;
        constructor(arg0: number);
        constructor(arg0: number, arg1: number);
        get cooldownPercent(): number;
        get spellCooldown(): number;
        get cooldownRemaining(): number;
    }
    export class $RecastInstance implements $ISerializable, $INBTSerializable<$CompoundTag> {
        deserializeNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        getSpellLevel(): number;
        getCastSource(): $CastSource;
        getSpellId(): string;
        writeToBuffer(arg0: $FriendlyByteBuf): void;
        readFromBuffer(arg0: $FriendlyByteBuf): void;
        getRemainingRecasts(): number;
        getCastData(): $ICastDataSerializable;
        getTotalRecasts(): number;
        getTicksRemaining(): number;
        getTicksToLive(): number;
        constructor();
        constructor(arg0: string, arg1: number, arg2: number, arg3: number, arg4: $CastSource_, arg5: $ICastDataSerializable);
        get spellLevel(): number;
        get castSource(): $CastSource;
        get spellId(): string;
        get remainingRecasts(): number;
        get castData(): $ICastDataSerializable;
        get totalRecasts(): number;
        get ticksRemaining(): number;
        get ticksToLive(): number;
    }
    export class $TargetEntityCastData implements $ICastData {
        reset(): void;
        getTarget(arg0: $ServerLevel): $LivingEntity;
        getTargetPosition(arg0: $ServerLevel): $Vec3;
        getTargetUUID(): $UUID;
        constructor(arg0: $LivingEntity);
        get targetUUID(): $UUID;
    }
}
