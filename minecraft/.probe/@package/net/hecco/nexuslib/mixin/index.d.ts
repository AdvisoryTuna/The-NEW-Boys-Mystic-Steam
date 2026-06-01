import { $Block_, $Block } from "@package/net/minecraft/world/level/block";

declare module "@package/net/hecco/nexuslib/mixin" {
    export class $FireBlockSetFlammableInvoker {
    }
    export interface $FireBlockSetFlammableInvoker {
        nexuslib$setFlammable(arg0: $Block_, arg1: number, arg2: number): void;
    }
    /**
     * Values that may be interpreted as {@link $FireBlockSetFlammableInvoker}.
     */
    export type $FireBlockSetFlammableInvoker_ = ((arg0: $Block, arg1: number, arg2: number) => void);
}
