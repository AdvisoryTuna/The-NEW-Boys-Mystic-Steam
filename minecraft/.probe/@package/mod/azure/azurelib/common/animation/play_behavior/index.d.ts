import { $AzAnimationControllerStateMachine$Context } from "@package/mod/azure/azurelib/common/animation/controller/state/machine";

declare module "@package/mod/azure/azurelib/common/animation/play_behavior" {
    export class $AzPlayBehavior {
        name(): string;
        onUpdate(arg0: $AzAnimationControllerStateMachine$Context<never>): void;
        onFinish(arg0: $AzAnimationControllerStateMachine$Context<never>): void;
    }
}
