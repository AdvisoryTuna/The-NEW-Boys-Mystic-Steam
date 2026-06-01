import { $Level, $BaseSpawner } from "@package/net/minecraft/world/level";
import { $BlockPos, $BlockPos_ } from "@package/net/minecraft/core";
import { $SpawnerStat } from "@package/dev/shadowsoffire/apothic_spawners/stats";
import { $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $Map } from "@package/java/util";
import { $Object } from "@package/java/lang";
import { $SpawnerBlockEntity } from "@package/net/minecraft/world/level/block/entity";

declare module "@package/dev/shadowsoffire/apothic_spawners/block" {
    export class $ApothSpawnerTile extends $SpawnerBlockEntity {
        hasBeenModified(): boolean;
        getStatsMap(): $Map<$SpawnerStat<never>, $Object>;
        worldPosition: $BlockPos;
        spawner: $BaseSpawner;
        level: $Level;
        static ATTACHMENTS_NBT_KEY: string;
        hasComparators: number;
        remove: boolean;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get statsMap(): $Map<$SpawnerStat<never>, $Object>;
    }
}
