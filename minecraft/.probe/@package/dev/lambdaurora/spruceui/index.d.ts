import { $SpruceWidget } from "@package/dev/lambdaurora/spruceui/widget";
export * as widget from "@package/dev/lambdaurora/spruceui/widget";
export * as util from "@package/dev/lambdaurora/spruceui/util";
export * as option from "@package/dev/lambdaurora/spruceui/option";

declare module "@package/dev/lambdaurora/spruceui" {
    export class $Position implements $SprucePositioned {
        static of(anchor: $SprucePositioned, x: number, y: number): $Position;
        static of(x: number, y: number): $Position;
        copy(): $Position;
        move(x: number, y: number): $Position;
        static origin(): $Position;
        getY(): number;
        static center(width: number, y: number): $Position;
        static center(anchor: $SprucePositioned, width: number, y: number): $Position;
        static center(parent: $SpruceWidget, y: number): $Position;
        getAnchor(): $SprucePositioned;
        setAnchor(anchor: $SprucePositioned): void;
        getX(): number;
        setRelativeY(y: number): void;
        setRelativeX(x: number): void;
        getRelativeX(): number;
        getRelativeY(): number;
        get y(): number;
        get x(): number;
    }
}
