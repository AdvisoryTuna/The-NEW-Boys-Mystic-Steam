import { $GeoBone } from "@package/software/bernie/geckolib/cache/object";

declare module "@package/software/bernie/geckolib/animation/state" {
    export class $BoneSnapshot {
        static copy(arg0: $BoneSnapshot): $BoneSnapshot;
        updateScale(arg0: number, arg1: number, arg2: number): void;
        updateOffset(arg0: number, arg1: number, arg2: number): void;
        stopRotAnim(arg0: number): void;
        startScaleAnim(): void;
        stopScaleAnim(arg0: number): void;
        stopPosAnim(arg0: number): void;
        startPosAnim(): void;
        startRotAnim(): void;
        getOffsetY(): number;
        getOffsetX(): number;
        updateRotation(arg0: number, arg1: number, arg2: number): void;
        getRotX(): number;
        getRotY(): number;
        getBone(): $GeoBone;
        getOffsetZ(): number;
        getScaleX(): number;
        getScaleZ(): number;
        getRotZ(): number;
        getScaleY(): number;
        isPosAnimInProgress(): boolean;
        isScaleAnimInProgress(): boolean;
        getLastResetScaleTick(): number;
        isRotAnimInProgress(): boolean;
        getLastResetPositionTick(): number;
        getLastResetRotationTick(): number;
        constructor(arg0: $GeoBone);
        get offsetY(): number;
        get offsetX(): number;
        get rotX(): number;
        get rotY(): number;
        get bone(): $GeoBone;
        get offsetZ(): number;
        get scaleX(): number;
        get scaleZ(): number;
        get rotZ(): number;
        get scaleY(): number;
        get posAnimInProgress(): boolean;
        get scaleAnimInProgress(): boolean;
        get lastResetScaleTick(): number;
        get rotAnimInProgress(): boolean;
        get lastResetPositionTick(): number;
        get lastResetRotationTick(): number;
    }
}
