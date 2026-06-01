import { $BlockPos, $BlockPos_ } from "@package/net/minecraft/core";
import { $FriendlyByteBuf } from "@package/net/minecraft/network";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $TravelersNode, $TravelersTarget } from "@package/travelers/server/animal/entity/pathingsystem/node/obj";
import { $Record } from "@package/java/lang";
import { $Set_, $List, $List_, $Set } from "@package/java/util";
import { $Vec3 } from "@package/net/minecraft/world/phys";
export * as node from "@package/travelers/server/animal/entity/pathingsystem/node";
export * as navigation from "@package/travelers/server/animal/entity/pathingsystem/navigation";
export * as control from "@package/travelers/server/animal/entity/pathingsystem/control";

declare module "@package/travelers/server/animal/entity/pathingsystem" {
    export class $TravelersPath {
        isReached(): boolean;
        isDone(): boolean;
        copy(): $TravelersPath;
        getTarget(): $BlockPos;
        advance(): void;
        replaceNode(arg0: number, arg1: $TravelersNode): void;
        getNode(arg0: number): $TravelersNode;
        getNextNodeIndex(): number;
        getNextNodePos(): $BlockPos;
        getNodeCount(): number;
        getNextEntityPos(arg0: $Entity): $Vec3;
        getNextNode(): $TravelersNode;
        getNodes(): $List<$TravelersNode>;
        static createFromStream(arg0: $FriendlyByteBuf): $TravelersPath;
        writeToStream(arg0: $FriendlyByteBuf): void;
        getDebugData(): $TravelersPath$DebugData;
        getNodePos(arg0: number): $BlockPos;
        getEndNode(): $TravelersNode;
        sameAs(arg0: $TravelersPath): boolean;
        canReach(): boolean;
        debugData(): $TravelersPath$DebugData;
        setNextNodeIndex(arg0: number): void;
        static readNodeArray(arg0: $FriendlyByteBuf): $TravelersNode[];
        static writeNodeArray(arg0: $FriendlyByteBuf, arg1: $TravelersNode[]): void;
        getEntityPosAtNode(arg0: $Entity, arg1: number): $Vec3;
        notStarted(): boolean;
        getPreviousNode(): $TravelersNode;
        getDistToTarget(): number;
        setDebugData(arg0: $TravelersPath$DebugData_): void;
        constructor(arg0: $List_<$TravelersNode>, arg1: $BlockPos_, arg2: boolean);
        get reached(): boolean;
        get done(): boolean;
        get target(): $BlockPos;
        get nextNodePos(): $BlockPos;
        get nodeCount(): number;
        get nextNode(): $TravelersNode;
        get nodes(): $List<$TravelersNode>;
        get endNode(): $TravelersNode;
        get previousNode(): $TravelersNode;
        get distToTarget(): number;
    }
    export class $TravelersPath$DebugData extends $Record {
        write(arg0: $FriendlyByteBuf): void;
        static read(arg0: $FriendlyByteBuf): $TravelersPath$DebugData;
        targetNodes(): $Set<$TravelersTarget>;
        openSet(): $TravelersNode[];
        closedSet(): $TravelersNode[];
        constructor(openSet: $TravelersNode[], closedSet: $TravelersNode[], targetNodes: $Set_<$TravelersTarget>);
    }
    /**
     * Values that may be interpreted as {@link $TravelersPath$DebugData}.
     */
    export type $TravelersPath$DebugData_ = { targetNodes?: $Set_<$TravelersTarget>, closedSet?: $TravelersNode[], openSet?: $TravelersNode[],  } | [targetNodes?: $Set_<$TravelersTarget>, closedSet?: $TravelersNode[], openSet?: $TravelersNode[], ];
}
