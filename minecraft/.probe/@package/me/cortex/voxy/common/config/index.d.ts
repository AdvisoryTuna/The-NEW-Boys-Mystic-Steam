import { $Int2ObjectOpenHashMap } from "@package/it/unimi/dsi/fastutil/ints";
import { $LongConsumer, $LongConsumer_ } from "@package/java/util/function";
import { $ByteBuffer } from "@package/java/nio";
export * as section from "@package/me/cortex/voxy/common/config/section";

declare module "@package/me/cortex/voxy/common/config" {
    export class $IMappingStorage {
    }
    export interface $IMappingStorage {
        flush(): void;
        close(): void;
        putIdMapping(arg0: number, arg1: $ByteBuffer): void;
        getIdMappingsData(): $Int2ObjectOpenHashMap<number[]>;
        get idMappingsData(): $Int2ObjectOpenHashMap<number[]>;
    }
    export class $IStoredSectionPositionIterator {
    }
    export interface $IStoredSectionPositionIterator {
        iteratePositions(arg0: number, arg1: $LongConsumer_): void;
    }
    /**
     * Values that may be interpreted as {@link $IStoredSectionPositionIterator}.
     */
    export type $IStoredSectionPositionIterator_ = ((arg0: number, arg1: $LongConsumer) => void);
}
