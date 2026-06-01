import { $CallbackInfo } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $SmoothDouble } from "@package/net/minecraft/util";

declare module "@package/me/juancarloscp52/spyglass_improvements/client" {
    export class $MouseEvents {
        onScroll(vertical: number, ci: $CallbackInfo): void;
        onDisplacementX(value: number, d: number, smoothTurnX: $SmoothDouble, accumulatedDX: number): number;
        onDisplacementY(value: number, d: number, smoothTurnY: $SmoothDouble, accumulatedDY: number): number;
        constructor();
    }
}
