import { $Block_, $Block } from "@package/net/minecraft/world/level/block";
import { $Set, $Set_ } from "@package/java/util";

declare module "@package/net/wanmine/wab/mixin/accessor" {
    export class $BlockEntityTypeAccessor {
    }
    export interface $BlockEntityTypeAccessor {
        wab$setValidBlocks(arg0: $Set_<$Block_>): void;
        wab$getValidBlocks(): $Set<$Block>;
    }
}
