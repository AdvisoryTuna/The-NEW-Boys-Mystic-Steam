import { $LootConfigData } from "@package/it/hurts/sskirillss/relics/config/data";
import { $List_, $List } from "@package/java/util";

declare module "@package/it/hurts/sskirillss/relics/items/relics/base/data/loot" {
    export class $LootEntry$LootEntryBuilder {
        dimensions(arg0: $List_<string>): $LootEntry$LootEntryBuilder;
        table(...arg0: string[]): $LootEntry$LootEntryBuilder;
        build(): $LootEntry;
        dimension(...arg0: string[]): $LootEntry$LootEntryBuilder;
        weight(arg0: number): $LootEntry$LootEntryBuilder;
        biomes(arg0: $List_<string>): $LootEntry$LootEntryBuilder;
        biome(...arg0: string[]): $LootEntry$LootEntryBuilder;
        tables(arg0: $List_<string>): $LootEntry$LootEntryBuilder;
    }
    export class $LootTemplate {
        static builder(): $LootTemplate$LootTemplateBuilder;
        getEntries(): $List<$LootEntry>;
        toConfigData(): $LootConfigData;
        toBuilder(): $LootTemplate$LootTemplateBuilder;
        setEntries(arg0: $List_<$LootEntry>): void;
    }
    export class $LootEntry {
        static builder(): $LootEntry$LootEntryBuilder;
        getDimensions(): $List<string>;
        getBiomes(): $List<string>;
        getWeight(): number;
        setWeight(arg0: number): void;
        getTables(): $List<string>;
        setDimensions(arg0: $List_<string>): void;
        setTables(arg0: $List_<string>): void;
        setBiomes(arg0: $List_<string>): void;
        constructor(arg0: $List_<string>, arg1: $List_<string>, arg2: $List_<string>, arg3: number);
    }
    export class $LootTemplate$LootTemplateBuilder {
        entry(...arg0: $LootEntry[]): $LootTemplate$LootTemplateBuilder;
        entries(arg0: $List_<$LootEntry>): $LootTemplate$LootTemplateBuilder;
        build(): $LootTemplate;
    }
}
