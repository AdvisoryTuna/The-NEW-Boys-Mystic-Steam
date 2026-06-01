import { $TravelerTaskBase, $TaskGoal_, $TaskGoal } from "@package/travelers/server/animal/entity/task";
import { $HashMap } from "@package/java/util";

declare module "@package/jp/jurassicsaga/mixin/travelers" {
    export class $TravelersTaskControllerAccessor {
    }
    export interface $TravelersTaskControllerAccessor {
        getOccupations(): $HashMap<$TaskGoal, $TravelerTaskBase>;
        get occupations(): $HashMap<$TaskGoal, $TravelerTaskBase>;
    }
    /**
     * Values that may be interpreted as {@link $TravelersTaskControllerAccessor}.
     */
    export type $TravelersTaskControllerAccessor_ = (() => $HashMap<$TaskGoal_, $TravelerTaskBase>);
}
