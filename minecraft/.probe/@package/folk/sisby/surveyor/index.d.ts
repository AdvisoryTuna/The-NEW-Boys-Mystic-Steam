import { $File_ } from "@package/java/io";
import { $WorldStructures } from "@package/folk/sisby/surveyor/structure";
import { $ChunkPos, $Level, $Level_ } from "@package/net/minecraft/world/level";
import { $LongSet } from "@package/it/unimi/dsi/fastutil/longs";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $WorldLandmarks, $Landmark, $Landmark_ } from "@package/folk/sisby/surveyor/landmark";
import { $ServerGamePacketListenerImpl } from "@package/net/minecraft/server/network";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $WorldTerrain } from "@package/folk/sisby/surveyor/terrain";
import { $Multimap, $Table } from "@package/com/google/common/collect";
import { $UUID, $Map_, $Map, $Set, $BitSet, $UUID_, $Set_ } from "@package/java/util";
import { $NetworkMode_ } from "@package/folk/sisby/surveyor/config";
import { $RegistryAccess } from "@package/net/minecraft/core";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $RegionPos, $RegionPos_ } from "@package/folk/sisby/surveyor/util";
import { $ResourceLocation_, $ResourceKey_, $ResourceKey, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Structure } from "@package/net/minecraft/world/level/levelgen/structure";
import { $Vec3 } from "@package/net/minecraft/world/phys";
import { $PacketSender } from "@package/net/fabricmc/fabric/api/networking/v1";
export * as structure from "@package/folk/sisby/surveyor/structure";
export * as landmark from "@package/folk/sisby/surveyor/landmark";
export * as packet from "@package/folk/sisby/surveyor/packet";
export * as config from "@package/folk/sisby/surveyor/config";
export * as util from "@package/folk/sisby/surveyor/util";
export * as terrain from "@package/folk/sisby/surveyor/terrain";
export * as client from "@package/folk/sisby/surveyor/client";

declare module "@package/folk/sisby/surveyor" {
    export class $PlayerSummary$ServerPlayerEntitySummary extends $PlayerSummary$PlayerEntitySummary implements $PlayerSummary {
        read(nbt: $CompoundTag_): void;
        copyExploration(oldSummary: $PlayerSummary$ServerPlayerEntitySummary): void;
        writeNbt(nbt: $CompoundTag_): void;
        constructor(player: $ServerPlayer);
    }
    export class $SurveyorServer {
    }
    export interface $SurveyorServer {
        surveyor$getSummary(): $ServerSummary;
    }
    /**
     * Values that may be interpreted as {@link $SurveyorServer}.
     */
    export type $SurveyorServer_ = (() => $ServerSummary);
    export class $PlayerSummary {
        static of(player: $ServerPlayer): $PlayerSummary;
        static of(uuid: $UUID_, server: $MinecraftServer): $PlayerSummary;
        static KEY_DATA: string;
        static KEY_USERNAME: string;
    }
    export interface $PlayerSummary {
        pos(): $Vec3;
        copyFrom(oldSummary: $PlayerSummary): void;
        username(): string;
        online(): boolean;
        viewDistance(): number;
        yaw(): number;
        dimension(): $ResourceKey<$Level>;
        exploration(): $SurveyorExploration;
    }
    export class $PlayerSummary$PlayerEntitySummary implements $PlayerSummary {
        pos(): $Vec3;
        username(): string;
        online(): boolean;
        viewDistance(): number;
        yaw(): number;
        dimension(): $ResourceKey<$Level>;
        exploration(): $SurveyorExploration;
        copyFrom(oldSummary: $PlayerSummary): void;
        constructor(player: $Player);
    }
    export class $WorldSummary {
        static of(world: $Level_): $WorldSummary;
        save(world: $Level_, folder: $File_, suppressLogs: boolean): void;
        isDirty(): boolean;
        manager(): $RegistryAccess;
        server(): $MinecraftServer;
        isClient(): boolean;
        dimension(): $ResourceKey<$Level>;
        world(): $Level;
        terrain(): $WorldTerrain;
        landmarks(): $WorldLandmarks;
        structures(): $WorldStructures;
        static enableStructures(): void;
        static enableLandmarks(): void;
        static enableTerrain(): void;
        constructor(server: $MinecraftServer, dimension: $ResourceKey_<$Level>, manager: $RegistryAccess, folder: $File_);
        get dirty(): boolean;
        get client(): boolean;
    }
    export class $SurveyorExploration {
        static of(player: $ServerPlayer): $SurveyorExploration;
        static of(player: $UUID_, server: $MinecraftServer): $SurveyorExploration;
        static ofShared(player: $ServerPlayer): $SurveyorExploration;
        static ofShared(player: $UUID_, server: $MinecraftServer): $SurveyorExploration;
        static KEY_EXPLORED_STRUCTURES: string;
        static KEY_EXPLORED_TERRAIN: string;
    }
    export interface $SurveyorExploration {
        limit(dimension: $ResourceKey_<$Level>, starts: $Multimap<$ResourceKey_<$Structure>, $ChunkPos>): $Multimap<$ResourceKey<$Structure>, $ChunkPos>;
        limit(dimension: $ResourceKey_<$Level>, landmarks: $Table<$UUID_, $ResourceLocation_, $Landmark_>): $Table<$UUID, $ResourceLocation, $Landmark>;
        limit(dimension: $ResourceKey_<$Level>, chunks: $Map_<$RegionPos_, $BitSet>): $Map<$RegionPos, $BitSet>;
        limit(dimension: $ResourceKey_<$Level>, regionPos: $RegionPos_, chunks: $BitSet): $BitSet;
        limit(dimension: $ResourceKey_<$Level>, landmarks: $WorldLandmarks, keys: $Multimap<$UUID_, $ResourceLocation_>): $Multimap<$UUID, $ResourceLocation>;
        write(nbt: $CompoundTag_): $CompoundTag;
        read(nbt: $CompoundTag_): void;
        copyFrom(oldExploration: $SurveyorExploration): void;
        chunkCount(): number;
        personal(): boolean;
        updateClientForAddStructure(summary: $WorldSummary, structureKey: $ResourceKey_<$Structure>, pos: $ChunkPos): void;
        starts(): $Table<$ResourceKey<$Level>, $ResourceKey<$Structure>, $LongSet>;
        updateClientForAddChunk(summary: $WorldSummary, chunkPos: $ChunkPos): void;
        updateClientForLandmarks(summary: $WorldSummary): void;
        updateClientForMergeRegion(summary: $WorldSummary, regionPos: $RegionPos_, chunks: $BitSet): void;
        chunks(): $Table<$ResourceKey<$Level>, $RegionPos, $BitSet>;
        mergeRegion(dimension: $ResourceKey_<$Level>, regionPos: $RegionPos_, chunks: $BitSet, updateClient: boolean): void;
        exploredStructure(dimension: $ResourceKey_<$Level>, structure: $ResourceKey_<$Structure>, pos: $ChunkPos): boolean;
        exploredChunk(dimension: $ResourceKey_<$Level>, pos: $ChunkPos): boolean;
        structureCount(): number;
        replaceTerrain(chunks: $Table<$ResourceKey_<$Level>, $RegionPos_, $BitSet>, updateClient: boolean): void;
        addStructure(dimension: $ResourceKey_<$Level>, structureKey: $ResourceKey_<$Structure>, pos: $ChunkPos): void;
        mergeStructures(dimension: $ResourceKey_<$Level>, structureKey: $ResourceKey_<$Structure>, starts: $LongSet): void;
        exploredLandmark(dimension: $ResourceKey_<$Level>, landmark: $Landmark_): boolean;
        sharedPlayers(): $Set<$UUID>;
        replaceStructures(starts: $Table<$ResourceKey_<$Level>, $ResourceKey_<$Structure>, $LongSet>): void;
        addChunk(dimension: $ResourceKey_<$Level>, pos: $ChunkPos, updateClient: boolean): void;
    }
    export class $ServerSummary {
        static load(server: $MinecraftServer): $ServerSummary;
        static of(server: $MinecraftServer): $ServerSummary;
        save(force: boolean, suppressLogs: boolean): void;
        isDirty(): boolean;
        groupPlayers(player: $UUID_): $Set<$PlayerSummary>;
        groupSize(player: $UUID_): number;
        updatePlayer(uuid: $UUID_, nbt: $CompoundTag_, online: boolean): void;
        getSharing(player: $UUID_, mode: $NetworkMode_, withSelf: boolean): $Set<$UUID>;
        getWorld(dimension: $ResourceKey_<$Level>): $WorldSummary;
        loadWorlds(): void;
        static loadShareGroups(server: $MinecraftServer): $Map<$UUID, $Set<$UUID>>;
        createPlayer(player: $ServerPlayer): void;
        getPositionGroups(): $Set<$Set<$UUID>>;
        getGroupSummaries(player: $UUID_): $Map<$UUID, $PlayerSummary>;
        getAllSummaries(): $Map<$UUID, $PlayerSummary>;
        getGroups(): $Set<$Set<$UUID>>;
        static onTick(server: $MinecraftServer): void;
        getGroup(player: $UUID_): $Set<$UUID>;
        getSharingExploration(player: $UUID_, mode: $NetworkMode_, withSelf: boolean): $SurveyorExploration;
        getServer(): $MinecraftServer;
        static onPlayerJoin(handler: $ServerGamePacketListenerImpl, sender: $PacketSender, server: $MinecraftServer): void;
        leaveGroup(player: $UUID_): void;
        joinGroup(player1: $UUID_, player2: $UUID_): void;
        getExploration(player: $UUID_): $SurveyorExploration;
        getSharingPlayers(player: $UUID_, mode: $NetworkMode_, withSelf: boolean): $Set<$ServerPlayer>;
        getPlayer(uuid: $UUID_): $PlayerSummary;
        static HOST: $UUID;
        static KEY_GROUPS: string;
        constructor(server: $MinecraftServer, offlineSummaries: $Map_<$UUID_, $PlayerSummary>, shareGroups: $Map_<$UUID_, $Set_<$UUID_>>);
        get dirty(): boolean;
        get positionGroups(): $Set<$Set<$UUID>>;
        get allSummaries(): $Map<$UUID, $PlayerSummary>;
        get groups(): $Set<$Set<$UUID>>;
        get server(): $MinecraftServer;
    }
    export class $SurveyorPlayer {
    }
    export interface $SurveyorPlayer {
        surveyor$getSummary(): $PlayerSummary;
    }
    /**
     * Values that may be interpreted as {@link $SurveyorPlayer}.
     */
    export type $SurveyorPlayer_ = (() => $PlayerSummary);
}
