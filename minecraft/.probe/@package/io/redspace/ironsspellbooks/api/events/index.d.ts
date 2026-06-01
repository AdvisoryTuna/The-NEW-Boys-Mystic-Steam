import { $Event, $ICancellableEvent } from "@package/net/neoforged/bus/api";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $SchoolType_, $CastSource, $SchoolType, $CastSource_, $SpellData, $AbstractSpell, $AbstractSpell_ } from "@package/io/redspace/ironsspellbooks/api/spells";
import { $LivingEntity, $Entity } from "@package/net/minecraft/world/entity";
import { $EntityTeleportEvent } from "@package/net/neoforged/neoforge/event/entity";
import { $SpellDamageSource } from "@package/io/redspace/ironsspellbooks/damage";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $LivingEvent } from "@package/net/neoforged/neoforge/event/entity/living";
import { $MagicData } from "@package/io/redspace/ironsspellbooks/api/magic";
import { $PlayerEvent } from "@package/net/neoforged/neoforge/event/entity/player";

declare module "@package/io/redspace/ironsspellbooks/api/events" {
    export class $SpellOnCastEvent extends $PlayerEvent {
        getSpellLevel(): number;
        getCastSource(): $CastSource;
        getSchoolType(): $SchoolType;
        getOriginalSpellLevel(): number;
        getOriginalManaCost(): number;
        setSpellLevel(arg0: number): void;
        getManaCost(): number;
        setManaCost(arg0: number): void;
        getSpellId(): string;
        constructor(arg0: $Player, arg1: string, arg2: number, arg3: number, arg4: $SchoolType_, arg5: $CastSource_);
        get castSource(): $CastSource;
        get schoolType(): $SchoolType;
        get originalSpellLevel(): number;
        get originalManaCost(): number;
        get spellId(): string;
    }
    export class $ChangeManaEvent extends $PlayerEvent implements $ICancellableEvent {
        getNewMana(): number;
        getOldMana(): number;
        setNewMana(arg0: number): void;
        getMagicData(): $MagicData;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $MagicData, arg2: number, arg3: number);
        get oldMana(): number;
        get magicData(): $MagicData;
    }
    export class $SpellSummonEvent<K extends $LivingEntity> extends $LivingEvent {
        getSpellLevel(): number;
        getSpellId(): $ResourceLocation;
        getCaster(): $LivingEntity;
        setCreature(arg0: K): void;
        getCreature(): K;
        constructor(arg0: $LivingEntity, arg1: K, arg2: $ResourceLocation_, arg3: number);
        get spellLevel(): number;
        get spellId(): $ResourceLocation;
        get caster(): $LivingEntity;
    }
    export class $SpellPreCastEvent extends $PlayerEvent implements $ICancellableEvent {
        getSpellLevel(): number;
        getCastSource(): $CastSource;
        getSchoolType(): $SchoolType;
        getSpellId(): string;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: string, arg2: number, arg3: $SchoolType_, arg4: $CastSource_);
        get spellLevel(): number;
        get castSource(): $CastSource;
        get schoolType(): $SchoolType;
        get spellId(): string;
    }
    export class $CounterSpellEvent extends $Event implements $ICancellableEvent {
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        caster: $Entity;
        target: $Entity;
        constructor(arg0: $Entity, arg1: $Entity);
    }
    export class $SpellHealEvent extends $LivingEvent {
        getSchoolType(): $SchoolType;
        getHealAmount(): number;
        getTargetEntity(): $LivingEntity;
        constructor(arg0: $LivingEntity, arg1: $LivingEntity, arg2: number, arg3: $SchoolType_);
        get schoolType(): $SchoolType;
        get healAmount(): number;
        get targetEntity(): $LivingEntity;
    }
    export class $SpellCooldownAddedEvent$Pre extends $SpellCooldownAddedEvent implements $ICancellableEvent {
        setEffectiveCooldown(arg0: number): void;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: number, arg1: $AbstractSpell_, arg2: $Player, arg3: $CastSource_);
        set effectiveCooldown(value: number);
    }
    export class $SpellDamageEvent extends $LivingEvent implements $ICancellableEvent {
        getAmount(): number;
        getOriginalAmount(): number;
        setAmount(arg0: number): void;
        getSpellDamageSource(): $SpellDamageSource;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $LivingEntity, arg1: number, arg2: $SpellDamageSource);
        get originalAmount(): number;
        get spellDamageSource(): $SpellDamageSource;
    }
    export class $InscribeSpellEvent extends $PlayerEvent implements $ICancellableEvent {
        getSpellData(): $SpellData;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $SpellData);
        get spellData(): $SpellData;
    }
    export class $SpellCooldownAddedEvent$Post extends $SpellCooldownAddedEvent {
        constructor(arg0: number, arg1: $AbstractSpell_, arg2: $Player, arg3: $CastSource_);
    }
    export class $SpellTeleportEvent extends $EntityTeleportEvent {
        getSpell(): $AbstractSpell;
        constructor(arg0: $AbstractSpell_, arg1: $Entity, arg2: number, arg3: number, arg4: number);
        get spell(): $AbstractSpell;
    }
    export class $SpellCooldownAddedEvent extends $Event {
        getEntity(): $Player;
        getCastSource(): $CastSource;
        getSpell(): $AbstractSpell;
        getEffectiveCooldown(): number;
        constructor(arg0: number, arg1: $AbstractSpell_, arg2: $Player, arg3: $CastSource_);
        get entity(): $Player;
        get castSource(): $CastSource;
        get spell(): $AbstractSpell;
        get effectiveCooldown(): number;
    }
    export class $ModifySpellLevelEvent extends $Event {
        setLevel(arg0: number): void;
        getEntity(): $LivingEntity;
        getLevel(): number;
        getSpell(): $AbstractSpell;
        getBaseLevel(): number;
        addLevels(arg0: number): void;
        constructor(arg0: $AbstractSpell_, arg1: $LivingEntity, arg2: number, arg3: number);
        get entity(): $LivingEntity;
        get spell(): $AbstractSpell;
        get baseLevel(): number;
    }
}
