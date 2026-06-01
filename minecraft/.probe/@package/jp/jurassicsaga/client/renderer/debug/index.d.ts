import { $Int2ObjectMap } from "@package/it/unimi/dsi/fastutil/ints";
import { $MultiBufferSource_ } from "@package/net/minecraft/client/renderer";
import { $PoseStack } from "@package/com/mojang/blaze3d/vertex";
import { $Record } from "@package/java/lang";
import { $Vector3f } from "@package/org/joml";
import { $DebugRenderer$SimpleDebugRenderer } from "@package/net/minecraft/client/renderer/debug";

declare module "@package/jp/jurassicsaga/client/renderer/debug" {
    export class $TravelersTaskDebugRenderer$EntityGoalInfo extends $Record {
        timestamp(): number;
        entityPos(): $Vector3f;
        goal(): string;
        isLeader(): boolean;
        constructor(entityPos: $Vector3f, goal: string, timestamp: number, isLeader: boolean);
        get leader(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $TravelersTaskDebugRenderer$EntityGoalInfo}.
     */
    export type $TravelersTaskDebugRenderer$EntityGoalInfo_ = { timestamp?: number, entityPos?: $Vector3f, goal?: string, isLeader?: boolean,  } | [timestamp?: number, entityPos?: $Vector3f, goal?: string, isLeader?: boolean, ];
    export class $TravelersTaskDebugRenderer implements $DebugRenderer$SimpleDebugRenderer {
        render(arg0: $PoseStack, arg1: $MultiBufferSource_, arg2: number, arg3: number, arg4: number): void;
        static addMe(arg0: number, arg1: $Vector3f, arg2: string, arg3: boolean): void;
        clear(): void;
        static goalSelectors: $Int2ObjectMap<$TravelersTaskDebugRenderer$EntityGoalInfo>;
        constructor();
    }
}
