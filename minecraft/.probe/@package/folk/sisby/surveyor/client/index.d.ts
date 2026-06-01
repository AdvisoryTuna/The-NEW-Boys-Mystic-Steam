import { $File } from "@package/java/io";
import { $ChunkPos, $Level } from "@package/net/minecraft/world/level";
import { $LongSet } from "@package/it/unimi/dsi/fastutil/longs";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $WorldLandmarks, $Landmark, $Landmark_ } from "@package/folk/sisby/surveyor/landmark";
import { $SurveyorExploration, $PlayerSummary, $WorldSummary } from "@package/folk/sisby/surveyor";
import { $Multimap, $Table } from "@package/com/google/common/collect";
import { $UUID, $Map_, $Map, $Set, $BitSet, $UUID_, $Set_ } from "@package/java/util";
import { $ClientPacketListener } from "@package/net/minecraft/client/multiplayer";
import { $RegionPos, $RegionPos_ } from "@package/folk/sisby/surveyor/util";
import { $GameProfile } from "@package/com/mojang/authlib";
import { $ResourceLocation_, $ResourceKey_, $ResourceKey, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Record } from "@package/java/lang";
import { $Structure } from "@package/net/minecraft/world/level/levelgen/structure";

declare module "@package/folk/sisby/surveyor/client" {
    export class $ClientSummary {
        static of(handler: $ClientPacketListener): $ClientSummary;
        connect(): void;
        disconnect(): void;
        getWorld(dimension: $ResourceKey_<$Level>): $WorldSummary;
        leaveWorld(dimension: $ResourceKey_<$Level>): void;
        players(group: $Set_<$UUID_>): $Map<$UUID, $PlayerSummary>;
        matchSummaries(summaries: $Map_<$UUID_, $PlayerSummary>): void;
        mergeSummaries(summaries: $Map_<$UUID_, $PlayerSummary>): void;
        shared: $SurveyorClient$ClientExploration;
        static KEY_SHARED: string;
        saveFile: $File;
        personal: $SurveyorClient$ClientExploration;
        constructor(biomeSeed: number, handler: $ClientPacketListener);
    }
    export class $SurveyorNetworkHandler {
    }
    export interface $SurveyorNetworkHandler {
        getProfile(): $GameProfile;
        surveyor$getSummary(): $ClientSummary;
        get profile(): $GameProfile;
    }
    export class $SurveyorClient$ClientExploration extends $Record implements $SurveyorExploration {
        groupPlayers(): $Set<$UUID>;
        personal(): boolean;
        starts(): $Table<$ResourceKey<$Level>, $ResourceKey<$Structure>, $LongSet>;
        chunks(): $Table<$ResourceKey<$Level>, $RegionPos, $BitSet>;
        mergeRegion(dimension: $ResourceKey_<$Level>, regionPos: $RegionPos_, chunks: $BitSet, updateClient: boolean): void;
        addStructure(dimension: $ResourceKey_<$Level>, structureKey: $ResourceKey_<$Structure>, pos: $ChunkPos): void;
        sharedPlayers(): $Set<$UUID>;
        addChunk(dimension: $ResourceKey_<$Level>, pos: $ChunkPos, updateClient: boolean): void;
        limit(dimension: $ResourceKey_<$Level>, starts: $Multimap<$ResourceKey_<$Structure>, $ChunkPos>): $Multimap<$ResourceKey<$Structure>, $ChunkPos>;
        limit(dimension: $ResourceKey_<$Level>, landmarks: $Table<$UUID_, $ResourceLocation_, $Landmark_>): $Table<$UUID, $ResourceLocation, $Landmark>;
        limit(dimension: $ResourceKey_<$Level>, chunks: $Map_<$RegionPos_, $BitSet>): $Map<$RegionPos, $BitSet>;
        limit(dimension: $ResourceKey_<$Level>, regionPos: $RegionPos_, chunks: $BitSet): $BitSet;
        limit(dimension: $ResourceKey_<$Level>, landmarks: $WorldLandmarks, keys: $Multimap<$UUID_, $ResourceLocation_>): $Multimap<$UUID, $ResourceLocation>;
        write(nbt: $CompoundTag_): $CompoundTag;
        read(nbt: $CompoundTag_): void;
        copyFrom(oldExploration: $SurveyorExploration): void;
        chunkCount(): number;
        updateClientForAddStructure(summary: $WorldSummary, structureKey: $ResourceKey_<$Structure>, pos: $ChunkPos): void;
        updateClientForAddChunk(summary: $WorldSummary, chunkPos: $ChunkPos): void;
        updateClientForLandmarks(summary: $WorldSummary): void;
        updateClientForMergeRegion(summary: $WorldSummary, regionPos: $RegionPos_, chunks: $BitSet): void;
        exploredStructure(dimension: $ResourceKey_<$Level>, structure: $ResourceKey_<$Structure>, pos: $ChunkPos): boolean;
        exploredChunk(dimension: $ResourceKey_<$Level>, pos: $ChunkPos): boolean;
        structureCount(): number;
        replaceTerrain(chunks: $Table<$ResourceKey_<$Level>, $RegionPos_, $BitSet>, updateClient: boolean): void;
        mergeStructures(dimension: $ResourceKey_<$Level>, structureKey: $ResourceKey_<$Structure>, starts: $LongSet): void;
        exploredLandmark(dimension: $ResourceKey_<$Level>, landmark: $Landmark_): boolean;
        replaceStructures(starts: $Table<$ResourceKey_<$Level>, $ResourceKey_<$Structure>, $LongSet>): void;
        constructor(groupPlayers: $Set_<$UUID_>, chunks: $Table<$ResourceKey_<$Level>, $RegionPos_, $BitSet>, starts: $Table<$ResourceKey_<$Level>, $ResourceKey_<$Structure>, $LongSet>);
    }
    /**
     * Values that may be interpreted as {@link $SurveyorClient$ClientExploration}.
     */
    export type $SurveyorClient$ClientExploration_ = { groupPlayers?: $Set_<$UUID_>, chunks?: $Table<$ResourceKey_<$Level>, $RegionPos_, $BitSet>, starts?: $Table<$ResourceKey_<$Level>, $ResourceKey_<$Structure>, $LongSet>,  } | [groupPlayers?: $Set_<$UUID_>, chunks?: $Table<$ResourceKey_<$Level>, $RegionPos_, $BitSet>, starts?: $Table<$ResourceKey_<$Level>, $ResourceKey_<$Structure>, $LongSet>, ];
}
