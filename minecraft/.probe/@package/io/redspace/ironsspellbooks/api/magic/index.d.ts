import { $HolderLookup$Provider } from "@package/net/minecraft/core";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $ItemStack, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $CastSource, $ICastData, $ICastData_, $CastType, $SpellData, $CastSource_, $AbstractSpell_ } from "@package/io/redspace/ironsspellbooks/api/spells";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $List } from "@package/java/util";
import { $SyncedSpellData, $PlayerCooldowns, $PlayerRecasts } from "@package/io/redspace/ironsspellbooks/capabilities/magic";
import { $PlayerEvent } from "@package/net/neoforged/neoforge/event/entity/player";
import { $SpellSelection } from "@package/io/redspace/ironsspellbooks/gui/overlays";

declare module "@package/io/redspace/ironsspellbooks/api/magic" {
    export class $MagicData {
        markPoisoned(): void;
        static getPlayerMagicData(arg0: $LivingEntity): $MagicData;
        getCastSource(): $CastSource;
        getMana(): number;
        setMana(arg0: number): void;
        setAdditionalCastData(arg0: $ICastData_): void;
        getCastingSpellLevel(): number;
        getCastDurationRemaining(): number;
        saveNBTData(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        setSyncedData(arg0: $SyncedSpellData): void;
        getSyncedData(): $SyncedSpellData;
        loadNBTData(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        resetCastingState(): void;
        getCastingSpell(): $SpellData;
        handleCastDuration(): void;
        getCastingSpellId(): string;
        initiateCast(arg0: $AbstractSpell_, arg1: number, arg2: number, arg3: $CastSource_, arg4: string): void;
        addMana(arg0: number): void;
        getCastType(): $CastType;
        getPlayerCastingItem(): $ItemStack;
        resetAdditionalCastData(): void;
        setPlayerCastingItem(arg0: $ItemStack_): void;
        getCastingEquipmentSlot(): string;
        getCastCompletionPercent(): number;
        getAdditionalCastData(): $ICastData;
        isCasting(): boolean;
        setServerPlayer(arg0: $ServerPlayer): void;
        getCastDuration(): number;
        setPlayerRecasts(arg0: $PlayerRecasts): void;
        getPlayerCooldowns(): $PlayerCooldowns;
        popMarkedPoison(): boolean;
        getPlayerRecasts(): $PlayerRecasts;
        static MANA: string;
        static COOLDOWNS: string;
        static RECASTS: string;
        constructor(arg0: $ServerPlayer);
        constructor();
        constructor(arg0: boolean);
        get castSource(): $CastSource;
        get castingSpellLevel(): number;
        get castDurationRemaining(): number;
        get castingSpell(): $SpellData;
        get castingSpellId(): string;
        get castType(): $CastType;
        get castingEquipmentSlot(): string;
        get castCompletionPercent(): number;
        get casting(): boolean;
        set serverPlayer(value: $ServerPlayer);
        get castDuration(): number;
        get playerCooldowns(): $PlayerCooldowns;
    }
    export class $SpellSelectionManager$SpellSelectionEvent extends $PlayerEvent {
        getManager(): $SpellSelectionManager;
        addSelectionOption(arg0: $SpellData, arg1: string, arg2: number): void;
        addSelectionOption(arg0: $SpellData, arg1: string, arg2: number, arg3: number): void;
        constructor(arg0: $Player, arg1: $SpellSelectionManager);
        get manager(): $SpellSelectionManager;
    }
    export class $SpellSelectionManager$SelectionOption {
        getCastSource(): $CastSource;
        globalIndex: number;
        spellData: $SpellData;
        slot: string;
        slotIndex: number;
        constructor(arg0: $SpellData, arg1: string, arg2: number, arg3: number);
        get castSource(): $CastSource;
    }
    export class $SpellSelectionManager {
        getSpellData(arg0: number): $SpellData;
        getSelection(): $SpellSelectionManager$SelectionOption;
        getSelectedSpellData(): $SpellData;
        getSpellsForSlot(arg0: string): $List<$SpellSelectionManager$SelectionOption>;
        getSpellSlot(arg0: number): $SpellSelectionManager$SelectionOption;
        getSelectionIndex(): number;
        getAllSpells(): $List<$SpellSelectionManager$SelectionOption>;
        makeSelection(arg0: number): void;
        getSpellCount(): number;
        getGlobalSelectionIndex(): number;
        getCurrentSelection(): $SpellSelection;
        getSpellForSlot(arg0: string, arg1: number): $SpellData;
        static OFFHAND: string;
        static MAINHAND: string;
        constructor(arg0: $Player);
        get selection(): $SpellSelectionManager$SelectionOption;
        get selectedSpellData(): $SpellData;
        get selectionIndex(): number;
        get allSpells(): $List<$SpellSelectionManager$SelectionOption>;
        get spellCount(): number;
        get globalSelectionIndex(): number;
        get currentSelection(): $SpellSelection;
    }
}
