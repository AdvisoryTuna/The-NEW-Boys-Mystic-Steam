import { $ChunkPos, $Level } from "@package/net/minecraft/world/level";
import { $WorldStructures, $StructureStartSummary } from "@package/folk/sisby/surveyor/structure";
import { $TagKey, $TagKey_ } from "@package/net/minecraft/tags";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $Landmark_, $WorldLandmarks, $Landmark } from "@package/folk/sisby/surveyor/landmark";
import { $WorldSummary } from "@package/folk/sisby/surveyor";
import { $ChunkSummary, $RegionSummary } from "@package/folk/sisby/surveyor/terrain";
import { $Multimap, $Table } from "@package/com/google/common/collect";
import { $CustomPacketPayload$Type, $CustomPacketPayload } from "@package/net/minecraft/network/protocol/common/custom";
import { $UUID, $List, $Map_, $UUID_, $Collection_, $List_, $Map, $BitSet } from "@package/java/util";
import { $ClientboundCustomPayloadPacket, $ServerboundCustomPayloadPacket } from "@package/net/minecraft/network/protocol/common";
import { $NetworkMode_ } from "@package/folk/sisby/surveyor/config";
import { $Predicate_ } from "@package/java/util/function";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $RegistryFriendlyByteBuf, $FriendlyByteBuf } from "@package/net/minecraft/network";
import { $RegionPos, $RegionPos_ } from "@package/folk/sisby/surveyor/util";
import { $ResourceLocation_, $ResourceKey_, $ResourceKey, $ResourceLocation } from "@package/net/minecraft/resources";
import { $ByteBuf } from "@package/io/netty/buffer";
import { $Record } from "@package/java/lang";
import { $StructureType, $Structure } from "@package/net/minecraft/world/level/levelgen/structure";
import { $StreamCodec } from "@package/net/minecraft/network/codec";

declare module "@package/folk/sisby/surveyor/packet" {
    export class $S2CPacket {
    }
    export interface $S2CPacket extends $SurveyorPacket {
        send(server: $MinecraftServer): void;
        send(sender: $UUID_, server: $MinecraftServer, mode: $NetworkMode_, withSelf: boolean): void;
        send(sender: $UUID_, server: $MinecraftServer, filter: $Predicate_<$ServerPlayer>, mode: $NetworkMode_, withSelf: boolean): void;
        send(players: $Collection_<$ServerPlayer>): void;
        send(player: $ServerPlayer): void;
        send(sender: $UUID_, server: $MinecraftServer): void;
    }
    /**
     * Values that may be interpreted as {@link $S2CPacket}.
     */
    export type $S2CPacket_ = (() => void);
    export class $SyncLandmarksRemovedPacket extends $Record implements $SyncPacket {
        type(): $CustomPacketPayload$Type<$SyncLandmarksRemovedPacket>;
        static of(dimension: $ResourceKey_<$Level>, uuid: $UUID_, id: $ResourceLocation_): $SyncLandmarksRemovedPacket;
        dimension(): $ResourceKey<$Level>;
        landmarks(): $Multimap<$UUID, $ResourceLocation>;
        send(sender: $UUID_, summary: $WorldSummary, mode: $NetworkMode_, withSelf: boolean): void;
        send(): void;
        send(server: $MinecraftServer): void;
        send(sender: $UUID_, server: $MinecraftServer, mode: $NetworkMode_, withSelf: boolean): void;
        send(sender: $UUID_, server: $MinecraftServer, filter: $Predicate_<$ServerPlayer>, mode: $NetworkMode_, withSelf: boolean): void;
        send(players: $Collection_<$ServerPlayer>): void;
        send(player: $ServerPlayer): void;
        send(sender: $UUID_, server: $MinecraftServer): void;
        toPayloads(): $List<$SurveyorPacket>;
        toVanillaClientbound(): $ClientboundCustomPayloadPacket;
        toVanillaServerbound(): $ServerboundCustomPayloadPacket;
        static CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $SyncLandmarksRemovedPacket>;
        static ID: $CustomPacketPayload$Type<$SyncLandmarksRemovedPacket>;
        constructor(dimension: $ResourceKey_<$Level>, landmarks: $Multimap<$UUID_, $ResourceLocation_>);
    }
    /**
     * Values that may be interpreted as {@link $SyncLandmarksRemovedPacket}.
     */
    export type $SyncLandmarksRemovedPacket_ = { landmarks?: $Multimap<$UUID_, $ResourceLocation_>, dimension?: $ResourceKey_<$Level>,  } | [landmarks?: $Multimap<$UUID_, $ResourceLocation_>, dimension?: $ResourceKey_<$Level>, ];
    export class $S2CUpdateRegionPacket extends $Record implements $S2CPacket, $ShareFlagged<$S2CUpdateRegionPacket> {
        type(): $CustomPacketPayload$Type<$S2CUpdateRegionPacket>;
        static of(dimension: $ResourceKey_<$Level>, shared: boolean, regionPos: $RegionPos_, summary: $RegionSummary, keys: $BitSet): $S2CUpdateRegionPacket;
        set(): $BitSet;
        shared(): boolean;
        regionPos(): $RegionPos;
        toPayloads(): $List<$SurveyorPacket>;
        withShared(shared: boolean): $S2CUpdateRegionPacket;
        dimension(): $ResourceKey<$Level>;
        chunks(): $List<$ChunkSummary>;
        blockPalette(): $List<number>;
        biomePalette(): $List<number>;
        send(server: $MinecraftServer): void;
        send(sender: $UUID_, server: $MinecraftServer, mode: $NetworkMode_, withSelf: boolean): void;
        send(sender: $UUID_, server: $MinecraftServer, filter: $Predicate_<$ServerPlayer>, mode: $NetworkMode_, withSelf: boolean): void;
        send(players: $Collection_<$ServerPlayer>): void;
        send(player: $ServerPlayer): void;
        send(sender: $UUID_, server: $MinecraftServer): void;
        toVanillaClientbound(): $ClientboundCustomPayloadPacket;
        toVanillaServerbound(): $ServerboundCustomPayloadPacket;
        static CODEC: $StreamCodec<$FriendlyByteBuf, $S2CUpdateRegionPacket>;
        static ID: $CustomPacketPayload$Type<$S2CUpdateRegionPacket>;
        constructor(dimension: $ResourceKey_<$Level>, shared: boolean, regionPos: $RegionPos_, biomePalette: $List_<number>, blockPalette: $List_<number>, set: $BitSet, chunks: $List_<$ChunkSummary>);
    }
    /**
     * Values that may be interpreted as {@link $S2CUpdateRegionPacket}.
     */
    export type $S2CUpdateRegionPacket_ = { shared?: boolean, set?: $BitSet, biomePalette?: $List_<number>, blockPalette?: $List_<number>, chunks?: $List_<$ChunkSummary>, dimension?: $ResourceKey_<$Level>, regionPos?: $RegionPos_,  } | [shared?: boolean, set?: $BitSet, biomePalette?: $List_<number>, blockPalette?: $List_<number>, chunks?: $List_<$ChunkSummary>, dimension?: $ResourceKey_<$Level>, regionPos?: $RegionPos_, ];
    export class $ShareFlagged<T extends $S2CPacket> {
    }
    export interface $ShareFlagged<T extends $S2CPacket> {
        withShared(arg0: boolean): T;
    }
    /**
     * Values that may be interpreted as {@link $ShareFlagged}.
     */
    export type $ShareFlagged_<T> = ((arg0: boolean) => T);
    export class $SyncLandmarksAddedPacket extends $Record implements $SyncPacket {
        type(): $CustomPacketPayload$Type<$SyncLandmarksAddedPacket>;
        static of(keySet: $Multimap<$UUID_, $ResourceLocation_>, summary: $WorldLandmarks): $SyncLandmarksAddedPacket;
        toPayloads(): $List<$SurveyorPacket>;
        dimension(): $ResourceKey<$Level>;
        landmarks(): $Table<$UUID, $ResourceLocation, $Landmark>;
        send(sender: $UUID_, summary: $WorldSummary, mode: $NetworkMode_, withSelf: boolean): void;
        send(): void;
        send(server: $MinecraftServer): void;
        send(sender: $UUID_, server: $MinecraftServer, mode: $NetworkMode_, withSelf: boolean): void;
        send(sender: $UUID_, server: $MinecraftServer, filter: $Predicate_<$ServerPlayer>, mode: $NetworkMode_, withSelf: boolean): void;
        send(players: $Collection_<$ServerPlayer>): void;
        send(player: $ServerPlayer): void;
        send(sender: $UUID_, server: $MinecraftServer): void;
        toVanillaClientbound(): $ClientboundCustomPayloadPacket;
        toVanillaServerbound(): $ServerboundCustomPayloadPacket;
        static CODEC: $StreamCodec<$ByteBuf, $SyncLandmarksAddedPacket>;
        static ID: $CustomPacketPayload$Type<$SyncLandmarksAddedPacket>;
        constructor(dimension: $ResourceKey_<$Level>, landmarks: $Table<$UUID_, $ResourceLocation_, $Landmark_>);
    }
    /**
     * Values that may be interpreted as {@link $SyncLandmarksAddedPacket}.
     */
    export type $SyncLandmarksAddedPacket_ = { landmarks?: $Table<$UUID_, $ResourceLocation_, $Landmark_>, dimension?: $ResourceKey_<$Level>,  } | [landmarks?: $Table<$UUID_, $ResourceLocation_, $Landmark_>, dimension?: $ResourceKey_<$Level>, ];
    export class $SurveyorPacket {
        static MAX_PAYLOAD_SIZE: number;
    }
    export interface $SurveyorPacket extends $CustomPacketPayload {
        toPayloads(): $List<$SurveyorPacket>;
    }
    /**
     * Values that may be interpreted as {@link $SurveyorPacket}.
     */
    export type $SurveyorPacket_ = (() => void);
    export class $S2CStructuresAddedPacket extends $Record implements $S2CPacket, $ShareFlagged<$S2CStructuresAddedPacket> {
        type(): $CustomPacketPayload$Type<$S2CStructuresAddedPacket>;
        static of(shared: boolean, key: $ResourceKey_<$Structure>, pos: $ChunkPos, structures: $WorldStructures): $S2CStructuresAddedPacket;
        static of(shared: boolean, starts: $Multimap<$ResourceKey_<$Structure>, $ChunkPos>, structures: $WorldStructures): $S2CStructuresAddedPacket;
        types(): $Map<$ResourceKey<$Structure>, $ResourceKey<$StructureType<never>>>;
        shared(): boolean;
        tags(): $Multimap<$ResourceKey<$Structure>, $TagKey<$Structure>>;
        toPayloads(): $List<$SurveyorPacket>;
        dimension(): $ResourceKey<$Level>;
        starts(): $Table<$ResourceKey<$Structure>, $ChunkPos, $StructureStartSummary>;
        send(server: $MinecraftServer): void;
        send(sender: $UUID_, server: $MinecraftServer, mode: $NetworkMode_, withSelf: boolean): void;
        send(sender: $UUID_, server: $MinecraftServer, filter: $Predicate_<$ServerPlayer>, mode: $NetworkMode_, withSelf: boolean): void;
        send(players: $Collection_<$ServerPlayer>): void;
        send(player: $ServerPlayer): void;
        send(sender: $UUID_, server: $MinecraftServer): void;
        toVanillaClientbound(): $ClientboundCustomPayloadPacket;
        toVanillaServerbound(): $ServerboundCustomPayloadPacket;
        withShared(arg0: boolean): $S2CStructuresAddedPacket;
        static CODEC: $StreamCodec<$FriendlyByteBuf, $S2CStructuresAddedPacket>;
        static ID: $CustomPacketPayload$Type<$S2CStructuresAddedPacket>;
        constructor(dimension: $ResourceKey_<$Level>, shared: boolean, starts: $Table<$ResourceKey_<$Structure>, $ChunkPos, $StructureStartSummary>, types: $Map_<$ResourceKey_<$Structure>, $ResourceKey_<$StructureType<never>>>, tags: $Multimap<$ResourceKey_<$Structure>, $TagKey_<$Structure>>);
    }
    /**
     * Values that may be interpreted as {@link $S2CStructuresAddedPacket}.
     */
    export type $S2CStructuresAddedPacket_ = { types?: $Map_<$ResourceKey_<$Structure>, $ResourceKey_<$StructureType<never>>>, starts?: $Table<$ResourceKey_<$Structure>, $ChunkPos, $StructureStartSummary>, tags?: $Multimap<$ResourceKey_<$Structure>, $TagKey_<$Structure>>, dimension?: $ResourceKey_<$Level>, shared?: boolean,  } | [types?: $Map_<$ResourceKey_<$Structure>, $ResourceKey_<$StructureType<never>>>, starts?: $Table<$ResourceKey_<$Structure>, $ChunkPos, $StructureStartSummary>, tags?: $Multimap<$ResourceKey_<$Structure>, $TagKey_<$Structure>>, dimension?: $ResourceKey_<$Level>, shared?: boolean, ];
    export class $SyncPacket {
    }
    export interface $SyncPacket extends $C2SPacket, $S2CPacket {
        send(sender: $UUID_, summary: $WorldSummary, mode: $NetworkMode_, withSelf: boolean): void;
    }
    /**
     * Values that may be interpreted as {@link $SyncPacket}.
     */
    export type $SyncPacket_ = (() => void);
}
