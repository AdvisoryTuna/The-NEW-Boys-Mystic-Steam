import { $ItemModelShaper } from "@package/net/minecraft/client/renderer";
import { $MapCodec_ } from "@package/com/mojang/serialization";
import { $TrunkPlacer, $TrunkPlacerType } from "@package/net/minecraft/world/level/levelgen/feature/trunkplacers";
import { $Block_, $Block } from "@package/net/minecraft/world/level/block";
import { $Set, $Set_ } from "@package/java/util";

declare module "@package/net/hecco/bountifulfares/mixin/util" {
    export class $ItemRendererAccessor {
    }
    export interface $ItemRendererAccessor {
        getModels(): $ItemModelShaper;
        get models(): $ItemModelShaper;
    }
    /**
     * Values that may be interpreted as {@link $ItemRendererAccessor}.
     */
    export type $ItemRendererAccessor_ = (() => $ItemModelShaper);
    export class $HandledScreenMixin {
    }
    export interface $HandledScreenMixin {
        getY(): number;
        get y(): number;
    }
    /**
     * Values that may be interpreted as {@link $HandledScreenMixin}.
     */
    export type $HandledScreenMixin_ = (() => number);
    export class $BlockEntityAccessor {
    }
    export interface $BlockEntityAccessor {
        setValidBlocks(arg0: $Set_<$Block_>): void;
        getValidBlocks(): $Set<$Block>;
    }
    export class $TrunkPlacerInvoker {
        static register<P extends $TrunkPlacer>(arg0: $MapCodec_<P>): $TrunkPlacerType<P>;
    }
    export interface $TrunkPlacerInvoker {
    }
}
