import { $SmartAnimalBase } from "@package/travelers/server/animal/entity";
import { $Control } from "@package/net/minecraft/world/entity/ai/control";
import { $TravelersAnimal } from "@package/travelers/server/animal";
import { $Enum } from "@package/java/lang";

declare module "@package/travelers/server/animal/entity/pathingsystem/control" {
    export class $TravelersMoveControl$Operation extends $Enum<$TravelersMoveControl$Operation> {
        static values(): $TravelersMoveControl$Operation[];
        static valueOf(arg0: string): $TravelersMoveControl$Operation;
        static MOVE_TO: $TravelersMoveControl$Operation;
        static WAIT: $TravelersMoveControl$Operation;
        static JUMPING: $TravelersMoveControl$Operation;
    }
    /**
     * Values that may be interpreted as {@link $TravelersMoveControl$Operation}.
     */
    export type $TravelersMoveControl$Operation_ = "wait" | "move_to" | "jumping";
    export class $TravelersMoveControl implements $Control {
        setWantedPosition(arg0: number, arg1: number, arg2: number, arg3: number): void;
        tick(): void;
        setOperation(arg0: $TravelersMoveControl$Operation_): void;
        constructor(arg0: $SmartAnimalBase, arg1: $TravelersAnimal<never>);
        set operation(value: $TravelersMoveControl$Operation_);
    }
}
