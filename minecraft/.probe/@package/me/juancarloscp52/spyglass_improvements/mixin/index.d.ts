
declare module "@package/me/juancarloscp52/spyglass_improvements/mixin" {
    export class $MinecraftClientInvoker {
    }
    export interface $MinecraftClientInvoker {
        getItemUseCooldown(): number;
        get itemUseCooldown(): number;
    }
    /**
     * Values that may be interpreted as {@link $MinecraftClientInvoker}.
     */
    export type $MinecraftClientInvoker_ = (() => number);
    export class $KeyBindingInvoker {
    }
    export interface $KeyBindingInvoker {
        invokeReset(): void;
    }
    /**
     * Values that may be interpreted as {@link $KeyBindingInvoker}.
     */
    export type $KeyBindingInvoker_ = (() => void);
}
