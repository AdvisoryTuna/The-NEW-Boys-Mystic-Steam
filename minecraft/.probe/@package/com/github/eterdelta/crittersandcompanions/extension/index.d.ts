import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $GrapplingHookEntity } from "@package/com/github/eterdelta/crittersandcompanions/entity";
import { $Set } from "@package/java/util";

declare module "@package/com/github/eterdelta/crittersandcompanions/extension" {
    export class $ISilkLeashState {
    }
    export interface $ISilkLeashState {
        getLeashedByEntities(): $Set<$LivingEntity>;
        getLeashingEntities(): $Set<$LivingEntity>;
        sendLeashState(): void;
        get leashedByEntities(): $Set<$LivingEntity>;
        get leashingEntities(): $Set<$LivingEntity>;
    }
    export class $IBubbleState {
    }
    export interface $IBubbleState {
        isBubbleActive(): boolean;
        setBubbleActive(arg0: boolean): void;
    }
    export class $IGrapplingState {
    }
    export interface $IGrapplingState {
        setHook(arg0: $GrapplingHookEntity): void;
        getHook(): $GrapplingHookEntity;
    }
}
