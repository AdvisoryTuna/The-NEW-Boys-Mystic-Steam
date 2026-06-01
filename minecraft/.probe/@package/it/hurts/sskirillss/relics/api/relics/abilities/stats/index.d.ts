import { $Function, $Function_ } from "@package/java/util/function";
import { $StatConfigData } from "@package/it/hurts/sskirillss/relics/config/data";
import { $ScalingModel_ } from "@package/it/hurts/sskirillss/relics/api/scaling_models";
import { $ThresholdValue, $TargetValue, $InitialValue } from "@package/it/hurts/sskirillss/relics/api/relics/abilities/stats/misc";
import { $Number } from "@package/java/lang";
export * as misc from "@package/it/hurts/sskirillss/relics/api/relics/abilities/stats/misc";

declare module "@package/it/hurts/sskirillss/relics/api/relics/abilities/stats" {
    export class $AbilityStatTemplate$StatTemplateBuilder {
        initialValue(arg0: number, arg1: number): $AbilityStatTemplate$StatTemplateBuilder;
        build(): $AbilityStatTemplate;
        formatValue(arg0: $Function_<number, $Number>): $AbilityStatTemplate$StatTemplateBuilder;
        targetValue(arg0: $ScalingModel_, arg1: number): $AbilityStatTemplate$StatTemplateBuilder;
        thresholdValue(arg0: number, arg1: number): $AbilityStatTemplate$StatTemplateBuilder;
        constructor(arg0: string);
    }
    export class $AbilityStatTemplate {
        static builder(arg0: string): $AbilityStatTemplate$StatTemplateBuilder;
        getId(): string;
        getTargetValue(): $TargetValue;
        getThresholdValue(): $ThresholdValue;
        toConfigData(): $StatConfigData;
        getFormatValue(): $Function<number, $Number>;
        getInitialValue(): $InitialValue;
        toBuilder(): $AbilityStatTemplate$StatTemplateBuilder;
        get id(): string;
        get targetValue(): $TargetValue;
        get thresholdValue(): $ThresholdValue;
        get formatValue(): $Function<number, $Number>;
        get initialValue(): $InitialValue;
    }
}
