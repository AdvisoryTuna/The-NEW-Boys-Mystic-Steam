import { $ScalingModel, $ScalingModel_ } from "@package/it/hurts/sskirillss/relics/api/scaling_models";

declare module "@package/it/hurts/sskirillss/relics/api/relics/abilities/stats/misc" {
    export class $TargetValue {
        setTargetValue(arg0: number): void;
        getScalingModel(): $ScalingModel;
        getTargetValue(): number;
        setScalingModel(arg0: $ScalingModel_): void;
        constructor(arg0: $ScalingModel_, arg1: number);
    }
    export class $InitialValue {
        getMinValue(): number;
        getMaxValue(): number;
        setMaxValue(arg0: number): void;
        setMinValue(arg0: number): void;
        constructor(arg0: number, arg1: number);
    }
    export class $ThresholdValue {
        getMinValue(): number;
        getMaxValue(): number;
        setMaxValue(arg0: number): void;
        setMinValue(arg0: number): void;
        constructor(arg0: number, arg1: number);
    }
}
