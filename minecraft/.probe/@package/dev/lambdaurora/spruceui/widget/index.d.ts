import { $SprucePositioned, $Position } from "@package/dev/lambdaurora/spruceui";
import { $NarratableEntry } from "@package/net/minecraft/client/gui/narration";
import { $Renderable } from "@package/net/minecraft/client/gui/components";

declare module "@package/dev/lambdaurora/spruceui/widget" {
    export class $SpruceWidget {
    }
    export interface $SpruceWidget extends $SprucePositioned, $SpruceElement, $NarratableEntry, $Renderable {
        isActive(): boolean;
        getWidth(): number;
        getHeight(): number;
        getPosition(): $Position;
        getY(): number;
        isFocusedOrHovered(): boolean;
        isMouseHovered(): boolean;
        setActive(arg0: boolean): void;
        setVisible(arg0: boolean): void;
        getEndX(): number;
        getEndY(): number;
        isVisible(): boolean;
        isMouseOver(mouseX: number, mouseY: number): boolean;
        setDragging(arg0: boolean): void;
        isDragging(): boolean;
        setFocused(arg0: boolean): void;
        isFocused(): boolean;
        getX(): number;
        get width(): number;
        get height(): number;
        get position(): $Position;
        get y(): number;
        get focusedOrHovered(): boolean;
        get mouseHovered(): boolean;
        get endX(): number;
        get endY(): number;
        get x(): number;
    }
}
