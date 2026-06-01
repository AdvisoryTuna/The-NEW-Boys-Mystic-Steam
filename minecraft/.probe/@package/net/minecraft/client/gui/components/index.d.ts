import { $CubeMap, $PanoramaRenderer, $Rect2i } from "@package/net/minecraft/client/renderer";
import { $CompletableFuture, $Executor } from "@package/java/util/concurrent";
import { $Language } from "@package/net/minecraft/locale";
import { $ParseResults } from "@package/com/mojang/brigadier";
import { $CallbackInfo, $CallbackInfoReturnable } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $GuiMessage, $OptionInstance, $GuiMessage$Line, $GuiMessageTag, $NarratorStatus, $OptionInstance$TooltipSupplier_, $Minecraft, $GuiMessage_, $Options, $GuiMessageTag_ } from "@package/net/minecraft/client";
import { $TooltipAccessor } from "@package/traben/entity_texture_features/mixin/mixins/accessor";
import { $AbstractSelectionListAccessor } from "@package/dev/isxander/yacl3/mixin";
import { $FormattedCharSequence, $FormattedCharSequence_, $ArrayListDeque } from "@package/net/minecraft/util";
import { $PlayerInfo } from "@package/net/minecraft/client/multiplayer";
import { $BossEvent$BossBarColor, $BossEvent, $BossEvent$BossBarOverlay_, $BossEvent$BossBarColor_, $BossEvent$BossBarOverlay } from "@package/net/minecraft/world";
import { $SoundManager, $WeighedSoundEvents, $SoundEventListener } from "@package/net/minecraft/client/sounds";
import { $Tab, $TabManager } from "@package/net/minecraft/client/gui/components/tabs";
import { $IAbstractWidgetExtension } from "@package/net/neoforged/neoforge/client/extensions";
import { $ClientTooltipPositioner } from "@package/net/minecraft/client/gui/screens/inventory/tooltip";
import { $SoundInstance } from "@package/net/minecraft/client/resources/sounds";
import { $HeaderAndFooterLayout, $LayoutElement } from "@package/net/minecraft/client/gui/layouts";
import { $MessageSignature_, $MutableComponent, $Component_, $FormattedText, $MutableComponent_, $Style, $Component } from "@package/net/minecraft/network/chat";
import { $IMixinAbstractWidget, $IMixinEditBox } from "@package/de/keksuccino/konkrete/mixin/mixins/client";
import { $ScreenRectangle_, $FocusNavigationEvent_, $ScreenRectangle, $ScreenDirection_ } from "@package/net/minecraft/client/gui/navigation";
import { $SharedSuggestionProvider } from "@package/net/minecraft/commands";
import { $Duration_ } from "@package/java/time";
import { $LocalSampleLogger, $RemoteDebugSampleType_ } from "@package/net/minecraft/util/debugchart";
import { $AccessEditBox } from "@package/com/blamejared/searchables/mixin";
import { $PlayerSkin, $PlayerSkin_ } from "@package/net/minecraft/client/resources";
import { $AbstractWidgetAccessor } from "@package/it/hurts/octostudios/octolib/mixin";
import { $AbstractWidgetAccess } from "@package/pigcart/particlerain/config/gui";
import { $Vec2, $Vec3_ } from "@package/net/minecraft/world/phys";
import { $GuiEventListener, $ContainerEventHandler } from "@package/net/minecraft/client/gui/components/events";
import { $IMixinEditBox as $IMixinEditBox$1, $IMixinAbstractWidget as $IMixinAbstractWidget$1, $IMixinAbstractSliderButton, $IMixinBossHealthOverlay, $IMixinSplashRenderer, $IMixinSuggestionsList, $IMixinButton, $IMixinCommandSuggestions } from "@package/de/keksuccino/fancymenu/mixin/mixins/common/client";
import { $MultilineTextFieldAccess } from "@package/dev/ftb/mods/ftblibrary/core/mixin/common";
import { $UUID_, $Map, $OptionalInt, $UUID, $List, $SequencedCollection, $Collection_, $List_, $AbstractList } from "@package/java/util";
import { $OptionsSubScreen } from "@package/net/minecraft/client/gui/screens/options";
import { $PlayerModel } from "@package/net/minecraft/client/model";
import { $ChatComponentAccessor } from "@package/com/hollingsworth/arsnouveau/common/mixin";
import { $Supplier_, $Consumer_, $BiFunction, $Predicate_, $Predicate, $Consumer, $Function_, $BooleanSupplier, $BooleanSupplier_, $BiFunction_, $Supplier } from "@package/java/util/function";
import { $Suggestions, $Suggestion } from "@package/com/mojang/brigadier/suggestion";
import { $IAudio } from "@package/de/keksuccino/fancymenu/util/resource/resources/audio";
import { $CustomizableWidget$CustomBackgroundResetBehavior_, $CustomizableWidget, $UniqueLabeledSwitchCycleButton, $CustomizableSlider, $CustomizableWidget$CustomBackgroundResetBehavior, $UniqueWidget } from "@package/de/keksuccino/fancymenu/util/rendering/ui/widget";
import { $Enum, $Iterable, $Record, $Runnable_ } from "@package/java/lang";
import { $Heightmap$Types } from "@package/net/minecraft/world/level/levelgen";
import { $RenderableResource } from "@package/de/keksuccino/fancymenu/util/resource";
import { $AbstractSliderButtonAccessor } from "@package/com/hollingsworth/nuggets/mixin";
import { $NarratableEntry$NarrationPriority, $NarrationElementOutput, $NarratableEntry, $NarrationSupplier } from "@package/net/minecraft/client/gui/narration";
import { $EntityModelSet } from "@package/net/minecraft/client/model/geom";
import { $AccessorAbstractWidget } from "@package/net/darkhax/bookshelf/common/mixin/access/client/gui";
import { $ClientboundBossEventPacket } from "@package/net/minecraft/network/protocol/game";
import { $DrawableColor } from "@package/de/keksuccino/fancymenu/util/rendering";
import { $Screen, $Screen$DeferredTooltipRendering } from "@package/net/minecraft/client/gui/screens";
import { $ResourceLocation, $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $Scoreboard, $Objective } from "@package/net/minecraft/world/scores";
import { $Gui, $Font, $ComponentPath, $GuiGraphics } from "@package/net/minecraft/client/gui";
export * as toasts from "@package/net/minecraft/client/gui/components/toasts";
export * as tabs from "@package/net/minecraft/client/gui/components/tabs";
export * as spectator from "@package/net/minecraft/client/gui/components/spectator";
export * as debugchart from "@package/net/minecraft/client/gui/components/debugchart";
export * as events from "@package/net/minecraft/client/gui/components/events";

declare module "@package/net/minecraft/client/gui/components" {
    export class $Tooltip implements $NarrationSupplier, $TooltipAccessor {
        static create(arg0: $Component_): $Tooltip;
        static create(arg0: $Component_, arg1: $Component_): $Tooltip;
        toCharSequence(arg0: $Minecraft): $List<$FormattedCharSequence>;
        static splitTooltip(arg0: $Minecraft, arg1: $Component_): $List<$FormattedCharSequence>;
        updateNarration(arg0: $NarrationElementOutput): void;
        setCachedTooltip(arg0: $List_<$FormattedCharSequence_>): void;
        cachedTooltip: $List<$FormattedCharSequence>;
        splitWithLanguage: $Language;
        constructor(arg0: $Component_, arg1: $Component_);
    }
    export class $CommonButtons {
        static language(arg0: number, arg1: $Button$OnPress_, arg2: boolean): $SpriteIconButton;
        static accessibility(arg0: number, arg1: $Button$OnPress_, arg2: boolean): $SpriteIconButton;
        constructor();
    }
    export class $WidgetTooltipHolder {
        get(): $Tooltip;
        set(arg0: $Tooltip): void;
        refreshTooltipForNextRenderPass(arg0: boolean, arg1: boolean, arg2: $ScreenRectangle_): void;
        setDelay(arg0: $Duration_): void;
        updateNarration(arg0: $NarrationElementOutput): void;
        createTooltipPositioner(arg0: $ScreenRectangle_, arg1: boolean, arg2: boolean): $ClientTooltipPositioner;
        constructor();
        set delay(value: $Duration_);
    }
    export class $PopupScreen$ButtonOption extends $Record {
    }
    /**
     * Values that may be interpreted as {@link $PopupScreen$ButtonOption}.
     */
    export type $PopupScreen$ButtonOption_ = { message?: $Component_, action?: $Consumer_<$PopupScreen>,  } | [message?: $Component_, action?: $Consumer_<$PopupScreen>, ];
    export class $MultilineTextField$StringView extends $Record {
        beginIndex(): number;
        endIndex(): number;
        static EMPTY: $MultilineTextField$StringView;
        constructor(arg0: number, arg1: number);
    }
    /**
     * Values that may be interpreted as {@link $MultilineTextField$StringView}.
     */
    export type $MultilineTextField$StringView_ = { endIndex?: number, beginIndex?: number,  } | [endIndex?: number, beginIndex?: number, ];
    export class $TabButton extends $AbstractWidget {
        tab(): $Tab;
        isSelected(): boolean;
        renderString(arg0: $GuiGraphics, arg1: $Font, arg2: number): void;
        renderMenuBackground(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number): void;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: $TabManager, arg1: $Tab, arg2: number, arg3: number);
        get selected(): boolean;
    }
    export class $SubtitleOverlay$Subtitle {
    }
    export class $SplashRenderer implements $IMixinSplashRenderer {
        render(arg0: $GuiGraphics, arg1: number, arg2: $Font, arg3: number): void;
        getSplashFancyMenu(): string;
        static CHRISTMAS: $SplashRenderer;
        static HALLOWEEN: $SplashRenderer;
        splash: string;
        static NEW_YEAR: $SplashRenderer;
        constructor(arg0: string);
        get splashFancyMenu(): string;
    }
    export class $AbstractScrollWidget extends $AbstractWidget implements $Renderable, $GuiEventListener {
        renderContents(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number): void;
        getMaxScrollAmount(): number;
        setScrollAmount(arg0: number): void;
        scrollbarWidth(): number;
        innerPadding(): number;
        scrollbarVisible(): boolean;
        renderDecorations(arg0: $GuiGraphics): void;
        getInnerHeight(): number;
        totalInnerPadding(): number;
        withinContentAreaTopBottom(arg0: number, arg1: number): boolean;
        withinContentAreaPoint(arg0: number, arg1: number): boolean;
        renderBackground(arg0: $GuiGraphics): void;
        scrollRate(): number;
        renderBorder(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number): void;
        scrollAmount(): number;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_);
        get maxScrollAmount(): number;
        get innerHeight(): number;
    }
    export class $Button extends $AbstractButton implements $IMixinButton {
        static builder(arg0: $Component_, arg1: $Button$OnPress_): $Button$Builder;
        setPressActionFancyMenu(arg0: $Button$OnPress_): void;
        static SPRITES: $WidgetSprites;
        visible: boolean;
        xOffset: number;
        createNarration: $Button$CreateNarration;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        static DEFAULT_WIDTH: number;
        static TEXT_MARGIN: number;
        packedFGColor: number;
        static DEFAULT_NARRATION: $Button$CreateNarration;
        static UNSET_FG_COLOR: number;
        static DEFAULT_HEIGHT: number;
        static SMALL_WIDTH: number;
        alpha: number;
        width: number;
        x: number;
        y: number;
        static BIG_WIDTH: number;
        static DEFAULT_SPACING: number;
        height: number;
        constructor(arg0: $Button$Builder);
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_, arg5: $Button$OnPress_, arg6: $Button$CreateNarration_);
        set pressActionFancyMenu(value: $Button$OnPress_);
    }
    export class $CycleButton$Builder<T> {
        create(arg0: $Component_, arg1: $CycleButton$OnValueChange_<T>): $CycleButton<T>;
        create(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_): $CycleButton<T>;
        create(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_, arg5: $CycleButton$OnValueChange_<T>): $CycleButton<T>;
        withInitialValue(arg0: T): $CycleButton$Builder<T>;
        displayOnlyValue(): $CycleButton$Builder<T>;
        withValues(...arg0: T[]): $CycleButton$Builder<T>;
        withValues(arg0: $Collection_<T>): $CycleButton$Builder<T>;
        withValues(arg0: $CycleButton$ValueListSupplier<T>): $CycleButton$Builder<T>;
        withValues(arg0: $BooleanSupplier_, arg1: $List_<T>, arg2: $List_<T>): $CycleButton$Builder<T>;
        withValues(arg0: $List_<T>, arg1: $List_<T>): $CycleButton$Builder<T>;
        withTooltip(arg0: $OptionInstance$TooltipSupplier_<T>): $CycleButton$Builder<T>;
        withCustomNarration(arg0: $Function_<$CycleButton<T>, $MutableComponent>): $CycleButton$Builder<T>;
        constructor(arg0: $Function_<T, $Component>);
    }
    export class $Whence extends $Enum<$Whence> {
        static values(): $Whence[];
        static valueOf(arg0: string): $Whence;
        static ABSOLUTE: $Whence;
        static RELATIVE: $Whence;
        static END: $Whence;
    }
    /**
     * Values that may be interpreted as {@link $Whence}.
     */
    export type $Whence_ = "absolute" | "relative" | "end";
    export class $Button$Builder {
        size(arg0: number, arg1: number): $Button$Builder;
        bounds(arg0: number, arg1: number, arg2: number, arg3: number): $Button$Builder;
        pos(arg0: number, arg1: number): $Button$Builder;
        build(): $Button;
        build(arg0: $Function_<$Button$Builder, $Button>): $Button;
        width(arg0: number): $Button$Builder;
        createNarration(arg0: $Button$CreateNarration_): $Button$Builder;
        tooltip(arg0: $Tooltip): $Button$Builder;
        constructor(arg0: $Component_, arg1: $Button$OnPress_);
    }
    export class $MultiLineLabel {
        static create(arg0: $Font, ...arg1: $Component_[]): $MultiLineLabel;
        static create(arg0: $Font, arg1: number, arg2: number, ...arg3: $Component_[]): $MultiLineLabel;
        static create(arg0: $Font, arg1: number, ...arg2: $Component_[]): $MultiLineLabel;
        static create(arg0: $Font, arg1: $Component_, arg2: number): $MultiLineLabel;
        static EMPTY: $MultiLineLabel;
    }
    export interface $MultiLineLabel {
        getWidth(): number;
        renderLeftAligned(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number): void;
        getLineCount(): number;
        renderCentered(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number): void;
        renderCentered(arg0: $GuiGraphics, arg1: number, arg2: number): void;
        renderLeftAlignedNoShadow(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number): number;
        get width(): number;
        get lineCount(): number;
    }
    export class $CommandSuggestions$SuggestionsList implements $IMixinSuggestionsList {
        render(arg0: $GuiGraphics, arg1: number, arg2: number): void;
        select(arg0: number): void;
        cycle(arg0: number): void;
        mouseScrolled(arg0: number): boolean;
        mouseClicked(arg0: number, arg1: number, arg2: number): boolean;
        getNarrationMessage(): $Component;
        keyPressed(arg0: number, arg1: number, arg2: number): boolean;
        useSuggestion(): void;
        getCurrentFancyMenu(): number;
        getLastMouseFancyMenu(): $Vec2;
        setLastMouseFancyMenu(arg0: $Vec2): void;
        getRectFancyMenu(): $Rect2i;
        getOffsetFancyMenu(): number;
        tabCycles: boolean;
        this$0: $CommandSuggestions;
        get narrationMessage(): $Component;
        get currentFancyMenu(): number;
        get rectFancyMenu(): $Rect2i;
        get offsetFancyMenu(): number;
    }
    export class $LogoRenderer {
        renderLogo(arg0: $GuiGraphics, arg1: number, arg2: number): void;
        renderLogo(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number): void;
        static EASTER_EGG_LOGO: $ResourceLocation;
        static DEFAULT_HEIGHT_OFFSET: number;
        static LOGO_WIDTH: number;
        static LOGO_TEXTURE_WIDTH: number;
        static LOGO_HEIGHT: number;
        static MINECRAFT_LOGO: $ResourceLocation;
        static LOGO_TEXTURE_HEIGHT: number;
        static MINECRAFT_EDITION: $ResourceLocation;
        constructor(arg0: boolean);
    }
    export class $Checkbox$Builder {
        pos(arg0: number, arg1: number): $Checkbox$Builder;
        build(): $Checkbox;
        selected(arg0: $OptionInstance<boolean>): $Checkbox$Builder;
        selected(arg0: boolean): $Checkbox$Builder;
        maxWidth(arg0: number): $Checkbox$Builder;
        onValueChange(arg0: $Checkbox$OnValueChange_): $Checkbox$Builder;
        tooltip(arg0: $Tooltip): $Checkbox$Builder;
        constructor(arg0: $Component_, arg1: $Font);
    }
    export class $PlayerTabOverlay$ScoreDisplayEntry extends $Record {
    }
    /**
     * Values that may be interpreted as {@link $PlayerTabOverlay$ScoreDisplayEntry}.
     */
    export type $PlayerTabOverlay$ScoreDisplayEntry_ = { formattedScore?: $Component_, score?: number, name?: $Component_, scoreWidth?: number,  } | [formattedScore?: $Component_, score?: number, name?: $Component_, scoreWidth?: number, ];
    export class $ImageWidget$Texture extends $ImageWidget {
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
    }
    export class $SpriteIconButton extends $Button {
        static builder(arg0: $Component_, arg1: $Button$OnPress_, arg2: boolean): $SpriteIconButton$Builder;
        createNarration: $Button$CreateNarration;
        tooltip: $WidgetTooltipHolder;
        static DEFAULT_WIDTH: number;
        static TEXT_MARGIN: number;
        spriteHeight: number;
        packedFGColor: number;
        static DEFAULT_NARRATION: $Button$CreateNarration;
        static UNSET_FG_COLOR: number;
        static SMALL_WIDTH: number;
        alpha: number;
        sprite: $ResourceLocation;
        spriteWidth: number;
        static DEFAULT_SPACING: number;
        height: number;
        static SPRITES: $WidgetSprites;
        visible: boolean;
        xOffset: number;
        active: boolean;
        static DEFAULT_HEIGHT: number;
        width: number;
        x: number;
        y: number;
        static BIG_WIDTH: number;
        constructor(arg0: number, arg1: number, arg2: $Component_, arg3: number, arg4: number, arg5: $ResourceLocation_, arg6: $Button$OnPress_, arg7: $Button$CreateNarration_);
    }
    export class $CycleButton$OnValueChange<T> {
    }
    export interface $CycleButton$OnValueChange<T> {
        onValueChange(arg0: $CycleButton<T>, arg1: T): void;
    }
    /**
     * Values that may be interpreted as {@link $CycleButton$OnValueChange}.
     */
    export type $CycleButton$OnValueChange_<T> = ((arg0: $CycleButton<T>, arg1: T) => void);
    export class $AbstractSelectionList<E extends $AbstractSelectionList$Entry<E>> extends $AbstractContainerWidget implements $AbstractSelectionListAccessor {
        remove(arg0: number): E;
        addEntry(arg0: E): number;
        getEntry(arg0: number): E;
        nextEntry(arg0: $ScreenDirection_, arg1: $Predicate_<E>, arg2: E): E;
        nextEntry(arg0: $ScreenDirection_, arg1: $Predicate_<E>): E;
        nextEntry(arg0: $ScreenDirection_): E;
        getItemCount(): number;
        removeEntry(arg0: E): boolean;
        ensureVisible(arg0: E): void;
        getSelected(): E;
        getRowLeft(): number;
        getDefaultScrollbarPosition(): number;
        replaceEntries(arg0: $Collection_<E>): void;
        setScrollAmount(arg0: number): void;
        scrollbarVisible(): boolean;
        renderDecorations(arg0: $GuiGraphics, arg1: number, arg2: number): void;
        getEntryAtPosition(arg0: number, arg1: number): E;
        updateSize(arg0: number, arg1: $HeaderAndFooterLayout): void;
        getScrollAmount(): number;
        getRowRight(): number;
        getRowWidth(): number;
        getMaxPosition(): number;
        enableScissor(arg0: $GuiGraphics): void;
        setSelected(arg0: E): void;
        updateSizeAndPosition(arg0: number, arg1: number, arg2: number): void;
        renderItem(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number): void;
        getRowTop(arg0: number): number;
        getHovered(): E;
        renderSelection(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        clearEntries(): void;
        getMaxScroll(): number;
        centerScrollOn(arg0: E): void;
        isValidMouseClick(arg0: number): boolean;
        bindEntryToSelf(arg0: $AbstractSelectionList$Entry<E>): void;
        renderListItems(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number): void;
        renderHeader(arg0: $GuiGraphics, arg1: number, arg2: number): void;
        getFirstElement(): E;
        setRenderHeader(arg0: boolean, arg1: number): void;
        isSelectedItem(arg0: number): boolean;
        removeEntryFromTop(arg0: E): boolean;
        clampScrollAmount(): void;
        clickedHeader(arg0: number, arg1: number): boolean;
        getRowBottom(arg0: number): number;
        addEntryToTop(arg0: E): void;
        narrateListElementPosition(arg0: $NarrationElementOutput, arg1: E): void;
        renderListSeparators(arg0: $GuiGraphics): void;
        getScrollbarPosition(): number;
        updateScrollingState(arg0: number, arg1: number, arg2: number): void;
        setClampedScrollAmount(arg0: number): void;
        renderListBackground(arg0: $GuiGraphics): void;
        minecraft: $Minecraft;
        static SCROLLER_BACKGROUND_SPRITE: $ResourceLocation;
        visible: boolean;
        xOffset: number;
        itemHeight: number;
        tooltip: $WidgetTooltipHolder;
        static SCROLLBAR_WIDTH: number;
        active: boolean;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        static SCROLLER_SPRITE: $ResourceLocation;
        alpha: number;
        centerListVertically: boolean;
        width: number;
        x: number;
        y: number;
        headerHeight: number;
        hovered: E;
        height: number;
        constructor(arg0: $Minecraft, arg1: number, arg2: number, arg3: number, arg4: number);
        get itemCount(): number;
        get rowLeft(): number;
        get defaultScrollbarPosition(): number;
        get rowRight(): number;
        get rowWidth(): number;
        get maxPosition(): number;
        get maxScroll(): number;
        get firstElement(): E;
        get scrollbarPosition(): number;
        set clampedScrollAmount(value: number);
    }
    export class $SpriteIconButton$TextAndIcon extends $SpriteIconButton {
        createNarration: $Button$CreateNarration;
        tooltip: $WidgetTooltipHolder;
        static DEFAULT_WIDTH: number;
        static TEXT_MARGIN: number;
        spriteHeight: number;
        packedFGColor: number;
        static DEFAULT_NARRATION: $Button$CreateNarration;
        static UNSET_FG_COLOR: number;
        static SMALL_WIDTH: number;
        alpha: number;
        sprite: $ResourceLocation;
        spriteWidth: number;
        static DEFAULT_SPACING: number;
        height: number;
        static SPRITES: $WidgetSprites;
        visible: boolean;
        xOffset: number;
        active: boolean;
        static DEFAULT_HEIGHT: number;
        width: number;
        x: number;
        y: number;
        static BIG_WIDTH: number;
        constructor(arg0: number, arg1: number, arg2: $Component_, arg3: number, arg4: number, arg5: $ResourceLocation_, arg6: $Button$OnPress_, arg7: $Button$CreateNarration_);
    }
    export class $AbstractContainerWidget extends $AbstractWidget implements $ContainerEventHandler {
        setDragging(arg0: boolean): void;
        isDragging(): boolean;
        getFocused(): $GuiEventListener;
        setFocused(arg0: $GuiEventListener): void;
        getChildAt(arg0: number, arg1: number): ($GuiEventListener) | undefined;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_);
    }
    export class $LerpingBossEvent extends $BossEvent {
        darkenScreen: boolean;
        playBossMusic: boolean;
        color: $BossEvent$BossBarColor;
        overlay: $BossEvent$BossBarOverlay;
        name: $Component;
        progress: number;
        createWorldFog: boolean;
        targetPercent: number;
        setTime: number;
        constructor(arg0: $UUID_, arg1: $Component_, arg2: number, arg3: $BossEvent$BossBarColor_, arg4: $BossEvent$BossBarOverlay_, arg5: boolean, arg6: boolean, arg7: boolean);
    }
    export class $MultilineTextField implements $MultilineTextFieldAccess {
        value(): string;
        setValue(arg0: string): void;
        cursor(): number;
        getSelected(): $MultilineTextField$StringView;
        setSelecting(arg0: boolean): void;
        getLineAtCursor(): number;
        hasSelection(): boolean;
        iterateLines(): $Iterable<$MultilineTextField$StringView>;
        seekCursorToPoint(arg0: number, arg1: number): void;
        setCursorListener(arg0: $Runnable_): void;
        getLineView(arg0: number): $MultilineTextField$StringView;
        hasCharacterLimit(): boolean;
        deleteText(arg0: number): void;
        getLineCount(): number;
        insertText(arg0: string): void;
        characterLimit(): number;
        setValueListener(arg0: $Consumer_<string>): void;
        setCharacterLimit(arg0: number): void;
        keyPressed(arg0: number): boolean;
        getSelectedText(): string;
        getPreviousWord(): $MultilineTextField$StringView;
        seekCursorLine(arg0: number): void;
        getNextWord(): $MultilineTextField$StringView;
        seekCursor(arg0: $Whence_, arg1: number): void;
        setSelectCursor(arg0: number): void;
        static NO_CHARACTER_LIMIT: number;
        constructor(arg0: $Font, arg1: number);
        get selected(): $MultilineTextField$StringView;
        set selecting(value: boolean);
        get lineAtCursor(): number;
        set cursorListener(value: $Runnable_);
        get lineCount(): number;
        set valueListener(value: $Consumer_<string>);
        get selectedText(): string;
        get previousWord(): $MultilineTextField$StringView;
        get nextWord(): $MultilineTextField$StringView;
        set selectCursor(value: number);
    }
    export class $ChatComponent$State {
        messages: $List<$GuiMessage>;
        history: $List<string>;
        delayedMessageDeletions: $List<$ChatComponent$DelayedMessageDeletion>;
        constructor(arg0: $List_<$GuiMessage_>, arg1: $List_<string>, arg2: $List_<$ChatComponent$DelayedMessageDeletion_>);
    }
    export class $ContainerObjectSelectionList$Entry<E extends $ContainerObjectSelectionList$Entry<E>> extends $AbstractSelectionList$Entry<E> implements $ContainerEventHandler {
        narratables(): $List<$NarratableEntry>;
        setDragging(arg0: boolean): void;
        updateNarration(arg0: $NarrationElementOutput): void;
        focusPathAtIndex(arg0: $FocusNavigationEvent_, arg1: number): $ComponentPath;
        isDragging(): boolean;
        getFocused(): $GuiEventListener;
        setFocused(arg0: $GuiEventListener): void;
        getChildAt(arg0: number, arg1: number): ($GuiEventListener) | undefined;
        /**
         * @deprecated
         */
        list: $AbstractSelectionList<E>;
        constructor();
    }
    export class $Checkbox extends $AbstractButton {
        static builder(arg0: $Component_, arg1: $Font): $Checkbox$Builder;
        selected(): boolean;
        static getBoxSize(arg0: $Font): number;
        static getDefaultWidth(arg0: $Component_, arg1: $Font): number;
        static SPRITES: $WidgetSprites;
        visible: boolean;
        xOffset: number;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        static TEXT_MARGIN: number;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        alpha: number;
        width: number;
        x: number;
        y: number;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: $Component_, arg4: $Font, arg5: boolean, arg6: $Checkbox$OnValueChange_);
    }
    export class $LoadingDotsWidget extends $AbstractWidget {
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: $Font, arg1: $Component_);
    }
    export class $SpriteIconButton$Builder {
        size(arg0: number, arg1: number): $SpriteIconButton$Builder;
        build(): $SpriteIconButton;
        width(arg0: number): $SpriteIconButton$Builder;
        narration(arg0: $Button$CreateNarration_): $SpriteIconButton$Builder;
        sprite(arg0: $ResourceLocation_, arg1: number, arg2: number): $SpriteIconButton$Builder;
        constructor(arg0: $Component_, arg1: $Button$OnPress_, arg2: boolean);
    }
    export class $PlainTextButton extends $Button {
        static SPRITES: $WidgetSprites;
        visible: boolean;
        xOffset: number;
        createNarration: $Button$CreateNarration;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        static DEFAULT_WIDTH: number;
        static TEXT_MARGIN: number;
        packedFGColor: number;
        static DEFAULT_NARRATION: $Button$CreateNarration;
        static UNSET_FG_COLOR: number;
        static DEFAULT_HEIGHT: number;
        static SMALL_WIDTH: number;
        alpha: number;
        width: number;
        x: number;
        y: number;
        static BIG_WIDTH: number;
        static DEFAULT_SPACING: number;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_, arg5: $Button$OnPress_, arg6: $Font);
    }
    export class $ImageWidget$Sprite extends $ImageWidget {
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
    }
    export class $WidgetSprites extends $Record {
        get(arg0: boolean, arg1: boolean): $ResourceLocation;
        enabled(): $ResourceLocation;
        disabled(): $ResourceLocation;
        disabledFocused(): $ResourceLocation;
        enabledFocused(): $ResourceLocation;
        constructor(arg0: $ResourceLocation_, arg1: $ResourceLocation_, arg2: $ResourceLocation_, arg3: $ResourceLocation_);
        constructor(arg0: $ResourceLocation_, arg1: $ResourceLocation_, arg2: $ResourceLocation_);
        constructor(arg0: $ResourceLocation_, arg1: $ResourceLocation_);
    }
    /**
     * Values that may be interpreted as {@link $WidgetSprites}.
     */
    export type $WidgetSprites_ = { enabledFocused?: $ResourceLocation_, enabled?: $ResourceLocation_, disabledFocused?: $ResourceLocation_, disabled?: $ResourceLocation_,  } | [enabledFocused?: $ResourceLocation_, enabled?: $ResourceLocation_, disabledFocused?: $ResourceLocation_, disabled?: $ResourceLocation_, ];
    export class $ImageButton extends $Button {
        static SPRITES: $WidgetSprites;
        visible: boolean;
        xOffset: number;
        createNarration: $Button$CreateNarration;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        static DEFAULT_WIDTH: number;
        sprites: $WidgetSprites;
        static TEXT_MARGIN: number;
        packedFGColor: number;
        static DEFAULT_NARRATION: $Button$CreateNarration;
        static UNSET_FG_COLOR: number;
        static DEFAULT_HEIGHT: number;
        static SMALL_WIDTH: number;
        alpha: number;
        width: number;
        x: number;
        y: number;
        static BIG_WIDTH: number;
        static DEFAULT_SPACING: number;
        height: number;
        constructor(arg0: number, arg1: number, arg2: $WidgetSprites_, arg3: $Button$OnPress_, arg4: $Component_);
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $WidgetSprites_, arg5: $Button$OnPress_, arg6: $Component_);
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $WidgetSprites_, arg5: $Button$OnPress_);
    }
    export class $ComponentRenderUtils {
        static wrapComponents(arg0: $FormattedText, arg1: number, arg2: $Font): $List<$FormattedCharSequence>;
        constructor();
    }
    export class $PlayerTabOverlay$HealthState {
    }
    export class $StateSwitchingButton extends $AbstractWidget {
        isStateTriggered(): boolean;
        initTextureValues(arg0: $WidgetSprites_): void;
        setStateTriggered(arg0: boolean): void;
        visible: boolean;
        xOffset: number;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        sprites: $WidgetSprites;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        alpha: number;
        width: number;
        x: number;
        y: number;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean);
    }
    export class $MultiLineLabel$TextAndWidth extends $Record {
        text(): $FormattedCharSequence;
        width(): number;
        constructor(arg0: $FormattedCharSequence_, arg1: number);
    }
    /**
     * Values that may be interpreted as {@link $MultiLineLabel$TextAndWidth}.
     */
    export type $MultiLineLabel$TextAndWidth_ = { text?: $FormattedCharSequence_, width?: number,  } | [text?: $FormattedCharSequence_, width?: number, ];
    export class $PlayerSkinWidget$Model extends $Record {
    }
    /**
     * Values that may be interpreted as {@link $PlayerSkinWidget$Model}.
     */
    export type $PlayerSkinWidget$Model_ = { slimModel?: $PlayerModel<never>, wideModel?: $PlayerModel<never>,  } | [slimModel?: $PlayerModel<never>, wideModel?: $PlayerModel<never>, ];
    export class $SubtitleOverlay$SoundPlayedAt extends $Record {
    }
    /**
     * Values that may be interpreted as {@link $SubtitleOverlay$SoundPlayedAt}.
     */
    export type $SubtitleOverlay$SoundPlayedAt_ = { location?: $Vec3_, time?: number,  } | [location?: $Vec3_, time?: number, ];
    export class $Renderable {
    }
    export interface $Renderable {
        render(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number): void;
    }
    /**
     * Values that may be interpreted as {@link $Renderable}.
     */
    export type $Renderable_ = ((arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number) => void);
    export class $AbstractWidget implements $Renderable, $GuiEventListener, $LayoutElement, $NarratableEntry, $IAbstractWidgetExtension, $AccessorAbstractWidget, $IMixinAbstractWidget, $AbstractWidgetAccessor, $AbstractWidgetAccess, $IMixinAbstractWidget$1, $UniqueWidget, $CustomizableWidget {
        getMessage(): $Component;
        isActive(): boolean;
        setSize(arg0: number, arg1: number): void;
        getWidth(): number;
        getHeight(): number;
        resetWidgetSizeAndPositionFancyMenu(): void;
        getHoverOrFocusStateListenersFancyMenu(): $List<any>;
        setCustomBackgroundInactiveFancyMenu(arg0: $RenderableResource): void;
        setNineSliceCustomBackground_FancyMenu(arg0: boolean): void;
        getResetCustomizationsListenersFancyMenu(): $List<any>;
        getCustomBackgroundResetBehaviorFancyMenu(): $CustomizableWidget$CustomBackgroundResetBehavior;
        getCustomBackgroundInactiveFancyMenu(): $RenderableResource;
        addHoverOrFocusStateListenerFancyMenu(arg0: $Consumer_<any>): void;
        addResetCustomizationsListenerFancyMenu(arg0: $Runnable_): void;
        setCustomBackgroundResetBehaviorFancyMenu(arg0: $CustomizableWidget$CustomBackgroundResetBehavior_): void;
        getHitboxHorizontalTiltDegreesFancyMenu(): number;
        getHitboxVerticalTiltDegreesFancyMenu(): number;
        getRight(): number;
        setAlpha(arg0: number): void;
        /**
         * @deprecated
         */
        onClick(arg0: number, arg1: number): void;
        isHovered(): boolean;
        getY(): number;
        render(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number): void;
        setNineSliceBorderY_FancyMenu(arg0: number): void;
        addHoverStateListenerFancyMenu(arg0: $Consumer_<any>): void;
        getLabelHoverColorFancyMenu(): $DrawableColor;
        static wrapDefaultNarrationMessage(arg0: $Component_): $MutableComponent;
        getCustomBackgroundNormalFancyMenu(): $RenderableResource;
        getFocusStateListenersFancyMenu(): $List<any>;
        getCustomClickSoundFancyMenu(): $IAudio;
        getHitboxRotationDegreesFancyMenu(): number;
        isUnderlineLabelOnHoverFancyMenu(): boolean;
        setLastHoverOrFocusStateFancyMenu(arg0: boolean): void;
        setLabelHoverColorFancyMenu(arg0: $DrawableColor): void;
        setNineSliceBorderTop_FancyMenu(arg0: number): void;
        setNineSliceBorderLeft_FancyMenu(arg0: number): void;
        addFocusStateListenerFancyMenu(arg0: $Consumer_<any>): void;
        setNineSliceBorderX_FancyMenu(arg0: number): void;
        setNineSliceBorderBottom_FancyMenu(arg0: number): void;
        setNineSliceBorderRight_FancyMenu(arg0: number): void;
        setCustomBackgroundHoverFancyMenu(arg0: $RenderableResource): void;
        getCustomBackgroundHoverFancyMenu(): $RenderableResource;
        getLastHoverOrFocusStateFancyMenu(): boolean;
        setCustomClickSoundFancyMenu(arg0: $IAudio): void;
        setCustomBackgroundNormalFancyMenu(arg0: $RenderableResource): void;
        getWidgetIdentifierFancyMenu(): string;
        getHoverStateListenersFancyMenu(): $List<any>;
        setUnderlineLabelOnHoverFancyMenu(arg0: boolean): void;
        setWidgetIdentifierFancyMenu(arg0: string): $AbstractWidget;
        setMessage(arg0: $Component_): void;
        clearFGColor(): void;
        setTabOrderGroup(arg0: number): void;
        renderWidget(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number): void;
        isHoveredOrFocused(): boolean;
        isValidClickButton(arg0: number): boolean;
        pigcart$getOffset(): number;
        playDownSound(arg0: $SoundManager): void;
        setHiddenFancyMenu(arg0: boolean): void;
        pigcart$setOffset(arg0: number): void;
        getUnhoverSoundFancyMenu(): $IAudio;
        getCustomLabelFancyMenu(): $Component;
        setHoverLabelFancyMenu(arg0: $Component_): void;
        setCustomLabelFancyMenu(arg0: $Component_): void;
        setLabelBaseColorFancyMenu(arg0: $DrawableColor): void;
        createNarrationMessage(): $MutableComponent;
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
        updateWidgetNarration(arg0: $NarrationElementOutput): void;
        getLastFocusStateFancyMenu(): boolean;
        setLabelShadowFancyMenu(arg0: boolean): void;
        defaultButtonNarrationText(arg0: $NarrationElementOutput): void;
        setHoverSoundFancyMenu(arg0: $IAudio): void;
        setLabelScaleFancyMenu(arg0: number): void;
        setCustomWidthFancyMenu(arg0: number): void;
        setHitboxRotationFancyMenu(arg0: number, arg1: number, arg2: number): void;
        getHoverSoundFancyMenu(): $IAudio;
        getCustomWidthFancyMenu(): number;
        getCustomYFancyMenu(): number;
        getCustomXFancyMenu(): number;
        getCustomHeightFancyMenu(): number;
        setX(arg0: number): void;
        setY(arg0: number): void;
        setTooltip(arg0: $Tooltip): void;
        static renderScrollingString(arg0: $GuiGraphics, arg1: $Font, arg2: $Component_, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number): void;
        static renderScrollingString(arg0: $GuiGraphics, arg1: $Font, arg2: $Component_, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void;
        renderScrollingString(arg0: $GuiGraphics, arg1: $Font, arg2: number, arg3: number): void;
        isMouseOver(arg0: number, arg1: number): boolean;
        nextFocusPath(arg0: $FocusNavigationEvent_): $ComponentPath;
        narrationPriority(): $NarratableEntry$NarrationPriority;
        getRectangle(): $ScreenRectangle;
        getTabOrderGroup(): number;
        mouseReleased(arg0: number, arg1: number, arg2: number): boolean;
        mouseDragged(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): boolean;
        updateNarration(arg0: $NarrationElementOutput): void;
        setRectangle(arg0: number, arg1: number, arg2: number, arg3: number): void;
        getFGColor(): number;
        setFGColor(arg0: number): void;
        onDrag(arg0: number, arg1: number, arg2: number, arg3: number): void;
        onRelease(arg0: number, arg1: number): void;
        getBottom(): number;
        mouseClicked(arg0: number, arg1: number, arg2: number): boolean;
        isHiddenFancyMenu(): boolean;
        getNineSliceCustomBackgroundBorderTop_FancyMenu(): number;
        getNineSliceCustomBackgroundBorderX_FancyMenu(): number;
        getNineSliceCustomBackgroundBorderLeft_FancyMenu(): number;
        getNineSliceCustomBackgroundBorderRight_FancyMenu(): number;
        isNineSliceCustomBackgroundTexture_FancyMenu(): boolean;
        getNineSliceCustomBackgroundBorderBottom_FancyMenu(): number;
        getNineSliceCustomBackgroundBorderY_FancyMenu(): number;
        static renderScrollingString$bookshelf_$md$7c0e7e$0(arg0: $GuiGraphics, arg1: $Font, arg2: $Component_, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void;
        visitWidgets(arg0: $Consumer_<$AbstractWidget>): void;
        setTooltipDelay(arg0: $Duration_): void;
        setFocused(arg0: boolean): void;
        isFocused(): boolean;
        getTooltip(): $Tooltip;
        getX(): number;
        setHeight(arg0: number): void;
        setWidth(arg0: number): void;
        clicked(arg0: number, arg1: number): boolean;
        resetWidgetCustomizationsFancyMenu(): void;
        keyReleased(arg0: number, arg1: number, arg2: number): boolean;
        mouseScrolled(arg0: number, arg1: number, arg2: number, arg3: number): boolean;
        charTyped(arg0: string, arg1: number): boolean;
        mouseMoved(arg0: number, arg1: number): void;
        getCurrentFocusPath(): $ComponentPath;
        keyPressed(arg0: number, arg1: number, arg2: number): boolean;
        setPosition(arg0: number, arg1: number): void;
        onClick(arg0: number, arg1: number, arg2: number): void;
        tickHoverOrFocusStateListenersFancyMenu(arg0: boolean): void;
        stopCustomClickSoundFancyMenu(): void;
        renderCustomBackgroundFancyMenu(arg0: $AbstractWidget, arg1: $GuiGraphics, arg2: number, arg3: number, arg4: number, arg5: number): boolean;
        tickHoverStateListenersFancyMenu(arg0: boolean): void;
        tickFocusStateListenersFancyMenu(arg0: boolean): void;
        getOriginalMessageFancyMenu(): $Component;
        stopHoverSoundFancyMenu(): void;
        stopUnhoverSoundFancyMenu(): void;
        setHeightKonkrete(arg0: number): void;
        getAlphaFancyMenu(): number;
        setHeightFancyMenu(arg0: number): void;
        setMessageFieldFancyMenu(arg0: $Component_): void;
        getLocalX(): number;
        getLocalY(): number;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_);
        get hoverOrFocusStateListenersFancyMenu(): $List<any>;
        set nineSliceCustomBackground_FancyMenu(value: boolean);
        get resetCustomizationsListenersFancyMenu(): $List<any>;
        get hitboxHorizontalTiltDegreesFancyMenu(): number;
        get hitboxVerticalTiltDegreesFancyMenu(): number;
        get right(): number;
        get hovered(): boolean;
        set nineSliceBorderY_FancyMenu(value: number);
        get focusStateListenersFancyMenu(): $List<any>;
        get hitboxRotationDegreesFancyMenu(): number;
        set nineSliceBorderTop_FancyMenu(value: number);
        set nineSliceBorderLeft_FancyMenu(value: number);
        set nineSliceBorderX_FancyMenu(value: number);
        set nineSliceBorderBottom_FancyMenu(value: number);
        set nineSliceBorderRight_FancyMenu(value: number);
        get hoverStateListenersFancyMenu(): $List<any>;
        get hoveredOrFocused(): boolean;
        get bottom(): number;
        get nineSliceCustomBackgroundBorderTop_FancyMenu(): number;
        get nineSliceCustomBackgroundBorderX_FancyMenu(): number;
        get nineSliceCustomBackgroundBorderLeft_FancyMenu(): number;
        get nineSliceCustomBackgroundBorderRight_FancyMenu(): number;
        get nineSliceCustomBackgroundTexture_FancyMenu(): boolean;
        get nineSliceCustomBackgroundBorderBottom_FancyMenu(): number;
        get nineSliceCustomBackgroundBorderY_FancyMenu(): number;
        set tooltipDelay(value: $Duration_);
        get currentFocusPath(): $ComponentPath;
        get originalMessageFancyMenu(): $Component;
        set heightKonkrete(value: number);
        get alphaFancyMenu(): number;
        set heightFancyMenu(value: number);
        set messageFieldFancyMenu(value: $Component_);
        get localX(): number;
        get localY(): number;
    }
    export class $Button$CreateNarration {
    }
    export interface $Button$CreateNarration {
        createNarrationMessage(arg0: $Supplier_<$MutableComponent>): $MutableComponent;
    }
    /**
     * Values that may be interpreted as {@link $Button$CreateNarration}.
     */
    export type $Button$CreateNarration_ = ((arg0: $Supplier<$MutableComponent>) => $MutableComponent_);
    export class $MultiLineTextWidget$CacheKey extends $Record {
    }
    /**
     * Values that may be interpreted as {@link $MultiLineTextWidget$CacheKey}.
     */
    export type $MultiLineTextWidget$CacheKey_ = { maxRows?: $OptionalInt, message?: $Component_, maxWidth?: number,  } | [maxRows?: $OptionalInt, message?: $Component_, maxWidth?: number, ];
    export class $DebugScreenOverlay {
        reset(): void;
        render(arg0: $GuiGraphics): void;
        toggleNetworkCharts(): void;
        toggleProfilerChart(): void;
        clearChunkCache(): void;
        showProfilerChart(): boolean;
        logFrameDuration(arg0: number): void;
        showDebugScreen(): boolean;
        toggleOverlay(): void;
        toggleFpsCharts(): void;
        getPingLogger(): $LocalSampleLogger;
        logRemoteSample(arg0: number[], arg1: $RemoteDebugSampleType_): void;
        showNetworkCharts(): boolean;
        getTickTimeLogger(): $LocalSampleLogger;
        redirect$zcb000$sodium_extra$sodiumExtra$redirectDrawLeftText(arg0: $DebugScreenOverlay, arg1: $GuiGraphics, arg2: $List_<any>, arg3: boolean): void;
        redirect$zcb000$sodium_extra$sodiumExtra$redirectDrawRightText(arg0: $DebugScreenOverlay, arg1: $GuiGraphics, arg2: $List_<any>, arg3: boolean): void;
        handler$jpe000$betterf3$addAutomaticDebugOption(minecraft: $Minecraft, ci: $CallbackInfo): void;
        handler$ehn000$fabric_renderer_api_v1$getLeftText(arg0: $CallbackInfoReturnable<any>): void;
        handler$jpc000$betterf3$renderFontScaleBefore(context: $GuiGraphics, ci: $CallbackInfo): void;
        collectGameInformationText(): $List<string>;
        getSystemInformation(): $List<string>;
        drawSystemInformation(arg0: $GuiGraphics): void;
        drawGameInformation(arg0: $GuiGraphics): void;
        redirect$jpc000$betterf3$allocationRateCalculatorGet(instance: $DebugScreenOverlay$AllocationRateCalculator, allocatedBytes: number): number;
        handler$jpb000$betterf3$drawText(guiGraphics: $GuiGraphics, ci: $CallbackInfo): void;
        collectSystemInformationText(): $List<string>;
        localvar$hmn000$sable$addDebugInfo(arg0: $List_<any>): $List<any>;
        handler$jpc000$betterf3$renderAnimation(context: $GuiGraphics, ci: $CallbackInfo): void;
        handler$jpc000$betterf3$renderBefore(context: $GuiGraphics, ci: $CallbackInfo): void;
        localvar$bib000$veil$modifyGameInformation(arg0: $List_<any>): $List<any>;
        handler$ebj000$entityculling$getLeftText(callback: $CallbackInfoReturnable<any>): $List<any>;
        handler$zcb000$sodium_extra$preRender(arg0: $GuiGraphics, arg1: $CallbackInfo): void;
        handler$gbi000$voxy$getGameInformation(info: $CallbackInfoReturnable<any>): void;
        getGameInformation(): $List<string>;
        getBandwidthLogger(): $LocalSampleLogger;
        showFpsCharts(): boolean;
        renderFpsCharts: boolean;
        static HEIGHTMAP_NAMES: $Map<$Heightmap$Types, string>;
        renderProfilerChart: boolean;
        constructor(arg0: $Minecraft);
        get pingLogger(): $LocalSampleLogger;
        get tickTimeLogger(): $LocalSampleLogger;
        get systemInformation(): $List<string>;
        get gameInformation(): $List<string>;
        get bandwidthLogger(): $LocalSampleLogger;
    }
    export class $PopupScreen extends $Screen {
        static MENU_BACKGROUND: $ResourceLocation;
        minecraft: $Minecraft;
        static INWORLD_FOOTER_SEPARATOR: $ResourceLocation;
        deferredTooltipRendering: $Screen$DeferredTooltipRendering;
        static CUBE_MAP: $CubeMap;
        title: $Component;
        static FOOTER_SEPARATOR: $ResourceLocation;
        narratorButton: $CycleButton<$NarratorStatus>;
        renderables: $List<$Renderable>;
        static INWORLD_HEADER_SEPARATOR: $ResourceLocation;
        narratables: $List<$NarratableEntry>;
        width: number;
        static PANORAMA: $PanoramaRenderer;
        screenExecutor: $Executor;
        static HEADER_SEPARATOR: $ResourceLocation;
        height: number;
        font: $Font;
        constructor(arg0: $Screen, arg1: number, arg2: $ResourceLocation_, arg3: $Component_, arg4: $Component_, arg5: $List_<$PopupScreen$ButtonOption_>, arg6: $Runnable_);
    }
    export class $DebugScreenOverlay$AllocationRateCalculator {
        bytesAllocatedPerSecond(arg0: number): number;
        constructor();
    }
    export class $EditBox extends $AbstractWidget implements $Renderable, $AccessEditBox, $IMixinEditBox, $IMixinEditBox$1 {
        getValue(): string;
        setValue(arg0: string): void;
        setFormatter(arg0: $BiFunction_<string, number, $FormattedCharSequence>): void;
        setFilter(arg0: $Predicate_<string>): void;
        setHint(arg0: $Component_): void;
        setHighlightPos(arg0: number): void;
        setCursorPosition(arg0: number): void;
        setEditable(arg0: boolean): void;
        moveCursorToEnd(arg0: boolean): void;
        getHighlighted(): string;
        deleteChars(arg0: number): void;
        deleteWords(arg0: number): void;
        getWordPosition(arg0: number): number;
        deleteCharsToPos(arg0: number): void;
        moveCursorTo(arg0: number, arg1: boolean): void;
        canConsumeInput(): boolean;
        getInnerWidth(): number;
        moveCursorToStart(arg0: boolean): void;
        setSuggestion(arg0: string): void;
        setTextShadow(arg0: boolean): void;
        getTextShadow(): boolean;
        setTextColorUneditable(arg0: number): void;
        setVisible(arg0: boolean): void;
        isVisible(): boolean;
        isBordered(): boolean;
        moveCursor(arg0: number, arg1: boolean): void;
        deleteText(arg0: number): void;
        isEditable(): boolean;
        getScreenX(arg0: number): number;
        setTextColor(arg0: number): void;
        setResponder(arg0: $Consumer_<string>): void;
        setMaxLength(arg0: number): void;
        setCanLoseFocus(arg0: boolean): void;
        setBordered(arg0: boolean): void;
        insertText(arg0: string): void;
        getCursorPosition(): number;
        invokeRenderHighlightFancyMenu(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number): void;
        getTextColorUneditableFancyMenu(): number;
        getHintFancyMenu(): $Component;
        getIsEditableKonkrete(): boolean;
        getHightlightPosKonkrete(): number;
        searchables$getFilter(): $Predicate<string>;
        getIsEditableFancyMenu(): boolean;
        getHighlightPosFancyMenu(): number;
        getMaxLengthKonkrete(): number;
        getMaxLengthFancyMenu(): number;
        getSuggestionFancyMenu(): string;
        searchables$getResponder(): $Consumer<string>;
        onValueChangeKonkrete(arg0: string): void;
        setDisplayPosFancyMenu(arg0: number): void;
        getDisplayPosFancyMenu(): number;
        getFormatterFancyMenu(): $BiFunction<string, number, $FormattedCharSequence>;
        getFocusedTimeFancyMenu(): number;
        getBorderedFancyMenu(): boolean;
        invokeDeleteTextFancyMenu(arg0: number): void;
        getTextColorFancyMenu(): number;
        static CURSOR_INSERT_WIDTH: number;
        static CURSOR_BLINK_INTERVAL_MS: number;
        tooltip: $WidgetTooltipHolder;
        bordered: boolean;
        static DEFAULT_TEXT_COLOR: number;
        static CURSOR_APPEND_CHARACTER: string;
        displayPos: number;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        static CURSOR_INSERT_COLOR: number;
        textColorUneditable: number;
        alpha: number;
        value: string;
        textShadow: boolean;
        height: number;
        static SPRITES: $WidgetSprites;
        canLoseFocus: boolean;
        focusedTime: number;
        visible: boolean;
        xOffset: number;
        static BACKWARDS: number;
        suggestion: string;
        responder: $Consumer<string>;
        active: boolean;
        cursorPos: number;
        textColor: number;
        filter: $Predicate<string>;
        formatter: $BiFunction<string, number, $FormattedCharSequence>;
        highlightPos: number;
        hint: $Component;
        width: number;
        x: number;
        y: number;
        static FORWARDS: number;
        maxLength: number;
        font: $Font;
        constructor(arg0: $Font, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $EditBox, arg6: $Component_);
        constructor(arg0: $Font, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $Component_);
        constructor(arg0: $Font, arg1: number, arg2: number, arg3: $Component_);
        get highlighted(): string;
        get innerWidth(): number;
        get textColorUneditableFancyMenu(): number;
        get hintFancyMenu(): $Component;
        get isEditableKonkrete(): boolean;
        get hightlightPosKonkrete(): number;
        get isEditableFancyMenu(): boolean;
        get highlightPosFancyMenu(): number;
        get maxLengthKonkrete(): number;
        get maxLengthFancyMenu(): number;
        get suggestionFancyMenu(): string;
        get formatterFancyMenu(): $BiFunction<string, number, $FormattedCharSequence>;
        get focusedTimeFancyMenu(): number;
        get borderedFancyMenu(): boolean;
        get textColorFancyMenu(): number;
    }
    export class $StringWidget extends $AbstractStringWidget {
        alignCenter(): $StringWidget;
        alignLeft(): $StringWidget;
        alignRight(): $StringWidget;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_, arg5: $Font);
        constructor(arg0: number, arg1: number, arg2: $Component_, arg3: $Font);
        constructor(arg0: $Component_, arg1: $Font);
    }
    export class $SpriteIconButton$CenteredIcon extends $SpriteIconButton {
        createNarration: $Button$CreateNarration;
        tooltip: $WidgetTooltipHolder;
        static DEFAULT_WIDTH: number;
        static TEXT_MARGIN: number;
        spriteHeight: number;
        packedFGColor: number;
        static DEFAULT_NARRATION: $Button$CreateNarration;
        static UNSET_FG_COLOR: number;
        static SMALL_WIDTH: number;
        alpha: number;
        sprite: $ResourceLocation;
        spriteWidth: number;
        static DEFAULT_SPACING: number;
        height: number;
        static SPRITES: $WidgetSprites;
        visible: boolean;
        xOffset: number;
        active: boolean;
        static DEFAULT_HEIGHT: number;
        width: number;
        x: number;
        y: number;
        static BIG_WIDTH: number;
        constructor(arg0: number, arg1: number, arg2: $Component_, arg3: number, arg4: number, arg5: $ResourceLocation_, arg6: $Button$OnPress_, arg7: $Button$CreateNarration_);
    }
    export class $Checkbox$OnValueChange {
        static NOP: $Checkbox$OnValueChange;
    }
    export interface $Checkbox$OnValueChange {
        onValueChange(arg0: $Checkbox, arg1: boolean): void;
    }
    /**
     * Values that may be interpreted as {@link $Checkbox$OnValueChange}.
     */
    export type $Checkbox$OnValueChange_ = ((arg0: $Checkbox, arg1: boolean) => void);
    export class $FocusableTextWidget extends $MultiLineTextWidget {
        containWithin(arg0: number): void;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: number, arg1: $Component_, arg2: $Font, arg3: boolean, arg4: number);
        constructor(arg0: number, arg1: $Component_, arg2: $Font, arg3: number);
        constructor(arg0: number, arg1: $Component_, arg2: $Font);
    }
    export class $CycleButton<T> extends $AbstractButton implements $UniqueLabeledSwitchCycleButton {
        getValue(): T;
        static builder<T>(arg0: $Function_<T, $Component>): $CycleButton$Builder<T>;
        setValue(arg0: T): void;
        setLabeledSwitchComponentLabel_FancyMenu(arg0: $Component_): void;
        getLabeledSwitchComponentLabel_FancyMenu(): $Component;
        createDefaultNarrationMessage(): $MutableComponent;
        static onOffBuilder(): $CycleButton$Builder<boolean>;
        static onOffBuilder(arg0: boolean): $CycleButton$Builder<boolean>;
        static booleanBuilder(arg0: $Component_, arg1: $Component_): $CycleButton$Builder<boolean>;
        static SPRITES: $WidgetSprites;
        visible: boolean;
        xOffset: number;
        onValueChange: $CycleButton$OnValueChange<T>;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        static TEXT_MARGIN: number;
        packedFGColor: number;
        static DEFAULT_ALT_LIST_SELECTOR: $BooleanSupplier;
        static UNSET_FG_COLOR: number;
        alpha: number;
        width: number;
        x: number;
        y: number;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_, arg5: $Component_, arg6: number, arg7: T, arg8: $CycleButton$ValueListSupplier<T>, arg9: $Function_<T, $Component>, arg10: $Function_<$CycleButton<T>, $MutableComponent>, arg11: $CycleButton$OnValueChange_<T>, arg12: $OptionInstance$TooltipSupplier_<T>, arg13: boolean);
    }
    export class $FittingMultiLineTextWidget extends $AbstractScrollWidget {
        setColor(arg0: number): $FittingMultiLineTextWidget;
        showingScrollBar(): boolean;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_, arg5: $Font);
        set color(value: number);
    }
    export class $Button$OnPress {
    }
    export interface $Button$OnPress {
        onPress(arg0: $Button): void;
    }
    /**
     * Values that may be interpreted as {@link $Button$OnPress}.
     */
    export type $Button$OnPress_ = ((arg0: $Button) => void);
    export class $AbstractOptionSliderButton extends $AbstractSliderButton {
        visible: boolean;
        xOffset: number;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        static TEXT_MARGIN: number;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        alpha: number;
        options: $Options;
        width: number;
        x: number;
        y: number;
        value: number;
        height: number;
        constructor(arg0: $Options, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number);
    }
    export class $ImageWidget extends $AbstractWidget {
        static texture(arg0: number, arg1: number, arg2: $ResourceLocation_, arg3: number, arg4: number): $ImageWidget;
        static sprite(arg0: number, arg1: number, arg2: $ResourceLocation_): $ImageWidget;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number);
    }
    export class $ObjectSelectionList<E extends $ObjectSelectionList$Entry<E>> extends $AbstractSelectionList<E> {
        minecraft: $Minecraft;
        static SCROLLER_BACKGROUND_SPRITE: $ResourceLocation;
        visible: boolean;
        xOffset: number;
        itemHeight: number;
        tooltip: $WidgetTooltipHolder;
        static SCROLLBAR_WIDTH: number;
        active: boolean;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        static SCROLLER_SPRITE: $ResourceLocation;
        alpha: number;
        centerListVertically: boolean;
        width: number;
        x: number;
        y: number;
        headerHeight: number;
        hovered: E;
        height: number;
        constructor(arg0: $Minecraft, arg1: number, arg2: number, arg3: number, arg4: number);
    }
    export class $BossHealthOverlay implements $IMixinBossHealthOverlay {
        reset(): void;
        update(arg0: $ClientboundBossEventPacket): void;
        render(arg0: $GuiGraphics): void;
        shouldDarkenScreen(): boolean;
        shouldPlayMusic(): boolean;
        shouldCreateWorldFog(): boolean;
        handler$jpf009$betterf3$init(info: $CallbackInfo): void;
        get_events_FancyMenu(): $Map<$UUID, $LerpingBossEvent>;
        events: $Map<$UUID, $LerpingBossEvent>;
        constructor(arg0: $Minecraft);
        get _events_FancyMenu(): $Map<$UUID, $LerpingBossEvent>;
    }
    export class $CycleButton$ValueListSupplier<T> {
        static create<T>(arg0: $BooleanSupplier_, arg1: $List_<T>, arg2: $List_<T>): $CycleButton$ValueListSupplier<T>;
        static create<T>(arg0: $Collection_<T>): $CycleButton$ValueListSupplier<T>;
    }
    export interface $CycleButton$ValueListSupplier<T> {
        getDefaultList(): $List<T>;
        getSelectedList(): $List<T>;
        get defaultList(): $List<T>;
        get selectedList(): $List<T>;
    }
    export class $AbstractStringWidget extends $AbstractWidget {
        setColor(arg0: number): $AbstractStringWidget;
        getColor(): number;
        getFont(): $Font;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_, arg5: $Font);
        get font(): $Font;
    }
    export class $AbstractSelectionList$Entry<E extends $AbstractSelectionList$Entry<E>> implements $GuiEventListener {
        render(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: boolean, arg9: number): void;
        isMouseOver(arg0: number, arg1: number): boolean;
        setFocused(arg0: boolean): void;
        isFocused(): boolean;
        renderBack(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: boolean, arg9: number): void;
        nextFocusPath(arg0: $FocusNavigationEvent_): $ComponentPath;
        getRectangle(): $ScreenRectangle;
        mouseReleased(arg0: number, arg1: number, arg2: number): boolean;
        mouseDragged(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): boolean;
        keyReleased(arg0: number, arg1: number, arg2: number): boolean;
        mouseScrolled(arg0: number, arg1: number, arg2: number, arg3: number): boolean;
        mouseClicked(arg0: number, arg1: number, arg2: number): boolean;
        charTyped(arg0: string, arg1: number): boolean;
        mouseMoved(arg0: number, arg1: number): void;
        getCurrentFocusPath(): $ComponentPath;
        keyPressed(arg0: number, arg1: number, arg2: number): boolean;
        getTabOrderGroup(): number;
        /**
         * @deprecated
         */
        list: $AbstractSelectionList<E>;
        constructor();
        get rectangle(): $ScreenRectangle;
        get currentFocusPath(): $ComponentPath;
        get tabOrderGroup(): number;
    }
    export class $AbstractSelectionList$TrackedList extends $AbstractList<E> {
        reversed(): $SequencedCollection<E>;
    }
    export class $LockIconButton$Icon extends $Enum<$LockIconButton$Icon> {
    }
    /**
     * Values that may be interpreted as {@link $LockIconButton$Icon}.
     */
    export type $LockIconButton$Icon_ = "locked" | "locked_hover" | "locked_disabled" | "unlocked" | "unlocked_hover" | "unlocked_disabled";
    export class $ContainerObjectSelectionList<E extends $ContainerObjectSelectionList$Entry<E>> extends $AbstractSelectionList<E> {
        minecraft: $Minecraft;
        static SCROLLER_BACKGROUND_SPRITE: $ResourceLocation;
        visible: boolean;
        xOffset: number;
        itemHeight: number;
        tooltip: $WidgetTooltipHolder;
        static SCROLLBAR_WIDTH: number;
        active: boolean;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        static SCROLLER_SPRITE: $ResourceLocation;
        alpha: number;
        centerListVertically: boolean;
        width: number;
        x: number;
        y: number;
        headerHeight: number;
        hovered: E;
        height: number;
        constructor(arg0: $Minecraft, arg1: number, arg2: number, arg3: number, arg4: number);
    }
    export class $ChatComponent$DelayedMessageDeletion extends $Record {
    }
    /**
     * Values that may be interpreted as {@link $ChatComponent$DelayedMessageDeletion}.
     */
    export type $ChatComponent$DelayedMessageDeletion_ = { signature?: $MessageSignature_, deletableAfter?: number,  } | [signature?: $MessageSignature_, deletableAfter?: number, ];
    export class $AbstractButton extends $AbstractWidget {
        renderString(arg0: $GuiGraphics, arg1: $Font, arg2: number): void;
        onPress(): void;
        static SPRITES: $WidgetSprites;
        visible: boolean;
        xOffset: number;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        static TEXT_MARGIN: number;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        alpha: number;
        width: number;
        x: number;
        y: number;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_);
    }
    export class $PlayerSkinWidget extends $AbstractWidget {
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: number, arg1: number, arg2: $EntityModelSet, arg3: $Supplier_<$PlayerSkin>);
    }
    export class $OptionsList$OptionEntry extends $OptionsList$Entry {
        /**
         * @deprecated
         */
        list: $AbstractSelectionList<$OptionsList$Entry>;
    }
    export class $MultiLineTextWidget extends $AbstractStringWidget {
        setColor(arg0: number): $MultiLineTextWidget;
        setMaxRows(arg0: number): $MultiLineTextWidget;
        setMaxWidth(arg0: number): $MultiLineTextWidget;
        setCentered(arg0: boolean): $MultiLineTextWidget;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: $Component_, arg1: $Font);
        constructor(arg0: number, arg1: number, arg2: $Component_, arg3: $Font);
        set color(value: number);
        set maxRows(value: number);
        set maxWidth(value: number);
        set centered(value: boolean);
    }
    export class $ObjectSelectionList$Entry<E extends $ObjectSelectionList$Entry<E>> extends $AbstractSelectionList$Entry<E> implements $NarrationSupplier {
        getNarration(): $Component;
        updateNarration(arg0: $NarrationElementOutput): void;
        /**
         * @deprecated
         */
        list: $AbstractSelectionList<E>;
        constructor();
        get narration(): $Component;
    }
    export class $CommandSuggestions implements $IMixinCommandSuggestions {
        showSuggestions(arg0: boolean): void;
        renderSuggestions(arg0: $GuiGraphics, arg1: number, arg2: number): boolean;
        renderUsage(arg0: $GuiGraphics): void;
        render(arg0: $GuiGraphics, arg1: number, arg2: number): void;
        isVisible(): boolean;
        getUsageNarration(): $Component;
        mouseScrolled(arg0: number): boolean;
        mouseClicked(arg0: number, arg1: number, arg2: number): boolean;
        updateCommandInfo(): void;
        setAllowHiding(arg0: boolean): void;
        hide(): void;
        getNarrationMessage(): $Component;
        setAllowSuggestions(arg0: boolean): void;
        keyPressed(arg0: number, arg1: number, arg2: number): boolean;
        static calculateSuggestionSuffix(arg0: string, arg1: string): string;
        getSuggestionsFancyMenu(): $CommandSuggestions$SuggestionsList;
        getCommandUsageFancyMenu(): $List<$FormattedCharSequence>;
        getCurrentParseFancyMenu(): $ParseResults<$SharedSuggestionProvider>;
        setCurrentParseFancyMenu(arg0: $ParseResults<$SharedSuggestionProvider>): void;
        setSuggestionsFancyMenu(arg0: $CommandSuggestions$SuggestionsList): void;
        invokeUpdateUsageInfoFancyMenu(): void;
        setPendingSuggestionsFancyMenu(arg0: $CompletableFuture<$Suggestions>): void;
        invokeSortSuggestionsFancyMenu(arg0: $Suggestions): $List<$Suggestion>;
        getAllowSuggestionsFancyMenu(): boolean;
        getKeepSuggestionsFancyMenu(): boolean;
        getPendingSuggestionsFancyMenu(): $CompletableFuture<$Suggestions>;
        minecraft: $Minecraft;
        fillColor: number;
        input: $EditBox;
        keepSuggestions: boolean;
        anchorToBottom: boolean;
        lineStartOffset: number;
        suggestions: $CommandSuggestions$SuggestionsList;
        suggestionLineLimit: number;
        font: $Font;
        constructor(arg0: $Minecraft, arg1: $Screen, arg2: $EditBox, arg3: $Font, arg4: boolean, arg5: boolean, arg6: number, arg7: number, arg8: boolean, arg9: number);
        get visible(): boolean;
        get usageNarration(): $Component;
        set allowHiding(value: boolean);
        get narrationMessage(): $Component;
        set allowSuggestions(value: boolean);
        get commandUsageFancyMenu(): $List<$FormattedCharSequence>;
        get allowSuggestionsFancyMenu(): boolean;
        get keepSuggestionsFancyMenu(): boolean;
    }
    export class $PopupScreen$Builder {
        build(): $PopupScreen;
        onClose(arg0: $Runnable_): $PopupScreen$Builder;
        setMessage(arg0: $Component_): $PopupScreen$Builder;
        setWidth(arg0: number): $PopupScreen$Builder;
        addButton(arg0: $Component_, arg1: $Consumer_<$PopupScreen>): $PopupScreen$Builder;
        setImage(arg0: $ResourceLocation_): $PopupScreen$Builder;
        constructor(arg0: $Screen, arg1: $Component_);
        set message(value: $Component_);
        set width(value: number);
        set image(value: $ResourceLocation_);
    }
    export class $OptionsList$Entry extends $ContainerObjectSelectionList$Entry<$OptionsList$Entry> {
        /**
         * @deprecated
         */
        list: $AbstractSelectionList<$OptionsList$Entry>;
    }
    export class $ChatComponent implements $ChatComponentAccessor {
        static getWidth(arg0: number): number;
        getWidth(): number;
        getHeight(): number;
        static getHeight(arg0: number): number;
        addMessage(arg0: $Component_): void;
        addMessage(arg0: $Component_, arg1: $MessageSignature_, arg2: $GuiMessageTag_): void;
        scrollChat(arg0: number): void;
        render(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: boolean): void;
        constant$eim000$placebo$unEscapeChatLogNewlines(arg0: string): string;
        tick(): void;
        rescaleChat(): void;
        isChatFocused(): boolean;
        clearMessages(arg0: boolean): void;
        deleteMessage(arg0: $MessageSignature_): void;
        static defaultUnfocusedPct(): number;
        restoreState(arg0: $ChatComponent$State): void;
        getScale(): number;
        getRecentChat(): $ArrayListDeque<string>;
        getLinesPerPage(): number;
        getMessageTagAt(arg0: number, arg1: number): $GuiMessageTag;
        resetChatScroll(): void;
        addRecentChat(arg0: string): void;
        storeState(): $ChatComponent$State;
        handleChatQueueClicked(arg0: number, arg1: number): boolean;
        getClickedComponentStyleAt(arg0: number, arg1: number): $Style;
        getAllMessages(): $List<$GuiMessage>;
        getTrimmedMessages(): $List<$GuiMessage$Line>;
        trimmedMessages: $List<$GuiMessage$Line>;
        constructor(arg0: $Minecraft);
        get chatFocused(): boolean;
        get scale(): number;
        get recentChat(): $ArrayListDeque<string>;
        get linesPerPage(): number;
        get allMessages(): $List<$GuiMessage>;
    }
    export class $PlayerTabOverlay {
        reset(): void;
        render(arg0: $GuiGraphics, arg1: number, arg2: $Scoreboard, arg3: $Objective): void;
        setVisible(arg0: boolean): void;
        setHeader(arg0: $Component_): void;
        setFooter(arg0: $Component_): void;
        renderPingIcon(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: $PlayerInfo): void;
        getNameForDisplay(arg0: $PlayerInfo): $Component;
        static MAX_ROWS_PER_COL: number;
        visible: boolean;
        constructor(arg0: $Minecraft, arg1: $Gui);
        set header(value: $Component_);
        set footer(value: $Component_);
    }
    export class $PlayerFaceRenderer {
        static draw(arg0: $GuiGraphics, arg1: $ResourceLocation_, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: boolean): void;
        static draw(arg0: $GuiGraphics, arg1: $ResourceLocation_, arg2: number, arg3: number, arg4: number): void;
        static draw(arg0: $GuiGraphics, arg1: $PlayerSkin_, arg2: number, arg3: number, arg4: number): void;
        static SKIN_HAT_WIDTH: number;
        static SKIN_HAT_HEIGHT: number;
        static SKIN_HEAD_WIDTH: number;
        static SKIN_HAT_U: number;
        static SKIN_TEX_HEIGHT: number;
        static SKIN_HEAD_HEIGHT: number;
        static SKIN_HEAD_V: number;
        static SKIN_HEAD_U: number;
        static SKIN_HAT_V: number;
        static SKIN_TEX_WIDTH: number;
        constructor();
    }
    export class $TabOrderedElement {
    }
    export interface $TabOrderedElement {
        getTabOrderGroup(): number;
        get tabOrderGroup(): number;
    }
    export class $OptionsList extends $ContainerObjectSelectionList<$OptionsList$Entry> {
        findOption(arg0: $OptionInstance<never>): $AbstractWidget;
        applyUnsavedChanges(): void;
        addSmall(arg0: $AbstractWidget, arg1: $AbstractWidget): void;
        addSmall(arg0: $List_<$AbstractWidget>): void;
        addSmall(...arg0: $OptionInstance<never>[]): void;
        addBig(arg0: $OptionInstance<never>): void;
        getMouseOver(arg0: number, arg1: number): ($GuiEventListener) | undefined;
        minecraft: $Minecraft;
        static SCROLLER_BACKGROUND_SPRITE: $ResourceLocation;
        visible: boolean;
        xOffset: number;
        itemHeight: number;
        tooltip: $WidgetTooltipHolder;
        static SCROLLBAR_WIDTH: number;
        active: boolean;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        static SCROLLER_SPRITE: $ResourceLocation;
        alpha: number;
        centerListVertically: boolean;
        width: number;
        x: number;
        y: number;
        headerHeight: number;
        hovered: $OptionsList$Entry;
        height: number;
        constructor(arg0: $Minecraft, arg1: number, arg2: $OptionsSubScreen);
    }
    export class $SubtitleOverlay implements $SoundEventListener {
        render(arg0: $GuiGraphics): void;
        onPlaySound(arg0: $SoundInstance, arg1: $WeighedSoundEvents, arg2: number): void;
        constructor(arg0: $Minecraft);
    }
    export class $AbstractSliderButton extends $AbstractWidget implements $AbstractSliderButtonAccessor, $IMixinAbstractSliderButton, $CustomizableSlider {
        setNineSliceCustomSliderHandle_FancyMenu(arg0: boolean): void;
        getNineSliceSliderHandleBorderX_FancyMenu(): number;
        isNineSliceCustomSliderHandle_FancyMenu(): boolean;
        setNineSliceSliderHandleBorderY_FancyMenu(arg0: number): void;
        getNineSliceSliderHandleBorderY_FancyMenu(): number;
        setNineSliceSliderHandleBorderX_FancyMenu(arg0: number): void;
        setCustomSliderBackgroundNormalFancyMenu(arg0: $RenderableResource): void;
        getCustomSliderBackgroundNormalFancyMenu(): $RenderableResource;
        getHandleSprite(): $ResourceLocation;
        updateMessage(): void;
        applyValue(): void;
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
        getSprite(): $ResourceLocation;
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
        renderSliderBackgroundFancyMenu(arg0: $GuiGraphics, arg1: $AbstractSliderButton, arg2: boolean): boolean;
        callGetSprite(): $ResourceLocation;
        callGetHandleSprite(): $ResourceLocation;
        getCanChangeValueFancyMenu(): boolean;
        visible: boolean;
        xOffset: number;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        static TEXT_MARGIN: number;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        alpha: number;
        width: number;
        x: number;
        y: number;
        value: number;
        height: number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $Component_, arg5: number);
        get handleSprite(): $ResourceLocation;
        get sprite(): $ResourceLocation;
        get canChangeValueFancyMenu(): boolean;
    }
    export class $LockIconButton extends $Button {
        isLocked(): boolean;
        setLocked(arg0: boolean): void;
        static SPRITES: $WidgetSprites;
        visible: boolean;
        xOffset: number;
        createNarration: $Button$CreateNarration;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        static DEFAULT_WIDTH: number;
        static TEXT_MARGIN: number;
        packedFGColor: number;
        static DEFAULT_NARRATION: $Button$CreateNarration;
        static UNSET_FG_COLOR: number;
        static DEFAULT_HEIGHT: number;
        static SMALL_WIDTH: number;
        alpha: number;
        width: number;
        x: number;
        y: number;
        static BIG_WIDTH: number;
        static DEFAULT_SPACING: number;
        height: number;
        constructor(arg0: number, arg1: number, arg2: $Button$OnPress_);
    }
    export class $MultiLineEditBox extends $AbstractScrollWidget {
        getValue(): string;
        setValue(arg0: string): void;
        setValueListener(arg0: $Consumer_<string>): void;
        setCharacterLimit(arg0: number): void;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        xOffset: number;
        alpha: number;
        width: number;
        x: number;
        tooltip: $WidgetTooltipHolder;
        y: number;
        active: boolean;
        height: number;
        constructor(arg0: $Font, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $Component_, arg6: $Component_);
        set valueListener(value: $Consumer_<string>);
        set characterLimit(value: number);
    }
}
