import { $BlazingAdvancement } from "@package/com/dudko/blazinghot/data/advancement";
import { $List_ } from "@package/java/util";
import { $BlockEntityBehaviour } from "@package/com/simibubi/create/foundation/blockEntity/behaviour";

declare module "@package/com/dudko/blazinghot/foundation/mixin_interfaces" {
    export class $IAdvancementBehaviour {
    }
    export interface $IAdvancementBehaviour {
        blazinghot$award(arg0: $BlazingAdvancement): void;
        blazinghot$registerAwardables(arg0: $List_<$BlockEntityBehaviour>, ...arg1: $BlazingAdvancement[]): void;
        blazinghot$awardPlayerIfNear(arg0: $BlazingAdvancement, arg1: number): void;
    }
}
