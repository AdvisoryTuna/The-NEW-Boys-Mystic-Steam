import { $Object, $Record } from "@package/java/lang";
import { $Cleaner$Cleanable } from "@package/java/lang/ref";

declare module "@package/me/cortex/voxy/common/util" {
    export class $TrackedObject {
        static register(track: boolean, obj: $Object): $TrackedObject$Ref;
        free(): void;
        isFreed(): boolean;
        assertNotFreed(): void;
        static createTrackedObject(forObj: $Object): $TrackedObject;
        static TRACK_OBJECT_ALLOCATION_STACKS: boolean;
        static TRACK_OBJECT_ALLOCATIONS: boolean;
        get freed(): boolean;
    }
    export class $TrackedObject$Ref extends $Record {
        cleanable(): $Cleaner$Cleanable;
        freedRef(): boolean[];
        constructor(cleanable: $Cleaner$Cleanable, freedRef: boolean[]);
    }
    /**
     * Values that may be interpreted as {@link $TrackedObject$Ref}.
     */
    export type $TrackedObject$Ref_ = { freedRef?: boolean[], cleanable?: $Cleaner$Cleanable,  } | [freedRef?: boolean[], cleanable?: $Cleaner$Cleanable, ];
    export class $Pair<A, B> extends $Record {
        left(): A;
        right(): B;
        constructor(left: A, right: B);
    }
    /**
     * Values that may be interpreted as {@link $Pair}.
     */
    export type $Pair_<A, B> = { left?: any, right?: any,  } | [left?: any, right?: any, ];
}
