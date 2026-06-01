import { $Predicate, $IntFunction, $Predicate_ } from "@package/java/util/function";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $Enum, $Record } from "@package/java/lang";
import { $List, $Map_, $Map, $List_ } from "@package/java/util";
import { $RelicContainer_, $RelicContainer } from "@package/it/hurts/sskirillss/relics/api/relic_containers";
import { $AbilityData } from "@package/it/hurts/sskirillss/relics/api/relics/data";

declare module "@package/it/hurts/sskirillss/relics/api/relics/abilities/activation" {
    export class $AbilityActivationPredicateType extends $Enum<$AbilityActivationPredicateType> {
        static values(): $AbilityActivationPredicateType[];
        static valueOf(arg0: string): $AbilityActivationPredicateType;
        static CAST: $AbilityActivationPredicateType;
        static VISIBILITY: $AbilityActivationPredicateType;
    }
    /**
     * Values that may be interpreted as {@link $AbilityActivationPredicateType}.
     */
    export type $AbilityActivationPredicateType_ = "cast" | "visibility";
    export class $AbilityActivationTemplate {
        static builder(): $AbilityActivationTemplate$AbilityActivationTemplateBuilder;
        static builder(arg0: $AbilityActivationType_): $AbilityActivationTemplate$AbilityActivationTemplateBuilder;
        getType(): $AbilityActivationType;
        isActive(): boolean;
        getPredicates(arg0: $AbilityActivationPredicateType_): $Map<string, $AbilityActivationPredicateTemplate>;
        getPredicates(): $Map<string, $AbilityActivationPredicateTemplate>;
        getContainers(): $List<$RelicContainer>;
        isCyclesModes(): boolean;
        static EMPTY: $AbilityActivationTemplate;
        get type(): $AbilityActivationType;
        get active(): boolean;
        get containers(): $List<$RelicContainer>;
        get cyclesModes(): boolean;
    }
    export class $AbilityActivationPredicateTemplate {
        test(arg0: $AbilityActivationPredicateContext_): boolean;
        getId(): string;
        getType(): $AbilityActivationPredicateType;
        getPredicate(): $Predicate<$AbilityActivationPredicateContext>;
        constructor(arg0: string, arg1: $AbilityActivationPredicateType_, arg2: $Predicate_<$AbilityActivationPredicateContext>);
        get id(): string;
        get type(): $AbilityActivationPredicateType;
        get predicate(): $Predicate<$AbilityActivationPredicateContext>;
    }
    export class $AbilityActivationType extends $Enum<$AbilityActivationType> {
        static values(): $AbilityActivationType[];
        static valueOf(arg0: string): $AbilityActivationType;
        getId(): number;
        static INTERRUPTIBLE: $AbilityActivationType;
        static CHARGEABLE: $AbilityActivationType;
        static BY_ID: $IntFunction<$AbilityActivationType>;
        static CYCLICAL: $AbilityActivationType;
        static NONE: $AbilityActivationType;
        static INSTANTANEOUS: $AbilityActivationType;
        static TOGGLEABLE: $AbilityActivationType;
        get id(): number;
    }
    /**
     * Values that may be interpreted as {@link $AbilityActivationType}.
     */
    export type $AbilityActivationType_ = "none" | "instantaneous" | "interruptible" | "cyclical" | "toggleable" | "chargeable";
    export class $AbilityActivationContext extends $Record {
        stack(): $ItemStack;
        type(): $AbilityActivationType;
        stage(): $AbilityActivationStage;
        player(): $Player;
        abilityData(): $AbilityData;
        constructor(player: $Player, stack: $ItemStack_, abilityData: $AbilityData, type: $AbilityActivationType_, stage: $AbilityActivationStage);
    }
    /**
     * Values that may be interpreted as {@link $AbilityActivationContext}.
     */
    export type $AbilityActivationContext_ = { player?: $Player, abilityData?: $AbilityData, type?: $AbilityActivationType_, stage?: $AbilityActivationStage, stack?: $ItemStack_,  } | [player?: $Player, abilityData?: $AbilityData, type?: $AbilityActivationType_, stage?: $AbilityActivationStage, stack?: $ItemStack_, ];
    export class $AbilityActivationTemplate$AbilityActivationTemplateBuilder {
        type(arg0: $AbilityActivationType_): $AbilityActivationTemplate$AbilityActivationTemplateBuilder;
        container(...arg0: $RelicContainer_[]): $AbilityActivationTemplate$AbilityActivationTemplateBuilder;
        build(): $AbilityActivationTemplate;
        predicate(arg0: string, arg1: $AbilityActivationPredicateType_, arg2: $Predicate_<$AbilityActivationPredicateContext>): $AbilityActivationTemplate$AbilityActivationTemplateBuilder;
        cyclesModes(arg0: boolean): $AbilityActivationTemplate$AbilityActivationTemplateBuilder;
        cyclesModes(): $AbilityActivationTemplate$AbilityActivationTemplateBuilder;
        containers(arg0: $List_<$RelicContainer_>): $AbilityActivationTemplate$AbilityActivationTemplateBuilder;
        predicates(arg0: $Map_<string, $AbilityActivationPredicateTemplate>): $AbilityActivationTemplate$AbilityActivationTemplateBuilder;
        constructor();
    }
    export class $AbilityActivationPredicateContext extends $Record {
        stack(): $ItemStack;
        player(): $Player;
        abilityData(): $AbilityData;
        constructor(player: $Player, stack: $ItemStack_, abilityData: $AbilityData);
    }
    /**
     * Values that may be interpreted as {@link $AbilityActivationPredicateContext}.
     */
    export type $AbilityActivationPredicateContext_ = { stack?: $ItemStack_, abilityData?: $AbilityData, player?: $Player,  } | [stack?: $ItemStack_, abilityData?: $AbilityData, player?: $Player, ];
}
