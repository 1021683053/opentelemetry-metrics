import { Aggregator } from '../aggregator';
import { Attributes as Attributes_2 } from '@opentelemetry/api';
import { InstrumentationScope } from '@opentelemetry/core';
import { IResource } from '@opentelemetry/resources';
import { MetricOptions as MetricOptions_2 } from '@opentelemetry/api';
import { OTLPMetricExporter } from './platform';

/**
 * An Aggregator accumulation state.
 */
declare interface Accumulation {
    setStartTime(startTime: HrTime): void;
    record(value: number): void;
}

/**
 * Configures how measurements are combined into metrics for views.
 *
 * Aggregation provides a set of built-in aggregations via static methods.
 */
declare abstract class Aggregation {
    abstract createAggregator(instrument: InstrumentDescriptor): Aggregator<Maybe<Accumulation>>;
    static Drop(): Aggregation;
    static Sum(): Aggregation;
    static LastValue(): Aggregation;
    static Histogram(): Aggregation;
    static ExponentialHistogram(): Aggregation;
    static Default(): Aggregation;
}

/**
 * Aggregation selector based on metric instrument types.
 */
declare type AggregationSelector = (instrumentType: InstrumentType) => Aggregation;

/**
 * AggregationTemporality indicates the way additive quantities are expressed.
 */
declare enum AggregationTemporality {
    DELTA = 0,
    CUMULATIVE = 1
}

/**
 * Aggregation temporality selector based on metric instrument types.
 */
declare type AggregationTemporalitySelector = (instrumentType: InstrumentType) => AggregationTemporality;

/**
 * Attributes is a map from string to attribute values.
 *
 * Note: only the own enumerable keys are counted as valid attribute keys.
 */
declare interface Attributes {
    [attributeKey: string]: AttributeValue | undefined;
}

declare type Attributes_3 = Exclude<Parameters<Counter['add']>['1'], undefined>;

/**
 * The {@link AttributesProcessor} is responsible for customizing which
 * attribute(s) are to be reported as metrics dimension(s) and adding
 * additional dimension(s) from the {@link Context}.
 */
declare abstract class AttributesProcessor {
    /**
     * Process the metric instrument attributes.
     *
     * @param incoming The metric instrument attributes.
     * @param context The active context when the instrument is synchronous.
     * `undefined` otherwise.
     */
    abstract process(incoming: MetricAttributes, context?: Context): MetricAttributes;
    static Noop(): NoopAttributesProcessor;
}

/**
 * Attribute values may be any non-nullish primitive value except an object.
 *
 * null or undefined attribute values are invalid and will result in undefined behavior.
 */
declare type AttributeValue = string | number | boolean | Array<null | undefined | string> | Array<null | undefined | number> | Array<null | undefined | boolean>;

/**
 * Basic metric data fields.
 */
declare interface BaseMetricData {
    readonly descriptor: MetricDescriptor;
    readonly aggregationTemporality: AggregationTemporality;
    /**
     * DataPointType of the metric instrument.
     */
    readonly dataPointType: DataPointType;
}

/**
 * The observable callback for a batch of Observable instruments.
 */
declare type BatchObservableCallback<AttributesTypes extends MetricAttributes = MetricAttributes> = (observableResult: BatchObservableResult<AttributesTypes>) => void | Promise<void>;

/**
 * Interface that is being used in batch observable callback function.
 */
declare interface BatchObservableResult<AttributesTypes extends MetricAttributes = MetricAttributes> {
    /**
     * Observe a measurement of the value associated with the given attributes.
     *
     * @param metric The observable metric to be observed.
     * @param value The value to be observed.
     * @param attributes The attributes associated with the value. If more than
     * one values associated with the same attributes values, SDK may pick the
     * last one or simply drop the entire observable result.
     */
    observe(this: BatchObservableResult<AttributesTypes>, metric: Observable<AttributesTypes>, value: number, attributes?: AttributesTypes): void;
}

/**
 * Cardinality Limit selector based on metric instrument types.
 */
declare type CardinalitySelector = (instrumentType: InstrumentType) => number;

declare type CollectionOptions = CommonReaderOptions;

/**
 * Represents the collection result of the metrics. If there are any
 * non-critical errors in the collection, like throwing in a single observable
 * callback, these errors are aggregated in the {@link CollectionResult.errors}
 * array and other successfully collected metrics are returned.
 */
declare interface CollectionResult {
    /**
     * Collected metrics.
     */
    resourceMetrics: ResourceMetrics;
    /**
     * Arbitrary JavaScript exception values.
     */
    errors: unknown[];
}

declare type CommonReaderOptions = {
    timeoutMillis?: number;
};

declare interface Context {
    /**
     * Get a value from the context.
     *
     * @param key key which identifies a context value
     */
    getValue(key: symbol): unknown;
    /**
     * Create a new context which inherits from this context and has
     * the given key set to the given value.
     *
     * @param key context key for which to set the value
     * @param value value to set for the given key
     */
    setValue(key: symbol, value: unknown): Context;
    /**
     * Return a new context which inherits from this context but does
     * not contain a value for the given key.
     *
     * @param key context key for which to clear a value
     */
    deleteValue(key: symbol): Context;
}

/**
 * Counter is the most common synchronous instrument. This instrument supports
 * an `Add(increment)` function for reporting a sum, and is restricted to
 * non-negative increments. The default aggregation is Sum, as for any additive
 * instrument.
 *
 * Example uses for Counter:
 * <ol>
 *   <li> count the number of bytes received. </li>
 *   <li> count the number of requests completed. </li>
 *   <li> count the number of accounts created. </li>
 *   <li> count the number of checkpoints run. </li>
 *   <li> count the number of 5xx errors. </li>
 * <ol>
 */
declare interface Counter<AttributesTypes extends MetricAttributes = MetricAttributes> {
    /**
     * Increment value of counter by the input. Inputs must not be negative.
     */
    add(value: number, attributes?: AttributesTypes, context?: Context): void;
}

declare type CreateCounterArgs = Parameters<Meter['createCounter']>;

declare type CreateUpDownCounterArgs = Parameters<Meter['createUpDownCounter']>;

/**
 * Represents an aggregated point data with start time, end time and their
 * associated attributes and points.
 */
declare interface DataPoint<T> {
    /**
     * The start epoch timestamp of the DataPoint, usually the time when
     * the metric was created when the preferred AggregationTemporality is
     * CUMULATIVE, or last collection time otherwise.
     */
    readonly startTime: HrTime;
    /**
     * The end epoch timestamp when data were collected, usually it represents
     * the moment when `MetricReader.collect` was called.
     */
    readonly endTime: HrTime;
    /**
     * The attributes associated with this DataPoint.
     */
    readonly attributes: Attributes;
    /**
     * The value for this DataPoint. The type of the value is indicated by the
     * {@link DataPointType}.
     */
    readonly value: T;
}

/**
 * The aggregated point data type.
 */
declare enum DataPointType {
    /**
     * A histogram data point contains a histogram statistics of collected
     * values with a list of explicit bucket boundaries and statistics such
     * as min, max, count, and sum of all collected values.
     */
    HISTOGRAM = 0,
    /**
     * An exponential histogram data point contains a histogram statistics of
     * collected values where bucket boundaries are automatically calculated
     * using an exponential function, and statistics such as min, max, count,
     * and sum of all collected values.
     */
    EXPONENTIAL_HISTOGRAM = 1,
    /**
     * A gauge metric data point has only a single numeric value.
     */
    GAUGE = 2,
    /**
     * A sum metric data point has a single numeric value and a
     * monotonicity-indicator.
     */
    SUM = 3
}

/** DataPoint value type for ExponentialHistogramAggregation. */
declare interface ExponentialHistogram {
    count: number;
    sum?: number;
    scale: number;
    zeroCount: number;
    positive: {
        offset: number;
        bucketCounts: number[];
    };
    negative: {
        offset: number;
        bucketCounts: number[];
    };
    min?: number;
    max?: number;
}

/**
 * Represents a metric data aggregated by a ExponentialHistogramAggregation.
 */
declare interface ExponentialHistogramMetricData extends BaseMetricData {
    readonly dataPointType: DataPointType.EXPONENTIAL_HISTOGRAM;
    readonly dataPoints: DataPoint<ExponentialHistogram>[];
}

declare type ForceFlushOptions = CommonReaderOptions;

declare interface Gauge<AttributesTypes extends MetricAttributes = MetricAttributes> {
    /**
     * Records a measurement.
     */
    record(value: number, attributes?: AttributesTypes, context?: Context): void;
}

declare interface GaugeMetricData extends BaseMetricData {
    readonly dataPointType: DataPointType.GAUGE;
    readonly dataPoints: DataPoint<number>[];
}

declare interface Histogram<AttributesTypes extends MetricAttributes = MetricAttributes> {
    /**
     * Records a measurement. Value of the measurement must not be negative.
     */
    record(value: number, attributes?: AttributesTypes, context?: Context): void;
}

/** DataPoint value type for HistogramAggregation. */
declare interface Histogram_2 {
    /**
     * Buckets are implemented using two different arrays:
     *  - boundaries: contains every finite bucket boundary, which are inclusive upper bounds
     *  - counts: contains event counts for each bucket
     *
     * Note that we'll always have n+1 buckets, where n is the number of boundaries.
     * This is because we need to count events that are higher than the upper boundary.
     *
     * Example: if we measure the values: [5, 30, 5, 40, 5, 15, 15, 15, 25]
     *  with the boundaries [ 10, 20, 30 ], we will have the following state:
     *
     * buckets: {
     *	boundaries: [10, 20, 30],
     *	counts: [3, 3, 2, 1],
     * }
     */
    buckets: {
        boundaries: number[];
        counts: number[];
    };
    sum?: number;
    count: number;
    min?: number;
    max?: number;
}

/**
 * Represents a metric data aggregated by a HistogramAggregation.
 */
declare interface HistogramMetricData extends BaseMetricData {
    readonly dataPointType: DataPointType.HISTOGRAM;
    readonly dataPoints: DataPoint<Histogram_2>[];
}

/**
 * Defines High-Resolution Time.
 *
 * The first number, HrTime[0], is UNIX Epoch time in seconds since 00:00:00 UTC on 1 January 1970.
 * The second number, HrTime[1], represents the partial second elapsed since Unix Epoch time represented by first number in nanoseconds.
 * For example, 2021-01-01T12:30:10.150Z in UNIX Epoch time in milliseconds is represented as 1609504210150.
 * The first number is calculated by converting and truncating the Epoch time in milliseconds to seconds:
 * HrTime[0] = Math.trunc(1609504210150 / 1000) = 1609504210.
 * The second number is calculated by converting the digits after the decimal point of the subtraction, (1609504210150 / 1000) - HrTime[0], to nanoseconds:
 * HrTime[1] = Number((1609504210.150 - HrTime[0]).toFixed(9)) * 1e9 = 150000000.
 * This is represented in HrTime format as [1609504210, 150000000].
 */
declare type HrTime = [number, number];

/**
 * An internal interface describing the instrument.
 *
 * This is intentionally distinguished from the public MetricDescriptor (a.k.a. InstrumentDescriptor)
 * which may not contains internal fields like metric advice.
 */
declare interface InstrumentDescriptor {
    readonly name: string;
    readonly description: string;
    readonly unit: string;
    readonly type: InstrumentType;
    readonly valueType: ValueType;
    /**
     * @experimental
     *
     * This is intentionally not using the API's type as it's only available from @opentelemetry/api 1.7.0 and up.
     * In SDK 2.0 we'll be able to bump the minimum API version and remove this workaround.
     */
    readonly advice: {
        /**
         * Hint the explicit bucket boundaries for SDK if the metric has been
         * aggregated with a HistogramAggregator.
         */
        explicitBucketBoundaries?: number[];
    };
}

declare class InstrumentSelector {
    private _nameFilter;
    private _type?;
    private _unitFilter;
    constructor(criteria?: InstrumentSelectorCriteria);
    getType(): InstrumentType | undefined;
    getNameFilter(): Predicate;
    getUnitFilter(): Predicate;
}

declare interface InstrumentSelectorCriteria {
    name?: string;
    type?: InstrumentType;
    unit?: string;
}

/**
 * Supported types of metric instruments.
 */
declare enum InstrumentType {
    COUNTER = "COUNTER",
    GAUGE = "GAUGE",
    HISTOGRAM = "HISTOGRAM",
    UP_DOWN_COUNTER = "UP_DOWN_COUNTER",
    OBSERVABLE_COUNTER = "OBSERVABLE_COUNTER",
    OBSERVABLE_GAUGE = "OBSERVABLE_GAUGE",
    OBSERVABLE_UP_DOWN_COUNTER = "OBSERVABLE_UP_DOWN_COUNTER"
}

declare type Maybe<T> = T | undefined;

/**
 * An interface to allow the recording metrics.
 *
 * {@link Metric}s are used for recording pre-defined aggregation (`Counter`),
 * or raw values (`Histogram`) in which the aggregation and attributes
 * for the exported metric are deferred.
 */
declare interface Meter {
    /**
     * Creates and returns a new `Gauge`.
     * @param name the name of the metric.
     * @param [options] the metric options.
     */
    createGauge<AttributesTypes extends MetricAttributes = MetricAttributes>(name: string, options?: MetricOptions): Gauge<AttributesTypes>;
    /**
     * Creates and returns a new `Histogram`.
     * @param name the name of the metric.
     * @param [options] the metric options.
     */
    createHistogram<AttributesTypes extends MetricAttributes = MetricAttributes>(name: string, options?: MetricOptions): Histogram<AttributesTypes>;
    /**
     * Creates a new `Counter` metric. Generally, this kind of metric when the
     * value is a quantity, the sum is of primary interest, and the event count
     * and value distribution are not of primary interest.
     * @param name the name of the metric.
     * @param [options] the metric options.
     */
    createCounter<AttributesTypes extends MetricAttributes = MetricAttributes>(name: string, options?: MetricOptions): Counter<AttributesTypes>;
    /**
     * Creates a new `UpDownCounter` metric. UpDownCounter is a synchronous
     * instrument and very similar to Counter except that Add(increment)
     * supports negative increments. It is generally useful for capturing changes
     * in an amount of resources used, or any quantity that rises and falls
     * during a request.
     * Example uses for UpDownCounter:
     * <ol>
     *   <li> count the number of active requests. </li>
     *   <li> count memory in use by instrumenting new and delete. </li>
     *   <li> count queue size by instrumenting enqueue and dequeue. </li>
     *   <li> count semaphore up and down operations. </li>
     * </ol>
     *
     * @param name the name of the metric.
     * @param [options] the metric options.
     */
    createUpDownCounter<AttributesTypes extends MetricAttributes = MetricAttributes>(name: string, options?: MetricOptions): UpDownCounter<AttributesTypes>;
    /**
     * Creates a new `ObservableGauge` metric.
     *
     * The callback SHOULD be safe to be invoked concurrently.
     *
     * @param name the name of the metric.
     * @param [options] the metric options.
     */
    createObservableGauge<AttributesTypes extends MetricAttributes = MetricAttributes>(name: string, options?: MetricOptions): ObservableGauge<AttributesTypes>;
    /**
     * Creates a new `ObservableCounter` metric.
     *
     * The callback SHOULD be safe to be invoked concurrently.
     *
     * @param name the name of the metric.
     * @param [options] the metric options.
     */
    createObservableCounter<AttributesTypes extends MetricAttributes = MetricAttributes>(name: string, options?: MetricOptions): ObservableCounter<AttributesTypes>;
    /**
     * Creates a new `ObservableUpDownCounter` metric.
     *
     * The callback SHOULD be safe to be invoked concurrently.
     *
     * @param name the name of the metric.
     * @param [options] the metric options.
     */
    createObservableUpDownCounter<AttributesTypes extends MetricAttributes = MetricAttributes>(name: string, options?: MetricOptions): ObservableUpDownCounter<AttributesTypes>;
    /**
     * Sets up a function that will be called whenever a metric collection is
     * initiated.
     *
     * If the function is already in the list of callbacks for this Observable,
     * the function is not added a second time.
     *
     * Only the associated observables can be observed in the callback.
     * Measurements of observables that are not associated observed in the
     * callback are dropped.
     *
     * @param callback the batch observable callback
     * @param observables the observables associated with this batch observable callback
     */
    addBatchObservableCallback<AttributesTypes extends MetricAttributes = MetricAttributes>(callback: BatchObservableCallback<AttributesTypes>, observables: Observable<AttributesTypes>[]): void;
    /**
     * Removes a callback previously registered with {@link Meter.addBatchObservableCallback}.
     *
     * The callback to be removed is identified using a combination of the callback itself,
     * and the set of the observables associated with it.
     *
     * @param callback the batch observable callback
     * @param observables the observables associated with this batch observable callback
     */
    removeBatchObservableCallback<AttributesTypes extends MetricAttributes = MetricAttributes>(callback: BatchObservableCallback<AttributesTypes>, observables: Observable<AttributesTypes>[]): void;
}

/**
 * An interface describes additional metadata of a meter.
 */
declare interface MeterOptions {
    /**
     * The schemaUrl of the meter or instrumentation library
     */
    schemaUrl?: string;
}

/**
 * This class implements the {@link MeterProvider} interface.
 */
declare class MeterProvider implements MeterProvider_2 {
    private _sharedState;
    private _shutdown;
    constructor(options?: MeterProviderOptions);
    /**
     * Get a meter with the configuration of the MeterProvider.
     */
    getMeter(name: string, version?: string, options?: MeterOptions): Meter;
    /**
     * Register a {@link MetricReader} to the meter provider. After the
     * registration, the MetricReader can start metrics collection.
     *
     * <p> NOTE: {@link MetricReader} instances MUST be added before creating any instruments.
     * A {@link MetricReader} instance registered later may receive no or incomplete metric data.
     *
     * @param metricReader the metric reader to be registered.
     *
     * @deprecated This method will be removed in SDK 2.0. Please use
     * {@link MeterProviderOptions.readers} via the {@link MeterProvider} constructor instead
     */
    addMetricReader(metricReader: MetricReader): void;
    /**
     * Shut down the MeterProvider and all registered
     * MetricReaders.
     *
     * Returns a promise which is resolved when all flushes are complete.
     */
    shutdown(options?: ShutdownOptions): Promise<void>;
    /**
     * Notifies all registered MetricReaders to flush any buffered data.
     *
     * Returns a promise which is resolved when all flushes are complete.
     */
    forceFlush(options?: ForceFlushOptions): Promise<void>;
}

/**
 * A registry for creating named {@link Meter}s.
 */
declare interface MeterProvider_2 {
    /**
     * Returns a Meter, creating one if one with the given name, version, and
     * schemaUrl pair is not already created.
     *
     * @param name The name of the meter or instrumentation library.
     * @param version The version of the meter or instrumentation library.
     * @param options The options of the meter or instrumentation library.
     * @returns Meter A Meter with the given name and version
     */
    getMeter(name: string, version?: string, options?: MeterOptions): Meter;
}

/**
 * MeterProviderOptions provides an interface for configuring a MeterProvider.
 */
declare interface MeterProviderOptions {
    /** Resource associated with metric telemetry  */
    resource?: IResource;
    views?: View[];
    readers?: MetricReader[];
    /**
     * Merge resource with {@link Resource.default()}?
     * Default: {@code true}
     */
    mergeResourceWithDefaults?: boolean;
}

declare class MeterSelector {
    private _nameFilter;
    private _versionFilter;
    private _schemaUrlFilter;
    constructor(criteria?: MeterSelectorCriteria);
    getNameFilter(): Predicate;
    /**
     * TODO: semver filter? no spec yet.
     */
    getVersionFilter(): Predicate;
    getSchemaUrlFilter(): Predicate;
}

declare interface MeterSelectorCriteria {
    name?: string;
    version?: string;
    schemaUrl?: string;
}

/**
 * Advisory options influencing aggregation configuration parameters.
 * @experimental
 */
declare interface MetricAdvice {
    /**
     * Hint the explicit bucket boundaries for SDK if the metric is been
     * aggregated with a HistogramAggregator.
     */
    explicitBucketBoundaries?: number[];
}

/**
 * @deprecated please use {@link Attributes}
 */
declare type MetricAttributes = Attributes;

declare interface MetricCollectOptions {
    /**
     * Timeout for the SDK to perform the involved asynchronous callback
     * functions.
     *
     * If the callback functions failed to finish the observation in time,
     * their results are discarded and an error is appended in the
     * {@link CollectionResult.errors}.
     */
    timeoutMillis?: number;
}

/**
 * Represents an aggregated metric data.
 */
declare type MetricData = SumMetricData | GaugeMetricData | HistogramMetricData | ExponentialHistogramMetricData;

declare interface MetricDescriptor {
    readonly name: string;
    readonly description: string;
    readonly unit: string;
    /**
     * @deprecated exporter should avoid depending on the type of the instrument
     * as their resulting aggregator can be re-mapped with views.
     */
    readonly type: InstrumentType;
    readonly valueType: ValueType;
}

/**
 * Options needed for metric creation
 */
declare interface MetricOptions {
    /**
     * The description of the Metric.
     * @default ''
     */
    description?: string;
    /**
     * The unit of the Metric values.
     * @default ''
     */
    unit?: string;
    /**
     * Indicates the type of the recorded value.
     * @default {@link ValueType.DOUBLE}
     */
    valueType?: ValueType;
    /**
     * The advice influencing aggregation configuration parameters.
     * @experimental
     */
    advice?: MetricAdvice;
}

/**
 * This is a public interface that represent an export state of a MetricReader.
 */
declare interface MetricProducer {
    /**
     * Collects the metrics from the SDK. If there are asynchronous Instruments
     * involved, their callback functions will be triggered.
     */
    collect(options?: MetricCollectOptions): Promise<CollectionResult>;
}

/**
 * A registered reader of metrics that, when linked to a {@link MetricProducer}, offers global
 * control over metrics.
 */
declare abstract class MetricReader {
    private _shutdown;
    private _metricProducers;
    private _sdkMetricProducer?;
    private readonly _aggregationTemporalitySelector;
    private readonly _aggregationSelector;
    private readonly _cardinalitySelector?;
    constructor(options?: MetricReaderOptions);
    /* Excluded from this release type: setMetricProducer */
    /**
     * Select the {@link Aggregation} for the given {@link InstrumentType} for this
     * reader.
     */
    selectAggregation(instrumentType: InstrumentType): Aggregation;
    /**
     * Select the {@link AggregationTemporality} for the given
     * {@link InstrumentType} for this reader.
     */
    selectAggregationTemporality(instrumentType: InstrumentType): AggregationTemporality;
    /**
     * Select the cardinality limit for the given {@link InstrumentType} for this
     * reader.
     */
    selectCardinalityLimit(instrumentType: InstrumentType): number;
    /**
     * Handle once the SDK has initialized this {@link MetricReader}
     * Overriding this method is optional.
     */
    protected onInitialized(): void;
    /**
     * Handle a shutdown signal by the SDK.
     *
     * <p> For push exporters, this should shut down any intervals and close any open connections.
     * @protected
     */
    protected abstract onShutdown(): Promise<void>;
    /**
     * Handle a force flush signal by the SDK.
     *
     * <p> In all scenarios metrics should be collected via {@link collect()}.
     * <p> For push exporters, this should collect and report metrics.
     * @protected
     */
    protected abstract onForceFlush(): Promise<void>;
    /**
     * Collect all metrics from the associated {@link MetricProducer}
     */
    collect(options?: CollectionOptions): Promise<CollectionResult>;
    /**
     * Shuts down the metric reader, the promise will reject after the optional timeout or resolve after completion.
     *
     * <p> NOTE: this operation will continue even after the promise rejects due to a timeout.
     * @param options options with timeout.
     */
    shutdown(options?: ShutdownOptions): Promise<void>;
    /**
     * Flushes metrics read by this reader, the promise will reject after the optional timeout or resolve after completion.
     *
     * <p> NOTE: this operation will continue even after the promise rejects due to a timeout.
     * @param options options with timeout.
     */
    forceFlush(options?: ForceFlushOptions): Promise<void>;
}

declare interface MetricReaderOptions {
    /**
     * Aggregation selector based on metric instrument types. If no views are
     * configured for a metric instrument, a per-metric-reader aggregation is
     * selected with this selector.
     */
    aggregationSelector?: AggregationSelector;
    /**
     * Aggregation temporality selector based on metric instrument types. If
     * not configured, cumulative is used for all instruments.
     */
    aggregationTemporalitySelector?: AggregationTemporalitySelector;
    /**
     * Cardinality selector based on metric instrument types. If not configured,
     * a default value is used.
     */
    cardinalitySelector?: CardinalitySelector;
    /**
     * **Note, this option is experimental**. Additional MetricProducers to use as a source of
     * aggregated metric data in addition to the SDK's metric data. The resource returned by
     * these MetricProducers is ignored; the SDK's resource will be used instead.
     * @experimental
     */
    metricProducers?: MetricProducer[];
}

declare class Metrics {
    provider: MeterProvider;
    meter: Meter;
    attributes: Attributes_3;
    constructor(options?: MetricsOptions);
    setAttributes: (attributes: Attributes_3) => void;
    createCounter: (...args: CreateCounterArgs) => {
        add: (value: number, attributes?: Attributes_3) => void;
    };
    createUpDownCounter: (...args: CreateUpDownCounterArgs) => {
        add: (value: number, attributes?: Attributes_3) => void;
    };
    force: () => void;
}

export declare const metrics: {
    readonly _metrics_: Metrics;
    start: (options: MetricsOptions) => void;
    setAttributes: (attributes: Attributes_3) => void;
    createCounter: (name: string, options?: MetricOptions_2 | undefined) => {
        add: (value: number, attributes?: Attributes_3) => void;
    };
    createUpDownCounter: (name: string, options?: MetricOptions_2 | undefined) => {
        add: (value: number, attributes?: Attributes_3) => void;
    };
    force: () => void;
};

declare type MetricsOptions = {
    meterName?: string;
    exportIntervalMillis?: number;
} & OTLPExporterNodeConfigBase;

declare class NoopAttributesProcessor extends AttributesProcessor {
    process(incoming: MetricAttributes, _context?: Context): Attributes_2;
}

declare interface Observable<AttributesTypes extends MetricAttributes = MetricAttributes> {
    /**
     * Sets up a function that will be called whenever a metric collection is initiated.
     *
     * If the function is already in the list of callbacks for this Observable, the function is not added a second time.
     */
    addCallback(callback: ObservableCallback<AttributesTypes>): void;
    /**
     * Removes a callback previously registered with {@link Observable.addCallback}.
     */
    removeCallback(callback: ObservableCallback<AttributesTypes>): void;
}

/**
 * The observable callback for Observable instruments.
 */
declare type ObservableCallback<AttributesTypes extends MetricAttributes = MetricAttributes> = (observableResult: ObservableResult<AttributesTypes>) => void | Promise<void>;

declare type ObservableCounter<AttributesTypes extends MetricAttributes = MetricAttributes> = Observable<AttributesTypes>;

declare type ObservableGauge<AttributesTypes extends MetricAttributes = MetricAttributes> = Observable<AttributesTypes>;

/**
 * Interface that is being used in callback function for Observable Metric.
 */
declare interface ObservableResult<AttributesTypes extends MetricAttributes = MetricAttributes> {
    /**
     * Observe a measurement of the value associated with the given attributes.
     *
     * @param value The value to be observed.
     * @param attributes The attributes associated with the value. If more than
     * one values associated with the same attributes values, SDK may pick the
     * last one or simply drop the entire observable result.
     */
    observe(this: ObservableResult<AttributesTypes>, value: number, attributes?: AttributesTypes): void;
}

declare type ObservableUpDownCounter<AttributesTypes extends MetricAttributes = MetricAttributes> = Observable<AttributesTypes>;

declare type OTLPExporterNodeConfigBase = ConstructorParameters<typeof OTLPMetricExporter>[0];

declare interface Predicate {
    match(str: string): boolean;
}

declare interface ResourceMetrics {
    resource: IResource;
    scopeMetrics: ScopeMetrics[];
}

declare interface ScopeMetrics {
    scope: InstrumentationScope;
    metrics: MetricData[];
}

declare type ShutdownOptions = CommonReaderOptions;

/**
 * Represents a metric data aggregated by either a LastValueAggregation or
 * SumAggregation.
 */
declare interface SumMetricData extends BaseMetricData {
    readonly dataPointType: DataPointType.SUM;
    readonly dataPoints: DataPoint<number>[];
    readonly isMonotonic: boolean;
}

declare interface UpDownCounter<AttributesTypes extends MetricAttributes = MetricAttributes> {
    /**
     * Increment value of counter by the input. Inputs may be negative.
     */
    add(value: number, attributes?: AttributesTypes, context?: Context): void;
}

/** The Type of value. It describes how the data is reported. */
declare enum ValueType {
    INT = 0,
    DOUBLE = 1
}

/**
 * Can be passed to a {@link MeterProvider} to select instruments and alter their metric stream.
 */
declare class View {
    readonly name?: string;
    readonly description?: string;
    readonly aggregation: Aggregation;
    readonly attributesProcessor: AttributesProcessor;
    readonly instrumentSelector: InstrumentSelector;
    readonly meterSelector: MeterSelector;
    readonly aggregationCardinalityLimit?: number;
    /**
     * Create a new {@link View} instance.
     *
     * Parameters can be categorized as two types:
     *  Instrument selection criteria: Used to describe the instrument(s) this view will be applied to.
     *  Will be treated as additive (the Instrument has to meet all the provided criteria to be selected).
     *
     *  Metric stream altering: Alter the metric stream of instruments selected by instrument selection criteria.
     *
     * @param viewOptions {@link ViewOptions} for altering the metric stream and instrument selection.
     * @param viewOptions.name
     * Alters the metric stream:
     *  This will be used as the name of the metrics stream.
     *  If not provided, the original Instrument name will be used.
     * @param viewOptions.description
     * Alters the metric stream:
     *  This will be used as the description of the metrics stream.
     *  If not provided, the original Instrument description will be used by default.
     * @param viewOptions.attributeKeys
     * Alters the metric stream:
     *  If provided, the attributes that are not in the list will be ignored.
     *  If not provided, all attribute keys will be used by default.
     * @param viewOptions.aggregationCardinalityLimit
     * Alters the metric stream:
     *  Sets a limit on the number of unique attribute combinations (cardinality) that can be aggregated.
     *  If not provided, the default limit of 2000 will be used.
     * @param viewOptions.aggregation
     * Alters the metric stream:
     *  Alters the {@link Aggregation} of the metric stream.
     * @param viewOptions.instrumentName
     * Instrument selection criteria:
     *  Original name of the Instrument(s) with wildcard support.
     * @param viewOptions.instrumentType
     * Instrument selection criteria:
     *  The original type of the Instrument(s).
     * @param viewOptions.instrumentUnit
     * Instrument selection criteria:
     *  The unit of the Instrument(s).
     * @param viewOptions.meterName
     * Instrument selection criteria:
     *  The name of the Meter. No wildcard support, name must match the meter exactly.
     * @param viewOptions.meterVersion
     * Instrument selection criteria:
     *  The version of the Meter. No wildcard support, version must match exactly.
     * @param viewOptions.meterSchemaUrl
     * Instrument selection criteria:
     *  The schema URL of the Meter. No wildcard support, schema URL must match exactly.
     *
     * @example
     * // Create a view that changes the Instrument 'my.instrument' to use to an
     * // ExplicitBucketHistogramAggregation with the boundaries [20, 30, 40]
     * new View({
     *   aggregation: new ExplicitBucketHistogramAggregation([20, 30, 40]),
     *   instrumentName: 'my.instrument'
     * })
     */
    constructor(viewOptions: ViewOptions);
}

declare type ViewOptions = {
    /**
     *  Alters the metric stream:
     *  This will be used as the name of the metrics stream.
     *  If not provided, the original Instrument name will be used.
     */
    name?: string;
    /**
     * Alters the metric stream:
     * This will be used as the description of the metrics stream.
     * If not provided, the original Instrument description will be used by default.
     *
     * @example <caption>changes the description of all selected instruments to 'sample description'</caption>
     * description: 'sample description'
     */
    description?: string;
    /**
     * Alters the metric stream:
     * If provided, the attributes that are not in the list will be ignored.
     * If not provided, all attribute keys will be used by default.
     *
     * @example <caption>drops all attributes with top-level keys except for 'myAttr' and 'myOtherAttr'</caption>
     * attributeKeys: ['myAttr', 'myOtherAttr']
     * @example <caption>drops all attributes</caption>
     * attributeKeys: []
     */
    attributeKeys?: string[];
    /**
     * Alters the metric stream:
     * Alters the {@link Aggregation} of the metric stream.
     *
     * @example <caption>changes the aggregation of the selected instrument(s) to ExplicitBucketHistogramAggregation</caption>
     * aggregation: new ExplicitBucketHistogramAggregation([1, 10, 100])
     * @example <caption>changes the aggregation of the selected instrument(s) to LastValueAggregation</caption>
     * aggregation: new LastValueAggregation()
     */
    aggregation?: Aggregation;
    /**
     * Alters the metric stream:
     * Sets a limit on the number of unique attribute combinations (cardinality) that can be aggregated.
     * If not provided, the default limit will be used.
     *
     * @example <caption>sets the cardinality limit to 1000</caption>
     * aggregationCardinalityLimit: 1000
     */
    aggregationCardinalityLimit?: number;
    /**
     * Instrument selection criteria:
     * The original type of the Instrument(s).
     *
     * @example <caption>selects all counters</caption>
     * instrumentType: InstrumentType.COUNTER
     * @example <caption>selects all histograms</caption>
     * instrumentType: InstrumentType.HISTOGRAM
     */
    instrumentType?: InstrumentType;
    /**
     * Instrument selection criteria:
     * Original name of the Instrument(s) with wildcard support.
     *
     * @example <caption>select all instruments</caption>
     * instrumentName: '*'
     * @example <caption>select all instruments starting with 'my.instruments.'</caption>
     * instrumentName: 'my.instruments.*'
     * @example <caption>select all instruments named 'my.instrument.requests' exactly</caption>
     * instrumentName: 'my.instruments.requests'
     */
    instrumentName?: string;
    /**
     * Instrument selection criteria:
     * The unit of the Instrument(s).
     *
     * @example <caption>select all instruments with unit 'ms'</caption>
     * instrumentUnit: 'ms'
     */
    instrumentUnit?: string;
    /**
     * Instrument selection criteria:
     * The name of the Meter. No wildcard support, name must match the meter exactly.
     *
     * @example <caption>select all meters named 'example.component.app' exactly</caption>
     * meterName: 'example.component.app'
     */
    meterName?: string;
    /**
     * Instrument selection criteria:
     * The version of the Meter. No wildcard support, version must match exactly.
     *
     * @example
     * meterVersion: '1.0.1'
     */
    meterVersion?: string;
    /**
     * Instrument selection criteria:
     * The schema URL of the Meter. No wildcard support, schema URL must match exactly.
     *
     * @example <caption>Select all meters with schema URL 'https://example.com/schema' exactly.</caption>
     * meterSchemaUrl: 'https://example.com/schema'
     */
    meterSchemaUrl?: string;
};

export { }
