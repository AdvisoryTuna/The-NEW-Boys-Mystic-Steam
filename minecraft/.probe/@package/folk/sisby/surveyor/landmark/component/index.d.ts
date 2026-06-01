import { $Function_, $BiFunction_, $Function, $UnaryOperator_ } from "@package/java/util/function";
import { $Codec_, $Codec } from "@package/com/mojang/serialization";
import { $Component } from "@package/net/minecraft/network/chat";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Set } from "@package/java/util";
import { $Object, $Record } from "@package/java/lang";

declare module "@package/folk/sisby/surveyor/landmark/component" {
    export class $LandmarkComponentHolder {
    }
    export interface $LandmarkComponentHolder {
        remove<T>(type: $LandmarkComponentType_<T>): T;
        get<T>(type: $LandmarkComponentType_<T>): T;
        apply<T>(type: $LandmarkComponentType_<T>, defaultValue: T, applier: $UnaryOperator_<T>): T;
        apply<T, U>(type: $LandmarkComponentType_<T>, defaultValue: T, change: U, applier: $BiFunction_<T, U, T>): T;
        contains(type: $LandmarkComponentType_<never>): boolean;
        set<T>(type: $LandmarkComponentType_<T>, value: T): T;
        getOrDefault<T>(type: $LandmarkComponentType_<T>, fallback: T): T;
        components(): $LandmarkComponentMap;
        getView<T>(type: $LandmarkComponentType_<T>): $Component;
    }
    /**
     * Values that may be interpreted as {@link $LandmarkComponentHolder}.
     */
    export type $LandmarkComponentHolder_ = (() => $LandmarkComponentMap);
    export class $LandmarkComponentMap {
        remove<T>(type: $LandmarkComponentType_<T>): T;
        size(): number;
        get<T>(type: $LandmarkComponentType_<T>): T;
        static builder(): $LandmarkComponentMap$Builder;
        contains(type: $LandmarkComponentType_<never>): boolean;
        set<T>(type: $LandmarkComponentType_<T>, value: T): T;
        keySet(): $Set<$LandmarkComponentType<never>>;
        getOrDefault<T>(type: $LandmarkComponentType_<T>, fallback: T): T;
        static CODEC: $Codec<$LandmarkComponentMap>;
    }
    export class $LandmarkComponentMap$Builder {
        put<T>(type: $LandmarkComponentType_<T>, value: $Object): void;
        add<T>(type: $LandmarkComponentType_<T>, value: T): $LandmarkComponentMap$Builder;
        build(): $LandmarkComponentMap;
        constructor();
    }
    export class $LandmarkComponentType<T> extends $Record {
        static register(type: $LandmarkComponentType_<never>): void;
        id(): $ResourceLocation;
        static keySet(): $Set<$ResourceLocation>;
        static getType(id: $ResourceLocation_): $LandmarkComponentType<never>;
        static containsType(id: $ResourceLocation_): boolean;
        codec(): $Codec<T>;
        viewer(): $Function<T, $Component>;
        static CODEC: $Codec<$LandmarkComponentType<never>>;
        constructor(id: $ResourceLocation_, codec: $Codec_<T>, viewer: $Function_<T, $Component>);
    }
    /**
     * Values that may be interpreted as {@link $LandmarkComponentType}.
     */
    export type $LandmarkComponentType_<T> = { codec?: $Codec_<any>, viewer?: $Function_<any, $Component>, id?: $ResourceLocation_,  } | [codec?: $Codec_<any>, viewer?: $Function_<any, $Component>, id?: $ResourceLocation_, ];
}
