import { $SmartAnimalBase } from "@package/travelers/server/animal/entity";
import { $SoundEvent_ } from "@package/net/minecraft/sounds";
import { $ModelType_ } from "@package/travelers/server/animal";
import { $Entity } from "@package/net/minecraft/world/entity";

declare module "@package/travelers/server/animal/obj/animation" {
    export class $TravelersAnimationDefinition {
        getName(): string;
        wrap(arg0: number): $TravelersAnimationWrapper;
        wrap(): $TravelersAnimationWrapper;
        disableLook(): $TravelersAnimationDefinition;
        disablePhysics(): $TravelersAnimationDefinition;
        isPhysicsEnabled(): boolean;
        soundAndLength(arg0: $SoundEvent_, arg1: number, arg2: number): $TravelersSoundAnimationDefinition;
        soundAndLength(arg0: $SoundEvent_, arg1: number, arg2: number, arg3: number): $TravelersSoundAnimationDefinition;
        soundAndLength(arg0: $SoundEvent_, arg1: number): $TravelersSoundAnimationDefinition;
        getGeckoAnimation(): $TravelersGeckoAnimation;
        getAzureAnimation(): $TravelersAzAnimation;
        getPlaybehaviour(): $PlayBehaviourType;
        getDefaultTickDuration(): number;
        getController(): $TravelersAnimationControllers$AnimationController;
        sendForEntity(arg0: $ModelType_, arg1: $Entity): void;
        sendForEntity(arg0: $SmartAnimalBase): void;
        isCanLook(): boolean;
        constructor(arg0: string, arg1: $TravelersAnimationControllers$AnimationController_, arg2: $PlayBehaviourType);
        constructor(arg0: string, arg1: $PlayBehaviourType, arg2: number);
        get name(): string;
        get physicsEnabled(): boolean;
        get geckoAnimation(): $TravelersGeckoAnimation;
        get azureAnimation(): $TravelersAzAnimation;
        get playbehaviour(): $PlayBehaviourType;
        get defaultTickDuration(): number;
        get controller(): $TravelersAnimationControllers$AnimationController;
        get canLook(): boolean;
    }
    export class $TravelersAnimationWrapper {
        getAnimation(): $TravelersAnimationDefinition;
        getTickDuration(): number;
        constructor(arg0: $TravelersAnimationDefinition);
        constructor(arg0: $TravelersAnimationDefinition, arg1: number);
        get animation(): $TravelersAnimationDefinition;
        get tickDuration(): number;
    }
}
