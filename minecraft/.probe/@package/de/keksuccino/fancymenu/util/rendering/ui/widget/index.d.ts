import { $Consumer_, $Consumer } from "@package/java/util/function";
import { $RenderableResource } from "@package/de/keksuccino/fancymenu/util/resource";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $AbstractWidget, $AbstractSliderButton } from "@package/net/minecraft/client/gui/components";
import { $IAudio } from "@package/de/keksuccino/fancymenu/util/resource/resources/audio";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $Runnable_, $Runnable, $Enum } from "@package/java/lang";
import { $List } from "@package/java/util";
import { $DrawableColor } from "@package/de/keksuccino/fancymenu/util/rendering";

declare module "@package/de/keksuccino/fancymenu/util/rendering/ui/widget" {
    export class $UniqueLabeledSwitchCycleButton {
    }
    export interface $UniqueLabeledSwitchCycleButton {
        setLabeledSwitchComponentLabel_FancyMenu(arg0: $Component_): void;
        getLabeledSwitchComponentLabel_FancyMenu(): $Component;
    }
    export class $CustomizableSlider {
    }
    export interface $CustomizableSlider {
        setNineSliceCustomSliderHandle_FancyMenu(arg0: boolean): void;
        getNineSliceSliderHandleBorderX_FancyMenu(): number;
        isNineSliceCustomSliderHandle_FancyMenu(): boolean;
        setNineSliceSliderHandleBorderY_FancyMenu(arg0: number): void;
        getNineSliceSliderHandleBorderY_FancyMenu(): number;
        setNineSliceSliderHandleBorderX_FancyMenu(arg0: number): void;
        setCustomSliderBackgroundNormalFancyMenu(arg0: $RenderableResource): void;
        getCustomSliderBackgroundNormalFancyMenu(): $RenderableResource;
        renderSliderBackgroundFancyMenu(arg0: $GuiGraphics, arg1: $AbstractSliderButton, arg2: boolean): boolean;
        getNineSliceSliderHandleBorderTop_FancyMenu(): number;
        getNineSliceSliderHandleBorderLeft_FancyMenu(): number;
        setNineSliceSliderBackgroundBorderX_FancyMenu(arg0: number): void;
        getNineSliceSliderHandleBorderBottom_FancyMenu(): number;
        getNineSliceSliderBackgroundBorderX_FancyMenu(): number;
        setNineSliceSliderHandleBorderTop_FancyMenu(arg0: number): void;
        setNineSliceSliderHandleBorderRight_FancyMenu(arg0: number): void;
        setNineSliceSliderHandleBorderLeft_FancyMenu(arg0: number): void;
        getNineSliceSliderHandleBorderRight_FancyMenu(): number;
        setNineSliceSliderHandleBorderBottom_FancyMenu(arg0: number): void;
        setNineSliceCustomSliderBackground_FancyMenu(arg0: boolean): void;
        isNineSliceCustomSliderBackground_FancyMenu(): boolean;
        getCustomSliderBackgroundHighlightedFancyMenu(): $RenderableResource;
        setCustomSliderBackgroundHighlightedFancyMenu(arg0: $RenderableResource): void;
        getNineSliceSliderBackgroundBorderY_FancyMenu(): number;
        setNineSliceSliderBackgroundBorderLeft_FancyMenu(arg0: number): void;
        getNineSliceSliderBackgroundBorderLeft_FancyMenu(): number;
        getNineSliceSliderBackgroundBorderTop_FancyMenu(): number;
        getNineSliceSliderBackgroundBorderBottom_FancyMenu(): number;
        setNineSliceSliderBackgroundBorderY_FancyMenu(arg0: number): void;
        setNineSliceSliderBackgroundBorderTop_FancyMenu(arg0: number): void;
        getNineSliceSliderBackgroundBorderRight_FancyMenu(): number;
        setNineSliceSliderBackgroundBorderBottom_FancyMenu(arg0: number): void;
        setNineSliceSliderBackgroundBorderRight_FancyMenu(arg0: number): void;
    }
    export class $CustomizableWidget$CustomBackgroundResetBehavior extends $Enum<$CustomizableWidget$CustomBackgroundResetBehavior> {
        static values(): $CustomizableWidget$CustomBackgroundResetBehavior[];
        static valueOf(arg0: string): $CustomizableWidget$CustomBackgroundResetBehavior;
        static RESET_ON_UNHOVER: $CustomizableWidget$CustomBackgroundResetBehavior;
        static RESET_NEVER: $CustomizableWidget$CustomBackgroundResetBehavior;
        static RESET_ON_HOVER: $CustomizableWidget$CustomBackgroundResetBehavior;
        static RESET_ON_HOVER_AND_UNHOVER: $CustomizableWidget$CustomBackgroundResetBehavior;
    }
    /**
     * Values that may be interpreted as {@link $CustomizableWidget$CustomBackgroundResetBehavior}.
     */
    export type $CustomizableWidget$CustomBackgroundResetBehavior_ = "reset_never" | "reset_on_hover" | "reset_on_unhover" | "reset_on_hover_and_unhover";
    export class $UniqueWidget {
    }
    export interface $UniqueWidget {
        getWidgetIdentifierFancyMenu(): string;
        setWidgetIdentifierFancyMenu(arg0: string): $AbstractWidget;
    }
    export class $CustomizableWidget {
    }
    export interface $CustomizableWidget {
        resetWidgetSizeAndPositionFancyMenu(): void;
        getHoverOrFocusStateListenersFancyMenu(): $List<$Consumer<boolean>>;
        setCustomBackgroundInactiveFancyMenu(arg0: $RenderableResource): void;
        setNineSliceCustomBackground_FancyMenu(arg0: boolean): void;
        getResetCustomizationsListenersFancyMenu(): $List<$Runnable>;
        getCustomBackgroundResetBehaviorFancyMenu(): $CustomizableWidget$CustomBackgroundResetBehavior;
        tickHoverOrFocusStateListenersFancyMenu(arg0: boolean): void;
        getCustomBackgroundInactiveFancyMenu(): $RenderableResource;
        addHoverOrFocusStateListenerFancyMenu(arg0: $Consumer_<boolean>): void;
        addResetCustomizationsListenerFancyMenu(arg0: $Runnable_): void;
        setCustomBackgroundResetBehaviorFancyMenu(arg0: $CustomizableWidget$CustomBackgroundResetBehavior_): void;
        getHitboxHorizontalTiltDegreesFancyMenu(): number;
        getHitboxVerticalTiltDegreesFancyMenu(): number;
        setNineSliceBorderY_FancyMenu(arg0: number): void;
        addHoverStateListenerFancyMenu(arg0: $Consumer_<boolean>): void;
        getLabelHoverColorFancyMenu(): $DrawableColor;
        stopCustomClickSoundFancyMenu(): void;
        getCustomBackgroundNormalFancyMenu(): $RenderableResource;
        renderCustomBackgroundFancyMenu(arg0: $AbstractWidget, arg1: $GuiGraphics, arg2: number, arg3: number, arg4: number, arg5: number): boolean;
        getFocusStateListenersFancyMenu(): $List<$Consumer<boolean>>;
        getCustomClickSoundFancyMenu(): $IAudio;
        getHitboxRotationDegreesFancyMenu(): number;
        tickHoverStateListenersFancyMenu(arg0: boolean): void;
        isUnderlineLabelOnHoverFancyMenu(): boolean;
        setLastHoverOrFocusStateFancyMenu(arg0: boolean): void;
        setLabelHoverColorFancyMenu(arg0: $DrawableColor): void;
        setNineSliceBorderTop_FancyMenu(arg0: number): void;
        setNineSliceBorderLeft_FancyMenu(arg0: number): void;
        tickFocusStateListenersFancyMenu(arg0: boolean): void;
        getOriginalMessageFancyMenu(): $Component;
        addFocusStateListenerFancyMenu(arg0: $Consumer_<boolean>): void;
        setNineSliceBorderX_FancyMenu(arg0: number): void;
        setNineSliceBorderBottom_FancyMenu(arg0: number): void;
        setNineSliceBorderRight_FancyMenu(arg0: number): void;
        setCustomBackgroundHoverFancyMenu(arg0: $RenderableResource): void;
        getCustomBackgroundHoverFancyMenu(): $RenderableResource;
        getLastHoverOrFocusStateFancyMenu(): boolean;
        setCustomClickSoundFancyMenu(arg0: $IAudio): void;
        setCustomBackgroundNormalFancyMenu(arg0: $RenderableResource): void;
        getHoverStateListenersFancyMenu(): $List<$Consumer<boolean>>;
        setUnderlineLabelOnHoverFancyMenu(arg0: boolean): void;
        setHiddenFancyMenu(arg0: boolean): void;
        getUnhoverSoundFancyMenu(): $IAudio;
        getCustomLabelFancyMenu(): $Component;
        setHoverLabelFancyMenu(arg0: $Component_): void;
        setCustomLabelFancyMenu(arg0: $Component_): void;
        setLabelBaseColorFancyMenu(arg0: $DrawableColor): void;
        setLastFocusStateFancyMenu(arg0: boolean): void;
        setCustomHeightFancyMenu(arg0: number): void;
        setCustomXFancyMenu(arg0: number): void;
        setLastHoverStateFancyMenu(arg0: boolean): void;
        setCustomYFancyMenu(arg0: number): void;
        isLabelShadowFancyMenu(): boolean;
        getLabelBaseColorFancyMenu(): $DrawableColor;
        getLabelScaleFancyMenu(): number;
        getLastHoverStateFancyMenu(): boolean;
        getHoverLabelFancyMenu(): $Component;
        setUnhoverSoundFancyMenu(arg0: $IAudio): void;
        resolveLabelScaleFancyMenu(): number;
        getLastFocusStateFancyMenu(): boolean;
        setLabelShadowFancyMenu(arg0: boolean): void;
        setHoverSoundFancyMenu(arg0: $IAudio): void;
        setLabelScaleFancyMenu(arg0: number): void;
        setCustomWidthFancyMenu(arg0: number): void;
        setHitboxRotationFancyMenu(arg0: number, arg1: number, arg2: number): void;
        getHoverSoundFancyMenu(): $IAudio;
        getCustomWidthFancyMenu(): number;
        getCustomYFancyMenu(): number;
        getCustomXFancyMenu(): number;
        getCustomHeightFancyMenu(): number;
        stopHoverSoundFancyMenu(): void;
        stopUnhoverSoundFancyMenu(): void;
        isHiddenFancyMenu(): boolean;
        getNineSliceCustomBackgroundBorderTop_FancyMenu(): number;
        getNineSliceCustomBackgroundBorderX_FancyMenu(): number;
        getNineSliceCustomBackgroundBorderLeft_FancyMenu(): number;
        getNineSliceCustomBackgroundBorderRight_FancyMenu(): number;
        isNineSliceCustomBackgroundTexture_FancyMenu(): boolean;
        getNineSliceCustomBackgroundBorderBottom_FancyMenu(): number;
        getNineSliceCustomBackgroundBorderY_FancyMenu(): number;
        resetWidgetCustomizationsFancyMenu(): void;
        get hoverOrFocusStateListenersFancyMenu(): $List<$Consumer<boolean>>;
        set nineSliceCustomBackground_FancyMenu(value: boolean);
        get resetCustomizationsListenersFancyMenu(): $List<$Runnable>;
        get hitboxHorizontalTiltDegreesFancyMenu(): number;
        get hitboxVerticalTiltDegreesFancyMenu(): number;
        set nineSliceBorderY_FancyMenu(value: number);
        get focusStateListenersFancyMenu(): $List<$Consumer<boolean>>;
        get hitboxRotationDegreesFancyMenu(): number;
        set nineSliceBorderTop_FancyMenu(value: number);
        set nineSliceBorderLeft_FancyMenu(value: number);
        get originalMessageFancyMenu(): $Component;
        set nineSliceBorderX_FancyMenu(value: number);
        set nineSliceBorderBottom_FancyMenu(value: number);
        set nineSliceBorderRight_FancyMenu(value: number);
        get hoverStateListenersFancyMenu(): $List<$Consumer<boolean>>;
        get nineSliceCustomBackgroundBorderTop_FancyMenu(): number;
        get nineSliceCustomBackgroundBorderX_FancyMenu(): number;
        get nineSliceCustomBackgroundBorderLeft_FancyMenu(): number;
        get nineSliceCustomBackgroundBorderRight_FancyMenu(): number;
        get nineSliceCustomBackgroundTexture_FancyMenu(): boolean;
        get nineSliceCustomBackgroundBorderBottom_FancyMenu(): number;
        get nineSliceCustomBackgroundBorderY_FancyMenu(): number;
    }
}
