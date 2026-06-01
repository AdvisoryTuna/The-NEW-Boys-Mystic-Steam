import { $LevelingTemplate } from "@package/it/hurts/sskirillss/relics/items/relics/base/data/leveling";
import { $Function3, $Function2, $Function2_ } from "@package/it/hurts/sskirillss/relics/misc/function";
import { $Item, $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $ResearchTemplate } from "@package/it/hurts/sskirillss/relics/items/relics/base/data/research";
import { $RelicConfigData } from "@package/it/hurts/sskirillss/relics/config/data";
import { $MutableComponent, $Component } from "@package/net/minecraft/network/chat";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $LinkedHashMap } from "@package/java/util";
import { $AbilityActivationContext_ } from "@package/it/hurts/sskirillss/relics/api/relics/abilities/activation";
import { $Function_, $Function } from "@package/java/util/function";
import { $AbilitiesTemplate, $AbilityTemplate } from "@package/it/hurts/sskirillss/relics/api/relics/abilities";
import { $AbilityStatTemplate } from "@package/it/hurts/sskirillss/relics/api/relics/abilities/stats";
import { $Enum } from "@package/java/lang";
import { $LootTemplate } from "@package/it/hurts/sskirillss/relics/items/relics/base/data/loot";
import { $RelicData } from "@package/it/hurts/sskirillss/relics/api/relics/data";
export * as abilities from "@package/it/hurts/sskirillss/relics/api/relics/abilities";
export * as synergies from "@package/it/hurts/sskirillss/relics/api/relics/synergies";
export * as data from "@package/it/hurts/sskirillss/relics/api/relics/data";

declare module "@package/it/hurts/sskirillss/relics/api/relics" {
    export class $RelicTemplate$RelicTemplateBuilder {
        build(): $RelicTemplate;
        abilities(arg0: $AbilitiesTemplate): $RelicTemplate$RelicTemplateBuilder;
        loot(arg0: $LootTemplate): $RelicTemplate$RelicTemplateBuilder;
        leveling(arg0: $LevelingTemplate): $RelicTemplate$RelicTemplateBuilder;
        statistic(arg0: $RelicStatisticTemplate): $RelicTemplate$RelicTemplateBuilder;
        constructor();
    }
    export class $AbilityMetricTemplate extends $MetricTemplate {
        static builder(arg0: string): $AbilityMetricTemplate$MetricTemplateBuilder;
        getVisibilityState(): $Function3<$LivingEntity, $ItemStack, string, $VisibilityState>;
        toBuilder(): $AbilityMetricTemplate$MetricTemplateBuilder;
        getDescriptionComponent(): $Function3<$LivingEntity, $ItemStack, string, $Component>;
        getConditionComponent(): $Function3<$LivingEntity, $ItemStack, string, $MutableComponent>;
        get visibilityState(): $Function3<$LivingEntity, $ItemStack, string, $VisibilityState>;
        get descriptionComponent(): $Function3<$LivingEntity, $ItemStack, string, $Component>;
        get conditionComponent(): $Function3<$LivingEntity, $ItemStack, string, $MutableComponent>;
    }
    export class $RelicMetricTemplate extends $MetricTemplate {
        static builder(arg0: string): $RelicMetricTemplate$MetricTemplateBuilder;
        getComponent(): $Function2<$LivingEntity, $ItemStack, $Component>;
        getVisibilityState(): $Function2<$LivingEntity, $ItemStack, $VisibilityState>;
        toBuilder(): $RelicMetricTemplate$MetricTemplateBuilder;
        get component(): $Function2<$LivingEntity, $ItemStack, $Component>;
        get visibilityState(): $Function2<$LivingEntity, $ItemStack, $VisibilityState>;
    }
    export class $AbilityStatisticTemplate {
        static builder(): $AbilityStatisticTemplate$StatisticTemplateBuilder;
        toBuilder(): $AbilityStatisticTemplate$StatisticTemplateBuilder;
        getMetrics(): $LinkedHashMap<string, $AbilityMetricTemplate>;
        get metrics(): $LinkedHashMap<string, $AbilityMetricTemplate>;
    }
    export class $IRelicItem {
    }
    export interface $IRelicItem extends $IRelicTemplateHolder {
        getItem(): $Item;
        constructDefaultConfigData(arg0: $RelicConfigData): $RelicConfigData;
        activateAbility(arg0: $AbilityActivationContext_): void;
        /**
         * @deprecated
         */
        getConfigRoute(): string;
        getRelicData(arg0: $LivingEntity, arg1: $ItemStack_): $RelicData;
        get item(): $Item;
        get configRoute(): string;
    }
    /**
     * Values that may be interpreted as {@link $IRelicItem}.
     */
    export type $IRelicItem_ = (() => string);
    export class $RelicStatisticTemplate {
        static builder(): $RelicStatisticTemplate$StatisticTemplateBuilder;
        toBuilder(): $RelicStatisticTemplate$StatisticTemplateBuilder;
        getMetrics(): $LinkedHashMap<string, $RelicMetricTemplate>;
        get metrics(): $LinkedHashMap<string, $RelicMetricTemplate>;
    }
    export class $MetricTemplate {
        getId(): string;
        getFormatValue(): $Function<number, string>;
        get id(): string;
        get formatValue(): $Function<number, string>;
    }
    export class $RelicMetricTemplate$MetricTemplateBuilder {
        component(arg0: $Function2_<$LivingEntity, $ItemStack, $Component>): $RelicMetricTemplate$MetricTemplateBuilder;
        id(arg0: string): $RelicMetricTemplate$MetricTemplateBuilder;
        build(): $RelicMetricTemplate;
        visibilityState(arg0: $Function2_<$LivingEntity, $ItemStack, $VisibilityState>): $RelicMetricTemplate$MetricTemplateBuilder;
        formatValue(arg0: $Function_<number, string>): $RelicMetricTemplate$MetricTemplateBuilder;
        constructor();
    }
    export class $VisibilityState extends $Enum<$VisibilityState> {
        static values(): $VisibilityState[];
        static valueOf(arg0: string): $VisibilityState;
        static OBFUSCATED: $VisibilityState;
        static HIDDEN: $VisibilityState;
        static VISIBLE: $VisibilityState;
    }
    /**
     * Values that may be interpreted as {@link $VisibilityState}.
     */
    export type $VisibilityState_ = "visible" | "hidden" | "obfuscated";
    export class $RelicTemplate {
        static builder(): $RelicTemplate$RelicTemplateBuilder;
        toBuilder(): $RelicTemplate$RelicTemplateBuilder;
        getStatistic(): $RelicStatisticTemplate;
        getLeveling(): $LevelingTemplate;
        getAbilities(): $AbilitiesTemplate;
        getLoot(): $LootTemplate;
        get statistic(): $RelicStatisticTemplate;
        get leveling(): $LevelingTemplate;
        get abilities(): $AbilitiesTemplate;
        get loot(): $LootTemplate;
    }
    export class $IRelicTemplateHolder {
    }
    export interface $IRelicTemplateHolder {
        setDefaultRelicTemplate(arg0: $RelicTemplate): void;
        getDefaultLootTemplate(): $LootTemplate;
        getDefaultResearchTemplate(arg0: string): $ResearchTemplate;
        getDefaultStatTemplate(arg0: string, arg1: string): $AbilityStatTemplate;
        getDefaultLevelingTemplate(): $LevelingTemplate;
        getDefaultMetricTemplate(arg0: string): $MetricTemplate;
        getDefaultStatisticTemplate(): $RelicStatisticTemplate;
        constructDefaultAbilitiesTemplate(): $AbilitiesTemplate;
        constructDefaultRelicTemplate(): $RelicTemplate;
        constructDefaultLevelingTemplate(): $LevelingTemplate;
        constructDefaultLootTemplate(): $LootTemplate;
        getDefaultAbilitiesTemplate(): $AbilitiesTemplate;
        getDefaultRelicTemplate(): $RelicTemplate;
        getDefaultAbilityTemplate(arg0: string): $AbilityTemplate;
        get defaultLootTemplate(): $LootTemplate;
        get defaultLevelingTemplate(): $LevelingTemplate;
        get defaultStatisticTemplate(): $RelicStatisticTemplate;
        get defaultAbilitiesTemplate(): $AbilitiesTemplate;
    }
    export class $RelicStatisticTemplate$StatisticTemplateBuilder {
        build(): $RelicStatisticTemplate;
        metric(arg0: string): $RelicStatisticTemplate$StatisticTemplateBuilder;
        metric(arg0: $RelicMetricTemplate): $RelicStatisticTemplate$StatisticTemplateBuilder;
        constructor();
    }
    export class $AbilityStatisticTemplate$StatisticTemplateBuilder {
        build(): $AbilityStatisticTemplate;
        metric(arg0: string): $AbilityStatisticTemplate$StatisticTemplateBuilder;
        metric(arg0: $AbilityMetricTemplate): $AbilityStatisticTemplate$StatisticTemplateBuilder;
        constructor();
    }
}
