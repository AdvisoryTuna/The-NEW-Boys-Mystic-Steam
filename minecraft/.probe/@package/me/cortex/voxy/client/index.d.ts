import { $LevelChunk } from "@package/net/minecraft/world/level/chunk";
export * as core from "@package/me/cortex/voxy/client/core";
export * as mixin from "@package/me/cortex/voxy/client/mixin";

declare module "@package/me/cortex/voxy/client" {
    export class $ICheekyClientChunkCache {
    }
    export interface $ICheekyClientChunkCache {
        voxy$cheekyGetChunk(arg0: number, arg1: number): $LevelChunk;
    }
    /**
     * Values that may be interpreted as {@link $ICheekyClientChunkCache}.
     */
    export type $ICheekyClientChunkCache_ = ((arg0: number, arg1: number) => $LevelChunk);
}
