import { $Level_, $Level } from "@package/net/minecraft/world/level";
import { $BooleanSupplier, $Supplier_ } from "@package/java/util/function";
import { $WorldEngine } from "@package/me/cortex/voxy/common/world";
import { $ResourceKey_, $ResourceKey } from "@package/net/minecraft/resources";
import { $VoxelIngestService } from "@package/me/cortex/voxy/common/world/service";
import { $IDataImporter } from "@package/me/cortex/voxy/commonImpl/importers";
import { $ServiceManager, $UnifiedServiceThreadPool } from "@package/me/cortex/voxy/common/thread";
import { $List_ } from "@package/java/util";
import { $DimensionType } from "@package/net/minecraft/world/level/dimension";
export * as importers from "@package/me/cortex/voxy/commonImpl/importers";

declare module "@package/me/cortex/voxy/commonImpl" {
    export class $IWorldGetIdentifier {
    }
    export interface $IWorldGetIdentifier {
        voxy$getIdentifier(): $WorldIdentifier;
    }
    /**
     * Values that may be interpreted as {@link $IWorldGetIdentifier}.
     */
    export type $IWorldGetIdentifier_ = (() => $WorldIdentifier);
    export class $VoxyInstance {
        shutdown(): void;
        getOrCreate(identifier: $WorldIdentifier): $WorldEngine;
        getOrCreate(identifier: $WorldIdentifier, incrementRef: boolean): $WorldEngine;
        isRunning(): boolean;
        cleanIdle(): void;
        addDebug(debug: $List_<string>): void;
        getNullable(identifier: $WorldIdentifier): $WorldEngine;
        getServiceManager(): $ServiceManager;
        getThreadPool(): $UnifiedServiceThreadPool;
        isIngestEnabled(worldId: $WorldIdentifier): boolean;
        getImportManager(): $ImportManager;
        getIngestService(): $VoxelIngestService;
        updateDedicatedThreads(): void;
        savingServiceRateLimiter: $BooleanSupplier;
        constructor();
        get running(): boolean;
        get serviceManager(): $ServiceManager;
        get threadPool(): $UnifiedServiceThreadPool;
        get importManager(): $ImportManager;
        get ingestService(): $VoxelIngestService;
    }
    export class $WorldIdentifier {
        static of(level: $Level_): $WorldIdentifier;
        static getWorldId(identifier: $WorldIdentifier): string;
        getWorldId(): string;
        static mixStafford13(seed: number): number;
        getNullable(): $WorldEngine;
        static ofEngine(level: $Level_): $WorldEngine;
        getLongHash(): number;
        static ofEngineNullable(level: $Level_): $WorldEngine;
        getOrCreateEngine(): $WorldEngine;
        biomeSeed: number;
        dimension: $ResourceKey<$DimensionType>;
        key: $ResourceKey<$Level>;
        constructor(key: $ResourceKey_<$Level>, biomeSeed: number, dimension: $ResourceKey_<$DimensionType>);
        get nullable(): $WorldEngine;
        get longHash(): number;
        get orCreateEngine(): $WorldEngine;
    }
    export class $ImportManager {
        tryRunImport(importer: $IDataImporter): boolean;
        cancelImport(engine: $WorldEngine): boolean;
        makeAndRunIfNone(engine: $WorldEngine, factory: $Supplier_<$IDataImporter>): boolean;
        constructor();
    }
}
