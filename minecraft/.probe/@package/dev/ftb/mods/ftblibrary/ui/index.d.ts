import { $Component_, $FormattedText, $Component } from "@package/net/minecraft/network/chat";
import { $BooleanConsumer_, $TooltipList } from "@package/dev/ftb/mods/ftblibrary/util";
import { $Minecraft } from "@package/net/minecraft/client";
import { $Window } from "@package/com/mojang/blaze3d/platform";
import { $List, $List_ } from "@package/java/util";
import { $FormattedCharSequence_ } from "@package/net/minecraft/util";
import { $PositionedIngredient } from "@package/dev/ftb/mods/ftblibrary/util/client";
import { $Consumer_ } from "@package/java/util/function";
import { $Screen } from "@package/net/minecraft/client/gui/screens";
import { $Color4I, $ImageIcon, $Icon } from "@package/dev/ftb/mods/ftblibrary/icon";
import { $Iterable_, $Enum, $Runnable_, $Comparable, $Object, $Runnable } from "@package/java/lang";
import { $Font, $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $Key, $KeyModifiers, $MouseButton } from "@package/dev/ftb/mods/ftblibrary/ui/input";
export * as input from "@package/dev/ftb/mods/ftblibrary/ui/input";

declare module "@package/dev/ftb/mods/ftblibrary/ui" {
    export class $ContextMenu extends $ModalPanel implements $PopupMenu {
        getModalPanel(): $ModalPanel;
        setMaxRows(maxRows: number): void;
        setDrawVerticalSeparators(drawVerticalSeparators: boolean): void;
        hasIcons(): boolean;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(panel: $Panel, i: $List_<$ContextMenuItem>);
        get modalPanel(): $ModalPanel;
        set maxRows(value: number);
        set drawVerticalSeparators(value: boolean);
    }
    export class $Panel extends $Widget {
        add(widget: $Widget): void;
        addAll(list: $Iterable_<$Widget>): void;
        setOffset(flag: boolean): void;
        align(layout: $WidgetLayout_): number;
        refreshWidgets(): void;
        setScrollStep(s: number): void;
        drawBackground(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        alignWidgets(): void;
        setOnlyRenderWidgetsInside(value: boolean): void;
        getScrollX(): number;
        getScrollY(): number;
        setScrollX(scroll: number): void;
        setScrollY(scroll: number): void;
        drawWidget(graphics: $GuiGraphics, theme: $Theme, widget: $Widget, x: number, y: number, w: number, h: number): void;
        getContentHeight(): number;
        clearWidgets(): void;
        addWidgets(): void;
        getWidget(index: number): $Widget;
        isOffset(): boolean;
        getWidgets(): $List<$Widget>;
        getOnlyRenderWidgetsInside(): boolean;
        setOnlyInteractWithWidgetsInside(value: boolean): void;
        getOnlyInteractWithWidgetsInside(): boolean;
        getScrollStep(): number;
        movePanelScroll(dx: number, dy: number): boolean;
        scrollPanel(scroll: number): boolean;
        getContentWidth(): number;
        isMouseOverAnyWidget(): boolean;
        drawOffsetBackground(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        isDefaultScrollVertical(): boolean;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(panel: $Panel);
        get contentHeight(): number;
        get widgets(): $List<$Widget>;
        get contentWidth(): number;
        get mouseOverAnyWidget(): boolean;
        get defaultScrollVertical(): boolean;
    }
    export class $WidgetType extends $Enum<$WidgetType> {
        static values(): $WidgetType[];
        static valueOf(name: string): $WidgetType;
        static mouseOver(mouseOver: boolean): $WidgetType;
        static DISABLED: $WidgetType;
        static MOUSE_OVER: $WidgetType;
        static NORMAL: $WidgetType;
    }
    /**
     * Values that may be interpreted as {@link $WidgetType}.
     */
    export type $WidgetType_ = "normal" | "mouse_over" | "disabled";
    export class $Theme {
        drawSlot(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_): void;
        drawButton(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_): void;
        drawPanelBackground(graphics: $GuiGraphics, x: number, y: number, w: number, h: number): void;
        drawScrollBarBackground(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_): void;
        drawWidget(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_): void;
        drawString(graphics: $GuiGraphics, text: $Object, x: number, y: number, color: $Color4I, flags: number): number;
        drawString(graphics: $GuiGraphics, text: $Object, x: number, y: number, flags: number): number;
        drawString(graphics: $GuiGraphics, text: $Object, x: number, y: number): number;
        getFont(): $Font;
        drawTextBox(graphics: $GuiGraphics, x: number, y: number, w: number, h: number): void;
        getStringWidth(text: $FormattedText): number;
        getStringWidth(text: string): number;
        getStringWidth(text: $FormattedCharSequence_): number;
        drawScrollBar(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_, vertical: boolean): void;
        getFontHeight(): number;
        trimStringToWidth(text: string, width: number): string;
        trimStringToWidth(text: $FormattedText, width: number): $FormattedText;
        getContentColor(type: $WidgetType_): $Color4I;
        drawGui(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_): void;
        drawContextMenuBackground(graphics: $GuiGraphics, x: number, y: number, w: number, h: number): void;
        drawCheckboxBackground(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, radioButton: boolean): void;
        getInvertedContentColor(): $Color4I;
        trimStringToWidthReverse(text: string, width: number): string;
        listFormattedStringToWidth(text: $FormattedText, width: number): $List<$FormattedText>;
        drawCheckbox(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_, selected: boolean, radioButton: boolean): void;
        drawHorizontalTab(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, selected: boolean): void;
        drawContainerSlot(graphics: $GuiGraphics, x: number, y: number, w: number, h: number): void;
        static MOUSE_OVER: number;
        static BACKGROUND_SQUARES: $ImageIcon;
        static CENTERED: number;
        static SHADOW: number;
        static CENTERED_V: number;
        static DARK: number;
        static renderDebugBoxes: boolean;
        static UNICODE: number;
        static DEFAULT: $Theme;
        constructor();
        get font(): $Font;
        get fontHeight(): number;
        get invertedContentColor(): $Color4I;
    }
    export class $BaseScreen extends $Panel {
        getMinecraft(): $Minecraft;
        initGui(): void;
        onPostInit(): void;
        drawForeground(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        onClosedByKey(key: $Key): boolean;
        doesGuiPauseGame(): boolean;
        getContextMenu(): ($ModalPanel) | undefined;
        getMaxZLevel(): number;
        openContextMenu(newContextMenu: $ContextMenu): void;
        openContextMenu(menuItems: $List_<$ContextMenuItem>): $ContextMenu;
        openDropdownMenu(menuItems: $List_<$ContextMenuItem>): $DropDownMenu;
        openDropdownMenu(dropDownMenu: $DropDownMenu): void;
        openPopupMenu(popupMenu: $PopupMenu_): void;
        onInit(): boolean;
        isMouseOver(widget: $Widget): boolean;
        isMouseOver(x: number, y: number, w: number, h: number): boolean;
        shouldCloseOnEsc(): boolean;
        getTheme(): $Theme;
        setFocusedWidget(widget: $Widget): void;
        updateGui(mx: number, my: number, pt: number): void;
        drawDefaultBackground(graphics: $GuiGraphics): boolean;
        usePreviousScreenOnBack(): boolean;
        setPreviousScreen(prevScreen: $Screen): void;
        popModalPanel(): $ModalPanel;
        closeModalPanel(panel: $ModalPanel): void;
        shouldRenderBlur(): boolean;
        anyModalPanelOpen(): boolean;
        pushModalPanel(modalPanel: $ModalPanel): void;
        getPrevScreen(): $Screen;
        setRenderBlur(renderBlur: boolean): void;
        openYesNo(title: $Component_, desc: $Component_, callback: $Runnable_): void;
        openYesNoFull(title: $Component_, desc: $Component_, callback: $BooleanConsumer_): void;
        onBack(): void;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(previousScreen: $Screen);
        constructor();
        get minecraft(): $Minecraft;
        get contextMenu(): ($ModalPanel) | undefined;
        get maxZLevel(): number;
        get theme(): $Theme;
        set focusedWidget(value: $Widget);
        set previousScreen(value: $Screen);
        get prevScreen(): $Screen;
        set renderBlur(value: boolean);
    }
    export class $ModalPanel extends $Panel {
        getExtraZlevel(): number;
        setExtraZlevel(extraZlevel: number): void;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(panel: $Panel);
    }
    export class $IScreenWrapper {
    }
    export interface $IScreenWrapper extends $IOpenableScreen {
        openGui(): void;
        getGui(): $BaseScreen;
        closeGui(openPrevScreen: boolean): void;
        get gui(): $BaseScreen;
    }
    /**
     * Values that may be interpreted as {@link $IScreenWrapper}.
     */
    export type $IScreenWrapper_ = (() => $BaseScreen);
    export class $CursorType extends $Enum<$CursorType> {
        static values(): $CursorType[];
        static valueOf(name: string): $CursorType;
        static set(type: $CursorType_): void;
        static VRESIZE: $CursorType;
        static ARROW: $CursorType;
        static CROSSHAIR: $CursorType;
        static IBEAM: $CursorType;
        static HRESIZE: $CursorType;
        static HAND: $CursorType;
    }
    /**
     * Values that may be interpreted as {@link $CursorType}.
     */
    export type $CursorType_ = "arrow" | "ibeam" | "crosshair" | "hand" | "hresize" | "vresize";
    export class $Button extends $Widget {
        drawBackground(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        drawIcon(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        setIcon(i: $Icon): $Button;
        setTitle(s: $Component_): $Button;
        setForceButtonSize(forceButtonSize: boolean): $Button;
        onClicked(arg0: $MouseButton): void;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(panel: $Panel, t: $Component_, i: $Icon);
        constructor(panel: $Panel);
        set icon(value: $Icon);
        set title(value: $Component_);
        set forceButtonSize(value: boolean);
    }
    export class $DropDownMenu extends $ModalPanel implements $PopupMenu {
        getModalPanel(): $ModalPanel;
        setMaxHeightPercent(maxHeightPercent: number): void;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(panel: $Panel, i: $List_<$ContextMenuItem>);
        get modalPanel(): $ModalPanel;
        set maxHeightPercent(value: number);
    }
    export class $IOpenableScreen {
    }
    export interface $IOpenableScreen extends $Runnable {
        run(): void;
        closeContextMenu(): void;
        openAfter(runnable: $Runnable_): $Runnable;
        openGui(): void;
        openGuiLater(): void;
        closeGui(): void;
        closeGui(openPrevScreen: boolean): void;
    }
    /**
     * Values that may be interpreted as {@link $IOpenableScreen}.
     */
    export type $IOpenableScreen_ = (() => void);
    export class $WidgetLayout {
        static VERTICAL: $WidgetLayout;
        static NO_PADDING: $WidgetLayout$Padding;
        static HORIZONTAL: $WidgetLayout;
        static NONE: $WidgetLayout;
    }
    export interface $WidgetLayout {
        align(arg0: $Panel): number;
        getLayoutPadding(): $WidgetLayout$Padding;
        get layoutPadding(): $WidgetLayout$Padding;
    }
    /**
     * Values that may be interpreted as {@link $WidgetLayout}.
     */
    export type $WidgetLayout_ = ((arg0: $Panel) => number);
    export class $PopupMenu {
    }
    export interface $PopupMenu {
        getModalPanel(): $ModalPanel;
        get modalPanel(): $ModalPanel;
    }
    /**
     * Values that may be interpreted as {@link $PopupMenu}.
     */
    export type $PopupMenu_ = (() => $ModalPanel);
    export class $ContextMenuItem implements $Comparable<$ContextMenuItem> {
        compareTo(o: $ContextMenuItem): number;
        isEnabled(): boolean;
        static separator(): $ContextMenuItem;
        getIcon(): $Icon;
        getTitle(): $Component;
        static title(title: $Component_): $ContextMenuItem;
        drawIcon(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        setEnabled(enabled: boolean): $ContextMenuItem;
        getYesNoText(): $Component;
        static subMenu(title: $Component_, icon: $Icon, subItems: $List_<$ContextMenuItem>): $ContextMenuItem;
        createWidget(panel: $ContextMenu): $Widget;
        addMouseOverText(list: $TooltipList): void;
        onClicked(button: $Button, panel: $Panel, mouseButton: $MouseButton): void;
        isClickable(): boolean;
        setCloseMenu(v: boolean): $ContextMenuItem;
        setYesNoText(s: $Component_): $ContextMenuItem;
        static SEPARATOR: $ContextMenuItem;
        constructor(title: $Component_, icon: $Icon, callback: $Consumer_<$Button>);
        get icon(): $Icon;
        get clickable(): boolean;
        set closeMenu(value: boolean);
    }
    export class $Widget$DrawLayer extends $Enum<$Widget$DrawLayer> {
        static values(): $Widget$DrawLayer[];
        static valueOf(name: string): $Widget$DrawLayer;
        static FOREGROUND: $Widget$DrawLayer;
        static BACKGROUND: $Widget$DrawLayer;
    }
    /**
     * Values that may be interpreted as {@link $Widget$DrawLayer}.
     */
    export type $Widget$DrawLayer_ = "background" | "foreground";
    export class $Widget implements $IScreenWrapper, $Comparable<$Widget> {
        compareTo(widget: $Widget): number;
        isEnabled(): boolean;
        getParent(): $Panel;
        setSize(w: number, h: number): void;
        getWidth(): number;
        getHeight(): number;
        getY(): number;
        getTitle(): $Component;
        static isShiftKeyDown(): boolean;
        setPosAndSize(x: number, y: number, w: number, h: number): $Widget;
        updateMouseOver(mouseX: number, mouseY: number): void;
        checkMouseOver(mouseX: number, mouseY: number): boolean;
        getIngredientUnderMouse(): ($PositionedIngredient) | undefined;
        draw(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        tick(): void;
        getCursor(): $CursorType;
        setX(v: number): void;
        setY(v: number): void;
        getPosY(): number;
        getPosX(): number;
        isMouseOver(): boolean;
        mouseReleased(button: $MouseButton): void;
        mouseDragged(button: number, dragX: number, dragY: number): boolean;
        keyReleased(key: $Key): void;
        mouseScrolled(scroll: number): boolean;
        shouldDraw(): boolean;
        mousePressed(button: $MouseButton): boolean;
        mouseDoubleClicked(button: $MouseButton): boolean;
        charTyped(c: string, modifiers: $KeyModifiers): boolean;
        setPos(x: number, y: number): void;
        getPartialTicks(): number;
        handleClick(scheme: string, path: string): boolean;
        handleClick(click: string): boolean;
        getWindow(): $Window;
        getMouseX(): number;
        getMouseY(): number;
        /**
         * @deprecated
         */
        getScreen(): $Window;
        keyPressed(key: $Key): boolean;
        getX(): number;
        setHeight(v: number): void;
        setWidth(v: number): void;
        onClosed(): void;
        static isKeyDown(key: number): boolean;
        getGui(): $BaseScreen;
        getWidgetType(): $WidgetType;
        addMouseOverText(list: $TooltipList): void;
        playClickSound(): void;
        setDrawLayer(drawLayer: $Widget$DrawLayer_): void;
        collidesWith(x: number, y: number, w: number, h: number): boolean;
        getDrawLayer(): $Widget$DrawLayer;
        static setClipboardString(string: string): void;
        static isMouseButtonDown(button: $MouseButton): boolean;
        static isCtrlKeyDown(): boolean;
        static getClipboardString(): string;
        isGhostIngredientTarget(ingredient: $Object): boolean;
        shouldAddMouseOverText(): boolean;
        acceptGhostIngredient(ingredient: $Object): void;
        openGui(): void;
        closeGui(openPrevScreen: boolean): void;
        run(): void;
        closeContextMenu(): void;
        openAfter(runnable: $Runnable_): $Runnable;
        openGuiLater(): void;
        closeGui(): void;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(p: $Panel);
        get enabled(): boolean;
        get parent(): $Panel;
        get title(): $Component;
        static get shiftKeyDown(): boolean;
        get ingredientUnderMouse(): ($PositionedIngredient) | undefined;
        get cursor(): $CursorType;
        get mouseOver(): boolean;
        get partialTicks(): number;
        get window(): $Window;
        get mouseX(): number;
        get mouseY(): number;
        get screen(): $Window;
        get gui(): $BaseScreen;
        get widgetType(): $WidgetType;
        static get ctrlKeyDown(): boolean;
    }
}
