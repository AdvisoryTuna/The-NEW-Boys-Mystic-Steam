import { $JsonElement_, $JsonDeserializationContext_, $JsonObject_, $JsonDeserializer } from "@package/com/google/gson";
import { $Predicate, $Function_ } from "@package/java/util/function";
import { $KeyValueConditionAccessor, $AndConditionAccessor, $MultiPartAccessor, $SelectorAccessor, $OrConditionAccessor } from "@package/fuzs/diagonalblocks/mixin/client/accessor";
import { $BlockModelDefinition$Context, $MultiVariant } from "@package/net/minecraft/client/renderer/block/model";
import { $StateDefinition, $BlockState_, $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $Type } from "@package/java/lang/reflect";
import { $Material, $UnbakedModel, $ModelState, $BakedModel, $ModelBaker } from "@package/net/minecraft/client/resources/model";
import { $TextureAtlasSprite } from "@package/net/minecraft/client/renderer/texture";
import { $Block_, $Block } from "@package/net/minecraft/world/level/block";
import { $Iterable_, $Iterable } from "@package/java/lang";
import { $List, $Set, $List_, $Collection } from "@package/java/util";

declare module "@package/net/minecraft/client/renderer/block/model/multipart" {
    export class $Selector$Deserializer implements $JsonDeserializer<$Selector> {
        static getCondition(arg0: $JsonObject_): $Condition;
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $Selector;
        constructor();
    }
    export class $MultiPart implements $UnbakedModel, $MultiPartAccessor {
        getSelectors(): $List<$Selector>;
        bake(arg0: $ModelBaker, arg1: $Function_<$Material, $TextureAtlasSprite>, arg2: $ModelState): $BakedModel;
        getDependencies(): $Collection<$ResourceLocation>;
        resolveParents(arg0: $Function_<$ResourceLocation, $UnbakedModel>): void;
        getMultiVariants(): $Set<$MultiVariant>;
        diagonalfences$getDefinition(): $StateDefinition<$Block, $BlockState>;
        definition: $StateDefinition<$Block, $BlockState>;
        constructor(arg0: $StateDefinition<$Block_, $BlockState_>, arg1: $List_<$Selector>);
        get selectors(): $List<$Selector>;
        get dependencies(): $Collection<$ResourceLocation>;
        get multiVariants(): $Set<$MultiVariant>;
    }
    export class $MultiPart$Deserializer implements $JsonDeserializer<$MultiPart> {
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $MultiPart;
        constructor(arg0: $BlockModelDefinition$Context);
    }
    export class $Condition {
        static TRUE: $Condition;
        static FALSE: $Condition;
    }
    export interface $Condition {
        getPredicate(arg0: $StateDefinition<$Block_, $BlockState_>): $Predicate<$BlockState>;
    }
    /**
     * Values that may be interpreted as {@link $Condition}.
     */
    export type $Condition_ = ((arg0: $StateDefinition<$Block, $BlockState>) => $Predicate<$BlockState>);
    export class $KeyValueCondition implements $Condition, $KeyValueConditionAccessor {
        getPredicate(arg0: $StateDefinition<any, any>): $Predicate<any>;
        diagonalfences$getValue(): string;
        diagonalfences$getKey(): string;
        constructor(arg0: string, arg1: string);
    }
    export class $AndCondition implements $Condition, $AndConditionAccessor {
        getPredicate(arg0: $StateDefinition<any, any>): $Predicate<any>;
        diagonalfences$getConditions(): $Iterable<$Condition>;
        static TOKEN: string;
        constructor(arg0: $Iterable_<$Condition>);
    }
    export class $Selector implements $SelectorAccessor {
        getVariant(): $MultiVariant;
        getPredicate(arg0: $StateDefinition<$Block_, $BlockState_>): $Predicate<$BlockState>;
        diagonalfences$getCondition(): $Condition;
        constructor(arg0: $Condition_, arg1: $MultiVariant);
        get variant(): $MultiVariant;
    }
    export class $OrCondition implements $Condition, $OrConditionAccessor {
        getPredicate(arg0: $StateDefinition<any, any>): $Predicate<any>;
        diagonalfences$getConditions(): $Iterable<$Condition>;
        static TOKEN: string;
        constructor(arg0: $Iterable_<$Condition>);
    }
}
