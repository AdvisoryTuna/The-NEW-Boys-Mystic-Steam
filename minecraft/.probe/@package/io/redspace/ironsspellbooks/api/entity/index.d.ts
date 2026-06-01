import { $ItemStack } from "@package/net/minecraft/world/item";
import { $AbstractSpell_ } from "@package/io/redspace/ironsspellbooks/api/spells";
import { $EquipmentSlot_ } from "@package/net/minecraft/world/entity";
import { $SyncedSpellData } from "@package/io/redspace/ironsspellbooks/capabilities/magic";
import { $Projectile } from "@package/net/minecraft/world/entity/projectile";
import { $MagicData } from "@package/io/redspace/ironsspellbooks/api/magic";

declare module "@package/io/redspace/ironsspellbooks/api/entity" {
    export class $IMagicEntity {
    }
    export interface $IMagicEntity {
        setTeleportLocationBehindTarget(arg0: number): boolean;
        setBurningDashDirectionData(): void;
        getHasUsedSingleAttack(): boolean;
        setHasUsedSingleAttack(arg0: boolean): void;
        startDrinkingPotion(): void;
        notifyDangerousProjectile(arg0: $Projectile): void;
        isDrinkingPotion(): boolean;
        castComplete(): void;
        setSyncedSpellData(arg0: $SyncedSpellData): void;
        getMagicData(): $MagicData;
        initiateCastSpell(arg0: $AbstractSpell_, arg1: number): void;
        /**
         * @deprecated
         */
        getItemBySlot(arg0: $EquipmentSlot_): $ItemStack;
        cancelCast(): void;
        isCasting(): boolean;
        set teleportLocationBehindTarget(value: number);
        get drinkingPotion(): boolean;
        set syncedSpellData(value: $SyncedSpellData);
        get magicData(): $MagicData;
        get casting(): boolean;
    }
}
