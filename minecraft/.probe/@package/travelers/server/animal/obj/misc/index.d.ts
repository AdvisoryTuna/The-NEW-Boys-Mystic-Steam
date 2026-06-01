import { $Record } from "@package/java/lang";

declare module "@package/travelers/server/animal/obj/misc" {
    export class $DropObject extends $Record {
        type(): $DropType;
        maxDrop(): number;
        constructor(maxDrop: number, type: $DropType);
    }
    /**
     * Values that may be interpreted as {@link $DropObject}.
     */
    export type $DropObject_ = { maxDrop?: number, type?: $DropType,  } | [maxDrop?: number, type?: $DropType, ];
}
