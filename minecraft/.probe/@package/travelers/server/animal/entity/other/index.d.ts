import { $SmartAnimalBase } from "@package/travelers/server/animal/entity";
import { $TravelersAnimationWrapper } from "@package/travelers/server/animal/obj/animation";

declare module "@package/travelers/server/animal/entity/other" {
    export class $TravelersAnimalAnimationModule {
        playTransition(arg0: boolean, arg1: boolean, arg2: $TravelersAnimationWrapper, arg3: $TravelersAnimationWrapper, arg4: $TravelersAnimationWrapper): boolean;
        playTransition(arg0: boolean, arg1: $TravelersAnimationWrapper, arg2: $TravelersAnimationWrapper, arg3: $TravelersAnimationWrapper): boolean;
        constructor(arg0: $SmartAnimalBase);
    }
}
