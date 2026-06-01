import { $MultiBufferSource_ } from "@package/net/minecraft/client/renderer";
import { $TravelersPath } from "@package/travelers/server/animal/entity/pathingsystem";
import { $PoseStack } from "@package/com/mojang/blaze3d/vertex";
import { $DebugRenderer$SimpleDebugRenderer } from "@package/net/minecraft/client/renderer/debug";

declare module "@package/travelers/client/debug" {
    export class $TravelersPathfindingRenderer implements $DebugRenderer$SimpleDebugRenderer {
        render(arg0: $PoseStack, arg1: $MultiBufferSource_, arg2: number, arg3: number, arg4: number): void;
        addPath(arg0: number, arg1: $TravelersPath, arg2: number): void;
        clear(): void;
        constructor();
    }
}
