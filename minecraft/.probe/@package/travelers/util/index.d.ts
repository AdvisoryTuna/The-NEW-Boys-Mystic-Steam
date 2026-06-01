import { $TravelersPathfindingRenderer } from "@package/travelers/client/debug";
import { $PartEntity } from "@package/travelers/server/entity";

declare module "@package/travelers/util" {
    export class $TravelersDebugAdditions {
    }
    export interface $TravelersDebugAdditions {
        travelers$DebugAdditions(): $TravelersPathfindingRenderer;
    }
    /**
     * Values that may be interpreted as {@link $TravelersDebugAdditions}.
     */
    export type $TravelersDebugAdditions_ = (() => $TravelersPathfindingRenderer);
    export class $ServerLevelExtension {
    }
    export interface $ServerLevelExtension {
        travelers$addToList(arg0: $PartEntity<never>): void;
        travelers$removeFromList(arg0: $PartEntity<never>): void;
    }
}
