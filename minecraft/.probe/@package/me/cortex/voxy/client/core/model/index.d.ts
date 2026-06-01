import { $SoftwareModelTextureBakery } from "@package/me/cortex/voxy/client/core/model/bakery";
import { $Object2IntMap } from "@package/it/unimi/dsi/fastutil/objects";
import { $Mapper, $Mapper$BiomeEntry } from "@package/me/cortex/voxy/common/world/other";
import { $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $List_ } from "@package/java/util";

declare module "@package/me/cortex/voxy/client/core/model" {
    export class $ModelBakerySubsystem {
        shutdown(): void;
        tick(totalBudget: number): void;
        addDebugData(debug: $List_<string>): void;
        areQueuesEmpty(): boolean;
        addBiome(biomeEntry: $Mapper$BiomeEntry): void;
        requestBlockBake(blockId: number): void;
        getProcessingCount(): number;
        getStore(): $ModelStore;
        factory: $ModelFactory;
        constructor(mapper: $Mapper);
        get processingCount(): number;
        get store(): $ModelStore;
    }
    export class $ModelFactory {
        addEntry(blockId: number): boolean;
        free(): void;
        getModelId(blockId: number): number;
        getModelMetadataFromClientId(clientId: number): number;
        addBiome(biome: $Mapper$BiomeEntry): void;
        getFluidClientStateId(clientBlockStateId: number): number;
        setCustomBlockStateMapping(mapping: $Object2IntMap<$BlockState_>): void;
        processAllThings(): void;
        getBakedCount(): number;
        getInflightCount(): number;
        processUploads(): void;
        _unsafeRawAccess(): number[];
        hasModelForBlockId(blockId: number): boolean;
        static MODEL_TEXTURE_SIZE: number;
        bakery2: $SoftwareModelTextureBakery;
        static LAYERS: number;
        constructor(mapper: $Mapper, storage: $ModelStore);
        set customBlockStateMapping(value: $Object2IntMap<$BlockState_>);
        get bakedCount(): number;
        get inflightCount(): number;
    }
    export class $ModelStore {
        free(): void;
        bind(modelBindingIndex: number, colourBindingIndex: number, textureBindingIndex: number): void;
        static MODEL_SIZE: number;
        blockSampler: number;
        constructor();
    }
}
