import { $VoxyInstance } from "@package/me/cortex/voxy/commonImpl";
import { $Mapper } from "@package/me/cortex/voxy/common/world/other";
import { $SectionStorage } from "@package/me/cortex/voxy/common/config/section";
import { $List_ } from "@package/java/util";
export * as service from "@package/me/cortex/voxy/common/world/service";
export * as other from "@package/me/cortex/voxy/common/world/other";

declare module "@package/me/cortex/voxy/common/world" {
    export class $WorldSection {
        set(x: number, y: number, z: number, id: number): number;
        release(hints: number): number;
        release(): number;
        static getIndex(x: number, y: number, z: number): number;
        tryAcquire(): boolean;
        acquire(count: number): number;
        acquire(): number;
        copyData(): number[];
        isFreed(): boolean;
        updateLvl0State(): boolean;
        static getChildIndex(x: number, y: number, z: number): number;
        getRefCount(): number;
        markDirty(): void;
        exchangeIsInSaveQueue(state: boolean): boolean;
        setNotDirty(): boolean;
        _unsafeGetRawDataArray(): number[];
        shouldSave(): boolean;
        copyDataTo(cache: number[], dstOffset: number): void;
        copyDataTo(cache: number[]): void;
        assertNotFree(): void;
        static _createRawUntrackedUnsafeSection(lvl: number, x: number, y: number, z: number): $WorldSection;
        getNonEmptyChildren(): number;
        _unsafeSetNonEmptyChildren(nonEmptyChildren: number): void;
        updateEmptyChildState(child: $WorldSection): number;
        addNonEmptyBlockCount(delta: number): number;
        getNonEmptyBlockCount(): number;
        lvl: number;
        static RELEASE_HINT_POSSIBLE_REUSE: number;
        static VERIFY_WORLD_SECTION_EXECUTION: boolean;
        x: number;
        y: number;
        z: number;
        key: number;
        static SECTION_VOLUME: number;
        get freed(): boolean;
        get refCount(): number;
        get nonEmptyChildren(): number;
        get nonEmptyBlockCount(): number;
    }
    export class $WorldEngine$ISectionSaveCallback {
    }
    export interface $WorldEngine$ISectionSaveCallback {
        save(arg0: $WorldEngine, arg1: $WorldSection, arg2: boolean, arg3: boolean): boolean;
    }
    /**
     * Values that may be interpreted as {@link $WorldEngine$ISectionSaveCallback}.
     */
    export type $WorldEngine$ISectionSaveCallback_ = ((arg0: $WorldEngine, arg1: $WorldSection, arg2: boolean, arg3: boolean) => boolean);
    export class $WorldEngine {
        acquire(pos: number): $WorldSection;
        acquire(lvl: number, x: number, y: number, z: number): $WorldSection;
        free(): void;
        isLive(): boolean;
        static getLevel(id: number): number;
        static getY(id: number): number;
        acquireRef(): void;
        releaseRef(): void;
        getMapper(): $Mapper;
        saveSection(section: $WorldSection): boolean;
        saveSection(section: $WorldSection, nonBlocking: boolean, sectionAlreadyAcquired: boolean): boolean;
        addDebugData(debug: $List_<string>): void;
        setDirtyCallback(callback: $WorldEngine$ISectionChangeCallback_): void;
        acquireIfExists(pos: number): $WorldSection;
        acquireIfExists(lvl: number, x: number, y: number, z: number): $WorldSection;
        static getWorldSectionId(lvl: number, x: number, y: number, z: number): number;
        getActiveSectionCount(): number;
        markDirty(section: $WorldSection): void;
        markDirty(section: $WorldSection, changeState: number, neighborMsk: number): void;
        isWorldIdle(): boolean;
        setSaveCallback(callback: $WorldEngine$ISectionSaveCallback_): void;
        isWorldUsed(): boolean;
        static getZ(id: number): number;
        static getX(id: number): number;
        markActive(): void;
        static pprintPos(pos: number): string;
        static UPDATE_TYPE_CHILD_EXISTENCE_BIT: number;
        static POS_FORMAT_VERSION: number;
        static UPDATE_TYPE_DONT_SAVE: number;
        static UPDATE_TYPE_BLOCK_BIT: number;
        static DEFAULT_UPDATE_FLAGS: number;
        instanceIn: $VoxyInstance;
        static MAX_LOD_LAYER: number;
        storage: $SectionStorage;
        constructor(storage: $SectionStorage);
        constructor(storage: $SectionStorage, instance: $VoxyInstance);
        get live(): boolean;
        get mapper(): $Mapper;
        set dirtyCallback(value: $WorldEngine$ISectionChangeCallback_);
        get activeSectionCount(): number;
        get worldIdle(): boolean;
        set saveCallback(value: $WorldEngine$ISectionSaveCallback_);
        get worldUsed(): boolean;
    }
    export class $WorldEngine$ISectionChangeCallback {
    }
    export interface $WorldEngine$ISectionChangeCallback {
        accept(arg0: $WorldSection, arg1: number, arg2: number): void;
    }
    /**
     * Values that may be interpreted as {@link $WorldEngine$ISectionChangeCallback}.
     */
    export type $WorldEngine$ISectionChangeCallback_ = ((arg0: $WorldSection, arg1: number, arg2: number) => void);
}
