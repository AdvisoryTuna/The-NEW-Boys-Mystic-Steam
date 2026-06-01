import { $Lifecycle, $Dynamic } from "@package/com/mojang/serialization";
import { $MinecraftServer, $WorldLoader$PackConfig } from "@package/net/minecraft/server";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $CompletableFuture } from "@package/java/util/concurrent";
import { $DateTimeFormatter } from "@package/java/time/format";
import { $SavedData$Factory_, $SavedData } from "@package/net/minecraft/world/level/saveddata";
import { $FeatureFlagSet } from "@package/net/minecraft/world/flag";
import { $Spliterator, $Iterator, $UUID, $List, $UUID_, $List_, $Map, $Set } from "@package/java/util";
import { $EndDragonFight$Data_, $EndDragonFight$Data } from "@package/net/minecraft/world/level/dimension/end";
import { $DataFixer } from "@package/com/mojang/datafixers";
import { $DirectoryLock } from "@package/net/minecraft/util";
import { $WorldBorder$Settings } from "@package/net/minecraft/world/level/border";
import { $Difficulty_, $Difficulty } from "@package/net/minecraft/world";
import { $Consumer_ } from "@package/java/util/function";
import { $TimerQueue } from "@package/net/minecraft/world/level/timers";
import { $CrashReportCategory } from "@package/net/minecraft";
import { $HolderLookup$Provider, $BlockPos, $RegistryAccess$Frozen, $BlockPos_, $RegistryAccess, $Registry } from "@package/net/minecraft/core";
import { $Path, $Path_ } from "@package/java/nio/file";
import { $Enum, $Record, $RuntimeException, $AutoCloseable, $Comparable, $Iterable } from "@package/java/lang";
import { $AccessorMixinDimensionDataStorage } from "@package/noobanidus/mods/lootr/common/mixin/accessor";
import { $WorldDimensions$Complete_, $WorldOptions, $WorldDimensions$Complete } from "@package/net/minecraft/world/level/levelgen";
import { $File, $File_ } from "@package/java/io";
import { $LevelSettings, $GameType, $WorldDataConfiguration, $GameRules, $GameType_, $LevelHeightAccessor, $Level, $WorldDataConfiguration_ } from "@package/net/minecraft/world/level";
import { $Logger } from "@package/org/slf4j";
import { $MutableComponent, $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $Instant, $LocalDateTime } from "@package/java/time";
import { $PackRepository } from "@package/net/minecraft/server/packs/repository";
import { $DataFixTypes_ } from "@package/net/minecraft/util/datafix";
import { $Stream } from "@package/java/util/stream";
import { $PrimaryLevelDataExtension } from "@package/dev/simulated_team/simulated/mixin_interface";
import { $ResourceLocation_, $ResourceKey_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $LevelStem_ } from "@package/net/minecraft/world/level/dimension";
import { $DirectoryValidator } from "@package/net/minecraft/world/level/validation";
export * as loot from "@package/net/minecraft/world/level/storage/loot";

declare module "@package/net/minecraft/world/level/storage" {
    export class $CommandStorage {
        get(arg0: $ResourceLocation_): $CompoundTag;
        set(arg0: $ResourceLocation_, arg1: $CompoundTag_): void;
        keys(): $Stream<$ResourceLocation>;
        constructor(arg0: $DimensionDataStorage);
    }
    export class $CommandStorage$Container extends $SavedData {
    }
    export class $LevelStorageSource$LevelDirectory extends $Record {
        path(): $Path;
        iconFile(): $Path;
        dataFile(): $Path;
        resourcePath(arg0: $LevelResource): $Path;
        lockFile(): $Path;
        oldDataFile(): $Path;
        directoryName(): string;
        corruptedDataFile(arg0: $LocalDateTime): $Path;
        rawDataFile(arg0: $LocalDateTime): $Path;
        constructor(path: $Path_);
    }
    /**
     * Values that may be interpreted as {@link $LevelStorageSource$LevelDirectory}.
     */
    export type $LevelStorageSource$LevelDirectory_ = { path?: $Path_,  } | [path?: $Path_, ];
    export class $LevelDataAndDimensions extends $Record {
        dimensions(): $WorldDimensions$Complete;
        worldData(): $WorldData;
        constructor(arg0: $WorldData, arg1: $WorldDimensions$Complete_);
    }
    /**
     * Values that may be interpreted as {@link $LevelDataAndDimensions}.
     */
    export type $LevelDataAndDimensions_ = { worldData?: $WorldData, dimensions?: $WorldDimensions$Complete_,  } | [worldData?: $WorldData, dimensions?: $WorldDimensions$Complete_, ];
    export class $WorldData {
        static ANVIL_VERSION_ID: number;
        static MCREGION_VERSION_ID: number;
    }
    export interface $WorldData {
        getLevelName(): string;
        getVersion(): number;
        isDifficultyLocked(): boolean;
        getGameType(): $GameType;
        isFlatWorld(): boolean;
        wasModded(): boolean;
        createTag(arg0: $RegistryAccess, arg1: $CompoundTag_): $CompoundTag;
        worldGenOptions(): $WorldOptions;
        endDragonFightData(): $EndDragonFight$Data;
        setGameType(arg0: $GameType_): void;
        fillCrashReportCategory(arg0: $CrashReportCategory): void;
        setEndDragonFightData(arg0: $EndDragonFight$Data_): void;
        enabledFeatures(): $FeatureFlagSet;
        getKnownServerBrands(): $Set<string>;
        getRemovedFeatureFlags(): $Set<string>;
        getDataConfiguration(): $WorldDataConfiguration;
        getStorageVersionName(arg0: number): string;
        getCustomBossEvents(): $CompoundTag;
        setDataConfiguration(arg0: $WorldDataConfiguration_): void;
        setCustomBossEvents(arg0: $CompoundTag_): void;
        worldGenSettingsLifecycle(): $Lifecycle;
        setDifficultyLocked(arg0: boolean): void;
        isHardcore(): boolean;
        getDifficulty(): $Difficulty;
        getGameRules(): $GameRules;
        getLoadedPlayerTag(): $CompoundTag;
        overworldData(): $ServerLevelData;
        isAllowCommands(): boolean;
        isDebugWorld(): boolean;
        setModdedInfo(arg0: string, arg1: boolean): void;
        setDifficulty(arg0: $Difficulty_): void;
        getLevelSettings(): $LevelSettings;
        get levelName(): string;
        get version(): number;
        get flatWorld(): boolean;
        get knownServerBrands(): $Set<string>;
        get removedFeatureFlags(): $Set<string>;
        get hardcore(): boolean;
        get gameRules(): $GameRules;
        get loadedPlayerTag(): $CompoundTag;
        get allowCommands(): boolean;
        get debugWorld(): boolean;
        get levelSettings(): $LevelSettings;
    }
    export class $LevelSummary$CorruptedLevelSummary extends $LevelSummary {
        static PLAY_WORLD: $Component;
        constructor(arg0: string, arg1: $Path_, arg2: number);
    }
    export class $LevelSummary$SymlinkLevelSummary extends $LevelSummary {
        static PLAY_WORLD: $Component;
        constructor(arg0: string, arg1: $Path_);
    }
    export class $DataVersion {
        getVersion(): number;
        isSideSeries(): boolean;
        isCompatible(arg0: $DataVersion): boolean;
        getSeries(): string;
        static MAIN_SERIES: string;
        constructor(arg0: number);
        constructor(arg0: number, arg1: string);
        get version(): number;
        get sideSeries(): boolean;
        get series(): string;
    }
    export class $DerivedLevelData implements $ServerLevelData {
        getLevelName(): string;
        setInitialized(arg0: boolean): void;
        isInitialized(): boolean;
        setRaining(arg0: boolean): void;
        setDayTime(arg0: number): void;
        isDifficultyLocked(): boolean;
        getGameType(): $GameType;
        getDayTimeFraction(): number;
        setGameTime(arg0: number): void;
        setSpawn(arg0: $BlockPos_, arg1: number): void;
        setThunderTime(arg0: number): void;
        setRainTime(arg0: number): void;
        getThunderTime(): number;
        getRainTime(): number;
        getScheduledEvents(): $TimerQueue<$MinecraftServer>;
        setThundering(arg0: boolean): void;
        setGameType(arg0: $GameType_): void;
        fillCrashReportCategory(arg0: $CrashReportCategory, arg1: $LevelHeightAccessor): void;
        getClearWeatherTime(): number;
        setClearWeatherTime(arg0: number): void;
        getWorldBorder(): $WorldBorder$Settings;
        getGameTime(): number;
        isHardcore(): boolean;
        isRaining(): boolean;
        getDifficulty(): $Difficulty;
        isThundering(): boolean;
        getDayTimePerTick(): number;
        setDayTimePerTick(arg0: number): void;
        getSpawnAngle(): number;
        setDayTimeFraction(arg0: number): void;
        getSpawnPos(): $BlockPos;
        getGameRules(): $GameRules;
        isAllowCommands(): boolean;
        getDayTime(): number;
        setWorldBorder(arg0: $WorldBorder$Settings): void;
        getWanderingTraderId(): $UUID;
        setWanderingTraderId(arg0: $UUID_): void;
        getWanderingTraderSpawnChance(): number;
        setWanderingTraderSpawnChance(arg0: number): void;
        setWanderingTraderSpawnDelay(arg0: number): void;
        getWanderingTraderSpawnDelay(): number;
        constructor(arg0: $WorldData, arg1: $ServerLevelData);
        get levelName(): string;
        get difficultyLocked(): boolean;
        get scheduledEvents(): $TimerQueue<$MinecraftServer>;
        get hardcore(): boolean;
        get difficulty(): $Difficulty;
        get spawnAngle(): number;
        get spawnPos(): $BlockPos;
        get gameRules(): $GameRules;
        get allowCommands(): boolean;
    }
    export class $LevelStorageException extends $RuntimeException {
        getMessageComponent(): $Component;
        constructor(arg0: $Component_);
        get messageComponent(): $Component;
    }
    export class $WritableLevelData {
    }
    export interface $WritableLevelData extends $LevelData {
        setSpawn(arg0: $BlockPos_, arg1: number): void;
    }
    export class $LevelData {
    }
    export interface $LevelData {
        setRaining(arg0: boolean): void;
        isDifficultyLocked(): boolean;
        fillCrashReportCategory(arg0: $CrashReportCategory, arg1: $LevelHeightAccessor): void;
        getGameTime(): number;
        isHardcore(): boolean;
        isRaining(): boolean;
        getDifficulty(): $Difficulty;
        isThundering(): boolean;
        getSpawnAngle(): number;
        getSpawnPos(): $BlockPos;
        getGameRules(): $GameRules;
        getDayTime(): number;
        get difficultyLocked(): boolean;
        get gameTime(): number;
        get hardcore(): boolean;
        get difficulty(): $Difficulty;
        get thundering(): boolean;
        get spawnAngle(): number;
        get spawnPos(): $BlockPos;
        get gameRules(): $GameRules;
        get dayTime(): number;
    }
    export class $DimensionDataStorage implements $AccessorMixinDimensionDataStorage {
        get<T extends $SavedData>(arg0: $SavedData$Factory_<T>, arg1: string): T;
        set(arg0: string, arg1: $SavedData): void;
        computeIfAbsent<T extends $SavedData>(arg0: $SavedData$Factory_<T>, arg1: string): T;
        save(): void;
        readTagFromDisk(arg0: string, arg1: $DataFixTypes_, arg2: number): $CompoundTag;
        getCache(): $Map<string, $SavedData>;
        dataFolder: $File;
        constructor(arg0: $File_, arg1: $DataFixer, arg2: $HolderLookup$Provider);
        get cache(): $Map<string, $SavedData>;
    }
    export class $LevelSummary$BackupStatus extends $Enum<$LevelSummary$BackupStatus> {
        static values(): $LevelSummary$BackupStatus[];
        static valueOf(arg0: string): $LevelSummary$BackupStatus;
        getTranslationKey(): string;
        shouldBackup(): boolean;
        isSevere(): boolean;
        static UPGRADE_TO_SNAPSHOT: $LevelSummary$BackupStatus;
        static DOWNGRADE: $LevelSummary$BackupStatus;
        static NONE: $LevelSummary$BackupStatus;
        get translationKey(): string;
        get severe(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $LevelSummary$BackupStatus}.
     */
    export type $LevelSummary$BackupStatus_ = "none" | "downgrade" | "upgrade_to_snapshot";
    export class $LevelStorageSource$LevelStorageAccess implements $AutoCloseable {
        parent(): $LevelStorageSource;
        close(): void;
        checkForLowDiskSpace(): boolean;
        readAdditionalLevelSaveData(arg0: boolean): void;
        deleteLevel(): void;
        hasWorldData(): boolean;
        getDimensionPath(arg0: $ResourceKey_<$Level>): $Path;
        getLevelDirectory(): $LevelStorageSource$LevelDirectory;
        getSummary(arg0: $Dynamic<never>): $LevelSummary;
        saveDataTag(arg0: $RegistryAccess, arg1: $WorldData): void;
        saveDataTag(arg0: $RegistryAccess, arg1: $WorldData, arg2: $CompoundTag_): void;
        getLevelPath(arg0: $LevelResource): $Path;
        getIconFile(): ($Path) | undefined;
        getFileModificationTime(arg0: boolean): $Instant;
        getLevelId(): string;
        createPlayerStorage(): $PlayerDataStorage;
        getDataTag(): $Dynamic<never>;
        safeClose(): void;
        restoreLevelDataFromOld(): boolean;
        renameAndDropPlayer(arg0: string): void;
        getWorldDir(): $Path;
        renameLevel(arg0: string): void;
        makeWorldBackup(): number;
        getDataTagFallback(): $Dynamic<never>;
        estimateDiskSpace(): number;
        levelDirectory: $LevelStorageSource$LevelDirectory;
        this$0: $LevelStorageSource;
        lock: $DirectoryLock;
        constructor(arg0: $LevelStorageSource, arg1: string, arg2: $Path_);
        get iconFile(): ($Path) | undefined;
        get levelId(): string;
        get dataTag(): $Dynamic<never>;
        get worldDir(): $Path;
        get dataTagFallback(): $Dynamic<never>;
    }
    export class $PlayerDataStorage {
        load(arg0: $Player): ($CompoundTag) | undefined;
        save(arg0: $Player): void;
        getPlayerDir(): $File;
        fixerUpper: $DataFixer;
        constructor(arg0: $LevelStorageSource$LevelStorageAccess, arg1: $DataFixer);
        get playerDir(): $File;
    }
    export class $ServerLevelData {
    }
    export interface $ServerLevelData extends $WritableLevelData {
        getLevelName(): string;
        setInitialized(arg0: boolean): void;
        isInitialized(): boolean;
        setDayTime(arg0: number): void;
        getGameType(): $GameType;
        getDayTimeFraction(): number;
        setGameTime(arg0: number): void;
        setThunderTime(arg0: number): void;
        setRainTime(arg0: number): void;
        getThunderTime(): number;
        getRainTime(): number;
        getScheduledEvents(): $TimerQueue<$MinecraftServer>;
        setThundering(arg0: boolean): void;
        setGameType(arg0: $GameType_): void;
        fillCrashReportCategory(arg0: $CrashReportCategory, arg1: $LevelHeightAccessor): void;
        getClearWeatherTime(): number;
        setClearWeatherTime(arg0: number): void;
        getWorldBorder(): $WorldBorder$Settings;
        getDayTimePerTick(): number;
        setDayTimePerTick(arg0: number): void;
        setDayTimeFraction(arg0: number): void;
        isAllowCommands(): boolean;
        setWorldBorder(arg0: $WorldBorder$Settings): void;
        getWanderingTraderId(): $UUID;
        setWanderingTraderId(arg0: $UUID_): void;
        getWanderingTraderSpawnChance(): number;
        setWanderingTraderSpawnChance(arg0: number): void;
        setWanderingTraderSpawnDelay(arg0: number): void;
        getWanderingTraderSpawnDelay(): number;
        get levelName(): string;
        set dayTime(value: number);
        set gameTime(value: number);
        get scheduledEvents(): $TimerQueue<$MinecraftServer>;
        set thundering(value: boolean);
        get allowCommands(): boolean;
    }
    export class $LevelVersion {
        snapshot(): boolean;
        static parse(arg0: $Dynamic<never>): $LevelVersion;
        lastPlayed(): number;
        minecraftVersionName(): string;
        minecraftVersion(): $DataVersion;
        levelDataVersion(): number;
    }
    export class $LevelStorageSource {
        getName(): string;
        getBaseDir(): $Path;
        createAccess(arg0: string): $LevelStorageSource$LevelStorageAccess;
        static parseValidator(arg0: $Path_): $DirectoryValidator;
        static createDefault(arg0: $Path_): $LevelStorageSource;
        getLevelPath(arg0: string): $Path;
        static getLevelDataAndDimensions(arg0: $Dynamic<never>, arg1: $WorldDataConfiguration_, arg2: $Registry<$LevelStem_>, arg3: $RegistryAccess$Frozen): $LevelDataAndDimensions;
        validateAndCreateAccess(arg0: string): $LevelStorageSource$LevelStorageAccess;
        getWorldDirValidator(): $DirectoryValidator;
        findLevelCandidates(): $LevelStorageSource$LevelCandidates;
        isNewLevelIdAcceptable(arg0: string): boolean;
        static readLevelDataTagRaw(arg0: $Path_): $CompoundTag;
        static readLevelDataTagFixed(arg0: $Path_, arg1: $DataFixer): $Dynamic<never>;
        static getFileModificationTime(arg0: $Path_): $Instant;
        loadLevelSummaries(arg0: $LevelStorageSource$LevelCandidates_): $CompletableFuture<$List<$LevelSummary>>;
        static getPackConfig(arg0: $Dynamic<never>, arg1: $PackRepository, arg2: boolean): $WorldLoader$PackConfig;
        makeLevelSummary(arg0: $Dynamic<never>, arg1: $LevelStorageSource$LevelDirectory_, arg2: boolean): $LevelSummary;
        levelExists(arg0: string): boolean;
        getBackupPath(): $Path;
        static readDataConfig(arg0: $Dynamic<never>): $WorldDataConfiguration;
        fixerUpper: $DataFixer;
        static ALLOWED_SYMLINKS_CONFIG_NAME: string;
        static FORMATTER: $DateTimeFormatter;
        static LOGGER: $Logger;
        constructor(arg0: $Path_, arg1: $Path_, arg2: $DirectoryValidator, arg3: $DataFixer);
        get name(): string;
        get baseDir(): $Path;
        get worldDirValidator(): $DirectoryValidator;
        get backupPath(): $Path;
    }
    export class $PrimaryLevelData implements $ServerLevelData, $WorldData, $PrimaryLevelDataExtension {
        static parse<T>(arg0: $Dynamic<T>, arg1: $LevelSettings, arg2: $PrimaryLevelData$SpecialWorldProperty_, arg3: $WorldOptions, arg4: $Lifecycle): $PrimaryLevelData;
        getLevelName(): string;
        getVersion(): number;
        setInitialized(arg0: boolean): void;
        isInitialized(): boolean;
        setRaining(arg0: boolean): void;
        setDayTime(arg0: number): void;
        isDifficultyLocked(): boolean;
        getGameType(): $GameType;
        isFlatWorld(): boolean;
        wasModded(): boolean;
        createTag(arg0: $RegistryAccess, arg1: $CompoundTag_): $CompoundTag;
        getDayTimeFraction(): number;
        setGameTime(arg0: number): void;
        setSpawn(arg0: $BlockPos_, arg1: number): void;
        setEndDragonFight(arg0: $EndDragonFight$Data_): void;
        setThunderTime(arg0: number): void;
        setRainTime(arg0: number): void;
        getThunderTime(): number;
        getRainTime(): number;
        worldGenOptions(): $WorldOptions;
        endDragonFightData(): $EndDragonFight$Data;
        getScheduledEvents(): $TimerQueue<$MinecraftServer>;
        setThundering(arg0: boolean): void;
        setGameType(arg0: $GameType_): void;
        fillCrashReportCategory(arg0: $CrashReportCategory, arg1: $LevelHeightAccessor): void;
        getClearWeatherTime(): number;
        setEndDragonFightData(arg0: $EndDragonFight$Data_): void;
        setClearWeatherTime(arg0: number): void;
        getPreset(): $ResourceLocation;
        getWorldBorder(): $WorldBorder$Settings;
        getGameTime(): number;
        getKnownServerBrands(): $Set<string>;
        getRemovedFeatureFlags(): $Set<string>;
        getDataConfiguration(): $WorldDataConfiguration;
        getCustomBossEvents(): $CompoundTag;
        setDataConfiguration(arg0: $WorldDataConfiguration_): void;
        setCustomBossEvents(arg0: $CompoundTag_): void;
        worldGenSettingsLifecycle(): $Lifecycle;
        setDifficultyLocked(arg0: boolean): void;
        isHardcore(): boolean;
        isRaining(): boolean;
        getDifficulty(): $Difficulty;
        isThundering(): boolean;
        getDayTimePerTick(): number;
        setDayTimePerTick(arg0: number): void;
        getSpawnAngle(): number;
        setDayTimeFraction(arg0: number): void;
        getSpawnPos(): $BlockPos;
        getGameRules(): $GameRules;
        getLoadedPlayerTag(): $CompoundTag;
        overworldData(): $ServerLevelData;
        isAllowCommands(): boolean;
        isDebugWorld(): boolean;
        setModdedInfo(arg0: string, arg1: boolean): void;
        setDifficulty(arg0: $Difficulty_): void;
        getLevelSettings(): $LevelSettings;
        getDayTime(): number;
        setWorldBorder(arg0: $WorldBorder$Settings): void;
        withConfirmedWarning(arg0: boolean): $PrimaryLevelData;
        hasConfirmedExperimentalWarning(): boolean;
        getWanderingTraderId(): $UUID;
        setWanderingTraderId(arg0: $UUID_): void;
        setPreset(arg0: $ResourceLocation_): void;
        getWanderingTraderSpawnChance(): number;
        setWanderingTraderSpawnChance(arg0: number): void;
        setWanderingTraderSpawnDelay(arg0: number): void;
        getWanderingTraderSpawnDelay(): number;
        fillCrashReportCategory(arg0: $CrashReportCategory): void;
        enabledFeatures(): $FeatureFlagSet;
        getStorageVersionName(arg0: number): string;
        static PLAYER: string;
        settings: $LevelSettings;
        static WORLD_GEN_SETTINGS: string;
        static LEVEL_NAME: string;
        constructor(arg0: $LevelSettings, arg1: $WorldOptions, arg2: $PrimaryLevelData$SpecialWorldProperty_, arg3: $Lifecycle);
        get levelName(): string;
        get version(): number;
        get flatWorld(): boolean;
        set endDragonFight(value: $EndDragonFight$Data_);
        get scheduledEvents(): $TimerQueue<$MinecraftServer>;
        get knownServerBrands(): $Set<string>;
        get removedFeatureFlags(): $Set<string>;
        get hardcore(): boolean;
        get spawnAngle(): number;
        get spawnPos(): $BlockPos;
        get gameRules(): $GameRules;
        get loadedPlayerTag(): $CompoundTag;
        get allowCommands(): boolean;
        get debugWorld(): boolean;
        get levelSettings(): $LevelSettings;
    }
    export class $LevelSummary implements $Comparable<$LevelSummary> {
        compareTo(arg0: $LevelSummary): number;
        isLocked(): boolean;
        getLevelName(): string;
        getInfo(): $Component;
        getIcon(): $Path;
        canEdit(): boolean;
        canUpload(): boolean;
        getSettings(): $LevelSettings;
        isDisabled(): boolean;
        canDelete(): boolean;
        isExperimental(): boolean;
        primaryActionActive(): boolean;
        primaryActionMessage(): $Component;
        isCompatible(): boolean;
        getGameMode(): $GameType;
        requiresManualConversion(): boolean;
        getWorldVersionName(): $MutableComponent;
        isHardcore(): boolean;
        getLevelId(): string;
        levelVersion(): $LevelVersion;
        shouldBackup(): boolean;
        canRecreate(): boolean;
        isDowngrade(): boolean;
        getLastPlayed(): number;
        hasCommands(): boolean;
        backupStatus(): $LevelSummary$BackupStatus;
        static PLAY_WORLD: $Component;
        constructor(arg0: $LevelSettings, arg1: $LevelVersion, arg2: string, arg3: boolean, arg4: boolean, arg5: boolean, arg6: $Path_);
        get locked(): boolean;
        get levelName(): string;
        get info(): $Component;
        get icon(): $Path;
        get settings(): $LevelSettings;
        get disabled(): boolean;
        get experimental(): boolean;
        get compatible(): boolean;
        get gameMode(): $GameType;
        get worldVersionName(): $MutableComponent;
        get hardcore(): boolean;
        get levelId(): string;
        get downgrade(): boolean;
        get lastPlayed(): number;
    }
    export class $FileNameDateFormatter {
        static create(): $DateTimeFormatter;
        constructor();
    }
    export class $LevelResource {
        getId(): string;
        static PLAYER_ADVANCEMENTS_DIR: $LevelResource;
        static PLAYER_OLD_DATA_DIR: $LevelResource;
        static GENERATED_DIR: $LevelResource;
        static LEVEL_DATA_FILE: $LevelResource;
        static MAP_RESOURCE_FILE: $LevelResource;
        static ROOT: $LevelResource;
        static ICON_FILE: $LevelResource;
        static LOCK_FILE: $LevelResource;
        static OLD_LEVEL_DATA_FILE: $LevelResource;
        static PLAYER_STATS_DIR: $LevelResource;
        static PLAYER_DATA_DIR: $LevelResource;
        static DATAPACK_DIR: $LevelResource;
        constructor(arg0: string);
        get id(): string;
    }
    /**
     * @deprecated
     */
    export class $PrimaryLevelData$SpecialWorldProperty extends $Enum<$PrimaryLevelData$SpecialWorldProperty> {
        static values(): $PrimaryLevelData$SpecialWorldProperty[];
        static valueOf(arg0: string): $PrimaryLevelData$SpecialWorldProperty;
        static FLAT: $PrimaryLevelData$SpecialWorldProperty;
        static NONE: $PrimaryLevelData$SpecialWorldProperty;
        static DEBUG: $PrimaryLevelData$SpecialWorldProperty;
    }
    /**
     * Values that may be interpreted as {@link $PrimaryLevelData$SpecialWorldProperty}.
     */
    export type $PrimaryLevelData$SpecialWorldProperty_ = "none" | "flat" | "debug";
    export class $LevelStorageSource$LevelCandidates extends $Record implements $Iterable<$LevelStorageSource$LevelDirectory> {
        isEmpty(): boolean;
        iterator(): $Iterator<$LevelStorageSource$LevelDirectory>;
        levels(): $List<$LevelStorageSource$LevelDirectory>;
        spliterator(): $Spliterator<$LevelStorageSource$LevelDirectory>;
        forEach(arg0: $Consumer_<$LevelStorageSource$LevelDirectory>): void;
        constructor(levels: $List_<$LevelStorageSource$LevelDirectory_>);
        [Symbol.iterator](): Iterator<$LevelStorageSource$LevelDirectory>
        get empty(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $LevelStorageSource$LevelCandidates}.
     */
    export type $LevelStorageSource$LevelCandidates_ = { levels?: $List_<$LevelStorageSource$LevelDirectory_>,  } | [levels?: $List_<$LevelStorageSource$LevelDirectory_>, ];
}
