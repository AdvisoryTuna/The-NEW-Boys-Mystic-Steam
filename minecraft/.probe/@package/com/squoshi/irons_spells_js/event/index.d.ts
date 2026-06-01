import { $Level } from "@package/net/minecraft/world/level";
import { $RegistryAccess } from "@package/net/minecraft/core";
import { $Event, $ICancellableEvent } from "@package/net/neoforged/bus/api";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $SchoolType_, $CastSource, $SchoolType, $SpellData, $CastSource_, $AbstractSpell, $AbstractSpell_ } from "@package/io/redspace/ironsspellbooks/api/spells";
import { $LivingEntity, $Entity } from "@package/net/minecraft/world/entity";
import { $ChangeManaEvent, $SpellOnCastEvent } from "@package/io/redspace/ironsspellbooks/api/events";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $Object } from "@package/java/lang";
import { $KubePlayerEvent } from "@package/dev/latvian/mods/kubejs/player";
import { $SpellSelectionManager$SpellSelectionEvent, $SpellSelectionManager, $MagicData } from "@package/io/redspace/ironsspellbooks/api/magic";
import { $KubeEntityEvent } from "@package/dev/latvian/mods/kubejs/entity";

declare module "@package/com/squoshi/irons_spells_js/event" {
    export class $SpellSelectionEventJS implements $KubePlayerEvent {
        getManager(): $SpellSelectionManager;
        /**
         * Adds spell option to the end of a player's spell bar.
         */
        addSelectionOption(arg0: $SpellData, arg1: string, arg2: number): void;
        /**
         * Adds spell option to the end of a player's spell bar.
         */
        addSelectionOption(arg0: $SpellData, arg1: string, arg2: number, arg3: number): void;
        getPlayer(): $Player;
        getLevel(): $Level;
        getServer(): $MinecraftServer;
        getRegistries(): $RegistryAccess;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(): $Object;
        /**
         * Cancels the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(value: $Object): $Object;
        /**
         * Cancels the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(): $Object;
        getEntity(): $LivingEntity;
        constructor(arg0: $SpellSelectionManager$SpellSelectionEvent);
        get manager(): $SpellSelectionManager;
        get player(): $Player;
        get level(): $Level;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
        get entity(): $LivingEntity;
    }
    export class $SpellPreCastEventJS extends $Event implements $KubeEntityEvent, $ICancellableEvent {
        /**
         * Returns the new spell level of the spell that was cast.
         */
        getSpellLevel(): number;
        /**
         * Returns the cast source.
         */
        getCastSource(): $CastSource;
        /**
         * Returns the school type of the spell that was cast.
         */
        getSchoolType(): $SchoolType;
        /**
         * Returns the spell ID of the spell that was cast.
         */
        getSpellId(): string;
        getLevel(): $Level;
        getPlayer(): $Player;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        getServer(): $MinecraftServer;
        getRegistries(): $RegistryAccess;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(): $Object;
        /**
         * Cancels the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(value: $Object): $Object;
        /**
         * Cancels the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(): $Object;
        getEntity(): $Entity;
        constructor(arg0: $LivingEntity, arg1: string, arg2: number, arg3: $SchoolType_, arg4: $CastSource_);
        get spellLevel(): number;
        get castSource(): $CastSource;
        get schoolType(): $SchoolType;
        get spellId(): string;
        get level(): $Level;
        get player(): $Player;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
        get entity(): $Entity;
    }
    export class $SpellPostCastEventJS implements $KubeEntityEvent {
        getEntity(): $Entity;
        getLevel(): $Level;
        getSpellLevel(): number;
        getMagicData(): $MagicData;
        getSpell(): $AbstractSpell;
        getPlayer(): $Player;
        getServer(): $MinecraftServer;
        getRegistries(): $RegistryAccess;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(): $Object;
        /**
         * Cancels the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(value: $Object): $Object;
        /**
         * Cancels the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(): $Object;
        constructor(arg0: $LivingEntity, arg1: $AbstractSpell_, arg2: number, arg3: $MagicData);
        get entity(): $Entity;
        get level(): $Level;
        get spellLevel(): number;
        get magicData(): $MagicData;
        get spell(): $AbstractSpell;
        get player(): $Player;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
    }
    export class $ChangeManaEventJS implements $KubePlayerEvent {
        /**
         * Returns the float mana value that the value changed to after it was changed.
         */
        getNewMana(): number;
        /**
         * Returns the float mana value that the value was before it was changed.
         */
        getOldMana(): number;
        /**
         * Changes the value that the mana will change to during the event.
         */
        setNewMana(arg0: number): void;
        /**
         * Returns the player's current MagicData.
         */
        getMagicData(): $MagicData;
        getPlayer(): $Player;
        getLevel(): $Level;
        getServer(): $MinecraftServer;
        getRegistries(): $RegistryAccess;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(): $Object;
        /**
         * Cancels the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(value: $Object): $Object;
        /**
         * Cancels the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(): $Object;
        getEntity(): $LivingEntity;
        constructor(arg0: $ChangeManaEvent);
        get oldMana(): number;
        get magicData(): $MagicData;
        get player(): $Player;
        get level(): $Level;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
        get entity(): $LivingEntity;
    }
    export class $SpellOnCastEventJS implements $KubePlayerEvent {
        /**
         * Returns the new spell level of the spell that was cast.
         */
        getSpellLevel(): number;
        /**
         * Returns the cast source.
         */
        getCastSource(): $CastSource;
        /**
         * Returns the school type of the spell that was cast.
         */
        getSchoolType(): $SchoolType;
        /**
         * Returns the original spell level of the spell that was cast.
         */
        getOriginalSpellLevel(): number;
        /**
         * Returns the original mana cost.
         */
        getOriginalManaCost(): number;
        /**
         * Sets the new spell level of the spell that was cast.
         */
        setSpellLevel(arg0: number): void;
        /**
         * Returns the new mana cost.
         */
        getManaCost(): number;
        /**
         * Sets the new mana cost.
         */
        setManaCost(arg0: number): void;
        /**
         * Returns the spell ID of the spell that was cast.
         */
        getSpellId(): string;
        getPlayer(): $Player;
        getLevel(): $Level;
        getServer(): $MinecraftServer;
        getRegistries(): $RegistryAccess;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(): $Object;
        /**
         * Cancels the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(value: $Object): $Object;
        /**
         * Cancels the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(): $Object;
        getEntity(): $LivingEntity;
        constructor(arg0: $SpellOnCastEvent);
        get castSource(): $CastSource;
        get schoolType(): $SchoolType;
        get originalSpellLevel(): number;
        get originalManaCost(): number;
        get spellId(): string;
        get player(): $Player;
        get level(): $Level;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
        get entity(): $LivingEntity;
    }
}
