import { $File_ } from "@package/java/io";
import { $ChunkPos, $Level, $Level_ } from "@package/net/minecraft/world/level";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Biome_ } from "@package/net/minecraft/world/level/biome";
import { $SurveyorExploration, $WorldSummary } from "@package/folk/sisby/surveyor";
import { $LevelChunk } from "@package/net/minecraft/world/level/chunk";
import { $Comparator, $List, $Map_, $Map, $Set, $BitSet } from "@package/java/util";
import { $Function_ } from "@package/java/util/function";
import { $ServerPlayer, $ServerLevel } from "@package/net/minecraft/server/level";
import { $FriendlyByteBuf } from "@package/net/minecraft/network";
import { $RegistryPalette, $RegionPos, $RegionPos_, $RegistryPalette$ValueView } from "@package/folk/sisby/surveyor/util";
import { $ResourceKey_ } from "@package/net/minecraft/resources";
import { $S2CUpdateRegionPacket, $S2CUpdateRegionPacket_ } from "@package/folk/sisby/surveyor/packet";
import { $Block_ } from "@package/net/minecraft/world/level/block";
import { $Iterable_, $Record } from "@package/java/lang";

declare module "@package/folk/sisby/surveyor/terrain" {
    export class $LayerSummary$Raw extends $Record {
        exists(): $BitSet;
        blocks(): number[];
        biomes(): number[];
        waterDepths(): number[];
        lightLevels(): number[];
        waterLights(): number[];
        depths(): number[];
        constructor(exists: $BitSet, depths: number[], biomes: number[], blocks: number[], lightLevels: number[], waterDepths: number[], waterLights: number[]);
    }
    /**
     * Values that may be interpreted as {@link $LayerSummary$Raw}.
     */
    export type $LayerSummary$Raw_ = { exists?: $BitSet, lightLevels?: number[], depths?: number[], waterDepths?: number[], biomes?: number[], waterLights?: number[], blocks?: number[],  } | [exists?: $BitSet, lightLevels?: number[], depths?: number[], waterDepths?: number[], biomes?: number[], waterLights?: number[], blocks?: number[], ];
    export class $RegionSummary {
        get(pos: $ChunkPos): $ChunkSummary;
        contains(pos: $ChunkPos): boolean;
        save(unload: boolean): void;
        isLoaded(): boolean;
        isDirty(): boolean;
        static fromEmpty(folder: $File_, summary: $WorldSummary, regionPos: $RegionPos_): $RegionSummary;
        static fromFile(file: $File_, summary: $WorldSummary, regionPos: $RegionPos_): $RegionSummary;
        putChunk(world: $Level_, chunk: $LevelChunk): void;
        isUnloaded(world: $Level_): boolean;
        getBiomePalette(): $RegistryPalette$ValueView;
        getBlockPalette(): $RegistryPalette$ValueView;
        bitSet(): $BitSet;
        readUpdatePacket(packet: $S2CUpdateRegionPacket_): $BitSet;
        createUpdatePacket(dimension: $ResourceKey_<$Level>, shared: boolean, regionPos: $RegionPos_, set: $BitSet): $S2CUpdateRegionPacket;
        static mapIterable<T, O>(palette: $Iterable_<T>, mapper: $Function_<T, O>): $List<O>;
        static KEY_BIOME_FOLIAGE: string;
        static KEY_BLOCKS: string;
        static KEY_BIOME_WATER: string;
        static KEY_BIOME_GRASS: string;
        static KEY_CHUNKS: string;
        static KEY_BLOCK_COLORS: string;
        static KEY_BIOMES: string;
        get loaded(): boolean;
        get dirty(): boolean;
        get biomePalette(): $RegistryPalette$ValueView;
        get blockPalette(): $RegistryPalette$ValueView;
    }
    export class $ChunkSummary {
        writeBuf(buf: $FriendlyByteBuf): void;
        remap(biomeRemap: $Map_<number, number>, blockRemap: $Map_<number, number>): void;
        writeNbt(nbt: $CompoundTag_): $CompoundTag;
        toSingleLayerBelow(minY: number, depthsAbove: number[], worldHeight: number): $LayerSummary$Raw;
        getAirCount(): number;
        toSingleLayer(minY: number, maxY: number, worldHeight: number): $LayerSummary$Raw;
        static KEY_AIR_COUNT: string;
        static MINIMUM_AIR_DEPTH: number;
        static KEY_LAYERS: string;
        constructor(buf: $FriendlyByteBuf);
        constructor(nbt: $CompoundTag_);
        constructor(world: $Level_, chunk: $LevelChunk, layerHeights: number[], biomePalette: $RegistryPalette<$Biome_>, blockPalette: $RegistryPalette<$Block_>, countAir: boolean);
        get airCount(): number;
    }
    export class $WorldTerrain {
        get(pos: $ChunkPos): $ChunkSummary;
        put(world: $Level_, chunk: $LevelChunk): void;
        static load(summary: $WorldSummary, folder: $File_): $WorldTerrain;
        static of(world: $Level_): $WorldTerrain;
        contains(pos: $ChunkPos): boolean;
        save(world: $Level_): number;
        isDirty(): boolean;
        getRegion(regionPos: $RegionPos_): $RegionSummary;
        static toKeys(bitSets: $Map_<$RegionPos_, $BitSet>, regionComparator: $Comparator<$RegionPos_>): $Set<$ChunkPos>;
        static toKeys(bitSets: $Map_<$RegionPos_, $BitSet>): $Set<$ChunkPos>;
        static toKeys(bitSets: $Map_<$RegionPos_, $BitSet>, originChunk: $ChunkPos): $Set<$ChunkPos>;
        getBiomePalette(pos: $ChunkPos): $RegistryPalette$ValueView;
        getBlockPalette(pos: $ChunkPos): $RegistryPalette$ValueView;
        static onTick(world: $ServerLevel): void;
        bitSet(exploration: $SurveyorExploration): $Map<$RegionPos, $BitSet>;
        serverTick(world: $ServerLevel): void;
        static onChunkUnload(world: $Level_, chunk: $LevelChunk): void;
        queueUpdate(regionPos: $RegionPos_, set: $BitSet, player: $ServerPlayer): void;
        sendUpdateForRegion(regionPos: $RegionPos_, player: $ServerPlayer, set: $BitSet): void;
        static onChunkLoad(world: $Level_, chunk: $LevelChunk): void;
        constructor(summary: $WorldSummary, regions: $Map_<$RegionPos_, $RegionSummary>, folder: $File_);
        get dirty(): boolean;
    }
}
