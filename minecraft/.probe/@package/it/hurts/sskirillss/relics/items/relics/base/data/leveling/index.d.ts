import { $LevelingConfigData } from "@package/it/hurts/sskirillss/relics/config/data";
import { $ScalingModel, $ScalingModel_ } from "@package/it/hurts/sskirillss/relics/api/scaling_models";

declare module "@package/it/hurts/sskirillss/relics/items/relics/base/data/leveling" {
    export class $LevelingTemplate {
        static builder(): $LevelingTemplate$LevelingTemplateBuilder;
        getScalingModel(): $ScalingModel;
        getInitialCost(): number;
        toConfigData(): $LevelingConfigData;
        getStep(): number;
        toBuilder(): $LevelingTemplate$LevelingTemplateBuilder;
        getMaxRank(): number;
        get scalingModel(): $ScalingModel;
        get initialCost(): number;
        get step(): number;
        get maxRank(): number;
    }
    export class $LevelingTemplate$LevelingTemplateBuilder {
        step(arg0: number): $LevelingTemplate$LevelingTemplateBuilder;
        build(): $LevelingTemplate;
        scalingModel(arg0: $ScalingModel_): $LevelingTemplate$LevelingTemplateBuilder;
        maxRank(arg0: number): $LevelingTemplate$LevelingTemplateBuilder;
        initialCost(arg0: number): $LevelingTemplate$LevelingTemplateBuilder;
        constructor();
    }
}
