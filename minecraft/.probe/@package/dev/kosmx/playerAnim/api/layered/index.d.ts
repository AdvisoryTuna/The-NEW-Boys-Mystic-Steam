import { $AbstractFadeModifier, $AbstractModifier } from "@package/dev/kosmx/playerAnim/api/layered/modifier";
import { $TransformType_ } from "@package/dev/kosmx/playerAnim/api";
import { $FirstPersonConfiguration, $FirstPersonMode } from "@package/dev/kosmx/playerAnim/api/firstPerson";
import { $Vec3f } from "@package/dev/kosmx/playerAnim/core/util";
export * as modifier from "@package/dev/kosmx/playerAnim/api/layered/modifier";

declare module "@package/dev/kosmx/playerAnim/api/layered" {
    export class $AnimationStack implements $IAnimation {
        isActive(): boolean;
        removeLayer(layer: $IAnimation): boolean;
        removeLayer(layerLevel: number): boolean;
        tick(): void;
        setupAnim(tickDelta: number): void;
        addAnimLayer(priority: number, layer: $IAnimation): void;
        getFirstPersonConfiguration(tickDelta: number): $FirstPersonConfiguration;
        getFirstPersonMode(tickDelta: number): $FirstPersonMode;
        get3DTransform(modelName: string, type: $TransformType_, tickDelta: number, value0: $Vec3f): $Vec3f;
        constructor();
        get active(): boolean;
        set upAnim(value: number);
    }
    export class $AnimationContainer<T extends $IAnimation> implements $IAnimation {
        isActive(): boolean;
        tick(): void;
        setupAnim(tickDelta: number): void;
        getFirstPersonConfiguration(tickDelta: number): $FirstPersonConfiguration;
        getFirstPersonMode(tickDelta: number): $FirstPersonMode;
        get3DTransform(modelName: string, type: $TransformType_, tickDelta: number, value0: $Vec3f): $Vec3f;
        setAnim(newAnim: T): void;
        getAnim(): T;
        constructor(anim: T);
        constructor();
        get active(): boolean;
        set upAnim(value: number);
    }
    export class $IAnimation {
    }
    export interface $IAnimation {
        isActive(): boolean;
        tick(): void;
        setupAnim(arg0: number): void;
        getFirstPersonConfiguration(tickDelta: number): $FirstPersonConfiguration;
        getFirstPersonMode(tickDelta: number): $FirstPersonMode;
        get3DTransform(arg0: string, arg1: $TransformType_, arg2: number, arg3: $Vec3f): $Vec3f;
        get active(): boolean;
        set upAnim(value: number);
    }
    export class $ModifierLayer<T extends $IAnimation> implements $IAnimation {
        size(): number;
        isActive(): boolean;
        getAnimation(): T;
        tick(): void;
        addModifierBefore(modifier: $AbstractModifier): void;
        setupAnim(tickDelta: number): void;
        addModifier(modifier: $AbstractModifier, idx: number): void;
        setAnimation(animation: T): void;
        removeModifier(idx: number): void;
        getFirstPersonConfiguration(tickDelta: number): $FirstPersonConfiguration;
        getFirstPersonMode(tickDelta: number): $FirstPersonMode;
        get3DTransform(modelName: string, type: $TransformType_, tickDelta: number, value0: $Vec3f): $Vec3f;
        addModifierLast(modifier: $AbstractModifier): void;
        replaceAnimationWithFade(fadeModifier: $AbstractFadeModifier, newAnimation: T): void;
        replaceAnimationWithFade(fadeModifier: $AbstractFadeModifier, newAnimation: T, fadeFromNothing: boolean): void;
        constructor(animation: T, ...modifiers: $AbstractModifier[]);
        constructor();
        get active(): boolean;
        set upAnim(value: number);
    }
}
