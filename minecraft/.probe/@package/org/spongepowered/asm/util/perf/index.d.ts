import { $Collection } from "@package/java/util";
import { $PrettyPrinter } from "@package/org/spongepowered/asm/util";

declare module "@package/org/spongepowered/asm/util/perf" {
    export class $Profiler {
        reset(): void;
        get(arg0: string): $Profiler$Section;
        begin(arg0: string): $Profiler$Section;
        begin(arg0: number, arg1: string): $Profiler$Section;
        begin(...arg0: string[]): $Profiler$Section;
        begin(arg0: number, ...arg1: string[]): $Profiler$Section;
        mark(arg0: string): void;
        static getProfiler(arg0: string): $Profiler;
        getSections(): $Collection<$Profiler$Section>;
        printSummary(): void;
        static printAuditSummary(): void;
        static getProfilers(): $Collection<$Profiler>;
        static setActive(arg0: boolean): void;
        printer(arg0: boolean, arg1: boolean): $PrettyPrinter;
        static ROOT: number;
        static FINE: number;
        constructor(arg0: string);
        get sections(): $Collection<$Profiler$Section>;
        static get profilers(): $Collection<$Profiler>;
        static set active(value: boolean);
    }
    export class $Profiler$Section {
        getName(): string;
        end(): $Profiler$Section;
        next(arg0: string): $Profiler$Section;
        getCount(): number;
        getTime(): number;
        getSeconds(): number;
        getTotalSeconds(): number;
        getInfo(): string;
        isRoot(): boolean;
        getBaseName(): string;
        getTotalTime(): number;
        getTotalCount(): number;
        getAverageTime(): number;
        getTimes(): number[];
        setInfo(arg0: string): void;
        isFine(): boolean;
        getTotalAverageTime(): number;
        get name(): string;
        get count(): number;
        get time(): number;
        get seconds(): number;
        get totalSeconds(): number;
        get root(): boolean;
        get baseName(): string;
        get totalTime(): number;
        get totalCount(): number;
        get averageTime(): number;
        get times(): number[];
        get fine(): boolean;
        get totalAverageTime(): number;
    }
}
