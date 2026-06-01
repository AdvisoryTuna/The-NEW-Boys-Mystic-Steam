import { $IConfigFileLoader } from "@package/it/hurts/octostudios/octolib/module/config/loader";
import { $RelicTemplate, $IRelicItem, $IRelicItem_ } from "@package/it/hurts/sskirillss/relics/api/relics";
import { $LevelingTemplate } from "@package/it/hurts/sskirillss/relics/items/relics/base/data/leveling";
import { $OctoConfig, $ConfigSide } from "@package/it/hurts/octostudios/octolib/module/config/impl";
import { $AbilitiesTemplate, $AbilityTemplate } from "@package/it/hurts/sskirillss/relics/api/relics/abilities";
import { $AbilityStatTemplate } from "@package/it/hurts/sskirillss/relics/api/relics/abilities/stats";
import { $List, $List_, $Map_, $Map } from "@package/java/util";
import { $Object } from "@package/java/lang";
import { $LootTemplate } from "@package/it/hurts/sskirillss/relics/items/relics/base/data/loot";

declare module "@package/it/hurts/sskirillss/relics/config/data" {
    export class $LootConfigData {
        getEntries(): $List<$LootEntryConfigData>;
        toData(arg0: $IRelicItem_): $LootTemplate;
        setEntries(arg0: $List_<$LootEntryConfigData>): void;
        constructor(arg0: $List_<$LootEntryConfigData>);
        constructor();
    }
    export class $LootEntryConfigData {
        getDimensions(): $List<string>;
        getBiomes(): $List<string>;
        getWeight(): number;
        setWeight(arg0: number): void;
        getTables(): $List<string>;
        setDimensions(arg0: $List_<string>): void;
        setTables(arg0: $List_<string>): void;
        setBiomes(arg0: $List_<string>): void;
        constructor(arg0: $List_<string>, arg1: $List_<string>, arg2: $List_<string>, arg3: number);
        constructor();
    }
    export class $AbilityConfigData {
        getMaxLevel(): number;
        getStats(): $Map<string, $StatConfigData>;
        toData(arg0: $IRelicItem_, arg1: string): $AbilityTemplate;
        setStats(arg0: $Map_<string, $StatConfigData>): void;
        getRequiredPoints(): number;
        getRequiredLevel(): number;
        setMaxLevel(arg0: number): void;
        setRequiredPoints(arg0: number): void;
        setRequiredLevel(arg0: number): void;
        constructor();
        constructor(arg0: number, arg1: number, arg2: number, arg3: $Map_<string, $StatConfigData>);
    }
    export class $StatConfigData {
        setTargetValue(arg0: number): void;
        getScalingModel(): string;
        getTargetValue(): number;
        setScalingModel(arg0: string): void;
        toData(arg0: $IRelicItem_, arg1: string, arg2: string): $AbilityStatTemplate;
        getMinThresholdValue(): number;
        setMaxThresholdValue(arg0: number): void;
        getMaxThresholdValue(): number;
        setMinThresholdValue(arg0: number): void;
        setMinInitialValue(arg0: number): void;
        setMaxInitialValue(arg0: number): void;
        getMinInitialValue(): number;
        getMaxInitialValue(): number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: string, arg5: number);
        constructor();
    }
    export class $AbilitiesConfigData {
        getAbilities(): $Map<string, $AbilityConfigData>;
        toData(arg0: $IRelicItem_): $AbilitiesTemplate;
        setAbilities(arg0: $Map_<string, $AbilityConfigData>): void;
        constructor(arg0: $Map_<string, $AbilityConfigData>);
        constructor();
    }
    export class $RelicConfigData implements $OctoConfig {
        getLevelingData(): $LevelingConfigData;
        getAbilitiesData(): $AbilitiesConfigData;
        toData(arg0: $IRelicItem_): $RelicTemplate;
        getRelic(): $IRelicItem;
        onLoadObject(arg0: $Object): void;
        setRelic(arg0: $IRelicItem_): void;
        setAbilitiesData(arg0: $AbilitiesConfigData): void;
        setLootData(arg0: $LootConfigData): void;
        setLevelingData(arg0: $LevelingConfigData): void;
        getLootData(): $LootConfigData;
        getLoader(): $IConfigFileLoader<never, never>;
        getSide(): $ConfigSide;
        prepareData(): $Object;
        constructor();
        constructor(arg0: $IRelicItem_);
        get loader(): $IConfigFileLoader<never, never>;
        get side(): $ConfigSide;
    }
    export class $LevelingConfigData {
        getInitialCost(): number;
        getStep(): number;
        setStep(arg0: number): void;
        toData(arg0: $IRelicItem_): $LevelingTemplate;
        setInitialCost(arg0: number): void;
        constructor(arg0: number, arg1: number);
        constructor();
    }
}
