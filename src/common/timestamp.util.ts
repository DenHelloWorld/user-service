export function toTimestamp(date: Date): Date {
  const millis = date.getTime();
  // NestJS's gRPC transport serializes via @grpc/proto-loader's dynamic codec, which expects
  // { seconds, nanos } for a Timestamp field at runtime, not a real Date instance.
  return {
    seconds: Math.floor(millis / 1000),
    nanos: (millis % 1000) * 1e6,
  } as unknown as Date;
}
