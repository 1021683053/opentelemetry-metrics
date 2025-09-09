import { Counter } from '@opentelemetry/api';
import { Meter } from '@opentelemetry/api';
import { MeterProvider } from '@opentelemetry/sdk-metrics';
import { MetricOptions } from '@opentelemetry/api';
import { OTLPMetricExporter } from '@opentelemetry/exporter-metrics-otlp-http';

declare type Attributes = Exclude<Parameters<Counter['add']>['1'], undefined>;

declare type CreateCounterArgs = Parameters<Meter['createCounter']>;

declare type CreateUpDownCounterArgs = Parameters<Meter['createUpDownCounter']>;

declare class Metrics {
    provider: MeterProvider;
    meter: Meter;
    attributes: Attributes;
    constructor(options?: MetricsOptions);
    setAttributes: (attributes: Attributes) => void;
    createCounter: (...args: CreateCounterArgs) => {
        add: (value: number, attributes?: Attributes) => void;
    };
    createUpDownCounter: (...args: CreateUpDownCounterArgs) => {
        add: (value: number, attributes?: Attributes) => void;
    };
    force: () => void;
}

export declare const metrics: {
    readonly _metrics_: Metrics;
    start: (options: MetricsOptions) => void;
    setAttributes: (attributes: Attributes) => void;
    createCounter: (name: string, options?: MetricOptions | undefined) => {
        add: (value: number, attributes?: Attributes) => void;
    };
    createUpDownCounter: (name: string, options?: MetricOptions | undefined) => {
        add: (value: number, attributes?: Attributes) => void;
    };
    force: () => void;
};

declare type MetricsOptions = {
    meterName?: string;
    exportIntervalMillis?: number;
} & OTLPExporterNodeConfigBase;

declare type OTLPExporterNodeConfigBase = ConstructorParameters<typeof OTLPMetricExporter>[0];

export { }
