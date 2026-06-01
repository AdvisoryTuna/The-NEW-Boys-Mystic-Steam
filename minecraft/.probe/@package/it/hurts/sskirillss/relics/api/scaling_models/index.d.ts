import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { RegistryTypes, RegistryMarked } from "@special/types";
import { $LivingEntity } from "@package/net/minecraft/world/entity";

declare module "@package/it/hurts/sskirillss/relics/api/scaling_models" {
    export interface $ScalingModel extends RegistryMarked<RegistryTypes.RelicsScalingModelsTag, RegistryTypes.RelicsScalingModels> {}
    export class $ScalingModel {
        evaluate(arg0: $LivingEntity, arg1: $ItemStack_, arg2: number, arg3: number, arg4: number): number;
        calculateModifier(arg0: $LivingEntity, arg1: $ItemStack_, arg2: number, arg3: number, arg4: number): number;
        constructor();
    }
    /**
     * Values that may be interpreted as {@link $ScalingModel}.
     */
    export type $ScalingModel_ = RegistryTypes.RelicsScalingModels;
}
