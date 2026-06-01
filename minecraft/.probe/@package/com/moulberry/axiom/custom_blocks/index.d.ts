import { $Property } from "@package/net/minecraft/world/level/block/state/properties";
import { $ItemStack } from "@package/net/minecraft/world/item";
import { $BlockPlaceContext } from "@package/net/minecraft/world/item/context";
import { $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $CustomBlockStateOrTombstone } from "@package/com/moulberry/axiom/editor/palette";
import { $Collection, $List } from "@package/java/util";
import { $Comparable, $Comparable_ } from "@package/java/lang";

declare module "@package/com/moulberry/axiom/custom_blocks" {
    export class $CustomBlock {
    }
    export interface $CustomBlock {
        preventRightClickInteraction(): boolean;
        axiom$getProperties(): $Collection<$Property<never>>;
        axiom$asItemStack(): $ItemStack;
        axiom$getPossibleCustomStates(): $List<$CustomBlockState>;
        sendServerPickBlockIfPossible(): boolean;
        axiom$customPickBlockStack(): $ItemStack;
        axiom$defaultCustomState(): $CustomBlockState;
        getCustomStateForPlacement(blockPlaceContext: $BlockPlaceContext, force: boolean): $CustomBlockState;
        axiom$getIdentifier(): $ResourceLocation;
        axiom$translationKey(): string;
        preventShapeUpdates(): boolean;
    }
    export class $CustomBlockState {
    }
    export interface $CustomBlockState extends $CustomBlockStateOrTombstone {
        getProperty<T extends $Comparable<T>>(arg0: $Property<T>): T;
        getProperties(): $Collection<$Property<never>>;
        getVanillaState(): $BlockState;
        axiomHasProperty<T extends $Comparable<T>>(arg0: $Property<T>): boolean;
        setPropertyUnsafe<T extends $Comparable<T>>(arg0: $Property<T>, arg1: $Comparable_<never>): $CustomBlockState;
        getCustomBlock(): $CustomBlock;
        get properties(): $Collection<$Property<never>>;
        get vanillaState(): $BlockState;
        get customBlock(): $CustomBlock;
    }
}
