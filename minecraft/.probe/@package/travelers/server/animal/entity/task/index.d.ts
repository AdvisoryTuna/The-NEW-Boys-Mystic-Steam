import { $SmartAnimalBase } from "@package/travelers/server/animal/entity";
import { $TravelersTaskControllerAccessor } from "@package/jp/jurassicsaga/mixin/travelers";
import { $ImmutableList } from "@package/com/google/common/collect";
import { $Set, $HashMap } from "@package/java/util";
import { $Enum } from "@package/java/lang";

declare module "@package/travelers/server/animal/entity/task" {
    export class $TaskPriority extends $Enum<$TaskPriority> {
        static values(): $TaskPriority[];
        static compare(arg0: $TaskPriority_, arg1: $TaskPriority_): boolean;
        static valueOf(arg0: string): $TaskPriority;
        static VERY_HIGH: $TaskPriority;
        static HIGH: $TaskPriority;
        static MEDIUM: $TaskPriority;
        static LOW: $TaskPriority;
        static MEDIUM_HIGH: $TaskPriority;
        static VERY_LOW: $TaskPriority;
        static CONSTANT: $TaskPriority;
        static NONE: $TaskPriority;
        static DIRECT: $TaskPriority;
        static RUN_ONCE: $TaskPriority;
        static MEDIUM_LOW: $TaskPriority;
    }
    /**
     * Values that may be interpreted as {@link $TaskPriority}.
     */
    export type $TaskPriority_ = "run_once" | "none" | "very_low" | "low" | "medium_low" | "medium" | "medium_high" | "high" | "very_high" | "direct" | "constant";
    export class $TravelerTaskBase {
        run(): void;
        setPriority(arg0: $TaskPriority_): void;
        getPriority(): $TaskPriority;
        onStart(): void;
        stop(): void;
        isRunning(): boolean;
        tick(): void;
        cleanUp(): void;
        requiresUpdateEveryTick(): boolean;
        shouldRun(): boolean;
        isShouldStop(): boolean;
        canContinueRunning(): boolean;
        canInterrupt(): boolean;
        actuallyStop(): void;
        getGoals(): $Set<$TaskGoal>;
        onStop(): void;
        constructor(arg0: $SmartAnimalBase);
        get running(): boolean;
        get shouldStop(): boolean;
        get goals(): $Set<$TaskGoal>;
    }
    export class $TaskGoal extends $Enum<$TaskGoal> {
        static values(): $TaskGoal[];
        static valueOf(arg0: string): $TaskGoal;
        static METABOLISM: $TaskGoal;
        static IDLE: $TaskGoal;
        static MOVEMENT: $TaskGoal;
        static MISC: $TaskGoal;
        static ATTACK: $TaskGoal;
    }
    /**
     * Values that may be interpreted as {@link $TaskGoal}.
     */
    export type $TaskGoal_ = "metabolism" | "movement" | "idle" | "attack" | "misc";
    export class $TravelerTaskController implements $TravelersTaskControllerAccessor {
        stopTask(arg0: $TaskGoal_): void;
        getPossibleTasks(): $ImmutableList<$TravelerTaskBase>;
        getPossibleTasksNoOccupations(): $ImmutableList<$TravelerTaskBase>;
        registerTask(arg0: $TravelerTaskBase): void;
        tickController(): void;
        setGoalOccupied(arg0: $TaskPriority_, arg1: $TaskGoal_, arg2: $TravelerTaskBase): boolean;
        isGoalOccupied(arg0: $TaskPriority_, arg1: $TaskGoal_): boolean;
        getOccupations(): $HashMap<$TaskGoal, $TravelerTaskBase>;
        constructor();
        get possibleTasks(): $ImmutableList<$TravelerTaskBase>;
        get possibleTasksNoOccupations(): $ImmutableList<$TravelerTaskBase>;
        get occupations(): $HashMap<$TaskGoal, $TravelerTaskBase>;
    }
}
