import { $File_ } from "@package/java/io";
import { $Level_ } from "@package/net/minecraft/world/level";
import { $Codec } from "@package/com/mojang/serialization";
import { $CompoundTag, $CompoundTag_, $Tag } from "@package/net/minecraft/nbt";
import { $Component } from "@package/net/minecraft/network/chat";
import { $SurveyorExploration, $WorldSummary } from "@package/folk/sisby/surveyor";
import { $Multimap, $Table } from "@package/com/google/common/collect";
import { $LandmarkComponentMap, $LandmarkComponentHolder, $LandmarkComponentType_, $LandmarkComponentMap$Builder } from "@package/folk/sisby/surveyor/landmark/component";
import { $UUID, $List, $Map, $UUID_ } from "@package/java/util";
import { $UnaryOperator_, $Predicate_, $BiFunction_ } from "@package/java/util/function";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $SyncLandmarksAddedPacket_, $SyncLandmarksAddedPacket, $SyncLandmarksRemovedPacket_ } from "@package/folk/sisby/surveyor/packet";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Record } from "@package/java/lang";
export * as component from "@package/folk/sisby/surveyor/landmark/component";

declare module "@package/folk/sisby/surveyor/landmark" {
    export class $WorldLandmarks {
        remove(sender: $UUID_, uuid: $UUID_, id: $ResourceLocation_): void;
        remove(uuid: $UUID_, id: $ResourceLocation_): void;
        get(uuid: $UUID_, id: $ResourceLocation_): $Landmark;
        put(sender: $UUID_, landmark: $Landmark_): void;
        put(landmark: $Landmark_): void;
        static load(summary: $WorldSummary, folder: $File_): $WorldLandmarks;
        static of(world: $Level_): $WorldLandmarks;
        contains(uuid: $UUID_, id: $ResourceLocation_): boolean;
        keySet(exploration: $SurveyorExploration): $Multimap<$UUID, $ResourceLocation>;
        save(folder: $File_): number;
        removeAll(predicate: $Predicate_<$Landmark>): void;
        removed(): $Multimap<$UUID, $ResourceLocation>;
        isDirty(): boolean;
        putLocal(landmark: $Landmark_): void;
        asMap(exploration: $SurveyorExploration): $Table<$UUID, $ResourceLocation, $Landmark>;
        asMap(uuid: $UUID_, exploration: $SurveyorExploration): $Map<$ResourceLocation, $Landmark>;
        static fromNbt(summary: $WorldSummary, nbt: $CompoundTag_, landmarksFile: $File_): $WorldLandmarks;
        writeNbt(nbt: $CompoundTag_): $CompoundTag;
        readUpdatePacket(packet: $SyncLandmarksAddedPacket_, sender: $ServerPlayer): $Table<$UUID, $ResourceLocation, $Landmark>;
        readUpdatePacket(packet: $SyncLandmarksRemovedPacket_, sender: $ServerPlayer): $Table<$UUID, $ResourceLocation, $Landmark>;
        createUpdatePacket(keySet: $Multimap<$UUID_, $ResourceLocation_>): $SyncLandmarksAddedPacket;
        putForBatch(changed: $Table<$UUID_, $ResourceLocation_, $Landmark_>, landmark: $Landmark_): $Table<$UUID, $ResourceLocation, $Landmark>;
        putForBatch(landmark: $Landmark_): $Table<$UUID, $ResourceLocation, $Landmark>;
        removeForBatch(changed: $Table<$UUID_, $ResourceLocation_, $Landmark_>, uuid: $UUID_, id: $ResourceLocation_): $Table<$UUID, $ResourceLocation, $Landmark>;
        removeForBatch(uuid: $UUID_, id: $ResourceLocation_): $Table<$UUID, $ResourceLocation, $Landmark>;
        removeLocal(uuid: $UUID_, id: $ResourceLocation_): void;
        removeAllForBatch(changed: $Table<$UUID_, $ResourceLocation_, $Landmark_>, predicate: $Predicate_<$Landmark>): $Table<$UUID, $ResourceLocation, $Landmark>;
        removeAllForBatch(predicate: $Predicate_<$Landmark>): $Table<$UUID, $ResourceLocation, $Landmark>;
        tryMigrateXaeros(handleChanged: boolean): void;
        handleChanged(changed: $Table<$UUID_, $ResourceLocation_, $Landmark_>, local: boolean, sender: $UUID_): void;
        static XAERO_COLORS: number[];
        static CODEC: $Codec<$Table<$UUID, $ResourceLocation, $Landmark>>;
        static REMOVED_CODEC: $Codec<$Multimap<$UUID, $ResourceLocation>>;
        static KEY_REMOVED: string;
        static GLOBAL: $UUID;
        static KEY_LANDMARKS: string;
        constructor(summary: $WorldSummary, landmarks: $Table<$UUID_, $ResourceLocation_, $Landmark_>, removed: $Multimap<$UUID_, $ResourceLocation_>, dirty: boolean);
        get dirty(): boolean;
    }
    export class $Landmark extends $Record implements $LandmarkComponentHolder {
        static globalIncremental(landmarks: $WorldLandmarks, prefix: $ResourceLocation_, componentChanges: $UnaryOperator_<$LandmarkComponentMap$Builder>): $Landmark;
        id(): $ResourceLocation;
        owner(): $UUID;
        static create(owner: $UUID_, id: $ResourceLocation_, componentChanges: $UnaryOperator_<$LandmarkComponentMap$Builder>): $Landmark;
        static global(id: $ResourceLocation_, componentChanges: $UnaryOperator_<$LandmarkComponentMap$Builder>): $Landmark;
        components(): $LandmarkComponentMap;
        static createIncremental(landmarks: $WorldLandmarks, uuid: $UUID_, prefix: $ResourceLocation_, componentChanges: $UnaryOperator_<$LandmarkComponentMap$Builder>): $Landmark;
        toText(): $List<$Component>;
        toNbt(): $Tag;
        static createCodec(uuid: $UUID_, id: $ResourceLocation_): $Codec<$Landmark>;
        remove<T>(type: $LandmarkComponentType_<T>): T;
        get<T>(type: $LandmarkComponentType_<T>): T;
        apply<T>(type: $LandmarkComponentType_<T>, defaultValue: T, applier: $UnaryOperator_<T>): T;
        apply<T, U>(type: $LandmarkComponentType_<T>, defaultValue: T, change: U, applier: $BiFunction_<T, U, T>): T;
        contains(type: $LandmarkComponentType_<never>): boolean;
        set<T>(type: $LandmarkComponentType_<T>, value: T): T;
        getOrDefault<T>(type: $LandmarkComponentType_<T>, fallback: T): T;
        getView<T>(type: $LandmarkComponentType_<T>): $Component;
        constructor(owner: $UUID_, id: $ResourceLocation_, components: $LandmarkComponentMap);
    }
    /**
     * Values that may be interpreted as {@link $Landmark}.
     */
    export type $Landmark_ = { components?: $LandmarkComponentMap, id?: $ResourceLocation_, owner?: $UUID_,  } | [components?: $LandmarkComponentMap, id?: $ResourceLocation_, owner?: $UUID_, ];
}
