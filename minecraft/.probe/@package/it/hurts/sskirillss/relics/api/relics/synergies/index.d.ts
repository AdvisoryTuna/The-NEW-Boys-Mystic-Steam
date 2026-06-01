import { $ItemStack } from "@package/net/minecraft/world/item";
import { $RelicConditionTemplate } from "@package/it/hurts/sskirillss/relics/api/relics/synergies/conditions";
import { $SynergyStatTemplate } from "@package/it/hurts/sskirillss/relics/api/relics/synergies/stats";
import { $Function3_, $Function3 } from "@package/com/mojang/datafixers/util";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $Multimap } from "@package/com/google/common/collect";
import { $List, $List_, $Map_, $Map } from "@package/java/util";
export * as conditions from "@package/it/hurts/sskirillss/relics/api/relics/synergies/conditions";
export * as stats from "@package/it/hurts/sskirillss/relics/api/relics/synergies/stats";

declare module "@package/it/hurts/sskirillss/relics/api/relics/synergies" {
    export class $SynergyTemplate {
        static builder(arg0: string): $SynergyTemplate$SynergyTemplateBuilder;
        getId(): string;
        getIcon(): $Function3<$Player, $ItemStack, string, string>;
        getRelicConditions(): $List<$RelicConditionTemplate>;
        getStats(): $Map<string, $SynergyStatTemplate>;
        toBuilder(): $SynergyTemplate$SynergyTemplateBuilder;
        getModes(): $List<string>;
        getRankModifiers(): $Multimap<number, string>;
        get id(): string;
        get icon(): $Function3<$Player, $ItemStack, string, string>;
        get relicConditions(): $List<$RelicConditionTemplate>;
        get stats(): $Map<string, $SynergyStatTemplate>;
        get modes(): $List<string>;
        get rankModifiers(): $Multimap<number, string>;
    }
    export class $SynergyTemplate$SynergyTemplateBuilder {
        build(): $SynergyTemplate;
        stat(arg0: $SynergyStatTemplate): $SynergyTemplate$SynergyTemplateBuilder;
        condition(arg0: $RelicConditionTemplate): $SynergyTemplate$SynergyTemplateBuilder;
        modes(...arg0: string[]): $SynergyTemplate$SynergyTemplateBuilder;
        icon(arg0: $Function3_<$Player, $ItemStack, string, string>): $SynergyTemplate$SynergyTemplateBuilder;
        conditions(arg0: $List_<$RelicConditionTemplate>): $SynergyTemplate$SynergyTemplateBuilder;
        stats(arg0: $Map_<string, $SynergyStatTemplate>): $SynergyTemplate$SynergyTemplateBuilder;
        rankModifier(arg0: number, arg1: string): $SynergyTemplate$SynergyTemplateBuilder;
        constructor(arg0: string);
    }
}
