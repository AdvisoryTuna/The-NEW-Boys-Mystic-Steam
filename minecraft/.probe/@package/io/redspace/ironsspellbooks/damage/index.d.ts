import { $AbstractSpell, $AbstractSpell_ } from "@package/io/redspace/ironsspellbooks/api/spells";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $DamageSource } from "@package/net/minecraft/world/damagesource";

declare module "@package/io/redspace/ironsspellbooks/damage" {
    export class $SpellDamageSource extends $DamageSource {
        get(): $DamageSource;
        static source(arg0: $Entity, arg1: $Entity, arg2: $AbstractSpell_): $SpellDamageSource;
        static source(arg0: $Entity, arg1: $AbstractSpell_): $SpellDamageSource;
        getFireTime(): number;
        getFreezeTicks(): number;
        setFireTicks(arg0: number): $SpellDamageSource;
        setFreezeTicks(arg0: number): $SpellDamageSource;
        hasPostHitEffects(): boolean;
        spell(): $AbstractSpell;
        getLifestealPercent(): number;
        setLifestealPercent(arg0: number): $SpellDamageSource;
        setIFrames(arg0: number): $SpellDamageSource;
        getIFrames(): number;
        directEntity: $Entity;
        causingEntity: $Entity;
        get fireTime(): number;
        set fireTicks(value: number);
    }
}
