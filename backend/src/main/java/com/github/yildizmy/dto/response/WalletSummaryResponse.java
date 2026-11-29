package com.github.yildizmy.dto.response;

import java.math.BigDecimal;

/**
 * Summary DTO for a wallet — includes balance and transaction count.
 * Added by: Pranav
 */
public record WalletSummaryResponse(
        Long walletId,
        String walletName,
        String iban,
        BigDecimal balance,
        int totalTransactions,
        String currency
) {}
