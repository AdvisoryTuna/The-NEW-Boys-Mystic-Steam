import { $File_ } from "@package/java/io";
import { $ChunkPos, $Level_ } from "@package/net/minecraft/world/level";
import { $TagKey, $TagKey_ } from "@package/net/minecraft/tags";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $SurveyorExploration, $WorldSummary } from "@package/folk/sisby/surveyor";
import { $LevelChunk } from "@package/net/minecraft/world/level/chunk";
import { $Multimap } from "@package/com/google/common/collect";
import { $List, $Map_, $Map, $Collection_, $List_, $Collection } from "@package/java/util";
import { $ServerLevel } from "@package/net/minecraft/server/level";
import { $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $RegionPos_ } from "@package/folk/sisby/surveyor/util";
import { $ResourceKey_, $ResourceKey } from "@package/net/minecraft/resources";
import { $S2CStructuresAddedPacket_, $S2CStructuresAddedPacket } from "@package/folk/sisby/surveyor/packet";
import { $StructurePieceSerializationContext_, $StructurePieceType_ } from "@package/net/minecraft/world/level/levelgen/structure/pieces";
import { $StructurePiece, $StructureType, $StructureStart, $BoundingBox, $Structure } from "@package/net/minecraft/world/level/levelgen/structure";

declare module "@package/folk/sisby/surveyor/structure" {
    export class $WorldStructures {
        get(key: $ResourceKey_<$Structure>, pos: $ChunkPos): $StructureStartSummary;
        put(world: $ServerLevel, start: $StructureStart): void;
        put(key: $ResourceKey_<$Structure>, pos: $ChunkPos, start: $StructureStartSummary, type: $ResourceKey_<$StructureType<never>>, tagKeys: $Collection_<$TagKey_<$Structure>>): void;
        static load(summary: $WorldSummary, folder: $File_): $WorldStructures;
        static of(world: $Level_): $WorldStructures;
        contains(key: $ResourceKey_<$Structure>, pos: $ChunkPos): boolean;
        contains(world: $Level_, start: $StructureStart): boolean;
        keySet(exploration: $SurveyorExploration): $Multimap<$ResourceKey<$Structure>, $ChunkPos>;
        save(folder: $File_): number;
        getType(key: $ResourceKey_<$Structure>): $ResourceKey<$StructureType<never>>;
        isDirty(): boolean;
        static onStructurePlace(world: $ServerLevel, start: $StructureStart): void;
        asMap(exploration: $SurveyorExploration): $Map<$ResourceKey<$Structure>, $Map<$ChunkPos, $StructureStartSummary>>;
        static readStructurePieceNbt(nbt: $CompoundTag_): $StructurePieceSummary;
        getTags(key: $ResourceKey_<$Structure>): $Collection<$TagKey<$Structure>>;
        static onChunkLoad(world: $ServerLevel, chunk: $LevelChunk): void;
        readUpdatePacket(packet: $S2CStructuresAddedPacket_): $Multimap<$ResourceKey<$Structure>, $ChunkPos>;
        createUpdatePacket(shared: boolean, keySet: $Multimap<$ResourceKey_<$Structure>, $ChunkPos>): $S2CStructuresAddedPacket;
        static KEY_TYPE: string;
        static KEY_STRUCTURES: string;
        static KEY_TAGS: string;
        constructor(summary: $WorldSummary, regions: $Map_<$RegionPos_, $RegionStructureSummary>, structureTypes: $Map_<$ResourceKey_<$Structure>, $ResourceKey_<$StructureType<never>>>, structureTags: $Multimap<$ResourceKey_<$Structure>, $TagKey_<$Structure>>);
        get dirty(): boolean;
    }
    export class $RegionStructureSummary {
        get(key: $ResourceKey_<$Structure>, pos: $ChunkPos): $StructureStartSummary;
        put(world: $ServerLevel, start: $StructureStart): void;
        put(key: $ResourceKey_<$Structure>, pos: $ChunkPos, summary: $StructureStartSummary): void;
        contains(key: $ResourceKey_<$Structure>, pos: $ChunkPos): boolean;
        contains(world: $Level_, start: $StructureStart): boolean;
        keySet(): $Multimap<$ResourceKey<$Structure>, $ChunkPos>;
        isDirty(): boolean;
        static readStructurePieceNbt(nbt: $CompoundTag_): $StructurePieceSummary;
        static KEY_PIECES: string;
        static KEY_STRUCTURES: string;
        static KEY_STARTS: string;
        get dirty(): boolean;
    }
    export class $StructurePieceSummary extends $StructurePiece {
        static fromPiece(context: $StructurePieceSerializationContext_, piece: $StructurePiece, withNbt: boolean): $StructurePieceSummary;
        toNbt(): $CompoundTag;
        getPieceNbt(): $CompoundTag;
        boundingBox: $BoundingBox;
        genDepth: number;
        static CAVE_AIR: $BlockState;
        constructor(type: $StructurePieceType_, chainLength: number, boundingBox: $BoundingBox, pieceNbt: $CompoundTag_);
        constructor(nbt: $CompoundTag_);
        get pieceNbt(): $CompoundTag;
    }
    export class $StructureStartSummary {
        getChildren(): $List<$StructurePieceSummary>;
        getBoundingBox(): $BoundingBox;
        constructor(children: $List_<$StructurePieceSummary>);
        get children(): $List<$StructurePieceSummary>;
        get boundingBox(): $BoundingBox;
    }
}
