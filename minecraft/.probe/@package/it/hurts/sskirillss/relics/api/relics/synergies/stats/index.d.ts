import { $Function, $Function_ } from "@package/java/util/function";
import { $Number } from "@package/java/lang";
import { $ThresholdValue } from "@package/it/hurts/sskirillss/relics/api/relics/abilities/stats/misc";

declare module "@package/it/hurts/sskirillss/relics/api/relics/synergies/stats" {
    export class $SynergyStatTemplate {
        static builder(arg0: string): $SynergyStatTemplate$StatTemplateBuilder;
        getId(): string;
        getThresholdValue(): $ThresholdValue;
        getFormatValue(): $Function<number, $Number>;
        toBuilder(): $SynergyStatTemplate$StatTemplateBuilder;
        get id(): string;
        get thresholdValue(): $ThresholdValue;
        get formatValue(): $Function<number, $Number>;
    }
    export class $SynergyStatTemplate$StatTemplateBuilder {
        build(): $SynergyStatTemplate;
        formatValue(arg0: $Function_<number, $Number>): $SynergyStatTemplate$StatTemplateBuilder;
        thresholdValue(arg0: number, arg1: number): $SynergyStatTemplate$StatTemplateBuilder;
        constructor(arg0: string);
    }
}
