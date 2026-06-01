import { $Function_, $Function } from "@package/java/util/function";
import { $Logger } from "@package/org/slf4j";
import { $CSolver$SolverBackend_ } from "@package/org/patryk3211/powergrid/config";
import { $IMNA, $IMatrixAccess, $IAdmittanceAdder_, $ISolverHook, $IMultiHooks } from "@package/org/patryk3211/powergrid/electricity/sim/solver";
import { $IStamped } from "@package/org/patryk3211/powergrid/electricity/sim/calculation";
import { $Collection_, $List, $Collection, $Set } from "@package/java/util";
import { $INetworkElement, $IElectricNode, $INode } from "@package/org/patryk3211/powergrid/electricity/sim/node";
export * as node from "@package/org/patryk3211/powergrid/electricity/sim/node";
export * as solver from "@package/org/patryk3211/powergrid/electricity/sim/solver";
export * as calculation from "@package/org/patryk3211/powergrid/electricity/sim/calculation";

declare module "@package/org/patryk3211/powergrid/electricity/sim" {
    export class $ElectricWire extends $AbstractElectricWire {
        setResistance(resistance: number): void;
        getResistance(): number;
        constructor(resistance: number, node1: $IElectricNode, node2: $IElectricNode);
    }
    export class $ElectricalNetwork implements $IStamped {
        size(): number;
        clear(): void;
        getValue(node: $INode): number;
        isEmpty(): boolean;
        merge(other: $ElectricalNetwork): void;
        setValue(node: $INode, value: number): void;
        prepare(multiTicks: number): void;
        removeNode(node: $INode): void;
        cleanup(): void;
        isDirty(): boolean;
        getDeltaTime(): number;
        isLeaf(node: $IElectricNode): boolean;
        getStamp(): number;
        getNodes(): $List<$INode>;
        addNode(node: $INode): void;
        setPrecision(absoluteCriterion: number, relativeCriterion: number, minimumPrecision: number, searchAlpha: number): void;
        setDirty(): void;
        addNodes(...nodes: $INode[]): void;
        calculate(multiTicks: number): void;
        convergenceProblems(residual: number, ResidualVector: $IMatrixAccess): void;
        findProblematicNodes(residual: $IMatrixAccess, threshold: number): $List<$INode>;
        alterConductanceMatrix(row: number, column: number, change: number): void;
        addSegment(elements: $Collection_<$INetworkElement>): void;
        hasHooks(): boolean;
        addWire(wire: $AbstractElectricWire): void;
        warmUp(ticks: number): void;
        removeWire(wire: $AbstractElectricWire): void;
        removeLeaf(node: $IElectricNode): void;
        getLeafs(): $Collection<$IElectricNode>;
        singleTick(): void;
        swapNodes(node1: $INode, node2: $INode): void;
        makeLeaf(node: $IElectricNode, tracked: $IElectricNode): void;
        fromElements(elements: $Collection_<$INetworkElement>): void;
        switchBackend(backend: $CSolver$SolverBackend_): void;
        updateResistance(wire: $AbstractElectricWire, oldResistance: number): void;
        isConverged(): boolean;
        updateConductance(wire: $AbstractElectricWire, change: number): void;
        getMultiTick(): number;
        maxIterations: $Function<boolean, number>;
        bjtSmoothAlpha: number;
        diodeSmoothAlpha: number;
        triodeLimAnode: number;
        countUpdates: boolean;
        innerHooks: $Set<$ISolverHook>;
        static LOGGER: $Logger;
        triodeLimGrid: number;
        triodeLimCathode: number;
        static G_MIN: number;
        constructor(addGMin: boolean);
        constructor(addGMin: boolean, mna: $Function_<$ElectricalNetwork, $IMNA>);
        get empty(): boolean;
        get deltaTime(): number;
        get stamp(): number;
        get nodes(): $List<$INode>;
        get leafs(): $Collection<$IElectricNode>;
        get converged(): boolean;
        get multiTick(): number;
    }
    export class $SwitchedWire extends $ElectricWire {
        getState(): boolean;
        setState(state: boolean): void;
        constructor(resistance: number, node1: $IElectricNode, node2: $IElectricNode);
        constructor(resistance: number, node1: $IElectricNode, node2: $IElectricNode, initialState: boolean);
    }
    export class $AbstractElectricWire implements $INetworkElement, $IMultiHooks {
        remove(): void;
        current(): number;
        prepare(multiTicks: number): void;
        power(): number;
        stamp(admittance: $IAdmittanceAdder_, change: number): void;
        setNetwork(network: $ElectricalNetwork): void;
        getNetwork(): $ElectricalNetwork;
        potentialDifference(): number;
        getNode1(): $IElectricNode;
        flipNodes(): void;
        setNode1(node1: $IElectricNode): void;
        static softDelta(dX: number, a: number): number;
        setNode2(node2: $IElectricNode): void;
        getNode2(): $IElectricNode;
        affectedNodes(): $List<$INode>;
        coupledNodes(): $Collection<$IElectricNode>;
        postMicroTick(): void;
        conductance(): number;
        isConverged(): boolean;
        internalPower(): number;
        valueChange(x: number, x0: number, ticks: number): void;
        getStamp(): number;
        isSource(): boolean;
        constructor(node1: $IElectricNode, node2: $IElectricNode);
        get converged(): boolean;
        get source(): boolean;
    }
}
