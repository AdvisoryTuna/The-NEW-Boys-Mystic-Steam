import { $IRelicItem } from "@package/it/hurts/sskirillss/relics/api/relics";
import { $Supplier, $Supplier_ } from "@package/java/util/function";
import { $List } from "@package/java/util";
import { $RelicContainer_, $RelicContainer } from "@package/it/hurts/sskirillss/relics/api/relic_containers";

declare module "@package/it/hurts/sskirillss/relics/api/relics/synergies/conditions" {
    export class $RelicConditionTemplate$RelicConditionTemplateBuilder {
        container(...arg0: $RelicContainer_[]): $RelicConditionTemplate$RelicConditionTemplateBuilder;
        build(): $RelicConditionTemplate;
        condition(arg0: $AbilityConditionTemplate): $RelicConditionTemplate$RelicConditionTemplateBuilder;
        level(arg0: number): $RelicConditionTemplate$RelicConditionTemplateBuilder;
        progress(arg0: number): $RelicConditionTemplate$RelicConditionTemplateBuilder;
        quality(arg0: number): $RelicConditionTemplate$RelicConditionTemplateBuilder;
        rank(arg0: number): $RelicConditionTemplate$RelicConditionTemplateBuilder;
        constructor(arg0: $Supplier_<$IRelicItem>);
    }
    export class $RelicConditionTemplate {
        static builder(arg0: $Supplier_<$IRelicItem>): $RelicConditionTemplate$RelicConditionTemplateBuilder;
        getLevel(): number;
        getRelicContainers(): $List<$RelicContainer>;
        getProgress(): number;
        toBuilder(): $RelicConditionTemplate$RelicConditionTemplateBuilder;
        getRank(): number;
        getQuality(): number;
        getAbilityConditions(): $List<$AbilityConditionTemplate>;
        getRelic(): $Supplier<$IRelicItem>;
        get level(): number;
        get relicContainers(): $List<$RelicContainer>;
        get progress(): number;
        get rank(): number;
        get quality(): number;
        get abilityConditions(): $List<$AbilityConditionTemplate>;
        get relic(): $Supplier<$IRelicItem>;
    }
    export class $AbilityConditionTemplate {
        static builder(arg0: string): $AbilityConditionTemplate$AbilityConditionTemplateBuilder;
        getId(): string;
        getLevel(): number;
        toBuilder(): $AbilityConditionTemplate$AbilityConditionTemplateBuilder;
        getQuality(): number;
        get id(): string;
        get level(): number;
        get quality(): number;
    }
}
