import { $Consumer_ } from "@package/java/util/function";
import { $Holder_ } from "@package/net/minecraft/core";
import { $BlockState, $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $Biome } from "@package/net/minecraft/world/level/biome";
import { $IMappingStorage } from "@package/me/cortex/voxy/common/config";

declare module "@package/me/cortex/voxy/common/world/other" {
    export class $Mapper$BiomeEntry {
        serialize(): number[];
        static deserialize(id: number, data: number[]): $Mapper$BiomeEntry;
        biome: string;
        id: number;
        constructor(id: number, biome: string);
    }
    export class $Mapper {
        close(): void;
        forceResaveStates(): void;
        static composeMappingId(light: number, blockId: number, biomeId: number): number;
        getStateEntries(): $Mapper$StateEntry[];
        getBaseId(light: number, state: $BlockState_, biome: $Holder_<$Biome>): number;
        getBiomeEntries(): $Mapper$BiomeEntry[];
        static getBlockId(id: number): number;
        setBiomeCallback(biomeCallback: $Consumer_<$Mapper$BiomeEntry>): void;
        static isAir(id: number): boolean;
        static airWithLight(light: number): number;
        setStateCallback(stateCallback: $Consumer_<$Mapper$StateEntry>): void;
        static getBiomeId(id: number): number;
        getBlockStateCount(): number;
        static withBlockBiome(id: number, block: number, biome: number): number;
        getIdForBlockState(state: $BlockState_): number;
        getIdForBiome(biome: $Holder_<$Biome>): number;
        getBlockStateOpacity(mappingId: number): number;
        getBlockStateOpacity(blockId: number): number;
        getBlockStateFromBlockId(blockId: number): $BlockState;
        static withLight(id: number, light: number): number;
        static getLightId(id: number): number;
        static UNKNOWN_MAPPING: number;
        static AIR: number;
        constructor(storage: $IMappingStorage);
        get stateEntries(): $Mapper$StateEntry[];
        get biomeEntries(): $Mapper$BiomeEntry[];
        set biomeCallback(value: $Consumer_<$Mapper$BiomeEntry>);
        set stateCallback(value: $Consumer_<$Mapper$StateEntry>);
        get blockStateCount(): number;
    }
    export class $Mapper$StateEntry {
        serialize(): number[];
        static deserialize(id: number, data: number[], forceResave: boolean[]): $Mapper$StateEntry;
        id: number;
        state: $BlockState;
        opacity: number;
        constructor(id: number, state: $BlockState_);
    }
}
