import { $MathValue, $MathValue_ } from "@package/software/bernie/geckolib/loading/math";
import { $GeoBone } from "@package/software/bernie/geckolib/cache/object";
import { $Record } from "@package/java/lang";
import { $LinkedList, $List, $List_ } from "@package/java/util";
import { $BoneSnapshot } from "@package/software/bernie/geckolib/animation/state";
import { $EasingType_, $EasingType } from "@package/software/bernie/geckolib/animation";
export * as event from "@package/software/bernie/geckolib/animation/keyframe/event";

declare module "@package/software/bernie/geckolib/animation/keyframe" {
    export class $AnimationPointQueue extends $LinkedList<$AnimationPoint> {
        constructor();
    }
    export class $KeyframeStack<T extends $Keyframe<never>> extends $Record {
        static from<F extends $Keyframe<never>>(arg0: $KeyframeStack_<F>): $KeyframeStack<F>;
        xKeyframes(): $List<T>;
        yKeyframes(): $List<T>;
        zKeyframes(): $List<T>;
        getLastKeyframeTime(): number;
        constructor();
        constructor(xKeyframes: $List_<T>, yKeyframes: $List_<T>, zKeyframes: $List_<T>);
        get lastKeyframeTime(): number;
    }
    /**
     * Values that may be interpreted as {@link $KeyframeStack}.
     */
    export type $KeyframeStack_<T> = { xKeyframes?: $List_<$Keyframe_<never>>, yKeyframes?: $List_<$Keyframe_<never>>, zKeyframes?: $List_<$Keyframe_<never>>,  } | [xKeyframes?: $List_<$Keyframe_<never>>, yKeyframes?: $List_<$Keyframe_<never>>, zKeyframes?: $List_<$Keyframe_<never>>, ];
    export class $BoneAnimationQueue extends $Record {
        positionXQueue(): $AnimationPointQueue;
        rotationZQueue(): $AnimationPointQueue;
        rotationYQueue(): $AnimationPointQueue;
        positionZQueue(): $AnimationPointQueue;
        scaleZQueue(): $AnimationPointQueue;
        positionYQueue(): $AnimationPointQueue;
        scaleYQueue(): $AnimationPointQueue;
        rotationXQueue(): $AnimationPointQueue;
        scaleXQueue(): $AnimationPointQueue;
        bone(): $GeoBone;
        addScales(arg0: $AnimationPoint_, arg1: $AnimationPoint_, arg2: $AnimationPoint_): void;
        addNextRotation(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: $BoneSnapshot, arg4: $BoneSnapshot, arg5: $AnimationPoint_, arg6: $AnimationPoint_, arg7: $AnimationPoint_): void;
        addPositions(arg0: $AnimationPoint_, arg1: $AnimationPoint_, arg2: $AnimationPoint_): void;
        addNextScale(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: $BoneSnapshot, arg4: $AnimationPoint_, arg5: $AnimationPoint_, arg6: $AnimationPoint_): void;
        addNextPosition(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: $BoneSnapshot, arg4: $AnimationPoint_, arg5: $AnimationPoint_, arg6: $AnimationPoint_): void;
        addRotations(arg0: $AnimationPoint_, arg1: $AnimationPoint_, arg2: $AnimationPoint_): void;
        addScaleYPoint(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: number, arg4: number): void;
        addScaleZPoint(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: number, arg4: number): void;
        addPosZPoint(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: number, arg4: number): void;
        addRotationYPoint(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: number, arg4: number): void;
        addRotationZPoint(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: number, arg4: number): void;
        addPosXPoint(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: number, arg4: number): void;
        addRotationXPoint(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: number, arg4: number): void;
        addScaleXPoint(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: number, arg4: number): void;
        addPosYPoint(arg0: $Keyframe_<never>, arg1: number, arg2: number, arg3: number, arg4: number): void;
        constructor(arg0: $GeoBone);
        constructor(bone: $GeoBone, rotationXQueue: $AnimationPointQueue, rotationYQueue: $AnimationPointQueue, rotationZQueue: $AnimationPointQueue, positionXQueue: $AnimationPointQueue, positionYQueue: $AnimationPointQueue, positionZQueue: $AnimationPointQueue, scaleXQueue: $AnimationPointQueue, scaleYQueue: $AnimationPointQueue, scaleZQueue: $AnimationPointQueue);
    }
    /**
     * Values that may be interpreted as {@link $BoneAnimationQueue}.
     */
    export type $BoneAnimationQueue_ = { positionZQueue?: $AnimationPointQueue, scaleYQueue?: $AnimationPointQueue, rotationYQueue?: $AnimationPointQueue, bone?: $GeoBone, positionYQueue?: $AnimationPointQueue, rotationXQueue?: $AnimationPointQueue, scaleXQueue?: $AnimationPointQueue, scaleZQueue?: $AnimationPointQueue, rotationZQueue?: $AnimationPointQueue, positionXQueue?: $AnimationPointQueue,  } | [positionZQueue?: $AnimationPointQueue, scaleYQueue?: $AnimationPointQueue, rotationYQueue?: $AnimationPointQueue, bone?: $GeoBone, positionYQueue?: $AnimationPointQueue, rotationXQueue?: $AnimationPointQueue, scaleXQueue?: $AnimationPointQueue, scaleZQueue?: $AnimationPointQueue, rotationZQueue?: $AnimationPointQueue, positionXQueue?: $AnimationPointQueue, ];
    export class $BoneAnimation extends $Record {
        boneName(): string;
        rotationKeyFrames(): $KeyframeStack<$Keyframe<$MathValue>>;
        positionKeyFrames(): $KeyframeStack<$Keyframe<$MathValue>>;
        scaleKeyFrames(): $KeyframeStack<$Keyframe<$MathValue>>;
        constructor(boneName: string, rotationKeyFrames: $KeyframeStack_<$Keyframe_<$MathValue_>>, positionKeyFrames: $KeyframeStack_<$Keyframe_<$MathValue_>>, scaleKeyFrames: $KeyframeStack_<$Keyframe_<$MathValue_>>);
    }
    /**
     * Values that may be interpreted as {@link $BoneAnimation}.
     */
    export type $BoneAnimation_ = { rotationKeyFrames?: $KeyframeStack_<$Keyframe_<$MathValue_>>, boneName?: string, scaleKeyFrames?: $KeyframeStack_<$Keyframe_<$MathValue_>>, positionKeyFrames?: $KeyframeStack_<$Keyframe_<$MathValue_>>,  } | [rotationKeyFrames?: $KeyframeStack_<$Keyframe_<$MathValue_>>, boneName?: string, scaleKeyFrames?: $KeyframeStack_<$Keyframe_<$MathValue_>>, positionKeyFrames?: $KeyframeStack_<$Keyframe_<$MathValue_>>, ];
    export class $AnimationPoint extends $Record {
        currentTick(): number;
        animationEndValue(): number;
        animationStartValue(): number;
        transitionLength(): number;
        keyFrame(): $Keyframe<never>;
        constructor(keyFrame: $Keyframe_<never>, currentTick: number, transitionLength: number, animationStartValue: number, animationEndValue: number);
    }
    /**
     * Values that may be interpreted as {@link $AnimationPoint}.
     */
    export type $AnimationPoint_ = { currentTick?: number, keyFrame?: $Keyframe_<never>, animationStartValue?: number, transitionLength?: number, animationEndValue?: number,  } | [currentTick?: number, keyFrame?: $Keyframe_<never>, animationStartValue?: number, transitionLength?: number, animationEndValue?: number, ];
    export class $Keyframe<T extends $MathValue> extends $Record {
        length(): number;
        endValue(): T;
        startValue(): T;
        easingType(): $EasingType;
        easingArgs(): $List<T>;
        constructor(length: number, startValue: T, endValue: T, easingType: $EasingType_, easingArgs: $List_<T>);
        constructor(arg0: number, arg1: T, arg2: T, arg3: $EasingType_);
        constructor(arg0: number, arg1: T, arg2: T);
    }
    /**
     * Values that may be interpreted as {@link $Keyframe}.
     */
    export type $Keyframe_<T> = { length?: number, endValue?: $MathValue_, easingType?: $EasingType_, easingArgs?: $List_<$MathValue_>, startValue?: $MathValue_,  } | [length?: number, endValue?: $MathValue_, easingType?: $EasingType_, easingArgs?: $List_<$MathValue_>, startValue?: $MathValue_, ];
}
