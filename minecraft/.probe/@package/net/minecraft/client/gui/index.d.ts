import { $GuiGraphicsAccessor } from "@package/dev/shadowsoffire/apotheosis/mixin/client";
import { $IMixinGui, $IMixinGuiGraphics } from "@package/de/keksuccino/fancymenu/mixin/mixins/common/client";
import { $MultiBufferSource, $MultiBufferSource$BufferSource, $MultiBufferSource_, $RenderType } from "@package/net/minecraft/client/renderer";
import { $Either } from "@package/com/mojang/datafixers/util";
import { $SpectatorGui } from "@package/net/minecraft/client/gui/components/spectator";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $IAntiquable } from "@package/net/mehvahdjukaar/supplementaries/common/block";
import { $CallbackInfo, $CallbackInfoReturnable } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $FontAccessor, $GuiAccessor } from "@package/com/simibubi/create/foundation/mixin/accessor";
import { $Minecraft, $DeltaTracker, $StringSplitter } from "@package/net/minecraft/client";
import { $JadeFont } from "@package/snownee/jade/gui";
import { $List, $List_ } from "@package/java/util";
import { $GuiRenderStateSink } from "@package/dev/isxander/yacl3/gui/render";
import { $RenderTooltipEvent$Pre } from "@package/net/neoforged/neoforge/client/event";
import { $IMapRenderer } from "@package/net/raphimc/immediatelyfast/injection/interfaces";
import { $FormattedCharSequence, $FormattedCharSequence_, $RandomSource, $FormattedCharSink } from "@package/net/minecraft/util";
import { $Function_, $BooleanSupplier_, $Function } from "@package/java/util/function";
import { $Operation_ } from "@package/com/llamalad7/mixinextras/injector/wrapoperation";
import { $IFontExtension, $IGuiGraphicsExtension } from "@package/net/neoforged/neoforge/client/extensions";
import { $MapAtlasTexture } from "@package/net/raphimc/immediatelyfast/feature/map_atlas_generation";
import { $ClientTooltipComponent, $ClientTooltipPositioner_ } from "@package/net/minecraft/client/gui/screens/inventory/tooltip";
import { $MapId_, $MapItemSavedData } from "@package/net/minecraft/world/level/saveddata/maps";
import { $TextureAtlasSprite, $DynamicTexture, $TextureManager, $TextureAtlas } from "@package/net/minecraft/client/renderer/texture";
import { $FontSet } from "@package/net/minecraft/client/gui/font";
import { $Enum, $Record, $AutoCloseable, $Runnable_ } from "@package/java/lang";
import { $IExtensibleEnum, $ExtensionInfo } from "@package/net/neoforged/fml/common/asm/enumextension";
import { $Level_ } from "@package/net/minecraft/world/level";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $DrawContextAccessor } from "@package/dev/tr7zw/trender/gui/impl/mixin/client";
import { $Component_, $FormattedText, $Style, $Component } from "@package/net/minecraft/network/chat";
import { $BossHealthOverlay, $SubtitleOverlay, $DebugScreenOverlay, $PlayerTabOverlay, $ChatComponent } from "@package/net/minecraft/client/gui/components";
import { $GuiSpriteScaling$NineSlice_, $GuiSpriteScaling } from "@package/net/minecraft/client/resources/metadata/gui";
import { $ScreenRectangle_, $ScreenRectangle } from "@package/net/minecraft/client/gui/navigation";
import { $BakedGlyph } from "@package/net/minecraft/client/gui/font/glyphs";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $NativeImage } from "@package/com/mojang/blaze3d/platform";
import { $FontAccess } from "@package/com/kipti/bnb/mixin_accessor";
import { $TextureAtlasHolder, $MapDecorationTextureManager } from "@package/net/minecraft/client/resources";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $TooltipComponent } from "@package/net/minecraft/world/inventory/tooltip";
import { $VertexConsumer, $PoseStack } from "@package/com/mojang/blaze3d/vertex";
import { $HitResult } from "@package/net/minecraft/world/phys";
import { $GuiEventListener, $ContainerEventHandler } from "@package/net/minecraft/client/gui/components/events";
import { $Matrix4f, $Vector2ic } from "@package/org/joml";
export * as components from "@package/net/minecraft/client/gui/components";
export * as layouts from "@package/net/minecraft/client/gui/layouts";
export * as screens from "@package/net/minecraft/client/gui/screens";
export * as navigation from "@package/net/minecraft/client/gui/navigation";
export * as font from "@package/net/minecraft/client/gui/font";
export * as narration from "@package/net/minecraft/client/gui/narration";
export * as spectator from "@package/net/minecraft/client/gui/spectator";

declare module "@package/net/minecraft/client/gui" {
    export class $Font$StringRenderOutput implements $FormattedCharSink {
        finish(arg0: number, arg1: number): number;
        accept(arg0: number, arg1: $Style, arg2: number): boolean;
        this$0: $Font;
        x: number;
        y: number;
        bufferSource: $MultiBufferSource;
        constructor(arg0: $Font, arg1: $MultiBufferSource_, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: $Matrix4f, arg7: $Font$DisplayMode_, arg8: number);
    }
    export class $GuiGraphics implements $IGuiGraphicsExtension, $DrawContextAccessor, $GuiGraphicsAccessor, $IMixinGuiGraphics, $GuiRenderStateSink {
        flush(): void;
        fill(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void;
        fill(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        fill(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        fill(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        setColor(arg0: number, arg1: number, arg2: number, arg3: number): void;
        handler$epo000$relics$onTooltipRender(arg0: $Font, arg1: $List_<any>, arg2: number, arg3: number, arg4: $ClientTooltipPositioner_, arg5: $CallbackInfo, arg6: $RenderTooltipEvent$Pre, arg7: number, arg8: number, arg9: number, arg10: number, arg11: $Vector2ic): void;
        containsPointInScissor(arg0: number, arg1: number): boolean;
        renderItemDecorations(arg0: $Font, arg1: $ItemStack_, arg2: number, arg3: number, arg4: string): void;
        renderItemDecorations(arg0: $Font, arg1: $ItemStack_, arg2: number, arg3: number): void;
        renderTooltipInternal(arg0: $Font, arg1: $List_<$ClientTooltipComponent>, arg2: number, arg3: number, arg4: $ClientTooltipPositioner_): void;
        renderComponentHoverEffect(arg0: $Font, arg1: $Style, arg2: number, arg3: number): void;
        blitNineSlicedSprite(arg0: $TextureAtlasSprite, arg1: $GuiSpriteScaling$NineSlice_, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        renderComponentTooltip(arg0: $Font, arg1: $List_<$Component_>, arg2: number, arg3: number): void;
        renderComponentTooltip(arg0: $Font, arg1: $List_<$FormattedText>, arg2: number, arg3: number, arg4: $ItemStack_): void;
        drawStringWithBackdrop(arg0: $Font, arg1: $Component_, arg2: number, arg3: number, arg4: number, arg5: number): number;
        renderComponentTooltipFromElements(arg0: $Font, arg1: $List_<$Either<$FormattedText, $TooltipComponent>>, arg2: number, arg3: number, arg4: $ItemStack_): void;
        handler$epo000$relics$renderItem(arg0: $LivingEntity, arg1: $Level_, arg2: $ItemStack_, arg3: number, arg4: number, arg5: number, arg6: number, arg7: $CallbackInfo): void;
        handler$epo000$relics$renderItemDecorations(arg0: $Font, arg1: $ItemStack_, arg2: number, arg3: number, arg4: string, arg5: $CallbackInfo): void;
        enableScissor(arg0: number, arg1: number, arg2: number, arg3: number): void;
        disableScissor(): void;
        blitTiledSprite(arg0: $TextureAtlasSprite, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number, arg11: number): void;
        drawWordWrap(arg0: $Font, arg1: $FormattedText, arg2: number, arg3: number, arg4: number, arg5: number): void;
        bufferSource(): $MultiBufferSource$BufferSource;
        /**
         * @deprecated
         */
        drawManaged(arg0: $Runnable_): void;
        fillGradient(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        fillGradient(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        fillGradient(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void;
        renderOutline(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void;
        drawCenteredString(arg0: $Font, arg1: string, arg2: number, arg3: number, arg4: number): void;
        drawCenteredString(arg0: $Font, arg1: $Component_, arg2: number, arg3: number, arg4: number): void;
        drawCenteredString(arg0: $Font, arg1: $FormattedCharSequence_, arg2: number, arg3: number, arg4: number): void;
        renderFakeItem(arg0: $ItemStack_, arg1: number, arg2: number): void;
        renderFakeItem(arg0: $ItemStack_, arg1: number, arg2: number, arg3: number): void;
        fillRenderType(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        renderTooltip(arg0: $Font, arg1: $List_<$FormattedCharSequence_>, arg2: number, arg3: number): void;
        renderTooltip(arg0: $Font, arg1: $ItemStack_, arg2: number, arg3: number): void;
        renderTooltip(arg0: $Font, arg1: $List_<$Component_>, arg2: ($TooltipComponent) | undefined, arg3: $ItemStack_, arg4: number, arg5: number): void;
        renderTooltip(arg0: $Font, arg1: $List_<$Component_>, arg2: ($TooltipComponent) | undefined, arg3: number, arg4: number): void;
        renderTooltip(arg0: $Font, arg1: $List_<$FormattedCharSequence_>, arg2: $ClientTooltipPositioner_, arg3: number, arg4: number): void;
        renderTooltip(arg0: $Font, arg1: $Component_, arg2: number, arg3: number): void;
        yacl$bufferSource(): $MultiBufferSource;
        blit(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite): void;
        blit(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        blit(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number, arg11: number): void;
        blit(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number): void;
        blit(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number, arg7: number, arg8: number, arg9: number): void;
        blit(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        blit(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number): void;
        guiWidth(): number;
        guiHeight(): number;
        drawString(arg0: $Font, arg1: string, arg2: number, arg3: number, arg4: number, arg5: boolean): number;
        drawString(arg0: $Font, arg1: $FormattedCharSequence_, arg2: number, arg3: number, arg4: number, arg5: boolean): number;
        drawString(arg0: $Font, arg1: $Component_, arg2: number, arg3: number, arg4: number): number;
        drawString(arg0: $Font, arg1: $Component_, arg2: number, arg3: number, arg4: number, arg5: boolean): number;
        drawString(arg0: $Font, arg1: string, arg2: number, arg3: number, arg4: number): number;
        drawString(arg0: $Font, arg1: $FormattedCharSequence_, arg2: number, arg3: number, arg4: number): number;
        drawString(arg0: $Font, arg1: $FormattedCharSequence_, arg2: number, arg3: number, arg4: number, arg5: boolean): number;
        drawString(arg0: $Font, arg1: string, arg2: number, arg3: number, arg4: number, arg5: boolean): number;
        pose(): $PoseStack;
        vLine(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number): void;
        vLine(arg0: number, arg1: number, arg2: number, arg3: number): void;
        hLine(arg0: number, arg1: number, arg2: number, arg3: number): void;
        hLine(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number): void;
        blitSprite(arg0: $TextureAtlasSprite, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        blitSprite(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        blitSprite(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number): void;
        blitSprite(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        blitSprite(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number): void;
        innerBlit(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        innerBlit(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number, arg11: number, arg12: number, arg13: number): void;
        renderItem(arg0: $ItemStack_, arg1: number, arg2: number, arg3: number): void;
        renderItem(arg0: $LivingEntity, arg1: $ItemStack_, arg2: number, arg3: number, arg4: number): void;
        renderItem(arg0: $ItemStack_, arg1: number, arg2: number, arg3: number, arg4: number): void;
        renderItem(arg0: $ItemStack_, arg1: number, arg2: number): void;
        drawScrollingString(arg0: $Font, arg1: $Component_, arg2: number, arg3: number, arg4: number, arg5: number): number;
        getColorFromFormattingCharacter(arg0: string, arg1: boolean): number;
        blitWithBorder(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number, arg11: number, arg12: number): void;
        blitWithBorder(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        blitInscribed(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: boolean, arg8: boolean): void;
        blitInscribed(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        libgui$getVertexConsumers(): $MultiBufferSource$BufferSource;
        getBufferSource_FancyMenu(): $MultiBufferSource$BufferSource;
        setTooltipStack(arg0: $ItemStack_): void;
        getTooltipStack(): $ItemStack;
        static MIN_GUI_Z: number;
        static MAX_GUI_Z: number;
        constructor(arg0: $Minecraft, arg1: $MultiBufferSource$BufferSource);
        get bufferSource_FancyMenu(): $MultiBufferSource$BufferSource;
    }
    export class $LayeredDraw {
        add(arg0: $LayeredDraw, arg1: $BooleanSupplier_): $LayeredDraw;
        add(arg0: $LayeredDraw$Layer_): $LayeredDraw;
        render(arg0: $GuiGraphics, arg1: $DeltaTracker): void;
        static Z_SEPARATION: number;
        constructor();
    }
    export class $MapRenderer$MapInstance implements $AutoCloseable {
        close(): void;
        draw(arg0: $PoseStack, arg1: $MultiBufferSource_, arg2: boolean, arg3: number): void;
        forceUpload(): void;
        replaceMapData(arg0: $MapItemSavedData): void;
        wrapOperation$bna000$supplementaries$IFupdateColoredTexture(arg0: $NativeImage, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: boolean, arg9: boolean, arg10: $Operation_<any>): void;
        wrapOperation$cap000$supplementaries$supp$updateColoredTexture(arg0: $MapRenderer$MapInstance, arg1: $Operation_<any>): $DynamicTexture;
        wrapOperation$jde000$moonlight$forceMipMap(arg0: $DynamicTexture, arg1: $Operation_<any>): void;
        this$0: $MapRenderer;
        constructor(arg0: $MapRenderer, arg1: number, arg2: $MapItemSavedData);
    }
    export class $MapRenderer implements $AutoCloseable, $IMapRenderer {
        update(arg0: $MapId_, arg1: $MapItemSavedData): void;
        close(): void;
        render(arg0: $PoseStack, arg1: $MultiBufferSource_, arg2: $MapId_, arg3: $MapItemSavedData, arg4: boolean, arg5: number): void;
        immediatelyFast$getAtlasMapping(mapId: number): number;
        immediatelyFast$getMapAtlasTexture(id: number): $MapAtlasTexture;
        resetData(): void;
        decorationTextures: $MapDecorationTextureManager;
        textureManager: $TextureManager;
        constructor(arg0: $TextureManager, arg1: $MapDecorationTextureManager);
    }
    export class $ComponentPath$Leaf extends $Record implements $ComponentPath {
        component(): $GuiEventListener;
        applyFocus(arg0: boolean): void;
        constructor(arg0: $GuiEventListener);
    }
    /**
     * Values that may be interpreted as {@link $ComponentPath$Leaf}.
     */
    export type $ComponentPath$Leaf_ = { component?: $GuiEventListener,  } | [component?: $GuiEventListener, ];
    export class $Gui$1DisplayEntry extends $Record {
    }
    /**
     * Values that may be interpreted as {@link $Gui$1DisplayEntry}.
     */
    export type $Gui$1DisplayEntry_ = { scoreWidth?: number, score?: $Component_, name?: $Component_,  } | [scoreWidth?: number, score?: $Component_, name?: $Component_, ];
    export class $Font implements $IFontExtension, $IAntiquable, $FontAccess, $FontAccessor, $JadeFont {
        split(arg0: $FormattedText, arg1: number): $List<$FormattedCharSequence>;
        self(): $Font;
        width(arg0: string): number;
        width(arg0: $FormattedCharSequence_): number;
        width(arg0: $FormattedText): number;
        renderText(arg0: string, arg1: number, arg2: number, arg3: number, arg4: boolean, arg5: $Matrix4f, arg6: $MultiBufferSource_, arg7: $Font$DisplayMode_, arg8: number, arg9: number): number;
        plainSubstrByWidth(arg0: string, arg1: number): string;
        plainSubstrByWidth(arg0: string, arg1: number, arg2: boolean): string;
        wordWrapHeight(arg0: string, arg1: number): number;
        wordWrapHeight(arg0: $FormattedText, arg1: number): number;
        jade$setGlint(arg0: number, arg1: number): void;
        substrByWidth(arg0: $FormattedText, arg1: number): $FormattedText;
        drawInBatch8xOutline(arg0: $FormattedCharSequence_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $Matrix4f, arg6: $MultiBufferSource_, arg7: number): void;
        bidirectionalShaping(arg0: string): string;
        supplementaries$isAntique(): boolean;
        supplementaries$setAntique(arg0: boolean): void;
        bits_n_bobs$getFontSet(arg0: $ResourceLocation_): $FontSet;
        jade$setGlintStrength(arg0: number, arg1: number): void;
        renderChar(arg0: $BakedGlyph, arg1: boolean, arg2: boolean, arg3: number, arg4: number, arg5: number, arg6: $Matrix4f, arg7: $VertexConsumer, arg8: number, arg9: number, arg10: number, arg11: number, arg12: number): void;
        getFontSet(arg0: $ResourceLocation_): $FontSet;
        getSplitter(): $StringSplitter;
        isBidirectional(): boolean;
        drawInBatch(arg0: $Component_, arg1: number, arg2: number, arg3: number, arg4: boolean, arg5: $Matrix4f, arg6: $MultiBufferSource_, arg7: $Font$DisplayMode_, arg8: number, arg9: number): number;
        drawInBatch(arg0: $FormattedCharSequence_, arg1: number, arg2: number, arg3: number, arg4: boolean, arg5: $Matrix4f, arg6: $MultiBufferSource_, arg7: $Font$DisplayMode_, arg8: number, arg9: number): number;
        drawInBatch(arg0: string, arg1: number, arg2: number, arg3: number, arg4: boolean, arg5: $Matrix4f, arg6: $MultiBufferSource_, arg7: $Font$DisplayMode_, arg8: number, arg9: number): number;
        drawInBatch(arg0: string, arg1: number, arg2: number, arg3: number, arg4: boolean, arg5: $Matrix4f, arg6: $MultiBufferSource_, arg7: $Font$DisplayMode_, arg8: number, arg9: number, arg10: boolean): number;
        ellipsize(arg0: $FormattedText, arg1: number): $FormattedText;
        create$getFonts(): $Function<$ResourceLocation, $FontSet>;
        random: $RandomSource;
        filterFishyGlyphs: boolean;
        fonts: $Function<$ResourceLocation, $FontSet>;
        static ALPHA_CUTOFF: number;
        lineHeight: number;
        splitter: $StringSplitter;
        constructor(arg0: $Function_<$ResourceLocation, $FontSet>, arg1: boolean);
        get bidirectional(): boolean;
    }
    export class $Gui$HeartType extends $Enum<$Gui$HeartType> implements $IExtensibleEnum {
        static values(): $Gui$HeartType[];
        static valueOf(arg0: string): $Gui$HeartType;
        static getExtensionInfo(): $ExtensionInfo;
        getSprite(arg0: boolean, arg1: boolean, arg2: boolean): $ResourceLocation;
        static forPlayer(arg0: $Player): $Gui$HeartType;
        static ABSORBING: $Gui$HeartType;
        static CONTAINER: $Gui$HeartType;
        static WITHERED: $Gui$HeartType;
        static POISIONED: $Gui$HeartType;
        static FROZEN: $Gui$HeartType;
        static NORMAL: $Gui$HeartType;
        static get extensionInfo(): $ExtensionInfo;
    }
    /**
     * Values that may be interpreted as {@link $Gui$HeartType}.
     */
    export type $Gui$HeartType_ = "container" | "normal" | "poisioned" | "withered" | "absorbing" | "frozen" | "bountiful_fares_restoration";
    export class $Font$DisplayMode extends $Enum<$Font$DisplayMode> {
        static values(): $Font$DisplayMode[];
        static valueOf(arg0: string): $Font$DisplayMode;
        static POLYGON_OFFSET: $Font$DisplayMode;
        static SEE_THROUGH: $Font$DisplayMode;
        static NORMAL: $Font$DisplayMode;
    }
    /**
     * Values that may be interpreted as {@link $Font$DisplayMode}.
     */
    export type $Font$DisplayMode_ = "normal" | "see_through" | "polygon_offset";
    export class $GuiGraphics$ScissorStack {
        push(arg0: $ScreenRectangle_): $ScreenRectangle;
        pop(): $ScreenRectangle;
        containsPoint(arg0: number, arg1: number): boolean;
        constructor();
    }
    export class $Gui implements $GuiAccessor, $IMixinGui {
        clear(): void;
        setTimes(arg0: number, arg1: number, arg2: number): void;
        clearCache(): void;
        render(arg0: $GuiGraphics, arg1: $DeltaTracker): void;
        tick(arg0: boolean): void;
        getGuiTicks(): number;
        setChatDisabledByPlayerShown(arg0: boolean): void;
        isShowingChatDisabledByPlayer(): boolean;
        setNowPlaying(arg0: $Component_): void;
        getTabList(): $PlayerTabOverlay;
        setOverlayMessage(arg0: $Component_, arg1: boolean): void;
        getDebugOverlay(): $DebugScreenOverlay;
        getSpectatorGui(): $SpectatorGui;
        onDisconnected(): void;
        getBossOverlay(): $BossHealthOverlay;
        getFont(): $Font;
        setTitle(arg0: $Component_): void;
        renderSavingIndicator(arg0: $GuiGraphics, arg1: $DeltaTracker): void;
        resetTitleTimes(): void;
        setSubtitle(arg0: $Component_): void;
        getChat(): $ChatComponent;
        handler$kfk000$axiom$renderSelectedItemName(guiGraphics: $GuiGraphics, adapter_injected_1: number, ci: $CallbackInfo): void;
        modify$gdl000$spyglass_improvements$setTexture(resourceLocation: $ResourceLocation_): $ResourceLocation;
        constant$jej000$apotheosis$apoth_extendTime(arg0: number): number;
        handler$jhi000$irons_spellbooks$disableXpBar(arg0: $CallbackInfoReturnable<any>): void;
        handler$kfk018$axiom$tick(ci: $CallbackInfo): void;
        getPlayerVehicleWithHealth(): $LivingEntity;
        getVehicleMaxHearts(arg0: $LivingEntity): number;
        wrapWithCondition$gdl000$spyglass_improvements$DoNotRenderIfNoneOverlay(instance: $Gui, guiGraphics: $GuiGraphics, f: number): boolean;
        handler$kfk000$axiom$render(guiGraphics: $GuiGraphics, deltaTracker: $DeltaTracker, ci: $CallbackInfo): void;
        handler$kfk000$axiom$canRenderCrosshairForSpectator(hitResult: $HitResult, cir: $CallbackInfoReturnable<any>): void;
        handler$gdl000$spyglass_improvements$renderCrosshair(guiGraphics: $GuiGraphics, deltaTracker: $DeltaTracker, ci: $CallbackInfo): void;
        wrapMethod$bde000$iris$handleHudHidingScreens(arg0: $GuiGraphics, arg1: $DeltaTracker, arg2: $Operation_<any>): void;
        handler$jph00a$betterf3$init(info: $CallbackInfo): void;
        wrapWithCondition$kfk000$axiom$blitSelectedHotbar(instance: $GuiGraphics, resourceLocation: $ResourceLocation_, i: number, j: number, k: number, l: number): boolean;
        getLayerCount(): number;
        initModdedOverlays(): void;
        renderSelectedItemName(arg0: $GuiGraphics, arg1: number): void;
        handler$kfk001$axiom$renderCrosshair(guiGraphics: $GuiGraphics, deltaTracker: $DeltaTracker, ci: $CallbackInfo): void;
        handler$kfk000$axiom$renderHotbar(guiGraphics: $GuiGraphics, deltaTracker: $DeltaTracker, ci: $CallbackInfo): void;
        get_title_FancyMenu(): $Component;
        get_subtitle_FancyMenu(): $Component;
        create$getToolHighlightTimer(): number;
        get_overlayMessageString_FancyMenu(): $Component;
        get_overlayMessageTime_FancyMenu(): number;
        get_toolHighlightTimer_FancyMenu(): number;
        create$renderTextureOverlay(arg0: $GuiGraphics, arg1: $ResourceLocation_, arg2: number): void;
        create$getSubtitleOverlay(): $SubtitleOverlay;
        minecraft: $Minecraft;
        overlayMessageString: $Component;
        static SPYGLASS_SCOPE_LOCATION: $ResourceLocation;
        vignetteBrightness: number;
        rightHeight: number;
        displayHealth: number;
        leftHeight: number;
        constructor(arg0: $Minecraft);
        get guiTicks(): number;
        set chatDisabledByPlayerShown(value: boolean);
        get showingChatDisabledByPlayer(): boolean;
        set nowPlaying(value: $Component_);
        get tabList(): $PlayerTabOverlay;
        get debugOverlay(): $DebugScreenOverlay;
        get spectatorGui(): $SpectatorGui;
        get bossOverlay(): $BossHealthOverlay;
        get font(): $Font;
        set title(value: $Component_);
        set subtitle(value: $Component_);
        get chat(): $ChatComponent;
        get playerVehicleWithHealth(): $LivingEntity;
        get layerCount(): number;
        get _title_FancyMenu(): $Component;
        get _subtitle_FancyMenu(): $Component;
        get _overlayMessageString_FancyMenu(): $Component;
        get _overlayMessageTime_FancyMenu(): number;
        get _toolHighlightTimer_FancyMenu(): number;
    }
    export class $GuiSpriteManager extends $TextureAtlasHolder {
        getSpriteScaling(arg0: $TextureAtlasSprite): $GuiSpriteScaling;
        textureAtlas: $TextureAtlas;
        constructor(arg0: $TextureManager);
    }
    export class $ComponentPath$Path extends $Record implements $ComponentPath {
        component(): $ContainerEventHandler;
        childPath(): $ComponentPath;
        applyFocus(arg0: boolean): void;
        constructor(arg0: $ContainerEventHandler, arg1: $ComponentPath);
    }
    /**
     * Values that may be interpreted as {@link $ComponentPath$Path}.
     */
    export type $ComponentPath$Path_ = { childPath?: $ComponentPath, component?: $ContainerEventHandler,  } | [childPath?: $ComponentPath, component?: $ContainerEventHandler, ];
    export class $LayeredDraw$Layer {
    }
    export interface $LayeredDraw$Layer {
        render(arg0: $GuiGraphics, arg1: $DeltaTracker): void;
    }
    /**
     * Values that may be interpreted as {@link $LayeredDraw$Layer}.
     */
    export type $LayeredDraw$Layer_ = ((arg0: $GuiGraphics, arg1: $DeltaTracker) => void);
    export class $ComponentPath {
        static path(arg0: $ContainerEventHandler, arg1: $ComponentPath): $ComponentPath;
        static path(arg0: $GuiEventListener, ...arg1: $ContainerEventHandler[]): $ComponentPath;
        static leaf(arg0: $GuiEventListener): $ComponentPath;
    }
    export interface $ComponentPath {
        component(): $GuiEventListener;
        applyFocus(arg0: boolean): void;
    }
}
