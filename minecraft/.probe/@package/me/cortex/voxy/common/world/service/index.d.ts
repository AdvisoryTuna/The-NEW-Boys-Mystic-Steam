import { $WorldEngine } from "@package/me/cortex/voxy/common/world";
import { $WorldIdentifier } from "@package/me/cortex/voxy/commonImpl";
import { $LevelChunkSection, $LevelChunk, $DataLayer } from "@package/net/minecraft/world/level/chunk";
import { $ServiceManager } from "@package/me/cortex/voxy/common/thread";

declare module "@package/me/cortex/voxy/common/world/service" {
    export class $VoxelIngestService {
        shutdown(): void;
        getTaskCount(): number;
        static rawIngest(id: $WorldIdentifier, section: $LevelChunkSection, x: number, y: number, z: number, bl: $DataLayer, sl: $DataLayer): boolean;
        static rawIngest(engine: $WorldEngine, section: $LevelChunkSection, x: number, y: number, z: number, bl: $DataLayer, sl: $DataLayer): boolean;
        static tryAutoIngestChunk(chunk: $LevelChunk): boolean;
        static tryIngestChunk(worldId: $WorldIdentifier, chunk: $LevelChunk): boolean;
        enqueueIngest(engine: $WorldEngine, chunk: $LevelChunk): boolean;
        constructor(pool: $ServiceManager);
        get taskCount(): number;
    }
}
