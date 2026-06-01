import { $Long2IntOpenHashMap } from "@package/it/unimi/dsi/fastutil/longs";
import { $RenderSectionManager } from "@package/net/caffeinemc/mods/sodium/client/render/chunk";

declare module "@package/me/cortex/voxy/client/mixin/sodium" {
    export class $AccessorChunkTracker {
    }
    export interface $AccessorChunkTracker {
        getChunkStatus(): $Long2IntOpenHashMap;
        get chunkStatus(): $Long2IntOpenHashMap;
    }
    /**
     * Values that may be interpreted as {@link $AccessorChunkTracker}.
     */
    export type $AccessorChunkTracker_ = (() => $Long2IntOpenHashMap);
    export class $AccessorSodiumWorldRenderer {
    }
    export interface $AccessorSodiumWorldRenderer {
        getRenderSectionManager(): $RenderSectionManager;
        get renderSectionManager(): $RenderSectionManager;
    }
    /**
     * Values that may be interpreted as {@link $AccessorSodiumWorldRenderer}.
     */
    export type $AccessorSodiumWorldRenderer_ = (() => $RenderSectionManager);
}
