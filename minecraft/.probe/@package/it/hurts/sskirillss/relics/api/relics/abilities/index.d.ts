import { $VisibilityState, $AbilityStatisticTemplate } from "@package/it/hurts/sskirillss/relics/api/relics";
import { $Function4 } from "@package/it/hurts/sskirillss/relics/misc/function";
import { $ItemStack } from "@package/net/minecraft/world/item";
import { $Function3, $Function3_ } from "@package/com/mojang/datafixers/util";
import { $ResearchTemplate } from "@package/it/hurts/sskirillss/relics/items/relics/base/data/research";
import { $MutableComponent } from "@package/net/minecraft/network/chat";
import { $AbilitiesConfigData, $AbilityConfigData } from "@package/it/hurts/sskirillss/relics/config/data";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $Multimap } from "@package/com/google/common/collect";
import { $SynergyTemplate } from "@package/it/hurts/sskirillss/relics/api/relics/synergies";
import { $List, $LinkedHashMap, $Map_, $Map } from "@package/java/util";
import { $Predicate_ } from "@package/java/util/function";
import { $AbilityActivationTemplate, $AbilityActivationPredicateContext, $AbilityActivationPredicateType_, $AbilityActivationType_ } from "@package/it/hurts/sskirillss/relics/api/relics/abilities/activation";
import { $AbilityStatTemplate } from "@package/it/hurts/sskirillss/relics/api/relics/abilities/stats";
export * as stats from "@package/it/hurts/sskirillss/relics/api/relics/abilities/stats";
export * as activation from "@package/it/hurts/sskirillss/relics/api/relics/abilities/activation";

declare module "@package/it/hurts/sskirillss/relics/api/relics/abilities" {
    export class $AbilitiesTemplate {
        static builder(): $AbilitiesTemplate$AbilitiesTemplateBuilder;
        toConfigData(): $AbilitiesConfigData;
        toBuilder(): $AbilitiesTemplate$AbilitiesTemplateBuilder;
        getAbilities(): $Map<string, $AbilityTemplate>;
        getSynergies(): $Map<string, $SynergyTemplate>;
        get abilities(): $Map<string, $AbilityTemplate>;
        get synergies(): $Map<string, $SynergyTemplate>;
    }
    export class $AbilitiesTemplate$AbilitiesTemplateBuilder {
        build(): $AbilitiesTemplate;
        synergies(arg0: $Map_<string, $SynergyTemplate>): $AbilitiesTemplate$AbilitiesTemplateBuilder;
        ability(arg0: $AbilityTemplate): $AbilitiesTemplate$AbilitiesTemplateBuilder;
        abilities(arg0: $Map_<string, $AbilityTemplate>): $AbilitiesTemplate$AbilitiesTemplateBuilder;
        synergy(arg0: $SynergyTemplate): $AbilitiesTemplate$AbilitiesTemplateBuilder;
        constructor();
    }
    export class $ExperienceSourcesTemplate$ExperienceSourcesTemplateBuilder {
        source(arg0: string): $ExperienceSourcesTemplate$ExperienceSourcesTemplateBuilder;
        source(arg0: $ExperienceSourceTemplate): $ExperienceSourcesTemplate$ExperienceSourcesTemplateBuilder;
        build(): $ExperienceSourcesTemplate;
        constructor();
    }
    export class $AbilityTemplate$AbilityTemplateBuilder {
        build(): $AbilityTemplate;
        stat(arg0: $AbilityStatTemplate): $AbilityTemplate$AbilityTemplateBuilder;
        modes(...arg0: string[]): $AbilityTemplate$AbilityTemplateBuilder;
        icon(arg0: $Function3_<$Player, $ItemStack, string, string>): $AbilityTemplate$AbilityTemplateBuilder;
        requiredRank(arg0: number): $AbilityTemplate$AbilityTemplateBuilder;
        active(arg0: $AbilityActivationType_): $AbilityTemplate$AbilityTemplateBuilder;
        active(arg0: $AbilityActivationTemplate): $AbilityTemplate$AbilityTemplateBuilder;
        stats(arg0: $Map_<string, $AbilityStatTemplate>): $AbilityTemplate$AbilityTemplateBuilder;
        activation(arg0: $AbilityActivationTemplate): $AbilityTemplate$AbilityTemplateBuilder;
        maxLevelRankModifier(arg0: number): $AbilityTemplate$AbilityTemplateBuilder;
        statistic(arg0: $AbilityStatisticTemplate): $AbilityTemplate$AbilityTemplateBuilder;
        research(arg0: $ResearchTemplate): $AbilityTemplate$AbilityTemplateBuilder;
        requiredPoints(arg0: number): $AbilityTemplate$AbilityTemplateBuilder;
        rankModifier(arg0: number, arg1: string): $AbilityTemplate$AbilityTemplateBuilder;
        initialMaxLevel(arg0: number): $AbilityTemplate$AbilityTemplateBuilder;
        requiredLevel(arg0: number): $AbilityTemplate$AbilityTemplateBuilder;
        experienceSources(arg0: $ExperienceSourcesTemplate): $AbilityTemplate$AbilityTemplateBuilder;
        passive(): $AbilityTemplate$AbilityTemplateBuilder;
        activationPredicate(arg0: string, arg1: $AbilityActivationPredicateType_, arg2: $Predicate_<$AbilityActivationPredicateContext>): $AbilityTemplate$AbilityTemplateBuilder;
        constructor(arg0: string);
    }
    export class $ExperienceSourcesTemplate {
        static builder(): $ExperienceSourcesTemplate$ExperienceSourcesTemplateBuilder;
        getSources(): $LinkedHashMap<string, $ExperienceSourceTemplate>;
        toBuilder(): $ExperienceSourcesTemplate$ExperienceSourcesTemplateBuilder;
        get sources(): $LinkedHashMap<string, $ExperienceSourceTemplate>;
    }
    export class $ExperienceSourceTemplate {
        static builder(arg0: string): $ExperienceSourceTemplate$ExperienceSourceTemplateBuilder;
        getId(): string;
        getVisibilityState(): $Function4<$LivingEntity, $ItemStack, string, string, $VisibilityState>;
        toBuilder(): $ExperienceSourceTemplate$ExperienceSourceTemplateBuilder;
        getDescriptionComponent(): $Function4<$LivingEntity, $ItemStack, string, string, $MutableComponent>;
        getConditionComponent(): $Function4<$LivingEntity, $ItemStack, string, string, $MutableComponent>;
        get id(): string;
        get visibilityState(): $Function4<$LivingEntity, $ItemStack, string, string, $VisibilityState>;
        get descriptionComponent(): $Function4<$LivingEntity, $ItemStack, string, string, $MutableComponent>;
        get conditionComponent(): $Function4<$LivingEntity, $ItemStack, string, string, $MutableComponent>;
    }
    export class $AbilityTemplate {
        static builder(arg0: string): $AbilityTemplate$AbilityTemplateBuilder;
        getId(): string;
        getIcon(): $Function3<$Player, $ItemStack, string, string>;
        getResearchTemplate(): $ResearchTemplate;
        toConfigData(): $AbilityConfigData;
        getStats(): $Map<string, $AbilityStatTemplate>;
        toBuilder(): $AbilityTemplate$AbilityTemplateBuilder;
        getStatistic(): $AbilityStatisticTemplate;
        getActivation(): $AbilityActivationTemplate;
        getMaxLevelRankModifier(): number;
        getModes(): $List<string>;
        getInitialMaxLevel(): number;
        getRequiredPoints(): number;
        getRequiredLevel(): number;
        getRequiredRank(): number;
        getExperienceSources(): $ExperienceSourcesTemplate;
        getRankModifiers(): $Multimap<number, string>;
        get id(): string;
        get icon(): $Function3<$Player, $ItemStack, string, string>;
        get researchTemplate(): $ResearchTemplate;
        get stats(): $Map<string, $AbilityStatTemplate>;
        get statistic(): $AbilityStatisticTemplate;
        get activation(): $AbilityActivationTemplate;
        get maxLevelRankModifier(): number;
        get modes(): $List<string>;
        get initialMaxLevel(): number;
        get requiredPoints(): number;
        get requiredLevel(): number;
        get requiredRank(): number;
        get experienceSources(): $ExperienceSourcesTemplate;
        get rankModifiers(): $Multimap<number, string>;
    }
}
