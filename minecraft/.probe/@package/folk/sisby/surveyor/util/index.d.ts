import { $IntConsumer_ as $IntConsumer_$1, $IntSpliterator, $IntIterator, $IntIterable } from "@package/it/unimi/dsi/fastutil/ints";
import { $ChunkPos } from "@package/net/minecraft/world/level";
import { $IntConsumer_, $Consumer_, $BiConsumer_ } from "@package/java/util/function";
import { $BlockPos, $BlockPos_, $Registry, $IdMap } from "@package/net/minecraft/core";
import { $Codec } from "@package/com/mojang/serialization";
import { $Iterable_, $Record } from "@package/java/lang";
import { $ByteBuf } from "@package/io/netty/buffer";
import { $Spliterator, $Iterator, $Map_, $Map, $Set, $BitSet } from "@package/java/util";
import { $StreamCodec } from "@package/net/minecraft/network/codec";

declare module "@package/folk/sisby/surveyor/util" {
    export class $RegistryPalette$ValueView implements $IdMap<T> {
        size(): number;
        iterator(): $Iterator<T>;
        getId(value: T): number;
        registry(): $Registry<T>;
        byId(index: number): T;
        getIdOrThrow(arg0: T): number;
        byIdOrThrow(arg0: number): T;
        spliterator(): $Spliterator<T>;
        forEach(arg0: $Consumer_<T>): void;
        constructor(this$0: $RegistryPalette<any>);
        [Symbol.iterator](): Iterator<T>
    }
    export class $RegistryPalette<T> implements $IntIterable {
        get(index: number): number;
        iterator(): $IntIterator;
        find(value: number): number;
        view(): $RegistryPalette$ValueView;
        findOrAdd(value: number): number;
        findOrAdd(value: number): number;
        forEach(arg0: $IntConsumer_): void;
        /**
         * @deprecated
         */
        forEach(arg0: $Consumer_<number>): void;
        forEach(arg0: $IntConsumer_$1): void;
        intSpliterator(): $IntSpliterator;
        intIterator(): $IntIterator;
        spliterator(): $Spliterator<number>;
        constructor(registry: $Registry<number>);
    }
    export class $RegionPos extends $Record {
        static of(pos: number): $RegionPos;
        static of(pos: $ChunkPos): $RegionPos;
        static of(pos: $BlockPos_): $RegionPos;
        static of(pos: string): $RegionPos;
        x(): number;
        z(): number;
        toLong(): number;
        toChunk(relativeChunkX: number, relativeChunkZ: number): $ChunkPos;
        toChunk(bit: number): $ChunkPos;
        toChunk(): $ChunkPos;
        static chunkToBit(relativeChunkX: number, relativeChunkZ: number): number;
        static chunkToBit(pos: $ChunkPos): number;
        static bitToX(bit: number): number;
        static bitToZ(bit: number): number;
        toChunks(bits: $BitSet): $Set<$ChunkPos>;
        toChunks(): $Set<$ChunkPos>;
        forXZ(action: $BiConsumer_<number, number>): void;
        chunkZ(): number;
        chunkX(): number;
        static chunksToRegions(chunks: $Iterable_<$ChunkPos>): $Map<$RegionPos, $BitSet>;
        static regionToChunk(xz: number): number;
        static blockToRegion(xz: number): number;
        static chunkToRegion(xz: number): number;
        static chunkToBitSet(pos: $ChunkPos): $BitSet;
        static regionRelative(xz: number): number;
        static regionToBlock(xz: number): number;
        static regionsToChunks(chunks: $Map_<$RegionPos_, $BitSet>): $Set<$ChunkPos>;
        toBlock(y: number): $BlockPos;
        blockZ(): number;
        blockX(): number;
        static CHUNK_POWER: number;
        static CODEC: $Codec<$RegionPos>;
        static PACKET_CODEC: $StreamCodec<$ByteBuf, $RegionPos>;
        static BLOCK_SIZE: number;
        static CHUNK_AREA: number;
        static BLOCK_AREA: number;
        static CHUNK_SIZE: number;
        static BLOCK_POWER: number;
        constructor(x: number, z: number);
    }
    /**
     * Values that may be interpreted as {@link $RegionPos}.
     */
    export type $RegionPos_ = { x?: number, z?: number,  } | [x?: number, z?: number, ];
}
