import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { $ProcessingOutput } from "@package/com/simibubi/create/content/processing/recipe";
import { $RandomSpreadStructurePlacement, $StructurePlacement$FrequencyReductionMethod, $RandomSpreadType } from "@package/net/minecraft/world/level/levelgen/structure/placement";

declare module "@package/com/tom/createores/kubejs" {
    export class $RandomSpreadStructurePlacementJS {
        map(): $RandomSpreadStructurePlacement;
        frequencyReductionMethod: $StructurePlacement$FrequencyReductionMethod;
        spacing: number;
        salt: number;
        spreadType: $RandomSpreadType;
        separation: number;
        frequency: number;
        constructor(arg0: $RandomSpreadStructurePlacement);
        constructor(arg0: number, arg1: number, arg2: number);
    }
    export class $COEUtil {
        static processingOutput(arg0: $ItemStack_, arg1: number): $ProcessingOutput;
    }
    export interface $COEUtil {
    }
}
