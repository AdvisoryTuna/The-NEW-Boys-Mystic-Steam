import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $Event, $ICancellableEvent } from "@package/net/neoforged/bus/api";

declare module "@package/dev/shadowsoffire/apotheosis/event" {
    export class $GetItemSocketsEvent extends $Event {
        getStack(): $ItemStack;
        setSockets(arg0: number): void;
        getSockets(): number;
        constructor(arg0: $ItemStack_, arg1: number);
        get stack(): $ItemStack;
    }
    export class $ItemSocketingEvent extends $Event {
        getOutput(): $ItemStack;
        getInputGem(): $ItemStack;
        getInputStack(): $ItemStack;
        setOutput(arg0: $ItemStack_): void;
        constructor(arg0: $ItemStack_, arg1: $ItemStack_, arg2: $ItemStack_);
        get inputGem(): $ItemStack;
        get inputStack(): $ItemStack;
    }
    export class $CanSocketGemEvent extends $Event implements $ICancellableEvent {
        getInputGem(): $ItemStack;
        getInputStack(): $ItemStack;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $ItemStack_, arg1: $ItemStack_);
        get inputGem(): $ItemStack;
        get inputStack(): $ItemStack;
    }
}
