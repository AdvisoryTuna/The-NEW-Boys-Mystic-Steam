import { $Heightmap$Types } from "@package/net/minecraft/world/level/levelgen";
import { $HeightProvider } from "@package/net/minecraft/world/level/levelgen/heightproviders";

declare module "@package/org/sathrek/sky_archipelago/mixin/worldgen" {
    export class $JigsawStructureAccessor {
    }
    export interface $JigsawStructureAccessor {
        sky_archipelago$startHeight(): $HeightProvider;
        sky_archipelago$projectStartToHeightmap(): ($Heightmap$Types) | undefined;
    }
}
