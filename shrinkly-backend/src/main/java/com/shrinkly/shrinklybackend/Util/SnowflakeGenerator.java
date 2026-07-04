package com.shrinkly.shrinklybackend.Util;

import org.springframework.stereotype.Component;

@Component
public class SnowflakeGenerator {

    private long sequence = 0;
    private long lastTimestamp = -1;

    public synchronized long nextId() {

        long timestamp = System.currentTimeMillis();

        long sequenceBits = 12L;
        if (timestamp == lastTimestamp) {
            long maxSequence = ~(-1L << sequenceBits);
            sequence = (sequence + 1) & maxSequence;

            if (sequence == 0) {
                while (timestamp <= lastTimestamp) {
                    timestamp = System.currentTimeMillis();
                }
            }
        } else {
            sequence = 0;
        }

        lastTimestamp = timestamp;

        long workerId = 1;
        long datacenterId = 1;
        long workerBits = 5L;
        long datacenterShift = sequenceBits + workerBits;
        long datacenterBits = 5L;
        long timestampShift = sequenceBits + workerBits + datacenterBits;
        long epoch = 1704067200000L;
        return ((timestamp - epoch) << timestampShift)
                | (datacenterId << datacenterShift)
                | (workerId << sequenceBits)
                | sequence;
    }
}
