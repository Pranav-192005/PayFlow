package com.github.yildizmy.dto.response;

import java.math.BigDecimal;

/**
 * Response DTO carrying aggregated transaction statistics for a user.
 * Added by: Pranav
 */
public record TransactionStatsResponse(
        Long userId,
        long totalTransactions,
        BigDecimal totalAmountSent,
        BigDecimal totalAmountReceived,
        BigDecimal netBalance
) {}
