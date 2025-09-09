import { type Meter, type Counter } from '@opentelemetry/api'
import { OTLPMetricExporter } from '@opentelemetry/exporter-metrics-otlp-http'
import { MeterProvider, PeriodicExportingMetricReader } from '@opentelemetry/sdk-metrics'
import { formatDate } from './utils'

type Attributes = Exclude<Parameters<Counter['add']>['1'], undefined>
type OTLPExporterNodeConfigBase = ConstructorParameters<typeof OTLPMetricExporter>[0]
type CreateCounterArgs = Parameters<Meter['createCounter']>
type CreateUpDownCounterArgs = Parameters<Meter['createUpDownCounter']>

type MetricsOptions = {
  meterName?: string
  exportIntervalMillis?: number
} & OTLPExporterNodeConfigBase

class Metrics {
  public provider: MeterProvider

  public meter: Meter

  public attributes: Attributes = {}

  constructor(options: MetricsOptions = {}) {
    const { meterName, exportIntervalMillis, ...exporterConfig } = options
    const exporter = new OTLPMetricExporter({
      headers: {
        credentials: 'same-origin',
      },
      ...exporterConfig,
    })
    this.provider = new MeterProvider({
      readers: [
        new PeriodicExportingMetricReader({
          exporter,
          exportIntervalMillis: exportIntervalMillis || 60000,
        }),
      ],
    })
    this.meter = this.provider.getMeter(meterName || 'web-metrics')
  }

  public setAttributes = (attributes: Attributes) => {
    Object.assign(this.attributes, attributes)
  }

  public createCounter = (...args: CreateCounterArgs) => {
    const counter = this.meter.createCounter(...args)
    return {
      add: (value: number, attributes?: Attributes) => {
        counter.add(value, { date: formatDate(new Date(), 'YYYY-MM-DD'), ...this.attributes, ...attributes })
      },
    }
  }

  public createUpDownCounter = (...args: CreateUpDownCounterArgs) => {
    const counter = this.meter.createUpDownCounter(...args)
    return {
      add: (value: number, attributes?: Attributes) => {
        counter.add(value, { date: formatDate(new Date(), 'YYYY-MM-DD'), ...this.attributes, ...attributes })
      },
    }
  }

  public force = () => {
    this.provider.forceFlush()
  }
}

let _metrics_: Metrics

const metrics = {
  get _metrics_() {
    return _metrics_
  },
  start: (options: MetricsOptions) => {
    if (_metrics_) return
    _metrics_ = new Metrics(options)
  },
  setAttributes: (attributes: Attributes) => {
    _metrics_.setAttributes(attributes)
  },
  createCounter: (...args: CreateCounterArgs) => {
    return _metrics_.createCounter(...args)
  },
  createUpDownCounter: (...args: CreateUpDownCounterArgs) => {
    return _metrics_.createUpDownCounter(...args)
  },
  force: () => {
    // _metrics_.force()
  },
}

export { metrics }
