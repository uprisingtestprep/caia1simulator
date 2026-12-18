const QUESTIONS = [
  {
    "domain": "alt_environment",
    "question": "Which set of features best separates alternative investments from traditional stocks and bonds in the CAIA framework?",
    "options": {
      "A": "Daily pricing on public exchanges, passive index tracking, and returns that follow a symmetric normal curve",
      "B": "Lower liquidity, heavier reliance on active management, and return distributions that are often non-normal",
      "C": "Government guarantees on principal, fixed coupons, and returns that are almost perfectly predictable",
      "D": "Low management fees, broad retail ownership, and valuation that relies mainly on closing market prices"
    },
    "answer": "B",
    "explanation": "Alternatives are usually less liquid, depend on manager skill, use unique structures, and show skewed or fat-tailed returns. Daily exchange pricing, passive tracking and low fees describe traditional assets.",
    "id": 1
  },
  {
    "domain": "alt_environment",
    "question": "An endowment with a perpetual horizon holds 25% of its assets in private partnerships. Which feature of the endowment most directly supports this allocation?",
    "options": {
      "A": "Its short liability horizon lets it match cash outflows with private fund distributions each quarter",
      "B": "Its exemption from spending needs lets it ignore the cost of unfunded capital commitments to funds",
      "C": "Its tax status lets it avoid reporting returns that rely on appraisal-based valuations of holdings",
      "D": "Its long time horizon and modest near-term cash needs let it earn an illiquidity premium"
    },
    "answer": "D",
    "explanation": "A perpetual horizon and small, predictable spending draws allow an endowment to hold illiquid assets and collect the premium for bearing illiquidity. Endowments still spend annually and must manage unfunded commitments.",
    "id": 2
  },
  {
    "domain": "alt_environment",
    "question": "A sovereign wealth fund is described as having a very long investment horizon and no near-term claims from beneficiaries. Compared with a corporate defined benefit plan, which conclusion follows?",
    "options": {
      "A": "It can tolerate more illiquidity and so can hold a larger share of private alternatives",
      "B": "It faces tighter liquidity needs and so should hold a larger share of listed securities",
      "C": "It carries explicit pension liabilities and so should hold a larger share of long bonds",
      "D": "It reports to regulators monthly and so should hold a larger share of daily-dealing funds"
    },
    "answer": "A",
    "explanation": "Without near-term liabilities, a sovereign fund does not need to sell assets on short notice, so it can hold illiquid private assets. A pension plan has benefit payments and funded-status constraints that limit that freedom.",
    "id": 3
  },
  {
    "domain": "alt_environment",
    "question": "A single-family office wants to invest alongside a private equity sponsor on one deal without paying the fund's full fee load. What is this arrangement called?",
    "options": {
      "A": "A co-investment, usually offered at reduced or no management fee and carry",
      "B": "A feeder investment, which pools the office's capital into a second layer of the sponsor's main fund",
      "C": "A side pocket, which isolates illiquid positions from the other investors in an open-end fund",
      "D": "A secondary sale, which transfers an existing limited partner stake to a new investor at a discount"
    },
    "answer": "A",
    "explanation": "Co-investment lets a limited partner invest directly in a single deal beside the fund, typically with lower or no fees. Side pockets and secondaries are different tools, and a feeder adds another fee layer.",
    "id": 4
  },
  {
    "domain": "alt_environment",
    "question": "In a typical private partnership, which statement about liability is correct?",
    "options": {
      "A": "Limited partners can lose at most their commitment, while the general partner faces unlimited liability",
      "B": "Limited partners share unlimited liability with the general partner for debts incurred by the fund manager",
      "C": "The general partner risks its capital commitment, while limited partners guarantee the fund's borrowing",
      "D": "Both partner classes carry equal liability for fund losses in proportion to their share of carried interest"
    },
    "answer": "A",
    "explanation": "Limited partners are passive and risk their capital commitment only. The general partner controls the fund and is liable for its obligations, which is why it often sits inside an LLC.",
    "id": 5
  },
  {
    "domain": "alt_environment",
    "question": "A U.S. tax-exempt pension plan wants exposure to a leveraged hedge fund but wishes to avoid unrelated business taxable income. Which structure is commonly used?",
    "options": {
      "A": "An onshore limited partnership feeder that passes taxable income straight through to each investor",
      "B": "A direct separately managed account holding the leveraged positions in the plan's own name",
      "C": "A domestic mutual fund wrapper that distributes realized gains as ordinary income each year",
      "D": "An offshore corporate feeder that blocks the flow-through of leveraged income"
    },
    "answer": "D",
    "explanation": "A corporate blocker, often an offshore feeder, converts flow-through income into dividends so tax-exempt investors avoid unrelated business income. A pass-through partnership would deliver the taxable income directly.",
    "id": 6
  },
  {
    "domain": "alt_environment",
    "question": "In a master-feeder hedge fund structure, what is the role of the master fund?",
    "options": {
      "A": "It serves each investor with a separate portfolio so that every feeder holds a distinct set of positions",
      "B": "It holds the portfolio and trades, while feeders pool different investor types and send capital to it",
      "C": "It acts as the fund's administrator and calculates the net asset value for each individual feeder account",
      "D": "It guarantees redemptions to the feeders by holding cash equal to the full value of their balances"
    },
    "answer": "B",
    "explanation": "The master fund centralizes the investment portfolio. Feeders, such as an onshore partnership and an offshore corporation, accommodate investors with different tax and regulatory profiles while the manager runs one portfolio.",
    "id": 7
  },
  {
    "domain": "alt_environment",
    "question": "A limited partner commits $50 million to a buyout fund that charges a 1.5% annual management fee on committed capital during the investment period. What is the yearly fee attributable to this investor?",
    "options": {
      "A": "$0.375 million",
      "B": "$1.00 million",
      "C": "$0.75 million",
      "D": "$0.15 million"
    },
    "answer": "C",
    "explanation": "Fee equals 1.5% times the $50 million commitment, which is $0.75 million, whether or not the capital has been called. The other values apply the rate to a different base or use a different rate.",
    "id": 8
  },
  {
    "domain": "alt_environment",
    "question": "A hedge fund starts the year at $100 million, earns a 20% gross return, and charges a 2% management fee on beginning assets plus a 20% incentive fee on profit after the management fee, with no hurdle. What is the investor's net return?",
    "options": {
      "A": "14.0%",
      "B": "16.0%",
      "C": "14.4%",
      "D": "18.0%"
    },
    "answer": "C",
    "explanation": "Management fee is $2 million, profit after it is $18 million, incentive fee is 20% of that or $3.6 million, leaving $14.4 million on $100 million. Charging the incentive on gross profit, or skipping a fee, gives a different answer.",
    "id": 9
  },
  {
    "domain": "alt_environment",
    "question": "A fund with no management fee earns 15% gross in a year. The incentive fee is 20% with an 8% hurdle and the hurdle is HARD (no catch-up). What is the net return to investors?",
    "options": {
      "A": "13.6%",
      "B": "12.0%",
      "C": "13.4%",
      "D": "13.7%"
    },
    "answer": "A",
    "explanation": "With a hard hurdle the fee applies only to return above 8%: 20% times 7% is 1.4%, so net is 13.6%. Applying the fee to the whole 15% is the soft hurdle result of 12.0%, and charging it on the hurdle itself is also wrong.",
    "id": 10
  },
  {
    "domain": "alt_environment",
    "question": "Same fund as a 15% gross return year and a 20% incentive fee, but now the 8% hurdle is SOFT (with full catch-up once the hurdle is cleared). What is the incentive fee as a percent of beginning assets?",
    "options": {
      "A": "1.4%",
      "B": "3.0%",
      "C": "2.2%",
      "D": "1.6%"
    },
    "answer": "B",
    "explanation": "A soft hurdle lets the manager charge the incentive fee on all profit once the hurdle is beaten, so the fee is 20% of 15%, or 3.0%. A hard hurdle would charge only 1.4%.",
    "id": 11
  },
  {
    "domain": "alt_environment",
    "question": "A fund starts at $100, gains 20% in year 1, loses 10% in year 2, and gains 15% in year 3 (ignore fees in years 1 and 2, so the high-water mark is $120). With a 20% incentive fee and a high-water mark, what incentive fee applies in year 3?",
    "options": {
      "A": "$3.24",
      "B": "$0.84",
      "C": "$4.84",
      "D": "$4.20"
    },
    "answer": "B",
    "explanation": "Year 3 ends at $124.20. Only gains above the $120 high-water mark are fee-bearing, so 20% of $4.20 is $0.84. Using the year 2 low or the starting value ignores the mark.",
    "id": 12
  },
  {
    "domain": "alt_environment",
    "question": "What is the main purpose of a clawback provision in a private equity partnership agreement?",
    "options": {
      "A": "To let the general partner reclaim management fees paid to limited partners when fund returns exceed the hurdle",
      "B": "To force limited partners to return distributions whenever the fund's reported net asset value declines in a quarter",
      "C": "To allow the general partner to take back unfunded commitments from investors who miss a capital call deadline",
      "D": "To let limited partners recover carry paid early if later losses leave the general partner over-distributed"
    },
    "answer": "D",
    "explanation": "Deal-by-deal carry can be paid early, and later write-downs may mean the general partner received more than its share of total profit. The clawback returns that excess to limited partners.",
    "id": 13
  },
  {
    "domain": "alt_environment",
    "question": "A one-year private fund invests $100 million and returns $130 million. Terms: 8% preferred return, 100% GP catch-up until the GP holds 20% of total profit, then an 80/20 split. What is the GP's total carried interest?",
    "options": {
      "A": "$4.4 million",
      "B": "$1.6 million",
      "C": "$6.0 million",
      "D": "$5.0 million"
    },
    "answer": "C",
    "explanation": "Total profit is $30 million. Limited partners take the $8 million preference, the GP then takes $2 million of catch-up to reach 20% of $10 million, and the remaining $20 million splits 80/20 giving $4 million more: $6 million, or 20% of all profit.",
    "id": 14
  },
  {
    "domain": "alt_environment",
    "question": "Using the same fund (profit of $30 million, 8% preferred return, 20% carry) but with NO catch-up, how much carried interest does the GP earn?",
    "options": {
      "A": "$4.4 million",
      "B": "$6.0 million",
      "C": "$1.6 million",
      "D": "$2.4 million"
    },
    "answer": "A",
    "explanation": "Without a catch-up, carry applies only to profit above the preference: 20% of ($30 million minus $8 million) equals $4.4 million. The catch-up version pays $6 million because it restores full 20% sharing.",
    "id": 15
  },
  {
    "domain": "alt_environment",
    "question": "A fund of funds invests in hedge funds that each charge 2% management and 20% of profit after that fee. The underlying gross return is 15%. The fund of funds charges 1% of assets plus 10% of its own profit after its management fee. What is the investor's final net return?",
    "options": {
      "A": "10.40%",
      "B": "9.40%",
      "C": "8.36%",
      "D": "8.46%"
    },
    "answer": "D",
    "explanation": "Underlying net is 15% minus 2% minus 20% of 13%, which is 10.4%. After the 1% layer fee the return is 9.4%, and 10% of that is 0.94%, leaving 8.46%. Stacked fees explain why net returns fall well below gross.",
    "id": 16
  },
  {
    "domain": "alt_environment",
    "question": "Reported returns of a real estate fund show first-order autocorrelation of 0.40. The observed return this month is 3.0% and last month's observed return was 2.0%. Using the Geltner unsmoothing formula, what is the estimated true return this month?",
    "options": {
      "A": "1.67%",
      "B": "2.20%",
      "C": "3.67%",
      "D": "2.71%"
    },
    "answer": "C",
    "explanation": "True return equals (3.0 minus 0.40 times 2.0) divided by (1 minus 0.40), which is 2.2 divided by 0.6, or 3.67%. Skipping the correlation factor or the divisor gives other values.",
    "id": 17
  },
  {
    "domain": "alt_environment",
    "question": "Monthly observed volatility of an appraisal-based index is 6.0% and its autocorrelation is 0.50. Using the standard scaling for first-order smoothing, which estimate of true volatility is closest?",
    "options": {
      "A": "3.46%",
      "B": "9.00%",
      "C": "12.00%",
      "D": "10.39%"
    },
    "answer": "D",
    "explanation": "True volatility is roughly observed volatility times the square root of (1+0.5)/(1-0.5), which is 6.0 times 1.732, or 10.39%. The inverted ratio would shrink volatility, but smoothing hides risk rather than adding it.",
    "id": 18
  },
  {
    "domain": "alt_environment",
    "question": "A manager's true monthly volatility is 12%. If reported returns show first-order autocorrelation of 0.50 because of smoothing, what reported volatility would you expect?",
    "options": {
      "A": "6.93%",
      "B": "20.78%",
      "C": "6.00%",
      "D": "8.00%"
    },
    "answer": "A",
    "explanation": "Observed volatility is true volatility divided by the square root of (1+0.5)/(1-0.5), so 12 divided by 1.732 is about 6.93%. Smoothed reporting understates risk, so the reported figure sits below the true one.",
    "id": 19
  },
  {
    "domain": "alt_environment",
    "question": "Which cause is most likely to produce return smoothing in a private real estate index?",
    "options": {
      "A": "Appraisers anchor on prior values and update them slowly as transaction evidence arrives",
      "B": "Daily exchange trading creates frequent price changes that average away short-term noise",
      "C": "Investors redeem units at transaction prices that jump sharply with each new property sale",
      "D": "Fund managers apply leverage that raises volatility above the level of the underlying assets"
    },
    "answer": "A",
    "explanation": "Appraisal-based valuation lags market movements because appraisers rely on past values and comparable sales. This stale pricing dampens reported volatility and creates positive autocorrelation.",
    "id": 20
  },
  {
    "domain": "alt_environment",
    "question": "An analyst computes a Sharpe ratio from smoothed, appraisal-based returns. Relative to the true Sharpe ratio, the computed figure is most likely:",
    "options": {
      "A": "Understated, because measured volatility is biased upward by appraisal noise",
      "B": "Accurate, because smoothing leaves the mean and the standard deviation unchanged",
      "C": "Overstated, because measured volatility is biased downward",
      "D": "Overstated, because measured mean return is biased upward by stale valuations"
    },
    "answer": "C",
    "explanation": "Smoothing leaves average return roughly intact but cuts measured standard deviation, so return per unit of measured risk looks better than it really is.",
    "id": 21
  },
  {
    "domain": "alt_environment",
    "question": "Smoothed returns of a private asset class are used to estimate its correlation with global equities. Which bias should the analyst expect?",
    "options": {
      "A": "Correlation and beta are overstated because delayed prices exaggerate each swing in equity markets",
      "B": "Correlation is unaffected, although beta is overstated because volatility has been compressed",
      "C": "Correlation is understated, although beta is overstated because of the lower measured volatility",
      "D": "Correlation and beta are understated because price changes are delayed and spread over several periods"
    },
    "answer": "D",
    "explanation": "Lagged valuations mean the asset's measured moves do not line up in time with equity moves, which cuts measured correlation and beta, making diversification look better than it is.",
    "id": 22
  },
  {
    "domain": "alt_environment",
    "question": "A private fund is sold only to investors who meet a 'qualified purchaser' test and is not limited to 100 investors. Which U.S. exemption is it most likely using?",
    "options": {
      "A": "Section 3(c)(1) of the Investment Company Act",
      "B": "Regulation S under the Securities Act",
      "C": "Section 3(c)(7) of the Investment Company Act",
      "D": "The registration track for open-end mutual funds"
    },
    "answer": "C",
    "explanation": "Section 3(c)(7) funds sell only to qualified purchasers and face no 100-investor cap. Section 3(c)(1) funds are limited to 100 beneficial owners but can accept accredited investors.",
    "id": 23
  },
  {
    "domain": "alt_environment",
    "question": "A U.S. hedge fund relying on Section 3(c)(1) of the Investment Company Act is subject to which investor limit?",
    "options": {
      "A": "No more than 500 qualified purchasers",
      "B": "No more than 2,000 holders of record",
      "C": "No more than 100 beneficial owners",
      "D": "No more than 35 non-accredited participants"
    },
    "answer": "C",
    "explanation": "Section 3(c)(1) caps the fund at 100 beneficial owners, who are usually accredited investors. The qualified purchaser route under 3(c)(7) has no numerical cap.",
    "id": 24
  },
  {
    "domain": "alt_environment",
    "question": "Why are many alternative strategies packaged in UCITS-compliant vehicles in Europe?",
    "options": {
      "A": "UCITS rules on liquidity, diversification and leverage allow cross-border sale to retail investors",
      "B": "UCITS rules remove limits on leverage and illiquid holdings so managers can pursue unconstrained strategies",
      "C": "UCITS status exempts a fund from custody and valuation rules to lower operating costs",
      "D": "UCITS rules apply to institutional investors and restrict sales to qualified purchasers"
    },
    "answer": "A",
    "explanation": "UCITS funds follow strict rules on diversification, liquidity and leverage, and in return they can be marketed to retail investors across the EU. This is the basis of liquid alternatives.",
    "id": 25
  },
  {
    "domain": "alt_environment",
    "question": "A hedge fund imposes a one-year lockup on new investments. What is the main purpose of this provision?",
    "options": {
      "A": "It guarantees investors a minimum return for the first year in exchange for their agreement to stay",
      "B": "It gives the manager stable capital so illiquid positions need not be sold to fund redemptions",
      "C": "It ensures the fund's net asset value is verified by an independent auditor each month during the year",
      "D": "It lets the manager charge the incentive fee before the end of the year on unrealized gains"
    },
    "answer": "B",
    "explanation": "A lockup prevents early redemptions, so the manager can hold positions with limited liquidity without forced selling. It does not guarantee any return or change valuation procedures.",
    "id": 26
  },
  {
    "domain": "alt_environment",
    "question": "A hedge fund has a 10% investor-level gate and receives redemption requests for 25% of fund assets at quarter-end. What happens under the gate?",
    "options": {
      "A": "Every request is paid in full and the fund suspends new subscriptions until its next audit is completed",
      "B": "Redemptions are capped near 10% of assets and the balance is carried forward to the next dealing date",
      "C": "Redemptions are limited to 10% and the unpaid 15% is cancelled, so investors need to resubmit their orders",
      "D": "Each investor receives 10% of the requested amount and the fund then dissolves at the next quarter-end"
    },
    "answer": "B",
    "explanation": "A gate limits total redemptions at a date to protect remaining investors from a fire sale. Unfilled requests normally roll to the next dealing date rather than being cancelled.",
    "id": 27
  },
  {
    "domain": "alt_environment",
    "question": "Compared with a traditional mutual fund, which feature of a typical hedge fund creates the greatest transparency challenge for investors?",
    "options": {
      "A": "Holdings are priced daily on public exchanges, so investors see them after a long delay",
      "B": "Regulators publish each position immediately, so the manager cannot control what investors see to investors",
      "C": "Net asset value is not computed, so investors cannot compare results across managers in the same strategy",
      "D": "Positions are often withheld to protect strategies, so investors see summary exposures"
    },
    "answer": "D",
    "explanation": "Managers protect their trading ideas, so investors usually receive aggregated exposure reports rather than full holdings. This limits the ability to verify risk independently.",
    "id": 28
  },
  {
    "domain": "alt_environment",
    "question": "A hedge fund database includes only funds that are still reporting at the end of the sample period. Which bias results, and in which direction does it push average returns?",
    "options": {
      "A": "Backfill bias, which understates average return because early losses are deleted",
      "B": "Survivorship bias, which overstates average return because failed funds drop out",
      "C": "Selection bias, which understates average return because weak funds choose to report",
      "D": "Look-ahead bias, which overstates volatility because failed funds are weighted twice"
    },
    "answer": "B",
    "explanation": "Funds that closed after poor results leave the database, so the remaining sample looks better than the whole population. This is survivorship bias and it inflates measured returns.",
    "id": 29
  },
  {
    "domain": "alt_environment",
    "question": "A hedge fund joins a database in 2024 and its good 2021 to 2023 history is added to the database afterwards. This practice most directly creates:",
    "options": {
      "A": "Survivorship bias, which understates reported volatility of the average fund",
      "B": "Stale price bias, which understates reported correlation with equities",
      "C": "Liquidation bias, which understates reported drawdowns of the average fund",
      "D": "Backfill (instant history) bias, which overstates reported performance"
    },
    "answer": "D",
    "explanation": "Managers tend to start reporting after strong results and then add the earlier record. The history shown is therefore better than that of a typical fund starting from zero, so index returns are inflated.",
    "id": 30
  },
  {
    "domain": "alt_environment",
    "question": "An investor evaluates a long-short equity hedge fund against the median return of other long-short equity funds. This benchmark approach is best described as:",
    "options": {
      "A": "An absolute return benchmark, which requires that returns be positive in every year",
      "B": "A peer group benchmark, which compares the manager with similar strategies",
      "C": "A custom replication benchmark, which copies the fund's holdings with exchange-traded products",
      "D": "A market index benchmark, which uses a broad equity index to define the fund's opportunity set"
    },
    "answer": "B",
    "explanation": "A peer group benchmark ranks the manager against funds pursuing a similar strategy. It is subject to the same database biases but captures strategy-specific returns that a broad equity index cannot.",
    "id": 31
  },
  {
    "domain": "alt_environment",
    "question": "Which finding would most clearly be classified as operational (rather than investment) due diligence?",
    "options": {
      "A": "The manager's long-short positions have produced a higher information ratio than the peer median",
      "B": "The fund's net exposure has averaged 35% over the past five years with a low variance",
      "C": "The strategy's capacity is estimated at $2 billion based on the average daily volume of holdings",
      "D": "The administrator and auditor are independent of the manager and a third party holds the cash"
    },
    "answer": "D",
    "explanation": "Operational due diligence examines structure and controls, such as independent service providers, valuation policies and custody. Return quality, exposure and capacity belong to investment due diligence.",
    "id": 32
  },
  {
    "domain": "alt_environment",
    "question": "Which control weakness was most clearly illustrated by the Madoff fraud?",
    "options": {
      "A": "The manager was its own broker and custodian and used a tiny auditor, so assets went unverified",
      "B": "The fund held exchange-traded options that cannot be valued reliably each month, so results were unreliable",
      "C": "The fund imposed gates so long that investors could not exit before the strategy was exposed",
      "D": "The fund relied on third-party administrators who set performance fees above the norms of the industry"
    },
    "answer": "A",
    "explanation": "Self-custody and a small, obscure auditor meant no independent check on existence of assets. Operational due diligence is meant to find precisely this type of gap.",
    "id": 33
  },
  {
    "domain": "alt_environment",
    "question": "A portfolio holds 80% in traditional assets (volatility 10%) and 20% in an alternative (volatility 15%), with correlation 0.20 between them. What is portfolio volatility?",
    "options": {
      "A": "9.09%",
      "B": "11.00%",
      "C": "8.54%",
      "D": "10.59%"
    },
    "answer": "A",
    "explanation": "Variance equals 0.64 times 100 plus 0.04 times 225 plus 2 times 0.8 times 0.2 times 0.2 times 10 times 15, which is 82.6. The square root is about 9.09%, below the 11% weighted average because of imperfect correlation.",
    "id": 34
  },
  {
    "domain": "alt_environment",
    "question": "Which statement best describes why institutions add alternatives to a stock and bond portfolio?",
    "options": {
      "A": "They seek assets whose measured returns are higher than traditional assets in each market condition",
      "B": "They seek holdings that can be sold within one day, so the portfolio keeps its full liquidity",
      "C": "They seek return sources with low correlation to existing holdings, which can raise return per unit of risk",
      "D": "They seek a replacement for risk management, because alternatives remove drawdown risk"
    },
    "answer": "C",
    "explanation": "The main case is diversification: if alternative returns do not move in step with existing assets, the portfolio's risk can fall without giving up expected return. Alternatives are not higher in return in all conditions and carry their own risks.",
    "id": 35
  },
  {
    "domain": "alt_environment",
    "question": "Reported correlation between a private real estate fund and equities is low largely because valuations are appraised. A more cautious allocator should therefore:",
    "options": {
      "A": "Treat the low reported correlation as exact and increase the allocation to the fund",
      "B": "Ignore the fund's returns and base the decision on its management fee level",
      "C": "Adjust the data for smoothing before relying on the low correlation in an allocation decision",
      "D": "Replace the fund's reported returns with equity market returns in the optimization"
    },
    "answer": "C",
    "explanation": "Unsmoothing the series restores a realistic volatility and correlation. Without the adjustment, optimization tends to overallocate to illiquid assets.",
    "id": 36
  },
  {
    "domain": "alt_environment",
    "question": "A manager's mandate states a target of positive return in all market environments rather than outperformance of an index. This is an example of which objective?",
    "options": {
      "A": "Relative return",
      "B": "Absolute return",
      "C": "Benchmark-tracking enhanced indexing",
      "D": "Liability-matching immunization"
    },
    "answer": "B",
    "explanation": "Absolute return mandates aim for positive results regardless of market direction and are judged against cash or zero. Relative return mandates are judged against an index.",
    "id": 37
  },
  {
    "domain": "alt_environment",
    "question": "A consultant distinguishes between 'alternative beta' and 'alpha' in hedge fund returns. Which description is correct?",
    "options": {
      "A": "Alternative beta is return from manager skill, while alpha is the return index funds can replicate",
      "B": "Alternative beta measures sensitivity to the risk-free rate, while alpha measures sensitivity to inflation",
      "C": "Alternative beta is return from systematic, replicable exposures, while alpha is the skill-based remainder",
      "D": "Alternative beta applies to private equity strategies, while alpha applies to listed hedge funds"
    },
    "answer": "C",
    "explanation": "Many hedge fund strategies earn systematic premia such as carry or trend that can be captured by rules. Only the unexplained remainder reflects genuine manager skill and justifies higher fees.",
    "id": 38
  },
  {
    "domain": "alt_environment",
    "question": "An investor commits $40 million to a private fund and 65% has been called, with nothing yet distributed. How much unfunded commitment remains?",
    "options": {
      "A": "$26.0 million",
      "B": "$9.1 million",
      "C": "$14.0 million",
      "D": "$40.0 million"
    },
    "answer": "C",
    "explanation": "Unfunded commitment equals the commitment minus capital called: $40 million times 35%, or $14.0 million. Investors must hold liquidity to meet future calls.",
    "id": 39
  },
  {
    "domain": "alt_environment",
    "question": "A pension plan holds an overcommitment strategy in private equity, committing more than its target allocation. What is the main risk?",
    "options": {
      "A": "Distributions may arrive faster than capital calls, forcing the plan to keep large cash balances",
      "B": "Capital calls may arrive faster than distributions, forcing asset sales or borrowing in a stressed market",
      "C": "Appraisal values will fall to zero until the first capital call so reported returns turn negative",
      "D": "The general partner may reduce management fees on the plan's committed amount to zero"
    },
    "answer": "B",
    "explanation": "Overcommitting relies on early distributions to fund later calls. In a downturn, distributions slow while calls continue, creating a liquidity squeeze.",
    "id": 40
  },
  {
    "domain": "alt_environment",
    "question": "Which statement correctly contrasts the typical fund structures of hedge funds and private equity?",
    "options": {
      "A": "Hedge funds have a fixed ten-year term with capital calls, while private equity funds allow monthly redemptions",
      "B": "Hedge funds are usually open-end with redemptions, while private equity funds are closed-end with a fixed term",
      "C": "Both are open-end and allow redemptions at net asset value on short notice on demand",
      "D": "Hedge funds are closed-end and invest in real assets, while private equity funds hold listed securities"
    },
    "answer": "B",
    "explanation": "Hedge funds usually accept new capital and permit redemptions on set dates. Private equity partnerships raise a fixed pool, call capital as needed, and return it over a finite life.",
    "id": 41
  },
  {
    "domain": "alt_environment",
    "question": "A buyout fund's partnership agreement allows the general partner to take a management fee on committed capital during the investment period and on invested capital afterward. What is the effect of the step-down?",
    "options": {
      "A": "Fees rise after the investment period, which compensates the general partner for harvesting investments",
      "B": "Fees are waived once the first distribution is made, so the general partner earns carry",
      "C": "Fees are reset to the hurdle rate, so that the general partner earns the preferred return",
      "D": "Fees fall as capital is returned, which better aligns the general partner with limited partner outcomes"
    },
    "answer": "D",
    "explanation": "Charging fees on invested rather than committed capital after the investment period cuts the fee base as exits occur. This lowers cost drag in later years.",
    "id": 42
  },
  {
    "domain": "alt_environment",
    "question": "In a fund's incentive fee terms, what is a hurdle rate?",
    "options": {
      "A": "The maximum return the manager is allowed to report before a fee reduction applies",
      "B": "A minimum return that the fund needs to achieve before the manager earns performance fees",
      "C": "The highest net asset value reached in the past, below which no fees are charged",
      "D": "The share of profit that is returned to investors when the fund is wound up"
    },
    "answer": "B",
    "explanation": "A hurdle sets a threshold return the fund must exceed before incentive fees apply. It differs from a high-water mark, which tracks past peak value.",
    "id": 43
  },
  {
    "domain": "alt_environment",
    "question": "From a financial economics view, a fund's incentive fee on positive returns, with no clawback of losses, resembles which position held by the manager?",
    "options": {
      "A": "A put option on the fund's assets, which encourages the manager to lower risk",
      "B": "A forward contract on the fund's assets, which fixes the manager's payoff in advance",
      "C": "A call option on the fund's assets, which can encourage added risk taking",
      "D": "A zero-coupon bond, which delivers a fixed amount at the end of each year"
    },
    "answer": "C",
    "explanation": "The manager shares in gains but not in losses, so the payoff is similar to a call. Volatility raises the value of a call, which may tempt some managers to take more risk.",
    "id": 44
  },
  {
    "domain": "alt_environment",
    "question": "A key person provision in a private fund agreement is designed to protect limited partners if:",
    "options": {
      "A": "The fund's net asset value falls below a stated level, triggering an automatic distribution",
      "B": "The general partner fails to meet the hurdle rate in two consecutive fiscal years",
      "C": "Named senior professionals leave or reduce their time, so new investments can be suspended",
      "D": "A limited partner transfers its interest to another investor without notifying the fund"
    },
    "answer": "C",
    "explanation": "Investors back specific people, so the agreement lets them suspend the investment period or stop new deals if those individuals depart.",
    "id": 45
  },
  {
    "domain": "alt_environment",
    "question": "An investor negotiates a side letter that includes a 'most favoured nation' clause. What does this clause generally provide?",
    "options": {
      "A": "The right to veto each investment made by the general partner with leverage above a stated ratio",
      "B": "The right to withdraw the entire commitment without penalty once the period after the first closing",
      "C": "The right to receive fund profits ahead of other investors in every distribution",
      "D": "The right to elect more favourable terms granted to other investors of equal or smaller commitment size"
    },
    "answer": "D",
    "explanation": "An MFN clause lets an investor opt into better terms, such as lower fees or liquidity rights, offered to others in a comparable or smaller position.",
    "id": 46
  },
  {
    "domain": "alt_environment",
    "question": "Why are many offshore hedge funds domiciled in jurisdictions such as the Cayman Islands?",
    "options": {
      "A": "They allow tax-neutral pooling of non-U.S. and tax-exempt investors with modest regulatory overhead",
      "B": "They remove the need for an audit, administrator or independent valuation of the fund's assets",
      "C": "They guarantee investors the same legal protections as U.S. registered mutual funds",
      "D": "They require the manager to disclose its portfolio positions to the public each quarter"
    },
    "answer": "A",
    "explanation": "Offshore funds generally impose no tax at the fund level, which suits foreign and tax-exempt investors. Funds still use auditors and administrators in practice.",
    "id": 47
  },
  {
    "domain": "alt_environment",
    "question": "A private equity fund agreement requires the general partner to invest 2% of total commitments in the fund itself. The main reason for this is to:",
    "options": {
      "A": "Raise the fund's leverage ratio and so amplify the management fee earned by the general partner",
      "B": "Lower the fund's hurdle rate so that carried interest is paid out in the earliest years of the fund",
      "C": "Align the general partner's interests with those of limited partners through its own capital at risk",
      "D": "Satisfy a regulatory requirement for a minimum number of investors in every private partnership"
    },
    "answer": "C",
    "explanation": "A general partner commitment puts its own capital alongside investors, which reduces the agency problem of managers risking only other people's money.",
    "id": 48
  },
  {
    "domain": "alt_environment",
    "question": "An investor receives quarterly NAV statements for a private asset that are based on the manager's own models. Which risk does this most directly raise?",
    "options": {
      "A": "Valuation risk, because the manager may have an incentive to report conservative or optimistic values",
      "B": "Basis risk, because the fund's price depends on a futures contract that may not converge",
      "C": "Reinvestment risk, because distributions have to be reinvested at the fund's reported yield",
      "D": "Prepayment risk, because investors may redeem units whenever they choose before maturity"
    },
    "answer": "A",
    "explanation": "When the manager sets values, there is potential for bias that affects fees and reported performance. Independent valuation and audit controls help limit this risk.",
    "id": 49
  },
  {
    "domain": "alt_environment",
    "question": "Which pairing of investor type and likely constraint is most accurate?",
    "options": {
      "A": "A university endowment faces dated liabilities that fix its payout schedule and so avoids private markets",
      "B": "A sovereign wealth fund faces daily redemptions from retail investors and so holds cash",
      "C": "A family office faces statutory solvency rules and so holds assets that mature in less than one year",
      "D": "A corporate pension faces funded-status volatility from its liabilities, so liquidity and hedging matter"
    },
    "answer": "D",
    "explanation": "A corporate pension must manage assets against fixed benefit obligations and disclose the funded status, so it balances return seeking with liability hedging and liquidity.",
    "id": 50
  },
  {
    "domain": "alt_environment",
    "question": "A manager invests in an illiquid private credit fund and expects to earn an illiquidity premium. Which description of the premium is most accurate?",
    "options": {
      "A": "Extra expected return that compensates the investor for being unable to sell quickly at fair value",
      "B": "A fee paid by the fund to investors whenever they request redemption outside the dealing dates",
      "C": "A rebate that the general partner pays when the fund fails to meet its stated hurdle rate",
      "D": "The difference between a fund's gross and net returns after the incentive fee is deducted"
    },
    "answer": "A",
    "explanation": "Investors demand a higher expected return for locking up capital and bearing the risk of forced sales. It is not a fee or rebate.",
    "id": 51
  },
  {
    "domain": "alt_environment",
    "question": "Which of the following is an example of an investor-level, rather than fund-level, due diligence concern when choosing an alternatives manager?",
    "options": {
      "A": "Whether the fund's prime broker is also its administrator and its custodian under a single contract",
      "B": "Whether the investor's own governance and staff can monitor the manager and absorb illiquidity",
      "C": "Whether the manager's trade allocation policy treats each of the manager's accounts fairly over time",
      "D": "Whether the offering documents clearly define how hard-to-price assets are valued by the manager"
    },
    "answer": "B",
    "explanation": "Investor-level diligence looks at whether the allocator has the resources, risk budget and liquidity to hold the investment. The other items concern the fund and the manager.",
    "id": 52
  },
  {
    "domain": "alt_environment",
    "question": "An allocator expects an alternative asset to earn 9% with a standard deviation of 12%, while a traditional portfolio earns 7% with a standard deviation of 10%. With a risk-free rate of 3%, which statement is correct?",
    "options": {
      "A": "The alternative has the higher Sharpe ratio, at 0.50 versus 0.40",
      "B": "The traditional portfolio has the higher Sharpe ratio, at 0.40 versus 0.50",
      "C": "Both have the same Sharpe ratio of 0.40",
      "D": "The alternative has the higher Sharpe ratio, at 0.75 versus 0.70"
    },
    "answer": "A",
    "explanation": "Sharpe equals excess return over volatility: (9 minus 3) divided by 12 is 0.50, while (7 minus 3) divided by 10 is 0.40. Forgetting to subtract the risk-free rate gives the wrong figures.",
    "id": 53
  },
  {
    "domain": "alt_environment",
    "question": "Tail risk matters particularly for alternative investments because their returns often show:",
    "options": {
      "A": "Positive skewness and low kurtosis, so extreme losses are rarer than a normal curve implies",
      "B": "Zero skewness and normal kurtosis, so mean and variance describe returns fully",
      "C": "Uniform returns across periods, so extreme losses are ruled out by design",
      "D": "Negative skewness and excess kurtosis, so extreme losses are more likely than a normal curve implies"
    },
    "answer": "D",
    "explanation": "Many strategies, such as short volatility or carry, earn small steady gains with rare large losses, producing negative skew and fat tails that standard deviation understates.",
    "id": 54
  },
  {
    "domain": "alt_environment",
    "question": "A fund of hedge funds typically adds value to an investor who lacks resources by providing:",
    "options": {
      "A": "Access to leading hedge funds at no extra cost compared with direct investment in each underlying fund",
      "B": "Manager selection, diversification and due diligence, at the cost of a second fee layer",
      "C": "Daily liquidity on the underlying positions through exchange-traded vehicles and swaps",
      "D": "Full position transparency, which direct hedge fund investors do not receive from managers"
    },
    "answer": "B",
    "explanation": "Funds of funds offer diversification, selection skill and monitoring, but investors pay fees at both the underlying fund and the fund of funds level.",
    "id": 55
  },
  {
    "domain": "alt_environment",
    "question": "An investor chooses between a 'hard' and 'soft' hurdle. In which respect does a soft hurdle favour the manager?",
    "options": {
      "A": "The performance fee is limited to the excess over the hurdle, so it is smaller",
      "B": "Once the hurdle is cleared, the performance fee applies to total profit, not just the excess",
      "C": "The performance fee is waived for years in which the hurdle is exceeded by a small margin",
      "D": "The hurdle moves upward each year by the amount of fees charged in the prior year"
    },
    "answer": "B",
    "explanation": "With a soft hurdle the threshold only decides whether a fee is charged; after that the fee covers the entire profit. A hard hurdle charges only on the excess.",
    "id": 56
  },
  {
    "domain": "alt_environment",
    "question": "Which factor most directly explains why alternative investments need higher due diligence resources than listed equities?",
    "options": {
      "A": "Higher daily trading volume, which makes the pricing of each position more difficult to verify",
      "B": "Standardized disclosure rules that require identical reporting from every fund",
      "C": "Less public information, bespoke legal terms and valuations that depend on manager estimates",
      "D": "A narrow range of strategies that all produce the same risk exposures"
    },
    "answer": "C",
    "explanation": "Alternatives are opaque, have customized terms and use model-based values, so investors must do more independent checking than with listed securities.",
    "id": 57
  },
  {
    "domain": "alt_environment",
    "question": "A hedge fund holds a few positions that cannot be sold within a reasonable time and places them in a side pocket. How are these positions typically treated?",
    "options": {
      "A": "They are valued at zero until sold, so incoming investors pay a lower subscription price",
      "B": "They are moved to the general partner's own account, so investors keep the liquid assets",
      "C": "They are included in the main portfolio, so every redeeming investor receives a pro rata share in cash",
      "D": "They are segregated, so results go to investors who held at purchase and redemptions wait"
    },
    "answer": "D",
    "explanation": "A side pocket isolates illiquid assets so that redeeming investors do not leave remaining investors with a larger illiquid share, and new investors do not share in old holdings.",
    "id": 58
  },
  {
    "domain": "alt_environment",
    "question": "A $250 million hedge fund earns a 12% gross return. It charges a 1.5% management fee on beginning assets and a 20% incentive fee on profit after the management fee, with no hurdle. What is the net return to investors?",
    "options": {
      "A": "8.10%",
      "B": "9.90%",
      "C": "10.50%",
      "D": "8.40%"
    },
    "answer": "D",
    "explanation": "Management fee is $3.75 million, profit after it is $26.25 million, and the incentive fee is $5.25 million, leaving $21.0 million on $250 million, or 8.40%. Computing the incentive on gross profit gives a lower figure, and omitting it gives a higher one.",
    "id": 59
  },
  {
    "domain": "alt_environment",
    "question": "Why do managers of liquid alternative funds in daily-dealing wrappers usually trade more liquid instruments than private hedge funds?",
    "options": {
      "A": "Daily redemptions need positions that can be sold fast at fair prices without hurting other investors",
      "B": "Daily redemptions allow the fund to ignore valuation policy because prices are set by redeeming investors",
      "C": "Daily dealing vehicles are barred from using short selling or derivatives in its strategies",
      "D": "Daily dealing investors accept lockups in return for lower fees and higher leverage in the fund"
    },
    "answer": "A",
    "explanation": "A fund promising frequent liquidity needs assets that can be sold quickly, which pushes strategies toward liquid markets. Illiquid positions would create a mismatch between asset and liability liquidity.",
    "id": 60
  },
  {
    "domain": "financial_economics",
    "question": "A stock has a beta of 1.2. The risk-free rate is 3.0% and the expected market return is 9.0%. Using the CAPM, what is the stock's required return?",
    "options": {
      "A": "13.8%",
      "B": "10.2%",
      "C": "7.2%",
      "D": "10.8%"
    },
    "answer": "B",
    "explanation": "CAPM gives rf + beta x (Rm - rf) = 3.0% + 1.2 x 6.0% = 10.2%. Multiplying beta by the full market return, or by the premium alone, leaves out part of the formula.",
    "id": 61
  },
  {
    "domain": "financial_economics",
    "question": "A fund returned 11.0% over a year with a beta of 0.9. The risk-free rate was 2.0% and the market returned 8.0%. What is Jensen's alpha?",
    "options": {
      "A": "3.0%",
      "B": "3.6%",
      "C": "9.0%",
      "D": "3.8%"
    },
    "answer": "B",
    "explanation": "The CAPM-expected return is 2.0% + 0.9 x 6.0% = 7.4%, so alpha is 11.0% - 7.4% = 3.6%. Subtracting the raw market return or the risk-free rate ignores the risk adjustment for beta.",
    "id": 62
  },
  {
    "domain": "financial_economics",
    "question": "A portfolio holds three stocks: 40% in a stock with beta 0.8, 35% in a stock with beta 1.1, and 25% in a stock with beta 1.5. What is the portfolio beta?",
    "options": {
      "A": "1.08",
      "B": "1.50",
      "C": "1.13",
      "D": "1.19"
    },
    "answer": "A",
    "explanation": "Portfolio beta is the weighted average of component betas: 0.40 x 0.8 + 0.35 x 1.1 + 0.25 x 1.5 = 1.08. A simple average ignores the weights, and pairing the weights with the wrong betas gives a different number.",
    "id": 63
  },
  {
    "domain": "financial_economics",
    "question": "The covariance between a stock's returns and the market's returns is 0.0360, and the variance of market returns is 0.0225. What is the stock's beta?",
    "options": {
      "A": "0.24",
      "B": "1.60",
      "C": "0.0008",
      "D": "0.63"
    },
    "answer": "B",
    "explanation": "Beta equals Cov(stock, market) divided by Var(market) = 0.0360 / 0.0225 = 1.60. Inverting the ratio, dividing by a standard deviation, or multiplying the inputs does not measure sensitivity to the market.",
    "id": 64
  },
  {
    "domain": "financial_economics",
    "question": "An analyst estimates a stock's expected return at 12.0% while the CAPM required return for its beta is 10.5%. Where does the stock plot relative to the security market line, and what does it imply?",
    "options": {
      "A": "On the line, so it is fairly priced at its level of risk",
      "B": "Below the line, so it is undervalued and offers a bargain price",
      "C": "Above the line, so it is overvalued and its price should fall",
      "D": "Above the line, so it is undervalued and has a positive alpha"
    },
    "answer": "D",
    "explanation": "An expected return above the required return puts the stock above the SML, giving a positive alpha of 1.5%. Its price is too low for its risk, so it is undervalued. Stocks below the line are overvalued.",
    "id": 65
  },
  {
    "domain": "financial_economics",
    "question": "A stock has a beta of 1.2 and total volatility of 30%. The market's volatility is 18%. Using the single-index model, what is the stock's idiosyncratic (residual) volatility?",
    "options": {
      "A": "24.0%",
      "B": "48.2%",
      "C": "20.8%",
      "D": "8.4%"
    },
    "answer": "C",
    "explanation": "Systematic variance is 1.2^2 x 0.18^2 = 0.0467. Total variance is 0.0900, so residual variance is 0.0433 and residual volatility is about 20.8%. Volatilities cannot simply be subtracted, and 48.2% is the unexplained share of variance, not a volatility.",
    "id": 66
  },
  {
    "domain": "financial_economics",
    "question": "Under a two-factor APT model, the risk-free rate is 3%. Factor 1 has a risk premium of 4% and the asset's beta to it is 1.1. Factor 2 has a risk premium of 2% and the asset's beta to it is 0.5. What is the asset's expected return?",
    "options": {
      "A": "9.0%",
      "B": "8.4%",
      "C": "7.4%",
      "D": "5.4%"
    },
    "answer": "B",
    "explanation": "The APT expected return is rf + sum of beta x premium = 3% + 1.1 x 4% + 0.5 x 2% = 8.4%. Dropping the risk-free rate gives 5.4%, dropping factor 2 gives 7.4%, and ignoring the betas gives 9.0%.",
    "id": 67
  },
  {
    "domain": "financial_economics",
    "question": "A well-diversified portfolio has the same factor exposures as a benchmark but a higher expected return. According to the arbitrage pricing theory, what should arbitrageurs do and what is the likely result?",
    "options": {
      "A": "Buy the benchmark and sell the portfolio, which widens the return gap between them over time",
      "B": "Buy the portfolio, since the benchmark is already fairly priced by the market",
      "C": "Hold both and wait, because the gap reflects extra firm-specific risk in the portfolio",
      "D": "Buy the portfolio and sell the benchmark, which pushes the two prices toward equal expected returns"
    },
    "answer": "D",
    "explanation": "Two portfolios with identical factor exposures should earn the same expected return. A gap lets an arbitrageur take a zero-net-investment long-short position with no factor risk, and trading pressure closes the gap. Firm-specific risk is diversified away in a well-diversified portfolio.",
    "id": 68
  },
  {
    "domain": "financial_economics",
    "question": "In the Fama-French three-factor model, which factor is designed to capture the value premium?",
    "options": {
      "A": "SMB, the return on small-capitalization stocks minus large-capitalization stocks",
      "B": "HML, the return on high book-to-market stocks minus low book-to-market stocks",
      "C": "UMD, the return on past winners minus past losers over the prior year",
      "D": "MKT, the return on the market portfolio minus the risk-free rate"
    },
    "answer": "B",
    "explanation": "HML (high minus low book-to-market) represents the value premium. SMB captures size, the market factor captures broad equity risk, and the winners-minus-losers factor is momentum, which belongs to the Carhart extension.",
    "id": 69
  },
  {
    "domain": "financial_economics",
    "question": "What does the Carhart four-factor model add to the Fama-French three-factor model?",
    "options": {
      "A": "A liquidity factor based on bid-ask spreads of each stock",
      "B": "A momentum factor based on past winners minus past losers",
      "C": "An investment factor based on the growth of total assets",
      "D": "A profitability factor based on strong operating margins"
    },
    "answer": "B",
    "explanation": "Carhart added a momentum factor (winners minus losers) to market, size, and value. Profitability and investment factors appear in later five-factor models, and liquidity factors are separate extensions.",
    "id": 70
  },
  {
    "domain": "financial_economics",
    "question": "A fund has a market beta of 1.0, an SMB loading of 0.4, and an HML loading of -0.3. The risk-free rate is 2.0%, and the factor premiums are 5.5% (market), 2.0% (SMB), and 3.0% (HML). What is the fund's expected return under the three-factor model?",
    "options": {
      "A": "7.4%",
      "B": "8.3%",
      "C": "9.2%",
      "D": "5.4%"
    },
    "answer": "A",
    "explanation": "Expected return = 2.0% + 1.0 x 5.5% + 0.4 x 2.0% + (-0.3) x 3.0% = 7.4%. The negative HML loading lowers the return, so adding 0.9% instead of subtracting it gives 9.2%, and omitting the risk-free rate or the HML term gives the other values.",
    "id": 71
  },
  {
    "domain": "financial_economics",
    "question": "Studies show that corporate insiders earn consistent abnormal profits, but investors who trade on published financial statements and news do not. Which statement is most consistent with this evidence?",
    "options": {
      "A": "Markets are weak form inefficient but semi-strong form efficient",
      "B": "Markets are semi-strong form inefficient because insiders earn higher returns",
      "C": "Markets are semi-strong form efficient but not strong form efficient",
      "D": "Markets are strong form efficient because insiders still face trading limits"
    },
    "answer": "C",
    "explanation": "If public information gives no edge, the market is semi-strong efficient. Insiders profiting from non-public information shows the strong form does not hold. Weak form inefficiency would imply that past prices can be used for profit.",
    "id": 72
  },
  {
    "domain": "financial_economics",
    "question": "A stock's cumulative abnormal return rises sharply on an earnings announcement day and then stays flat for the following 60 days. What does this pattern suggest?",
    "options": {
      "A": "Information was ignored by investors, consistent with a behavioral underreaction",
      "B": "Information was incorporated before the news, consistent with strong form efficiency alone",
      "C": "Information was incorporated slowly, consistent with weak form inefficiency",
      "D": "Information was incorporated quickly, consistent with semi-strong efficiency"
    },
    "answer": "D",
    "explanation": "A jump on the announcement day with no drift afterward means public news was priced quickly, which supports semi-strong efficiency. Continued drift after the event would indicate underreaction or slow adjustment.",
    "id": 73
  },
  {
    "domain": "financial_economics",
    "question": "An investor holds a losing stock for years while quickly selling winners to lock in gains. Which behavioral bias best explains this pattern?",
    "options": {
      "A": "Home bias, where the investor overweights domestic securities in the portfolio",
      "B": "Anchoring on a recent index level when judging whether the stock is fairly priced",
      "C": "The disposition effect, driven by loss aversion and a reluctance to realize losses",
      "D": "Herding, where the investor copies the trades of larger institutional managers"
    },
    "answer": "C",
    "explanation": "Selling winners early and holding losers is the disposition effect, which stems from loss aversion and regret over realizing a loss. Herding, anchoring, and home bias describe different patterns.",
    "id": 74
  },
  {
    "domain": "financial_economics",
    "question": "A manager sets a target price for a stock at the level where it traded a year ago and keeps revising estimates only slightly after strong new earnings. Which bias is most clearly at work?",
    "options": {
      "A": "Mental accounting, where gains and losses are tracked in separate buckets",
      "B": "Overconfidence, where the manager overestimates the precision of private information",
      "C": "Representativeness, where recent short samples are treated as typical of the population",
      "D": "Anchoring, where estimates stay too close to an initial reference point"
    },
    "answer": "D",
    "explanation": "Staying close to an old reference price despite new evidence is anchoring and adjustment. Overconfidence, mental accounting, and representativeness are real biases but do not describe insufficient updating from a starting point.",
    "id": 75
  },
  {
    "domain": "financial_economics",
    "question": "After three consecutive years of strong returns, a trader increases position sizes sharply, believing the results prove superior skill. Which bias does this behavior illustrate?",
    "options": {
      "A": "Overconfidence, reinforced by self-attribution of past successes to skill",
      "B": "Loss aversion, because the trader weights the prior gains more than future losses",
      "C": "Conservatism, because the trader is slow to change a prior belief about skill",
      "D": "Ambiguity aversion, because the trader prefers well-known risks to unknown ones"
    },
    "answer": "A",
    "explanation": "Crediting good outcomes to skill and scaling up risk is overconfidence with self-attribution bias. Conservatism and loss aversion would lead to smaller bets, not larger ones.",
    "id": 76
  },
  {
    "domain": "financial_economics",
    "question": "Which factor best explains why a mispricing between two similar assets can persist even when rational arbitrageurs notice it?",
    "options": {
      "A": "Prices that fully reflect all public information, which removes profit opportunities",
      "B": "Limits to arbitrage, such as noise-trader risk and funding limits",
      "C": "Perfect substitutes that trade at the same price in real markets",
      "D": "Identical expected returns on assets with the same beta in equilibrium"
    },
    "answer": "B",
    "explanation": "Arbitrage in practice is costly and risky: prices may diverge further before converging, financing can be withdrawn, and shorting can be expensive. These limits let mispricings last.",
    "id": 77
  },
  {
    "domain": "financial_economics",
    "question": "An investor deposits $10,000 at a 6% nominal annual rate compounded quarterly. What is the value after 5 years?",
    "options": {
      "A": "$13,469",
      "B": "$13,000",
      "C": "$13,489",
      "D": "$13,382"
    },
    "answer": "A",
    "explanation": "Quarterly rate is 1.5% over 20 periods: 10,000 x 1.015^20 = about $13,469. Annual compounding gives less, simple interest gives $13,000, and monthly compounding gives slightly more.",
    "id": 78
  },
  {
    "domain": "financial_economics",
    "question": "An investment pays $5,000 at the end of each year for 8 years. If the appropriate discount rate is 7%, what is its present value?",
    "options": {
      "A": "$71,429",
      "B": "$31,946",
      "C": "$29,856",
      "D": "$40,000"
    },
    "answer": "C",
    "explanation": "The ordinary annuity factor is (1 - 1.07^-8) / 0.07 = 5.9713, so PV = 5,000 x 5.9713 = about $29,856. The $40,000 total ignores discounting, the larger figure treats payments as an annuity due, and $71,429 is a perpetuity value.",
    "id": 79
  },
  {
    "domain": "financial_economics",
    "question": "A project requires an outlay of $100 now and returns $30, $40, $50, and $30 at the end of years 1 through 4. At an 8% discount rate, what is its NPV?",
    "options": {
      "A": "$15.81",
      "B": "$50.00",
      "C": "$31.81",
      "D": "$23.81"
    },
    "answer": "D",
    "explanation": "Discounting each inflow: 30/1.08 + 40/1.08^2 + 50/1.08^3 + 30/1.08^4 gives about $123.81, and subtracting the $100 outlay leaves $23.81. The undiscounted sum is $50, which ignores the time value of money.",
    "id": 80
  },
  {
    "domain": "financial_economics",
    "question": "A project costs $1,000 today and returns $300, $400, and $500 at the end of years 1, 2, and 3. Which rate is closest to its internal rate of return?",
    "options": {
      "A": "20.0%",
      "B": "8.9%",
      "C": "16.7%",
      "D": "10.0%"
    },
    "answer": "B",
    "explanation": "The IRR is the rate that sets NPV to zero. At about 8.9% the discounted inflows equal $1,000. The undiscounted profit is $200 on $1,000 over three years, which does not give a rate that sets NPV to zero.",
    "id": 81
  },
  {
    "domain": "financial_economics",
    "question": "The one-year spot rate is 5% and the two-year spot rate is 9% (both annual effective rates). What is the implied one-year forward rate one year from now?",
    "options": {
      "A": "4.00%",
      "B": "7.00%",
      "C": "13.15%",
      "D": "9.00%"
    },
    "answer": "C",
    "explanation": "Using (1.09)^2 = 1.05 x (1 + f), f = 1.1881 / 1.05 - 1 = 13.15%. The simple average of spot rates, the two-year spot rate, and the difference between spot rates all fail to preserve the two-year growth.",
    "id": 82
  },
  {
    "domain": "financial_economics",
    "question": "The yield curve slopes upward, and investors demand extra yield for holding longer bonds because of greater price sensitivity to rate changes. Which theory does this describe?",
    "options": {
      "A": "Liquidity preference theory, where forward rates include a term premium",
      "B": "Pure expectations theory, where forward rates are unbiased predictors of future spot rates",
      "C": "Market segmentation theory, where each maturity is priced by its own supply and demand",
      "D": "Efficient market theory, where bond prices follow a random walk with no risk premium"
    },
    "answer": "A",
    "explanation": "Liquidity preference theory adds a premium for the interest-rate risk of longer maturities, so forward rates exceed expected spot rates. Pure expectations has no premium, and segmentation treats maturity sectors as separate markets.",
    "id": 83
  },
  {
    "domain": "financial_economics",
    "question": "Which statement correctly contrasts the capital market line (CML) with the security market line (SML)?",
    "options": {
      "A": "The CML applies to individual stocks and the SML applies to the market portfolio alone",
      "B": "Both lines plot return against total risk, but the CML applies to portfolios of bonds",
      "C": "The CML plots return against beta for each asset, while the SML plots return against total risk for efficient portfolios",
      "D": "The CML plots return against total risk for efficient portfolios, while the SML plots return against beta for any asset"
    },
    "answer": "D",
    "explanation": "The CML has standard deviation on its horizontal axis and applies to efficient combinations of the risk-free asset and the market portfolio. The SML uses beta and prices individual assets and any portfolio.",
    "id": 84
  },
  {
    "domain": "financial_economics",
    "question": "A portfolio holds 60% in Asset X (volatility 20%) and 40% in Asset Y (volatility 10%). The correlation between them is 0.30. What is the portfolio volatility?",
    "options": {
      "A": "16.00%",
      "B": "13.19%",
      "C": "13.74%",
      "D": "12.65%"
    },
    "answer": "C",
    "explanation": "Variance = 0.36 x 0.04 + 0.16 x 0.01 + 2 x 0.6 x 0.4 x 0.3 x 0.2 x 0.1 = 0.01888, so volatility is 13.74%. The weighted average (16%) assumes perfect correlation, 12.65% assumes zero correlation, and 13.19% leaves out the factor of two in the covariance term.",
    "id": 85
  },
  {
    "domain": "financial_economics",
    "question": "As more randomly selected stocks are added to an equity portfolio, which component of risk falls toward zero and which remains?",
    "options": {
      "A": "Both risks fall in proportion so that total volatility disappears",
      "B": "Idiosyncratic risk falls toward zero while market (systematic) risk remains",
      "C": "Market risk falls sharply while idiosyncratic risk remains in the portfolio",
      "D": "Neither risk changes because correlations rise as more stocks are added"
    },
    "answer": "B",
    "explanation": "Firm-specific shocks are largely independent and average out, while market-wide movements affect every stock. A large portfolio therefore keeps its systematic risk, which is the only part that earns a premium in the CAPM.",
    "id": 86
  },
  {
    "domain": "financial_economics",
    "question": "Which set of assumptions is required for the standard CAPM to hold?",
    "options": {
      "A": "Investors share expectations, can lend and borrow at the risk-free rate, and pay no taxes",
      "B": "Investors maximize utility over several periods with taxes and heterogeneous time horizons",
      "C": "Returns are driven by several macroeconomic factors, each with its own risk premium and beta",
      "D": "Investors hold different forecasts, face high short-sale costs, and can borrow at a premium"
    },
    "answer": "A",
    "explanation": "The standard CAPM relies on homogeneous expectations, mean-variance investors, a common risk-free borrowing and lending rate, and frictionless markets. Multifactor pricing and heterogeneous beliefs are departures from it.",
    "id": 87
  },
  {
    "domain": "financial_economics",
    "question": "If investors cannot borrow at the risk-free rate, how does the zero-beta CAPM change the expected return of an asset with beta of zero?",
    "options": {
      "A": "It exceeds the risk-free rate, since a zero-beta portfolio is the intercept",
      "B": "It falls below the risk-free rate, because the asset diversifies the market portfolio",
      "C": "It equals the risk-free rate, because zero beta means the asset carries no market risk",
      "D": "It equals the market return, because beta-zero assets earn the market premium"
    },
    "answer": "A",
    "explanation": "In the zero-beta (Black) version, the intercept is the expected return of a zero-beta portfolio, which can be higher than the risk-free rate. That flattens the SML relative to the standard CAPM.",
    "id": 88
  },
  {
    "domain": "financial_economics",
    "question": "Using the exact Fisher relationship, what nominal rate is consistent with a real rate of 3.00% and expected inflation of 2.00%?",
    "options": {
      "A": "1.00%",
      "B": "6.12%",
      "C": "5.50%",
      "D": "5.06%"
    },
    "answer": "D",
    "explanation": "The exact relation is (1 + nominal) = (1 + real) x (1 + inflation) = 1.03 x 1.02, so the nominal rate is 5.06%. Subtracting inflation from the real rate and adding twice the product are common slips.",
    "id": 89
  },
  {
    "domain": "financial_economics",
    "question": "A loan quotes a 12% annual percentage rate compounded monthly. What is the effective annual rate?",
    "options": {
      "A": "12.36%",
      "B": "12.00%",
      "C": "12.68%",
      "D": "12.75%"
    },
    "answer": "C",
    "explanation": "Monthly rate is 1%, so EAR = 1.01^12 - 1 = 12.68%. The quoted 12% ignores compounding, 12.75% corresponds to continuous compounding, and 12.36% is semiannual compounding.",
    "id": 90
  },
  {
    "domain": "financial_economics",
    "question": "Why can a test of market efficiency never be completely conclusive on its own?",
    "options": {
      "A": "Any test also depends on a pricing model, so abnormal returns may reflect a flawed model",
      "B": "Returns are normally distributed, so statistical significance is not measurable",
      "C": "Efficient markets produce no returns, so a test would have no data to evaluate",
      "D": "Tests need private information, which is unavailable to academic researchers"
    },
    "answer": "A",
    "explanation": "This is the joint hypothesis problem: finding abnormal returns means either the market is inefficient or the model for expected returns is wrong, and the two cannot be separated by the data alone.",
    "id": 91
  },
  {
    "domain": "financial_economics",
    "question": "The Grossman-Stiglitz paradox argues that markets cannot be perfectly efficient. What is the central reasoning?",
    "options": {
      "A": "Fully informative prices would leave no return for the cost of gathering information",
      "B": "If prices fully reflected information, trading volume would rise as investors act on it",
      "C": "If markets were inefficient, arbitrageurs would trade until prices equaled expected earnings",
      "D": "If investors were rational, they would hold the market portfolio and ignore research"
    },
    "answer": "A",
    "explanation": "Information is costly, so some inefficiency must remain to compensate investors for producing it. A small mispricing is the reward for analysis, which keeps markets close to, but not perfectly, efficient.",
    "id": 92
  },
  {
    "domain": "financial_economics",
    "question": "On a day when the market returned 3.0% and the risk-free rate was 1.0%, a stock with beta 1.3 returned 6.0%. What was its abnormal return under the market model with CAPM expected returns?",
    "options": {
      "A": "3.0%",
      "B": "2.1%",
      "C": "4.7%",
      "D": "2.4%"
    },
    "answer": "D",
    "explanation": "Expected return is 1.0% + 1.3 x (3.0% - 1.0%) = 3.6%. Abnormal return is 6.0% - 3.6% = 2.4%. Comparing to the market return alone leaves out beta.",
    "id": 93
  },
  {
    "domain": "financial_economics",
    "question": "An investor with a risk aversion coefficient of 4 evaluates a portfolio with an expected return of 10% and a standard deviation of 15% using U = E(r) - 0.5 x A x variance. What is the utility score?",
    "options": {
      "A": "5.5%",
      "B": "10.0%",
      "C": "1.0%",
      "D": "-20.0%"
    },
    "answer": "A",
    "explanation": "U = 0.10 - 0.5 x 4 x 0.0225 = 0.10 - 0.045 = 5.5%. Dropping the risk penalty gives 10.0%, leaving out the one-half gives 1.0%, and using the standard deviation instead of variance gives -20.0%.",
    "id": 94
  },
  {
    "domain": "financial_economics",
    "question": "A risky portfolio has an expected return of 9%, a standard deviation of 20%, and the risk-free rate is 3%. An investor with a risk aversion of 3 chooses the optimal risky weight y = (E(r) - rf) / (A x variance). What weight is chosen?",
    "options": {
      "A": "150%",
      "B": "10%",
      "C": "50%",
      "D": "25%"
    },
    "answer": "C",
    "explanation": "y = 0.06 / (3 x 0.04) = 0.50, so 50% goes in the risky portfolio and 50% in the risk-free asset. Leaving risk aversion out gives 150%, and using the standard deviation instead of variance gives 10%.",
    "id": 95
  },
  {
    "domain": "financial_economics",
    "question": "Two efficient portfolios on the capital market line have different volatilities. What is the same for both portfolios?",
    "options": {
      "A": "Their Sharpe ratio, which equals the slope of the line",
      "B": "Their total risk, since the market portfolio sets a single level of volatility",
      "C": "Their beta relative to the risk-free asset in each case",
      "D": "Their expected return, since both lie on the same line"
    },
    "answer": "A",
    "explanation": "Every portfolio on the CML mixes the risk-free asset and the market portfolio, so each has the market's Sharpe ratio. Expected return and volatility rise together along the line.",
    "id": 96
  },
  {
    "domain": "financial_economics",
    "question": "A project costs $1,000 and returns $500, $400, and $300 at the end of years 1, 2, and 3. Interim cash flows are reinvested at 10%. What is the modified IRR (MIRR)?",
    "options": {
      "A": "13.0%",
      "B": "10.7%",
      "C": "8.0%",
      "D": "10.4%"
    },
    "answer": "D",
    "explanation": "Future value of the inflows at 10% is 500 x 1.21 + 400 x 1.10 + 300 = $1,345. MIRR = (1,345/1,000)^(1/3) - 1 = 10.4%. The ordinary IRR of 10.7% is higher because it implicitly assumes reinvestment at the IRR itself.",
    "id": 97
  },
  {
    "domain": "financial_economics",
    "question": "Two mutually exclusive projects have different sizes, and the project with the higher IRR has the lower NPV at the firm's cost of capital. Which decision rule is generally preferred?",
    "options": {
      "A": "Choose the project with the higher IRR, because a larger percentage return dominates",
      "B": "Choose the project with the higher NPV, because it adds more absolute value to the firm",
      "C": "Choose the project with the higher profitability index, because the rule ignores project scale",
      "D": "Choose the project with the shorter payback period, because it recovers capital sooner"
    },
    "answer": "B",
    "explanation": "For mutually exclusive projects, NPV measures the dollar increase in value and is the preferred rule. IRR can rank projects incorrectly when size or timing of cash flows differs.",
    "id": 98
  },
  {
    "domain": "financial_economics",
    "question": "A project has cash flows of -$100 now, +$300 in year 1, and -$210 in year 2. What problem can arise when using IRR for this project?",
    "options": {
      "A": "Because the final flow is negative, the IRR is lower than the discount rate",
      "B": "Because the cash flows change sign twice, there can be more than one IRR",
      "C": "Because there is a single inflow, IRR is undefined for the project",
      "D": "Because the project spans two years, IRR is not comparable with NPV"
    },
    "answer": "B",
    "explanation": "Two sign changes in the cash flow stream can produce multiple IRR solutions. Here the NPV profile is non-conventional, so NPV is the more reliable measure.",
    "id": 99
  },
  {
    "domain": "financial_economics",
    "question": "Two portfolios offer identical cash flows in every state of the world, but one trades at a lower price. Which principle implies that this gap will be exploited?",
    "options": {
      "A": "The law of one price, since identical payoffs must trade at identical prices",
      "B": "The efficient frontier, since the lower-priced portfolio has less risk",
      "C": "The separation theorem, since investors hold the same mix of risky assets",
      "D": "The principle of insurance, since pooled payoffs reduce the price of risk"
    },
    "answer": "A",
    "explanation": "Buying the cheaper portfolio and selling the dearer one locks in a risk-free profit. The law of one price, enforced by arbitrage, forces identical payoffs to the same price.",
    "id": 100
  },
  {
    "domain": "financial_economics",
    "question": "A regression of a fund's excess returns on four factors gives an alpha of 0.15% per month with a t-statistic of 0.9. How should this result be interpreted?",
    "options": {
      "A": "The alpha is significant, because a positive value shows manager skill after fees",
      "B": "The alpha proves that the factor model is wrong, since it left an unexplained return",
      "C": "Not distinguishable from zero, so skill is not supported by the evidence",
      "D": "The alpha is significant at the 5% level, since the t-statistic is below 1.96"
    },
    "answer": "C",
    "explanation": "A t-statistic of 0.9 is far below the usual threshold of about 2, so the estimated alpha could easily be noise. A small positive estimate does not establish skill.",
    "id": 101
  },
  {
    "domain": "financial_economics",
    "question": "A fund's returns regressed on a benchmark give an R-squared of 0.81 and a beta of 1.1. What does the R-squared indicate?",
    "options": {
      "A": "The fund has 81% of the benchmark's volatility in a given period",
      "B": "The benchmark explains 19% of the variation in fund returns",
      "C": "About 81% of the fund's return was earned above the benchmark return",
      "D": "About 81% of the variation in fund returns is explained by the benchmark"
    },
    "answer": "D",
    "explanation": "R-squared measures the share of return variance explained by the regression factor. The remaining 19% is unexplained, or idiosyncratic. It says nothing directly about excess return or relative volatility.",
    "id": 102
  },
  {
    "domain": "financial_economics",
    "question": "Which finding is generally regarded as a challenge to the weak form of market efficiency?",
    "options": {
      "A": "Stock prices following a random walk over short horizons",
      "B": "Trend-following strategies on past prices that earn abnormal returns after costs",
      "C": "Prices rising immediately after the announcement of a surprise dividend increase",
      "D": "Mutual funds on average failing to beat their benchmarks after fees"
    },
    "answer": "B",
    "explanation": "Weak-form efficiency says past price data cannot be used to earn abnormal returns. Persistent profits from momentum or trend rules would contradict it, while a random walk and fund underperformance are consistent with efficient markets.",
    "id": 103
  },
  {
    "domain": "financial_economics",
    "question": "In the single-index (market) model, what does the intercept term represent when regressing a stock's excess returns on the market's excess returns?",
    "options": {
      "A": "The stock's beta, the sensitivity of returns to market movements",
      "B": "The stock's residual variance, the dispersion around the fitted line",
      "C": "The stock's alpha, the average return not explained by market movements",
      "D": "The market's risk premium, the average excess return of the index"
    },
    "answer": "C",
    "explanation": "In the regression of excess returns, the slope is beta and the intercept is alpha. The residual term captures firm-specific risk, and the market premium is an input, not an estimated parameter.",
    "id": 104
  },
  {
    "domain": "financial_economics",
    "question": "Over long samples, small-capitalization stocks have earned higher average returns than large-capitalization stocks even after adjusting for market beta. How does the Fama-French framework treat this finding?",
    "options": {
      "A": "As a data error caused by delisting bias in large-cap benchmarks",
      "B": "As evidence that beta alone is an adequate measure of risk for small stocks",
      "C": "As proof that small stocks are overvalued relative to large stocks",
      "D": "As compensation for a size risk factor (SMB) that the CAPM does not capture"
    },
    "answer": "D",
    "explanation": "Fama and French added the size factor SMB to capture the extra return of small stocks beyond what market beta explains. Whether it is risk or mispricing is debated, but the model treats it as a priced factor.",
    "id": 105
  },
  {
    "domain": "financial_economics",
    "question": "During a market boom, many investors buy an asset mainly because others are buying and prices are rising. Which behavioral concept best describes this?",
    "options": {
      "A": "Regret aversion, where investors avoid decisions that could turn out poorly",
      "B": "Mental accounting, where investors separate gains from original capital",
      "C": "Herding, where investors imitate the actions of others and amplify price trends",
      "D": "Hindsight bias, where investors think past outcomes were predictable"
    },
    "answer": "C",
    "explanation": "Buying because others buy is herding, which can feed momentum and bubbles. The other biases affect how investors judge outcomes or frame decisions, not copying behavior.",
    "id": 106
  },
  {
    "domain": "financial_economics",
    "question": "A perpetuity pays $2,400 per year starting one year from now. If the required return is 6%, what is its present value?",
    "options": {
      "A": "$14,400",
      "B": "$40,000",
      "C": "$37,600",
      "D": "$42,400"
    },
    "answer": "B",
    "explanation": "The present value of an ordinary perpetuity is payment divided by rate: 2,400 / 0.06 = $40,000. A payment starting today (annuity due) would be worth more, which is a different problem.",
    "id": 107
  },
  {
    "domain": "financial_economics",
    "question": "A portfolio manager argues that because the market is efficient, passive indexing is the rational default for most investors. Which fact supports this view?",
    "options": {
      "A": "After costs, the average active fund trails the market on a risk-adjusted basis",
      "B": "Active management is zero-sum before costs, so it stays zero-sum after trading and fee costs are included",
      "C": "Index funds have no management fees and are free of tracking error",
      "D": "Active managers earn positive alpha in most years before and after fees"
    },
    "answer": "A",
    "explanation": "Active management is zero-sum before costs, but fees and trading costs push the average active result below the index, which supports passive investing under efficiency. After costs, it is negative-sum, not zero-sum.",
    "id": 108
  },
  {
    "domain": "financial_economics",
    "question": "A multifactor model attributes a fund's return to exposures to value, size, and momentum. If the fund's alpha is zero after controlling for these factors, what is the best interpretation?",
    "options": {
      "A": "The fund's return came mostly from market beta and has little factor exposure",
      "B": "The fund's manager has identified mispriced securities that no factor captures",
      "C": "The factor model is wrong, since a good manager has a positive alpha",
      "D": "The return reflects factor exposures that could be had more cheaply"
    },
    "answer": "D",
    "explanation": "A zero alpha means the factor loadings explain the return, so the exposures are systematic risk premia rather than selection skill. Investors could in principle replicate them at lower cost.",
    "id": 109
  },
  {
    "domain": "financial_economics",
    "question": "An inverted yield curve, with short-term rates above long-term rates, is most consistent with which expectation under the pure expectations theory?",
    "options": {
      "A": "Markets demand a large term premium for holding long bonds",
      "B": "Markets expect short-term rates to rise in the future",
      "C": "Markets expect short-term rates to fall in the future",
      "D": "Markets expect inflation to rise faster than real growth"
    },
    "answer": "C",
    "explanation": "Under pure expectations, long rates are averages of expected future short rates, so a downward slope implies expected declines. A large term premium would tend to make the curve slope upward.",
    "id": 110
  },
  {
    "domain": "quant_stats",
    "question": "A strategy returns +20%, -10%, +15% and -5% in four consecutive years. Which pair gives its arithmetic and geometric mean returns?",
    "options": {
      "A": "5.0% and 4.2%",
      "B": "4.2% and 5.0%",
      "C": "5.0% and 20.0%",
      "D": "7.0% and 5.2%"
    },
    "answer": "A",
    "explanation": "The arithmetic mean is 20/4 = 5.0%. The geometric mean is (1.20 x 0.90 x 1.15 x 0.95)^(1/4) - 1 = 4.2%, which is lower because of volatility drag. Reversing them or using the 20% total as a mean are common errors.",
    "id": 111
  },
  {
    "domain": "quant_stats",
    "question": "Annual returns have an arithmetic mean of 10% and a standard deviation of 20%. Using the approximation geometric mean = arithmetic mean - variance/2, what is the approximate geometric mean?",
    "options": {
      "A": "9.0%",
      "B": "10.0%",
      "C": "8.0%",
      "D": "6.0%"
    },
    "answer": "C",
    "explanation": "Variance is 0.20^2 = 0.04, half is 0.02, so the geometric mean is about 0.10 - 0.02 = 8.0%. Using the standard deviation instead of half the variance gives -10%, and leaving the mean unchanged ignores volatility drag.",
    "id": 112
  },
  {
    "domain": "quant_stats",
    "question": "Five monthly returns are 4%, -2%, 6%, 1% and 3%. Using the sample standard deviation (n - 1 divisor), what is the monthly standard deviation?",
    "options": {
      "A": "2.40%",
      "B": "3.05%",
      "C": "2.73%",
      "D": "0.093%"
    },
    "answer": "B",
    "explanation": "The mean is 2.4%, squared deviations sum to 37.2 (in percent squared), divided by 4 gives the sample variance, and the square root is 3.05%. Dividing by 5 gives 2.73%, and the mean is a different statistic.",
    "id": 113
  },
  {
    "domain": "quant_stats",
    "question": "A return distribution has negative skewness. Which statement is most likely true?",
    "options": {
      "A": "The mean, median and mode are identical",
      "B": "The right tail is longer, and the mean is typically above the median",
      "C": "Extreme positive returns are more frequent than extreme negative ones",
      "D": "The left tail is longer, and the mean is typically below the median"
    },
    "answer": "D",
    "explanation": "Negative skew means a long left tail of large losses that pulls the mean below the median. Positive skew has the opposite pattern, and equal mean, median and mode describes a symmetric distribution.",
    "id": 114
  },
  {
    "domain": "quant_stats",
    "question": "A return series has an excess kurtosis of +3.0 (kurtosis of 6). Compared with a normal distribution, this series has",
    "options": {
      "A": "a higher mean return for the same standard deviation",
      "B": "thinner tails, so extreme outcomes are less common than a normal model predicts, with returns clustered near the mean",
      "C": "fatter tails, so extreme outcomes occur more often than a normal model predicts",
      "D": "a longer left tail but the same frequency of extreme outcomes"
    },
    "answer": "C",
    "explanation": "A normal distribution has kurtosis of 3, so excess kurtosis above zero (leptokurtic) signals fat tails and more extreme observations. Kurtosis says nothing about the mean and is distinct from skewness.",
    "id": 115
  },
  {
    "domain": "quant_stats",
    "question": "Two assets have a covariance of 0.0036, with standard deviations of 15% and 10%. What is their correlation?",
    "options": {
      "A": "0.24",
      "B": "0.16",
      "C": "0.54",
      "D": "0.014"
    },
    "answer": "A",
    "explanation": "Correlation = covariance / (sigma1 x sigma2) = 0.0036/(0.15 x 0.10) = 0.24. Dividing by the sum of the deviations or by one variance, or multiplying instead of dividing, does not give a correlation.",
    "id": 116
  },
  {
    "domain": "quant_stats",
    "question": "Two hedge fund indexes have standard deviations of 8% and 20% and a correlation of 0.35. What is the covariance between them?",
    "options": {
      "A": "0.0160",
      "B": "21.87",
      "C": "0.0980",
      "D": "0.0056"
    },
    "answer": "D",
    "explanation": "Covariance = rho x sigma1 x sigma2 = 0.35 x 0.08 x 0.20 = 0.0056. The product of deviations alone (0.0160) assumes perfect correlation, and dividing by them is the inverse operation.",
    "id": 117
  },
  {
    "domain": "quant_stats",
    "question": "A portfolio holds 60% in asset X (volatility 20%) and 40% in asset Y (volatility 10%), with a correlation of 0.30. What is the portfolio volatility?",
    "options": {
      "A": "12.6%",
      "B": "13.7%",
      "C": "15.7%",
      "D": "16.0%"
    },
    "answer": "B",
    "explanation": "Variance = 0.36 x 0.04 + 0.16 x 0.01 + 2 x 0.6 x 0.4 x 0.3 x 0.2 x 0.1 = 0.01888, so volatility = 13.7%. The weighted average of volatilities (16.0%) ignores diversification, and dropping the covariance term understates risk.",
    "id": 118
  },
  {
    "domain": "quant_stats",
    "question": "A regression of fund returns on a market index gives a correlation of 0.80 between the two series. What proportion of the fund's return variance is explained by the index?",
    "options": {
      "A": "64%",
      "B": "36%",
      "C": "80%",
      "D": "20%"
    },
    "answer": "A",
    "explanation": "In a simple regression R-squared is the square of the correlation, 0.80^2 = 64%. The correlation itself (80%) is not the share of variance, and 36% is the unexplained share.",
    "id": 119
  },
  {
    "domain": "quant_stats",
    "question": "A regression of a hedge fund's excess returns on the market's excess returns gives a beta coefficient of 0.45 with a standard error of 0.20. What is the t-statistic, and what does it imply at the 5% level with a large sample?",
    "options": {
      "A": "0.44, so beta is not statistically different from zero",
      "B": "2.25, so beta is not statistically different from zero",
      "C": "0.44, so beta is statistically different from zero",
      "D": "2.25, so beta is statistically different from zero"
    },
    "answer": "D",
    "explanation": "t = coefficient / standard error = 0.45/0.20 = 2.25, which exceeds the roughly 1.96 critical value, so the null of zero beta is rejected. Dividing the other way gives 0.44, which would not be significant.",
    "id": 120
  },
  {
    "domain": "quant_stats",
    "question": "A fund's covariance with the market is 0.0090 and the market variance is 0.0225. What is the fund's beta?",
    "options": {
      "A": "0.63",
      "B": "0.40",
      "C": "2.50",
      "D": "0.060"
    },
    "answer": "B",
    "explanation": "Beta = covariance / market variance = 0.0090/0.0225 = 0.40. Taking the square root, inverting the ratio or dividing by the market's standard deviation do not give beta.",
    "id": 121
  },
  {
    "domain": "quant_stats",
    "question": "An appraisal-based real estate index reports a return of 3.0% this quarter and 2.0% last quarter. Using the Geltner unsmoothing formula with a smoothing parameter of 0.4, what is the estimated true return this quarter?",
    "options": {
      "A": "2.50%",
      "B": "5.00%",
      "C": "3.67%",
      "D": "2.20%"
    },
    "answer": "C",
    "explanation": "True return = (observed - a x prior observed)/(1 - a) = (3.0% - 0.4 x 2.0%)/0.6 = 3.67%. Omitting the denominator gives 2.2%, averaging gives 2.5%, and dividing only the current return by 0.6 gives 5.0%.",
    "id": 122
  },
  {
    "domain": "quant_stats",
    "question": "A private asset reports an annualized standard deviation of 6.0% and its returns have first-order autocorrelation of 0.5, consistent with smoothing parameter 0.5. Using the relation unsmoothed variance = observed variance x (1 + a)/(1 - a), what is the unsmoothed standard deviation?",
    "options": {
      "A": "12.0%",
      "B": "10.4%",
      "C": "18.0%",
      "D": "9.0%"
    },
    "answer": "B",
    "explanation": "The variance multiplier is (1.5)/(0.5) = 3, so the standard deviation rises by the square root of 3 = 1.732, giving 6.0% x 1.732 = 10.4%. Multiplying by 1.5 or by 3 directly mis-scales the variance relationship.",
    "id": 123
  },
  {
    "domain": "quant_stats",
    "question": "Positive autocorrelation in the reported returns of a private fund generally causes which bias in risk statistics?",
    "options": {
      "A": "Volatility and beta are understated, so the Sharpe ratio is overstated",
      "B": "Correlations with equities are overstated while volatility is correct",
      "C": "Skewness is overstated while volatility is correct",
      "D": "Volatility is overstated, so the Sharpe ratio is understated"
    },
    "answer": "A",
    "explanation": "Smoothing spreads price changes over several periods, damping measured variance and market comovement, which inflates risk-adjusted performance. It biases risk statistics down, not up.",
    "id": 124
  },
  {
    "domain": "quant_stats",
    "question": "A fund has a monthly standard deviation of 2.0% and returns that are independent from month to month. What is the approximate annualized standard deviation?",
    "options": {
      "A": "24.0%",
      "B": "4.0%",
      "C": "6.9%",
      "D": "2.0%"
    },
    "answer": "C",
    "explanation": "Independent returns scale with the square root of time: 2.0% x sqrt(12) = 6.93%. Multiplying by 12 gives 24.0%, which assumes perfectly correlated months, and 4.0% uses the wrong factor.",
    "id": 125
  },
  {
    "domain": "quant_stats",
    "question": "A fund earns 1.0% every month. What is its annualized return with compounding?",
    "options": {
      "A": "12.00%",
      "B": "11.38%",
      "C": "13.20%",
      "D": "12.68%"
    },
    "answer": "D",
    "explanation": "Annualized return = 1.01^12 - 1 = 12.68%. Simply multiplying by 12 gives 12.00% and ignores compounding. The other values do not follow from the monthly return.",
    "id": 126
  },
  {
    "domain": "quant_stats",
    "question": "A security's simple annual return is 20%. What is its continuously compounded (log) return?",
    "options": {
      "A": "22.14%",
      "B": "18.23%",
      "C": "16.67%",
      "D": "20.00%"
    },
    "answer": "B",
    "explanation": "The log return is ln(1.20) = 18.23%, always below the simple return for a positive gain. The 22.14% figure is e^0.20 - 1, which converts in the wrong direction.",
    "id": 127
  },
  {
    "domain": "quant_stats",
    "question": "Annual returns are normally distributed with mean 8% and standard deviation 12%. What is the approximate probability of a negative return in a given year?",
    "options": {
      "A": "5.0%",
      "B": "74.8%",
      "C": "15.9%",
      "D": "25.2%"
    },
    "answer": "D",
    "explanation": "z = (0 - 8)/12 = -0.667, so the probability is Phi(-0.667) = 25.2%. The complement (74.8%) is the probability of a gain, and a one-standard-deviation tail (15.9%) uses the wrong z-score.",
    "id": 128
  },
  {
    "domain": "quant_stats",
    "question": "Using the same normal distribution (mean 8%, standard deviation 12%), what is the approximate probability of a return below -5%?",
    "options": {
      "A": "33.8%",
      "B": "86.1%",
      "C": "13.9%",
      "D": "6.7%"
    },
    "answer": "C",
    "explanation": "z = (-5 - 8)/12 = -1.083, giving a probability of 13.9%. Ignoring the mean gives z = -0.417, and the complement is the chance of exceeding -5%.",
    "id": 129
  },
  {
    "domain": "quant_stats",
    "question": "For a normally distributed return series, approximately what proportion of observations lies within two standard deviations of the mean?",
    "options": {
      "A": "95.4%",
      "B": "99.7%",
      "C": "68.3%",
      "D": "90.0%"
    },
    "answer": "A",
    "explanation": "The normal distribution puts about 68.3% within one standard deviation, 95.4% within two and 99.7% within three. The 90% figure corresponds to about 1.645 standard deviations.",
    "id": 130
  },
  {
    "domain": "quant_stats",
    "question": "Without assuming any distribution, Chebyshev's inequality says at least what proportion of observations lie within two standard deviations of the mean?",
    "options": {
      "A": "89%",
      "B": "95%",
      "C": "75%",
      "D": "50%"
    },
    "answer": "C",
    "explanation": "Chebyshev's bound is 1 - 1/k^2, so for k = 2 it is 1 - 1/4 = 75%. The 95% figure needs a normal distribution, and 89% is the bound for k = 3.",
    "id": 131
  },
  {
    "domain": "quant_stats",
    "question": "A sample of 64 monthly excess returns has a standard deviation of 4.0%. What is the standard error of the sample mean?",
    "options": {
      "A": "0.50%",
      "B": "0.062%",
      "C": "4.00%",
      "D": "32%"
    },
    "answer": "A",
    "explanation": "Standard error = s/sqrt(n) = 4.0%/8 = 0.50%. Dividing by n instead of its square root gives 0.0625%, and the sample standard deviation itself is the spread of observations, not the error of the mean.",
    "id": 132
  },
  {
    "domain": "quant_stats",
    "question": "A sample mean return is 0.8% per month with a standard error of 0.25%. Using 1.96, what is the approximate 95% confidence interval for the true mean?",
    "options": {
      "A": "0.55% to 1.05%",
      "B": "0.31% to 1.29%",
      "C": "0.00% to 1.60%",
      "D": "-0.17% to 1.77%"
    },
    "answer": "B",
    "explanation": "The interval is 0.8% +/- 1.96 x 0.25% = 0.8% +/- 0.49%, giving 0.31% to 1.29%. Using one standard error gives 0.55% to 1.05%, and doubling the margin overstates the width.",
    "id": 133
  },
  {
    "domain": "quant_stats",
    "question": "A researcher tests whether a hedge fund's alpha is zero at the 5% significance level. The null is true, but the test rejects it. This outcome is called",
    "options": {
      "A": "a Type II error",
      "B": "a sampling bias",
      "C": "a correct rejection with full power",
      "D": "a Type I error"
    },
    "answer": "D",
    "explanation": "Rejecting a true null hypothesis is a Type I error, whose probability equals the significance level. A Type II error is failing to reject a false null, and power is the chance of correctly rejecting one.",
    "id": 134
  },
  {
    "domain": "quant_stats",
    "question": "Which action reduces the probability of a Type II error for a given significance level?",
    "options": {
      "A": "Reporting the p-value instead of the test statistic",
      "B": "Increasing the sample size",
      "C": "Lowering the significance level from 5% to 1%",
      "D": "Removing the observations with the largest returns"
    },
    "answer": "B",
    "explanation": "A larger sample cuts the standard error and raises power, so a false null is rejected more often. A stricter significance level lowers power, and dropping observations or changing how the result is reported adds nothing.",
    "id": 135
  },
  {
    "domain": "quant_stats",
    "question": "A Monte Carlo study estimates a portfolio's expected shortfall using 10,000 simulated paths. Roughly how many paths are needed to cut the standard error of the estimate in half?",
    "options": {
      "A": "20,000",
      "B": "100,000",
      "C": "10,000",
      "D": "40,000"
    },
    "answer": "D",
    "explanation": "Monte Carlo standard error falls with the square root of the number of paths, so halving it requires four times as many paths, or 40,000. Doubling the paths only reduces the error by about 29%.",
    "id": 136
  },
  {
    "domain": "quant_stats",
    "question": "Which statement best describes a bootstrap analysis of a fund's historical returns?",
    "options": {
      "A": "It resamples the observed returns with replacement to approximate the sampling distribution of a statistic",
      "B": "It forecasts future returns from a regression on lagged values",
      "C": "It removes outliers from the observed returns and recomputes the mean from the remaining observations only",
      "D": "It fits a normal distribution to the returns and simulates from it"
    },
    "answer": "A",
    "explanation": "The bootstrap draws repeated samples from the data itself, so it does not require a normality assumption. Simulating from a fitted normal is parametric Monte Carlo.",
    "id": 137
  },
  {
    "domain": "quant_stats",
    "question": "A regression's Durbin-Watson statistic is 0.9. What does this most likely indicate about the residuals?",
    "options": {
      "A": "Negative serial correlation",
      "B": "No serial correlation",
      "C": "Positive serial correlation",
      "D": "Heteroskedasticity"
    },
    "answer": "C",
    "explanation": "A Durbin-Watson value near 2 indicates no first-order autocorrelation, values well below 2 indicate positive serial correlation, and values near 4 indicate negative. It does not test heteroskedasticity.",
    "id": 138
  },
  {
    "domain": "quant_stats",
    "question": "A regression of fund returns on two highly correlated factors produces large standard errors and unstable coefficients, though R-squared is high. This is a symptom of",
    "options": {
      "A": "survivorship bias",
      "B": "omitted variable bias",
      "C": "multicollinearity",
      "D": "heteroskedasticity"
    },
    "answer": "C",
    "explanation": "When explanatory variables are highly correlated, the regression cannot separate their effects, so coefficients are imprecise while overall fit stays high.",
    "id": 139
  },
  {
    "domain": "quant_stats",
    "question": "A model with 5 factors and 60 monthly observations has R-squared of 0.40. Why might an analyst report adjusted R-squared instead?",
    "options": {
      "A": "It converts the statistic into a probability that the model will predict future returns correctly",
      "B": "It removes the effect of autocorrelation in the residuals",
      "C": "It measures the correlation between the factors",
      "D": "It penalizes the addition of explanatory variables that add little explanatory power"
    },
    "answer": "D",
    "explanation": "Plain R-squared never falls as variables are added, while adjusted R-squared accounts for degrees of freedom and can decline when a variable contributes little.",
    "id": 140
  },
  {
    "domain": "quant_stats",
    "question": "In a regression of a fund's excess returns on market excess returns, a statistically significant positive intercept of 0.3% per month is best interpreted as",
    "options": {
      "A": "a monthly alpha not explained by market exposure",
      "B": "a pure risk-free return",
      "C": "the fund's average total return over the sample, which equals the market return when beta is one",
      "D": "the fund's beta to the market"
    },
    "answer": "A",
    "explanation": "The intercept in a CAPM-style regression is the return unexplained by the factor, Jensen's alpha. The slope is beta, and the average return combines alpha and beta times market return.",
    "id": 141
  },
  {
    "domain": "quant_stats",
    "question": "Coefficient of variation is defined as",
    "options": {
      "A": "variance divided by mean return",
      "B": "standard deviation divided by mean return",
      "C": "mean return divided by standard deviation",
      "D": "standard deviation multiplied by beta"
    },
    "answer": "B",
    "explanation": "The coefficient of variation scales risk by return, so a lower value means less risk per unit of expected return. Its inverse looks like a Sharpe-type ratio.",
    "id": 142
  },
  {
    "domain": "quant_stats",
    "question": "An analyst compares two funds. Fund A has a mean return of 6% and standard deviation of 9%. Fund B has a mean of 10% and standard deviation of 20%. Which fund has the lower coefficient of variation, and what is its value?",
    "options": {
      "A": "Fund A, at 0.67",
      "B": "Fund A, at 1.5",
      "C": "Fund B, at 0.50",
      "D": "Fund B, at 2.0"
    },
    "answer": "B",
    "explanation": "CV = standard deviation / mean. Fund A is 9/6 = 1.5 and Fund B is 20/10 = 2.0, so Fund A has less risk per unit of return. The values 0.67 and 0.50 are the inverted ratios (return per unit of risk).",
    "id": 143
  },
  {
    "domain": "quant_stats",
    "question": "An index of hedge funds includes only funds that survived the whole sample period. Compared with the true population, its average return is",
    "options": {
      "A": "unbiased because dropout is random",
      "B": "unaffected but its volatility is overstated",
      "C": "biased upward because failed funds with poor returns are excluded",
      "D": "biased downward because poor funds are overweighted in the index relative to their true share"
    },
    "answer": "C",
    "explanation": "Survivorship bias inflates average returns because dead funds tend to have been poor performers. It also tends to understate downside risk.",
    "id": 144
  },
  {
    "domain": "quant_stats",
    "question": "Why is the median often reported alongside the mean for a skewed or outlier-prone distribution of fund returns?",
    "options": {
      "A": "It is not pulled toward extreme observations",
      "B": "It averages the highest and lowest returns",
      "C": "It accounts for compounding",
      "D": "It adjusts the mean for fund size"
    },
    "answer": "A",
    "explanation": "A few extreme values move the mean substantially but barely change the median, so comparing them reveals skew. They coincide for symmetric distributions.",
    "id": 145
  },
  {
    "domain": "quant_stats",
    "question": "Which test is commonly applied to check whether a return series departs from normality using skewness and kurtosis?",
    "options": {
      "A": "Durbin-Watson test",
      "B": "Chow test",
      "C": "Dickey-Fuller test",
      "D": "Jarque-Bera test"
    },
    "answer": "D",
    "explanation": "Jarque-Bera combines sample skewness and excess kurtosis into a chi-square statistic. Durbin-Watson checks serial correlation, Dickey-Fuller checks for unit roots, and Chow checks structural breaks.",
    "id": 146
  },
  {
    "domain": "quant_stats",
    "question": "A time-weighted return differs from a dollar-weighted return (IRR) mainly because the time-weighted return",
    "options": {
      "A": "counts fees but leaves out investment income",
      "B": "removes the influence of the size and timing of cash flows",
      "C": "links sub-period returns arithmetically, not geometrically",
      "D": "gives larger balances more weight in the average"
    },
    "answer": "B",
    "explanation": "Time-weighted returns link sub-period returns geometrically and are insensitive to when investors add or withdraw money, which makes them the measure of manager skill. IRR is influenced by cash flow timing.",
    "id": 147
  },
  {
    "domain": "quant_stats",
    "question": "A portfolio's monthly returns for three months are +2%, -1% and +3%. What is the cumulative three-month return?",
    "options": {
      "A": "4.00%",
      "B": "3.00%",
      "C": "1.33%",
      "D": "4.01%"
    },
    "answer": "D",
    "explanation": "Cumulative return = 1.02 x 0.99 x 1.03 - 1 = 4.01%. The sum of 4.00% ignores compounding and the 1.33% figure is the arithmetic average.",
    "id": 148
  },
  {
    "domain": "quant_stats",
    "question": "A portfolio's value is $100 million at the start. It earns 10% in year one, and in year two it loses 10%. What is its value at the end of year two?",
    "options": {
      "A": "$98.0 million",
      "B": "$100.0 million",
      "C": "$99.0 million",
      "D": "$101.0 million"
    },
    "answer": "C",
    "explanation": "Year one gives 110 and year two gives 110 x 0.90 = $99.0 million. Equal gains and losses in percentage terms do not cancel, because the loss applies to a larger base.",
    "id": 149
  },
  {
    "domain": "quant_stats",
    "question": "Which feature distinguishes a lognormal distribution of asset prices from a normal distribution of prices?",
    "options": {
      "A": "Prices cannot fall below zero, and the distribution is right skewed",
      "B": "Continuous returns cannot be negative",
      "C": "Returns are bounded between -100% and +100% in each period, so prices cannot move far",
      "D": "The distribution is symmetric around the mean"
    },
    "answer": "A",
    "explanation": "If continuously compounded returns are normal, prices follow a lognormal distribution, which is bounded at zero below and skewed to the right. It is unbounded above.",
    "id": 150
  },
  {
    "domain": "quant_stats",
    "question": "A strategy has a Sharpe ratio estimated from 36 monthly observations. Which statement is correct about its precision?",
    "options": {
      "A": "Fewer observations give a more accurate estimate",
      "B": "Standard error does not depend on the sample length",
      "C": "The estimate becomes exact once it has been annualized",
      "D": "A longer track record shrinks the standard error of the ratio"
    },
    "answer": "D",
    "explanation": "Sampling error in a Sharpe estimate shrinks as the sample grows, which is why short track records give a wide range of plausible true Sharpe ratios.",
    "id": 151
  },
  {
    "domain": "quant_stats",
    "question": "An analyst notes that two series are strongly correlated and concludes one causes the other. Which statistical caution is most relevant?",
    "options": {
      "A": "A correlation above 0.5 is enough to prove a causal link",
      "B": "Correlation captures nonlinear relationships between the two series",
      "C": "Correlation does not establish causation, and a third factor may drive both",
      "D": "A high correlation means the two series have identical volatilities"
    },
    "answer": "C",
    "explanation": "Both series might respond to a shared driver, or the relation may be spurious, such as two trending series. Correlation measures linear association and says nothing about direction of cause.",
    "id": 152
  },
  {
    "domain": "quant_stats",
    "question": "The covariance matrix of N assets contains how many distinct covariance terms between different assets (excluding variances)?",
    "options": {
      "A": "N(N + 1)/2",
      "B": "N(N - 1)/2",
      "C": "N - 1",
      "D": "N^2"
    },
    "answer": "B",
    "explanation": "Each pair of assets has one covariance, so there are N(N - 1)/2 distinct pairs. N(N + 1)/2 includes the variances on the diagonal, and N^2 counts each pair twice with the diagonal.",
    "id": 153
  },
  {
    "domain": "quant_stats",
    "question": "Heteroskedasticity in the residuals of a regression most directly means that",
    "options": {
      "A": "the variance of the residuals is not constant across observations",
      "B": "the residuals are correlated over time",
      "C": "the residual mean is not zero",
      "D": "the explanatory variables are highly correlated with one another across observations"
    },
    "answer": "A",
    "explanation": "Heteroskedastic residuals have changing variance, which leaves coefficient estimates unbiased but makes the usual standard errors unreliable. Serial correlation and multicollinearity are separate problems.",
    "id": 154
  },
  {
    "domain": "quant_stats",
    "question": "A test of the hypothesis that a hedge fund's mean excess return is zero yields a p-value of 0.03. Using a 5% significance level, what is the correct conclusion?",
    "options": {
      "A": "Accept the alternative with certainty",
      "B": "Fail to reject the null hypothesis",
      "C": "The test is inconclusive until the sample is doubled",
      "D": "Reject the null hypothesis"
    },
    "answer": "D",
    "explanation": "A p-value below the significance level (0.03 < 0.05) leads to rejection of the null. Rejection supports the alternative statistically but does not prove it with certainty.",
    "id": 155
  },
  {
    "domain": "risk_performance",
    "question": "A hedge fund earned 12% last year with a standard deviation of 15%. The risk-free rate was 3%. What is its Sharpe ratio?",
    "options": {
      "A": "0.80",
      "B": "0.75",
      "C": "0.20",
      "D": "0.60"
    },
    "answer": "D",
    "explanation": "The Sharpe ratio is excess return over volatility: (12% minus 3%) divided by 15% is 0.60. Dividing the raw return by volatility gives 0.80, and using the risk-free rate as the numerator gives 0.20.",
    "id": 156
  },
  {
    "domain": "risk_performance",
    "question": "A fund returned 10% with a risk-free rate of 2%, a minimum acceptable return of 4%, and a downside deviation of 6% measured against that minimum. What is its Sortino ratio?",
    "options": {
      "A": "1.67",
      "B": "1.00",
      "C": "1.33",
      "D": "0.67"
    },
    "answer": "B",
    "explanation": "The Sortino ratio uses the minimum acceptable return, so it is (10% minus 4%) divided by 6%, or 1.00. Using the raw return gives 1.67, and using the risk-free rate in the numerator gives 1.33.",
    "id": 157
  },
  {
    "domain": "risk_performance",
    "question": "A portfolio returned 11% with a beta of 1.2 while the risk-free rate was 3%. What is its Treynor ratio?",
    "options": {
      "A": "9.20%",
      "B": "8.00%",
      "C": "6.67%",
      "D": "5.30%"
    },
    "answer": "C",
    "explanation": "Treynor equals excess return divided by beta: 8% divided by 1.2 is about 6.7%. Dividing the raw return by beta gives 9.2%, and the excess return alone is 8.0%.",
    "id": 158
  },
  {
    "domain": "risk_performance",
    "question": "A manager returned 9% against a benchmark return of 7%, with a tracking error of 4%. What is the information ratio?",
    "options": {
      "A": "2.25",
      "B": "0.50",
      "C": "1.75",
      "D": "0.22"
    },
    "answer": "B",
    "explanation": "The information ratio is active return divided by tracking error: 2% divided by 4% is 0.50. Dividing the portfolio return by tracking error gives 2.25, and using the benchmark return gives 1.75.",
    "id": 159
  },
  {
    "domain": "risk_performance",
    "question": "A portfolio earned 14% with a beta of 1.1. The risk-free rate was 3% and the market returned 10%. What is Jensen's alpha?",
    "options": {
      "A": "4.00%",
      "B": "3.00%",
      "C": "3.30%",
      "D": "0.00%"
    },
    "answer": "C",
    "explanation": "The expected return under CAPM is 3% plus 1.1 times 7%, or 10.7%, so alpha is 14% minus 10.7%, or 3.3%. Comparing with the market return gives 4.0%, and ignoring the risk-free rate gives 3.0%.",
    "id": 160
  },
  {
    "domain": "risk_performance",
    "question": "A portfolio earned 12% with a standard deviation of 18%. The market index has a standard deviation of 12% and the risk-free rate is 2%. What is the M-squared return of the portfolio?",
    "options": {
      "A": "6.7%",
      "B": "10.0%",
      "C": "13.0%",
      "D": "8.67%"
    },
    "answer": "D",
    "explanation": "Levering the portfolio to the market's risk gives a return of 2% plus the Sharpe ratio (10% divided by 18%) times 12%, or about 8.7%. The 6.7% figure is the risk premium alone, before adding back the risk-free rate.",
    "id": 161
  },
  {
    "domain": "risk_performance",
    "question": "A $200 million portfolio has a monthly standard deviation of 4% and an expected monthly return of zero. Under a normal assumption, what is the one-month 95% parametric VaR? (Use z = 1.645.)",
    "options": {
      "A": "$13.2 million",
      "B": "$15.7 million",
      "C": "$18.6 million",
      "D": "$8.0 million"
    },
    "answer": "A",
    "explanation": "VaR equals the z-score times volatility times portfolio value: 1.645 times 4% times $200 million is about $13.2 million. A z-score of 1.96 gives $15.7 million, and 2.326 (the 99% level) gives $18.6 million.",
    "id": 162
  },
  {
    "domain": "risk_performance",
    "question": "A $100 million portfolio has an expected monthly return of 1% and a monthly standard deviation of 5%. What is the one-month 95% VaR using a normal distribution with z = 1.645, measured as a loss from the starting value?",
    "options": {
      "A": "$8.2 million",
      "B": "$9.2 million",
      "C": "$5.0 million",
      "D": "$7.2 million"
    },
    "answer": "D",
    "explanation": "The loss at the 95% level is 1.645 times 5% minus the 1% expected return, or 7.225%, so VaR is about $7.2 million. Ignoring the expected return gives $8.2 million, and adding it gives $9.2 million.",
    "id": 163
  },
  {
    "domain": "risk_performance",
    "question": "A risk manager estimates a one-month VaR of $10 million and assumes independent, identically distributed monthly returns. What is the approximate one-year VaR?",
    "options": {
      "A": "$120.0 million",
      "B": "$17.3 million",
      "C": "$34.6 million",
      "D": "$24.0 million"
    },
    "answer": "C",
    "explanation": "Volatility scales with the square root of time, so the one-year VaR is $10 million times the square root of 12, or about $34.6 million. Multiplying by 12 gives $120 million, which overstates the effect.",
    "id": 164
  },
  {
    "domain": "risk_performance",
    "question": "From 100 monthly returns, the five worst losses are 15%, 11%, 9%, 8% and 7%. What is the 95% conditional VaR (expected shortfall) estimated from these five tail observations?",
    "options": {
      "A": "7.0%",
      "B": "10.0%",
      "C": "9.0%",
      "D": "15.0%"
    },
    "answer": "B",
    "explanation": "CVaR is the average loss in the tail: (15 plus 11 plus 9 plus 8 plus 7) divided by 5 is 10.0%. The 7% figure is the cutoff itself, and the 15% figure is the single worst loss.",
    "id": 165
  },
  {
    "domain": "risk_performance",
    "question": "A fund's value over six year-ends is 100, 120, 90, 110, 80 and 130. What is the maximum drawdown?",
    "options": {
      "A": "33.3%",
      "B": "38.5%",
      "C": "27.3%",
      "D": "25.0%"
    },
    "answer": "A",
    "explanation": "The largest peak-to-trough fall is from 120 to 80, or 33.3%. Measuring from the later peak of 130 to the earlier trough of 80 gives 38.5%, which reverses the order of events.",
    "id": 166
  },
  {
    "domain": "risk_performance",
    "question": "A fund's five annual returns are 8%, -4%, 6%, -2% and 10%. With a minimum acceptable return of 0%, what is the downside deviation, dividing by all five observations?",
    "options": {
      "A": "3.2%",
      "B": "2.2%",
      "C": "2.0%",
      "D": "4.0%"
    },
    "answer": "C",
    "explanation": "Only the two negative returns count: squares are 16 and 4, which sum to 20, and 20 divided by 5 is 4, whose square root is 2.0%. Dividing by two observations gives 3.2%, and dividing by four gives 2.2%.",
    "id": 167
  },
  {
    "domain": "risk_performance",
    "question": "Using the five annual returns 8%, -4%, 6%, -2% and 10% and a threshold of 0%, what is the Omega ratio?",
    "options": {
      "A": "4.0",
      "B": "0.25",
      "C": "2.7",
      "D": "1.8"
    },
    "answer": "A",
    "explanation": "Omega compares gains above the threshold to losses below it: gains total 24 and losses total 6, so the ratio is 4.0. The inverse, 0.25, flips the comparison, and 2.7 compares average gain with average loss.",
    "id": 168
  },
  {
    "domain": "risk_performance",
    "question": "Why does return smoothing in appraisal-based asset classes distort risk-adjusted performance?",
    "options": {
      "A": "It understates volatility, which inflates the Sharpe ratio",
      "B": "It overstates volatility, which depresses the Sharpe ratio",
      "C": "It raises average returns, which improves the Sharpe ratio",
      "D": "It increases correlation with bonds, which lowers the Sharpe ratio"
    },
    "answer": "A",
    "explanation": "Smoothed returns move gradually, so measured standard deviation is too low and the Sharpe ratio looks better than the economic reality. Average returns are largely unchanged.",
    "id": 169
  },
  {
    "domain": "risk_performance",
    "question": "An analyst unsmooths real estate returns with a smoothing parameter of 0.4. The observed return this period is 3% and last period's observed return was 2%. What is the unsmoothed return?",
    "options": {
      "A": "3.67%",
      "B": "2.20%",
      "C": "6.30%",
      "D": "5.00%"
    },
    "answer": "A",
    "explanation": "The formula is (observed return minus 0.4 times the prior observed return) divided by (1 minus 0.4): (3% minus 0.8%) divided by 0.6 is about 3.7%. Skipping the division gives 2.2%, and adding the lag term gives 6.3%.",
    "id": 170
  },
  {
    "domain": "risk_performance",
    "question": "A fund has a monthly Sharpe ratio of 0.20 and independent monthly returns. What is the approximate annualized Sharpe ratio?",
    "options": {
      "A": "2.40",
      "B": "0.35",
      "C": "1.20",
      "D": "0.69"
    },
    "answer": "D",
    "explanation": "Sharpe ratios scale with the square root of time, so 0.20 times the square root of 12 is about 0.69. Multiplying by 12 gives 2.40, and using the square root of 3 corresponds to a quarterly horizon.",
    "id": 171
  },
  {
    "domain": "risk_performance",
    "question": "Which ratio is best suited to judging a manager whose fund will be one holding among many in a well-diversified portfolio?",
    "options": {
      "A": "The Sharpe ratio, because it measures excess return per unit of total risk",
      "B": "The Sortino ratio, because it measures excess return per unit of upside risk",
      "C": "The Treynor ratio, because it measures excess return per unit of systematic risk",
      "D": "The Calmar ratio, because it measures return per unit of benchmark tracking"
    },
    "answer": "C",
    "explanation": "When other holdings diversify away specific risk, only market risk matters, so beta-based measures such as Treynor fit. The Sharpe ratio suits a stand-alone portfolio.",
    "id": 172
  },
  {
    "domain": "risk_performance",
    "question": "An investor evaluates a strategy that produces small steady gains and rare large losses. Why might the Sortino ratio be preferred to the Sharpe ratio?",
    "options": {
      "A": "It rewards upside volatility in the same way as downside volatility",
      "B": "It removes the effect of the risk-free rate from the calculation",
      "C": "It penalizes downside volatility rather than all volatility",
      "D": "It reflects returns that are smoothed by appraisal pricing"
    },
    "answer": "C",
    "explanation": "The Sortino ratio uses downside deviation, so it better captures the risk of rare large losses. The Sharpe ratio treats upside and downside deviations alike.",
    "id": 173
  },
  {
    "domain": "risk_performance",
    "question": "Which limitation applies to the Sharpe ratio when comparing strategies with negative skewness and fat tails?",
    "options": {
      "A": "It includes skewness and kurtosis, so it can overstate performance",
      "B": "It reflects downside losses alone, so it can understate performance",
      "C": "It captures only mean and variance, so it can overstate risk-adjusted performance",
      "D": "It depends on beta, so it is unreliable for single assets"
    },
    "answer": "C",
    "explanation": "The Sharpe ratio uses only the first two moments and ignores skewness and kurtosis, so strategies that sell tail risk can look better than they are.",
    "id": 174
  },
  {
    "domain": "risk_performance",
    "question": "Two assets have standard deviations of 10% and 20% and a correlation of 0.5. In a 50/50 portfolio, what is the portfolio standard deviation?",
    "options": {
      "A": "15.0%",
      "B": "13.23%",
      "C": "11.2%",
      "D": "17.5%"
    },
    "answer": "B",
    "explanation": "Variance is 0.25 times 100 plus 0.25 times 400 plus 2 times 0.25 times 0.5 times 10 times 20, which is 175, so the standard deviation is about 13.2%. The 15.0% figure assumes perfect correlation, and 11.2% assumes zero.",
    "id": 175
  },
  {
    "domain": "risk_performance",
    "question": "Two assets have standard deviations of 10% and 20% and a correlation of -0.5. What is the standard deviation of a 50/50 portfolio?",
    "options": {
      "A": "8.7%",
      "B": "13.2%",
      "C": "11.2%",
      "D": "7.5%"
    },
    "answer": "A",
    "explanation": "Variance is 25 plus 100 minus 50, which is 75, and its square root is about 8.7%. Ignoring the negative correlation term would give 11.2% for uncorrelated assets.",
    "id": 176
  },
  {
    "domain": "risk_performance",
    "question": "Why do diversification benefits often weaken during financial crises?",
    "options": {
      "A": "Volatilities of assets fall when investors sell risky holdings",
      "B": "Risk-free rates rise and reduce the value of correlation",
      "C": "Standard deviations become unreliable because returns turn normal",
      "D": "Correlations between risky assets tend to rise when markets fall"
    },
    "answer": "D",
    "explanation": "In stress, many assets fall together as investors sell for liquidity, so correlations rise and the diversification measured in calm periods shrinks.",
    "id": 177
  },
  {
    "domain": "risk_performance",
    "question": "A portfolio has a standard deviation of 10%. Asset A has a 40% weight and a covariance with the portfolio such that its marginal contribution to risk is 12%. What share of total portfolio risk does asset A contribute?",
    "options": {
      "A": "48%",
      "B": "40%",
      "C": "12%",
      "D": "120%"
    },
    "answer": "A",
    "explanation": "The contribution is weight times marginal contribution, 0.40 times 12%, or 4.8 percentage points, which is 48% of the 10% total. The weight alone is 40%, and 12% is the marginal contribution itself.",
    "id": 178
  },
  {
    "domain": "risk_performance",
    "question": "An investor borrows 50% of equity at 4% and invests 150% of equity in an unlevered strategy that returns 10% with a standard deviation of 12%. The risk-free rate is 4%. What is the Sharpe ratio of the levered position?",
    "options": {
      "A": "0.72",
      "B": "0.75",
      "C": "0.33",
      "D": "0.50"
    },
    "answer": "D",
    "explanation": "Levered return is 15% minus 2%, or 13%, with volatility of 18%, so the Sharpe ratio is 9% divided by 18%, or 0.50. This equals the unlevered ratio (6% over 12%), showing that leverage scales risk and return together.",
    "id": 179
  },
  {
    "domain": "risk_performance",
    "question": "An investment gains 50% in one year and loses 50% the next. What is its annualized geometric return?",
    "options": {
      "A": "-13.4%",
      "B": "0.0%",
      "C": "-25%",
      "D": "-7.5%"
    },
    "answer": "A",
    "explanation": "The two-year growth factor is 1.5 times 0.5, or 0.75, and its square root is about 0.866, which is a loss of 13.4% a year. The arithmetic mean of 0.0% hides the loss.",
    "id": 180
  },
  {
    "domain": "risk_performance",
    "question": "A strategy has an arithmetic mean return of 10% and an annual standard deviation of 20%. What is its approximate geometric return?",
    "options": {
      "A": "6.0%",
      "B": "8.00%",
      "C": "9.0%",
      "D": "12.0%"
    },
    "answer": "B",
    "explanation": "Volatility drag is about half the variance, or 0.5 times 0.04, which is 2%, so the geometric return is about 8.0%. Subtracting the full variance gives 6.0%.",
    "id": 181
  },
  {
    "domain": "risk_performance",
    "question": "A fund has an annual return of 12% and a maximum drawdown of 20%. What is its Calmar ratio?",
    "options": {
      "A": "0.60",
      "B": "1.67",
      "C": "0.40",
      "D": "2.40"
    },
    "answer": "A",
    "explanation": "The Calmar ratio is annualized return divided by maximum drawdown: 12% over 20% is 0.60. The inverse, 1.67, flips the ratio.",
    "id": 182
  },
  {
    "domain": "risk_performance",
    "question": "What is a key weakness of VaR as a risk measure?",
    "options": {
      "A": "It describes how large losses can be beyond the VaR threshold, but ignores frequency",
      "B": "It includes losses from a single asset class",
      "C": "It does not describe how large losses can be beyond the VaR threshold",
      "D": "It uses a fixed holding period of one year"
    },
    "answer": "C",
    "explanation": "VaR gives a loss level exceeded with a given probability but says nothing about the size of losses past that level, which is why CVaR is also used. It can cover many assets and horizons.",
    "id": 183
  },
  {
    "domain": "risk_performance",
    "question": "Which statement best distinguishes historical simulation VaR from parametric VaR?",
    "options": {
      "A": "Historical VaR assumes a normal distribution and uses the standard deviation",
      "B": "Historical VaR uses simulated random paths drawn from a fitted model",
      "C": "Historical VaR uses actual past returns and does not assume a normal distribution",
      "D": "Historical VaR measures losses after a fixed stress event"
    },
    "answer": "C",
    "explanation": "Historical simulation ranks actual past returns and reads off the percentile, so fat tails in the data are captured. Parametric VaR assumes a distribution, usually normal.",
    "id": 184
  },
  {
    "domain": "risk_performance",
    "question": "A risk team applies a scenario that shifts equity markets down 30% and credit spreads up 300 basis points to estimate losses. What is this technique called?",
    "options": {
      "A": "Backtesting the model",
      "B": "Stress testing",
      "C": "Risk parity",
      "D": "Unsmoothing"
    },
    "answer": "B",
    "explanation": "Stress testing estimates losses under specified extreme scenarios that may not appear in the historical sample. Backtesting compares model forecasts with realized outcomes.",
    "id": 185
  },
  {
    "domain": "risk_performance",
    "question": "Over 60 months, a fund's active returns relative to its benchmark have a sample standard deviation computed from five sample points 2%, -1%, 3%, 0% and 1%. What is the sample standard deviation of these five active returns?",
    "options": {
      "A": "1.41%",
      "B": "1.58%",
      "C": "1.00%",
      "D": "2.50%"
    },
    "answer": "B",
    "explanation": "The mean is 1%, squared deviations sum to 10, and dividing by 4 gives 2.5, so the standard deviation is about 1.58%. Dividing by 5 gives 1.41%, and 1.00% is the mean itself.",
    "id": 186
  },
  {
    "domain": "risk_performance",
    "question": "A return distribution has excess kurtosis greater than zero. What does this imply about the risk of extreme outcomes?",
    "options": {
      "A": "Extreme gains and losses occur less often than under a normal distribution",
      "B": "Extreme gains and losses occur more often than under a normal distribution",
      "C": "Losses are larger than gains, but extremes occur as often as normal",
      "D": "Returns are symmetric, so extremes are balanced by moderate outcomes"
    },
    "answer": "B",
    "explanation": "Positive excess kurtosis means fat tails: more extreme observations than a normal distribution implies, which makes normal-based VaR too optimistic.",
    "id": 187
  },
  {
    "domain": "risk_performance",
    "question": "A manager produces a 3% alpha with residual risk of 6%. What is the appraisal ratio?",
    "options": {
      "A": "0.50",
      "B": "2.00",
      "C": "0.18",
      "D": "1.50"
    },
    "answer": "A",
    "explanation": "The appraisal ratio is alpha divided by residual (non-systematic) risk: 3% over 6% is 0.50. Inverting gives 2.00.",
    "id": 188
  },
  {
    "domain": "risk_performance",
    "question": "A fund's returns are normally distributed with a mean of 8% and a standard deviation of 10%. What is the approximate probability of a negative annual return?",
    "options": {
      "A": "15.9%",
      "B": "21.2%",
      "C": "2.3%",
      "D": "27.4%"
    },
    "answer": "B",
    "explanation": "A zero return is 0.8 standard deviations below the mean, and the normal probability below a z-score of -0.8 is about 21.2%. A z-score of -1 would give 15.9%, and -2 would give 2.3%.",
    "id": 189
  },
  {
    "domain": "risk_performance",
    "question": "Annual returns are normal with a mean of 8% and a standard deviation of 10%. What range contains about 95% of outcomes?",
    "options": {
      "A": "-2% to 18%",
      "B": "-22% to 38%",
      "C": "-12% to 20%",
      "D": "-12% to 28%"
    },
    "answer": "D",
    "explanation": "About 95% of outcomes lie within two standard deviations of the mean: 8% plus or minus 20%, or -12% to 28%. The narrower range is one standard deviation, and the wider range is three.",
    "id": 190
  },
  {
    "domain": "risk_performance",
    "question": "An asset has a covariance with the market of 0.0045, and the market variance is 0.0036. What is the asset's beta?",
    "options": {
      "A": "1.250",
      "B": "0.800",
      "C": "0.630",
      "D": "2.000"
    },
    "answer": "A",
    "explanation": "Beta is covariance divided by market variance: 0.0045 over 0.0036 is 1.25. Inverting the ratio gives 0.80.",
    "id": 191
  },
  {
    "domain": "risk_performance",
    "question": "An asset has a standard deviation of 20%, the market has a standard deviation of 15%, and their correlation is 0.6. What is the asset's beta?",
    "options": {
      "A": "0.45",
      "B": "1.33",
      "C": "0.80",
      "D": "0.60"
    },
    "answer": "C",
    "explanation": "Beta equals correlation times asset volatility divided by market volatility: 0.6 times 20 over 15 is 0.80. Swapping the volatilities gives 0.45.",
    "id": 192
  },
  {
    "domain": "risk_performance",
    "question": "Why can strategies that sell out-of-the-money options show high Sharpe ratios for long periods?",
    "options": {
      "A": "Option premiums rise steadily as volatility falls in calm markets",
      "B": "Frequent small premiums keep volatility low until a rare large loss occurs",
      "C": "Short option positions have positive skewness and thin tails",
      "D": "Margin requirements remove the risk of large losses"
    },
    "answer": "B",
    "explanation": "Selling options earns steady small gains and carries a large rare loss, so measured volatility is low and Sharpe ratios look attractive until a tail event arrives.",
    "id": 193
  },
  {
    "domain": "risk_performance",
    "question": "A fund has an up-capture ratio of 110% and a down-capture ratio of 90%. What is its up/down capture ratio?",
    "options": {
      "A": "1.22",
      "B": "0.82",
      "C": "1.10",
      "D": "0.90"
    },
    "answer": "A",
    "explanation": "Dividing the up capture by the down capture gives 110 over 90, or about 1.22, meaning the fund gains more in up markets than it loses in down markets. The inverse is 0.82.",
    "id": 194
  },
  {
    "domain": "risk_performance",
    "question": "An investor suffers a 25% loss. What gain is needed to return to the starting value?",
    "options": {
      "A": "25.0%",
      "B": "40.0%",
      "C": "50.0%",
      "D": "33.3%"
    },
    "answer": "D",
    "explanation": "A 25% loss leaves 75% of the original value, and recovering needs 1 divided by 0.75, minus 1, or 33.3%. Gaining back 25% would reach only 93.75% of the start.",
    "id": 195
  },
  {
    "domain": "risk_performance",
    "question": "A fund reports a standard deviation of 6% based on appraisal-smoothed returns, and the unsmoothed estimate is 9%. By how much did smoothing understate risk?",
    "options": {
      "A": "Half of the true standard deviation",
      "B": "One quarter of the true standard deviation",
      "C": "One third of the true standard deviation",
      "D": "Two thirds of the true standard deviation"
    },
    "answer": "C",
    "explanation": "The shortfall is 3 points out of 9, which is one third of the true figure. The reported 6% is two thirds of the true value.",
    "id": 196
  },
  {
    "domain": "risk_performance",
    "question": "A portfolio manager sets a risk budget so that no single strategy contributes more than 25% of total portfolio volatility. What does this approach control?",
    "options": {
      "A": "The leverage ratio of each strategy",
      "B": "The expected return of each strategy",
      "C": "The correlation between each strategy and the benchmark, which measures diversification only",
      "D": "The concentration of risk, as distinct from the concentration of capital"
    },
    "answer": "D",
    "explanation": "A risk budget limits how much each position contributes to total risk, which can differ greatly from its capital weight. It does not set return targets or leverage.",
    "id": 197
  },
  {
    "domain": "risk_performance",
    "question": "An investor wants a measure that uses the full distribution of gains and losses relative to a threshold, without assuming normality. Which measure fits?",
    "options": {
      "A": "The Sharpe ratio",
      "B": "Jensen's alpha",
      "C": "The Treynor ratio",
      "D": "The Omega ratio"
    },
    "answer": "D",
    "explanation": "The Omega ratio uses the entire return distribution around a threshold and so captures skewness and kurtosis. The other three measures rely on means, variances and betas.",
    "id": 198
  },
  {
    "domain": "risk_performance",
    "question": "A fund's historical VaR was breached on 9 days in 250 trading days at the 99% level. Compared with the expected count, what does this suggest?",
    "options": {
      "A": "The model likely overstates risk, since about 25 breaches would be expected",
      "B": "The model likely understates risk, since only about 2.5 breaches would be expected",
      "C": "The model is accurate, since about 9 breaches would be expected",
      "D": "The model is too conservative, since no breaches would be expected"
    },
    "answer": "B",
    "explanation": "At the 99% level about 1% of 250 days, or 2.5 days, should breach VaR, so nine breaches suggest the model is too optimistic.",
    "id": 199
  },
  {
    "domain": "risk_performance",
    "question": "The return series of a hedge fund shows positive autocorrelation at lag one. What effect does this have on annualized volatility computed by the square-root-of-time rule?",
    "options": {
      "A": "It overstates true annual volatility",
      "B": "It has no effect on annual volatility",
      "C": "It converts volatility into a downside measure",
      "D": "It understates true annual volatility"
    },
    "answer": "D",
    "explanation": "Positive autocorrelation means returns persist, so risk accumulates faster than the square root of time suggests and the rule understates annual volatility.",
    "id": 200
  },
  {
    "domain": "derivatives_valuation",
    "question": "A non-dividend-paying asset trades at $100. The continuously compounded risk-free rate is 5%. What is the no-arbitrage price of a 6-month forward contract?",
    "options": {
      "A": "$102.53",
      "B": "$103.00",
      "C": "$97.53",
      "D": "$105.00"
    },
    "answer": "A",
    "explanation": "Forward price equals spot times e to the power of rT: 100 times e^0.025 is $102.53. Discounting instead of compounding, or using a full year of carry, gives a different value.",
    "id": 201
  },
  {
    "domain": "derivatives_valuation",
    "question": "A commodity has spot $80, a continuously compounded risk-free rate of 4%, storage costs of 2% per year and a convenience yield of 1% per year. What is the theoretical one-year futures price?",
    "options": {
      "A": "$85.80",
      "B": "$80.80",
      "C": "$84.10",
      "D": "$83.26"
    },
    "answer": "C",
    "explanation": "Futures price is S times e^((r + u - y)T) = 80 times e^0.05 = $84.10. Storage adds to the cost of carry while convenience yield reduces it.",
    "id": 202
  },
  {
    "domain": "derivatives_valuation",
    "question": "A stock trades at $50 and will pay a $2 dividend in six months. The annual risk-free rate is 4% with annual compounding. What is the fair price of a one-year forward contract?",
    "options": {
      "A": "$52.00",
      "B": "$50.00",
      "C": "$49.96",
      "D": "$48.95"
    },
    "answer": "C",
    "explanation": "Subtract the present value of the dividend: 2 / 1.04^0.5 = 1.96, leaving 48.04, then compound one year at 4% to get $49.96. Subtracting the dividend without discounting or compounding gives other values.",
    "id": 203
  },
  {
    "domain": "derivatives_valuation",
    "question": "A one-year European call and put on a non-dividend-paying stock have strike $100. The stock is $100, the annual risk-free rate is 5%, and the call costs $8.00. What is the put price implied by put-call parity?",
    "options": {
      "A": "$3.00",
      "B": "$3.24",
      "C": "$13.00",
      "D": "$8.00"
    },
    "answer": "B",
    "explanation": "Put = Call - S + K/(1+r) = 8 - 100 + 95.24 = $3.24. Using the undiscounted strike or simply subtracting interest ignores present value.",
    "id": 204
  },
  {
    "domain": "derivatives_valuation",
    "question": "An investor buys a call with strike $50 for a premium of $3. At expiry the underlying is $58. What is the investor's profit per share?",
    "options": {
      "A": "$5",
      "B": "$8",
      "C": "$3",
      "D": "$2"
    },
    "answer": "A",
    "explanation": "Payoff is 58 minus 50, which is $8, and subtracting the $3 premium gives a $5 profit. Ignoring the premium gives $8.",
    "id": 205
  },
  {
    "domain": "derivatives_valuation",
    "question": "An investor buys a put with strike $60 for $4. At expiry the underlying is $52. What is the investor's net profit per share?",
    "options": {
      "A": "$8",
      "B": "$0",
      "C": "$12",
      "D": "$4"
    },
    "answer": "D",
    "explanation": "Put payoff is 60 minus 52, which is $8, and net of the $4 premium the profit is $4. A profit of $8 forgets the premium.",
    "id": 206
  },
  {
    "domain": "derivatives_valuation",
    "question": "In a one-period binomial model the stock is $100 and moves to $120 or $90. The risk-free rate is 5% per period. What is the value of a call with strike $100?",
    "options": {
      "A": "$10.00",
      "B": "$11.43",
      "C": "$9.52",
      "D": "$19.05"
    },
    "answer": "C",
    "explanation": "Risk-neutral probability is (1.05 - 0.90)/(1.20 - 0.90) = 0.50. Expected payoff is 0.5 times 20 = 10, discounted at 5% gives $9.52. Using real-world probabilities or skipping the discount gives other values.",
    "id": 207
  },
  {
    "domain": "derivatives_valuation",
    "question": "In a one-period binomial model, the up factor is 1.20, the down factor is 0.90 and the risk-free rate is 5%. What is the risk-neutral probability of an up move?",
    "options": {
      "A": "0.50",
      "B": "0.60",
      "C": "0.33",
      "D": "0.75"
    },
    "answer": "A",
    "explanation": "The probability is (1 + r - d)/(u - d) = (1.05 - 0.90)/(1.20 - 0.90) = 0.50. It is not an estimate of the real chance of an up move.",
    "id": 208
  },
  {
    "domain": "derivatives_valuation",
    "question": "Which statement about risk-neutral valuation is correct?",
    "options": {
      "A": "Derivative prices equal the discounted expected payoff under the investor's real-world probabilities at the asset's required return",
      "B": "Derivative prices assume investors are indifferent to risk, so risky assets earn no premium in practice",
      "C": "Derivative prices depend on the expected return of the underlying, which investors estimate differently",
      "D": "Derivative prices equal the discounted expected payoff under probabilities that make the underlying earn the risk-free rate"
    },
    "answer": "D",
    "explanation": "Risk-neutral pricing is a computational device that follows from no-arbitrage replication. It does not claim investors are risk neutral, and the underlying's expected return does not enter the price.",
    "id": 209
  },
  {
    "domain": "derivatives_valuation",
    "question": "Holding other inputs constant, an increase in the volatility of the underlying asset has what effect on European option prices?",
    "options": {
      "A": "It raises call prices and lowers put prices",
      "B": "It raises the prices of both calls and puts",
      "C": "It lowers call prices and raises put prices",
      "D": "It leaves both unchanged because payoffs are limited to one side"
    },
    "answer": "B",
    "explanation": "Greater volatility increases the chance of large favourable moves while losses are capped at the premium, so both calls and puts gain value.",
    "id": 210
  },
  {
    "domain": "derivatives_valuation",
    "question": "Holding other inputs constant, an increase in the risk-free interest rate has what effect on European options on a non-dividend-paying stock?",
    "options": {
      "A": "Call prices fall and put prices rise",
      "B": "Call prices rise and put prices fall",
      "C": "Both call and put prices rise",
      "D": "Both call and put prices fall"
    },
    "answer": "B",
    "explanation": "Higher rates reduce the present value of the strike, which helps a call buyer and hurts a put buyer.",
    "id": 211
  },
  {
    "domain": "derivatives_valuation",
    "question": "A call option has a delta of 0.62. What is the delta of a European put with the same strike and expiry on the same non-dividend-paying stock?",
    "options": {
      "A": "-0.62",
      "B": "+0.38",
      "C": "-1.62",
      "D": "-0.38"
    },
    "answer": "D",
    "explanation": "Put delta equals call delta minus one: 0.62 - 1 = -0.38. Put deltas lie between -1 and 0.",
    "id": 212
  },
  {
    "domain": "derivatives_valuation",
    "question": "An option dealer sells 1,000 call options (each on one share) with a delta of 0.55. To be delta neutral, the dealer should:",
    "options": {
      "A": "Sell 550 shares of the underlying",
      "B": "Buy 1,000 shares of the underlying",
      "C": "Buy 550 shares of the underlying",
      "D": "Buy 450 shares of the underlying"
    },
    "answer": "C",
    "explanation": "The short calls lose 0.55 per share when the stock rises, so buying 550 shares offsets it. Selling shares would double the exposure.",
    "id": 213
  },
  {
    "domain": "derivatives_valuation",
    "question": "For a standard option, at which level of the underlying price is gamma generally the greatest?",
    "options": {
      "A": "Deep in the money, where the option behaves like the stock",
      "B": "Deep out of the money, where the premium is smallest",
      "C": "At the same level for every price, since gamma is constant",
      "D": "Near the strike (at the money), close to expiry"
    },
    "answer": "D",
    "explanation": "Gamma measures how fast delta changes. Delta moves most quickly when the option is at the money, especially near expiry.",
    "id": 214
  },
  {
    "domain": "derivatives_valuation",
    "question": "Which Greek measures the sensitivity of an option's price to a one-point change in implied volatility?",
    "options": {
      "A": "Theta",
      "B": "Rho",
      "C": "Vega",
      "D": "Gamma"
    },
    "answer": "C",
    "explanation": "Vega captures volatility sensitivity. Theta is time decay, rho is interest-rate sensitivity and gamma is the change in delta.",
    "id": 215
  },
  {
    "domain": "derivatives_valuation",
    "question": "A trader is long an at-the-money option with a month to expiry. Other inputs are unchanged. Over a quiet week the option loses value. Which Greek explains this?",
    "options": {
      "A": "Vega, or volatility sensitivity",
      "B": "Delta, or price sensitivity",
      "C": "Theta, or time decay",
      "D": "Rho, or rate sensitivity"
    },
    "answer": "C",
    "explanation": "As expiry approaches, time value erodes. This effect is measured by theta and is typically negative for a long option position.",
    "id": 216
  },
  {
    "domain": "derivatives_valuation",
    "question": "An investor enters a one-year interest rate swap as the fixed-rate receiver at 3.5% on $20 million notional, with annual settlement. The floating rate at settlement is 4.2%. What is the net payment for the investor?",
    "options": {
      "A": "Receives $140,000",
      "B": "Pays $140,000",
      "C": "Pays $840,000",
      "D": "Receives $700,000"
    },
    "answer": "B",
    "explanation": "The fixed receiver gets 3.5% and pays 4.2% on $20 million, so the net is 0.7% of $20 million, or $140,000, paid by the investor.",
    "id": 217
  },
  {
    "domain": "derivatives_valuation",
    "question": "An interest rate swap is best viewed as a portfolio of:",
    "options": {
      "A": "Put options on the floating rate for each exchange date",
      "B": "Zero-coupon bonds with the notional repaid at the end",
      "C": "Futures contracts that are marked to market daily",
      "D": "Forward contracts on the floating rate for each exchange date"
    },
    "answer": "D",
    "explanation": "Each net payment on a swap equals the payoff of a forward on the floating rate settled at the fixed rate, so the swap is a strip of forwards.",
    "id": 218
  },
  {
    "domain": "derivatives_valuation",
    "question": "The futures curve for a commodity is upward sloping, with the price of the nearby contract below that of deferred contracts. This market condition is called:",
    "options": {
      "A": "Backwardation",
      "B": "Convergence",
      "C": "Normal backwardation",
      "D": "Contango"
    },
    "answer": "D",
    "explanation": "When deferred prices exceed nearby prices the curve is in contango, usually when storage and financing costs outweigh convenience yield.",
    "id": 219
  },
  {
    "domain": "derivatives_valuation",
    "question": "A commodity futures curve is downward sloping. Which explanation is consistent with this shape?",
    "options": {
      "A": "A high convenience yield that outweighs storage and financing costs",
      "B": "Large inventories signalling excess supply and a negative convenience yield",
      "C": "Full carry in which futures exceed spot by the costs of carry",
      "D": "Storage costs larger than the risk-free rate on every contract"
    },
    "answer": "A",
    "explanation": "Backwardation implies that holding the physical commodity delivers benefits that exceed carrying costs, often when inventories are tight.",
    "id": 220
  },
  {
    "domain": "derivatives_valuation",
    "question": "Which feature distinguishes a futures contract from a forward contract?",
    "options": {
      "A": "Daily marking to market with margin posted at a clearing house",
      "B": "Customized terms negotiated directly between two counterparties",
      "C": "Settlement at maturity with no interim cash flows",
      "D": "Exposure to counterparty credit risk with no collateral"
    },
    "answer": "A",
    "explanation": "Futures are standardized, exchange-traded and settled daily through margin accounts, which reduces credit risk. Forwards are customized and typically settle at maturity.",
    "id": 221
  },
  {
    "domain": "derivatives_valuation",
    "question": "A trader is long 10 index futures contracts with a multiplier of $50. The futures price falls by 12 points in one day. What is the variation margin movement for the account?",
    "options": {
      "A": "A credit of $6,000",
      "B": "A debit of $6,000",
      "C": "A debit of $600",
      "D": "A debit of $120"
    },
    "answer": "B",
    "explanation": "Loss equals 12 points times $50 times 10 contracts, which is $6,000 debited from the margin account. Gains and losses are settled each day.",
    "id": 222
  },
  {
    "domain": "derivatives_valuation",
    "question": "A forward contract is priced at $104 in the market but the cost-of-carry model gives $102 with no other frictions. How can an arbitrageur profit?",
    "options": {
      "A": "Buy the forward, short the asset, and invest the proceeds at the risk-free rate",
      "B": "Sell the forward, borrow, buy the asset, and deliver it at maturity to lock in the gap",
      "C": "Buy the forward and the asset, then hold both until the price converges",
      "D": "Sell the forward and sell the asset short, then invest in a risk-free bond"
    },
    "answer": "B",
    "explanation": "The forward is rich relative to the model price. A cash-and-carry trade buys the asset with borrowed money and sells the forward, locking in $2 per unit.",
    "id": 223
  },
  {
    "domain": "derivatives_valuation",
    "question": "The EUR/USD spot rate is 1.10 USD per EUR. The one-year USD interest rate is 4% and the EUR rate is 2%. What is the one-year forward rate under covered interest parity?",
    "options": {
      "A": "1.0788",
      "B": "1.1220",
      "C": "1.1216",
      "D": "1.1000"
    },
    "answer": "C",
    "explanation": "The forward is spot times (1 + domestic rate)/(1 + foreign rate), which equals 1.10 times 1.04/1.02 = 1.1216. The euro carries the lower interest rate, so it trades at a forward premium against the dollar in this quote.",
    "id": 224
  },
  {
    "domain": "derivatives_valuation",
    "question": "An investor entered a long forward at $100. Now with six months to maturity, the current forward price for the same terms is $106 and the annual rate is 5%. What is the value of the investor's position?",
    "options": {
      "A": "$6.00",
      "B": "$6.06",
      "C": "$5.71",
      "D": "$5.86"
    },
    "answer": "D",
    "explanation": "Value is the present value of the price difference: 6 divided by 1.05^0.5, which is $5.86. The undiscounted $6 is the settlement difference at maturity.",
    "id": 225
  },
  {
    "domain": "derivatives_valuation",
    "question": "Under which condition is it generally optimal to exercise an American call early?",
    "options": {
      "A": "When the underlying pays no dividend and the call is deep in the money",
      "B": "When interest rates are high and the call has a long time to expiry",
      "C": "When volatility rises sharply and implied volatility is above realized volatility",
      "D": "Just before a dividend large enough that the lost dividend exceeds the interest and time value"
    },
    "answer": "D",
    "explanation": "Without dividends, an American call is worth more alive than exercised, so it behaves like a European call. A large dividend just before exercise may offset the time value.",
    "id": 226
  },
  {
    "domain": "derivatives_valuation",
    "question": "Which assumption is part of the standard Black-Scholes model for a European option?",
    "options": {
      "A": "The underlying follows geometric Brownian motion with constant volatility",
      "B": "The underlying's returns are skewed with changing volatility and jumps each day",
      "C": "The option can be exercised whenever the holder wishes before expiry at the holder's discretion",
      "D": "The risk-free rate follows a mean-reverting process during the life of the option"
    },
    "answer": "A",
    "explanation": "Black-Scholes assumes lognormal prices, constant volatility and rates, continuous trading and no frictions. Skewness and jumps are extensions.",
    "id": 227
  },
  {
    "domain": "derivatives_valuation",
    "question": "A straddle buys a call and a put with strike $50. The call costs $3 and the put costs $2. At expiry, which underlying prices produce a profit?",
    "options": {
      "A": "Between $45 and $55",
      "B": "Above $50",
      "C": "Below $45 or above $55",
      "D": "Below $48 or above $52"
    },
    "answer": "C",
    "explanation": "The total premium is $5, so the position needs a move of more than $5 from the strike in either direction: below 45 or above 55.",
    "id": 228
  },
  {
    "domain": "derivatives_valuation",
    "question": "An investor owns a stock at $80 and buys a put with strike $75 for $2. What is the maximum loss per share on the combined position at expiry?",
    "options": {
      "A": "$5",
      "B": "$7",
      "C": "$2",
      "D": "$80"
    },
    "answer": "B",
    "explanation": "Worst case the stock ends at or below 75: loss is 80 - 75 = $5 on the stock plus the $2 premium, which totals $7.",
    "id": 229
  },
  {
    "domain": "derivatives_valuation",
    "question": "Which statement about implied volatility is most accurate?",
    "options": {
      "A": "It is the volatility that makes a pricing model match the option's market price",
      "B": "It is the standard deviation of the underlying's past returns over the preceding year",
      "C": "It is the volatility the central bank expects for short-term interest rates",
      "D": "It is the discount rate applied to the option's expected payoff in the real world"
    },
    "answer": "A",
    "explanation": "Implied volatility is backed out of observed option prices. It is forward-looking and can differ from historical volatility.",
    "id": 230
  },
  {
    "domain": "derivatives_valuation",
    "question": "A commodity trades at spot $100 and its one-year futures price is $105. The continuously compounded rate is 4% and storage costs are 1.5%. What convenience yield does the market imply?",
    "options": {
      "A": "0.62%",
      "B": "10.38%",
      "C": "0.88%",
      "D": "2.50%"
    },
    "answer": "A",
    "explanation": "Solving F = S e^((r + u - y)T) gives y = r + u - ln(F/S) = 0.055 - 0.0488 = 0.62%. A small positive convenience yield explains why futures are below full carry.",
    "id": 231
  },
  {
    "domain": "derivatives_valuation",
    "question": "Keynes's theory of normal backwardation says that futures prices tend to be:",
    "options": {
      "A": "Above expected future spot prices because speculators demand compensation for storing the asset",
      "B": "Equal to expected future spot prices because arbitrage removes the premium",
      "C": "Unrelated to expected future spot prices because futures are settled each day",
      "D": "Below expected future spot prices because hedgers pay speculators a risk premium to take the other side"
    },
    "answer": "D",
    "explanation": "If producers hedge by selling futures, speculators buying them must be compensated, so futures trade below expected spot and drift up toward it.",
    "id": 232
  },
  {
    "domain": "derivatives_valuation",
    "question": "A call option has a delta of 0.40. What position in the stock makes a portfolio of 10 long calls (each on 100 shares) delta neutral?",
    "options": {
      "A": "Long 400 shares",
      "B": "Short 1,000 shares",
      "C": "Short 40 shares",
      "D": "Short 400 shares"
    },
    "answer": "D",
    "explanation": "Ten calls on 100 shares each give 1,000 shares of exposure, times 0.40 delta is 400 shares. Shorting 400 shares offsets that.",
    "id": 233
  },
  {
    "domain": "derivatives_valuation",
    "question": "An investor wants to protect a stock holding from falls below a floor, and is willing to give up gains above a cap to lower the cost. Which strategy fits?",
    "options": {
      "A": "A collar: long a put at the floor and short a call at the cap",
      "B": "A straddle: long a call and a put at the same strike",
      "C": "A covered call: long stock and a short call",
      "D": "A calendar spread: short near-dated and long far-dated options"
    },
    "answer": "A",
    "explanation": "Selling the call finances the put, creating a collar with limited downside and limited upside.",
    "id": 234
  },
  {
    "domain": "derivatives_valuation",
    "question": "In a no-arbitrage framework, which statement about the price of a derivative is correct?",
    "options": {
      "A": "It is set by the cost of a replicating portfolio, so a difference from that cost offers riskless profit",
      "B": "It is set by the expected return that investors require on the underlying asset",
      "C": "It is set by the demand of speculators, so it can differ from replication cost with no gain",
      "D": "It is set by the exchange, which adjusts it to keep total long and short positions equal"
    },
    "answer": "A",
    "explanation": "The law of one price implies a derivative must cost what its replicating portfolio costs, otherwise arbitrageurs would trade until the gap closes.",
    "id": 235
  },
  {
    "domain": "derivatives_valuation",
    "question": "A manager buys a one-month futures contract on a commodity and rolls it each month. In a contango market, how is the return from rolling expected to behave, other things equal?",
    "options": {
      "A": "The roll tends to add return because deferred contracts are bought at lower prices",
      "B": "The roll tends to be a drag since deferred contracts cost more than expiring ones",
      "C": "The roll has no effect on return because the futures price equals the spot price",
      "D": "The roll creates a gain if the commodity price falls over the roll period"
    },
    "answer": "B",
    "explanation": "In contango the new contract is more expensive, and the price converges down to spot, so rolling generates a negative roll return.",
    "id": 236
  },
  {
    "domain": "derivatives_valuation",
    "question": "A minimum variance hedge ratio uses correlation 0.90, spot volatility 20% and futures volatility 25%. What is the optimal hedge ratio?",
    "options": {
      "A": "1.12",
      "B": "0.90",
      "C": "0.72",
      "D": "0.80"
    },
    "answer": "C",
    "explanation": "The ratio is correlation times spot volatility divided by futures volatility: 0.90 times 20/25 = 0.72. Inverting the volatilities gives an incorrect hedge.",
    "id": 237
  },
  {
    "domain": "derivatives_valuation",
    "question": "The hedge ratio is 0.72, the spot position is $36 million and each futures contract has a notional value of $0.5 million. How many contracts should be sold?",
    "options": {
      "A": "72",
      "B": "52",
      "C": "50",
      "D": "36"
    },
    "answer": "B",
    "explanation": "Contracts equal 0.72 times $36 million divided by $0.5 million, which is 51.84, or about 52.",
    "id": 238
  },
  {
    "domain": "derivatives_valuation",
    "question": "A trader pays an initial margin and then receives margin calls on a futures position. What is the purpose of the maintenance margin level?",
    "options": {
      "A": "It is the balance above which the trader may withdraw profits without notice to the broker",
      "B": "It is the balance below which the trader is required to restore the account to the initial margin level",
      "C": "It is the premium paid to the exchange for the right to hold the position until expiry",
      "D": "It is the amount the clearing house pays to the trader when prices move in the trader's favour"
    },
    "answer": "B",
    "explanation": "When daily losses push the account below maintenance margin, a margin call requires a deposit to bring it back up to the initial level.",
    "id": 239
  },
  {
    "domain": "derivatives_valuation",
    "question": "Which condition ensures that a swap has zero initial value to both parties?",
    "options": {
      "A": "The fixed rate is set equal to the spot floating rate on the swap's start date",
      "B": "The fixed rate is set so the notional amount is exchanged at the start of the swap",
      "C": "The fixed rate is set so fixed and expected floating payments have equal present value",
      "D": "The fixed rate is set to the highest rate in the term structure so neither party is worse off"
    },
    "answer": "C",
    "explanation": "The par swap rate equates the present values of fixed and floating legs, so neither side pays to enter.",
    "id": 240
  },
  {
    "domain": "commodities",
    "question": "A fully collateralized commodity index investor earns 3% on Treasury bills, a 4% gain in spot prices and a roll yield of -2%. What is the approximate total return?",
    "options": {
      "A": "7%",
      "B": "9%",
      "C": "1%",
      "D": "5%"
    },
    "answer": "D",
    "explanation": "Total return is collateral yield plus spot return plus roll yield: 3 + 4 - 2 is 5%. Ignoring the negative roll gives 7%, adding it gives 9%, and leaving out the collateral gives 1%.",
    "id": 241
  },
  {
    "domain": "commodities",
    "question": "A crude oil curve is in backwardation. The front contract is $52.00 and the next contract is $51.35. What is the approximate roll yield from rolling a long position?",
    "options": {
      "A": "-1.25%",
      "B": "+0.65%",
      "C": "-0.65%",
      "D": "+1.25%"
    },
    "answer": "D",
    "explanation": "Roll yield is (front - next) divided by front: (52.00 - 51.35) divided by 52.00 is +1.25%. In backwardation a long position sells higher and buys lower, which produces a gain, so the sign is positive.",
    "id": 242
  },
  {
    "domain": "commodities",
    "question": "For a long-only futures investor, which curve shape tends to produce a positive roll yield?",
    "options": {
      "A": "Contango, because storage costs are added to the price of the next contract",
      "B": "Contango, because the new contract is bought at a lower price than the one sold",
      "C": "Backwardation, because the expiring contract sells above the new contract bought",
      "D": "A flat curve, because rolling creates a small gain from the bid-ask spread"
    },
    "answer": "C",
    "explanation": "A long investor sells the nearby contract and buys the deferred one. If the deferred contract is cheaper, as in backwardation, the roll adds return; in contango the roll costs return.",
    "id": 243
  },
  {
    "domain": "commodities",
    "question": "The spot price of a storable commodity is $80. The risk-free rate is 4%, storage costs are 3% and the convenience yield is 1%, all annual. Using simple compounding, what is the fair one-year futures price?",
    "options": {
      "A": "$84.80",
      "B": "$82.40",
      "C": "$86.40",
      "D": "$83.20"
    },
    "answer": "A",
    "explanation": "The cost-of-carry model gives F = S x (1 + r + u - y) = 80 x 1.06, which is $84.80. Adding the convenience yield instead of subtracting it gives $86.40, using the risk-free rate alone gives $83.20, and omitting storage gives $82.40.",
    "id": 244
  },
  {
    "domain": "commodities",
    "question": "A commodity trades at $50 and the one-year futures price is $51. The risk-free rate is 4% and storage cost is 2% a year. What convenience yield is implied?",
    "options": {
      "A": "2%",
      "B": "4%",
      "C": "8%",
      "D": "6%"
    },
    "answer": "B",
    "explanation": "The futures premium is 51 divided by 50 minus 1, or 2%. Setting 2% = 4% + 2% - y gives y = 4%. Treating 2% as the yield or adding the costs gives the wrong values.",
    "id": 245
  },
  {
    "domain": "commodities",
    "question": "A commodity trades at $100. Financing costs 5% and storage 2% for one year, so full carry gives $107. The one-year futures is priced at $110. What is the arbitrage profit per unit, locked in at expiry?",
    "options": {
      "A": "$10.00, by buying the commodity and selling the futures",
      "B": "$7.00, by buying the futures and storing the commodity",
      "C": "$3.00, by selling the commodity short, lending the proceeds and buying the futures",
      "D": "$3.00, by buying the commodity, storing it and selling the futures"
    },
    "answer": "D",
    "explanation": "The futures price is above the cost of carry, so a cash-and-carry trade pays: buy spot and sell futures, then deliver after one year at $110 against a cost of $107, a gain of $3.00.",
    "id": 246
  },
  {
    "domain": "commodities",
    "question": "According to the theory of storage, what happens to the convenience yield when inventories of a commodity are very low?",
    "options": {
      "A": "It stays stable, since storage costs fully determine the curve",
      "B": "It rises sharply and pushes the futures curve toward backwardation",
      "C": "It falls toward zero and pushes the futures curve toward contango",
      "D": "It turns negative, so the futures price will exceed the spot price"
    },
    "answer": "B",
    "explanation": "Scarce inventories make holding physical stock valuable, so the convenience yield increases and the spot price rises relative to deferred prices, which produces backwardation.",
    "id": 247
  },
  {
    "domain": "commodities",
    "question": "According to Keynes's normal backwardation theory, why might futures prices sit below expected future spot prices?",
    "options": {
      "A": "Convenience yield rises with maturity, so deferred prices are lower",
      "B": "Storage costs push forward prices below spot prices in most markets",
      "C": "Producers hedge by selling futures and offer speculators a risk premium",
      "D": "Speculators hedge by selling futures, so producers earn the risk premium"
    },
    "answer": "C",
    "explanation": "Under this theory commodity producers are natural short hedgers, and speculators who take the long side require compensation, so the futures price is set below the expected spot price.",
    "id": 248
  },
  {
    "domain": "commodities",
    "question": "How does the S&P GSCI weight its commodities?",
    "options": {
      "A": "Equally across the constituents, which leads to an even sector mix",
      "B": "By world production quantities, which leads to a large energy weight",
      "C": "By market capitalization of commodity producers, which favors metals",
      "D": "By trading liquidity alone, which limits the energy weight"
    },
    "answer": "B",
    "explanation": "The GSCI uses a production-weighted scheme, so heavily produced commodities such as crude oil dominate and the index is energy heavy.",
    "id": 249
  },
  {
    "domain": "commodities",
    "question": "What feature distinguishes the Bloomberg Commodity Index from production-weighted indexes?",
    "options": {
      "A": "It uses production data alone and sets energy at half of the index",
      "B": "It weights each commodity by open interest and leaves weights uncapped",
      "C": "It holds equal weights in each commodity and rebalances monthly",
      "D": "It combines liquidity and production data and caps commodity and sector weights"
    },
    "answer": "D",
    "explanation": "The Bloomberg Commodity Index blends liquidity and production weights and limits the share of any single commodity or related group, which gives a more diversified sector mix than the GSCI.",
    "id": 250
  },
  {
    "domain": "commodities",
    "question": "What is the difference between a commodity excess return index and a total return index?",
    "options": {
      "A": "The total return index adds the interest earned on collateral to the excess return",
      "B": "The total return index excludes roll yield, while the excess return index includes it",
      "C": "The excess return index tracks spot prices, while the total return index tracks futures",
      "D": "The excess return index adds the interest earned on collateral to the total return"
    },
    "answer": "A",
    "explanation": "An excess return index measures only futures price changes and rolls. A total return index adds the collateral yield, typically on Treasury bills, to represent a fully collateralized position.",
    "id": 251
  },
  {
    "domain": "commodities",
    "question": "Crude oil is $80 a barrel, gasoline is $2.60 a gallon and heating oil is $2.80 a gallon, with 42 gallons per barrel. What is the 3-2-1 crack spread per barrel of crude?",
    "options": {
      "A": "$32.00",
      "B": "$117.60",
      "C": "$109.20",
      "D": "$96.00"
    },
    "answer": "A",
    "explanation": "Two barrels of gasoline are worth 218.40, one barrel of heating oil is 117.60, for 336.00. Subtracting 240.00 of crude gives 96.00 for three barrels, or $32.00 per barrel of crude.",
    "id": 252
  },
  {
    "domain": "commodities",
    "question": "A trader holds one futures contract with an initial margin of $5,000 and a maintenance margin of $4,000. A loss of $1,200 reduces the account to $3,800. What must the trader deposit?",
    "options": {
      "A": "$200 to bring the account back to the maintenance margin",
      "B": "$1,200 to restore the account to the initial margin",
      "C": "Nothing, because the balance remains above the initial level",
      "D": "$4,000 to fund the account for the next trading day"
    },
    "answer": "B",
    "explanation": "When the balance falls below maintenance, the trader must restore it to the initial margin level, so the deposit is 5,000 - 3,800, or $1,200.",
    "id": 253
  },
  {
    "domain": "commodities",
    "question": "Crude oil futures cover 1,000 barrels. An investor sells one contract at $78.40 and the price rises to $80.90. What is the result?",
    "options": {
      "A": "A gain of $2,500",
      "B": "A loss of $25,000",
      "C": "A loss of $250",
      "D": "A loss of $2,500"
    },
    "answer": "D",
    "explanation": "The price rose $2.50 per barrel on 1,000 barrels, so a short position loses $2,500. The contract multiplier is the number of barrels per contract.",
    "id": 254
  },
  {
    "domain": "commodities",
    "question": "Many commodity futures settle by physical delivery, while others settle in cash. What is a main reason index investors avoid physical delivery?",
    "options": {
      "A": "Index rules call for holding contracts to expiry for tax reasons",
      "B": "They would need storage and transport, so they roll contracts before expiry",
      "C": "Taking delivery raises the margin that their custodian requires on the account",
      "D": "The exchange charges a delivery fee that is higher than the roll cost"
    },
    "answer": "B",
    "explanation": "Index and fund investors want price exposure and not the physical goods, so they close or roll positions ahead of the delivery period.",
    "id": 255
  },
  {
    "domain": "commodities",
    "question": "What does convergence mean for a futures contract?",
    "options": {
      "A": "The futures price approaches the exchange margin level at expiry",
      "B": "The spot price approaches the futures price as storage costs fall",
      "C": "The futures price approaches the spot price as expiry nears",
      "D": "Futures prices at each maturity become equal over time"
    },
    "answer": "C",
    "explanation": "Basis, the difference between spot and futures, shrinks to zero at delivery, since the contract then represents the commodity itself.",
    "id": 256
  },
  {
    "domain": "commodities",
    "question": "Why are commodities often described as a hedge against unexpected inflation?",
    "options": {
      "A": "Commodities earn interest that is indexed to the price level",
      "B": "Commodity prices are part of the price level and react quickly to input costs",
      "C": "Commodity returns are fixed by contract, so they rise with a price index",
      "D": "Producers pass price changes through, which supports futures prices"
    },
    "answer": "B",
    "explanation": "Commodity prices feed directly into inflation measures, and shocks that raise inflation, such as supply disruptions, often lift commodity prices at the same time.",
    "id": 257
  },
  {
    "domain": "commodities",
    "question": "What best explains the low correlation of commodity futures returns with stocks and bonds?",
    "options": {
      "A": "They are held mainly by institutions, which trade at different times of the day",
      "B": "Their prices are set by governments and regulators, so market sentiment has little effect on them",
      "C": "Their prices respond to supply and demand for physical goods, not discount rates or earnings",
      "D": "They are priced in different currencies than stocks and bonds, so correlations are lower"
    },
    "answer": "C",
    "explanation": "Commodity returns depend on physical supply shocks, weather and inventories, so the drivers differ from those of financial assets, and diversification benefits follow.",
    "id": 258
  },
  {
    "domain": "commodities",
    "question": "A commodity fund earns a 3% collateral yield, a +2% spot return and a roll yield of -4%. What is the approximate total return?",
    "options": {
      "A": "5%",
      "B": "1%",
      "C": "-1%",
      "D": "9%"
    },
    "answer": "B",
    "explanation": "Adding the three components gives 3 + 2 - 4 = 1%. Treating the roll as a gain gives 9%, and leaving out collateral gives -2%, so 5% and -1% reflect other errors.",
    "id": 259
  },
  {
    "domain": "commodities",
    "question": "Why is gold futures typically in contango rather than backwardation?",
    "options": {
      "A": "Gold storage costs nothing, so the cost of carry falls below zero over time",
      "B": "Gold is consumed quickly in industry, so the spot price carries a premium",
      "C": "Stocks above ground are large relative to annual use, so convenience yield is small",
      "D": "Gold producers hold large short positions that depress deferred prices"
    },
    "answer": "C",
    "explanation": "Because existing gold inventories are huge and gold is mostly held for investment, the convenience yield is low and the curve usually slopes upward with interest and storage costs.",
    "id": 260
  },
  {
    "domain": "commodities",
    "question": "Why do agricultural futures often show a seasonal curve shape?",
    "options": {
      "A": "Supply arrives at harvest, so old-crop prices carry a premium before new-crop supply",
      "B": "Exchanges limit price moves in harvest months, which holds the curve flat",
      "C": "Demand falls at harvest, which lowers old-crop prices below new-crop prices in the curve",
      "D": "Storage is cheaper in winter, which makes the curve slope downward year-round"
    },
    "answer": "A",
    "explanation": "A crop is produced once a year, so inventories run down before harvest and the nearby contract can carry a premium, while new-crop contracts price in the coming supply.",
    "id": 261
  },
  {
    "domain": "commodities",
    "question": "A coffee producer worries that a frost in the growing region will cut supply. Which exposure does this weather risk represent for a futures buyer?",
    "options": {
      "A": "Price spikes that help long positions and hurt short positions",
      "B": "Little price effect, since futures prices look through weather events",
      "C": "Price declines that help long positions and hurt short positions",
      "D": "Price spikes that hurt long positions and help short positions"
    },
    "answer": "A",
    "explanation": "A supply shock raises prices, so long futures gain and short futures lose. Weather is a major source of volatility in agricultural markets.",
    "id": 262
  },
  {
    "domain": "commodities",
    "question": "In April 2020 the front WTI crude futures contract settled below zero. What best explains this?",
    "options": {
      "A": "Demand for oil rose sharply, which cut the convenience yield below zero",
      "B": "Storage was nearly full, so holders of expiring contracts faced delivery with no place for oil",
      "C": "Producers were paying speculators a premium to buy crude at contract expiry that month, to clear stock",
      "D": "Exchange rules set a negative price limit during the pandemic closings of the market"
    },
    "answer": "B",
    "explanation": "As storage at the delivery point filled, holders who could not take delivery paid others to take their contracts, which shows how storage constraints can drive extreme contango at expiry.",
    "id": 263
  },
  {
    "domain": "commodities",
    "question": "A gold mining company expects to produce gold in one year and wants to lock in a selling price. Which hedge fits?",
    "options": {
      "A": "Buy shares of other mining companies",
      "B": "Buy gold futures as a hedge against inflation",
      "C": "Sell gold futures",
      "D": "Buy gold put options on equity indexes"
    },
    "answer": "C",
    "explanation": "A producer is long the physical commodity, so selling futures offsets price declines in what it will sell. The hedge gives up gains if gold rises.",
    "id": 264
  },
  {
    "domain": "commodities",
    "question": "An airline wants to protect against rising jet fuel costs over the next year. Which position fits as a hedge?",
    "options": {
      "A": "Buy crude oil or heating oil futures",
      "B": "Sell crude oil futures to lock in today's price",
      "C": "Buy gold futures as a hedge against inflation",
      "D": "Sell airline stock to reduce exposure to fuel"
    },
    "answer": "A",
    "explanation": "The airline is naturally short fuel, so buying related futures gains when fuel prices rise and offsets higher costs. Oil and heating oil are closely correlated with jet fuel.",
    "id": 265
  },
  {
    "domain": "commodities",
    "question": "What does the convenience yield represent?",
    "options": {
      "A": "The benefit of holding the physical commodity, such as avoiding supply shortages",
      "B": "The interest earned on cash held as collateral for the futures position",
      "C": "The fee that exchanges charge for holding positions through delivery",
      "D": "The profit earned from selling a futures contract above spot"
    },
    "answer": "A",
    "explanation": "Owners of physical stock can keep production running during a shortage, which is a benefit that futures holders do not receive. It enters the cost-of-carry formula with a negative sign.",
    "id": 266
  },
  {
    "domain": "commodities",
    "question": "Which statement describes a limit on how steep a contango curve can get for a storable commodity?",
    "options": {
      "A": "The price difference is capped at the convenience yield of the commodity in that period",
      "B": "The price difference is unlimited because futures prices are set by speculators",
      "C": "The price difference is capped at the margin deposit set by the exchange for the contract",
      "D": "The price difference is capped near carrying costs, because arbitrageurs buy spot and sell futures"
    },
    "answer": "D",
    "explanation": "A futures price far above spot plus carrying costs creates a cash-and-carry opportunity, which pushes prices back toward full carry. Backwardation has no equivalent limit since physical stock cannot be borrowed easily.",
    "id": 267
  },
  {
    "domain": "commodities",
    "question": "The S&P GSCI and Bloomberg Commodity Index roll their positions on a fixed schedule. What risk does a published roll schedule create?",
    "options": {
      "A": "Other traders can anticipate the trades, which can move prices near roll dates",
      "B": "The schedule lets the exchange delay settlement of the expiring contracts",
      "C": "The schedule removes the collateral yield from the index return",
      "D": "The schedule breaks the link between spot prices and the index"
    },
    "answer": "A",
    "explanation": "Large index-linked flows on known days let others trade ahead, so some investors use alternative roll methods to reduce market impact and capture better roll yield.",
    "id": 268
  },
  {
    "domain": "commodities",
    "question": "Why do production-weighted commodity indexes often show a higher share of energy than of other sectors?",
    "options": {
      "A": "Energy prices are less volatile, which raises their weight in the index",
      "B": "Energy contracts have the lowest margin, which raises their trading volume",
      "C": "Energy has a far larger dollar value of world production than metals or farm goods",
      "D": "Energy contracts have the most index-eligible futures markets of the sectors"
    },
    "answer": "C",
    "explanation": "Weights follow the dollar value of production, and global oil and gas output is worth far more than output of other commodities.",
    "id": 269
  },
  {
    "domain": "commodities",
    "question": "Why are base metals returns generally linked to the global business cycle?",
    "options": {
      "A": "Governments set base metal prices to match their inflation targets each year in most regions",
      "B": "Industrial use in construction and manufacturing drives demand, mainly in emerging economies",
      "C": "Mining supply expands quickly when prices fall, which offsets demand changes in the market",
      "D": "Base metals are held mainly as stores of value in crises"
    },
    "answer": "B",
    "explanation": "Copper, aluminum and similar metals are inputs to building and manufacturing, so their demand moves with economic growth.",
    "id": 270
  },
  {
    "domain": "commodities",
    "question": "Which factor best explains why gold sometimes rises when equity markets fall?",
    "options": {
      "A": "Investors seek it as a store of value during periods of stress",
      "B": "Mining output of gold drops quickly when stock prices decline",
      "C": "Central banks sell gold reserves to fund government deficits",
      "D": "Industrial demand for gold increases sharply during recessions"
    },
    "answer": "A",
    "explanation": "Gold has limited industrial use and a long record as a store of value, so demand can increase during financial stress and low real interest rates.",
    "id": 271
  },
  {
    "domain": "commodities",
    "question": "A futures margin deposit is best described as",
    "options": {
      "A": "a fee that is lost to the clearinghouse when the contract expires",
      "B": "a loan from the broker that earns interest for the clearinghouse",
      "C": "a down payment that gives title to the commodity",
      "D": "a performance bond that secures the position, often held as Treasury bills"
    },
    "answer": "D",
    "explanation": "Futures margin is collateral and not a purchase price, so investors can hold T-bills against positions and earn interest, which forms the collateral yield in an index return.",
    "id": 272
  },
  {
    "domain": "commodities",
    "question": "Why can short-run commodity supply respond slowly to price increases?",
    "options": {
      "A": "Producers prefer to hold output off the market when prices increase",
      "B": "Storage capacity fills quickly, which forces producers to stop output",
      "C": "New mines, wells and plantings take years, so short-run supply is inelastic",
      "D": "Governments restrict output during periods of rising prices"
    },
    "answer": "C",
    "explanation": "Capacity cannot be added overnight, so demand shocks can create large price swings before supply adjusts, which supports commodity volatility.",
    "id": 273
  },
  {
    "domain": "commodities",
    "question": "A trader buys a nearby crude oil contract and sells a deferred contract. This position is a",
    "options": {
      "A": "crack spread, which profits if refining margins decline over the period",
      "B": "calendar spread, which profits if the curve moves toward steeper contango",
      "C": "basis trade, which profits if spot prices fall faster than futures",
      "D": "calendar spread, which profits if the curve moves toward steeper backwardation"
    },
    "answer": "D",
    "explanation": "Long the near month and short the far month gains if the near contract strengthens relative to the deferred one, which is a steeper backwardation.",
    "id": 274
  },
  {
    "domain": "commodities",
    "question": "Soybeans trade at $12.00 a bushel, soybean meal at $350 per short ton and soybean oil at $0.50 per pound. One bushel yields about 0.022 tons of meal and 11 pounds of oil. What is the gross processing (crush) margin per bushel?",
    "options": {
      "A": "$0.50",
      "B": "$7.70",
      "C": "$1.20",
      "D": "$13.20"
    },
    "answer": "C",
    "explanation": "Meal is worth 350 x 0.022 = 7.70 and oil 0.50 x 11 = 5.50, for 13.20. Subtracting the 12.00 cost of the beans leaves $1.20. The 13.20 figure is the product value before the cost of the beans.",
    "id": 275
  },
  {
    "domain": "commodities",
    "question": "A natural gas futures curve shows the one-month contract at $70.00 and the two-month contract at $71.50 (index units). What is the approximate roll yield for a long investor, using the first contract as the base?",
    "options": {
      "A": "-1.5%",
      "B": "+2.1%",
      "C": "-2.1%",
      "D": "+1.5%"
    },
    "answer": "C",
    "explanation": "The curve is in contango. Roll yield is (70.00 - 71.50) divided by 70.00, or -2.1%. A long investor sells the cheaper nearby contract and buys the dearer deferred one, so the roll is a cost.",
    "id": 276
  },
  {
    "domain": "commodities",
    "question": "Why does a very low stock-to-use ratio increase price volatility in agricultural commodities?",
    "options": {
      "A": "Low inventory makes futures contracts less liquid, which forces exchanges to widen limits",
      "B": "Little inventory is left to absorb a shock, so prices must adjust sharply",
      "C": "Low inventory raises storage costs, which lifts each contract by the same amount",
      "D": "Low inventory means farmers stop hedging, which removes price information"
    },
    "answer": "B",
    "explanation": "Inventories act as a buffer; with a small buffer, a shock to production or demand must be absorbed by price changes.",
    "id": 277
  },
  {
    "domain": "commodities",
    "question": "How does owning shares of commodity producers differ from owning commodity futures?",
    "options": {
      "A": "Producer shares carry equity and operating risk, so returns follow stocks as well as commodity prices",
      "B": "Futures carry company-specific and management risk of the producers, which producer shares avoid",
      "C": "Producer shares earn the roll yield of the commodity in the same way futures do",
      "D": "Producer shares have little direct exposure to the commodity price itself"
    },
    "answer": "A",
    "explanation": "Equity of producers responds to commodity prices through earnings, but is also affected by costs, management, financing and general stock market moves, so the correlation with the commodity is imperfect.",
    "id": 278
  },
  {
    "domain": "commodities",
    "question": "In backwardation, how do futures prices relate across maturities?",
    "options": {
      "A": "Contracts at each maturity trade at the same price as spot",
      "B": "Nearby contracts trade at lower prices because of storage costs",
      "C": "Deferred contracts trade at higher prices than nearby contracts",
      "D": "Deferred contracts trade at lower prices than nearby contracts"
    },
    "answer": "D",
    "explanation": "Backwardation means the curve slopes down with maturity, which usually reflects a high convenience yield or tight supply. Contango is the upward-sloping case.",
    "id": 279
  },
  {
    "domain": "commodities",
    "question": "Why can electricity forward prices not be tied to spot prices by a simple cost-of-carry arbitrage?",
    "options": {
      "A": "Electricity has stable demand, so forward prices stay equal to spot",
      "B": "Electricity is regulated, so prices cannot be quoted in forward markets",
      "C": "Electricity is priced in kilowatts, which cannot be converted to dollars",
      "D": "Electricity cannot be stored economically, so buying and holding is unavailable"
    },
    "answer": "D",
    "explanation": "The cost-of-carry argument depends on buying and storing the asset. Without storage, forward prices reflect expected spot prices and risk premiums, and spot prices can spike when demand surges.",
    "id": 280
  },
  {
    "domain": "natural_resources_land",
    "question": "Which three sources best describe the total return of a timberland investment?",
    "options": {
      "A": "Coupon income, credit spread changes, and the prepayment speed of the underlying loans",
      "B": "Rental income, cap rate compression, and leverage applied to the property by its owner",
      "C": "Dividend yield, earnings growth, and multiple expansion in the equity market for timber stocks",
      "D": "Biological growth of the trees, timber price changes, and the manager's harvest decisions"
    },
    "answer": "D",
    "explanation": "Trees grow in volume and move into higher-value size classes, prices change, and managers choose when to harvest. These drivers differ from those of bonds, rental property or equities.",
    "id": 281
  },
  {
    "domain": "natural_resources_land",
    "question": "A timber stand holds 100,000 tons valued at $40 per ton. Over a year the volume grows 6% and the price rises to $42 per ton, with no harvest. What is the total return on the standing timber?",
    "options": {
      "A": "11.0%",
      "B": "6.0%",
      "C": "5.0%",
      "D": "11.3%"
    },
    "answer": "D",
    "explanation": "Ending value is 106,000 tons times $42 = $4.452 million against $4.0 million, a gain of 11.3%. Adding growth and price change separately, 11.0%, misses the cross term.",
    "id": 282
  },
  {
    "domain": "natural_resources_land",
    "question": "Timberland owners can defer harvest when prices are weak because the trees keep growing. This flexibility is best described as:",
    "options": {
      "A": "A forward contract that fixes the price of the timber for the remaining life of the investment",
      "B": "A credit enhancement that reduces the default risk of the timberland's financing",
      "C": "A real option embedded in the asset, with the trees acting as inventory stored on the stump",
      "D": "A hedging overlay that transfers price risk to a timber product buyer"
    },
    "answer": "C",
    "explanation": "Deferral lets the owner wait for better prices while biological growth adds value, which gives timberland an option-like feature that most financial assets lack.",
    "id": 283
  },
  {
    "domain": "natural_resources_land",
    "question": "A forest owner expects to receive $2,000,000 net from a harvest in 5 years. Using an 8% discount rate, what is the present value of the harvest?",
    "options": {
      "A": "$1,470,060",
      "B": "$2,938,656",
      "C": "$1,361,166",
      "D": "$1,200,000"
    },
    "answer": "C",
    "explanation": "Present value is 2,000,000 / 1.08^5 = $1,361,166. Compounding forward or discounting by only four years gives the wrong value.",
    "id": 284
  },
  {
    "domain": "natural_resources_land",
    "question": "The Faustmann (land expectation value) approach to timberland values land as:",
    "options": {
      "A": "The current value of standing trees alone, with no value assigned to bare land",
      "B": "The present value of an infinite series of harvest cycles, net of establishment costs",
      "C": "The average sale price of nearby parcels over the last decade, adjusted for inflation",
      "D": "The undiscounted total of future harvest revenues from one rotation"
    },
    "answer": "B",
    "explanation": "Faustmann values bare land by discounting the net income from repeated rotation cycles forever, which can be used to find the economically best rotation length.",
    "id": 285
  },
  {
    "domain": "natural_resources_land",
    "question": "The NCREIF Timberland Index is best described as:",
    "options": {
      "A": "A daily transaction-based index of listed timber company shares and their dividends over the year",
      "B": "An appraisal-based index of institutional timberland returns made up of income and gains",
      "C": "An index of futures prices for lumber delivered to major sawmills",
      "D": "A survey of forestry employment and wages published by a government agency each quarter"
    },
    "answer": "B",
    "explanation": "The index reports quarterly returns on properties held by institutional investors, built from appraisals. Appraisal smoothing therefore lowers its measured volatility.",
    "id": 286
  },
  {
    "domain": "natural_resources_land",
    "question": "Why does timberland often show low correlation with stocks and bonds?",
    "options": {
      "A": "Timberland is priced daily on exchanges where the order flow is independent of equity markets",
      "B": "Timberland is financed with equity, so interest rates do not affect the returns",
      "C": "Tree growth is biological and independent of financial markets, and the owner can delay harvest",
      "D": "Timber prices are fixed by contract at the start of each year and cannot move"
    },
    "answer": "C",
    "explanation": "Part of return comes from physical growth and harvest timing, which depend little on market sentiment. Appraisal smoothing also lowers measured correlation.",
    "id": 287
  },
  {
    "domain": "natural_resources_land",
    "question": "A timberland investment management organization (TIMO) typically:",
    "options": {
      "A": "Issues listed shares in timber and distributes its taxable income to shareholders each year",
      "B": "Acquires and manages timberland for institutions, earning management and performance fees",
      "C": "Sells lumber futures to hedge the sawmill sector against price volatility in the lumber market",
      "D": "Provides mortgage loans secured by forest property to landowners seeking to refinance"
    },
    "answer": "B",
    "explanation": "TIMOs act as managers of timberland in separate accounts or commingled funds for pension funds, endowments and similar investors, earning fees.",
    "id": 288
  },
  {
    "domain": "natural_resources_land",
    "question": "Which statement correctly compares timberland with oil and gas reserves?",
    "options": {
      "A": "Timberland is renewable and grows in volume, while oil and gas reserves are depleting",
      "B": "Both are renewable assets whose volume grows each year with no management",
      "C": "Oil and gas reserves are renewable and grow each year, while timberland is a depleting asset",
      "D": "Both are depleting assets whose value falls to zero when production begins"
    },
    "answer": "A",
    "explanation": "Trees add volume through growth, so a forest can produce income indefinitely if managed sustainably. Oil and gas wells decline as reserves are produced.",
    "id": 289
  },
  {
    "domain": "natural_resources_land",
    "question": "An acre of farmland leases for $300 per year and is valued at $6,000. What is the cap rate?",
    "options": {
      "A": "5.0%",
      "B": "20.0%",
      "C": "3.0%",
      "D": "8.0%"
    },
    "answer": "A",
    "explanation": "The capitalization rate is income divided by value: 300/6,000 = 5.0%. The ratio of value to rent, 20, is a multiple and not a rate.",
    "id": 290
  },
  {
    "domain": "natural_resources_land",
    "question": "Farmland rent is expected to be $300 per acre next year and to grow 3% per year indefinitely. With a required return of 8%, what value per acre does the growing perpetuity formula give?",
    "options": {
      "A": "$6,000",
      "B": "$3,750",
      "C": "$2,727",
      "D": "$6,180"
    },
    "answer": "A",
    "explanation": "Value equals next year's rent divided by (r - g): 300 / 0.05 = $6,000. Ignoring growth gives $3,750, and adding growth to the denominator is incorrect.",
    "id": 291
  },
  {
    "domain": "natural_resources_land",
    "question": "An acre of farmland bought at $6,000 pays $300 rent and is valued at $6,300 a year later. What is the total return?",
    "options": {
      "A": "5.0%",
      "B": "5.5%",
      "C": "15.0%",
      "D": "10.0%"
    },
    "answer": "D",
    "explanation": "Income return is 300/6,000 = 5% and appreciation is 300/6,000 = 5%, so total return is 10%. Counting only one component gives 5%.",
    "id": 292
  },
  {
    "domain": "natural_resources_land",
    "question": "A farmland investor expects interest rates to rise sharply, with no change in expected rent. What is the most likely effect on farmland values?",
    "options": {
      "A": "Values fall, because higher required returns and cap rates lower the present value of rent",
      "B": "Values rise, because higher rates raise the price of commodities grown on the land",
      "C": "Values stay the same, because rent is unchanged and farmland has no discount rate",
      "D": "Values rise, because lenders reduce the supply of competing real assets"
    },
    "answer": "A",
    "explanation": "Land is valued as the present value of future rent, so a higher discount rate with unchanged rent reduces value, other things equal.",
    "id": 293
  },
  {
    "domain": "natural_resources_land",
    "question": "Compared with annual row crops such as corn, permanent crops such as orchards and vineyards usually have:",
    "options": {
      "A": "Shorter planting cycles and lower capital needs, with income arriving in the first season",
      "B": "Longer establishment periods and higher upfront capital, with years before first income",
      "C": "Income that is fixed by government contract and independent of commodity prices in every year",
      "D": "Value that is unaffected by water availability and climate conditions across growing regions"
    },
    "answer": "B",
    "explanation": "Trees and vines take years to mature, so investors commit more capital early and wait longer for cash flow, but may earn higher incomes per acre once productive.",
    "id": 294
  },
  {
    "domain": "natural_resources_land",
    "question": "An investor owns farmland and rents it to an operator for a fixed cash rent. Compared with farming it directly, the investor has:",
    "options": {
      "A": "Higher exposure to crop price and yield swings, and a more equity-like income stream",
      "B": "The same exposure to crop outcomes as an operator, because the land is the key asset",
      "C": "No exposure to land price changes, because rent is fixed for the full term",
      "D": "Lower exposure to crop price and yield swings, and a more bond-like income stream"
    },
    "answer": "D",
    "explanation": "Fixed cash rent shifts operating risk to the tenant. Variable or crop-share leases pass more of the production and price risk to the owner.",
    "id": 295
  },
  {
    "domain": "natural_resources_land",
    "question": "Under the doctrine of prior appropriation used in many western U.S. states, water rights are generally allocated by:",
    "options": {
      "A": "Land ownership beside the water body, with neighbouring owners sharing equally",
      "B": "Population size, with municipal users receiving water ahead of every farmer in the basin",
      "C": "Seniority, so the first user to put water to beneficial use has priority in shortage",
      "D": "Annual auction, with the highest bidder in each year acquiring the right for that year"
    },
    "answer": "C",
    "explanation": "'First in time, first in right' gives senior rights priority in drought. Riparian systems, by contrast, tie rights to land adjoining the water.",
    "id": 296
  },
  {
    "domain": "natural_resources_land",
    "question": "Which statement about water as an investment is most accurate?",
    "options": {
      "A": "Water is traded on one global exchange with a single benchmark price for every region worldwide",
      "B": "Water rights are attached to land and cannot be sold apart from it by the landowner",
      "C": "Water rights can be traded apart from land, and value depends on local scarcity and priority",
      "D": "Water prices are set at the same level in every region by an international regulator"
    },
    "answer": "C",
    "explanation": "Water markets are local, and rights differ in seniority, reliability and transferability. This makes valuation specific to the basin and legal framework.",
    "id": 297
  },
  {
    "domain": "natural_resources_land",
    "question": "An ethanol plant sells ethanol at $2.20 per gallon, yields 2.8 gallons per bushel of corn, and buys corn at $5.00 per bushel. What is the gross margin per bushel, ignoring other costs?",
    "options": {
      "A": "$11.16",
      "B": "$-2.80",
      "C": "$1.23",
      "D": "$1.16"
    },
    "answer": "D",
    "explanation": "Revenue per bushel is 2.20 times 2.8 = $6.16, and subtracting the $5.00 corn cost leaves $1.16. Adding the costs or dividing does not give a margin.",
    "id": 298
  },
  {
    "domain": "natural_resources_land",
    "question": "Government blending mandates for ethanol affect biofuel investments primarily by:",
    "options": {
      "A": "Creating policy-driven demand, which makes returns sensitive to regulatory changes",
      "B": "Removing the link between biofuel prices and feedstock prices",
      "C": "Fixing the profit of every producer at a constant percentage of sales",
      "D": "Eliminating exposure to crop yields because the government buys the feedstock"
    },
    "answer": "A",
    "explanation": "Mandates support demand and prices for biofuels, so policy changes can affect profitability as much as feedstock costs.",
    "id": 299
  },
  {
    "domain": "natural_resources_land",
    "question": "In an ethanol margin, a rise in corn prices with no change in ethanol prices will:",
    "options": {
      "A": "Raise the producer's gross margin, since higher corn raises demand for ethanol",
      "B": "Leave the margin unchanged, since the plant sets output at a fixed ratio",
      "C": "Reduce the producer's gross margin, since feedstock is the largest cost",
      "D": "Raise the margin if the plant also grows its own corn"
    },
    "answer": "C",
    "explanation": "Margin equals ethanol revenue minus corn cost per bushel, so higher corn cost reduces it unless ethanol rises in step.",
    "id": 300
  },
  {
    "domain": "natural_resources_land",
    "question": "An investor in farmland wants a hedge against inflation. Why do natural resource assets often show positive inflation sensitivity?",
    "options": {
      "A": "Output prices and land rents tend to rise with the general price level over long periods",
      "B": "Their cash flows are fixed in nominal terms and therefore rise with inflation over time",
      "C": "Their prices are set by central banks to follow the consumer price index closely each year",
      "D": "Their output is exempt from price change due to long-term supply contracts across the industry"
    },
    "answer": "A",
    "explanation": "Commodity-linked output and rents can reprice as the price level rises, which supports real returns, although the relationship varies by period and asset.",
    "id": 301
  },
  {
    "domain": "natural_resources_land",
    "question": "Stumpage price refers to the price of:",
    "options": {
      "A": "Finished lumber, paid by home builders at the lumber yard",
      "B": "Timberland itself, paid per acre at a real estate transaction",
      "C": "Standing timber, paid to the landowner for the right to harvest it",
      "D": "Wood chips, paid by pulp mills for delivered material"
    },
    "answer": "C",
    "explanation": "Stumpage is what a logger pays the landowner for trees on the stump, so it is the revenue measure most relevant to a timberland owner.",
    "id": 302
  },
  {
    "domain": "natural_resources_land",
    "question": "A timberland investor can raise the value of a stand by waiting a year when:",
    "options": {
      "A": "The discount rate is greater than biological growth and price growth together",
      "B": "The stand has just been harvested and replanted at high cost",
      "C": "Lumber prices have fallen but are expected to fall further next year",
      "D": "Biological growth plus expected price growth exceeds the discount rate"
    },
    "answer": "D",
    "explanation": "Waiting earns growth in volume and price. If that combined return beats the investor's required return, deferral adds value, otherwise harvesting now is better.",
    "id": 303
  },
  {
    "domain": "natural_resources_land",
    "question": "In the U.S., a timber REIT that distributes most of its taxable income generally:",
    "options": {
      "A": "Avoids corporate-level income tax, passing the tax obligation to shareholders",
      "B": "Pays corporate tax at the full statutory rate before distributions to shareholders",
      "C": "Cannot own land and has to lease timber from other owners",
      "D": "Has to hold non-U.S. timber to qualify for tax treatment"
    },
    "answer": "A",
    "explanation": "REIT status lets qualifying companies deduct distributions, so income is taxed at the shareholder level. Timber REITs use this structure.",
    "id": 304
  },
  {
    "domain": "natural_resources_land",
    "question": "Why do NCREIF farmland and timberland returns understate true volatility?",
    "options": {
      "A": "Returns are computed using monthly futures prices that dampen shocks",
      "B": "Valuations are based on periodic appraisals that update slowly",
      "C": "Transactions are recorded daily, which averages out each price move",
      "D": "Managers hedge price risk with options that are not reflected in prices"
    },
    "answer": "B",
    "explanation": "As with other appraisal-based indices, stale values smooth returns and bias measured volatility and correlations downward.",
    "id": 305
  },
  {
    "domain": "natural_resources_land",
    "question": "Which risk is most specific to natural resource investments in forestry and agriculture?",
    "options": {
      "A": "Prepayment risk from borrowers refinancing mortgages when interest rates fall",
      "B": "Physical risks such as fire, pests, drought and storms that destroy output",
      "C": "Basis risk between a bond portfolio and the bond index it tracks",
      "D": "Counterparty risk from the clearing house of a listed futures exchange"
    },
    "answer": "B",
    "explanation": "Biological assets are exposed to weather and disease. Insurance and geographic diversification help, but the risk cannot be removed.",
    "id": 306
  },
  {
    "domain": "natural_resources_land",
    "question": "An investor compares timberland and farmland. Which statement is most accurate regarding the flexibility of timing income?",
    "options": {
      "A": "Farmland allows income to be delayed with crops still growing, while timberland is cut in the year planted",
      "B": "Both asset classes require an annual harvest, so they offer the owner the same flexibility over timing",
      "C": "Neither asset class gives the owner real control over the timing of income in a given year",
      "D": "Timberland lets harvest be delayed while trees keep growing, whereas annual crops are harvested each year"
    },
    "answer": "D",
    "explanation": "Standing timber stores value, so the owner can postpone harvests. Annual crops are harvested each season, so income timing is less flexible.",
    "id": 307
  },
  {
    "domain": "natural_resources_land",
    "question": "A timberland fund buys a property for $10.0 million, earns $0.4 million of net income during the year, and sells it for $10.8 million. What is the one-year total return?",
    "options": {
      "A": "8.0%",
      "B": "12.0%",
      "C": "4.0%",
      "D": "11.1%"
    },
    "answer": "B",
    "explanation": "Total return is income plus price change over the starting value: (0.4 + 0.8)/10.0 = 12.0%. Using only appreciation or only income omits a component, and dividing by the ending value is the wrong base.",
    "id": 308
  },
  {
    "domain": "natural_resources_land",
    "question": "A timberland owner sells a conservation easement on part of its property. What is the typical effect?",
    "options": {
      "A": "The owner receives cash now and gains extra development rights, which raises the land's value to future buyers",
      "B": "The owner receives cash now but gives up development rights, which lowers the land's value to future buyers",
      "C": "The owner pays an annual fee to the buyer in return for a permanent tax credit on harvest income",
      "D": "The owner transfers the standing timber to the buyer while keeping the full land title"
    },
    "answer": "B",
    "explanation": "An easement restricts future use, so the owner is paid for the rights surrendered, and the land is worth less in the market. Harvest may still be allowed under the terms.",
    "id": 309
  },
  {
    "domain": "natural_resources_land",
    "question": "Cellulosic (second-generation) biofuels differ from corn ethanol because they:",
    "options": {
      "A": "Use non-food feedstocks such as crop residue or woody biomass, which lessens competition with food crops",
      "B": "Use corn kernels, with higher yields per bushel than conventional ethanol plants",
      "C": "Use fossil fuel feedstocks, which cut exposure to agricultural prices",
      "D": "Use government-set feedstock prices, which remove a link to commodity markets"
    },
    "answer": "A",
    "explanation": "Cellulosic fuels convert plant material not eaten by people, which can ease the link between fuel demand and food prices, though costs have been a barrier.",
    "id": 310
  },
  {
    "domain": "infrastructure",
    "question": "Which pair correctly classifies infrastructure assets as economic or social?",
    "options": {
      "A": "Water utility is social; prison is economic",
      "B": "Airport is social; school is economic",
      "C": "Toll road is economic; public hospital is social",
      "D": "Public hospital is economic; toll road is social"
    },
    "answer": "C",
    "explanation": "Economic infrastructure supports commerce and often earns user-based revenue, such as toll roads, airports, ports, and utilities. Social infrastructure delivers public services such as schools, hospitals, and prisons, usually paid for through availability or government payments.",
    "id": 311
  },
  {
    "domain": "infrastructure",
    "question": "An investor is evaluating a new toll road that has not yet been built and has no traffic history. How is this asset classified?",
    "options": {
      "A": "Greenfield, with construction and ramp-up risk",
      "B": "Social infrastructure, with availability-based income",
      "C": "Brownfield, with stable and predictable cash flows",
      "D": "Core infrastructure, with regulated returns"
    },
    "answer": "A",
    "explanation": "Greenfield projects are built from scratch, so investors bear construction, permitting, and demand ramp-up risk. Brownfield assets already operate and have a cash flow record.",
    "id": 312
  },
  {
    "domain": "infrastructure",
    "question": "Which is the main reason brownfield infrastructure usually offers a lower expected return than greenfield?",
    "options": {
      "A": "Brownfield assets are exempt from regulatory oversight and political risk",
      "B": "Brownfield assets are financed with equity alone in the capital structure, so debt service does not arise",
      "C": "Brownfield assets have shorter lives, so total cash flows are small",
      "D": "Operating history and existing cash flows reduce construction and demand uncertainty"
    },
    "answer": "D",
    "explanation": "A brownfield asset is already built and operating, so investors face less construction risk and can observe demand. Lower risk is matched by lower expected return.",
    "id": 313
  },
  {
    "domain": "infrastructure",
    "question": "In a public-private partnership structured as a DBFO contract, what does the private partner do?",
    "options": {
      "A": "Designs the asset but leaves financing and operation to the government",
      "B": "Finances the asset and then transfers it back after construction",
      "C": "Operates the asset but is not responsible for design or building",
      "D": "Designs, builds, finances, and operates the asset for a contract term"
    },
    "answer": "D",
    "explanation": "DBFO stands for design, build, finance, and operate. The private partner takes responsibility for the life cycle of the asset and is paid under a long-term contract.",
    "id": 314
  },
  {
    "domain": "infrastructure",
    "question": "A toll road carries 25,000 vehicles per day on average at a toll of $4.00. Assuming a 365-day year, what is annual toll revenue?",
    "options": {
      "A": "$3.65 million",
      "B": "$100,000",
      "C": "$36.5 million",
      "D": "$365 million"
    },
    "answer": "C",
    "explanation": "Daily revenue is 25,000 x $4.00 = $100,000. Multiplying by 365 gives $36.5 million. Omitting the annualization leaves $100,000, and shifting the decimal place gives the other figures.",
    "id": 315
  },
  {
    "domain": "infrastructure",
    "question": "A regulated utility has a regulatory asset base (RAB) of $2,000 million, an allowed return of 6%, depreciation of $50 million, and operating costs of $80 million. Under a building-block approach, what is its allowed revenue?",
    "options": {
      "A": "$120 million",
      "B": "$200 million",
      "C": "$130 million",
      "D": "$250 million"
    },
    "answer": "D",
    "explanation": "Allowed return is 6% x $2,000 million = $120 million. Adding depreciation of $50 million and operating costs of $80 million gives $250 million. Returning only the return component or leaving out costs understates the revenue requirement.",
    "id": 316
  },
  {
    "domain": "infrastructure",
    "question": "A price-cap regulator allows tariffs to rise at inflation minus an efficiency factor X. If inflation is 3.0% and X is 1.2%, by how much may regulated prices rise?",
    "options": {
      "A": "1.2%",
      "B": "1.8%",
      "C": "3.0%",
      "D": "4.2%"
    },
    "answer": "B",
    "explanation": "Under an RPI-X rule, allowed price change is inflation minus X, so 3.0% - 1.2% = 1.8%. Adding X gives 4.2%, which reverses the efficiency incentive.",
    "id": 317
  },
  {
    "domain": "infrastructure",
    "question": "A project's cash flow available for debt service (CFADS) is $45 million and scheduled debt service is $36 million. What is the debt service coverage ratio?",
    "options": {
      "A": "0.80",
      "B": "1.25",
      "C": "9.0",
      "D": "1.80"
    },
    "answer": "B",
    "explanation": "DSCR is CFADS divided by debt service, which is 45 / 36 = 1.25. Inverting gives 0.80, which would indicate a shortfall. Lenders typically set a minimum covenant above 1.0.",
    "id": 318
  },
  {
    "domain": "infrastructure",
    "question": "A concession pays $10 million at the end of each year for three years and then reverts to the government with no residual value. At an 8% discount rate, what is the present value?",
    "options": {
      "A": "$27.83 million",
      "B": "$30.00 million",
      "C": "$23.97 million",
      "D": "$25.77 million"
    },
    "answer": "D",
    "explanation": "The present value is 10/1.08 + 10/1.1664 + 10/1.2597 = 9.259 + 8.573 + 7.938 = $25.77 million. Adding the payments undiscounted gives $30 million, and discounting from the wrong end gives the other figures.",
    "id": 319
  },
  {
    "domain": "infrastructure",
    "question": "Which revenue structure best describes an availability payment contract?",
    "options": {
      "A": "The operator keeps the fares collected from users and bears the traffic risk",
      "B": "The operator is paid based on commodity prices with no minimum payment",
      "C": "The government repays the operator's costs plus a fixed margin whatever the performance, so the operator bears no demand risk in practice",
      "D": "The government pays the operator when the asset is available at an agreed standard, not based on usage"
    },
    "answer": "D",
    "explanation": "Availability payments transfer demand risk to the public sponsor while the private party bears construction and performance risk. Payments are reduced if the asset fails to meet standards.",
    "id": 320
  },
  {
    "domain": "infrastructure",
    "question": "Which risk is borne most directly by an investor in a toll road with no minimum traffic guarantee?",
    "options": {
      "A": "Counterparty risk of a government paying availability fees",
      "B": "Exchange rate risk from foreign tourists",
      "C": "Demand or traffic risk",
      "D": "Commodity price risk on fuel sold at the roadside"
    },
    "answer": "C",
    "explanation": "Revenue depends on traffic volumes, which depend on economic growth, alternatives, and tolls. If a minimum-revenue guarantee were provided, demand risk would shift to the grantor.",
    "id": 321
  },
  {
    "domain": "infrastructure",
    "question": "What typically happens to an infrastructure concession at the end of its term?",
    "options": {
      "A": "The investor keeps the asset and its cash flows indefinitely",
      "B": "The asset reverts to the government or grantor, usually at little or no cost",
      "C": "The asset is sold on the public market to the highest bidder, and the proceeds go to the investor",
      "D": "The grantor pays the investor the original construction cost"
    },
    "answer": "B",
    "explanation": "A concession is a right to operate for a fixed period. At expiry the asset returns to the grantor, which is why valuation uses finite cash flows and no terminal value.",
    "id": 322
  },
  {
    "domain": "infrastructure",
    "question": "An infrastructure asset generates $10 million of free cash flow next year, expected to grow at 2% forever. The required return is 7%. What is its value using a growing perpetuity?",
    "options": {
      "A": "$142.9 million",
      "B": "$100 million",
      "C": "$200 million",
      "D": "$500 million"
    },
    "answer": "C",
    "explanation": "Value = cash flow next year / (r - g) = 10 / (0.07 - 0.02) = $200 million. Dividing by r alone gives $142.9 million, ignoring growth. Dividing by g alone gives $500 million.",
    "id": 323
  },
  {
    "domain": "infrastructure",
    "question": "Which feature makes many regulated infrastructure assets partly resistant to inflation?",
    "options": {
      "A": "Tariffs or allowed revenues are linked to an inflation index",
      "B": "Costs are fixed by contract for the full life of the asset",
      "C": "Revenues are paid in a foreign currency with stable prices, which removes the effect of inflation",
      "D": "Debt is raised at a fixed rate and is rarely refinanced"
    },
    "answer": "A",
    "explanation": "Many regulated and contracted assets have tariffs indexed to inflation, so revenue rises with prices. This helps preserve real returns, though the link is imperfect.",
    "id": 324
  },
  {
    "domain": "infrastructure",
    "question": "Why do listed infrastructure securities usually show a higher correlation with equity markets than private infrastructure funds report?",
    "options": {
      "A": "Their cash flows come from equity dividends in unrelated companies",
      "B": "They hold riskier assets than private funds do",
      "C": "They are required by law to match the index of the broad equity market and so move one for one with it",
      "D": "They are priced daily by the market, while private funds report appraisal-based values that smooth returns"
    },
    "answer": "D",
    "explanation": "Daily market prices reflect investor sentiment, while private valuations are updated infrequently and smoothed. The underlying assets can be the same, but reported correlation differs.",
    "id": 325
  },
  {
    "domain": "infrastructure",
    "question": "In project finance, what is a special purpose vehicle (SPV)?",
    "options": {
      "A": "A rating agency that sets the discount rate for concession projects and publishes the required return each year",
      "B": "A government agency that backs the payments to private investors",
      "C": "A separate legal entity that holds the project's assets, contracts, and debt, isolating it from the sponsors",
      "D": "A fund that invests in listed infrastructure securities"
    },
    "answer": "C",
    "explanation": "The SPV owns the project and is the borrower. Lenders look to project cash flows rather than the sponsors' balance sheets, which is the basis of non-recourse financing.",
    "id": 326
  },
  {
    "domain": "infrastructure",
    "question": "Which classification of infrastructure investing generally carries the highest expected return and risk?",
    "options": {
      "A": "Opportunistic or value-added greenfield projects with development risk",
      "B": "Core assets with regulated or contracted cash flows",
      "C": "Social infrastructure with availability payments from a government",
      "D": "Listed utilities with stable dividends and low sensitivity to equity market swings"
    },
    "answer": "A",
    "explanation": "Return expectations rise with construction, demand, and leverage risk. Core assets with stable, regulated cash flows sit at the low end, and greenfield or opportunistic projects at the high end.",
    "id": 327
  },
  {
    "domain": "infrastructure",
    "question": "Which feature is most typical of a core infrastructure investment?",
    "options": {
      "A": "A short-term trading strategy aiming to exploit price differences between exchanges",
      "B": "Stable, long-term cash flows from regulated or contracted revenue with low volatility",
      "C": "Development of new assets with no revenue history and a long ramp-up period",
      "D": "High-growth technology revenues with unpredictable demand"
    },
    "answer": "B",
    "explanation": "Core infrastructure has stable, inflation-linked or contracted income and is usually brownfield. Higher return categories take on development and volatility.",
    "id": 328
  },
  {
    "domain": "infrastructure",
    "question": "A construction contract in a greenfield project is a fixed-price, date-certain turnkey contract. Which risk does it primarily shift to the contractor?",
    "options": {
      "A": "Cost overrun and delay risk during construction",
      "B": "Traffic demand risk after the asset opens",
      "C": "Interest rate risk on the long-term debt",
      "D": "Regulatory tariff risk that arises during the operating phase of the asset"
    },
    "answer": "A",
    "explanation": "A fixed-price, date-certain contract makes the contractor bear overruns and liquidated damages for delay. Demand, tariff, and rate risks remain with the project company.",
    "id": 329
  },
  {
    "domain": "infrastructure",
    "question": "An operator has a take-or-pay contract with a customer for a pipeline. What does this mean?",
    "options": {
      "A": "The customer pays for a minimum capacity whether or not it uses the pipeline",
      "B": "The operator pays the customer if volumes fall short of the contracted amount each year",
      "C": "The customer pays for the volume of product actually shipped",
      "D": "The customer takes ownership of the pipeline after the first payment"
    },
    "answer": "A",
    "explanation": "Take-or-pay contracts secure minimum revenue regardless of throughput, which transfers volume risk to the customer. This feature supports a bond-like cash flow profile.",
    "id": 330
  },
  {
    "domain": "infrastructure",
    "question": "Why is a discount rate for an operating, contracted infrastructure asset usually lower than for the same asset during construction?",
    "options": {
      "A": "Operating assets pay no taxes and need no maintenance spending",
      "B": "Inflation decreases after the asset starts operating",
      "C": "Construction adds cost, schedule, and ramp-up risk that falls away once operating cash flows are proven",
      "D": "Lenders charge higher interest rates once construction is completed because the asset is then more heavily used"
    },
    "answer": "C",
    "explanation": "Risk falls as the asset moves from construction to stable operation, so investors accept a lower return. Some project analysis applies different rates by phase.",
    "id": 331
  },
  {
    "domain": "infrastructure",
    "question": "A private infrastructure fund reports a standard deviation of returns of 6%, while the listed infrastructure index has 15%. What is the most likely explanation for the gap?",
    "options": {
      "A": "Listed infrastructure holds assets in different countries from private funds",
      "B": "Appraisal-based valuation smooths reported private returns and understates true volatility",
      "C": "Private infrastructure assets have much lower economic risk than listed assets",
      "D": "Private funds use more leverage than listed companies, which lowers their measured risk"
    },
    "answer": "B",
    "explanation": "Appraised values lag market changes, so reported volatility is biased downward. Unsmoothing the series gives a more reliable estimate of risk.",
    "id": 332
  },
  {
    "domain": "infrastructure",
    "question": "Which statement best describes how leverage affects equity returns in project-financed infrastructure?",
    "options": {
      "A": "Leverage lowers the cost of equity to below the cost of debt",
      "B": "Leverage reduces equity risk because lenders share in the losses",
      "C": "Leverage is limited because infrastructure cash flows are volatile and lenders therefore ask for large equity cushions",
      "D": "Stable contracted cash flows support high leverage, which increases equity returns but also equity risk"
    },
    "answer": "D",
    "explanation": "Predictable cash flows allow debt of a large share of the capital structure. Leverage magnifies returns and risk for the equity investors, since debt service is paid first.",
    "id": 333
  },
  {
    "domain": "infrastructure",
    "question": "An investor buys an airport concession and expects passenger numbers to be sensitive to economic cycles. Which classification of risk is most relevant?",
    "options": {
      "A": "Commodity price risk in the price of aviation fuel sold on site",
      "B": "Demand risk linked to GDP and travel patterns",
      "C": "Credit risk of a government availability payment",
      "D": "Construction risk of a new greenfield terminal"
    },
    "answer": "B",
    "explanation": "Airport revenue depends on passenger volumes that follow the economy. The structure is user-pay, so demand risk is primary, unlike social infrastructure with availability payments.",
    "id": 334
  },
  {
    "domain": "infrastructure",
    "question": "What is a mini-perm loan in project finance and what risk does it create?",
    "options": {
      "A": "A short-term loan with a final bullet maturity after a few years, creating refinancing risk",
      "B": "A government loan with fixed repayment, creating little risk for the borrower",
      "C": "A loan repaid using equity from sponsors, creating dilution risk",
      "D": "A loan that is repaid by cash flows during construction, creating prepayment risk"
    },
    "answer": "A",
    "explanation": "Mini-perm structures amortize over a long profile but mature earlier, so the borrower must refinance. If markets are weak at that time, the equity can be hurt.",
    "id": 335
  },
  {
    "domain": "infrastructure",
    "question": "Which describes the difference between a concession and a regulated asset in infrastructure?",
    "options": {
      "A": "A concession is a time-limited right with contractual terms, while a regulated asset earns returns set by a regulator on an asset base",
      "B": "A concession is social infrastructure, while a regulated asset is economic",
      "C": "A concession is owned forever by the investor, while a regulated asset is owned by the regulator",
      "D": "A concession is financed by equity, while a regulated asset uses debt"
    },
    "answer": "A",
    "explanation": "Concessions are defined by a contract with a finite term. Regulated assets, such as utilities, are usually owned indefinitely, and the regulator sets allowed revenue or price.",
    "id": 336
  },
  {
    "domain": "infrastructure",
    "question": "A regulator resets tariffs and lowers the allowed return on the RAB from 6.0% to 5.0%. The RAB is $1,500 million. By how much does the allowed return component of revenue fall each year?",
    "options": {
      "A": "$15 million",
      "B": "$90 million",
      "C": "$75 million",
      "D": "$1.5 million"
    },
    "answer": "A",
    "explanation": "The change is 1.0% x $1,500 million = $15 million. The allowed returns are $90 million at 6.0% and $75 million at 5.0%, and the difference is the fall.",
    "id": 337
  },
  {
    "domain": "infrastructure",
    "question": "Which index-linked feature of an inflation-linked availability payment protects investors most directly?",
    "options": {
      "A": "Payments rise with a consumer price index, preserving real revenue",
      "B": "Payments are fixed in nominal terms for the full contract",
      "C": "Payments fall when usage rises, protecting the grantor from a rise in traffic volumes",
      "D": "Payments are determined by commodity indexes in the region"
    },
    "answer": "A",
    "explanation": "Indexation of payments to inflation helps keep real revenue constant, matching the rising operating costs and inflation-linked debt that some projects use.",
    "id": 338
  },
  {
    "domain": "infrastructure",
    "question": "A sponsor invests $100 million of equity in a greenfield project and receives no distributions in years 1 to 3 while construction is under way, followed by growing yields. What pattern does this produce in cumulative cash flows?",
    "options": {
      "A": "A reverse J-curve, with large early profits and later losses",
      "B": "A J-curve, with negative cash flows early and positive later",
      "C": "A flat line at zero for the full life of the project",
      "D": "A straight upward line from the first day of the investment"
    },
    "answer": "B",
    "explanation": "Greenfield projects require upfront capital and generate cash only after completion. Cumulative cash flows dip first and then rise, the J-curve typical of private infrastructure funds.",
    "id": 339
  },
  {
    "domain": "infrastructure",
    "question": "Which risk is most closely associated with long-term infrastructure contracts with governments, such as when a new administration changes tariffs or cancels a license?",
    "options": {
      "A": "Currency risk from using one currency",
      "B": "Political and regulatory risk",
      "C": "Idiosyncratic equity risk",
      "D": "Basis risk from futures hedges"
    },
    "answer": "B",
    "explanation": "Infrastructure often depends on government permits, licenses, and tariffs, so political change can alter economics. Contract terms, arbitration rights, and insurance help mitigate it.",
    "id": 340
  },
  {
    "domain": "infrastructure",
    "question": "An investor wants a stable yield with low sensitivity to the business cycle. Which infrastructure subsector is most suitable?",
    "options": {
      "A": "Start-up airline operating new routes",
      "B": "Merchant power plant selling at spot electricity prices",
      "C": "Regulated water utility with inflation-linked tariffs",
      "D": "Greenfield port with uncertain cargo volumes"
    },
    "answer": "C",
    "explanation": "Regulated water has inelastic demand and regulated revenue. Merchant plants, new ports, and airlines have price or volume risk that depends on the cycle.",
    "id": 341
  },
  {
    "domain": "infrastructure",
    "question": "An infrastructure investor's equity holds a 20-year concession with cash flows of $12 million per year, and the investor pays $100 million. The discount rate is 10%. Which is the best conclusion?",
    "options": {
      "A": "The present value requires a terminal value beyond year twenty",
      "B": "The present value of the cash flows is about $60 million, so the asset is overpriced",
      "C": "The present value of the cash flows is about $102 million, so the price is close to fair value",
      "D": "The present value of the cash flows is $240 million, so the asset is a bargain"
    },
    "answer": "C",
    "explanation": "The 20-year annuity factor at 10% is about 8.514, so PV = 12 x 8.514 = about $102.2 million. A finite concession needs no terminal value, and the price of $100 million is close to that value.",
    "id": 342
  },
  {
    "domain": "infrastructure",
    "question": "Which of the following is a typical reason infrastructure is considered a diversifier within an alternative portfolio?",
    "options": {
      "A": "Infrastructure prices are set daily by public exchanges, which makes returns very volatile",
      "B": "Cash flows are tied to long-term contracts or regulation rather than to equity market sentiment",
      "C": "Infrastructure returns are strongly negatively correlated with other assets",
      "D": "Infrastructure has no exposure to interest rates or inflation"
    },
    "answer": "B",
    "explanation": "Contracted or regulated revenue can be only loosely related to equity market swings, which helps diversification, although discount rates still link values to interest rates.",
    "id": 343
  },
  {
    "domain": "infrastructure",
    "question": "A tariff on a regulated pipeline is set so that the operator earns a fair return on its invested capital after operating costs. What is this approach called?",
    "options": {
      "A": "Rate-of-return or cost-of-service regulation",
      "B": "Merchant pricing based on spot market rates",
      "C": "Availability payment regulation",
      "D": "Price-cap regulation based on inflation minus X"
    },
    "answer": "A",
    "explanation": "Rate-of-return regulation sets revenue to cover costs and a fair return on capital. A price cap instead limits price growth and rewards cost savings.",
    "id": 344
  },
  {
    "domain": "infrastructure",
    "question": "A country's government sells a 30-year lease on an existing airport to a private operator to raise funds. What is this transaction commonly called?",
    "options": {
      "A": "A leveraged buyout of a listed company by a financial sponsor, with debt",
      "B": "A merchant power purchase",
      "C": "A greenfield development",
      "D": "Asset privatization or recycling through a concession"
    },
    "answer": "D",
    "explanation": "Governments often lease existing assets to private investors for an upfront payment, which can be reinvested in new projects. For the investor the asset is brownfield.",
    "id": 345
  },
  {
    "domain": "infrastructure",
    "question": "Which of the following is a typical cash yield profile for core brownfield infrastructure compared with greenfield?",
    "options": {
      "A": "Negative current yield, funded by capital calls from lenders",
      "B": "Yield that varies with commodity prices for each project and is higher in the first decade",
      "C": "Higher current yield from operating cash flows, with lower capital growth potential",
      "D": "Zero current yield for the first decade, with high growth afterward"
    },
    "answer": "C",
    "explanation": "Brownfield assets pay out cash from the start, so income is a larger share of total return. Greenfield assets produce little or no cash before completion, and more return comes from value creation.",
    "id": 346
  },
  {
    "domain": "infrastructure",
    "question": "Which statement about social infrastructure PPPs is correct?",
    "options": {
      "A": "Revenue is linked to the price of oil and gas",
      "B": "Revenue is earned from the sale of electricity at spot prices",
      "C": "Revenue depends mostly on user fees set by market demand, so volume risk sits with the investor",
      "D": "Revenue is typically an availability payment from a public authority subject to performance deductions"
    },
    "answer": "D",
    "explanation": "Hospitals, schools, and similar assets are paid for by the public sector. Payments depend on the asset being available and meeting service standards, with deductions for poor performance.",
    "id": 347
  },
  {
    "domain": "infrastructure",
    "question": "An infrastructure fund lists its assets at appraised values annually, and a manager marks an asset up 4% in a year when comparable listed utilities fall 15%. What is the most likely issue to flag?",
    "options": {
      "A": "Listed utilities are a perfect benchmark for the private asset",
      "B": "Annual valuations remove most uncertainty about asset value and track market prices closely",
      "C": "Appraisal smoothing may hide losses and delay recognition of market changes",
      "D": "The asset is likely to have a higher return than listed utilities"
    },
    "answer": "C",
    "explanation": "Appraised values update slowly and rely on manager inputs, so they may lag market declines. This reduces measured volatility and can overstate diversification.",
    "id": 348
  },
  {
    "domain": "infrastructure",
    "question": "Which factor most directly increases the risk of a project finance loan not being repaid?",
    "options": {
      "A": "A fixed-price construction contract with a strong contractor",
      "B": "A DSCR close to or below 1.0 in the operating phase",
      "C": "Revenues paid by a highly rated government",
      "D": "A long concession life with inflation-linked revenue"
    },
    "answer": "B",
    "explanation": "A coverage ratio near 1.0 means cash flow barely covers debt service, so a small shortfall causes default. The other items reduce risk.",
    "id": 349
  },
  {
    "domain": "infrastructure",
    "question": "An investor wants to compare two infrastructure investments. Project X has an IRR of 11% with high demand risk, and project Y has an IRR of 9% with contracted availability payments. Which is the best interpretation?",
    "options": {
      "A": "Y is better because contracted payments have little risk and so deliver the higher return",
      "B": "X is better because a higher IRR means a better investment",
      "C": "The two have the same expected return since both are infrastructure",
      "D": "X's higher IRR compensates for greater risk, so the choice depends on risk tolerance"
    },
    "answer": "D",
    "explanation": "Expected return should be compared with risk. The higher IRR on X reflects demand risk, and Y has more predictable cash flows. Neither is superior without considering the investor's objectives.",
    "id": 350
  },
  {
    "domain": "real_estate",
    "question": "A shopping center produced net operating income of $2.4 million last year and sold for $40 million. What cap rate does the price imply?",
    "options": {
      "A": "6.0%",
      "B": "6.7%",
      "C": "16.7%",
      "D": "5.0%"
    },
    "answer": "A",
    "explanation": "Cap rate equals NOI divided by price, so 2.4 divided by 40 gives 6.0%. The 16.7% figure is price divided by NOI, which is a multiple and not a rate, and the other two values come from using a wrong numerator or denominator.",
    "id": 351
  },
  {
    "domain": "real_estate",
    "question": "An office building has stabilized NOI of $1.8 million and comparable sales support a cap rate of 7.5%. What value does the direct capitalization approach indicate?",
    "options": {
      "A": "$21.2 million",
      "B": "$24.0 million",
      "C": "$13.5 million",
      "D": "$27.7 million"
    },
    "answer": "B",
    "explanation": "Value equals NOI divided by the cap rate: 1.8 divided by 0.075 is $24.0 million. Using 6.5% or 8.5% would give the two nearby values, and multiplying NOI by the cap rate gives a meaningless $13.5 million.",
    "id": 352
  },
  {
    "domain": "real_estate",
    "question": "An apartment property has potential gross income of $1,000,000, a vacancy and collection loss of 8%, other income of $20,000 and operating expenses of $310,000. What is its NOI?",
    "options": {
      "A": "$710,000",
      "B": "$630,000",
      "C": "$610,000",
      "D": "$690,000"
    },
    "answer": "B",
    "explanation": "Effective gross income is 1,000,000 less 80,000 of vacancy plus 20,000 of other income, or 940,000. Subtracting 310,000 of operating expenses leaves 630,000. The other answers skip the vacancy deduction, the other income, or both.",
    "id": 353
  },
  {
    "domain": "real_estate",
    "question": "A lender requires a minimum debt service coverage ratio of 1.25. The property earns NOI of $2.0 million a year. What is the largest annual debt service the lender will accept?",
    "options": {
      "A": "$2.50 million",
      "B": "$1.50 million",
      "C": "$1.60 million",
      "D": "$1.25 million"
    },
    "answer": "C",
    "explanation": "DSCR equals NOI divided by debt service, so maximum debt service is NOI divided by the required ratio: 2.0 divided by 1.25 is $1.60 million. Multiplying by 1.25 gives $2.50 million, which would produce a coverage ratio below one.",
    "id": 354
  },
  {
    "domain": "real_estate",
    "question": "A buyer pays $42 million for a building that appraises at $45 million. The lender advances $31.5 million based on the appraised value. What is the loan-to-value ratio on that basis?",
    "options": {
      "A": "70.0%",
      "B": "30.0%",
      "C": "142.9%",
      "D": "75.0%"
    },
    "answer": "A",
    "explanation": "LTV equals the loan divided by the value the lender uses, here the appraisal: 31.5 divided by 45 is 70.0%. Dividing by the price gives 75.0%, 30.0% is the equity share, and 142.9% inverts the ratio.",
    "id": 355
  },
  {
    "domain": "real_estate",
    "question": "A property has NOI of $3.2 million and a price of $50 million. A lender offers a $40 million loan. What is the debt yield?",
    "options": {
      "A": "12.5%",
      "B": "8.0%",
      "C": "6.4%",
      "D": "80.0%"
    },
    "answer": "B",
    "explanation": "Debt yield is NOI divided by the loan amount, 3.2 divided by 40, or 8.0%. The 6.4% figure is the cap rate, 12.5% inverts the ratio and 80.0% is the loan-to-value ratio.",
    "id": 356
  },
  {
    "domain": "real_estate",
    "question": "An investor buys a property for $10 million with NOI of $700,000. A $6 million interest-only loan carries a 5% rate. What is the first-year cash-on-cash return on equity?",
    "options": {
      "A": "10.0%",
      "B": "17.5%",
      "C": "7.0%",
      "D": "6.7%"
    },
    "answer": "A",
    "explanation": "Equity is 4 million. Interest is 300,000, so cash flow after debt service is 400,000, and 400,000 divided by 4 million is 10.0%. The 7.0% figure is the unlevered yield, and the others use the wrong numerator or the loan as the base.",
    "id": 357
  },
  {
    "domain": "real_estate",
    "question": "A buyer finances an office building with a 6.0% interest-only loan. The going-in cap rate is 5.0% and rents are expected to stay flat. How does the loan affect the equity return compared with buying all-equity?",
    "options": {
      "A": "It raises the levered return, because the lender shares the property's risk of loss",
      "B": "It raises the levered return, because interest is a deductible expense for the owner",
      "C": "It leaves the return unchanged, because debt and equity returns offset",
      "D": "It lowers the levered return, since borrowing costs more than the property yields"
    },
    "answer": "D",
    "explanation": "When the cost of debt is above the property yield and there is no growth, leverage is negative and the equity yield falls below the unlevered yield. A tax deduction does not turn a 5.0% asset financed at 6.0% into a gain.",
    "id": 358
  },
  {
    "domain": "real_estate",
    "question": "Which description fits a repeat-sales real estate price index?",
    "options": {
      "A": "It averages appraised values of a fixed pool of properties owned by institutional investors",
      "B": "It reports the median price of closed sales in each period without adjusting for quality",
      "C": "It regresses prices on size, age and location so each attribute gets its own implied value",
      "D": "It tracks price changes of properties that sold more than once, which controls for quality"
    },
    "answer": "D",
    "explanation": "A repeat-sales index controls for quality by comparing the same property with itself, but its sample is limited to properties that traded twice. The regression description is a hedonic index, and the appraisal pool describes the NCREIF Property Index.",
    "id": 359
  },
  {
    "domain": "real_estate",
    "question": "Appraisal-based real estate returns are smoothed. What is the usual effect on measured performance statistics?",
    "options": {
      "A": "Volatility and correlation with equities are understated, so the Sharpe ratio looks high",
      "B": "The mean return is distorted, leaving volatility and Sharpe ratios intact",
      "C": "Correlation with equities is overstated, so diversification looks weaker than it is",
      "D": "Volatility is overstated, so the Sharpe ratio looks too low for the asset class"
    },
    "answer": "A",
    "explanation": "Appraisers adjust values slowly, which creates positive autocorrelation, lowers the measured standard deviation and understates correlation with other assets. A low risk estimate makes the Sharpe ratio too high.",
    "id": 360
  },
  {
    "domain": "real_estate",
    "question": "An appraisal index follows the model observed return = 0.5 x true return + 0.5 x previous observed return. The observed returns are 4% this period and 6% last period. What is the unsmoothed return this period?",
    "options": {
      "A": "2.0%",
      "B": "1.0%",
      "C": "14.0%",
      "D": "8.0%"
    },
    "answer": "A",
    "explanation": "Solving the model gives true return = (observed - 0.5 x previous observed) divided by 0.5, or (4 - 3) divided by 0.5, which is 2.0%. Forgetting to divide gives 1.0%, dropping the lag term gives 8.0%, and adding the lag term gives 14.0%.",
    "id": 361
  },
  {
    "domain": "real_estate",
    "question": "After a real estate return series is unsmoothed, how do its standard deviation and first-order autocorrelation typically change?",
    "options": {
      "A": "Standard deviation rises and autocorrelation rises toward one",
      "B": "Standard deviation rises and autocorrelation falls toward zero",
      "C": "Standard deviation falls and autocorrelation rises toward one",
      "D": "Standard deviation falls and autocorrelation falls toward zero"
    },
    "answer": "B",
    "explanation": "Unsmoothing removes the lag effect that muted swings, so the series becomes more volatile and its serial correlation shrinks. Both effects move in the direction of a market-priced asset.",
    "id": 362
  },
  {
    "domain": "real_estate",
    "question": "A borrower takes a $10 million fully amortizing loan at 6% for 30 years with level annual payments. What is the approximate annual payment?",
    "options": {
      "A": "$600,000",
      "B": "$333,000",
      "C": "$933,000",
      "D": "$726,000"
    },
    "answer": "D",
    "explanation": "The level payment is 10 million x 0.06 divided by (1 - 1.06^-30), which is about $726,000. Interest only would be $600,000, and straight-line principal of $333,000 plus first-year interest gives $933,000.",
    "id": 363
  },
  {
    "domain": "real_estate",
    "question": "For the same $10 million, 6%, 30-year level-payment loan with a payment of about $726,000, how much of the first payment is principal?",
    "options": {
      "A": "About $333,000",
      "B": "About $726,000",
      "C": "About $126,000",
      "D": "About $600,000"
    },
    "answer": "C",
    "explanation": "First-year interest is 6% of 10 million, or $600,000. The remainder of the payment, 726,000 - 600,000, is principal reduction of about $126,000. Principal is small early in a long amortization.",
    "id": 364
  },
  {
    "domain": "real_estate",
    "question": "A REIT has assets with a market value of $900 million and liabilities of $400 million, with 20 million shares outstanding. Its shares trade at $30. What premium to NAV does the price represent?",
    "options": {
      "A": "120.0%",
      "B": "20.0%",
      "C": "16.7%",
      "D": "5.0%"
    },
    "answer": "B",
    "explanation": "NAV per share is (900 - 400) divided by 20, or $25. A price of $30 is 30 divided by 25 minus 1, a 20.0% premium. The 16.7% figure measures the gap against the price, not against NAV.",
    "id": 365
  },
  {
    "domain": "real_estate",
    "question": "A REIT owns properties producing NOI of $60 million. The appraiser's cap rate is 5.0%. It has $400 million of debt and 40 million shares. What is NAV per share?",
    "options": {
      "A": "$10.00",
      "B": "$40.00",
      "C": "$20.00",
      "D": "$30.00"
    },
    "answer": "C",
    "explanation": "Property value is 60 divided by 0.05, or $1,200 million. Net of 400 million of debt this is $800 million, or $20.00 per share. Ignoring the debt gives $30.00, adding it gives $40.00, and $10.00 is debt per share.",
    "id": 366
  },
  {
    "domain": "real_estate",
    "question": "A REIT reports net income of $30 million, depreciation of $18 million and a $5 million gain on sale of property. Using the standard Nareit definition, what are its funds from operations?",
    "options": {
      "A": "$43 million",
      "B": "$35 million",
      "C": "$53 million",
      "D": "$48 million"
    },
    "answer": "A",
    "explanation": "FFO adds back real estate depreciation and removes gains on property sales: 30 + 18 - 5 is $43 million. Leaving the gain in gives $48 million, and adding the gain gives $53 million.",
    "id": 367
  },
  {
    "domain": "real_estate",
    "question": "A REIT has FFO of $43 million, recurring capital expenditures of $6 million, and revenue that includes $2 million of non-cash straight-line rent. What is AFFO?",
    "options": {
      "A": "$37 million",
      "B": "$35 million",
      "C": "$39 million",
      "D": "$45 million"
    },
    "answer": "B",
    "explanation": "AFFO subtracts recurring capital spending and non-cash straight-line rent from FFO: 43 - 6 - 2 is $35 million. Leaving out the rent adjustment gives $37 million, and adding it back gives $39 million.",
    "id": 368
  },
  {
    "domain": "real_estate",
    "question": "To keep its tax status in the United States, a REIT must distribute at least what share of its taxable income to shareholders each year?",
    "options": {
      "A": "50%",
      "B": "100%",
      "C": "90%",
      "D": "75%"
    },
    "answer": "C",
    "explanation": "US REIT rules require distribution of at least 90% of taxable income, which makes REITs high-payout vehicles with limited retained cash. Figures such as 75% appear elsewhere in the rules, for example in asset and income tests.",
    "id": 369
  },
  {
    "domain": "real_estate",
    "question": "Why do listed REIT returns usually show higher short-term volatility and correlation with stocks than private real estate appraisal returns?",
    "options": {
      "A": "Listed REITs hold riskier buildings than private funds with the same property types",
      "B": "Appraisals are updated daily, which adds noise that trading prices do not carry",
      "C": "Private funds use more leverage, which suppresses their volatility in reported returns",
      "D": "Prices update continuously with equity sentiment, while appraisals lag and smooth returns"
    },
    "answer": "D",
    "explanation": "REIT prices reflect trading and market sentiment right away, so short-run returns look like equities. Appraisal series are updated slowly from stale comparables, which hides volatility and co-movement.",
    "id": 370
  },
  {
    "domain": "real_estate",
    "question": "Under a triple-net lease, which party pays property taxes, insurance and maintenance?",
    "options": {
      "A": "The landlord pays them and recovers them through a higher base rent",
      "B": "The lender pays them from an escrow funded by the borrower's rent",
      "C": "The landlord and tenant split them evenly on each rent payment date",
      "D": "The tenant pays them in addition to base rent"
    },
    "answer": "D",
    "explanation": "In a triple-net lease the tenant bears the three main operating costs, so the landlord's NOI is stable and close to base rent. This is why net-leased properties behave more like bonds.",
    "id": 371
  },
  {
    "domain": "real_estate",
    "question": "A hold-period DCF uses 8% as the discount rate. The property pays $2 million of NOI at the end of each of three years and is sold for $30 million at the end of year three. What is its value today?",
    "options": {
      "A": "$30.9 million",
      "B": "$23.8 million",
      "C": "$29.0 million",
      "D": "$36.0 million"
    },
    "answer": "C",
    "explanation": "The PV of the three NOI payments is about 5.15 and the PV of the sale is 30 divided by 1.08^3, about 23.8, for a total near $29.0 million. The sum of undiscounted cash is $36.0 million, and discounting the sale over two years gives $30.9 million.",
    "id": 372
  },
  {
    "domain": "real_estate",
    "question": "Appraisers usually set the terminal cap rate in a DCF above the going-in cap rate. What is the main reason?",
    "options": {
      "A": "Rents are assumed to grow faster after the sale date",
      "B": "The building is older at sale and future growth is less certain",
      "C": "Interest rates are assumed to fall over the holding period",
      "D": "Buyers at sale pay less for the land than the original buyer did"
    },
    "answer": "B",
    "explanation": "An older building has more obsolescence risk and the buyer faces a less certain income stream, so the exit cap rate is set higher. A conservative terminal rate also protects against optimistic value estimates.",
    "id": 373
  },
  {
    "domain": "real_estate",
    "question": "If the required return on a property is 9% and its NOI is expected to grow at 2% a year indefinitely, what cap rate is consistent with those inputs?",
    "options": {
      "A": "4.5%",
      "B": "11.0%",
      "C": "7.0%",
      "D": "9.0%"
    },
    "answer": "C",
    "explanation": "Cap rate approximates the discount rate minus the growth rate: 9% - 2% is 7.0%. Adding growth gives 11.0%, dividing gives 4.5%, and using the discount rate alone ignores growth.",
    "id": 374
  },
  {
    "domain": "real_estate",
    "question": "What is a main strength of a hedonic real estate price index?",
    "options": {
      "A": "It uses all transactions and values each characteristic, so changes in mix are controlled",
      "B": "It is unaffected by errors in the property attributes recorded for each sale",
      "C": "It needs properties that have sold at least twice, so its data requirements are low",
      "D": "It reflects appraised values that are updated on a fixed schedule each quarter"
    },
    "answer": "A",
    "explanation": "Hedonic models regress price on characteristics such as size, age and location, so they can use every sale and adjust for changing mix. The cost is a large data requirement and sensitivity to omitted attributes.",
    "id": 375
  },
  {
    "domain": "real_estate",
    "question": "What is a known weakness of a repeat-sales index?",
    "options": {
      "A": "It excludes properties that trade once and cannot control for renovations between sales",
      "B": "It relies on appraised values, which smooth the return series across quarters",
      "C": "It cannot be built for housing markets where turnover is frequent",
      "D": "It treats each attribute of a property as equally valuable in the index"
    },
    "answer": "A",
    "explanation": "Repeat-sales indexes use only properties that traded at least twice and assume quality is unchanged between trades, so sample selection and capital improvements can bias results.",
    "id": 376
  },
  {
    "domain": "real_estate",
    "question": "The NCREIF Property Index (NPI) is best described as",
    "options": {
      "A": "a daily price index of equity REIT shares traded on exchanges",
      "B": "an appraisal-based, unlevered index of income-producing properties owned by institutions",
      "C": "a transaction-based index of leveraged properties owned by listed REITs",
      "D": "a levered index of open-end funds that own diversified core properties"
    },
    "answer": "B",
    "explanation": "The NPI measures unlevered property performance from appraisals and operating data, so it inherits appraisal smoothing. The fund-level levered index is the NFI-ODCE, and REIT share indexes are market-priced.",
    "id": 377
  },
  {
    "domain": "real_estate",
    "question": "Which statement about the NFI-ODCE index is correct?",
    "options": {
      "A": "It measures open-end diversified core funds, and fund returns reflect leverage",
      "B": "It tracks transaction prices of commercial property sales across the market",
      "C": "It follows listed equity REIT shares and updates with each trade",
      "D": "It measures unlevered returns of individual properties from appraisals"
    },
    "answer": "A",
    "explanation": "NFI-ODCE reports returns of open-end funds that hold core real estate, and those funds can carry moderate leverage, so its figures differ from the unlevered NPI.",
    "id": 378
  },
  {
    "domain": "real_estate",
    "question": "Which risk is specific to ground-up real estate development compared with buying a stabilized building?",
    "options": {
      "A": "Reduced exposure to the real estate cycle during the building period",
      "B": "Tenant rollover risk on leases that expire in the first year of ownership",
      "C": "Loss of the property's depreciation deductions during construction",
      "D": "Construction cost overruns and lease-up risk before stabilized income arrives"
    },
    "answer": "D",
    "explanation": "Developers face entitlement, cost, schedule and lease-up risks before any stabilized income exists, so returns are higher but more variable than for a core property.",
    "id": 379
  },
  {
    "domain": "real_estate",
    "question": "A developer builds a project for $40 million that is expected to produce stabilized NOI of $3.0 million. Comparable stabilized properties trade at a 6.0% cap rate. What is the expected development profit?",
    "options": {
      "A": "$3.0 million",
      "B": "$40.0 million",
      "C": "$50.0 million",
      "D": "$10.0 million"
    },
    "answer": "D",
    "explanation": "The stabilized value is 3.0 divided by 0.06, or $50 million, and subtracting the $40 million cost leaves $10.0 million. The yield on cost is 7.5%, which is above the market cap rate by 1.5 points.",
    "id": 380
  },
  {
    "domain": "real_estate",
    "question": "Highest and best use of a site is the use that is",
    "options": {
      "A": "physically possible, financially feasible and chosen by the current owner",
      "B": "legally permissible, physically possible, financially feasible and most productive",
      "C": "financially feasible, supported by the local lender and approved by the neighbors",
      "D": "legally permissible, matching the surrounding buildings and cheapest to build"
    },
    "answer": "B",
    "explanation": "Appraisers test four criteria in order: legally permitted, physically possible, financially feasible and then the use giving the highest value. A use that fails an earlier test cannot be the answer.",
    "id": 381
  },
  {
    "domain": "real_estate",
    "question": "Which valuation approach is normally given the most weight for a stabilized office building leased to several tenants?",
    "options": {
      "A": "The liquidation approach, using auction values of the fixtures",
      "B": "The cost approach, using replacement cost less depreciation",
      "C": "The income approach, using capitalization of NOI or a DCF",
      "D": "The sales comparison approach, using just per-square-foot prices"
    },
    "answer": "C",
    "explanation": "Investors buy a stream of rents, so the income approach is the main method for income-producing property. The cost approach suits new or special-purpose buildings, and sales comparison serves as a cross-check.",
    "id": 382
  },
  {
    "domain": "real_estate",
    "question": "What is the main risk of a balloon mortgage?",
    "options": {
      "A": "A large balance falls due at maturity, so the borrower must refinance or sell",
      "B": "The borrower owes interest each month and does not reduce principal",
      "C": "Monthly payments rise each year as the interest rate resets upward",
      "D": "The lender can demand repayment whenever property values decline"
    },
    "answer": "A",
    "explanation": "A balloon loan amortizes over a longer schedule than its term, leaving a large unpaid balance at maturity. Refinancing risk is high when rates are up or values are down.",
    "id": 383
  },
  {
    "domain": "real_estate",
    "question": "A commercial mortgage is non-recourse. What does this mean for the lender after a default?",
    "options": {
      "A": "The lender can claim the property but not the borrower's other assets, apart from carve-outs",
      "B": "The lender is required to sell the loan to a special servicer within one year",
      "C": "The lender can claim other assets of the borrower to cover the unpaid balance",
      "D": "The lender takes a loss of zero because an insurer covers the unpaid principal"
    },
    "answer": "A",
    "explanation": "Non-recourse debt limits the lender's claim to the collateral, usually with carve-outs for fraud or misapplied funds, so the borrower's downside is capped at the equity in the property.",
    "id": 384
  },
  {
    "domain": "real_estate",
    "question": "A borrower wants to prepay a CMBS loan early without paying a yield-maintenance charge. Which technique replaces the collateral?",
    "options": {
      "A": "Subordination, in which the lender agrees to rank behind another creditor",
      "B": "Assumption, in which a new borrower takes over the loan at its stated rate",
      "C": "Cross-collateralization, in which a second property is pledged for the same loan",
      "D": "Defeasance, in which the borrower buys Treasuries that match the remaining payments"
    },
    "answer": "D",
    "explanation": "In defeasance, the borrower pledges securities whose cash flows cover the scheduled payments, which releases the property from the lien while the loan stays outstanding.",
    "id": 385
  },
  {
    "domain": "real_estate",
    "question": "In a CMBS structure, which tranche absorbs credit losses first?",
    "options": {
      "A": "The tranches share losses in proportion to their principal balance",
      "B": "The tranche with the shortest expected maturity, whatever its rating",
      "C": "The senior AAA tranche, because it has the largest principal balance",
      "D": "The lowest-rated, subordinated tranche, often called the B-piece"
    },
    "answer": "D",
    "explanation": "Subordination protects senior investors by directing losses to the lowest-rated classes first. The B-piece earns a higher yield for bearing that first-loss risk.",
    "id": 386
  },
  {
    "domain": "real_estate",
    "question": "Which describes mezzanine debt in real estate?",
    "options": {
      "A": "Equity financing that takes the cash flow remaining after the senior lender",
      "B": "Subordinate debt secured by ownership interests, priced above the senior loan",
      "C": "First-lien financing secured by a mortgage on the property, paying a lower rate",
      "D": "Government-insured financing that is repaid before the senior mortgage"
    },
    "answer": "B",
    "explanation": "Mezzanine loans sit between senior debt and equity and are typically secured by a pledge of the owning entity's interests, which is why they price at higher yields than first mortgages.",
    "id": 387
  },
  {
    "domain": "real_estate",
    "question": "How can real estate act as a partial inflation hedge?",
    "options": {
      "A": "Fixed 20-year leases transfer the inflation risk to the tenant",
      "B": "Mortgage payments rise with the price level, which raises net income",
      "C": "Leases with escalators and short terms let income reset upward as prices rise",
      "D": "Property values are fixed by regulators, so they follow the price level"
    },
    "answer": "C",
    "explanation": "Escalator clauses and frequent rollovers let rents adjust, but long fixed-rent leases do not. Hedging quality therefore depends on lease structure.",
    "id": 388
  },
  {
    "domain": "real_estate",
    "question": "An investor puts $8 million of equity into a property. Over five years it distributes $400,000 a year, and at sale the investor receives $11 million after repaying debt. What is the equity multiple?",
    "options": {
      "A": "1.25x",
      "B": "0.63x",
      "C": "1.38x",
      "D": "1.63x"
    },
    "answer": "D",
    "explanation": "Total distributions are 5 x 0.4 = 2 million plus 11 million at sale, or 13 million. Dividing by 8 million gives 1.625, or about 1.63x. The 1.38x figure leaves out the operating distributions and 0.63x is the profit ratio.",
    "id": 389
  },
  {
    "domain": "real_estate",
    "question": "A property has potential gross income of $1.5 million, operating expenses of $400,000 and annual debt service of $500,000. What occupancy is needed to break even on cash flow?",
    "options": {
      "A": "40.0%",
      "B": "26.7%",
      "C": "60.0%",
      "D": "33.3%"
    },
    "answer": "C",
    "explanation": "Break-even occupancy equals (operating expenses + debt service) divided by potential gross income: 900,000 divided by 1.5 million is 60.0%. The other values cover only part of the costs.",
    "id": 390
  },
  {
    "domain": "real_estate",
    "question": "A hotel has effective gross income of $8.0 million and operating expenses of $3.0 million. Potential gross income was $10.0 million. What is its operating expense ratio?",
    "options": {
      "A": "37.5%",
      "B": "30.0%",
      "C": "62.5%",
      "D": "25.0%"
    },
    "answer": "A",
    "explanation": "The operating expense ratio is expenses divided by effective gross income: 3.0 divided by 8.0 is 37.5%. Using potential gross income gives 30.0%, and 62.5% is the NOI margin.",
    "id": 391
  },
  {
    "domain": "real_estate",
    "question": "A property's NOI is $3.0 million and the cap rate is 6.0%. If the market cap rate rises to 6.5% with NOI unchanged, what is the approximate change in value?",
    "options": {
      "A": "-0.5%",
      "B": "-8.3%",
      "C": "-7.7%",
      "D": "-3.9%"
    },
    "answer": "C",
    "explanation": "Value is NOI divided by the cap rate, so value changes by 6.0 divided by 6.5 minus 1, or -7.7%. A 0.5 point move in the rate is not a 0.5% move in value.",
    "id": 392
  },
  {
    "domain": "real_estate",
    "question": "Compared with apartments, why is hotel real estate income usually more cyclical?",
    "options": {
      "A": "Hotels are exempt from local property taxes, so costs rise with revenue",
      "B": "Hotel mortgages have shorter terms, so interest cost adjusts each year",
      "C": "Rooms are rented nightly, so revenue reprices with demand almost at once",
      "D": "Hotel operators sign leases that run longer than typical apartment leases"
    },
    "answer": "C",
    "explanation": "Nightly pricing makes hotel revenue follow the economy closely, unlike apartments with annual leases. Operating leverage then magnifies the swings in NOI.",
    "id": 393
  },
  {
    "domain": "real_estate",
    "question": "A 25,000 square foot building is valued with sales comparison. Comparable sales average $240 per square foot. The subject is judged 5% inferior to the average comparable. What value is indicated?",
    "options": {
      "A": "$6.0 million",
      "B": "$6.3 million",
      "C": "$5.0 million",
      "D": "$5.7 million"
    },
    "answer": "D",
    "explanation": "The unadjusted value is 25,000 x 240, or $6.0 million. A 5% downward adjustment for inferior quality gives $5.7 million. Adjusting upward gives $6.3 million, which is the wrong direction.",
    "id": 394
  },
  {
    "domain": "real_estate",
    "question": "A listed REIT index often falls before appraisal-based private real estate values change. What best explains this lead?",
    "options": {
      "A": "Public prices update at once on news, while appraisals use older sales",
      "B": "Appraisers revalue each property daily, so they respond to news faster",
      "C": "Private owners sell first, which pushes REIT prices down within the week",
      "D": "Public REITs hold assets that private funds avoid for tax reasons"
    },
    "answer": "A",
    "explanation": "Market prices incorporate new information instantly, and appraisals adjust slowly, which creates a lag in the private series.",
    "id": 395
  },
  {
    "domain": "real_estate",
    "question": "Which item is deducted when computing net operating income?",
    "options": {
      "A": "Income taxes of the property owner",
      "B": "Depreciation of the building improvements",
      "C": "Mortgage interest on the acquisition loan",
      "D": "Property taxes and insurance premiums"
    },
    "answer": "D",
    "explanation": "NOI measures property-level operating performance before financing and ownership-level items, so interest, depreciation and income taxes are excluded, while property taxes and insurance are operating costs.",
    "id": 396
  },
  {
    "domain": "real_estate",
    "question": "A property has NOI of $1.2 million and annual debt service of $850,000. What is its cash flow after debt service and before taxes?",
    "options": {
      "A": "$850,000",
      "B": "$350,000",
      "C": "$1,200,000",
      "D": "$2,050,000"
    },
    "answer": "B",
    "explanation": "Before-tax cash flow equals NOI minus debt service, or 1.2 million minus 0.85 million, which is $350,000. The other numbers are the debt service, the NOI and their sum.",
    "id": 397
  },
  {
    "domain": "real_estate",
    "question": "Why do real estate markets tend to overbuild before a downturn?",
    "options": {
      "A": "Construction takes years, so supply starts in strong demand and arrives after it fades",
      "B": "Lenders reduce loans in booms, which forces developers to pause building",
      "C": "Developers are barred from building during a recession, which delays recovery",
      "D": "Property taxes rise in booms, which reduces the cost of new construction"
    },
    "answer": "A",
    "explanation": "The long gap between starting and finishing buildings makes supply respond late to demand, which produces cycles with temporary oversupply.",
    "id": 398
  },
  {
    "domain": "real_estate",
    "question": "A core real estate strategy is best described as",
    "options": {
      "A": "building new projects on raw land to capture development profits",
      "B": "buying stabilized, well-leased properties in major markets with low leverage",
      "C": "buying distressed loans at a discount to take control of the collateral",
      "D": "buying vacant buildings in secondary markets to reposition them with high leverage"
    },
    "answer": "B",
    "explanation": "Core investing seeks stable income from high-quality assets at modest leverage. Value-add and opportunistic strategies take more leasing, repositioning or development risk for higher return targets.",
    "id": 399
  },
  {
    "domain": "real_estate",
    "question": "A building has leases for 40% of its rent expiring in two years and for 60% of its rent expiring in seven years. What is the weighted average lease term?",
    "options": {
      "A": "4.0 years",
      "B": "4.5 years",
      "C": "5.0 years",
      "D": "9.0 years"
    },
    "answer": "C",
    "explanation": "WALT weights each lease term by its share of rent: 0.4 x 2 + 0.6 x 7 is 5.0 years. Swapping the weights gives 4.0, a simple average gives 4.5 and summing the terms gives 9.0.",
    "id": 400
  },
  {
    "domain": "real_estate",
    "question": "A landlord offers a five-year lease at a face rent of $30 per square foot per year with five months of free rent. What is the net effective rent per year?",
    "options": {
      "A": "$24.00",
      "B": "$30.00",
      "C": "$25.00",
      "D": "$27.50"
    },
    "answer": "D",
    "explanation": "Over 60 months the tenant pays for 55, so net effective rent is 30 x 55 divided by 60, or $27.50. Face rent ignores the concession, and the lower values overstate its size.",
    "id": 401
  },
  {
    "domain": "real_estate",
    "question": "Over long periods, which component usually accounts for most of private commercial real estate's total return?",
    "options": {
      "A": "Gains from refinancing at higher loan balances",
      "B": "Income return from rent",
      "C": "Tax credits received from local governments",
      "D": "Appreciation from rising land values"
    },
    "answer": "B",
    "explanation": "NPI data show income producing the majority of long-run return, with appreciation adding the rest. This is why real estate is often compared with bonds as well as equities.",
    "id": 402
  },
  {
    "domain": "real_estate",
    "question": "Why does vacant land carry a different risk profile from an income property?",
    "options": {
      "A": "It is financed with lower rates because lenders see it as secure",
      "B": "It earns no income, its return is appreciation, and it is not depreciable",
      "C": "It trades on a daily market, so its price is observable each day",
      "D": "It produces stable rent but has high depreciation deductions each year"
    },
    "answer": "B",
    "explanation": "Land earns no rent until it is developed, so its return is mostly price change and its carrying costs are paid from other sources. It also cannot be depreciated for tax purposes.",
    "id": 403
  },
  {
    "domain": "real_estate",
    "question": "In a ground lease, what does the tenant typically own?",
    "options": {
      "A": "The buildings, while the landowner keeps the land and receives ground rent",
      "B": "The land itself, while the landowner keeps the buildings on it",
      "C": "Neither the land nor the buildings, just the right to collect rent",
      "D": "The land and the buildings, while the landowner receives interest"
    },
    "answer": "A",
    "explanation": "A ground lease separates land from improvements: the tenant builds or owns the improvements for the lease term, and the landowner receives ground rent and regains the land.",
    "id": 404
  },
  {
    "domain": "real_estate",
    "question": "A property investment has an unlevered beta of 0.6. It is financed with equal amounts of debt and equity, and debt beta is assumed to be zero. What is the equity beta, ignoring taxes?",
    "options": {
      "A": "1.8",
      "B": "0.9",
      "C": "0.6",
      "D": "1.2"
    },
    "answer": "D",
    "explanation": "Equity beta equals unlevered beta times (1 + D/E): 0.6 x 2 is 1.2. Leverage amplifies the equity's exposure to the asset's risk, so the equity beta exceeds the asset beta.",
    "id": 405
  },
  {
    "domain": "real_estate",
    "question": "In a participating mortgage, the lender receives",
    "options": {
      "A": "principal, with interest deferred until the property is sold",
      "B": "a fixed payment that ends once the borrower reaches a target return",
      "C": "interest plus a share of the property's income or appreciation",
      "D": "interest at a rate that adjusts with the prime rate"
    },
    "answer": "C",
    "explanation": "A participating loan combines a contractual coupon with an equity-like kicker, so its return and risk are between those of senior debt and equity.",
    "id": 406
  },
  {
    "domain": "real_estate",
    "question": "A property has NOI of $2.1 million and annual interest cost of $1.4 million. What is the interest coverage ratio?",
    "options": {
      "A": "0.67x",
      "B": "1.20x",
      "C": "1.50x",
      "D": "3.50x"
    },
    "answer": "C",
    "explanation": "Interest coverage equals NOI divided by interest, or 2.1 divided by 1.4, which is 1.50x. The 0.67x answer inverts the ratio and 3.50x adds the two inputs.",
    "id": 407
  },
  {
    "domain": "real_estate",
    "question": "A loan has annual debt service equal to 7.26% of the original balance. A buyer's going-in cap rate is 6.0%. What does this comparison indicate about leverage?",
    "options": {
      "A": "The loan constant sets the required cap rate, so values should fall",
      "B": "The loan constant exceeds the cap rate, so leverage cuts the initial cash yield",
      "C": "The loan constant and cap rate are unrelated, so leverage is not affected",
      "D": "The loan constant is below the cap rate, so leverage raises the initial cash yield"
    },
    "answer": "B",
    "explanation": "When the mortgage constant is above the property's cap rate, each borrowed dollar earns less than it costs in current cash terms, so initial cash-on-cash yield falls with more debt, unless growth makes up the difference.",
    "id": 408
  },
  {
    "domain": "real_estate",
    "question": "Which property would most likely trade at the lowest cap rate, other things equal?",
    "options": {
      "A": "A thirty-year-old building in a small market with a mix of short leases",
      "B": "A building in a declining area with one tenant on a month-to-month lease",
      "C": "A new building in a gateway city leased long term to high-credit tenants",
      "D": "A partly vacant building in a secondary market awaiting a new anchor tenant"
    },
    "answer": "C",
    "explanation": "Lower perceived risk and more durable income raise price relative to NOI, so the cap rate falls. Vacancy, short leases and weak markets all lift the required yield.",
    "id": 409
  },
  {
    "domain": "real_estate",
    "question": "A property has NOI of $1.35 million and annual debt service of $1.0 million. If NOI falls 20% and debt service is unchanged, what is the new DSCR?",
    "options": {
      "A": "0.80x",
      "B": "1.28x",
      "C": "1.15x",
      "D": "1.08x"
    },
    "answer": "D",
    "explanation": "NOI falls to 1.08 million, so DSCR is 1.08 divided by 1.0, or 1.08x. Subtracting 0.20 from the original ratio gives 1.15x, which is not a percentage decline in NOI.",
    "id": 410
  },
  {
    "domain": "hf_equity_event",
    "question": "A long/short equity fund has $100 million of investor capital. It holds $80 million of long positions and $50 million of short positions. What are its net and gross exposures as a percentage of capital?",
    "options": {
      "A": "Net exposure of 80% and gross exposure of 50%",
      "B": "Net exposure of 130% and gross exposure of 30%",
      "C": "Net exposure of 30% and gross exposure of 130%",
      "D": "Net exposure of 30% and gross exposure of 80%"
    },
    "answer": "C",
    "explanation": "Net exposure is longs minus shorts, which is $30 million or 30% of capital. Gross exposure adds longs and shorts, which is $130 million or 130%. Swapping the two terms or reporting only one side confuses direction with total size.",
    "id": 411
  },
  {
    "domain": "hf_equity_event",
    "question": "A 130/30 equity fund has $200 million of capital. What are its long position, short position, and net exposure in dollars?",
    "options": {
      "A": "Long $130 million, short $30 million, net $100 million",
      "B": "Long $230 million, short $30 million, net $200 million",
      "C": "Long $260 million, short $60 million, net $200 million",
      "D": "Long $260 million, short $60 million, net $320 million"
    },
    "answer": "C",
    "explanation": "A 130/30 structure holds 130% of capital long and 30% short, so $260 million long and $60 million short. Net exposure is $260 million minus $60 million, or $200 million, the same as a fully invested long-only fund. The percentages apply to capital, not to each other.",
    "id": 412
  },
  {
    "domain": "hf_equity_event",
    "question": "A target trades at $48.00 and a definitive all-cash offer of $50.00 per share is expected to close in six months. What are the gross spread and the simple annualized return from holding the target to completion?",
    "options": {
      "A": "Gross spread 4.17% and simple annualized return 8.33%",
      "B": "Gross spread 4.00% and simple annualized return 8.00%",
      "C": "Gross spread 4.17% and simple annualized return 4.17%",
      "D": "Gross spread 4.17% and simple annualized return 2.08%"
    },
    "answer": "A",
    "explanation": "The spread is $2.00 divided by the $48.00 purchase price, which is 4.17%. A six-month holding period means doubling it for a simple annual figure of 8.33%. Dividing by the offer price understates the return, and skipping the annualization step leaves it at 4.17%.",
    "id": 413
  },
  {
    "domain": "hf_equity_event",
    "question": "Acquirer Z offers 0.5 Z shares per target share in a fixed exchange ratio deal. Z trades at $80 and the target trades at $38. An arbitrageur buys 1,000 target shares. How many Z shares are sold short and what is the dollar spread locked in?",
    "options": {
      "A": "Sell 1,000 Z shares short for a spread of $2,000",
      "B": "Sell 2,000 Z shares short for a spread of $2,000",
      "C": "Sell 500 Z shares short for a spread of $1,000",
      "D": "Sell 500 Z shares short for a spread of $2,000"
    },
    "answer": "D",
    "explanation": "Each target share converts into 0.5 Z shares, so 1,000 target shares call for 500 Z shares short. Those shares are worth $40,000 against a $38,000 cost, a $2,000 spread. Shorting a share-for-share amount ignores the exchange ratio.",
    "id": 414
  },
  {
    "domain": "hf_equity_event",
    "question": "A target traded at $30 before a $40 cash bid was announced and now trades at $38. If the deal fails, the price is expected to return to $30. Ignoring time value and costs, what completion probability does the market price imply?",
    "options": {
      "A": "80%",
      "B": "95%",
      "C": "75%",
      "D": "20%"
    },
    "answer": "A",
    "explanation": "Setting 38 = 40p + 30(1 - p) gives 8 = 10p, so p = 80%. Dividing the price by the offer gives 95%, which ignores the downside, and using the spread over the offer gives 20%, which is the break probability misread.",
    "id": 415
  },
  {
    "domain": "hf_equity_event",
    "question": "Which description best fits the typical payoff pattern of merger arbitrage?",
    "options": {
      "A": "Small steady gains that remain unaffected by deal outcomes, resembling a Treasury bill",
      "B": "Frequent small gains with occasional large losses when a deal fails, resembling a short put option",
      "C": "Symmetric gains and losses that closely follow the return distribution of the broad stock market over each year",
      "D": "Rare large gains with frequent small losses, resembling a long call option on the target"
    },
    "answer": "B",
    "explanation": "Most deals close and the arbitrageur earns the spread, but a broken deal can send the target far below the purchase price. That asymmetric pattern is like selling an out-of-the-money put. It produces negative skewness and a link to equity market stress.",
    "id": 416
  },
  {
    "domain": "hf_equity_event",
    "question": "A short seller's sale proceeds are held as cash collateral that earns 4.5%. The securities lender keeps 1.5% of that interest as its fee for lending the shares. What short rebate does the short seller receive?",
    "options": {
      "A": "1.5%",
      "B": "6.0%",
      "C": "3.0%",
      "D": "4.5%"
    },
    "answer": "C",
    "explanation": "The rebate is the interest earned on the collateral less the lender's fee, 4.5% minus 1.5% = 3.0%. Adding the fee gives 6.0%, which reverses the sign. Quoting the fee alone or the full collateral rate ignores one side of the split.",
    "id": 417
  },
  {
    "domain": "hf_equity_event",
    "question": "A market-neutral book holds $100 million of longs with an average beta of 1.2 and $120 million of shorts with an average beta of 1.0. Which statement describes it?",
    "options": {
      "A": "Beta neutral, but net long $20 million in dollar terms",
      "B": "Dollar neutral, but net long $20 million of beta exposure",
      "C": "Beta neutral, but net short $20 million in dollar terms",
      "D": "Dollar neutral and beta neutral at the same time"
    },
    "answer": "C",
    "explanation": "Beta-adjusted longs are $120 million and beta-adjusted shorts are $120 million, so market beta is zero. Dollar amounts differ: $100 million long against $120 million short leaves the book net short $20 million. Dollar neutral and beta neutral are different conditions.",
    "id": 418
  },
  {
    "domain": "hf_equity_event",
    "question": "A stock has 4.5 million shares sold short and an average daily trading volume of 750,000 shares. What is its days-to-cover ratio?",
    "options": {
      "A": "4.5 days",
      "B": "0.17 days",
      "C": "6 days",
      "D": "12 days"
    },
    "answer": "C",
    "explanation": "Days to cover is short interest divided by average daily volume: 4,500,000 / 750,000 = 6 days. Inverting the ratio gives 0.17, and the other figures have no basis in the data. A higher ratio signals greater squeeze risk if shorts rush to cover.",
    "id": 419
  },
  {
    "domain": "hf_equity_event",
    "question": "A stock has a float of 40 million shares and 6 million shares sold short. What is short interest as a percentage of float?",
    "options": {
      "A": "85.0%",
      "B": "6.7%",
      "C": "7.5%",
      "D": "15.0%"
    },
    "answer": "D",
    "explanation": "Short interest divided by float is 6 / 40 = 15.0%. Inverting the ratio gives 6.7, and subtracting from 100 gives 85. Short interest as a percentage of float is a common measure of crowding in a short position.",
    "id": 420
  },
  {
    "domain": "hf_equity_event",
    "question": "In the United States, an investor who acquires beneficial ownership of more than which share of a class of a public company's voting equity, with intent to influence control, must file a Schedule 13D?",
    "options": {
      "A": "More than 5%",
      "B": "More than 15%",
      "C": "More than 10%",
      "D": "More than 3%"
    },
    "answer": "A",
    "explanation": "The beneficial ownership trigger for Schedule 13D is above 5% of a registered voting class. The 10% level is the threshold that defines insiders for short-swing profit rules, which is a different regime. Passive holders over 5% may file the shorter Schedule 13G instead.",
    "id": 421
  },
  {
    "domain": "hf_equity_event",
    "question": "Which action is most characteristic of an activist hedge fund strategy?",
    "options": {
      "A": "Buying a diversified basket of stocks and holding them for the long term without contacting management",
      "B": "Trading the spread between two futures contracts on the same commodity",
      "C": "Hedging a convertible bond by selling short the underlying common stock",
      "D": "Taking a sizable stake and pressing management for board seats, buybacks, or asset sales"
    },
    "answer": "D",
    "explanation": "Activists buy a meaningful stake and use engagement, public campaigns, or proxy contests to push for changes that unlock value. Diversified passive holding, convertible hedging, and calendar spreads are not attempts to change company policy.",
    "id": 422
  },
  {
    "domain": "hf_equity_event",
    "question": "A distressed investor buys bonds at 55 cents on the dollar of face value and later receives a total recovery of 80 cents, with no interim coupons. What is the holding period return?",
    "options": {
      "A": "45.5%",
      "B": "31.3%",
      "C": "25.0%",
      "D": "68.8%"
    },
    "answer": "A",
    "explanation": "The gain is 80 - 55 = 25 cents on a 55 cent investment, which is 45.5%. Quoting 25 as a percentage reports points of face value, not return. Dividing the gain by the recovery gives 31.3%.",
    "id": 423
  },
  {
    "domain": "hf_equity_event",
    "question": "In a Chapter 11 reorganization, which claim is usually called the fulcrum security?",
    "options": {
      "A": "The common equity class that retains control by voting for the plan",
      "B": "The class with the largest number of individual creditors holding claims",
      "C": "The most senior class that is not paid in full and therefore receives most of the new equity",
      "D": "The senior secured class that is paid in full in cash on the effective date of the plan of reorganization"
    },
    "answer": "C",
    "explanation": "The fulcrum security sits at the point in the capital structure where value runs out. Classes above it recover in full and classes below it recover little or nothing. Distressed investors buy it to gain control of the reorganized company.",
    "id": 424
  },
  {
    "domain": "hf_equity_event",
    "question": "Under the absolute priority rule in a liquidation, which order of payment applies from first to last?",
    "options": {
      "A": "Unsecured debt, secured debt, common stock, preferred stock",
      "B": "Secured debt, unsecured debt, preferred stock, common stock",
      "C": "Secured debt, preferred stock, unsecured debt, common stock",
      "D": "Common stock, preferred stock, unsecured debt, secured debt"
    },
    "answer": "B",
    "explanation": "Claims are paid in order of seniority, with secured lenders first from their collateral, then unsecured creditors, then preferred holders, then common holders. Preferred equity ranks below all debt, so ordering it ahead of unsecured creditors is a common mistake.",
    "id": 425
  },
  {
    "domain": "hf_equity_event",
    "question": "A fund buys enough of a bankrupt company's senior loans to direct the restructuring and receive ownership of the reorganized firm. What is this approach called?",
    "options": {
      "A": "Loan-to-own control investing",
      "B": "Capital structure arbitrage",
      "C": "Passive distressed trading",
      "D": "Event-driven merger arbitrage"
    },
    "answer": "A",
    "explanation": "Loan-to-own investors purchase debt that they expect to convert into equity and use their voting power to shape the plan. Passive traders buy for price recovery without seeking control, and the other two strategies rely on relative pricing or deal spreads.",
    "id": 426
  },
  {
    "domain": "hf_equity_event",
    "question": "Which event is an example of a hard catalyst for an event-driven manager?",
    "options": {
      "A": "A belief that management quality will gradually improve",
      "B": "A scheduled shareholder vote on an announced merger",
      "C": "An unconfirmed rumor that a division may be sold",
      "D": "An expected recovery in industry demand next year"
    },
    "answer": "B",
    "explanation": "A hard catalyst is a dated, identifiable corporate event, such as a vote or closing date, that forces a revaluation. Expected improvement in management or demand and an unconfirmed rumor have no firm date or outcome and are soft catalysts.",
    "id": 427
  },
  {
    "domain": "hf_equity_event",
    "question": "Why do shares of a newly spun-off subsidiary often trade at a discount soon after the spin-off?",
    "options": {
      "A": "Spun-off companies are required by securities law to price below their parent for the first six months of trading",
      "B": "The subsidiary loses most of its previous revenue when separated from the parent",
      "C": "Parent shareholders face a lock-up period before they can sell the new shares",
      "D": "Index funds and institutions that cannot hold the small, unfamiliar shares sell them for non-valuation reasons"
    },
    "answer": "D",
    "explanation": "Spun-off shares are delivered to parent shareholders who often do not want them, such as funds limited by index or size constraints. This selling pressure is unrelated to fundamentals and creates an opportunity for special situations managers.",
    "id": 428
  },
  {
    "domain": "hf_equity_event",
    "question": "A parent company trades at $50 per share and owns 0.5 shares of a listed subsidiary for each parent share. The subsidiary trades at $60. What is the implied value per parent share of the rest of the parent (the stub)?",
    "options": {
      "A": "$20",
      "B": "$30",
      "C": "$80",
      "D": "$50"
    },
    "answer": "A",
    "explanation": "The stake in the subsidiary is worth 0.5 x $60 = $30 per parent share. The stub is $50 - $30 = $20. Reporting $30 gives only the subsidiary stake, and adding the two numbers gives $80.",
    "id": 429
  },
  {
    "domain": "hf_equity_event",
    "question": "A dedicated short-bias fund has a market beta of -0.6 and no alpha in a month when the market falls 10%. Ignoring the risk-free rate and costs, what return does the model predict?",
    "options": {
      "A": "+10%",
      "B": "-6%",
      "C": "-10%",
      "D": "+6%"
    },
    "answer": "D",
    "explanation": "With beta of -0.6 the expected return is -0.6 x -10% = +6%. A sign error gives -6%, and ignoring beta altogether gives plus or minus 10%.",
    "id": 430
  },
  {
    "domain": "hf_equity_event",
    "question": "A long/short fund returned 12% in a year when the risk-free rate was 3%, the market returned 10%, and the fund's beta was 0.4. What is Jensen's alpha?",
    "options": {
      "A": "9.0%",
      "B": "5.0%",
      "C": "8.0%",
      "D": "6.2%"
    },
    "answer": "D",
    "explanation": "Expected return is 3% + 0.4 x (10% - 3%) = 5.8%, so alpha is 12% - 5.8% = 6.2%. Using the market return instead of its excess return gives 5.0%, and ignoring the risk-free rate gives 8.0%. Subtracting only the risk-free rate gives 9.0%.",
    "id": 431
  },
  {
    "domain": "hf_equity_event",
    "question": "A fund holds $100 million of longs that rose 10% and $60 million of shorts in stocks that rose 4%. Ignoring financing, fees, and cash interest, what is the return on $100 million of capital?",
    "options": {
      "A": "12.4%",
      "B": "7.6%",
      "C": "6.0%",
      "D": "10.0%"
    },
    "answer": "B",
    "explanation": "The longs earned $10 million and the shorts lost 4% of $60 million, which is $2.4 million. Net gain is $7.6 million on $100 million, or 7.6%. Subtracting 4% directly ignores the different position sizes, and adding the short loss has the wrong sign.",
    "id": 432
  },
  {
    "domain": "hf_equity_event",
    "question": "In an announced merger, regulators issue a second request for information. What typically happens to the arbitrage spread?",
    "options": {
      "A": "It turns negative, as the target trades above the offer price",
      "B": "It narrows, as the market treats added review as a sign of approval",
      "C": "It stays unchanged, since regulatory steps are already priced into the deal and add no new timing risk",
      "D": "It widens, as the market allows for a longer timeline and a higher chance of failure"
    },
    "answer": "D",
    "explanation": "A second request signals an in-depth antitrust review that extends the expected closing date and raises break risk. Arbitrageurs demand more compensation, so the spread widens.",
    "id": 433
  },
  {
    "domain": "hf_equity_event",
    "question": "In a stock-for-stock deal with a fixed exchange ratio and no collar, how does the target's price behave and how do arbitrageurs hedge?",
    "options": {
      "A": "The target's value is fixed, so arbitrageurs can leave the position unhedged",
      "B": "The target tracks the acquirer's price, so arbitrageurs short the acquirer's shares",
      "C": "The target tracks bond yields, so arbitrageurs hedge with interest rate swaps",
      "D": "The target moves inversely to the acquirer, so arbitrageurs buy the acquirer's shares"
    },
    "answer": "B",
    "explanation": "With a fixed ratio, the offer's value depends on the acquirer's price, so the target follows it. Shorting the acquirer in the ratio removes that exposure and leaves the spread.",
    "id": 434
  },
  {
    "domain": "hf_equity_event",
    "question": "A merger arbitrage position earns a 3% return over four months. What is the compounded annualized return?",
    "options": {
      "A": "12.55%",
      "B": "9.27%",
      "C": "9.00%",
      "D": "3.00%"
    },
    "answer": "B",
    "explanation": "Four months is one third of a year, so there are three such periods: (1.03)^3 - 1 = 9.27%. Simple annualization gives 9.00%. Raising to the fourth power treats four months as a quarter and gives 12.55%.",
    "id": 435
  },
  {
    "domain": "hf_equity_event",
    "question": "What is the main purpose of a shareholder rights plan, often called a poison pill?",
    "options": {
      "A": "To dilute a hostile bidder's stake by letting other holders buy shares at a discount after a trigger level is crossed",
      "B": "To give the bidder an option to buy new shares at a discount after crossing a trigger ownership level in the target",
      "C": "To require the target to pay a special dividend to a shareholder owning more than 5%",
      "D": "To require a supermajority board vote before an asset sale takes place"
    },
    "answer": "A",
    "explanation": "A pill gives all shareholders except the acquirer the right to buy extra shares cheaply once an ownership threshold is passed. That dilutes the hostile holder and pushes the bidder to negotiate with the board.",
    "id": 436
  },
  {
    "domain": "hf_equity_event",
    "question": "A target company repurchases a hostile raider's block of shares at a premium to the market price in exchange for the raider dropping the takeover attempt. What is this called?",
    "options": {
      "A": "A white knight rescue",
      "B": "A tender offer",
      "C": "A leveraged recapitalization",
      "D": "Greenmail"
    },
    "answer": "D",
    "explanation": "Greenmail is a targeted repurchase at a premium that pays off a raider to leave. A white knight is a friendly bidder, and a tender offer is a public offer to buy shares from all holders.",
    "id": 437
  },
  {
    "domain": "hf_equity_event",
    "question": "Which sequence best describes a short squeeze?",
    "options": {
      "A": "Price falls, longs sell to meet margin calls, and that selling pushes the price lower",
      "B": "Volume falls, spreads narrow, and short sellers pay higher borrowing fees on borrowed shares",
      "C": "Price is stable, lenders recall borrowed shares, and the short seller keeps the position open by finding new lenders",
      "D": "Price rises, shorts buy to cover to limit losses or meet margin calls, and that buying pushes the price higher"
    },
    "answer": "D",
    "explanation": "A squeeze is a feedback loop in which a rising price forces short covering, which creates further buying demand. Heavy short interest and low float make the effect stronger.",
    "id": 438
  },
  {
    "domain": "hf_equity_event",
    "question": "A fund is short 10,000 shares of a stock that declares a $0.40 per share dividend. What is the effect on the fund's cash?",
    "options": {
      "A": "It pays $40,000 to the share lender",
      "B": "It pays $400 to the share lender",
      "C": "It pays $4,000 to the share lender",
      "D": "It receives $4,000 from the share lender"
    },
    "answer": "C",
    "explanation": "The short seller owes the lender any distributions made on the borrowed shares, so it pays 10,000 x $0.40 = $4,000. The lender is made whole and the short seller receives nothing.",
    "id": 439
  },
  {
    "domain": "hf_equity_event",
    "question": "What is the primary source of return in an equity market-neutral strategy?",
    "options": {
      "A": "Credit spread earned on a portfolio of leveraged loans",
      "B": "The equity risk premium earned from holding a diversified long-only portfolio of equities over time",
      "C": "The spread between stock-specific returns of longs and shorts, plus interest on short proceeds",
      "D": "Roll yield earned as futures contracts converge to the spot price"
    },
    "answer": "C",
    "explanation": "Market-neutral funds strip out market beta, so profit depends on relative stock selection and on the short rebate. The equity risk premium is deliberately avoided.",
    "id": 440
  },
  {
    "domain": "hf_equity_event",
    "question": "Which event is associated with sharp losses for equity market-neutral quantitative funds in August 2007?",
    "options": {
      "A": "A ban on short selling of financial stocks announced by a regulator",
      "B": "A collapse in crude oil prices that hurt energy producers",
      "C": "Simultaneous deleveraging of crowded and similar factor positions across many funds",
      "D": "A sudden default of a major government on its sovereign debt obligations that spread to equity markets"
    },
    "answer": "C",
    "explanation": "Many quant funds held similar long and short factor positions with leverage. When some had to cut risk, selling pushed prices against the others and losses spread despite low market beta.",
    "id": 441
  },
  {
    "domain": "hf_equity_event",
    "question": "A fund has $100 million of equity, $150 million of long positions, and $50 million of short positions. What are its gross and net exposures as a percentage of equity?",
    "options": {
      "A": "Gross 150% and net 100%",
      "B": "Gross 100% and net 200%",
      "C": "Gross 200% and net 200%",
      "D": "Gross 200% and net 100%"
    },
    "answer": "D",
    "explanation": "Gross is $150 million + $50 million = $200 million, or 200%. Net is $150 million - $50 million = $100 million, or 100%. Mixing up the terms or double counting the long side gives the other answers.",
    "id": 442
  },
  {
    "domain": "hf_equity_event",
    "question": "What is the main reason a manager using statistical arbitrage within equity market neutral holds many small positions?",
    "options": {
      "A": "Small positions allow the fund to exceed its stated leverage limit without notice",
      "B": "Each trade targets a small mean-reverting mispricing, so diversification across many trades is needed",
      "C": "Small positions avoid the need to borrow shares, which lowers the financing cost of each trade",
      "D": "Each trade carries a high chance of large loss, so a few large positions are avoided by regulation"
    },
    "answer": "B",
    "explanation": "Statistical arbitrage exploits small, short-lived price deviations between related stocks. Edge per trade is thin, so profits come from many independent bets rather than a few concentrated ones.",
    "id": 443
  },
  {
    "domain": "hf_equity_event",
    "question": "In a pairs trade, the spread between two related stocks has a historical mean of 2.0 and a standard deviation of 0.5. It now stands at 3.5. What is its z-score and how would a pairs trader position?",
    "options": {
      "A": "A z-score of 7.0, so buy the relatively expensive stock and short the cheaper stock",
      "B": "A z-score of 0.33, so hold no position because the spread is near average",
      "C": "A z-score of 1.5, so buy the relatively expensive stock and short the cheaper stock",
      "D": "A z-score of 3.0, so short the relatively expensive stock and buy the cheaper stock"
    },
    "answer": "D",
    "explanation": "The z-score is (3.5 - 2.0) / 0.5 = 3.0. A spread this far above its mean is expected to revert, so the trader shorts the rich leg and buys the cheap leg. Using the raw gap or dividing by the level misstates the deviation.",
    "id": 444
  },
  {
    "domain": "hf_equity_event",
    "question": "Which statement correctly distinguishes Schedule 13D from Schedule 13G filings in the United States?",
    "options": {
      "A": "13D applies to bonds and 13G applies to common stock",
      "B": "13D is filed annually and 13G is filed within one day of each trade",
      "C": "13D is for passive holders above the threshold, while 13G is for holders who may seek control of the company",
      "D": "13D is for holders above the ownership threshold who may seek control, while 13G is a shorter form for certain passive holders"
    },
    "answer": "D",
    "explanation": "Activist investors with intent to influence control file the more detailed 13D. Qualifying passive investors may use the shorter 13G. The forms are not defined by security type or trade frequency.",
    "id": 445
  },
  {
    "domain": "hf_equity_event",
    "question": "What is a proxy contest?",
    "options": {
      "A": "A legal process that lets a bankruptcy court replace the board of directors",
      "B": "A negotiation in which the target's board hires an investment bank to find a friendly bidder at a higher price, avoiding a vote",
      "C": "A bid made directly to shareholders to buy their shares at a stated price for cash",
      "D": "An effort by a dissident shareholder to win votes for its own director nominees or proposals at a shareholder meeting"
    },
    "answer": "D",
    "explanation": "In a proxy contest a dissident asks fellow shareholders to give it their voting authority so that its nominees are elected. It is a common activist tool and differs from a tender offer, which is a purchase of shares.",
    "id": 446
  },
  {
    "domain": "hf_equity_event",
    "question": "Why can event-driven funds that hold many separate deals still suffer large losses at the same time during market stress?",
    "options": {
      "A": "Regulators suspend pending deals when volatility exceeds a preset level",
      "B": "Event-driven deals are usually with the same company, so one event affects each position",
      "C": "Deal-break probabilities and financing risk are correlated and rise together when equity markets fall sharply",
      "D": "Spreads narrow in stress, which creates mark-to-market losses on long positions"
    },
    "answer": "C",
    "explanation": "Individual deals look independent in calm markets, but a sharp fall in equities raises financing difficulty and buyer reluctance across many deals at once. Spreads widen together and the portfolio behaves less diversified than it appears.",
    "id": 447
  },
  {
    "domain": "hf_equity_event",
    "question": "What does a material adverse change (MAC) clause in a merger agreement do?",
    "options": {
      "A": "It secures financing for the buyer even if credit markets close",
      "B": "It lets the buyer walk away if the target suffers a severe, lasting deterioration in its business",
      "C": "It lets the target raise the price if the buyer's stock rises sharply after signing and the board approves",
      "D": "It prevents regulators from reviewing the deal after the agreement is signed"
    },
    "answer": "B",
    "explanation": "A MAC clause gives the buyer a way out if the target's business or prospects deteriorate substantially after signing. Courts set a high bar for invoking it, so arbitrageurs treat it as a tail risk rather than a certain exit.",
    "id": 448
  },
  {
    "domain": "hf_equity_event",
    "question": "What is the purpose of a reverse termination fee in a merger agreement?",
    "options": {
      "A": "To reward arbitrageurs who hold the target's shares through the closing date",
      "B": "To compensate the buyer if the target accepts a higher bid from a rival suitor after the original agreement",
      "C": "To compensate the target if the buyer fails to close for reasons such as financing or antitrust",
      "D": "To pay for the legal costs of the target's shareholder vote on the deal"
    },
    "answer": "C",
    "explanation": "A reverse termination fee is paid by the buyer to the target when the buyer cannot or will not complete the deal for stated reasons. It sets a floor on the target's loss and helps arbitrageurs estimate downside. A fee paid by the target to the buyer is an ordinary break-up fee.",
    "id": 449
  },
  {
    "domain": "hf_equity_event",
    "question": "An arbitrageur holds a target at $52 under a $55 cash offer. A rival then bids $60. What is the most likely effect on the position?",
    "options": {
      "A": "A gain, as the target moves toward the higher competing bid",
      "B": "A loss, as the original offer is cancelled and the target falls to $52",
      "C": "A loss, as the spread widens when a second bidder arrives",
      "D": "No change, since the first offer remains binding at $55 for holders"
    },
    "answer": "A",
    "explanation": "A competing bid raises the expected value of the target and can lead to a bidding contest. This upside for arbitrageurs is sometimes called a bump or a bidding war. The first offer does not cap the price paid.",
    "id": 450
  },
  {
    "domain": "hf_equity_event",
    "question": "What is debtor-in-possession (DIP) financing?",
    "options": {
      "A": "Equity capital raised from existing shareholders to avoid filing for bankruptcy",
      "B": "A government loan that cancels the claims of the company's secured lenders",
      "C": "New financing provided to a company in Chapter 11 that generally receives super-priority status",
      "D": "Pre-bankruptcy financing that ranks below existing unsecured creditors in repayment and carries a high coupon"
    },
    "answer": "C",
    "explanation": "DIP loans fund operations during reorganization and usually rank ahead of existing claims, which makes them attractive and lowers their risk. Pre-bankruptcy loans and equity rights offerings do not carry this priority.",
    "id": 451
  },
  {
    "domain": "hf_equity_event",
    "question": "A firm liquidates for $90 million. Senior secured claims are $60 million and unsecured claims are $60 million, with no other claims. What is the recovery rate on unsecured claims?",
    "options": {
      "A": "50%",
      "B": "25%",
      "C": "33%",
      "D": "75%"
    },
    "answer": "A",
    "explanation": "Secured creditors are paid $60 million first, leaving $30 million for unsecured creditors, so the recovery is 30 / 60 = 50%. Dividing total assets by total claims gives 75%, which ignores priority.",
    "id": 452
  },
  {
    "domain": "hf_equity_event",
    "question": "Why do distressed securities often sell at prices below their fundamental value after a downgrade to below investment grade?",
    "options": {
      "A": "Some holders, such as certain insurers and funds, face rules that force them to sell regardless of value",
      "B": "Bonds below investment grade trade in secondary markets only at par",
      "C": "Credit rating agencies set the market price of bonds directly, so prices follow the rating and not the fundamentals",
      "D": "Bondholders lose their legal claim the moment a downgrade is announced"
    },
    "answer": "A",
    "explanation": "Investment mandates and regulatory capital rules can force sales of downgraded bonds. Forced sellers push prices below value and give distressed buyers a chance to earn an illiquidity and complexity premium.",
    "id": 453
  },
  {
    "domain": "hf_equity_event",
    "question": "A stock is hard to borrow and the lender charges a fee of 6% against collateral that earns 4%. What is the short rebate and what does it mean for the short seller?",
    "options": {
      "A": "+2%; the short seller earns net interest on the position",
      "B": "+10%; the short seller earns fees from the lender",
      "C": "-2%; the short seller pays a net cost to hold the position",
      "D": "-6%; the short seller pays the borrowing fee"
    },
    "answer": "C",
    "explanation": "The rebate is 4% - 6% = -2%, a negative rebate. The short seller therefore pays money rather than earning interest, which acts as a cost of carrying the short. Hard-to-borrow stocks command higher fees.",
    "id": 454
  },
  {
    "domain": "hf_equity_event",
    "question": "A fund shorts 1,000 shares at $50 and later buys them back at $42. Ignoring costs, what is the gain?",
    "options": {
      "A": "-$8,000",
      "B": "$8,000",
      "C": "$42,000",
      "D": "$800"
    },
    "answer": "B",
    "explanation": "The gain per share is $50 - $42 = $8, so the total is $8,000. A short seller profits when price falls. The $42,000 figure is the cost to cover, not the profit.",
    "id": 455
  },
  {
    "domain": "hf_equity_event",
    "question": "What is the maximum possible loss on an outright short position in a stock?",
    "options": {
      "A": "Limited to the initial sale proceeds received",
      "B": "Limited to 100% of the position's initial value",
      "C": "Unlimited, because the stock price has no upper bound",
      "D": "Limited to the margin deposited with the broker"
    },
    "answer": "C",
    "explanation": "A short seller loses when the price rises, and a price can rise without limit. A long position can lose only its cost. This asymmetry is one reason short selling needs careful risk control.",
    "id": 456
  },
  {
    "domain": "hf_equity_event",
    "question": "Which transaction is a typical example of a special situation for an event-driven manager?",
    "options": {
      "A": "A fund buying a diversified portfolio of government bonds to match its benchmark duration and curve exposure",
      "B": "A corporate restructuring such as a spin-off, recapitalization, or large share buyback",
      "C": "A commodity producer hedging next year's output with futures contracts",
      "D": "A trader selling options on a stock index to collect premium during calm periods"
    },
    "answer": "B",
    "explanation": "Special situations involve a corporate action that changes a company's structure or capital and creates mispricing. Government bond matching, option selling, and producer hedging are not tied to a specific corporate event.",
    "id": 457
  },
  {
    "domain": "hf_equity_event",
    "question": "A long/short manager keeps net exposure near 40% long with a beta of 1.0 on the net book. The market falls 10%, and the manager's stock selection adds 5%. Approximately what is the fund return?",
    "options": {
      "A": "+1%",
      "B": "+9%",
      "C": "-9%",
      "D": "-5%"
    },
    "answer": "A",
    "explanation": "The market effect is 40% x -10% = -4%, and adding 5% of selection alpha gives +1%. Ignoring net exposure and applying the full market fall gives -5% after alpha. The other figures use the wrong sign or weight.",
    "id": 458
  },
  {
    "domain": "hf_equity_event",
    "question": "An offer of $60 cash is pending and the target trades at $57. If the deal fails, the target is expected to fall to $45, and the probability of completion is 90%. What is the expected return from buying the target now?",
    "options": {
      "A": "2.63%",
      "B": "5.26%",
      "C": "1.50%",
      "D": "4.74%"
    },
    "answer": "A",
    "explanation": "Expected price is 0.9 x $60 + 0.1 x $45 = $58.50, so the expected gain is $1.50 on $57, which is 2.63%. A 5.26% figure assumes the deal always closes, and 4.74% counts only the success gain. The $1.50 is a dollar gain, not a rate.",
    "id": 459
  },
  {
    "domain": "hf_equity_event",
    "question": "Why does a target usually trade below a pending cash offer price even when most investors expect the deal to close?",
    "options": {
      "A": "The spread compensates holders for the time value of money and the risk that the deal fails",
      "B": "Cash offers are paid in a foreign currency, so the target is priced at a discount",
      "C": "Regulators set the price of the target below the offer until antitrust review ends",
      "D": "Shareholders are barred from selling the target shares until the deal is completed and the offer price is paid"
    },
    "answer": "A",
    "explanation": "The spread pays arbitrageurs for waiting and for bearing the loss they would take in a break. If closing were instant and certain, the target would trade at the offer.",
    "id": 460
  },
  {
    "domain": "hf_equity_event",
    "question": "What is a collar in a stock-for-stock merger?",
    "options": {
      "A": "A clause that forces the target to hold a vote on the deal twice",
      "B": "A mechanism that limits changes in deal value, such as fixing the exchange ratio within a price range and adjusting it outside it",
      "C": "A rule that limits arbitrageurs to holding no more than 5% of the target's shares until shareholders approve the merger",
      "D": "A fee paid to the target's board for agreeing to a merger at a price above market"
    },
    "answer": "B",
    "explanation": "Collars protect both sides against large moves in the acquirer's stock. Within a band the exchange ratio is fixed and outside it the ratio floats to maintain a minimum or maximum value.",
    "id": 461
  },
  {
    "domain": "hf_equity_event",
    "question": "Which statement about a cash tender offer is correct compared with a one-step merger needing a shareholder vote?",
    "options": {
      "A": "It can often close faster because holders sell their shares directly to the bidder without a shareholder meeting",
      "B": "It requires the bidder to pay in shares of its own stock rather than in cash, which needs a shareholder vote at the bidder",
      "C": "It needs the target's board to approve the offer before any holder can sell to the bidder",
      "D": "It takes longer because each shareholder gives approval in writing"
    },
    "answer": "A",
    "explanation": "In a tender offer the bidder buys shares directly from holders, so the process can be completed in weeks. A merger vote needs a proxy statement and meeting. Tender offers can also be hostile, so board support is not a requirement.",
    "id": 462
  },
  {
    "domain": "hf_equity_event",
    "question": "What does it mean for a long/short equity fund to be sector neutral?",
    "options": {
      "A": "It uses index futures to hedge broad market risk across sectors",
      "B": "It holds stocks from one sector only, so that performance is easy to measure against a single sector index and sector bets are avoided",
      "C": "Its long and short exposures are balanced within each sector so that stock selection, not sector bets, drives returns",
      "D": "It avoids short positions in sectors with high borrowing costs"
    },
    "answer": "C",
    "explanation": "A sector-neutral fund offsets each long with shorts in the same industry group. Sector movements cancel out and returns come from picking better companies than their peers.",
    "id": 463
  },
  {
    "domain": "hf_equity_event",
    "question": "What is a typical risk of an activist campaign that arbitrage-style managers treat as important?",
    "options": {
      "A": "The position gains in value when the market rises, whatever happens to the company or its management team",
      "B": "Disclosure rules prevent activists from selling shares they own",
      "C": "Activist stakes are normally bought out by the company at a premium",
      "D": "The position can be hard to exit because the stake is large relative to trading volume"
    },
    "answer": "D",
    "explanation": "Activists often own large blocks in mid-sized firms, so selling can move the price and takes time. Campaigns may also fail, leaving the activist with a concentrated, illiquid position.",
    "id": 464
  },
  {
    "domain": "hf_equity_event",
    "question": "A fund borrows shares to sell short. What happens to the borrowed shares if the lender sells them and asks for them back?",
    "options": {
      "A": "The lender cancels the sale and refunds the buyer of the shares",
      "B": "The short seller must return them, either by borrowing from another lender or by buying shares to cover",
      "C": "The short seller gives back cash equal to the original sale price",
      "D": "The short seller keeps them at no cost until the end of the calendar year, when the loan is renewed"
    },
    "answer": "B",
    "explanation": "Share loans are generally recallable. If no other lender can be found, the short seller must buy shares in the market to return them. This recall risk contributes to squeezes in hard-to-borrow names.",
    "id": 465
  },
  {
    "domain": "hf_equity_event",
    "question": "Which approach distinguishes a fundamental long/short equity manager from a quantitative one?",
    "options": {
      "A": "The fundamental manager avoids leverage and shorting altogether, while the quantitative manager uses leverage with no limits and trades very frequently",
      "B": "The fundamental manager forms views on individual companies through research, while the quantitative manager uses models and many systematic signals",
      "C": "The fundamental manager trades futures, while the quantitative manager trades stocks",
      "D": "The fundamental manager holds short positions, while the quantitative manager holds long positions"
    },
    "answer": "B",
    "explanation": "Both can run long and short books, but they differ in how ideas are generated. Fundamental managers rely on research and judgment on companies, whereas quantitative managers use systematic models across many positions.",
    "id": 466
  },
  {
    "domain": "hf_equity_event",
    "question": "A hedge fund long a target and short the acquirer in a stock-for-stock deal is hit when the deal breaks. Why might it lose on both legs?",
    "options": {
      "A": "Both stocks fall by about the same percentage when a merger is cancelled",
      "B": "The target price falls toward its standalone value while the acquirer's price often rises after the deal collapse",
      "C": "Short sellers are forced to pay a termination fee to the target's shareholders",
      "D": "The target price rises as the exchange ratio is raised while the acquirer's price falls after the deal collapses"
    },
    "answer": "B",
    "explanation": "When a deal breaks, the target typically loses its takeover premium. The acquirer's price, which was depressed by the market's worry over the deal, can recover, which hurts the short. The result is a loss on each leg.",
    "id": 467
  },
  {
    "domain": "hf_equity_event",
    "question": "A distressed manager buys a bank loan at 70 that pays interest and expects to receive 90 in a restructuring in one year. Interest received is 6 per 100 face. What is the expected one-year return?",
    "options": {
      "A": "8.6%",
      "B": "28.6%",
      "C": "22.2%",
      "D": "37.1%"
    },
    "answer": "D",
    "explanation": "Total proceeds are 90 + 6 = 96 on a 70 purchase, a gain of 26, so 26 / 70 = 37.1%. Ignoring the interest gives 28.6%, and using the recovery as the base gives 22.2%.",
    "id": 468
  },
  {
    "domain": "hf_equity_event",
    "question": "What does the term 'fulcrum' imply about the likely outcome for holders of securities junior to it in a restructuring?",
    "options": {
      "A": "They receive full repayment because they hold the highest claims on the equity of the reorganized firm",
      "B": "They receive the same recovery as the fulcrum security holders",
      "C": "They typically receive little or nothing, since value is exhausted before reaching them",
      "D": "They are paid first in cash under the absolute priority rule"
    },
    "answer": "C",
    "explanation": "The fulcrum is where enterprise value runs out. Senior classes are paid in full, and classes below it share what is left, which is often close to zero.",
    "id": 469
  },
  {
    "domain": "hf_equity_event",
    "question": "Which feature most clearly distinguishes a short-biased fund from a typical long/short equity fund?",
    "options": {
      "A": "It borrows no shares and invests in put options on bonds",
      "B": "It runs a persistently net short portfolio, so it tends to gain when the market falls",
      "C": "It holds equal long and short positions in each stock at the same time, so it earns only the rebate",
      "D": "It earns most of its return from collecting dividends on its holdings"
    },
    "answer": "B",
    "explanation": "Short-biased funds keep net short exposure and have negative market beta, which makes them a possible hedge in bear markets but a drag when stocks rise over long periods. A typical long/short fund usually carries a positive net long position.",
    "id": 470
  },
  {
    "domain": "hf_equity_event",
    "question": "A merger spread of 2% on a deal expected to close in three months is quoted on an annualized basis, using simple interest. What is the annualized spread?",
    "options": {
      "A": "2%",
      "B": "6%",
      "C": "8%",
      "D": "12%"
    },
    "answer": "C",
    "explanation": "Three months is one quarter of a year, so a simple annualized figure is 2% x 4 = 8%. Using 2% ignores annualization. A figure of 6% or 12% multiplies by the wrong number of periods.",
    "id": 471
  },
  {
    "domain": "hf_equity_event",
    "question": "After a spin-off, a fund buys the spun-off company while shorting its former parent. What is the usual reasoning?",
    "options": {
      "A": "The spin-off is expected to be undervalued by forced selling while the parent holds the stronger position already priced in",
      "B": "Regulators require spin-off holders to hedge with parent shares for a minimum period",
      "C": "Both companies share a single balance sheet, so their prices move in opposite directions for the first year after the spin",
      "D": "The parent is likely to be acquired at a premium, and the spin-off is likely to fail"
    },
    "answer": "A",
    "explanation": "Event-driven managers often view spin-offs as temporarily mispriced because of forced selling and lack of coverage. A short in the parent can isolate that effect, although the pairing depends on the manager's analysis and is not a rule.",
    "id": 472
  },
  {
    "domain": "hf_equity_event",
    "question": "An activist fund owns 6% of a company and wants a seat on the board. Which tool is most direct for achieving that outcome?",
    "options": {
      "A": "Selling the shares on the open market so that the board is forced to buy back the stock at a premium",
      "B": "Nominating directors and soliciting proxies for a vote at the shareholder meeting",
      "C": "Asking the exchange to remove directors from office",
      "D": "Filing a short position in the stock to push the board to act"
    },
    "answer": "B",
    "explanation": "Board seats are won through a shareholder vote. An activist may negotiate a settlement or run a proxy contest. Selling or shorting removes or reverses its influence.",
    "id": 473
  },
  {
    "domain": "hf_equity_event",
    "question": "In a cash merger, which factor most directly determines the size of the arbitrage spread?",
    "options": {
      "A": "The perceived probability of completion, the expected time to close, and the downside if the deal fails",
      "B": "The dividend yield of the acquirer's stock and its past price momentum",
      "C": "The number of analysts covering the target and its average daily trading volume, which drive arbitrage capacity but not completion risk",
      "D": "The fund's management fee and the length of its redemption notice period"
    },
    "answer": "A",
    "explanation": "Spreads compensate for time and risk of failure. Higher break risk, longer closing time, and a larger fall on failure all widen the spread. Fund fees and analyst coverage are not economic determinants of the spread.",
    "id": 474
  },
  {
    "domain": "hf_equity_event",
    "question": "A distressed investor holds a first-lien loan and a second-lien loan of the same borrower. In a liquidation worth less than the first-lien claim, what is the second-lien recovery?",
    "options": {
      "A": "Equal to common equity recovery, which is paid ahead of the lenders",
      "B": "Close to zero, since first-lien holders take all value up to their claim first",
      "C": "Higher than the first-lien recovery since second-lien loans carry higher interest rates",
      "D": "Equal to the first-lien recovery because both are secured claims on the assets"
    },
    "answer": "B",
    "explanation": "Second-lien lenders are paid only after first-lien claims are met in full from the shared collateral. If asset value falls short of first-lien claims, junior lien holders receive little. A higher coupon compensates for this risk and does not change priority.",
    "id": 475
  },
  {
    "domain": "hf_equity_event",
    "question": "An equity long/short fund reports 'variable net exposure'. What does this mean?",
    "options": {
      "A": "The manager changes the fund's fee schedule when markets rise",
      "B": "The manager lets investors choose different net exposures for their own accounts",
      "C": "The manager sets net exposure equal to zero at each moment through index futures and cash holdings",
      "D": "The manager adjusts net market exposure over time, depending on views of the market and opportunities"
    },
    "answer": "D",
    "explanation": "Variable-bias or variable-net managers may run higher net long exposure when they see opportunity and cut it when risk is high. This differs from market-neutral funds that target near-zero net exposure.",
    "id": 476
  },
  {
    "domain": "hf_equity_event",
    "question": "A target stock is trading at $97 against a $100 cash offer, and the downside price if the deal fails is $70. If the arbitrageur believes the true completion probability is 95%, what is the expected profit per share?",
    "options": {
      "A": "$28.50",
      "B": "-$0.50",
      "C": "$3.00",
      "D": "$1.50"
    },
    "answer": "D",
    "explanation": "Expected price is 0.95 x $100 + 0.05 x $70 = $98.50. Subtracting the $97 cost gives $1.50 per share. The $3.00 figure ignores the break scenario and $28.50 mixes up the downside move with profit.",
    "id": 477
  },
  {
    "domain": "hf_equity_event",
    "question": "A merger arbitrageur buys a target at $24 under a $25.20 cash offer. If the deal completes in 90 days, what is the simple annualized return, using a 360-day year?",
    "options": {
      "A": "20.0%",
      "B": "4.8%",
      "C": "24.0%",
      "D": "5.0%"
    },
    "answer": "A",
    "explanation": "The gain is $1.20 on $24, which is 5.0% over 90 days. Four such periods fit a 360-day year, so the simple annualized figure is 20.0%. Dividing by the offer price gives 4.8% before annualizing, and 24.0% results from multiplying by the wrong number of periods.",
    "id": 478
  },
  {
    "domain": "hf_equity_event",
    "question": "A market-neutral fund holds $50 million long and $50 million short, with $50 million of capital. The long book returns 8%, the short book's stocks return 6%, and the short rebate adds 2% on the short proceeds. Ignoring fees, what is the fund's return on capital?",
    "options": {
      "A": "4.0%",
      "B": "2.0%",
      "C": "8.0%",
      "D": "6.0%"
    },
    "answer": "A",
    "explanation": "The long book earns $4 million. The shorted stocks rose 6%, a $3 million loss, and the rebate adds $1 million. Total profit is $4 million - $3 million + $1 million = $2 million, or 4.0% of capital. Leaving out the rebate gives 2.0%.",
    "id": 479
  },
  {
    "domain": "hf_equity_event",
    "question": "A fund has $200 million of equity, $160 million of longs, and $120 million of shorts. What are its net and gross exposures as a percentage of equity?",
    "options": {
      "A": "Net 80% and gross 60%",
      "B": "Net 20% and gross 140%",
      "C": "Net 140% and gross 20%",
      "D": "Net 20% and gross 40%"
    },
    "answer": "B",
    "explanation": "Net exposure is ($160 million - $120 million) / $200 million = 20%. Gross exposure is ($160 million + $120 million) / $200 million = 140%. Reversing the labels or measuring each side against its own size gives the other figures.",
    "id": 480
  },
  {
    "domain": "hf_macro_mf",
    "question": "A managed futures account has $80 million of equity and holds $8 million of initial margin against its open positions. What is the margin-to-equity ratio?",
    "options": {
      "A": "1%",
      "B": "90%",
      "C": "8%",
      "D": "10%"
    },
    "answer": "D",
    "explanation": "Margin-to-equity = margin posted / account equity = 8/80 = 10%. The remaining 90% of equity is typically held in cash or Treasury bills. A low ratio does not mean low risk, since leverage comes from notional exposure.",
    "id": 481
  },
  {
    "domain": "hf_macro_mf",
    "question": "The same account carries futures positions with a total notional value of $360 million against $80 million of equity. What is the notional leverage?",
    "options": {
      "A": "4.5x",
      "B": "3.6x",
      "C": "0.22x",
      "D": "10.0x"
    },
    "answer": "A",
    "explanation": "Notional leverage = 360/80 = 4.5x. The 10% margin-to-equity ratio and this multiple measure different things, so a modest margin figure can sit alongside high notional exposure.",
    "id": 482
  },
  {
    "domain": "hf_macro_mf",
    "question": "A trend follower buys a market when its 50-day moving average closes above its 200-day moving average. A market's 50-day average is 4,120 and its 200-day average is 4,050. What does the rule signal?",
    "options": {
      "A": "Reduce the position because the trend has peaked",
      "B": "Establish or hold a long position",
      "C": "Stay flat because averages are within 5%",
      "D": "Establish or hold a short position"
    },
    "answer": "B",
    "explanation": "The short-term average is above the long-term average, which this rule reads as an uptrend and so a long. A short is signalled only when the 50-day average falls below the 200-day, and the rule contains no 5% band.",
    "id": 483
  },
  {
    "domain": "hf_macro_mf",
    "question": "A trend-following program loses money for several months while a market oscillates sharply within a narrow range. This pattern is best described as",
    "options": {
      "A": "carry unwinding in a high-yielding funding currency",
      "B": "a margin call caused by a rise in cross-market correlation",
      "C": "whipsaw losses from repeated false trend signals",
      "D": "a roll yield loss from holding futures in contango"
    },
    "answer": "C",
    "explanation": "In range-bound markets, signals trigger entries just before price reverses, so the strategy buys high and sells low repeatedly. Roll yield and carry unwinds are separate mechanisms.",
    "id": 484
  },
  {
    "domain": "hf_macro_mf",
    "question": "Which payoff profile is characteristic of diversified trend-following funds?",
    "options": {
      "A": "A constant payoff that is the same in rising and falling markets",
      "B": "Negative skew, with many small gains and rare large losses in crises",
      "C": "Symmetric returns centred on a fixed carry spread over the cash rate",
      "D": "Positive skew, with many small losses and occasional large gains"
    },
    "answer": "D",
    "explanation": "Trend following cuts losers quickly and lets winners run, giving a convex, option-like profile. Strategies that earn steady small gains with rare large losses, such as carry, have negative skew.",
    "id": 485
  },
  {
    "domain": "hf_macro_mf",
    "question": "Fung and Hsieh showed that trend-following returns can be replicated by which kind of option position?",
    "options": {
      "A": "A portfolio of lookback straddles",
      "B": "A short strangle position on equity volatility",
      "C": "A put-writing program on a broad equity index",
      "D": "A covered call program on large equity holdings"
    },
    "answer": "A",
    "explanation": "A lookback straddle pays off from the maximum price move over the period in either direction, which resembles how a trend follower profits from sustained moves. Short option positions produce the opposite payoff shape.",
    "id": 486
  },
  {
    "domain": "hf_macro_mf",
    "question": "Managed futures funds are often credited with 'crisis alpha'. What does this term mean?",
    "options": {
      "A": "Returns earned by selling insurance against tail events in credit markets",
      "B": "A contractual floor on returns in any single calendar month during crises",
      "C": "Positive returns in prolonged equity drawdowns because trends can be shorted",
      "D": "Gains earned by buying distressed securities at a deep discount to par value"
    },
    "answer": "C",
    "explanation": "Trend followers can go short falling markets and long rising bonds, so sustained crises such as 2008 produced gains. It is not a guarantee, and short-volatility strategies tend to lose in crises.",
    "id": 487
  },
  {
    "domain": "hf_macro_mf",
    "question": "In the United States, commodity trading advisors are primarily regulated by which pair of bodies?",
    "options": {
      "A": "The FDIC and the Commodity Futures Trading Commission",
      "B": "The CFTC and the National Futures Association",
      "C": "The SEC and the Financial Industry Regulatory Authority",
      "D": "The Federal Reserve and the Office of the Comptroller"
    },
    "answer": "B",
    "explanation": "CTAs that advise on futures are registered under the Commodity Futures Trading Commission, with the NFA as the industry self-regulatory body. Securities regulators oversee other types of advisers.",
    "id": 488
  },
  {
    "domain": "hf_macro_mf",
    "question": "Which description best separates time-series momentum from cross-sectional momentum?",
    "options": {
      "A": "Time-series relies on fundamental data, while cross-sectional relies on price data",
      "B": "Time-series is applied to equities, while cross-sectional is applied to currencies",
      "C": "Time-series ranks assets against peers, while cross-sectional trades each asset on its own history",
      "D": "Time-series trades each asset on its own past return, cross-sectional ranks assets against peers"
    },
    "answer": "D",
    "explanation": "Trend followers look at the sign of an asset's own prior return (absolute momentum), whereas cross-sectional momentum buys relative winners and sells relative losers. The first need not be market neutral.",
    "id": 489
  },
  {
    "domain": "hf_macro_mf",
    "question": "A long position of 50 index futures contracts has a multiplier of $50 per index point. The index rises 40 points. What is the gain, ignoring costs?",
    "options": {
      "A": "$100,000",
      "B": "$1,000,000",
      "C": "$2,000",
      "D": "$40,000"
    },
    "answer": "A",
    "explanation": "Gain = contracts x multiplier x points = 50 x 50 x 40 = $100,000. The $2,000 figure is the gain on a single contract, and the larger figure results from a misplaced multiplier.",
    "id": 490
  },
  {
    "domain": "hf_macro_mf",
    "question": "A futures account's equity is $500,000 with initial margin of $400,000 and maintenance margin of $300,000. Losses reduce equity to $200,000. Under standard futures practice, what must the trader deposit to meet the margin call?",
    "options": {
      "A": "$300,000, the full amount of the loss on the position",
      "B": "$100,000, restoring the account to maintenance margin",
      "C": "$200,000, restoring the account to initial margin",
      "D": "No deposit, since account equity is still above zero"
    },
    "answer": "C",
    "explanation": "Equity of $200,000 is below maintenance margin, so a call is made to restore the account to the initial level: 400,000 - 200,000 = $200,000. Equity above zero does not avoid a call.",
    "id": 491
  },
  {
    "domain": "hf_macro_mf",
    "question": "A systematic fund targets 10% annualized volatility. The volatility of its underlying exposure rises from 10% to 20%. To keep risk on target, the manager should",
    "options": {
      "A": "double the position to hold dollar profit constant",
      "B": "cut the position to about half its previous size",
      "C": "leave exposure unchanged because the target is long term",
      "D": "add leverage to offset the higher expected return"
    },
    "answer": "B",
    "explanation": "Volatility targeting scales exposure inversely to volatility, so doubling volatility means halving exposure (10/20 = 0.5). Many systematic funds do this automatically, which can amplify moves during stress.",
    "id": 492
  },
  {
    "domain": "hf_macro_mf",
    "question": "A manager wants each contract's daily risk to be controlled. One contract has a daily profit-and-loss standard deviation of $2,500, and the fund's daily risk target for the position is $50,000. How many contracts should it hold?",
    "options": {
      "A": "125",
      "B": "5",
      "C": "50",
      "D": "20"
    },
    "answer": "D",
    "explanation": "Number of contracts = target risk / risk per contract = 50,000 / 2,500 = 20. Dividing the other way gives 0.05, which is not a usable position size, and multiplying the two figures gives a meaningless number.",
    "id": 493
  },
  {
    "domain": "hf_macro_mf",
    "question": "An investor borrows Japanese yen at 0.5%, converts to Australian dollars and earns 4.5% for one year. The Australian dollar then falls 2.0% against the yen. What is the approximate net return, unhedged?",
    "options": {
      "A": "6.0%",
      "B": "-2.0%",
      "C": "2.0%",
      "D": "4.0%"
    },
    "answer": "C",
    "explanation": "Net return is about the rate differential less the currency move: 4.5% - 0.5% - 2.0% = 2.0%. Ignoring the depreciation gives 4.0%, and adding it instead of subtracting gives 6.0%.",
    "id": 494
  },
  {
    "domain": "hf_macro_mf",
    "question": "Spot EUR/USD is 1.1000 (USD per EUR). The one-year USD rate is 5.0% and the one-year EUR rate is 3.0%. Under covered interest parity, what is the one-year forward rate?",
    "options": {
      "A": "1.1214",
      "B": "1.1220",
      "C": "1.1000",
      "D": "1.0790"
    },
    "answer": "A",
    "explanation": "Forward = spot x (1 + USD rate)/(1 + EUR rate) = 1.1000 x 1.05/1.03 = 1.1214. The currency with the higher interest rate trades at a forward discount, here the dollar, so the euro is at a forward premium. Inverting the ratio gives the wrong direction.",
    "id": 495
  },
  {
    "domain": "hf_macro_mf",
    "question": "Why is the classic currency carry trade described as having negative skewness?",
    "options": {
      "A": "The strategy sells volatility on a fixed schedule each month of the year",
      "B": "Income builds slowly, but funding currencies can surge suddenly and cause sharp losses",
      "C": "Gains are large in calm markets and losses stay small when a crisis hits",
      "D": "Interest differentials are negative for the funding currency in most periods"
    },
    "answer": "B",
    "explanation": "Carry trades earn small steady income but are exposed to abrupt unwinds when risk aversion rises and high-yielding currencies fall, which is why they are likened to picking up pennies in front of a steamroller.",
    "id": 496
  },
  {
    "domain": "hf_macro_mf",
    "question": "George Soros's Quantum Fund is widely known for a 1992 trade against which currency?",
    "options": {
      "A": "The Mexican peso during the 1994 devaluation",
      "B": "The Swiss franc after its removal of a currency floor",
      "C": "The Japanese yen after its 1990s weakness",
      "D": "The British pound sterling"
    },
    "answer": "D",
    "explanation": "In the 1992 European Exchange Rate Mechanism crisis, macro funds including Quantum shorted sterling, which was forced out of the mechanism. It is a standard example of a discretionary macro bet on policy inconsistency.",
    "id": 497
  },
  {
    "domain": "hf_macro_mf",
    "question": "A discretionary global macro manager differs from a systematic macro manager mainly because the discretionary manager",
    "options": {
      "A": "trades more markets with smaller positions than the other manager",
      "B": "relies on judgment about economic and policy news to size trades",
      "C": "uses futures contracts listed on exchanges to take its positions",
      "D": "avoids using leverage in the portfolio to control its risk"
    },
    "answer": "B",
    "explanation": "Discretionary managers take views on interest rates, currencies and commodities using fundamental analysis. Systematic managers follow rules-based models. Both may use futures, leverage and many markets.",
    "id": 498
  },
  {
    "domain": "hf_macro_mf",
    "question": "Global macro funds typically seek returns from which type of exposure?",
    "options": {
      "A": "Directional bets on rates, currencies, commodities and equity indexes",
      "B": "Market-neutral long and short selection of individual stocks",
      "C": "Arbitrage between convertible bonds and the shares of the issuer",
      "D": "Event-driven positions taken around announced mergers and spin-offs"
    },
    "answer": "A",
    "explanation": "Macro is a top-down approach taking directional and relative-value positions across asset classes. The other choices describe relative value, merger arbitrage and equity market-neutral strategies.",
    "id": 499
  },
  {
    "domain": "hf_macro_mf",
    "question": "An unfunded futures overlay earns a 3.0% trading gain for the year, while the fund's collateral in Treasury bills earns 4.0%. Ignoring fees, what is the total return on the fund's equity?",
    "options": {
      "A": "3.0%",
      "B": "4.0%",
      "C": "7.0%",
      "D": "12.0%"
    },
    "answer": "C",
    "explanation": "A managed futures fund posts only a small margin deposit and holds the rest in cash equivalents, so its return is collateral interest plus futures P&L: 4.0% + 3.0% = 7.0%. The 12.0% figure multiplies the two instead of adding.",
    "id": 500
  },
  {
    "domain": "hf_macro_mf",
    "question": "A fund's net return is 8.0%, the risk-free rate is 2.0%, and its annualized standard deviation is 10.0%. What is its Sharpe ratio?",
    "options": {
      "A": "0.8",
      "B": "1.6",
      "C": "0.2",
      "D": "0.6"
    },
    "answer": "D",
    "explanation": "Sharpe = (8.0% - 2.0%)/10.0% = 0.6. Using the full return gives 0.8, and using the risk-free rate in the numerator gives 0.2.",
    "id": 501
  },
  {
    "domain": "hf_macro_mf",
    "question": "A managed futures fund's NAV rises from $100 to $120 and then falls to $90. What is the maximum drawdown?",
    "options": {
      "A": "25.0%",
      "B": "30.0%",
      "C": "33.3%",
      "D": "10.0%"
    },
    "answer": "A",
    "explanation": "The peak was 120 and the trough 90, so the drawdown is (120 - 90)/120 = 25.0%. Measuring against the starting value of 100 gives 10.0%, and dividing the fall by the trough gives 33.3%.",
    "id": 502
  },
  {
    "domain": "hf_macro_mf",
    "question": "A trend-following system shortens its lookback period from 200 days to 50 days. Compared with the longer lookback, what effect is most likely?",
    "options": {
      "A": "Unchanged turnover but higher leverage",
      "B": "Slower signals, with fewer trades and lower costs",
      "C": "Faster signals, with more trades and more whipsaws",
      "D": "Reduced sensitivity to price changes with no loss in trend capture"
    },
    "answer": "C",
    "explanation": "A shorter window reacts sooner to reversals and captures turning points earlier but produces more false signals and higher transaction costs. A longer window does the reverse.",
    "id": 503
  },
  {
    "domain": "hf_macro_mf",
    "question": "A trend-following fund performs poorly when a sharp market decline reverses immediately into a rally (a V-shaped recovery). Why?",
    "options": {
      "A": "Futures margin requirements rise sharply as the market recovers",
      "B": "The system is short after the drop and loses on the rebound before reversing",
      "C": "Its carry income stops accruing once equity markets begin to rally",
      "D": "The fund holds long volatility positions that lose value as markets recover"
    },
    "answer": "B",
    "explanation": "Trend systems need persistence. A rapid turn leaves them positioned for the previous move, producing losses until the signal flips.",
    "id": 504
  },
  {
    "domain": "hf_macro_mf",
    "question": "Which risk is of greatest concern for a global macro fund holding large, concentrated directional positions?",
    "options": {
      "A": "Tracking error relative to a broad equity benchmark index over the year",
      "B": "Event risk, such as a policy surprise that moves several positions at once",
      "C": "Dividend cut risk from large holdings of individual shares in the fund",
      "D": "Reinvestment risk on coupons received from the bonds held in the portfolio"
    },
    "answer": "B",
    "explanation": "Concentrated macro positions can be hit simultaneously by one policy surprise or by intervention, especially with leverage, so risk limits and stop-loss rules are central.",
    "id": 505
  },
  {
    "domain": "hf_macro_mf",
    "question": "Managed futures funds are often seen as diversifiers in a stock-and-bond portfolio mainly because their returns",
    "options": {
      "A": "are set by contract with the investor at the start of each quarter",
      "B": "track the aggregate bond index closely over most market cycles",
      "C": "are driven mainly by changes in corporate credit spreads",
      "D": "have shown low correlation to equities and can gain in bear markets"
    },
    "answer": "D",
    "explanation": "Because they can go long or short across markets, trend followers have generally had low correlation to equities and sometimes gain when equities fall. The correlation is not stable, and no contract fixes returns.",
    "id": 506
  },
  {
    "domain": "hf_macro_mf",
    "question": "Why can futures-based managed funds usually offer more frequent liquidity than many other hedge fund strategies?",
    "options": {
      "A": "They trade liquid listed contracts that can be closed at observable prices",
      "B": "They are exempt from the reporting rules that apply to other advisers",
      "C": "Their investors have agreed to multi-year lockups as a condition of entry",
      "D": "They hold long-term private positions that are valued quarterly by the manager"
    },
    "answer": "A",
    "explanation": "Exchange-traded futures are standardized and transparent, so positions can be unwound and valued daily. Illiquid or hard-to-value strategies need gates and lockups.",
    "id": 507
  },
  {
    "domain": "hf_macro_mf",
    "question": "A channel breakout system buys when price exceeds its highest price of the last 55 days and sells when it falls below the lowest price of the last 55 days. Which classification fits?",
    "options": {
      "A": "A relative-value rule between two related futures",
      "B": "A carry rule based on yield differentials",
      "C": "A trend-following rule based on price breakouts",
      "D": "A mean-reversion rule that fades extremes"
    },
    "answer": "C",
    "explanation": "Buying new highs and selling new lows is a classic trend rule, associated with Donchian-style systems. Mean reversion would do the opposite.",
    "id": 508
  },
  {
    "domain": "hf_macro_mf",
    "question": "A macro trader expects a country's central bank to raise rates faster than markets expect. Which position is most consistent with that view in the short-term interest rate futures market?",
    "options": {
      "A": "Sell short-term interest rate futures, since higher rates lower futures prices",
      "B": "Buy short-term interest rate futures to benefit from higher policy rates",
      "C": "Buy long-dated bonds to lock in current yields before the rate rise",
      "D": "Sell the country's currency forward to hedge the expected rate rise"
    },
    "answer": "A",
    "explanation": "Interest rate futures are priced as 100 minus the expected rate, so a rise in expected rates lowers the price, and a short position gains. Rate rises tend to lift rather than weaken the currency.",
    "id": 509
  },
  {
    "domain": "hf_macro_mf",
    "question": "A CTA charges a 2% management fee and a 20% incentive fee on new profits above the high-water mark. The fund's NAV per unit ended last year at $120, its previous high-water mark. This year, before fees, NAV rises to $135. What is the incentive fee per unit (ignoring the management fee)?",
    "options": {
      "A": "$0.00",
      "B": "$24.00",
      "C": "$2.70",
      "D": "$3.00"
    },
    "answer": "D",
    "explanation": "Profit above the high-water mark is 135 - 120 = $15, and 20% of this is $3.00. A fee of $0.00 would apply if NAV were still below $120, and $24 mistakenly charges 20% of the full NAV.",
    "id": 510
  },
  {
    "domain": "hf_macro_mf",
    "question": "A CTA trades across financials, currencies, commodities and equity indexes. What is the main benefit of this breadth?",
    "options": {
      "A": "Assurance of a trend in at least one sector in each calendar year",
      "B": "More independent trends to capture, which diversifies the return stream",
      "C": "Lower margin requirements because sector positions offset one another",
      "D": "Lower transaction costs because contracts in different sectors net out"
    },
    "answer": "B",
    "explanation": "Because trends in different sectors are only partly related, breadth lifts the odds that some positions profit while others lose, smoothing results. It does not guarantee profits or reduce margin.",
    "id": 511
  },
  {
    "domain": "hf_macro_mf",
    "question": "A trend follower buys a futures contract at 100 and places a stop-loss at 95. The account equity is $1,000,000 and the manager risks 0.5% of equity on the trade, with each unit of price moving $1 per point. How many units should be bought?",
    "options": {
      "A": "10,000",
      "B": "5,000",
      "C": "1,000",
      "D": "200"
    },
    "answer": "C",
    "explanation": "Risk budget = 0.5% x 1,000,000 = $5,000. Risk per unit = 100 - 95 = $5. Units = 5,000/5 = 1,000. Dividing equity by the stop distance gives 200,000, and the other values misplace the risk fraction.",
    "id": 512
  },
  {
    "domain": "hf_macro_mf",
    "question": "A strategy is called a crowded trade when many funds hold similar positions. Why does this concern macro and trend-following investors?",
    "options": {
      "A": "A rush to exit can cause sharp reversals and losses across funds in the trade",
      "B": "Regulators require shared positions to be netted across the funds involved",
      "C": "Crowding lowers the margin requirement of each fund holding the position",
      "D": "Crowded positions earn a risk premium that rises with the number of holders"
    },
    "answer": "A",
    "explanation": "When many participants hold the same view, forced selling or a sentiment shift can cause fast reversals and correlated losses, as seen in several unwinds of popular carry and momentum positions.",
    "id": 513
  },
  {
    "domain": "hf_macro_mf",
    "question": "A long position in a futures contract is rolled each quarter in a market in contango, where the next contract trades above the expiring one and the spot price stays unchanged. What is the effect on the long position?",
    "options": {
      "A": "A gain if the manager is short the nearby contract and long the next",
      "B": "A positive roll yield, since the higher-priced contracts earn a larger return",
      "C": "A negative roll yield, as the higher-priced contract converges down toward spot",
      "D": "No net effect because the gains and losses on rolling offset each other"
    },
    "answer": "C",
    "explanation": "In contango a long holder keeps paying up for the next contract, which then converges toward spot, creating a drag. A short position in the same curve benefits from the roll.",
    "id": 514
  },
  {
    "domain": "hf_macro_mf",
    "question": "A fund holds 100 long short-term interest rate futures contracts, each worth $25 per basis point of price change. The futures price falls by 12 basis points. What is the loss?",
    "options": {
      "A": "$12,000",
      "B": "$3,000",
      "C": "$300,000",
      "D": "$30,000"
    },
    "answer": "D",
    "explanation": "Loss = 100 contracts x 12 bp x $25 = $30,000. Using $250 per point would multiply the loss by ten, and omitting the number of contracts gives $300 per contract.",
    "id": 515
  },
  {
    "domain": "hf_relative_value",
    "question": "A convertible arbitrage manager holds 100 convertible bonds, each convertible into 20 shares. The bond's delta is 0.55. How many shares must be sold short to be delta neutral?",
    "options": {
      "A": "2,000",
      "B": "900",
      "C": "1,100",
      "D": "3,636"
    },
    "answer": "C",
    "explanation": "Total shares underlying are 100 times 20, or 2,000, and the hedge is the delta of 0.55 times that amount, or 1,100 shares. Shorting all 2,000 shares would over-hedge, and dividing by delta gives the 3,636 error.",
    "id": 516
  },
  {
    "domain": "hf_relative_value",
    "question": "A convertible bond with a face value of $1,000 can be converted into 25 shares. The stock trades at $40 and the bond trades at $1,100. What is the conversion premium?",
    "options": {
      "A": "9.1%",
      "B": "25.0%",
      "C": "0.0%",
      "D": "10.0%"
    },
    "answer": "D",
    "explanation": "Conversion value is 25 times $40, or $1,000, so the premium is ($1,100 minus $1,000) divided by $1,000, or 10.0%. Dividing by the bond price gives 9.1%.",
    "id": 517
  },
  {
    "domain": "hf_relative_value",
    "question": "After a convertible arbitrageur delta-hedges, the stock moves sharply in either direction. Why does the position tend to profit from the move?",
    "options": {
      "A": "The convertible has negative gamma, so rebalancing gains on small moves",
      "B": "The convertible has positive gamma, so delta rebalancing buys low and sells high",
      "C": "The short stock position has positive carry that rises with volatility",
      "D": "The bond floor increases in value as the stock price moves"
    },
    "answer": "B",
    "explanation": "A long convertible has positive gamma. As the stock rises the hedge is raised by shorting more stock, and as it falls the hedge is reduced by buying back, which locks in gains on swings.",
    "id": 518
  },
  {
    "domain": "hf_relative_value",
    "question": "Which event would most directly hurt a convertible arbitrage position that is long convertible bonds and short stock?",
    "options": {
      "A": "A moderate rise in realized volatility of the stock",
      "B": "A decline in the stock borrowing rebate rate",
      "C": "A sharp widening of credit spreads on the issuer",
      "D": "A rise in the conversion premium"
    },
    "answer": "C",
    "explanation": "Wider credit spreads reduce the bond floor and the bond value, and the short stock hedge does not offset it. Higher realized volatility generally helps a long-gamma position.",
    "id": 519
  },
  {
    "domain": "hf_relative_value",
    "question": "A convertible arbitrageur shorts $10 million of stock. The prime broker pays 4.2% interest on the proceeds and charges a 0.7% borrow fee. What net interest does the position earn per year?",
    "options": {
      "A": "$420,000",
      "B": "$350,000",
      "C": "$490,000",
      "D": "$70,000"
    },
    "answer": "B",
    "explanation": "The net rebate is 4.2% minus 0.7%, or 3.5%, so $10 million earns $350,000. Ignoring the fee gives $420,000, and adding it gives $490,000.",
    "id": 520
  },
  {
    "domain": "hf_relative_value",
    "question": "A three-year, $1,000 face bond pays a 4% annual coupon. The market discount rate for comparable straight bonds is 6%. What is the bond floor of a convertible with these terms?",
    "options": {
      "A": "$873.2",
      "B": "$946.5",
      "C": "$1,000.0",
      "D": "$1,120.0"
    },
    "answer": "B",
    "explanation": "The present value is 40 over 1.06, plus 40 over 1.06 squared, plus 1,040 over 1.06 cubed, which is about $946.5. The $873.2 figure counts only the final cash flow, and $1,120 is the sum of undiscounted cash flows.",
    "id": 521
  },
  {
    "domain": "hf_relative_value",
    "question": "A volatility arbitrageur finds that an option's implied volatility is 22% while the manager forecasts realized volatility of 28%. Which trade expresses this view?",
    "options": {
      "A": "Sell the option and delta-hedge it",
      "B": "Buy the option and delta-hedge it",
      "C": "Sell the underlying and hold the option unhedged",
      "D": "Buy the underlying and sell a call option"
    },
    "answer": "B",
    "explanation": "If realized volatility is expected to exceed implied volatility, a long, delta-hedged option position earns the gap through gamma gains.",
    "id": 522
  },
  {
    "domain": "hf_relative_value",
    "question": "A variance swap has a vega notional of $100,000 and a strike of 20 volatility points. Realized volatility is 24 points. What is the payoff to the buyer? (Variance notional equals vega notional divided by twice the strike.)",
    "options": {
      "A": "$440,000",
      "B": "$400,000",
      "C": "$220,000",
      "D": "$880,000"
    },
    "answer": "A",
    "explanation": "Variance notional is $100,000 over 40, or $2,500 per squared point. The payoff is 2,500 times (576 minus 400), or $440,000. The linear estimate of $400,000 ignores the convexity of variance.",
    "id": 523
  },
  {
    "domain": "hf_relative_value",
    "question": "In a dispersion trade, a manager sells index options and buys options on the index constituents. What outcome would make this trade profitable?",
    "options": {
      "A": "Realized volatility of the index turns out higher than the volatility implied in index options",
      "B": "Realized correlation among the stocks turns out lower than the correlation implied in index options",
      "C": "Realized correlation turns out higher than the implied correlation",
      "D": "Implied volatility of the constituents falls below that of the index"
    },
    "answer": "B",
    "explanation": "The trade is short index volatility and long single-stock volatility, which is effectively short correlation, so it gains when the stocks move more independently than the index options priced.",
    "id": 524
  },
  {
    "domain": "hf_relative_value",
    "question": "In a classic fixed-income relative value trade between on-the-run and off-the-run Treasuries, which position is typical?",
    "options": {
      "A": "Long the on-the-run issue and short the off-the-run issue",
      "B": "Long both issues and short Treasury futures",
      "C": "Long the cheaper off-the-run issue and short the on-the-run issue",
      "D": "Short both issues and long the 30-year bond"
    },
    "answer": "C",
    "explanation": "The on-the-run issue is more liquid and trades at a small premium, so the arbitrageur buys the cheaper off-the-run bond, shorts the on-the-run bond, and expects the spread to narrow.",
    "id": 525
  },
  {
    "domain": "hf_relative_value",
    "question": "A bond trades at 110.00, the nearby futures price is 120.00, and the cheapest-to-deliver conversion factor is 0.9000. What is the gross basis?",
    "options": {
      "A": "10.00",
      "B": "2.00",
      "C": "12.00",
      "D": "1.80"
    },
    "answer": "B",
    "explanation": "The gross basis is the bond price minus the futures price times the conversion factor: 110.00 minus 108.00 is 2.00. Subtracting the futures price directly gives 10.00.",
    "id": 526
  },
  {
    "domain": "hf_relative_value",
    "question": "The gross basis in a Treasury futures trade is 2.00, and the net carry over the period is 1.20. What is the net basis?",
    "options": {
      "A": "0.80",
      "B": "3.20",
      "C": "2.40",
      "D": "1.20"
    },
    "answer": "A",
    "explanation": "Net basis is the gross basis minus carry, 2.00 minus 1.20, or 0.80, and it reflects the value of the delivery options. Adding the carry gives 3.20.",
    "id": 527
  },
  {
    "domain": "hf_relative_value",
    "question": "A trader holds a long Treasury position with a DV01 of $12,000 and hedges with futures that each have a DV01 of $60. How many futures contracts must be sold to hedge interest rate risk?",
    "options": {
      "A": "200",
      "B": "720",
      "C": "20",
      "D": "2,000"
    },
    "answer": "A",
    "explanation": "The hedge ratio is the position DV01 divided by the contract DV01: $12,000 over $60 is 200 contracts. Multiplying instead gives 720,000, which is far off.",
    "id": 528
  },
  {
    "domain": "hf_relative_value",
    "question": "A repo lender charges a 2% haircut on a bond purchase financed in the repo market. What is the maximum leverage on the bond position?",
    "options": {
      "A": "20 times equity",
      "B": "98 times equity",
      "C": "50 times equity",
      "D": "200 times equity"
    },
    "answer": "C",
    "explanation": "A 2% haircut means the investor posts 2% of the bond's value as equity, so assets are 1 divided by 0.02, or 50 times equity. Thin haircuts explain why relative value trades can be so highly levered.",
    "id": 529
  },
  {
    "domain": "hf_relative_value",
    "question": "A manager finances a $15 million position per $1 million of equity. The position loses 1.2% of notional when spreads widen 20 basis points with a spread duration of 6. What loss does this cause on equity?",
    "options": {
      "A": "1.2%",
      "B": "9%",
      "C": "36%",
      "D": "18%"
    },
    "answer": "D",
    "explanation": "The loss is 1.2% times leverage of 15, or 18% of equity. The unlevered 1.2% ignores financing, and the larger figure doubles it.",
    "id": 530
  },
  {
    "domain": "hf_relative_value",
    "question": "A fixed-income arbitrage fund earns a net spread of 0.75% over financing costs on its positions and uses 12 times leverage. What is the approximate return on equity before fees?",
    "options": {
      "A": "9.0%",
      "B": "0.75%",
      "C": "6.0%",
      "D": "12.0%"
    },
    "answer": "A",
    "explanation": "The return on equity is the spread times leverage: 0.75% times 12 is 9.0%. The unlevered 0.75% ignores leverage.",
    "id": 531
  },
  {
    "domain": "hf_relative_value",
    "question": "In a pairs trade, the spread between two stocks has a historical mean of 2.0 and a standard deviation of 0.5. It now stands at 3.25. What is the z-score?",
    "options": {
      "A": "2.5",
      "B": "1.25",
      "C": "6.5",
      "D": "0.6"
    },
    "answer": "A",
    "explanation": "The z-score is (3.25 minus 2.0) divided by 0.5, which is 2.5. Dividing the deviation by the mean gives 0.6.",
    "id": 532
  },
  {
    "domain": "hf_relative_value",
    "question": "In a pairs trade, the spread of stock A against stock B is 2 standard deviations above its historical mean. Which position does the trader typically take?",
    "options": {
      "A": "Long stock A and short stock B",
      "B": "Long both stocks",
      "C": "Short both stocks",
      "D": "Short stock A and long stock B"
    },
    "answer": "D",
    "explanation": "The relationship says A looks expensive relative to B, so the trader shorts A, buys B, and expects the spread to revert to its mean.",
    "id": 533
  },
  {
    "domain": "hf_relative_value",
    "question": "Why do statistical arbitrage managers prefer cointegration to simple correlation when choosing pairs?",
    "options": {
      "A": "High daily return correlation implies the price spread tends to revert",
      "B": "Cointegration measures daily return correlation, which is more stable",
      "C": "Cointegration removes the need for a stop-loss on the trade",
      "D": "Cointegrated prices share a long-run relationship, so the spread tends to revert"
    },
    "answer": "D",
    "explanation": "Two series can be highly correlated in daily returns but drift apart over time. Cointegration means a linear combination is stationary, which supports mean reversion.",
    "id": 534
  },
  {
    "domain": "hf_relative_value",
    "question": "A capital structure arbitrage manager believes a company's equity is overvalued relative to its bonds. Which position expresses this view?",
    "options": {
      "A": "Short the stock and buy the company's bonds",
      "B": "Buy the stock and short the company's bonds",
      "C": "Buy the stock and sell credit default protection",
      "D": "Short the bonds and buy credit protection"
    },
    "answer": "A",
    "explanation": "The relative value view is that equity is rich versus debt, so the trade is short equity and long the cheaper debt, which gains when the pricing gap narrows.",
    "id": 535
  },
  {
    "domain": "hf_relative_value",
    "question": "A bond has a spread of 185 basis points over the risk-free rate, and credit default swap protection on the same issuer costs 140 basis points per year. Buying the bond and the protection locks in what carry?",
    "options": {
      "A": "325 basis points",
      "B": "45 basis points",
      "C": "140 basis points",
      "D": "185 basis points"
    },
    "answer": "B",
    "explanation": "The bond earns 185 basis points and the protection costs 140, so the hedged carry is 45 basis points. This negative basis trade assumes the position is held to maturity with funding in place.",
    "id": 536
  },
  {
    "domain": "hf_relative_value",
    "question": "What was the main lesson of the 1998 Long-Term Capital Management failure for relative value strategies?",
    "options": {
      "A": "Convergence trades with low leverage lose heavily when spreads narrow",
      "B": "Relative value strategies are protected by diversification across many trades, so correlations between convergence trades stay low in a crisis",
      "C": "Convergence trades with high leverage can lose heavily if spreads widen before they converge",
      "D": "Credit trades are riskier than interest rate trades because of default"
    },
    "answer": "C",
    "explanation": "LTCM held many highly levered trades that looked unrelated but were all exposed to liquidity and spread widening. Margin calls forced liquidation before the spreads could converge.",
    "id": 537
  },
  {
    "domain": "hf_relative_value",
    "question": "Which return profile is typical of relative value hedge fund strategies?",
    "options": {
      "A": "Occasional large gains with a risk of frequent small losses, producing positive skewness",
      "B": "Returns that closely track the equity market with higher volatility",
      "C": "Returns that are symmetric with thin tails and low autocorrelation",
      "D": "Steady small gains with a risk of occasional large losses, producing negative skewness"
    },
    "answer": "D",
    "explanation": "Relative value strategies harvest small spreads and are often described as picking up nickels in front of a steamroller, with negative skew and fat tails.",
    "id": 538
  },
  {
    "domain": "hf_relative_value",
    "question": "Which exposure is a relative value strategy usually most dependent on, even though its equity market beta is low?",
    "options": {
      "A": "Commodity price trends",
      "B": "Liquidity and funding availability",
      "C": "Momentum in currency markets",
      "D": "Merger announcement activity"
    },
    "answer": "B",
    "explanation": "Relative value positions are usually levered and financed in repo or prime brokerage, so a tightening of liquidity and funding can force liquidation even when market beta is near zero.",
    "id": 539
  },
  {
    "domain": "hf_relative_value",
    "question": "A fixed-income manager sets up a butterfly by buying the 2-year and 10-year bonds and selling the 5-year bond, with weights set so net DV01 is zero. What risk does the weighting remove?",
    "options": {
      "A": "Exposure to changes in the curvature of the curve",
      "B": "Exposure to a parallel shift in the yield curve",
      "C": "Exposure to credit spread changes",
      "D": "Exposure to changes in the shape of the repo curve"
    },
    "answer": "B",
    "explanation": "Setting net DV01 to zero hedges against a parallel shift, leaving the position exposed to curvature, which is what the trade expresses.",
    "id": 540
  },
  {
    "domain": "hf_relative_value",
    "question": "What is a busted convertible?",
    "options": {
      "A": "A convertible whose stock price is far above the conversion price, so it trades like equity",
      "B": "A convertible that has been called by the issuer before maturity",
      "C": "A convertible whose stock price is far below the conversion price, so it trades like a straight bond",
      "D": "A convertible whose coupon has been suspended after a covenant breach"
    },
    "answer": "C",
    "explanation": "When the stock is far below the conversion price, the option value is small and delta is close to zero, so the bond is driven by credit and interest rates.",
    "id": 541
  },
  {
    "domain": "hf_relative_value",
    "question": "A convertible bond is deep in the money, with the stock far above the conversion price. How does its delta compare with an out-of-the-money convertible?",
    "options": {
      "A": "Delta is close to 1, so the bond moves almost one for one with the stock",
      "B": "Delta is close to 0, so the bond moves little with the stock",
      "C": "Delta is negative, so the bond rises when the stock falls",
      "D": "Delta is equal to the bond's duration"
    },
    "answer": "A",
    "explanation": "A deep in-the-money convertible behaves like the underlying equity, so its delta approaches one.",
    "id": 542
  },
  {
    "domain": "hf_relative_value",
    "question": "A convertible arbitrageur is delta-hedged and the stock price rises. What adjustment keeps the position delta neutral?",
    "options": {
      "A": "Buy back shares, because the convertible's delta has fallen",
      "B": "Sell the convertible, because its gamma has turned negative",
      "C": "Make no adjustment, because delta is constant",
      "D": "Short more shares, because the convertible's delta has increased"
    },
    "answer": "D",
    "explanation": "A rising stock lifts the convertible's delta, so the hedge needs additional short stock. Buying back on the way down is the reverse adjustment.",
    "id": 543
  },
  {
    "domain": "hf_relative_value",
    "question": "A delta-hedged long option position has a gamma of 0.05 per dollar. The stock moves by $4 during the period. Ignoring time decay, what is the approximate gamma gain per option?",
    "options": {
      "A": "$0.20",
      "B": "$0.80",
      "C": "$0.40",
      "D": "$0.10"
    },
    "answer": "C",
    "explanation": "The gamma gain is one half times gamma times the squared move: 0.5 times 0.05 times 16 is $0.40. Dropping the one half gives $0.80.",
    "id": 544
  },
  {
    "domain": "hf_relative_value",
    "question": "Which risk is specific to a short stock position used to hedge a convertible bond?",
    "options": {
      "A": "A call of the bond by the issuer at par",
      "B": "A decline in interest rates that lowers the bond floor and raises the value of the conversion option",
      "C": "A recall of borrowed shares or a squeeze that forces a costly buy-in",
      "D": "A narrowing of implied volatility on the bond"
    },
    "answer": "C",
    "explanation": "Short sellers depend on the lender; if the shares are recalled or demand pushes the price up, the arbitrageur may be forced to cover at a loss.",
    "id": 545
  },
  {
    "domain": "hf_relative_value",
    "question": "A statistical arbitrage fund holds many small positions with short holding periods. Which event in August 2007 most hurt such funds?",
    "options": {
      "A": "Rapid deleveraging by similar quantitative funds, causing losses on crowded positions",
      "B": "A sudden rise in commodity prices that distorted factor returns and caused simultaneous losses across many unrelated strategies",
      "C": "A change in tax rules that cut the funds' financing",
      "D": "A sharp rise in merger activity that squeezed spreads"
    },
    "answer": "A",
    "explanation": "In the August 2007 quant event, crowded positions were liquidated at the same time, producing losses on trades that had little in common with the broader market moves.",
    "id": 546
  },
  {
    "domain": "hf_relative_value",
    "question": "Which description best fits a volatility arbitrage manager running a delta-neutral long straddle?",
    "options": {
      "A": "The position gains when realized volatility is lower than implied volatility",
      "B": "The position gains when the underlying price stays near the strike",
      "C": "The position gains when realized volatility is higher than implied volatility",
      "D": "The position gains when interest rates fall while the stock is unchanged"
    },
    "answer": "C",
    "explanation": "A long straddle pays off from large movement and, when delta-hedged, earns the difference between realized and implied volatility, net of time decay.",
    "id": 547
  },
  {
    "domain": "hf_relative_value",
    "question": "A manager buys a bond and simultaneously buys credit default swap protection on the same issuer, and the CDS spread is below the bond spread. What is this trade called?",
    "options": {
      "A": "A positive basis trade",
      "B": "A curve flattener",
      "C": "A dispersion trade",
      "D": "A negative basis trade"
    },
    "answer": "D",
    "explanation": "When the CDS spread is below the cash bond spread, the basis is negative and buying both locks in the difference as carry.",
    "id": 548
  },
  {
    "domain": "hf_relative_value",
    "question": "Why is the compounding of small gains with leverage a particular concern in relative value strategies?",
    "options": {
      "A": "Small mispricings need leverage to be meaningful, which magnifies losses when spreads widen",
      "B": "Small mispricings produce large returns, so leverage is rarely needed",
      "C": "Leverage lowers financing costs as positions grow, which reduces the risk of margin calls and lets the manager hold losing trades",
      "D": "Leverage makes spreads converge faster, which reduces holding periods"
    },
    "answer": "A",
    "explanation": "Relative value spreads are narrow, so managers lever up to earn useful returns. That same leverage magnifies losses and the risk of forced liquidation when spreads move against the position.",
    "id": 549
  },
  {
    "domain": "hf_relative_value",
    "question": "A relative value manager buys a convertible bond and sells the issuer's stock. Which factor is the main source of return other than interest income and the short rebate?",
    "options": {
      "A": "Dividend income from the short stock",
      "B": "Capital gains from the stock's trend",
      "C": "The bond's change in value from a rise in default risk",
      "D": "Gamma trading profits from rebalancing the hedge"
    },
    "answer": "D",
    "explanation": "Beyond carry, a delta-hedged convertible earns from rebalancing as the stock moves, and from implied volatility differences between the option embedded in the bond and the market.",
    "id": 550
  },
  {
    "domain": "hf_industry_fof",
    "question": "A hedge fund with $200 million at the start of the year charges a 2% management fee on beginning assets and a 20% incentive fee on profit after the management fee, with no hurdle. The fund earns a 15% gross return before any fees. What is the net return to investors?",
    "options": {
      "A": "10.0%",
      "B": "11.0%",
      "C": "10.4%",
      "D": "12.0%"
    },
    "answer": "C",
    "explanation": "Gross profit is $30 million and the management fee is $4 million, leaving $26 million. The incentive fee is 20% of $26 million, or $5.2 million, so net profit is $20.8 million, or 10.4%. Charging the incentive fee on the gross profit gives 10.0% instead, which ignores that the fee is calculated after the management fee.",
    "id": 551
  },
  {
    "domain": "hf_industry_fof",
    "question": "A fund earns 14% after management fees. It has a 6% hard hurdle and a 20% incentive fee that applies only to returns above the hurdle. What is the net return to investors after the incentive fee?",
    "options": {
      "A": "11.2%",
      "B": "12.4%",
      "C": "12.8%",
      "D": "11.6%"
    },
    "answer": "B",
    "explanation": "The incentive fee applies to the 8% excess over the hurdle, which is 1.6%. Net return is 14% minus 1.6%, or 12.4%. A fee of 2.8% on the whole 14% is what a soft hurdle with full catch-up would charge, giving 11.2%.",
    "id": 552
  },
  {
    "domain": "hf_industry_fof",
    "question": "An investor puts $100 in a fund with a 20% incentive fee, a high-water mark and no management fee. Year 1 gross return is +20%, year 2 is -10%, and year 3 is +15%. What is the incentive fee in year 3, per $100 of original investment, rounded to two decimals?",
    "options": {
      "A": "$0.81",
      "B": "$3.13",
      "C": "$0.01",
      "D": "$1.61"
    },
    "answer": "A",
    "explanation": "After year 1 the fee is $4.00 and net asset value is $116.00, which becomes the high-water mark. Year 2 takes value to $104.40 and year 3 to $120.06. Only the $4.06 above the $116.00 mark is charged, so the fee is 20% of $4.06, or $0.81. Charging on the full $15.66 recovery would give $3.13.",
    "id": 553
  },
  {
    "domain": "hf_industry_fof",
    "question": "A hedge fund manager has been paid incentive fees for two years, but a large loss in year three leaves the fund below its earlier peak. Which provision would let investors recover part of the previously paid incentive fees?",
    "options": {
      "A": "A soft lockup that charges a redemption fee on early exits",
      "B": "A clawback or performance fee holdback arrangement",
      "C": "A side pocket that separates the illiquid positions",
      "D": "A gate that limits quarterly redemptions to a set share"
    },
    "answer": "B",
    "explanation": "A clawback or holdback ties the manager's retained incentive fees to cumulative performance, so earlier fees can be returned or were never fully paid out. Lockups, side pockets and gates govern liquidity, not fee recovery.",
    "id": 554
  },
  {
    "domain": "hf_industry_fof",
    "question": "An investor in a new hedge fund cannot redeem any shares for the first twelve months after subscribing. What is this restriction called?",
    "options": {
      "A": "A gate provision",
      "B": "A lockup period",
      "C": "A high-water mark",
      "D": "A notice period"
    },
    "answer": "B",
    "explanation": "A lockup bars redemptions for an initial period, protecting the manager from early outflows while the strategy is built. A gate limits the share of fund assets redeemed on a given date, and a notice period is the advance warning required before a permitted redemption.",
    "id": 555
  },
  {
    "domain": "hf_industry_fof",
    "question": "A fund with $500 million of net assets has a quarterly fund-level gate of 10% of fund net asset value. Investors submit redemption requests totaling $125 million, and requests are filled pro rata. How much does an investor who requested $10 million receive this quarter?",
    "options": {
      "A": "$5 million",
      "B": "$8 million",
      "C": "$4 million",
      "D": "$10 million"
    },
    "answer": "C",
    "explanation": "The gate allows $50 million of redemptions. That is 40% of the $125 million requested, so each investor receives 40% of the request, which is $4 million. The unfilled amount rolls to the next dealing date under typical terms.",
    "id": 556
  },
  {
    "domain": "hf_industry_fof",
    "question": "A hedge fund holds a small position in a private placement that cannot be valued or sold quickly. The manager moves it into a separate account within the fund. What is this structure?",
    "options": {
      "A": "A master-feeder structure",
      "B": "A side pocket",
      "C": "A fund-level gate",
      "D": "An equalization account"
    },
    "answer": "B",
    "explanation": "A side pocket isolates illiquid or hard-to-value assets so that redeeming investors are not paid at a doubtful valuation and remaining investors are not left with the illiquid residue. Master-feeder and equalization address different issues.",
    "id": 557
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which service is normally provided by a hedge fund's prime broker?",
    "options": {
      "A": "Independent calculation of the fund's net asset value and investor register",
      "B": "Securities lending, margin financing and trade clearing",
      "C": "Annual audit of the fund's financial statements",
      "D": "Choosing the trading strategy and position sizes"
    },
    "answer": "B",
    "explanation": "Prime brokers supply leverage, short-sale borrowing, custody and clearing. The administrator calculates net asset value, the auditor audits the statements, and strategy selection belongs to the manager.",
    "id": 558
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which party is generally responsible for independently calculating a hedge fund's net asset value and maintaining its investor register?",
    "options": {
      "A": "The prime broker",
      "B": "The manager's trading desk",
      "C": "The fund administrator",
      "D": "The fund's legal counsel"
    },
    "answer": "C",
    "explanation": "An independent administrator reduces the risk of manipulated valuations by pricing positions and processing subscriptions and redemptions. A prime broker provides financing and clearing, and the manager's own trading desk should not set its own fund's prices.",
    "id": 559
  },
  {
    "domain": "hf_industry_fof",
    "question": "A hedge fund database starts the period with 10 funds. Eight survive and average +9% for the year, while two liquidate and average -11%. How large is the survivorship bias in average return, in percentage points, if the database only reports survivors?",
    "options": {
      "A": "4.0",
      "B": "2.0",
      "C": "5.0",
      "D": "3.0"
    },
    "answer": "A",
    "explanation": "The full-sample average is (8 x 9 + 2 x -11) / 10 = 5.0%. Survivors alone average 9%, so the reported figure overstates the true average by 4.0 points. The full-sample average itself is 5.0%, and the 20-point gap between groups is not the bias.",
    "id": 560
  },
  {
    "domain": "hf_industry_fof",
    "question": "A database vendor adds a new fund to its index and also adds the fund's prior thirty-six months of strong returns. Which bias does this create?",
    "options": {
      "A": "Backfill bias, also called instant history bias",
      "B": "Survivorship bias, from dropping funds that closed",
      "C": "Stale pricing bias, from infrequent valuation",
      "D": "Look-ahead bias in benchmark construction"
    },
    "answer": "A",
    "explanation": "Funds typically choose to enter a database after good results, and adding their earlier history inflates index returns. Survivorship bias concerns missing dead funds, which is a different problem.",
    "id": 561
  },
  {
    "domain": "hf_industry_fof",
    "question": "Most hedge fund managers report to databases voluntarily. Which problem does this feature most directly create?",
    "options": {
      "A": "Liquidity bias, since all funds report the same dealing frequency",
      "B": "Duration bias, since fund returns reflect bond maturities",
      "C": "Currency bias, since returns are converted into one currency",
      "D": "Self-selection bias, since weak managers may choose not to report"
    },
    "answer": "D",
    "explanation": "Because reporting is voluntary, managers with poor results or closed funds may stay out, so the database is not a random sample of the industry. The other options describe unrelated issues.",
    "id": 562
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which feature best distinguishes an investable hedge fund index from a non-investable index?",
    "options": {
      "A": "It is computed from net returns rather than from gross returns of its funds",
      "B": "It holds a much larger number of constituent funds",
      "C": "It is rebalanced less often than other indexes do",
      "D": "Constituent funds accept new money and meet liquidity criteria"
    },
    "answer": "D",
    "explanation": "Investable indexes include only funds that are open to capital and provide regular pricing, which makes them tradable but less representative of the industry. Non-investable indexes cover a broader universe, including closed funds, and tend to report higher returns.",
    "id": 563
  },
  {
    "domain": "hf_industry_fof",
    "question": "An underlying hedge fund earns 20% gross, charges a 2% management fee and a 20% incentive fee on profit after the management fee, so investors in the fund net 14.4%. A fund of funds that holds it charges a 1% management fee and a 10% incentive fee on its own profit after its management fee. What is the net return to the fund of funds investor?",
    "options": {
      "A": "13.40%",
      "B": "11.96%",
      "C": "12.06%",
      "D": "12.40%"
    },
    "answer": "C",
    "explanation": "Underlying net return is 14.4%. The fund of funds takes 1.0%, leaving 13.4%, and then 10% of that 13.4% as an incentive fee, which is 1.34%. Net return is 12.06%. Ignoring the second-layer incentive fee gives 13.40%, and charging 10% on the full 14.4% gives 11.96%.",
    "id": 564
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which is the most commonly cited disadvantage of investing through a fund of funds rather than directly in single hedge funds?",
    "options": {
      "A": "Lower diversification across a set of managers than a single fund gives",
      "B": "Weaker due diligence on the underlying managers",
      "C": "Limited access to managers closed to new money",
      "D": "Fee layering, since investors pay fees at two levels"
    },
    "answer": "D",
    "explanation": "Investors pay management and incentive fees twice, which reduces net returns. Diversification, due diligence and access are usually advantages of fund of funds structures.",
    "id": 565
  },
  {
    "domain": "hf_industry_fof",
    "question": "A fund of funds allocates equally to two managers. Manager X returns +20% and Manager Y returns -10%, both before a 20% incentive fee, with no management fees. The fund of funds charges no fees of its own. What is the investor's net return?",
    "options": {
      "A": "4.0%",
      "B": "5.0%",
      "C": "3.0%",
      "D": "1.0%"
    },
    "answer": "C",
    "explanation": "Manager X charges 20% of 20%, or 4%, leaving 16%. Manager Y charges nothing because it lost money, leaving -10%. The equal-weighted result is 0.5 x 16 + 0.5 x -10 = 3.0%. Computing a fee on the blended 5% gross return would give 4.0%, but each manager charges separately, so losses at one manager do not offset fees at the other.",
    "id": 566
  },
  {
    "domain": "hf_industry_fof",
    "question": "A multi-manager hedge fund platform differs from a traditional fund of funds mainly because it:",
    "options": {
      "A": "It invests in externally managed funds chosen with the help of a consultant",
      "B": "It offers investors daily liquidity on every underlying position",
      "C": "It leaves risk management to each external manager separately",
      "D": "It employs its own trading teams and reallocates capital internally"
    },
    "answer": "D",
    "explanation": "A multi-manager platform employs the traders itself and allocates among them, so it avoids the second fee layer and can enforce firm-wide risk limits. A fund of funds invests in separate external funds.",
    "id": 567
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which structure is most likely to give retail investors daily dealing in hedge-fund-like strategies?",
    "options": {
      "A": "A private limited partnership with an annual redemption date",
      "B": "A liquid alternative fund, such as a UCITS or mutual fund",
      "C": "A feeder fund with a side pocket for illiquid assets",
      "D": "A master fund that has a three-year lockup period"
    },
    "answer": "B",
    "explanation": "Liquid alternative funds operate under regulated fund rules that require frequent liquidity, which limits leverage and illiquid holdings. Private partnerships offer far less frequent dealing.",
    "id": 568
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which approach to hedge fund replication uses a regression of historical fund returns on liquid factors to build a portfolio of those factors?",
    "options": {
      "A": "Factor-based replication",
      "B": "Rule-based replication",
      "C": "Distribution replication",
      "D": "Direct cloning of disclosed holdings"
    },
    "answer": "A",
    "explanation": "Factor-based replication estimates exposures of hedge fund returns to a set of risk factors and then holds those factors at fixed or rolling weights. Rule-based replication mimics a strategy, and distribution replication matches return moments.",
    "id": 569
  },
  {
    "domain": "hf_industry_fof",
    "question": "A US-taxable investor and a non-US investor both want to invest in a US hedge fund trading with leverage. A common solution is a master-feeder structure. What is the purpose of the offshore feeder?",
    "options": {
      "A": "It raises the maximum leverage that the master fund is permitted to use",
      "B": "It removes the manager's duty to register with regulators",
      "C": "It lets non-US and tax-exempt investors avoid certain US tax filings",
      "D": "It gives all feeder investors identical returns each year"
    },
    "answer": "C",
    "explanation": "Offshore feeders are often corporations, which block US tax exposure for non-US and tax-exempt investors, while taxable US investors use an onshore partnership. Both feed one master fund where the portfolio is managed.",
    "id": 570
  },
  {
    "domain": "hf_industry_fof",
    "question": "A hedge fund allows investors to redeem at any time after one year, but redemptions in the first year are permitted if the investor pays a 3% fee. How is this lockup best described?",
    "options": {
      "A": "A hard lockup",
      "B": "A soft lockup",
      "C": "A fund-level gate",
      "D": "A high-water mark"
    },
    "answer": "B",
    "explanation": "A soft lockup allows early redemption in exchange for a penalty, whereas a hard lockup bars redemption entirely. A gate limits the total share of assets redeemed on a dealing date.",
    "id": 571
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which feature of a hedge fund's offering terms most directly addresses the mismatch between a fund's illiquid assets and investors' ability to withdraw?",
    "options": {
      "A": "A high-water mark applied to the incentive fee",
      "B": "A management company located in another country",
      "C": "A larger number of investor share classes offered by the fund manager",
      "D": "Redemption restrictions such as notice periods, lockups and gates"
    },
    "answer": "D",
    "explanation": "Longer notice periods, lockups and gates give the manager time to sell assets in an orderly way. Fee structures and share class count do not affect liquidity mismatch.",
    "id": 572
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which of the following is a primary operational due diligence check on a hedge fund?",
    "options": {
      "A": "Measuring the fund's alpha over the most recent quarter of trading",
      "B": "Confirming that the administrator, auditor and prime broker are independent",
      "C": "Comparing the fund's return with a broad stock index",
      "D": "Verifying that the manager takes short positions"
    },
    "answer": "B",
    "explanation": "Operational due diligence focuses on controls, service providers, valuation processes and compliance, since many fund failures come from fraud or process breakdowns rather than poor strategy. The other options are investment due diligence items.",
    "id": 573
  },
  {
    "domain": "hf_industry_fof",
    "question": "A long-short equity manager that had always held mid-cap value stocks starts buying large positions in distressed bonds without notifying investors. Which risk does this illustrate?",
    "options": {
      "A": "Style drift",
      "B": "Survivorship risk",
      "C": "Gate risk",
      "D": "Backfill risk"
    },
    "answer": "A",
    "explanation": "Style drift occurs when a manager departs from the stated strategy, which changes the fund's risk profile and can break the investor's portfolio design. Monitoring against the offering documents and past exposures helps detect it.",
    "id": 574
  },
  {
    "domain": "hf_industry_fof",
    "question": "A hedge fund closes to new investors but allows existing investors to add capital. What is this arrangement called?",
    "options": {
      "A": "A hard close",
      "B": "A soft close",
      "C": "A side pocket",
      "D": "A lockup extension"
    },
    "answer": "B",
    "explanation": "A soft close accepts only additional capital from current investors, while a hard close stops all new capital. Managers close to protect returns when capacity is limited.",
    "id": 575
  },
  {
    "domain": "hf_industry_fof",
    "question": "A hedge fund admits investors on different dates during the year. Which accounting method makes sure each investor pays an incentive fee only on gains earned since that investor's own entry?",
    "options": {
      "A": "Time-weighted rebalancing of positions",
      "B": "Marking each holding to model",
      "C": "Gross-of-fee return reporting",
      "D": "Equalization or series accounting"
    },
    "answer": "D",
    "explanation": "Equalization adjusts for the different entry net asset values of investors, and series accounting issues a new series of shares at each subscription date, so fees line up with each investor's own experience. Without it, late entrants may pay fees on gains they did not share.",
    "id": 576
  },
  {
    "domain": "hf_industry_fof",
    "question": "From the manager's perspective, the incentive fee of a hedge fund with a high-water mark is best described as:",
    "options": {
      "A": "A put option on fund returns, with a strike at the hurdle",
      "B": "A fixed annuity paid out of the fund's assets",
      "C": "A call option on fund returns, with a strike near the high-water mark",
      "D": "A forward contract on the management company's revenue"
    },
    "answer": "C",
    "explanation": "The manager receives a share of gains above the mark and nothing below it, which is a call-like payoff. This asymmetry can encourage risk taking, which is why investors look at the manager's own capital in the fund.",
    "id": 577
  },
  {
    "domain": "hf_industry_fof",
    "question": "A fund charges a 2% management fee on average assets during the year. Assets were $400 million at the start and $440 million at the end, with the two figures averaged. What is the management fee for the year?",
    "options": {
      "A": "$8.4 million",
      "B": "$8.0 million",
      "C": "$8.8 million",
      "D": "$9.2 million"
    },
    "answer": "A",
    "explanation": "Average assets are ($400 million + $440 million) / 2 = $420 million, and 2% of that is $8.4 million. Using beginning assets gives $8.0 million, and ending assets gives $8.8 million.",
    "id": 578
  },
  {
    "domain": "hf_industry_fof",
    "question": "A fund has an 8% preferred return, a full (100%) catch-up and a 20% incentive fee. A given period earns a 9% return before the incentive fee on $100 of capital. What incentive fee is paid on that capital?",
    "options": {
      "A": "$1.80",
      "B": "$0.20",
      "C": "$1.00",
      "D": "$0.00"
    },
    "answer": "C",
    "explanation": "The first 8% goes to investors. The remaining $1.00 goes entirely to the manager under the 100% catch-up, but catch-up is not complete because the manager has not yet reached 20% of total profit. The fee is therefore $1.00. A flat 20% of $9 would be $1.80, and 20% of the excess alone would be $0.20.",
    "id": 579
  },
  {
    "domain": "hf_industry_fof",
    "question": "A fund has an 8% hurdle, a full (100%) catch-up and a 20% incentive fee. If the fund earns 12% on $100 of capital, what is the incentive fee?",
    "options": {
      "A": "$0.80",
      "B": "$1.60",
      "C": "$2.00",
      "D": "$2.40"
    },
    "answer": "D",
    "explanation": "Investors take the first $8. The manager takes the next $2.00 in catch-up until it holds 20% of the profit so far (2 out of 10). The remaining $2.00 splits 80/20, giving the manager $0.40 more. The total is $2.40, which is 20% of the full $12 profit.",
    "id": 580
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which regulatory approach is most associated with hedge fund advisers in the European Union?",
    "options": {
      "A": "A ban on leverage above two times fund assets",
      "B": "Mandatory daily redemption for all alternative funds",
      "C": "Licensing under the US Securities Act of 1933",
      "D": "Authorization and reporting under the AIFMD"
    },
    "answer": "D",
    "explanation": "AIFMD sets authorization, reporting and risk-management requirements for managers of alternative funds marketed in the EU. It does not ban leverage outright or impose daily redemption.",
    "id": 581
  },
  {
    "domain": "hf_industry_fof",
    "question": "A US private fund relies on the exemption that limits it to no more than 100 beneficial owners and does not require investors to be qualified purchasers. Which exemption is this?",
    "options": {
      "A": "Section 3(c)(7) of the Investment Company Act",
      "B": "Regulation S of the Securities Act",
      "C": "Section 3(c)(1) of the Investment Company Act",
      "D": "Rule 144A of the Securities Act"
    },
    "answer": "C",
    "explanation": "Section 3(c)(1) funds are limited to 100 beneficial owners, while Section 3(c)(7) funds can accept an unlimited number of qualified purchasers, subject to other rules. Regulation S and Rule 144A address securities offerings and resales.",
    "id": 582
  },
  {
    "domain": "hf_industry_fof",
    "question": "An administrator, after receiving prices from the manager only, issues net asset value statements for a fund holding hard-to-value securities. What is the main weakness?",
    "options": {
      "A": "The fund will be unable to pay a performance fee later, because the high-water mark cannot be calculated",
      "B": "Prices are not independent, so valuation may be biased in the manager's favor",
      "C": "The fund will have to be audited twice a year",
      "D": "The fund will have a lower capacity for leverage"
    },
    "answer": "B",
    "explanation": "Independent pricing is a core control. If the manager supplies marks for illiquid securities, performance and fee calculations can be inflated.",
    "id": 583
  },
  {
    "domain": "hf_industry_fof",
    "question": "Hedge fund returns reported for a strategy holding illiquid securities that are marked infrequently tend to show which effect?",
    "options": {
      "A": "Smoothed returns, with lower measured volatility and higher autocorrelation",
      "B": "Larger measured volatility and negative autocorrelation, because infrequent marks create artificial reversals in the series",
      "C": "Higher liquidity at each dealing date for investors",
      "D": "Return series that closely match the equity index"
    },
    "answer": "A",
    "explanation": "Infrequent or conservative marking spreads price changes across periods, which lowers observed volatility and raises autocorrelation. This makes Sharpe ratios look better than the true economic risk.",
    "id": 584
  },
  {
    "domain": "hf_industry_fof",
    "question": "A key person clause in a hedge fund's documents is intended to:",
    "options": {
      "A": "The manager is prevented from changing fee levels in later years",
      "B": "Investors can suspend contributions or redeem if named professionals leave",
      "C": "The number of investors in the fund is limited to 100",
      "D": "The fund is required to hold at least 5% in cash"
    },
    "answer": "B",
    "explanation": "Because many hedge fund results rest on one or two individuals, key person provisions give investors protection when those people depart. The other options address fees, investor counts and cash policy.",
    "id": 585
  },
  {
    "domain": "hf_industry_fof",
    "question": "Equal-weighted hedge fund indices commonly report higher returns than asset-weighted indices over many periods. Which explanation is most consistent with this pattern?",
    "options": {
      "A": "Asset-weighted indices use net returns while equal-weighted ones use gross",
      "B": "Smaller funds may outperform, and asset-weighting favors large funds",
      "C": "Equal-weighted indices exclude funds that use leverage",
      "D": "Asset-weighted indices include many funds that have closed"
    },
    "answer": "B",
    "explanation": "Small funds can be nimble and take positions that large funds cannot, so giving each fund the same weight tends to lift index returns. The other options misstate how indices are built.",
    "id": 586
  },
  {
    "domain": "hf_industry_fof",
    "question": "A manager says the fund lost 5% last quarter but is 'up 40% since inception'. A fiduciary reviewing the fund finds the inception NAV was set at a time of unusually low prices. Which approach is most prudent for analyzing the fund?",
    "options": {
      "A": "Rely on the since-inception figure because it covers the longest span",
      "B": "Judge skill from the most recent quarter alone",
      "C": "Disregard the figure since performance data cannot be meaningful",
      "D": "Look at rolling windows and drawdown history, not just since inception"
    },
    "answer": "D",
    "explanation": "Since-inception returns depend heavily on the start date, so rolling windows and drawdown history show the risk and consistency of the record. Single-period results are noisy, and discarding performance data altogether is not a sound review.",
    "id": 587
  },
  {
    "domain": "hf_industry_fof",
    "question": "A fund of funds says its main goal is to reduce the effect of any single manager failing. Which design feature most directly supports this goal?",
    "options": {
      "A": "A cap on the allocation to any one underlying manager",
      "B": "A longer lockup on the fund of funds itself",
      "C": "A higher incentive fee for the fund of funds manager each year",
      "D": "A portfolio built from managers in one strategy"
    },
    "answer": "A",
    "explanation": "Position limits spread exposure, so a blow-up at one manager affects only a small part of the portfolio. Concentrating in one strategy would do the opposite.",
    "id": 588
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which statement best describes how fund of funds managers add value in the selection stage?",
    "options": {
      "A": "They run investment and operational due diligence and monitor managers",
      "B": "They deliver returns above the average hedge fund index",
      "C": "They remove the fees charged at the underlying fund level",
      "D": "They negotiate identical redemption terms for every underlying fund"
    },
    "answer": "A",
    "explanation": "Selection, monitoring and portfolio construction are the main value drivers. They cannot guarantee returns or remove underlying fees, and underlying fund terms differ.",
    "id": 589
  },
  {
    "domain": "hf_industry_fof",
    "question": "When a market crisis hits, several different hedge fund strategies lose money together, even though their historical correlation was low. What does this suggest about diversification across strategies?",
    "options": {
      "A": "Correlations stay stable across all market conditions",
      "B": "Diversification across strategies has no effect on risk in any setting",
      "C": "Correlations can rise in stress, so diversification shrinks when most needed",
      "D": "Hedge fund strategies depend on one factor and cannot be mixed"
    },
    "answer": "C",
    "explanation": "Shared exposures to liquidity and leverage can cause losses to occur together during crises. Average correlations understate this, which is why tail dependence is studied.",
    "id": 590
  },
  {
    "domain": "hf_industry_fof",
    "question": "A manager claims 'alpha' of 6%. An analyst regresses the fund's returns on equity, credit and volatility factors and finds that most of the return is explained by short volatility exposure. What does this result suggest?",
    "options": {
      "A": "The return is pure manager skill that cannot be replicated",
      "B": "The fund has no exposure to risk in different market conditions",
      "C": "Much of the return is alternative beta that could be obtained more cheaply",
      "D": "The fund's reported track record is likely fraudulent"
    },
    "answer": "C",
    "explanation": "Systematic exposures such as short volatility earn a premium that is compensation for risk, not skill. Investors should pay hedge fund fees only for true alpha.",
    "id": 591
  },
  {
    "domain": "hf_industry_fof",
    "question": "What is a primary reason hedge funds adopt a capacity limit?",
    "options": {
      "A": "Strategy returns can fall as assets grow because trades move prices",
      "B": "Regulators prohibit funds above a fixed size limit",
      "C": "A larger fund cannot hire a prime broker for financing",
      "D": "Incentive fees cannot be charged on large funds"
    },
    "answer": "A",
    "explanation": "Strategies in small or illiquid markets lose edge as size increases, so managers may close to new capital. Regulators do not set a universal size cap and prime brokers serve large funds.",
    "id": 592
  },
  {
    "domain": "hf_industry_fof",
    "question": "In which situation is a performance fee crystallization frequency that is quarterly rather than annual more favorable to the manager?",
    "options": {
      "A": "When the fund returns a smooth 1% every month",
      "B": "When the fund has no high-water mark in place",
      "C": "When the fund has a three-year lockup that applies to all investors",
      "D": "When returns are volatile and gains recorded early might reverse later"
    },
    "answer": "D",
    "explanation": "More frequent crystallization locks in fees after gains before later losses, and with a high-water mark it limits the investor's protection in the later part of the year. With smooth returns, frequency matters little.",
    "id": 593
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which of the following best explains why a hedge fund's leverage is usually obtained from several prime brokers rather than one?",
    "options": {
      "A": "To reduce counterparty and funding risk if one prime broker tightens terms",
      "B": "To raise the fund's reported net asset value by splitting its financing sources",
      "C": "To avoid the payment of management fees",
      "D": "To receive higher interest on idle cash from each broker"
    },
    "answer": "A",
    "explanation": "After the 2008 crisis many managers diversified financing sources because a prime broker failure can freeze assets or force liquidations. Using several brokers does not change reported NAV or fees.",
    "id": 594
  },
  {
    "domain": "hf_industry_fof",
    "question": "An investor reads that a hedge fund index shows an annual return of 8.0% and a standard deviation of 4%, based on funds that price illiquid holdings infrequently. Which adjustment would give a more realistic risk estimate?",
    "options": {
      "A": "Divide the standard deviation by the square root of two to adjust for the number of periods in the year",
      "B": "Keep the best twelve months of the series",
      "C": "Unsmooth the return series to remove autocorrelation before computing volatility",
      "D": "Use arithmetic means of the highest quartile of returns"
    },
    "answer": "C",
    "explanation": "Unsmoothing methods adjust returns for serial correlation, which raises measured volatility and gives a truer view of risk and Sharpe ratio. The other approaches distort the data.",
    "id": 595
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which of these best describes a hedge fund 'gate' that is applied at the investor level?",
    "options": {
      "A": "It limits total fund redemptions to a share of assets",
      "B": "It limits each investor's redemption to a stated share of that investor's holding",
      "C": "It prevents investors from selling shares on a secondary market, so each investor must hold until the fund returns capital",
      "D": "It fixes the manager's fees during the lockup period"
    },
    "answer": "B",
    "explanation": "An investor-level gate caps the percentage any single investor can redeem, whereas a fund-level gate caps total redemptions across all investors on that date.",
    "id": 596
  },
  {
    "domain": "hf_industry_fof",
    "question": "A manager at a hedge fund of $1 billion is paid a 1.5% management fee and a 15% incentive fee. Compared with a 2 and 20 structure, which feature is most favorable to investors?",
    "options": {
      "A": "The fund is required to hold larger cash balances to cover the incentive fee accrual at each month end",
      "B": "The fund is barred from trading derivatives",
      "C": "The manager is obliged to hold shares of the fund",
      "D": "Lower fees reduce the breakeven return before investors earn net gains"
    },
    "answer": "D",
    "explanation": "Lower fees reduce the drag on gross returns. Fee levels do not by themselves limit instruments or cash holdings.",
    "id": 597
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which characteristic of the private placement of a hedge fund restricts offerings mainly to accredited investors in the United States?",
    "options": {
      "A": "A listing of the fund's shares on a public exchange",
      "B": "Registration of each investor with the securities regulator before the fund may accept any subscription money",
      "C": "Annual prospectus delivery to all retail investors",
      "D": "Reliance on Regulation D, which bars general solicitation under Rule 506(b)"
    },
    "answer": "D",
    "explanation": "Many US hedge funds sell interests privately under Regulation D to accredited investors and avoid general advertising unless they use the alternative 506(c) route. Public listing or retail prospectus delivery is not required.",
    "id": 598
  },
  {
    "domain": "hf_industry_fof",
    "question": "A hedge fund's net asset value shows steady gains for six years, then collapses after the manager is found to have invented trades. Which due diligence step would most likely have detected the problem earlier?",
    "options": {
      "A": "Verifying trades and positions with the prime broker and administrator",
      "B": "Comparing the fund's returns with its own marketing letters",
      "C": "Asking the manager to confirm the strategy in a signed side letter",
      "D": "Increasing the size of the allocation to the fund"
    },
    "answer": "A",
    "explanation": "Third-party confirmation of positions and cash is the key check against fabricated records. Marketing documents come from the manager and prove nothing independently.",
    "id": 599
  },
  {
    "domain": "hf_industry_fof",
    "question": "Which hedge fund indexes would be expected to show a smaller survivorship bias?",
    "options": {
      "A": "An index that retains dead funds' returns through liquidation",
      "B": "An index that removes funds from history when they stop reporting",
      "C": "An index that includes funds with ten years of history or more",
      "D": "An index that is built from the ten largest funds"
    },
    "answer": "A",
    "explanation": "Keeping the return history of liquidated funds removes the upward bias created by dropping failures. Requiring long histories can increase survivorship bias.",
    "id": 600
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A buyout fund invests $40 million in a portfolio company and receives a single payment of $110 million exactly five years later. What is the approximate annual IRR on this investment?",
    "options": {
      "A": "22.4%",
      "B": "18.4%",
      "C": "35.0%",
      "D": "28.8%"
    },
    "answer": "A",
    "explanation": "With one outflow and one inflow, IRR = (110/40)^(1/5) - 1 = 22.4%. Dividing the total gain by five years gives a simple average that ignores compounding, and using four or six periods miscounts the holding period.",
    "id": 601
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A private equity fund reports a DPI of 0.60x and an RVPI of 0.90x. What is its TVPI?",
    "options": {
      "A": "0.30x",
      "B": "1.50x",
      "C": "1.35x",
      "D": "0.54x"
    },
    "answer": "B",
    "explanation": "TVPI is the sum of DPI and RVPI, so 0.60 + 0.90 = 1.50x. Multiplying the two ratios (0.54x) or taking their gap (0.30x) has no meaning, and 1.35x would be an unexplained average.",
    "id": 602
  },
  {
    "domain": "private_equity_buyouts",
    "question": "An LP has paid in $80 million to a buyout fund, has received distributions of $36 million, and the remaining net asset value of its stake is $70 million. What is the fund's RVPI to the LP?",
    "options": {
      "A": "1.325x",
      "B": "0.450x",
      "C": "0.875x",
      "D": "1.944x"
    },
    "answer": "C",
    "explanation": "RVPI = residual value / paid-in capital = 70/80 = 0.875x. The 36/80 ratio (0.450x) is DPI, the 106/80 ratio is TVPI, and dividing NAV by distributions is not a standard multiple.",
    "id": 603
  },
  {
    "domain": "private_equity_buyouts",
    "question": "An investor committed $200 million to a buyout fund. To date the fund has called $120 million, of which $15 million was later returned and is eligible to be recalled. Assuming the recall right applies, how much remains available to be called?",
    "options": {
      "A": "$135 million",
      "B": "$65 million",
      "C": "$80 million",
      "D": "$95 million"
    },
    "answer": "D",
    "explanation": "Unfunded commitment = 200 - 120 = $80 million, plus the $15 million of recallable distributions, giving $95 million. Ignoring the recallable amount gives $80 million, and subtracting it instead gives $65 million.",
    "id": 604
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Which combination of factors best explains why a buyout fund usually shows negative net returns in its first two to three years?",
    "options": {
      "A": "Capital calls are returned to LPs as soon as an acquisition closes",
      "B": "Fees and deal costs are charged while holdings are still carried near cost",
      "C": "Portfolio companies are sold before the acquisition debt has had time to amortize",
      "D": "Carried interest is paid to the GP as soon as capital is deployed"
    },
    "answer": "B",
    "explanation": "Fees are charged on committed capital and transaction costs are expensed from the start, while investments are held near cost until value is created, producing the J-curve dip. Carry is paid only after returns are earned, and early sales and early returns of calls are not the cause.",
    "id": 605
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A whole-fund waterfall returns $100 million of contributed capital to LPs and then pays them a $30 million preferred return. The GP then receives 100% of distributions until it holds 20% of cumulative profit (full catch-up), after which profit is split 80/20. Total fund profit is $90 million. What is the GP's carried interest?",
    "options": {
      "A": "$18 million",
      "B": "$14.4 million",
      "C": "$24 million",
      "D": "$12 million"
    },
    "answer": "A",
    "explanation": "The GP catch-up is 30 x 0.20/0.80 = 7.5. The remaining profit is 90 - 30 - 7.5 = 52.5, of which the GP takes 20% = 10.5. Total carry = 18, which is 20% of the $90 million profit. Without a catch-up the GP would get only 20% of the $60 million above the hurdle ($12 million).",
    "id": 606
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Using the same fund (profit $90 million, preferred return $30 million) but with a hard hurdle and NO catch-up, the GP earns 20% of profit above the hurdle. What is its carry?",
    "options": {
      "A": "$18 million",
      "B": "$15 million",
      "C": "$12 million",
      "D": "$6 million"
    },
    "answer": "C",
    "explanation": "With a hard hurdle, carry applies only to profit in excess of the preferred return: 20% x (90 - 30) = $12 million. The $18 million figure requires a full catch-up, and applying 20% to the hurdle amount alone ($6 million) ignores the excess profit.",
    "id": 607
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Compared with a deal-by-deal (American) waterfall, a whole-fund (European) waterfall generally means which of the following for LPs?",
    "options": {
      "A": "Distributions are made in kind to LPs before any cash is returned",
      "B": "Carry is paid on each profitable deal before losses on other deals in the fund are known",
      "C": "The GP receives a larger management fee because carry is deferred",
      "D": "Carry waits until all contributed capital and the preferred return are repaid"
    },
    "answer": "D",
    "explanation": "A European waterfall returns all contributed capital plus the preferred return before the GP takes carry, so it is more LP-friendly and slower for the GP. The deal-by-deal structure is the one that pays carry early and therefore needs clawback protection.",
    "id": 608
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A buyout fund using a deal-by-deal waterfall paid the GP $25 million in carry from early winners. Later losses mean the GP's carry on a whole-fund basis should have been $10 million. Which provision lets the LPs recover the excess?",
    "options": {
      "A": "A GP clawback requiring return of overpaid carry, often net of tax",
      "B": "A recycling provision reinvesting distributions into new deals",
      "C": "A key person clause suspending the investment period",
      "D": "A no-fault divorce clause allowing LPs to remove the GP"
    },
    "answer": "A",
    "explanation": "A clawback obliges the GP to return carry received in excess of its entitlement over the life of the fund, here $15 million before any tax adjustment. Key person, recycling and no-fault removal clauses address other risks and do not return paid carry.",
    "id": 609
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A sponsor buys a company at 10x EBITDA of $50 million using $300 million of debt and the rest equity. After five years EBITDA is $70 million, the exit multiple is 10x, and the debt has been repaid down to $150 million. What is the equity value at exit (ignoring fees)?",
    "options": {
      "A": "$400 million",
      "B": "$350 million",
      "C": "$700 million",
      "D": "$550 million"
    },
    "answer": "D",
    "explanation": "Exit EV = 10 x 70 = $700 million. Subtracting the remaining $150 million of debt gives equity of $550 million. Using EV as equity ignores debt, subtracting the original $300 million ignores the paydown, and $350 million also deducts the $200 million equity cheque as though it were debt.",
    "id": 610
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Continuing the LBO in which $200 million of equity grows to $550 million over five years with no interim distributions, what are the approximate MOIC and IRR?",
    "options": {
      "A": "2.75x and 35.0%",
      "B": "1.75x and 11.8%",
      "C": "2.75x and 22.4%",
      "D": "1.83x and 12.9%"
    },
    "answer": "C",
    "explanation": "MOIC = 550/200 = 2.75x and IRR = 2.750^(0.2) - 1 = 22.4%. Using simple division of the gain by five years overstates IRR, using the debt-inclusive base of $300 million understates MOIC, and subtracting the equity cheque first treats profit as the multiple.",
    "id": 611
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A buyout acquires a company at 8.0x EBITDA of $50 million and sells it at 9.0x EBITDA of $60 million. Net debt falls from $240 million to $180 million. Using multiple expansion = (exit multiple - entry multiple) x exit EBITDA, how much of the equity gain comes from multiple expansion?",
    "options": {
      "A": "$140 million",
      "B": "$60 million",
      "C": "$80 million",
      "D": "$10 million"
    },
    "answer": "B",
    "explanation": "Multiple expansion = (9.0 - 8.0) x 60 = $60 million. EBITDA growth contributes (60 - 50) x 8.0 = $80 million and debt paydown contributes $60 million, summing to the $200 million total equity gain (equity rises from $160 million to $360 million).",
    "id": 612
  },
  {
    "domain": "private_equity_buyouts",
    "question": "In the same transaction (equity rising from $160 million to $360 million), what share of the total $200 million equity gain is explained by EBITDA growth at the entry multiple?",
    "options": {
      "A": "30%",
      "B": "25%",
      "C": "40%",
      "D": "50%"
    },
    "answer": "C",
    "explanation": "EBITDA growth at the entry multiple is (60 - 50) x 8.0 = $80 million, which is 80/200 = 40% of the gain. The multiple expansion and debt paydown pieces are each $60 million, or 30%, so no single source dominates.",
    "id": 613
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A target has EBITDA of $80 million and the sponsor raises $440 million of total debt at an average interest rate of 8%. What are the debt/EBITDA multiple and the EBITDA interest coverage ratio?",
    "options": {
      "A": "5.5x and 1.8x",
      "B": "4.4x and 2.3x",
      "C": "6.0x and 2.5x",
      "D": "5.5x and 2.3x"
    },
    "answer": "D",
    "explanation": "Debt/EBITDA = 440/80 = 5.5x. Interest = 0.08 x 440 = $35.2 million, so coverage = 80/35.2 = 2.27x, about 2.3x. Dividing debt by interest rather than EBITDA or mixing the numerator gives the other pairings.",
    "id": 614
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A leveraged company pays $24 million of annual interest and faces a 25% tax rate, with interest fully deductible. What is the annual tax shield from the debt?",
    "options": {
      "A": "$6 million",
      "B": "$18 million",
      "C": "$4 million",
      "D": "$24 million"
    },
    "answer": "A",
    "explanation": "The tax shield is interest x tax rate = 24 x 0.25 = $6 million. It is not the whole interest bill, and $18 million is the after-tax interest cost rather than the saving.",
    "id": 615
  },
  {
    "domain": "private_equity_buyouts",
    "question": "An LP contributes $100 million when a public index stands at 1,000 and receives a single $150 million distribution three years later when the index stands at 1,200. Using the Kaplan-Schoar PME (distributions and contributions scaled by the index), what is the PME?",
    "options": {
      "A": "0.80",
      "B": "1.25",
      "C": "1.50",
      "D": "1.20"
    },
    "answer": "B",
    "explanation": "Scaling the distribution back to the contribution date gives 150 x (1,000/1,200) = $125 million, so KS-PME = 125/100 = 1.25. A value above 1 means the fund beat the public index. The raw 1.50 ignores the index gain, and 1.20 is just the index ratio.",
    "id": 616
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A Kaplan-Schoar PME of 0.85 for a buyout fund versus the MSCI World index most directly indicates that the fund",
    "options": {
      "A": "lost 15% of invested capital after management fees and carried interest",
      "B": "returned less than the same cash flows would have earned in the index",
      "C": "returned 85% of the capital that LPs invested in the fund over its life",
      "D": "earned a net IRR 15 percentage points below the index over the same period"
    },
    "answer": "B",
    "explanation": "KS-PME is a ratio of index-scaled distributions to index-scaled contributions, so a value under 1 means the investor would have been better off in the index. It is not a capital-return multiple or a difference in IRR.",
    "id": 617
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Two buyouts each return 2.0x invested capital in a single payment, the first after three years and the second after five. Which statement is correct?",
    "options": {
      "A": "The first has an IRR of 33.3% and the second 20.0%",
      "B": "The second has the higher IRR because the holding period is longer",
      "C": "Both have the same IRR because the MOIC is identical",
      "D": "The first has an IRR near 26.0% against 14.9% for the second"
    },
    "answer": "D",
    "explanation": "IRR = 2^(1/n) - 1, which is 26.0% for three years and 14.9% for five. MOIC ignores timing, so identical multiples can hide very different IRRs. The 33% and 20% figures divide a 100% gain by years without compounding.",
    "id": 618
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A fund uses a subscription credit line to delay capital calls by about a year. Holding total profit constant, what is the typical effect on reported net IRR and MOIC?",
    "options": {
      "A": "IRR rises as capital is outstanding for less time, while MOIC changes little",
      "B": "Both IRR and MOIC rise because the line adds to the capital that is invested",
      "C": "IRR falls because interest costs are charged to the LPs, while MOIC rises",
      "D": "IRR is unchanged because credit lines are excluded from the fund's cash flows"
    },
    "answer": "A",
    "explanation": "Delaying calls shortens the period capital is measured as outstanding, mechanically lifting IRR, while interest and fees leave MOIC flat or slightly lower. LPs and ILPA therefore ask for returns shown with and without the line.",
    "id": 619
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A sponsor funds a dividend recapitalization in year three, paying itself a large cash distribution financed by new debt. How does this usually affect the deal's IRR and MOIC, other things equal?",
    "options": {
      "A": "Both rise because leverage lifts total profit on the equity invested",
      "B": "Neither changes because the sale proceeds are unchanged at exit",
      "C": "IRR rises from earlier cash return, while MOIC is flat or lower on added interest",
      "D": "IRR falls because the equity cheque grows, while MOIC rises with the larger dividend"
    },
    "answer": "C",
    "explanation": "Returning cash earlier raises IRR by shortening the time capital is at risk, but the extra interest cost reduces final proceeds, so MOIC is flat or slightly lower while risk rises.",
    "id": 620
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A $500 million buyout fund charges a 2% management fee on committed capital during a five-year investment period, then 1.5% on invested capital. After the investment period $300 million remains invested. What is the annual fee in the first year after that period?",
    "options": {
      "A": "$6.0 million",
      "B": "$10.0 million",
      "C": "$7.5 million",
      "D": "$4.5 million"
    },
    "answer": "D",
    "explanation": "The step-down fee is 1.5% x $300 million = $4.5 million. The $10 million figure is the investment-period fee on commitments (2% x 500), and $7.5 million applies 1.5% to commitments instead of invested capital.",
    "id": 621
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A GP charges a portfolio company a $6 million transaction fee, and the fund agreement gives LPs an 80% management fee offset for such fees. By how much is the LPs' management fee reduced?",
    "options": {
      "A": "$6.0 million",
      "B": "$4.8 million",
      "C": "$3.0 million",
      "D": "$1.2 million"
    },
    "answer": "B",
    "explanation": "An 80% offset returns 0.80 x 6 = $4.8 million to LPs as a reduction in management fee. The GP keeps the remaining $1.2 million. A full pass-through would be $6 million.",
    "id": 622
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A buyout firm acquires a division that a conglomerate no longer considers core and sells it as a standalone business. This transaction is best described as a",
    "options": {
      "A": "management buy-in",
      "B": "public-to-private transaction",
      "C": "corporate carve-out buyout",
      "D": "secondary buyout"
    },
    "answer": "C",
    "explanation": "A carve-out is the purchase of a unit from a corporate parent. A management buy-in brings in outside managers, a secondary buyout is a sale from one sponsor to another, and a public-to-private takes a listed company private.",
    "id": 623
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A buyout of a company that was previously owned by another private equity firm is called a",
    "options": {
      "A": "secondary buyout",
      "B": "management buyout",
      "C": "leveraged recapitalization",
      "D": "management buy-in"
    },
    "answer": "A",
    "explanation": "A secondary buyout is a sponsor-to-sponsor sale. Carve-outs come from corporate parents, buy-ins install new outside management, and a recapitalization changes the capital structure without a change of owner.",
    "id": 624
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A public company trades at $40 per share with 20 million shares outstanding. A sponsor offers a 30% takeover premium and finances 60% of the equity purchase price with debt. How much sponsor equity is needed for the equity purchase (ignoring fees)?",
    "options": {
      "A": "$624 million",
      "B": "$416 million",
      "C": "$320 million",
      "D": "$480 million"
    },
    "answer": "B",
    "explanation": "Offer price = 40 x 1.30 = $52, so the equity purchase price is 52 x 20 million = $1,040 million. With 60% funded by debt, equity is 40% x 1,040 = $416 million. The $320 million figure ignores the premium.",
    "id": 625
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A sponsor buys a company at 12x EBITDA of $40 million, pays fees equal to 2% of enterprise value, and raises debt equal to 5.5x EBITDA. What equity cheque balances sources and uses?",
    "options": {
      "A": "$269.6 million",
      "B": "$260.0 million",
      "C": "$220.0 million",
      "D": "$489.6 million"
    },
    "answer": "A",
    "explanation": "Uses = 480 + 9.6 fees = 489.6. Debt = 220. Equity = 489.6 - 220 = 269.6. Omitting fees gives 260.0, and treating total uses as equity ignores the debt raised.",
    "id": 626
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Lenders require EBITDA interest coverage of at least 2.5x. A target has EBITDA of $60 million and debt would cost 8%. What is the maximum debt the target can support under this test?",
    "options": {
      "A": "$187.5 million",
      "B": "$480 million",
      "C": "$300 million",
      "D": "$750 million"
    },
    "answer": "C",
    "explanation": "Maximum interest = 60/2.5 = $24 million, so maximum debt = 24/0.08 = $300 million. Dividing EBITDA by the rate without the coverage test gives $750 million, and multiplying by the test gives the wrong direction.",
    "id": 627
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A sponsor invests $100 million of equity. At exit, net debt will be $200 million and EBITDA $50 million. What exit EV/EBITDA multiple is needed for a 2.0x MOIC?",
    "options": {
      "A": "4.0x",
      "B": "6.0x",
      "C": "10.0x",
      "D": "8.0x"
    },
    "answer": "D",
    "explanation": "A 2.0x MOIC needs exit equity of $200 million, so exit EV must be 200 + 200 = $400 million, which is 400/50 = 8.0x. Forgetting the debt gives 4.0x, and 6.0x results from using equity plus half the debt.",
    "id": 628
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A platform company is valued at 10x EBITDA. A sponsor buys a small add-on with $10 million of EBITDA at 6x and the combined business is valued at the platform multiple. What value is created by this multiple arbitrage, ignoring synergies and costs?",
    "options": {
      "A": "$60 million",
      "B": "$40 million",
      "C": "$4 million",
      "D": "$100 million"
    },
    "answer": "B",
    "explanation": "The add-on costs 6 x 10 = $60 million and is valued at 10 x 10 = $100 million, creating $40 million. The $100 million is the new value and $60 million is the cost, neither is the gain.",
    "id": 629
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A leveraged loan described as covenant-lite is most accurately characterized by",
    "options": {
      "A": "a floating rate with no spread over the reference rate",
      "B": "a requirement that all excess cash flow repay principal",
      "C": "the lack of any security interest over company assets",
      "D": "the absence of maintenance financial covenants tested each quarter"
    },
    "answer": "D",
    "explanation": "Covenant-lite loans drop the periodic maintenance tests (such as maximum leverage) and keep only incurrence-style protections, which gives borrowers more room but lenders less early warning.",
    "id": 630
  },
  {
    "domain": "private_equity_buyouts",
    "question": "In a buyout capital structure, the main reason a mezzanine tranche often carries a PIK component is that it",
    "options": {
      "A": "lets the interest be treated as equity capital for corporate tax purposes",
      "B": "moves the tranche ahead of the senior lenders in a bankruptcy workout",
      "C": "preserves cash flow by accruing interest to principal rather than paying cash",
      "D": "fixes the sponsor's exit multiple and removes valuation risk at exit"
    },
    "answer": "C",
    "explanation": "Payment-in-kind interest compounds into the balance, easing cash demands in early years at the price of a larger claim at exit. It does not change legal seniority and offers no guarantee on exit value.",
    "id": 631
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Why is a buyout fund's net IRR to LPs lower than the aggregate gross IRR of its portfolio companies?",
    "options": {
      "A": "Management fees, fund expenses and carried interest are deducted from LP cash flows",
      "B": "Gross IRR is calculated on committed rather than invested capital",
      "C": "Net IRR uses arithmetic average returns while gross IRR is geometric",
      "D": "Portfolio companies pay taxes at the fund level before distributions"
    },
    "answer": "A",
    "explanation": "Gross returns are measured at the deal level before the fund's costs. LP cash flows bear fees, expenses and carry, so net IRR is lower; the gross-to-net spread is often several percentage points.",
    "id": 632
  },
  {
    "domain": "private_equity_buyouts",
    "question": "An investor wants a single IRR for a group of ten buyout funds that reflects the timing and size of every cash flow. Which approach does this?",
    "options": {
      "A": "Using the IRR of the largest fund as a proxy for the group",
      "B": "Pooling all fund cash flows into one combined stream",
      "C": "Taking the median of the ten funds' TVPI multiples at year end",
      "D": "Averaging the ten funds' IRRs with equal weights for each fund"
    },
    "answer": "B",
    "explanation": "A pooled IRR treats the group as one fund and so weights funds by their capital and timing. A simple average of IRRs gives a small fund the same influence as a large one.",
    "id": 633
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A pension plan commits to buyout funds in every year over a ten-year period instead of all at once. This practice mainly reduces",
    "options": {
      "A": "management fee drag",
      "B": "tracking error to public equities",
      "C": "vintage-year concentration risk",
      "D": "the J-curve in each fund"
    },
    "answer": "C",
    "explanation": "Spreading commitments across vintages diversifies exposure to entry valuations and credit conditions that vary by year. It does not remove each fund's J-curve or lower fees.",
    "id": 634
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Why do large LPs favour co-investment alongside a buyout fund?",
    "options": {
      "A": "It transfers the GP's key person risk to the LP",
      "B": "It removes valuation uncertainty because deals are priced daily",
      "C": "It provides a fixed return from the GP's capital commitment",
      "D": "It typically offers exposure with reduced or no management fee and carry"
    },
    "answer": "D",
    "explanation": "Co-investments are made directly alongside the fund on lower or zero fee terms, improving net returns, although the LP must do its own diligence and deal selection is subject to adverse selection concerns.",
    "id": 635
  },
  {
    "domain": "private_equity_buyouts",
    "question": "LPs contribute $100 million, which is returned after four years. The fund agreement provides an 8% compounded annual preferred return. What is the preferred return owed to LPs in dollars?",
    "options": {
      "A": "$36.0 million",
      "B": "$136.0 million",
      "C": "$32.0 million",
      "D": "$8.0 million"
    },
    "answer": "A",
    "explanation": "Compounded preferred return = 100 x (1.08^4 - 1) = $36.0 million. Simple interest would give $32 million, one year's return is $8 million, and $136.0 million is capital plus the preferred return.",
    "id": 636
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A typical buyout fund is structured with a fixed term of about 10 years. Which feature is normally attached to that term?",
    "options": {
      "A": "Automatic renewal for another full term unless the LPs object in time",
      "B": "A guarantee that capital is called within the first twelve months",
      "C": "An exit requirement that all assets be sold by the end of year seven",
      "D": "Extensions of one or two years, often needing LP advisory committee approval"
    },
    "answer": "D",
    "explanation": "Funds usually allow short extensions (often 1+1 years) to complete exits, with LP consent mechanisms. They are not renewed for a full term and do not force sales or immediate calls.",
    "id": 637
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Two named partners at a buyout firm leave during the investment period. Which fund term is designed to respond to this event?",
    "options": {
      "A": "A key person clause that suspends new investments pending an LP vote",
      "B": "A clawback that returns carry to LPs after the fund is liquidated",
      "C": "A hurdle reset that raises the preferred return for the remaining deals",
      "D": "A recycling clause that reinvests distributed proceeds into new deals"
    },
    "answer": "A",
    "explanation": "A key person clause protects LPs when the individuals they backed are no longer actively involved, typically suspending the investment period and giving LPs a vote on its resumption.",
    "id": 638
  },
  {
    "domain": "private_equity_buyouts",
    "question": "In a GP-led continuation fund transaction, which safeguard best addresses the conflict that the GP sits on both sides of the sale?",
    "options": {
      "A": "Waiver of all fees in the new vehicle for the first year",
      "B": "A promise that the new fund will earn at least the old fund's IRR",
      "C": "A competitive process, fairness opinion and LP advisory committee review",
      "D": "Automatic rollover of the existing LPs into the new vehicle"
    },
    "answer": "C",
    "explanation": "Because the GP sets price and also manages both vehicles, market testing, an independent fairness opinion and LPAC approval are the standard controls. Existing LPs are given a choice to sell or roll, not forced into either.",
    "id": 639
  },
  {
    "domain": "private_equity_buyouts",
    "question": "An LP sells a $50 million NAV interest in a buyout fund in a secondary transaction at 92% of NAV. How much does the buyer pay?",
    "options": {
      "A": "$42 million",
      "B": "$46 million",
      "C": "$4 million",
      "D": "$54.3 million"
    },
    "answer": "B",
    "explanation": "Price = 0.92 x 50 = $46 million, an 8% discount to NAV. Dividing by 0.92 gives $54.3 million, and $4 million is only the discount.",
    "id": 640
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Fair values of unrealized buyout holdings are most commonly guided by which framework?",
    "options": {
      "A": "International Private Equity and Venture Capital (IPEV) Valuation Guidelines",
      "B": "Basel III capital adequacy rules for banks",
      "C": "Modified Dietz time-weighted return rules",
      "D": "Global Investment Performance Standards for composites, which govern return reporting but not fair value inputs"
    },
    "answer": "A",
    "explanation": "The IPEV Guidelines describe fair value approaches such as market multiples, discounted cash flow and recent transactions for private holdings. GIPS governs performance presentation, Basel is bank regulation, and Modified Dietz is a return method.",
    "id": 641
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A fund distributes shares of a recently listed portfolio company directly to its LPs instead of selling them for cash. This is known as a",
    "options": {
      "A": "capital recall",
      "B": "secondary sale",
      "C": "distribution in kind",
      "D": "dividend recapitalization"
    },
    "answer": "C",
    "explanation": "A distribution in kind transfers securities to LPs, who then decide whether to hold or sell. A recall returns money to the fund and a recapitalization re-levers the company.",
    "id": 642
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Which statement about DPI is most accurate for a mature buyout fund?",
    "options": {
      "A": "It adds unrealized NAV to realized cash returned, so it is the same as TVPI",
      "B": "It measures realized cash returned against paid-in capital, free of NAV estimates",
      "C": "It rises when management fees are charged because fees add to NAV",
      "D": "It is expressed as an annual percentage like an IRR, based on cash flow timing"
    },
    "answer": "B",
    "explanation": "DPI = cumulative distributions / paid-in capital uses only cash actually received, which is why LPs treat it as the least subjective multiple. TVPI adds unrealized value, and fees increase the denominator.",
    "id": 643
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A fund allows recycling of early distributions. Why might an LP care about this term?",
    "options": {
      "A": "It converts the fund into an evergreen structure with no fixed term",
      "B": "It lets the GP charge carry before the LPs' capital is returned to them",
      "C": "It removes the LP's obligation to pay capital calls on the due dates",
      "D": "Reinvesting proceeds lifts invested capital above commitments and shifts fee bases"
    },
    "answer": "D",
    "explanation": "Recycling permits distributed proceeds to be re-called, so gross investment can exceed the commitment. This changes fee bases and return multiples and shapes the LP's liquidity planning.",
    "id": 644
  },
  {
    "domain": "private_equity_buyouts",
    "question": "An LP fails to fund a capital call by the due date. Which remedy do fund agreements most commonly provide?",
    "options": {
      "A": "Immediate reduction of the other LPs' commitments to the fund",
      "B": "Conversion of the LP's stake into a debt claim against the fund",
      "C": "Cancellation of the GP's management fee for the affected period",
      "D": "Forfeiture of part of its interest or other penalties set in the agreement"
    },
    "answer": "D",
    "explanation": "Default remedies are written to discourage missed calls and protect other LPs, and may include forfeiting a portion of the stake, interest charges and loss of voting rights.",
    "id": 645
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A buyout deal is sold after 4 years for 2.0x and another after 7 years for 3.0x. Which comparison is correct?",
    "options": {
      "A": "The first has IRR near 18.9% and the second near 17.0%",
      "B": "The IRRs are equal because both are measured on equity",
      "C": "The first has IRR near 25.0% and the second near 28.6%",
      "D": "The second has the higher IRR because 3.0x exceeds 2.0x"
    },
    "answer": "A",
    "explanation": "IRR = MOIC^(1/n) - 1 gives 18.9% for 2.0x over four years and 17.0% for 3.0x over seven. The longer hold earns the higher multiple but the lower IRR. The 25% and 28.6% values ignore compounding.",
    "id": 646
  },
  {
    "domain": "private_equity_buyouts",
    "question": "Which feature distinguishes the Direct Alpha PME method from the Kaplan-Schoar method?",
    "options": {
      "A": "It ranks funds by multiple of invested capital with no reference to an index",
      "B": "It excludes distributions and uses the NAV of the fund at year end",
      "C": "It reports an annualized excess return from cash flows compounded at index returns",
      "D": "It discounts all cash flows at the risk-free rate of return"
    },
    "answer": "C",
    "explanation": "Direct Alpha converts the PME into an IRR-like annualized figure, an alpha versus the index, whereas KS-PME is a ratio (a value above 1 means outperformance). Both use index returns, not the risk-free rate.",
    "id": 647
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A sponsor increases EBITDA margins by renegotiating supplier contracts and cutting overhead. This best illustrates which source of buyout value creation?",
    "options": {
      "A": "Market timing",
      "B": "Operational improvement",
      "C": "Multiple expansion",
      "D": "Financial engineering"
    },
    "answer": "B",
    "explanation": "Raising earnings through better operations is operational value creation. Multiple expansion changes the valuation applied to earnings, and financial engineering relates to leverage and structure.",
    "id": 648
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A buyout where the existing management team acquires its own company with sponsor financing is called a",
    "options": {
      "A": "reverse takeover",
      "B": "management buy-in (MBI)",
      "C": "spin-off",
      "D": "management buyout (MBO)"
    },
    "answer": "D",
    "explanation": "In an MBO the incumbent managers become owners, with a sponsor providing capital. In an MBI outside managers take over, a reverse takeover is a listing technique, and a spin-off distributes shares to existing shareholders.",
    "id": 649
  },
  {
    "domain": "private_equity_buyouts",
    "question": "A company generates $30 million of free cash flow per year after interest, and its credit agreement applies 100% of this as a cash sweep to term debt of $300 million. What is the debt balance after three years, ignoring other changes?",
    "options": {
      "A": "$210 million",
      "B": "$240 million",
      "C": "$270 million",
      "D": "$300 million"
    },
    "answer": "A",
    "explanation": "Three sweeps of $30 million retire $90 million, leaving 300 - 90 = $210 million. Sweeping only once gives $270 million, and $300 million assumes no sweep.",
    "id": 650
  },
  {
    "domain": "venture_growth",
    "question": "A start-up agrees to a pre-money valuation of $12 million and receives a $4 million investment in its Series A round. What percentage of the company do the new investors own immediately after closing?",
    "options": {
      "A": "33.3%",
      "B": "20.0%",
      "C": "25.0%",
      "D": "30.0%"
    },
    "answer": "C",
    "explanation": "Post-money value is $12 million plus $4 million, or $16 million, and $4 million of $16 million is 25.0%. Dividing the investment by the pre-money value gives 33.3%, which overstates ownership because the new cash enlarges the base.",
    "id": 651
  },
  {
    "domain": "venture_growth",
    "question": "A venture investor puts money into a company at a $40 million post-money valuation and ends up with 15% of the equity. How large was the investment?",
    "options": {
      "A": "$34.0 million",
      "B": "$7.1 million",
      "C": "$5.1 million",
      "D": "$6.0 million"
    },
    "answer": "D",
    "explanation": "Investment equals ownership times post-money value, so 15% of $40 million is $6.0 million. The $34.0 million figure is the implied pre-money value, and $5.1 million wrongly applies the 15% to the pre-money value.",
    "id": 652
  },
  {
    "domain": "venture_growth",
    "question": "A term sheet offers a $20 million pre-money valuation for a $5 million investment, and it requires an option pool equal to 10% of the post-money equity to be created before closing. What is the effective pre-money value attributed to the existing shareholders?",
    "options": {
      "A": "$20.0 million",
      "B": "$18.0 million",
      "C": "$15.0 million",
      "D": "$17.5 million"
    },
    "answer": "D",
    "explanation": "Post-money value is $25 million, so the pool is worth 10% of that, or $2.5 million, and it sits inside the stated pre-money value. The existing holders therefore get $20.0 million minus $2.5 million, or $17.5 million. Taking 10% of the pre-money gives the $18.0 million error.",
    "id": 653
  },
  {
    "domain": "venture_growth",
    "question": "Founders hold 10 million shares. A Series A investor pays $5 million for 2.5 million newly issued shares. What pre-money valuation does this price imply?",
    "options": {
      "A": "$25 million",
      "B": "$20 million",
      "C": "$15 million",
      "D": "$12.5 million"
    },
    "answer": "B",
    "explanation": "The price per share is $5 million divided by 2.5 million shares, or $2.00. Multiplying by the 10 million existing shares gives a pre-money value of $20 million. The $25 million figure is the post-money value after adding the new money.",
    "id": 654
  },
  {
    "domain": "venture_growth",
    "question": "A founder owns 40% of a company before a Series B round. The Series B investors buy 20% of the post-money equity, and no other shares are issued. What is the founder's ownership after the round?",
    "options": {
      "A": "20%",
      "B": "32%",
      "C": "36%",
      "D": "28%"
    },
    "answer": "B",
    "explanation": "The existing holders keep 80% of the company, so the founder's stake becomes 40% times 0.80, or 32%. Subtracting 20 points from 40% ignores that the new shares dilute every existing holder proportionally.",
    "id": 655
  },
  {
    "domain": "venture_growth",
    "question": "An investor puts $10 million into a company for 25% of the equity with a 1x non-participating liquidation preference. The company is sold for $30 million. How much does the investor receive?",
    "options": {
      "A": "$7.5 million",
      "B": "$10.0 million",
      "C": "$15.0 million",
      "D": "$20.0 million"
    },
    "answer": "B",
    "explanation": "Conversion would pay 25% of $30 million, or $7.5 million, which is less than the $10 million preference, so the investor takes the preference. A participating structure would pay $10 million plus 25% of the remaining $20 million, or $15 million.",
    "id": 656
  },
  {
    "domain": "venture_growth",
    "question": "The same investor holds 25% of the company after a $10 million investment with a 1x non-participating preference, and the company is now sold for $60 million. What does the investor receive?",
    "options": {
      "A": "$15.0 million",
      "B": "$10.0 million",
      "C": "$22.5 million",
      "D": "$25.0 million"
    },
    "answer": "A",
    "explanation": "Converting to common pays 25% of $60 million, or $15 million, which beats the $10 million preference. The $22.5 million figure belongs to a fully participating preference, and $25 million double counts by adding the preference to the full pro rata share.",
    "id": 657
  },
  {
    "domain": "venture_growth",
    "question": "An investor puts $8 million into a company for 20% of the equity. The preferred is 1x participating with total proceeds capped at 2x the investment. The company is sold for $50 million. What does the investor receive?",
    "options": {
      "A": "$16.4 million",
      "B": "$16.0 million",
      "C": "$10.0 million",
      "D": "$8.0 million"
    },
    "answer": "B",
    "explanation": "Participation would pay $8 million plus 20% of the remaining $42 million, or $16.4 million, but the cap limits the total to $16 million. Conversion would pay only $10 million, so the capped participating payout of $16.0 million is best.",
    "id": 658
  },
  {
    "domain": "venture_growth",
    "question": "The same $8 million investor (20% ownership, 1x participating preferred capped at 2x, or $16 million in total) now sees the company sold for $100 million. What is the best outcome for the investor?",
    "options": {
      "A": "$16.0 million at the cap",
      "B": "$28.0 million by participating",
      "C": "$20.0 million by converting to common",
      "D": "$8.0 million as the preference"
    },
    "answer": "C",
    "explanation": "Converting pays 20% of $100 million, or $20 million, which exceeds the $16 million cap on the participating payout. The $28 million figure ignores the cap, and the preference alone is only $8 million.",
    "id": 659
  },
  {
    "domain": "venture_growth",
    "question": "Series A preferred was issued at $10.00 per share, and an investor holds 1,000,000 shares ($10 million). A down round prices new shares at $5.00, and the investor has full ratchet anti-dilution protection. How many common shares does the investor's preferred convert into afterward?",
    "options": {
      "A": "1,500,000",
      "B": "1,000,000",
      "C": "2,000,000",
      "D": "2,500,000"
    },
    "answer": "C",
    "explanation": "Full ratchet resets the conversion price to the new price of $5.00, so $10 million of original investment converts into $10 million divided by $5.00, or 2,000,000 shares. Averaging the two prices would give a smaller adjustment and is not full ratchet.",
    "id": 660
  },
  {
    "domain": "venture_growth",
    "question": "Series A preferred has a conversion price of $10.00 with 10 million fully diluted shares outstanding. The company issues 1 million new shares at $5.00 for $5 million. Under broad-based weighted average anti-dilution, what is the new conversion price?",
    "options": {
      "A": "$5.00",
      "B": "$7.50",
      "C": "$9.09",
      "D": "$9.55"
    },
    "answer": "D",
    "explanation": "The formula is CP1 times (A plus B) divided by (A plus C): $10 times (10 plus 0.5) divided by (10 plus 1), or about $9.55. Full ratchet would give $5.00, a simple average gives $7.50, and $9.09 results from leaving out the shares that $5 million would have bought at the old price.",
    "id": 661
  },
  {
    "domain": "venture_growth",
    "question": "A convertible note of $500,000 has a 20% discount and a $5 million valuation cap. The Series A price is $2.00 per share, and the pre-money fully diluted share count behind that price is 4 million. Ignoring interest, how many shares does the note convert into?",
    "options": {
      "A": "400,000",
      "B": "250,000",
      "C": "312,500",
      "D": "500,000"
    },
    "answer": "A",
    "explanation": "The cap price is $5 million divided by 4 million shares, or $1.25, which is below the discount price of $1.60, so the lower price applies: $500,000 divided by $1.25 is 400,000 shares. Using the full $2.00 price gives 250,000, and the discount alone gives 312,500.",
    "id": 662
  },
  {
    "domain": "venture_growth",
    "question": "A $300,000 convertible note carries a 25% discount and no cap. The next priced round sets a price of $4.00 per share. Ignoring interest, how many shares does the note holder receive?",
    "options": {
      "A": "75,000",
      "B": "56,250",
      "C": "100,000",
      "D": "133,333"
    },
    "answer": "C",
    "explanation": "The discounted conversion price is $4.00 times 0.75, or $3.00, and $300,000 divided by $3.00 is 100,000 shares. Converting at the full price gives 75,000, and dividing by the discount instead of multiplying leads to 56,250.",
    "id": 663
  },
  {
    "domain": "venture_growth",
    "question": "An investor puts $1 million into a post-money SAFE with a $10 million valuation cap, and the next priced round is large enough that the cap applies. Immediately before that round's new money, what ownership does the SAFE represent?",
    "options": {
      "A": "9.1%",
      "B": "11.1%",
      "C": "10.0%",
      "D": "12.5%"
    },
    "answer": "C",
    "explanation": "A post-money SAFE fixes ownership at the purchase amount divided by the post-money cap, so $1 million over $10 million is 10.0%. The 9.1% figure treats the cap as if it were a pre-money value, which is the older structure.",
    "id": 664
  },
  {
    "domain": "venture_growth",
    "question": "An investor in a young company expects an exit value of $200 million and wants a 10x return on the investment. Using the venture capital method, what post-money valuation should the investor accept today?",
    "options": {
      "A": "$16 million",
      "B": "$20 million",
      "C": "$40 million",
      "D": "$50 million"
    },
    "answer": "B",
    "explanation": "Post-money value equals the expected exit value divided by the target multiple, so $200 million divided by 10 is $20 million. The $16 million figure would apply only if the $4 million investment were subtracted to get a pre-money value, and the other numbers use the wrong divisor.",
    "id": 665
  },
  {
    "domain": "venture_growth",
    "question": "A venture investor expects a terminal value of $150 million in five years and requires a 40% annual compounded return. What present post-money value does the venture capital method give?",
    "options": {
      "A": "$50.0 million",
      "B": "$21.4 million",
      "C": "$107.1 million",
      "D": "$27.9 million"
    },
    "answer": "D",
    "explanation": "Discounting $150 million for five years at 40% means dividing by 1.40 to the fifth power, or 5.378, which gives about $27.9 million. Using simple interest (a divisor of 3.0) gives $50.0 million, and discounting only one year gives $107.1 million.",
    "id": 666
  },
  {
    "domain": "venture_growth",
    "question": "A fund invests $5 million in a start-up and sells its stake four years later for $20 million with no interim cash flows. What is the approximate annualized IRR?",
    "options": {
      "A": "75.0%",
      "B": "31.9%",
      "C": "25.0%",
      "D": "41.4%"
    },
    "answer": "D",
    "explanation": "The multiple is 4.0x, and the fourth root of 4 is about 1.414, so the IRR is about 41.4%. Dividing the 300% gain by four years gives 75.0%, which ignores compounding, and 31.9% results from using five periods.",
    "id": 667
  },
  {
    "domain": "venture_growth",
    "question": "Which statement best describes the typical distribution of returns across the portfolio of a venture capital fund?",
    "options": {
      "A": "Returns are spread evenly, so most portfolio companies earn close to the fund's average multiple",
      "B": "Most investments produce moderate gains, and losses are rare in funds that diversify across stages",
      "C": "A small number of investments produce most of the fund's gains, while many return little or lose capital",
      "D": "Gains cluster in the middle of the portfolio because later rounds reduce the dispersion of outcomes"
    },
    "answer": "C",
    "explanation": "Venture returns are highly skewed, so a few outliers drive fund performance and many companies fail or return less than cost. This is why investors accept many small losses in search of a very large win.",
    "id": 668
  },
  {
    "domain": "venture_growth",
    "question": "Which feature best distinguishes growth equity from early stage venture capital?",
    "options": {
      "A": "Growth equity usually backs companies with proven revenue and takes a minority stake with little leverage",
      "B": "Growth equity usually acquires control of mature companies and relies on heavy borrowing to boost returns",
      "C": "Growth equity typically funds pre-revenue prototypes where the product has not reached any customers",
      "D": "Growth equity typically earns most of its return from cost cutting after a majority buyout"
    },
    "answer": "A",
    "explanation": "Growth equity sits between venture capital and buyouts: the company already has revenue and a validated model, the investor takes a minority position, and leverage is modest. Buyouts use control and heavy debt, and early venture funds unproven products.",
    "id": 669
  },
  {
    "domain": "venture_growth",
    "question": "A company has shown product-market fit, has meaningful recurring revenue, and is raising money mainly to expand sales channels and enter new regions. At which financing stage is it most likely to be?",
    "options": {
      "A": "Seed stage",
      "B": "Pre-seed or angel stage",
      "C": "Expansion stage, often Series B or C",
      "D": "Pre-IPO bridge stage"
    },
    "answer": "C",
    "explanation": "Funding aimed at scaling sales and entering new markets after product-market fit is typical of expansion financing, such as Series B or C. Seed and angel rounds fund early product development, and a pre-IPO bridge comes after the company is already large.",
    "id": 670
  },
  {
    "domain": "venture_growth",
    "question": "An investor owns 10% of a company and holds a pro rata right. The company now raises a new $10 million round. How much can the investor invest to keep a 10% stake?",
    "options": {
      "A": "$1.1 million",
      "B": "$1.0 million",
      "C": "$0.5 million",
      "D": "$2.0 million"
    },
    "answer": "B",
    "explanation": "A pro rata right lets the investor buy its current percentage of the new round, so 10% of $10 million is $1.0 million. The $1.1 million figure comes from dividing by 90% instead of applying the percentage to the round.",
    "id": 671
  },
  {
    "domain": "venture_growth",
    "question": "A venture-backed company has a drag-along provision in its shareholder agreement. What does this provision allow?",
    "options": {
      "A": "Majority holders can require minority holders to join in a sale of the company on the same terms",
      "B": "Minority holders can require the majority to buy their shares at the last round price",
      "C": "Investors can join any sale by founders on the same terms as the founders",
      "D": "Preferred holders can block any sale that would return less than the preference"
    },
    "answer": "A",
    "explanation": "A drag-along lets the holders of a required majority compel others to sell on the same terms, so a buyer can acquire 100% of the company. The right of minority holders to join a founder sale is a tag-along, a separate provision.",
    "id": 672
  },
  {
    "domain": "venture_growth",
    "question": "Which exit route has historically accounted for the largest share of exits among venture-backed companies?",
    "options": {
      "A": "Initial public offering",
      "B": "Management buyback",
      "C": "Acquisition by another company (trade sale)",
      "D": "Secondary sale to a buyout fund"
    },
    "answer": "C",
    "explanation": "Most venture-backed exits are acquisitions by strategic buyers, while IPOs are rarer but can be larger for the best companies. Buybacks and secondary sales exist but are smaller shares of exits.",
    "id": 673
  },
  {
    "domain": "venture_growth",
    "question": "After an IPO, insiders and venture investors are commonly bound by a lock-up agreement. What is the typical length of this lock-up?",
    "options": {
      "A": "About 30 days",
      "B": "About 90 days",
      "C": "About 18 months",
      "D": "About 180 days"
    },
    "answer": "D",
    "explanation": "Lock-ups on pre-IPO holders typically run about 180 days, which limits supply of stock right after listing. Shorter periods are used in some deals, but 180 days is the common reference point.",
    "id": 674
  },
  {
    "domain": "venture_growth",
    "question": "Why does a venture capital fund usually report negative returns in its early years even when its investments are performing well?",
    "options": {
      "A": "Early investments are usually priced above fair value and get corrected as the fund matures",
      "B": "Management fees are drawn and early holdings are carried at cost or written down before successes are marked up",
      "C": "Carried interest is paid out before capital is returned to investors",
      "D": "Distributions to investors are made before the first portfolio company is acquired"
    },
    "answer": "B",
    "explanation": "Fees and write-offs hit early while winners take years to mature and be revalued, producing the J-curve. Carry is paid after capital is returned, not before.",
    "id": 675
  },
  {
    "domain": "venture_growth",
    "question": "A venture investor commits money in stages that depend on the company reaching milestones. What is the main benefit of staging?",
    "options": {
      "A": "It raises the founders' ownership because later rounds are priced at a lower valuation",
      "B": "It removes the need for any valuation until the company reaches profitability",
      "C": "It preserves the option to stop funding if the milestones are missed, which limits losses",
      "D": "It lets the investor receive a larger liquidation preference in each later tranche"
    },
    "answer": "C",
    "explanation": "Staged financing gives the investor a real option to abandon or reprice a weak company and reduces the cost of agency problems. It does not remove valuation or automatically lower prices.",
    "id": 676
  },
  {
    "domain": "venture_growth",
    "question": "Using the First Chicago method, an investor assigns a 30% chance to a success scenario worth $300 million, 40% to a sideways scenario worth $80 million, and 30% to failure worth $0. What is the probability-weighted exit value?",
    "options": {
      "A": "$126.7 million",
      "B": "$150.0 million",
      "C": "$190.0 million",
      "D": "$122 million"
    },
    "answer": "D",
    "explanation": "The weighted value is 0.30 times $300 million plus 0.40 times $80 million plus 0.30 times $0, which is $90 million plus $32 million, or $122 million. A simple average of the three values gives $126.7 million, which ignores the probabilities.",
    "id": 677
  },
  {
    "domain": "venture_growth",
    "question": "A company's Series A closed at a $30 million post-money valuation. Series B investors now offer a $24 million pre-money valuation. How is the new round best described?",
    "options": {
      "A": "A flat round at the same valuation as Series A",
      "B": "An up round at a valuation 20% above Series A",
      "C": "A down round at a valuation 20% below the prior post-money",
      "D": "A down round at a valuation 25% below the prior post-money"
    },
    "answer": "C",
    "explanation": "The pre-money value of $24 million compared with the prior post-money of $30 million is a 20% decline, so it is a down round. A 25% figure divides by the new value instead of the old one.",
    "id": 678
  },
  {
    "domain": "venture_growth",
    "question": "Founders own 100% of a company before it raises three rounds: Series A sells 20% of the post-money equity, Series B sells 15%, and Series C sells 10%. Ignoring option pools, what do the founders own afterward?",
    "options": {
      "A": "55.0%",
      "B": "61.2%",
      "C": "68.0%",
      "D": "72.0%"
    },
    "answer": "B",
    "explanation": "Each round dilutes everyone proportionally, so the founders keep 0.80 times 0.85 times 0.90, or 61.2%. Subtracting the percentages (100 minus 45) gives 55%, which ignores that later rounds dilute only what remains.",
    "id": 679
  },
  {
    "domain": "venture_growth",
    "question": "A company has two preferred series with standard seniority: Series B ($20 million, 1x) ranks senior to Series A ($10 million, 1x). The company is sold for $25 million. How much does Series A receive?",
    "options": {
      "A": "$10 million",
      "B": "$5 million",
      "C": "$8.3 million",
      "D": "$12.5 million"
    },
    "answer": "B",
    "explanation": "Series B is paid first and takes its $20 million, leaving $5 million for Series A. Splitting pro rata by preference ($8.3 million) applies only if the series rank equally, and $10 million would require more proceeds.",
    "id": 680
  },
  {
    "domain": "venture_growth",
    "question": "Two preferred series, Series B ($20 million, 1x) and Series A ($10 million, 1x), rank equally (pari passu). The company is sold for $25 million. How much does Series A receive?",
    "options": {
      "A": "$5.0 million",
      "B": "$10.0 million",
      "C": "$12.5 million",
      "D": "$8.3 million"
    },
    "answer": "D",
    "explanation": "Pari passu holders share in proportion to their preferences: $10 million of $30 million is one third, so Series A gets about $8.3 million. Standard seniority would leave Series A with $5 million, and an even split would give $12.5 million.",
    "id": 681
  },
  {
    "domain": "venture_growth",
    "question": "Which description best fits an angel investor compared with a venture capital fund?",
    "options": {
      "A": "A pooled fund investing institutional money mainly at late stages, in large amounts",
      "B": "An individual investing personal money at a very early stage, in smaller amounts",
      "C": "A lender providing secured loans to start-ups in exchange for fixed interest",
      "D": "A corporate parent investing to gain strategic access and board control"
    },
    "answer": "B",
    "explanation": "Angels invest their own capital in tiny, early companies with small checks, while venture funds pool outside money and write larger checks across stages. Lenders and corporate investors play different roles.",
    "id": 682
  },
  {
    "domain": "venture_growth",
    "question": "A manufacturing firm invests in a start-up through its corporate venture capital arm mainly to gain access to the start-up's technology. How are its goals best described?",
    "options": {
      "A": "Financial return is the sole objective, as with a venture fund",
      "B": "Control of the start-up is required in the first round",
      "C": "Tax deductions replace the need for any exit",
      "D": "Strategic benefits are weighted alongside financial return"
    },
    "answer": "D",
    "explanation": "Corporate venture arms often pursue strategic benefits such as technology access or market insight in addition to financial return, which can change their pricing and behavior compared with a pure financial fund.",
    "id": 683
  },
  {
    "domain": "venture_growth",
    "question": "A start-up with institutional equity backing borrows from a specialist lender between equity rounds. Which feature is typical of this venture debt?",
    "options": {
      "A": "The lender receives warrants in addition to interest to compensate for default risk",
      "B": "The lender receives a board majority to protect principal",
      "C": "The loan converts into common stock at the next round price",
      "D": "The loan is repaid from the first proceeds of a founder sale, which ranks ahead of all equity holders"
    },
    "answer": "A",
    "explanation": "Venture debt carries interest plus equity warrants because lenders have little collateral and take real default risk. It extends the runway between rounds without large dilution.",
    "id": 684
  },
  {
    "domain": "venture_growth",
    "question": "A growth equity fund invests $30 million for a 20% minority stake. What is the implied pre-money valuation?",
    "options": {
      "A": "$150 million",
      "B": "$180 million",
      "C": "$100 million",
      "D": "$120 million"
    },
    "answer": "D",
    "explanation": "The investment buys 20% of the post-money value, so post-money is $30 million divided by 0.20, or $150 million. Subtracting the $30 million investment gives a pre-money value of $120 million.",
    "id": 685
  },
  {
    "domain": "venture_growth",
    "question": "Which source of value creation is typically more important in growth equity than in leveraged buyouts?",
    "options": {
      "A": "Revenue growth of the company",
      "B": "Financial leverage added to the capital structure",
      "C": "Cost reductions after a change of control",
      "D": "Multiple arbitrage from asset sales"
    },
    "answer": "A",
    "explanation": "Growth equity returns come mainly from expanding revenue and earnings, since leverage is modest and control is not taken. Leveraged buyouts rely more on debt paydown and operating changes.",
    "id": 686
  },
  {
    "domain": "venture_growth",
    "question": "Series A preferred has 1,000,000 shares issued at $2.00. After a down round, the conversion price is adjusted to $1.60. How many common shares do the preferred shares now convert into?",
    "options": {
      "A": "1,000,000",
      "B": "1,250,000",
      "C": "800,000",
      "D": "1,600,000"
    },
    "answer": "B",
    "explanation": "The conversion ratio is the original issue price divided by the conversion price, $2.00 over $1.60, or 1.25, so 1,000,000 preferred shares convert into 1,250,000 common shares. Inverting the ratio gives 800,000.",
    "id": 687
  },
  {
    "domain": "venture_growth",
    "question": "A $5 million preferred investment accrues a non-compounding 8% annual dividend that is added to its liquidation preference. What is the preference after three years?",
    "options": {
      "A": "$6.2 million",
      "B": "$6.3 million",
      "C": "$5.4 million",
      "D": "$5.0 million"
    },
    "answer": "A",
    "explanation": "Simple accrual adds 8% of $5 million, or $0.4 million, for each of three years: $5.0 million plus $1.2 million is $6.2 million. Compounding would give about $6.3 million, and one year of accrual gives $5.4 million.",
    "id": 688
  },
  {
    "domain": "venture_growth",
    "question": "A founder is granted 1,600,000 shares that vest over four years with a one-year cliff, then monthly. The founder leaves after 18 months. How many shares have vested?",
    "options": {
      "A": "400,000",
      "B": "533,333",
      "C": "600,000",
      "D": "800,000"
    },
    "answer": "C",
    "explanation": "After the cliff, vesting follows the schedule, so 18 of 48 months have vested: 37.5% of 1,600,000 is 600,000 shares. The 400,000 figure counts only the cliff tranche and ignores the monthly vesting that followed.",
    "id": 689
  },
  {
    "domain": "venture_growth",
    "question": "A venture fund has $200 million of commitments and charges a 2% annual management fee on committed capital for a ten-year term. How much capital is left for investments, assuming no fee recycling?",
    "options": {
      "A": "$196 million",
      "B": "$160 million",
      "C": "$180 million",
      "D": "$200 million"
    },
    "answer": "B",
    "explanation": "Fees total 2% times $200 million times ten years, or $40 million, leaving $160 million for investment. Charging one year of fees gives the $196 million error.",
    "id": 690
  },
  {
    "domain": "venture_growth",
    "question": "A venture fund with $200 million of commitments distributes $500 million in total and pays 20% carried interest on profits above returned capital, with no hurdle. What is the net multiple to investors on committed capital?",
    "options": {
      "A": "2.2x",
      "B": "2.5x",
      "C": "2.0x",
      "D": "1.8x"
    },
    "answer": "A",
    "explanation": "Profit is $500 million minus $200 million, or $300 million, so carry is $60 million and investors receive $440 million, which is 2.2 times $200 million. The 2.5x figure is the gross multiple before carry, and 2.0x charges carry on total proceeds instead of profit.",
    "id": 691
  },
  {
    "domain": "venture_growth",
    "question": "In a down round, a new investor requires a pay-to-play provision. What does this provision do?",
    "options": {
      "A": "Existing preferred holders receive extra shares for each dollar they decline to invest, which rewards non-participation in the round",
      "B": "Existing preferred holders lose some rights, such as anti-dilution protection, if they do not invest in the round",
      "C": "New investors pay a fee to existing holders to take part in the round",
      "D": "Founders have to buy additional shares to keep their vested stock"
    },
    "answer": "B",
    "explanation": "Pay-to-play encourages existing investors to support the company by penalizing those who do not participate, usually by converting their preferred into common or removing protections.",
    "id": 692
  },
  {
    "domain": "venture_growth",
    "question": "In an IPO, what distinguishes primary shares from secondary shares?",
    "options": {
      "A": "Primary shares are sold to institutions, while secondary shares are sold to retail investors",
      "B": "Primary shares carry voting rights, while secondary shares are non-voting",
      "C": "Primary shares are newly issued and raise money for the company, while secondary shares are sold by existing holders",
      "D": "Primary shares are sold on the listing date, while secondary shares are sold during the lock-up"
    },
    "answer": "C",
    "explanation": "Primary shares come from the company and bring in cash, and secondary shares are sold by existing shareholders so the company receives nothing from them. Both can be offered in the same IPO.",
    "id": 693
  },
  {
    "domain": "venture_growth",
    "question": "A start-up's Series A has a price of $3.00 per share. The pre-money valuation is $18 million, and investors put in $6 million. How many fully diluted shares existed before the round?",
    "options": {
      "A": "6,000,000",
      "B": "8,000,000",
      "C": "2,000,000",
      "D": "9,000,000"
    },
    "answer": "A",
    "explanation": "Pre-money value divided by the share price gives $18 million divided by $3.00, or 6,000,000 shares. The new investors received 2,000,000 shares, so the post-round count is 8,000,000.",
    "id": 694
  },
  {
    "domain": "venture_growth",
    "question": "A company raises a bridge round in convertible notes between two priced rounds. What is the main purpose of a bridge round?",
    "options": {
      "A": "To replace the preferred shares of earlier investors with common stock",
      "B": "To set a final valuation before the company files for an IPO",
      "C": "To allow founders to sell a portion of their holdings to the new investors",
      "D": "To extend the company's cash runway until it can raise a full priced round"
    },
    "answer": "D",
    "explanation": "A bridge provides short-term funding, usually through notes that convert in the next round, so the company can reach a milestone or complete a larger financing.",
    "id": 695
  },
  {
    "domain": "venture_growth",
    "question": "A venture investor releases funding in tranches tied to product launches and revenue targets. How does this change the investor's risk?",
    "options": {
      "A": "It transfers all technology risk to the founders",
      "B": "It increases the investor's ownership at each tranche",
      "C": "It removes market risk from the investment",
      "D": "It limits capital at risk before key uncertainties are resolved"
    },
    "answer": "D",
    "explanation": "Milestone-based tranches keep less money exposed while uncertainty is high, though the investor still bears market risk. Ownership changes depend on the pricing terms, not the tranche structure itself.",
    "id": 696
  },
  {
    "domain": "venture_growth",
    "question": "A venture fund holds back part of its capital as reserves for follow-on investments in its best companies. What is the main reason?",
    "options": {
      "A": "To maintain ownership in winners and avoid dilution in later rounds",
      "B": "To meet regulatory minimum cash requirements",
      "C": "To pay the management fee during the later years of the fund",
      "D": "To invest in unrelated companies when the portfolio performs poorly"
    },
    "answer": "A",
    "explanation": "Reserves let the fund use pro rata rights to keep or build positions in companies that are succeeding, where extra capital earns the highest return.",
    "id": 697
  },
  {
    "domain": "venture_growth",
    "question": "Which risk dominates at the seed stage of a technology start-up?",
    "options": {
      "A": "Product and market risk, meaning whether customers want what is built",
      "B": "Interest rate risk on the company's debt",
      "C": "Liquidity risk from lock-up expiry",
      "D": "Concentration risk from a large share count"
    },
    "answer": "A",
    "explanation": "At seed stage the main uncertainty is whether a product can be built and whether anyone will pay for it, rather than financing structure or liquidity. Debt and lock-ups arise later.",
    "id": 698
  },
  {
    "domain": "venture_growth",
    "question": "Which provision typically causes preferred stock to convert into common stock at the time of a qualified IPO?",
    "options": {
      "A": "A mandatory conversion clause",
      "B": "A redemption right",
      "C": "A protective provision",
      "D": "A pay-to-play clause"
    },
    "answer": "A",
    "explanation": "A mandatory conversion clause converts the preferred into common if the company completes an IPO that meets stated size and price thresholds, which simplifies the capital structure for public investors.",
    "id": 699
  },
  {
    "domain": "venture_growth",
    "question": "A secondary transaction in a private company allows an early employee to sell shares to a new investor. How does this affect the company's cash?",
    "options": {
      "A": "The company receives no proceeds, since the shares simply change owners",
      "B": "The company receives the full sale price",
      "C": "The company receives the price minus the liquidation preference",
      "D": "The company receives a fee equal to the preference"
    },
    "answer": "A",
    "explanation": "In a secondary sale existing shares are transferred between holders, so no new money reaches the company. A primary issuance would raise capital.",
    "id": 700
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A bank has a 5,000,000 exposure to a borrower with a one-year default probability of 2.0%. If default occurs, the expected recovery is 40% of exposure. What is the one-year expected loss?",
    "options": {
      "A": "60,000",
      "B": "40,000",
      "C": "100,000",
      "D": "24,000"
    },
    "answer": "A",
    "explanation": "Expected loss is PD x LGD x EAD, and LGD is 1 minus the recovery rate, so 2.0% x 60% x 5,000,000 = 60,000. Using the full exposure ignores recovery (100,000), and using the recovery rate as the loss rate gives 40,000.",
    "id": 701
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A corporate bond has a risk-neutral annual default probability of 3.0% and an expected recovery rate of 35%. Using the credit triangle, what is the approximate credit spread?",
    "options": {
      "A": "462 basis points",
      "B": "300 basis points",
      "C": "195 basis points",
      "D": "105 basis points"
    },
    "answer": "C",
    "explanation": "The credit triangle sets spread approximately equal to hazard rate x (1 - recovery), so 3.0% x 65% = 1.95%, or 195 basis points. Multiplying by the recovery rate gives 105 basis points, and dividing by one minus recovery gives an inflated 462 basis points.",
    "id": 702
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A firm's default intensity is a constant 4% per year in continuous time. What is the cumulative probability of default over three years?",
    "options": {
      "A": "11.31%",
      "B": "12.00%",
      "C": "11.53%",
      "D": "8.88%"
    },
    "answer": "A",
    "explanation": "With a constant continuous hazard rate, survival is exp(-0.04 x 3) = 0.8869, so cumulative default probability is 11.31%. Simply multiplying 4% by three gives 12.00%, compounding discrete annual survival gives 11.53%, and 8.88% is a mistaken use of the survival term.",
    "id": 703
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A five-year credit default swap on a company trades at 240 basis points. Assuming a 40% recovery rate, what constant hazard rate is implied by the spread?",
    "options": {
      "A": "2.4% per year",
      "B": "1.4% per year",
      "C": "6.0% per year",
      "D": "4.0% per year"
    },
    "answer": "D",
    "explanation": "The implied hazard rate is spread divided by (1 - recovery) = 2.4% / 0.60 = 4.0%. Using the spread directly ignores recovery, and dividing by the recovery rate overstates the intensity at 6.0%.",
    "id": 704
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Under a simplified Merton-style approach, a firm has asset value of 120 million, a debt face value of 80 million due in one year, and annual asset volatility of 20%. Using distance to default = (asset value - debt) / (asset value x volatility), what is the distance to default?",
    "options": {
      "A": "1.67 standard deviations",
      "B": "0.67 standard deviations",
      "C": "2.50 standard deviations",
      "D": "2.00 standard deviations"
    },
    "answer": "A",
    "explanation": "The cushion is 40 million and one standard deviation of assets is 120 x 20% = 24 million, giving 1.67. Scaling by debt instead of assets gives 2.50, and dividing the cushion by 20 treats volatility as an absolute number.",
    "id": 705
  },
  {
    "domain": "credit_risk_structuring",
    "question": "In the Merton structural model, how are the equity holders of a leveraged firm best described?",
    "options": {
      "A": "A call on the firm's assets, struck at the debt's face value",
      "B": "A senior claim paid before the debt holders at maturity",
      "C": "A forward contract on the firm's debt struck at par",
      "D": "A put option on the firm's assets, struck at the equity market value"
    },
    "answer": "A",
    "explanation": "Equity receives the residual value above the debt face amount at maturity, which is a call payoff on firm assets struck at the debt level. Debt holders are senior, so equity does not rank ahead of them, and the put and forward descriptions do not match the residual-claim payoff.",
    "id": 706
  },
  {
    "domain": "credit_risk_structuring",
    "question": "In the Merton model, which combination replicates the risky debt of a firm?",
    "options": {
      "A": "A discount bond plus a long position in the firm's equity",
      "B": "A risk-free bond of equal face value minus a put on the assets",
      "C": "A short position in the firm's assets plus a long forward",
      "D": "A risk-free bond of the same face value plus a call on the firm's assets"
    },
    "answer": "B",
    "explanation": "Risky debt equals the riskless bond less a put on assets, because debt holders effectively sold the put to equity holders and absorb losses when assets fall below face value. Adding a call would raise debt value above the riskless bond, which is not possible.",
    "id": 707
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Which statement best distinguishes reduced-form credit models from structural models?",
    "options": {
      "A": "Reduced-form models treat default as a surprise driven by an intensity",
      "B": "Reduced-form models fix default at a date set by debt maturity",
      "C": "Reduced-form models need observable asset values and asset volatility",
      "D": "Reduced-form models define default as assets falling below a debt barrier"
    },
    "answer": "A",
    "explanation": "Reduced-form (intensity) models specify default as a surprise arrival with a hazard rate that can be calibrated to bond or CDS prices. Structural models tie default to asset value versus liabilities and so need asset value and volatility inputs.",
    "id": 708
  },
  {
    "domain": "credit_risk_structuring",
    "question": "An investor sells protection on 10,000,000 notional of a CDS with a running spread of 150 basis points paid quarterly. What is the premium received each quarter?",
    "options": {
      "A": "37,500",
      "B": "9,375",
      "C": "150,000",
      "D": "75,000"
    },
    "answer": "A",
    "explanation": "Annual premium is 10,000,000 x 1.50% = 150,000, and a quarterly payment is a quarter of that, or 37,500. The full annual amount ignores the payment frequency, semiannual gives 75,000, and 9,375 divides by sixteen.",
    "id": 709
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A protection buyer holds a 20,000,000 CDS. A credit event occurs and the reference bond is auctioned at 30% of par. What is the settlement payment from the protection seller?",
    "options": {
      "A": "14,000,000",
      "B": "20,000,000",
      "C": "6,000,000",
      "D": "7,000,000"
    },
    "answer": "A",
    "explanation": "The seller pays notional x (1 - recovery) = 20,000,000 x 70% = 14,000,000. Paying only the recovered amount gives 6,000,000, and paying full notional would ignore that the buyer keeps the defaulted bond or its auction value.",
    "id": 710
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A CDS has a standard coupon of 100 basis points, a current market spread of 150 basis points, and a risky annuity (risky duration) of 4.2 years. Approximately what upfront payment, as a percentage of notional, does the protection buyer pay?",
    "options": {
      "A": "1.50%",
      "B": "4.20%",
      "C": "2.10%",
      "D": "0.50%"
    },
    "answer": "C",
    "explanation": "Upfront is approximately (market spread - coupon) x risky annuity = 0.50% x 4.2 = 2.10%, paid by the buyer because the standard coupon is below the fair spread. Using the spread alone gives 1.50%, and multiplying the full gap by nothing gives 0.50%.",
    "id": 711
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A bond has a z-spread of 150 basis points and the CDS on the same issuer trades at 180 basis points. What is the CDS-bond basis?",
    "options": {
      "A": "Negative 30 basis points",
      "B": "Positive 150 basis points",
      "C": "Positive 30 basis points",
      "D": "Positive 15 basis points"
    },
    "answer": "C",
    "explanation": "Basis equals CDS spread minus bond spread, so 180 - 150 = +30 basis points. Reversing the subtraction gives -30, taking the midpoint gives 15, and 150 is just the bond spread. A positive basis means protection is expensive relative to the cash bond.",
    "id": 712
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A 100 million credit pool is tranched as equity 0% to 5%, mezzanine 5% to 15%, and senior 15% to 100%. Pool losses total 8 million. What percentage of the mezzanine tranche's principal is lost?",
    "options": {
      "A": "8%",
      "B": "80%",
      "C": "60%",
      "D": "30%"
    },
    "answer": "D",
    "explanation": "The equity tranche absorbs the first 5 million, leaving 3 million to hit the 10 million mezzanine tranche, a 30% loss. Using the pool loss rate gives 8%, and 60% divides the mezzanine loss by the equity size.",
    "id": 713
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A securitization has Class A notes of 70% of the capital structure, Class B of 20%, and equity of 10%. What is the credit enhancement (subordination) available to Class A?",
    "options": {
      "A": "20%",
      "B": "10%",
      "C": "70%",
      "D": "30%"
    },
    "answer": "D",
    "explanation": "Subordination for the senior class is the share of the structure ranking below it: 20% + 10% = 30%. Class B alone is 20%, equity alone is 10%, and 70% is the size of Class A itself.",
    "id": 714
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A CLO has collateral par of 500 million, Class A notes of 300 million and Class B notes of 60 million. What is the Class B overcollateralization test ratio?",
    "options": {
      "A": "83.3%",
      "B": "138.9%",
      "C": "72.0%",
      "D": "166.7%"
    },
    "answer": "B",
    "explanation": "The Class B OC ratio compares collateral par to Class A plus Class B notes: 500 / 360 = 138.9%. Using only the senior notes gives 166.7%, and the inverse ratios of 83.3% and 72.0% flip the formula.",
    "id": 715
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A CLO collects 20 million of interest in a period. Interest due on Class A and Class B notes totals 12 million. What is the interest coverage test ratio for Class B?",
    "options": {
      "A": "60.0%",
      "B": "166.7%",
      "C": "83.3%",
      "D": "120.0%"
    },
    "answer": "B",
    "explanation": "The coverage ratio is interest proceeds divided by interest due on the notes at and above the tested class: 20 / 12 = 166.7%. The 60.0% result inverts the ratio, and the other figures use incorrect denominators.",
    "id": 716
  },
  {
    "domain": "credit_risk_structuring",
    "question": "In a typical cash-flow CLO interest waterfall, what is the usual order of payments?",
    "options": {
      "A": "Class B interest, Class A interest, manager fees, then equity",
      "B": "Equity distribution, Class A interest, junior interest, then senior fees",
      "C": "Principal to equity, then senior interest, then junior interest",
      "D": "Senior fees, then Class A interest, then Class B, then equity"
    },
    "answer": "D",
    "explanation": "Cash flows through a priority waterfall: taxes and senior expenses, then interest on the most senior notes, then each junior class in turn, with equity receiving what remains. Paying equity early would breach the seniority that gives senior notes their credit quality.",
    "id": 717
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A CLO fails its Class C overcollateralization test. What is the typical consequence under the indenture?",
    "options": {
      "A": "Equity gets a higher coupon to compensate for the breach",
      "B": "All noteholders get a pro rata principal payment and the test is waived",
      "C": "The manager is replaced and all notes are accelerated at once",
      "D": "Cash flow to junior notes and equity is redirected to repay senior notes"
    },
    "answer": "D",
    "explanation": "A failed coverage test redirects cash to pay down the most senior notes, which restores the ratio by shrinking liabilities. Equity holders are the ones penalized, because their distributions are cut off until the test is cured.",
    "id": 718
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A mezzanine tranche attaches at 3% and detaches at 9% of a 1 billion pool. Pool losses reach 6.0%. What is the percentage loss on the tranche?",
    "options": {
      "A": "6%",
      "B": "33%",
      "C": "100%",
      "D": "50%"
    },
    "answer": "D",
    "explanation": "Losses above 3% reach the tranche: (6% - 3%) / (9% - 3%) = 50%. The raw pool loss of 6% ignores attachment, 33% uses the wrong denominator, and 100% would require losses of at least 9%.",
    "id": 719
  },
  {
    "domain": "credit_risk_structuring",
    "question": "When default correlation among the assets in a CDO collateral pool increases, what is the general effect on tranche values?",
    "options": {
      "A": "The equity tranche loses value and the senior tranche gains value",
      "B": "Both tranches lose value because total expected pool loss rises",
      "C": "Equity gains in value and the senior tranche loses value",
      "D": "Both equity and senior tranches gain value equally"
    },
    "answer": "C",
    "explanation": "Higher correlation makes defaults cluster, so there are more scenarios with no losses (helping equity) and more scenarios with severe losses (hurting senior). Expected pool loss does not change with correlation; only its distribution across tranches does.",
    "id": 720
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Which pair of ratings marks the boundary between investment grade and speculative grade?",
    "options": {
      "A": "BBB- or Baa3 is the lowest investment grade, and BB+ or Ba1 is the highest speculative grade",
      "B": "BB- or Ba3 is the lowest investment grade, and B+ or B1 is the highest speculative grade",
      "C": "A- or A3 is the lowest investment grade, and BBB+ or Baa1 is the highest speculative grade",
      "D": "BBB+ or Baa1 is the lowest investment grade, and BBB or Baa2 is the highest speculative grade"
    },
    "answer": "A",
    "explanation": "S&P and Fitch use BBB- as the last investment grade step and Moody's uses Baa3, with BB+ and Ba1 the first speculative levels. The other pairs place the cut-off one or more notches too low or too high.",
    "id": 721
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A one-year rating transition matrix shows that 6% of BBB-rated issuers are downgraded to BB, 2% to B, and 1% default. What is the probability that a BBB issuer ends the year in speculative grade (BB or lower, including default)?",
    "options": {
      "A": "1%",
      "B": "3%",
      "C": "9%",
      "D": "6%"
    },
    "answer": "C",
    "explanation": "Speculative-grade outcomes include BB, B and default, so 6% + 2% + 1% = 9%. The BB share alone is 6%, and the 3% figure drops the BB migration. Default alone is just 1%.",
    "id": 722
  },
  {
    "domain": "credit_risk_structuring",
    "question": "What is the main difference between a maintenance covenant and an incurrence covenant?",
    "options": {
      "A": "Maintenance covenants are tested regularly, incurrence ones when the borrower acts",
      "B": "Maintenance covenants are tested at issue, incurrence covenants at maturity",
      "C": "Maintenance covenants bind equity holders, incurrence covenants bind lenders",
      "D": "Maintenance covenants restrict dividends, incurrence covenants restrict asset sales"
    },
    "answer": "A",
    "explanation": "Maintenance covenants require ratios such as leverage to stay inside limits at every test date, giving lenders early warning. Incurrence covenants apply when the borrower does something like issuing more debt, so they offer weaker protection.",
    "id": 723
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A leveraged loan is described as covenant-lite. What does this mean for lenders?",
    "options": {
      "A": "It is unsecured and ranks below all other creditors, so lenders accept weaker terms in return",
      "B": "It has incurrence tests but no maintenance covenants, so early warning is weaker",
      "C": "Interest is deferred until the final maturity of the facility",
      "D": "A government agency guarantees the loan to reduce the documentation lenders need"
    },
    "answer": "B",
    "explanation": "Covenant-lite loans drop the regular financial maintenance tests, which delays lender intervention until payment default or an incurrence trigger. They are not defined by payment timing, security or any government guarantee.",
    "id": 724
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Which ranking lists typical average recovery rates from highest to lowest?",
    "options": {
      "A": "Senior secured loans, subordinated bonds, senior unsecured bonds, equity",
      "B": "Subordinated bonds, senior unsecured bonds, senior secured loans, equity",
      "C": "Senior unsecured bonds, senior secured loans, equity, subordinated bonds",
      "D": "Senior secured loans, senior unsecured bonds, subordinated bonds, equity"
    },
    "answer": "D",
    "explanation": "Recovery tracks seniority and collateral: secured loans recover most, then unsecured senior debt, then subordinated debt, with equity usually last. The other orders break the priority of claims.",
    "id": 725
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Under the absolute priority rule in a bankruptcy distribution, what is the order of payment?",
    "options": {
      "A": "Unsecured creditors, then secured creditors, then equity holders, then subordinated creditors",
      "B": "Secured creditors, then unsecured creditors, then subordinated creditors, then equity holders",
      "C": "All creditor classes share pro rata, then equity holders",
      "D": "Equity holders, then subordinated creditors, then unsecured creditors, then secured creditors"
    },
    "answer": "B",
    "explanation": "The absolute priority rule says a junior class receives nothing until each more senior class is paid in full. In practice negotiated reorganizations sometimes deviate, but the stated rule follows the seniority ladder.",
    "id": 726
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A corporate bond yields 250 basis points over a comparable Treasury. Which components does that spread typically compensate investors for?",
    "options": {
      "A": "Inflation risk and reinvestment risk at the same rate as Treasuries",
      "B": "The tax benefit of holding corporate bonds and the call option held by investors",
      "C": "Expected default loss, a credit risk premium, and a liquidity premium",
      "D": "Expected default loss alone, since the Treasury prices all other factors"
    },
    "answer": "C",
    "explanation": "Observed credit spreads exceed pure expected loss because investors also demand compensation for bearing default risk, which is systematic, and for lower liquidity. Treasury yields already include inflation compensation, so that is not the extra spread.",
    "id": 727
  },
  {
    "domain": "credit_risk_structuring",
    "question": "How do risk-neutral default probabilities backed out of CDS spreads typically compare with real-world (historical) default probabilities for the same issuer?",
    "options": {
      "A": "They are lower, because spreads are paid by buyers who underestimate risk",
      "B": "They are unrelated, because spreads reflect interest rate risk",
      "C": "They are identical, because both measures describe the same event",
      "D": "They are higher, because spreads include risk and liquidity premiums"
    },
    "answer": "D",
    "explanation": "Market-implied probabilities blend expected loss with the premium investors demand for bearing default risk, so they usually exceed historical frequencies. They are not unrelated, since both measure default likelihood in different probability measures.",
    "id": 728
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A credit portfolio manager uses spread duration to estimate price risk. A bond has a spread duration of 4.5 years and its credit spread widens by 40 basis points with no change in Treasury yields. What is the approximate price change?",
    "options": {
      "A": "+1.80%",
      "B": "-1.80%",
      "C": "-4.50%",
      "D": "-0.18%"
    },
    "answer": "B",
    "explanation": "Price change is approximately -spread duration x change in spread = -4.5 x 0.40% = -1.80%. Using the duration itself ignores the size of the move, shifting the decimal gives -0.18%, and the sign is negative because widening lowers price.",
    "id": 729
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A single loan has an exposure of 1,000,000, a default probability of 4%, and a fixed loss given default of 50%. Treating default as a Bernoulli event, what is the approximate unexpected loss (one standard deviation of loss)?",
    "options": {
      "A": "38,400",
      "B": "20,000",
      "C": "195,960",
      "D": "97,980"
    },
    "answer": "D",
    "explanation": "Loss standard deviation is EAD x LGD x sqrt(PD x (1 - PD)) = 1,000,000 x 0.5 x 0.19596 = 97,980. Omitting LGD gives 195,960, the figure 20,000 is the expected loss rather than its volatility, and 38,400 is PD(1 - PD) scaled to the exposure without a square root.",
    "id": 730
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A bank holds two loans. Loan one has an expected loss of 30,000 and loan two has an expected loss of 45,000. The loans have a default correlation of 0.30. What is the expected loss of the two-loan portfolio?",
    "options": {
      "A": "54,100",
      "B": "75,000",
      "C": "97,500",
      "D": "67,500"
    },
    "answer": "B",
    "explanation": "Expected losses are additive whatever the correlation, so the portfolio expected loss is 30,000 + 45,000 = 75,000. Correlation changes the volatility of portfolio losses, not their mean, so the other values come from mixing up mean and volatility.",
    "id": 731
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A bank enters an interest rate swap with a corporate counterparty. The swap has an expected positive exposure of 2,000,000, the counterparty default probability is 5%, and the loss given default is 60%. What is the approximate credit valuation adjustment (CVA)?",
    "options": {
      "A": "120,000",
      "B": "60,000",
      "C": "40,000",
      "D": "100,000"
    },
    "answer": "B",
    "explanation": "CVA is approximately PD x LGD x expected exposure = 5% x 60% x 2,000,000 = 60,000. Ignoring LGD gives 100,000, using recovery in place of LGD gives 40,000, and doubling the answer gives 120,000.",
    "id": 732
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A credit-linked note pays a coupon above Libor and returns principal at maturity unless a reference entity has a credit event. Which description fits the investor's position?",
    "options": {
      "A": "The investor holds a bond combined with a purchased CDS on the reference entity",
      "B": "The investor holds a fixed-rate swap with no credit exposure",
      "C": "The investor holds a bond combined with a sold CDS on the reference entity",
      "D": "The investor holds an equity warrant on the reference entity"
    },
    "answer": "C",
    "explanation": "The note investor takes the credit risk of the reference entity and is paid a higher coupon for it, which equals owning a bond and selling protection. A purchased CDS would hedge, not add, credit exposure.",
    "id": 733
  },
  {
    "domain": "credit_risk_structuring",
    "question": "An investor wants exposure to the return on a loan portfolio without owning the loans or funding the purchase. Which instrument provides this?",
    "options": {
      "A": "A credit default swap buying protection on the whole loan portfolio from a dealer",
      "B": "An interest rate cap on the floating rate of the underlying loans at a set strike",
      "C": "A total return swap, receiving the portfolio's return and paying a floating rate",
      "D": "A put option on the equity of the company that originated the loans"
    },
    "answer": "C",
    "explanation": "In a total return swap the receiver gets all coupons plus price changes and pays a funding leg, giving off-balance-sheet synthetic exposure. A CDS only transfers default-related losses, and a cap or equity put gives different exposure.",
    "id": 734
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A synthetic CDO differs from a cash CDO because it:",
    "options": {
      "A": "It takes credit exposure by selling protection through CDS rather than buying bonds or loans",
      "B": "It holds government securities as collateral and pays investors no credit spread on the notes",
      "C": "It is created from loans the sponsor originated itself",
      "D": "It is funded by senior tranches with no equity tranche to absorb first losses"
    },
    "answer": "A",
    "explanation": "A synthetic structure references a portfolio through CDS contracts, so it can be created without buying or funding the underlying assets. It still has equity and other tranches, and it does not require the sponsor to originate the loans.",
    "id": 735
  },
  {
    "domain": "credit_risk_structuring",
    "question": "What is excess spread in a securitization?",
    "options": {
      "A": "The fee paid to a rating agency to assign higher ratings",
      "B": "Collateral income left after coupons and expenses, a first buffer against losses",
      "C": "The cash reserve funded by investors before the deal closes to cover early fees",
      "D": "The gap between issue and redemption price of the equity tranche"
    },
    "answer": "B",
    "explanation": "Excess spread is the margin left after paying coupons, fees and servicing, and it can cover early losses before principal enhancement is used. It is not a rating fee or an investor-funded reserve.",
    "id": 736
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Why is the equity tranche of a CLO often described as the first-loss, residual claim?",
    "options": {
      "A": "It earns a minimum return set by the collateral manager",
      "B": "It is paid last and absorbs the first credit losses",
      "C": "It shares losses pro rata with the senior tranche",
      "D": "It is paid a fixed coupon ahead of debt and absorbs the last losses"
    },
    "answer": "B",
    "explanation": "Equity sits at the bottom of the waterfall, so it takes the first losses and gets paid last, which explains its high potential return and high risk. It has no fixed coupon and no guarantee, and it does not share losses pro rata.",
    "id": 737
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A distressed company's credit curve is typically:",
    "options": {
      "A": "Flat, because default probability is the same in each year of the curve",
      "B": "Inverted, with short-dated spreads above long-dated spreads",
      "C": "Equal to the Treasury curve, because distressed firms borrow at the risk-free rate",
      "D": "Upward sloping, with long-dated spreads far above short-dated spreads as the issuer recovers"
    },
    "answer": "B",
    "explanation": "When default is likely soon, short maturities carry the largest spreads, and surviving the near term implies better prospects thereafter, so the curve inverts. Healthy issuers usually show upward-sloping curves.",
    "id": 738
  },
  {
    "domain": "credit_risk_structuring",
    "question": "An issuer has a five-year cumulative default probability of 10%. Assuming a constant continuous hazard rate, what is the annual hazard rate?",
    "options": {
      "A": "2.50%",
      "B": "2.11%",
      "C": "2.00%",
      "D": "1.05%"
    },
    "answer": "B",
    "explanation": "Survival is 90%, so hazard = -ln(0.90) / 5 = 2.11% per year. Dividing 10% by five gives 2.00%, which ignores compounding, and the other figures follow from incorrect divisors.",
    "id": 739
  },
  {
    "domain": "credit_risk_structuring",
    "question": "An issuer has a cumulative default probability of 3% after one year and 7% after two years. What is the conditional probability of default in year two, given survival to the start of that year?",
    "options": {
      "A": "2.33%",
      "B": "3.50%",
      "C": "4.12%",
      "D": "4.00%"
    },
    "answer": "C",
    "explanation": "The unconditional year-two default probability is 4%, and dividing by the 97% that survived year one gives 4.12%. The unconditional figure ignores the survival conditioning, 3.50% averages the cumulative figure, and 2.33% is the ratio of the two cumulative values.",
    "id": 740
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A one-year zero-coupon bond has a face value of 100. The risk-free rate is 3.0%, the risk-neutral default probability is 5%, and recovery is 40% of face. What is the bond's price?",
    "options": {
      "A": "97.00",
      "B": "92.23",
      "C": "93.59",
      "D": "94.17"
    },
    "answer": "D",
    "explanation": "Expected payoff is 0.95 x 100 + 0.05 x 40 = 97, which discounted at 3% gives 94.17. Omitting the recovery payment gives 92.23, skipping the discounting gives 97.00, and a 6% default probability would give 93.59.",
    "id": 741
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Which statement about senior secured loans and subordinated debt of the same issuer is correct?",
    "options": {
      "A": "Senior secured loans normally offer lower yield and higher expected recovery",
      "B": "Senior secured loans normally offer higher yield and lower expected recovery than subordinated debt",
      "C": "Subordinated debt has the first claim on collateral in default",
      "D": "Both rank equally and differ in coupon frequency"
    },
    "answer": "A",
    "explanation": "Seniority and collateral reduce loss severity, so secured loans compensate investors with lower spreads than junior debt. Subordinated holders take more loss risk and so receive higher yield.",
    "id": 742
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A holding company has debt, and its operating subsidiary has its own separate creditors. What does structural subordination mean in this case?",
    "options": {
      "A": "Subsidiary creditors share the parent's other assets equally",
      "B": "All creditors rank equally because the assets are consolidated",
      "C": "Parent creditors reach subsidiary assets after its own creditors are paid",
      "D": "Parent creditors have the first claim on subsidiary assets"
    },
    "answer": "C",
    "explanation": "Operating subsidiaries pay their own lenders before value can flow up to the parent as equity, so parent-level debt is effectively junior to subsidiary debt. Consolidated accounting does not change the legal priority.",
    "id": 743
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A loan agreement includes a negative pledge clause. What does it do?",
    "options": {
      "A": "It bars the borrower from granting security that would rank ahead of existing creditors",
      "B": "It requires the borrower to pledge additional collateral to the lenders each year of the loan",
      "C": "It cancels the loan if the borrower's credit rating improves during the term",
      "D": "It lets lenders sell the loan to a new investor without asking the borrower for consent"
    },
    "answer": "A",
    "explanation": "A negative pledge protects unsecured creditors by preventing the borrower from giving other lenders a better claim on the same assets. It does not add collateral or govern transferability.",
    "id": 744
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A borrower defaults on one bond issue. A cross-default clause in another loan agreement then:",
    "options": {
      "A": "Lets other lenders declare a default and accelerate repayment",
      "B": "Cancels the other loan and returns the principal to the borrower",
      "C": "Raises the other loan to senior status in the creditor ranking",
      "D": "Has no effect until the other loan reaches maturity"
    },
    "answer": "A",
    "explanation": "Cross-default provisions link defaults across debt agreements so that a failure on one debt can trigger remedies on others, which prevents some creditors from being left behind. It does not change seniority or cancel the debt.",
    "id": 745
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Dollar-weighted average spread across a CLO portfolio is falling while the portfolio's weighted average rating factor (WARF) rises. What does this indicate about the portfolio?",
    "options": {
      "A": "The portfolio has become more diversified by industry",
      "B": "The default correlation among assets has fallen to a very low level",
      "C": "Credit quality is deteriorating while the portfolio earns less spread",
      "D": "Credit quality is improving and the portfolio is earning less spread"
    },
    "answer": "C",
    "explanation": "A higher WARF means lower average ratings, so higher expected default risk, and a falling spread reduces excess spread to absorb that risk. This is a double negative for the note holders.",
    "id": 746
  },
  {
    "domain": "credit_risk_structuring",
    "question": "An investor bought 10,000,000 of CDS protection when the spread was 150 basis points. The spread is now 200 basis points and the risky duration of the contract is 4.0. What is the approximate mark-to-market gain?",
    "options": {
      "A": "50,000",
      "B": "800,000",
      "C": "500,000",
      "D": "200,000"
    },
    "answer": "D",
    "explanation": "Gain is approximately change in spread x risky annuity x notional = 0.50% x 4.0 x 10,000,000 = 200,000. Leaving out the annuity gives 50,000, and the other values apply the factor incorrectly.",
    "id": 747
  },
  {
    "domain": "credit_risk_structuring",
    "question": "What does a wrong-way risk exposure in a derivative contract refer to?",
    "options": {
      "A": "Exposure to the counterparty rises as its credit quality worsens",
      "B": "Exposure to the counterparty falls as its credit quality worsens",
      "C": "The counterparty cannot deliver the physical underlying asset",
      "D": "The contract settles in a currency other than the agreed one"
    },
    "answer": "A",
    "explanation": "Wrong-way risk means the amount at stake rises when the counterparty is more likely to default, as when a firm sells protection on its own affiliate. This makes simple independent assumptions understate expected loss.",
    "id": 748
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Which loss distribution shape is typical for a diversified portfolio of corporate loans?",
    "options": {
      "A": "Uniform between no loss and the total exposure",
      "B": "Right skewed, with a long tail of large default clusters",
      "C": "Symmetric around the mean, like a normal distribution",
      "D": "Left skewed, with a long tail of large gains"
    },
    "answer": "B",
    "explanation": "Credit losses are bounded below by zero and have occasional severe clusters, producing a right-skewed, fat-tailed distribution. Treating losses as normal understates tail risk and capital needs.",
    "id": 749
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Two portfolios each have 100 million of loans and the same average default probability. Portfolio A holds 10 loans of 10 million each and Portfolio B holds 100 loans of 1 million each, all independent. Which statement is correct?",
    "options": {
      "A": "Portfolio B has higher expected loss because it has more loans",
      "B": "Both have the same loss volatility because the total exposure is equal",
      "C": "Portfolio A has lower expected loss because it holds larger loans",
      "D": "Both have the same expected loss, but A has greater loss volatility"
    },
    "answer": "D",
    "explanation": "Expected loss depends on total exposure and average PD and LGD, so it is equal. Greater granularity reduces idiosyncratic variance, so the portfolio of 100 smaller loans has lower volatility.",
    "id": 750
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A structured credit analyst compares a cash-flow CLO with a market-value CLO. What is the main difference?",
    "options": {
      "A": "Cash-flow CLOs hold bonds while market-value CLOs hold loans instead",
      "B": "Cash-flow CLOs lack an equity tranche and market-value CLOs have several",
      "C": "Cash-flow CLOs are unleveraged and market-value CLOs are equity funded",
      "D": "Cash-flow CLOs pay notes from collections, market-value CLOs from sale prices"
    },
    "answer": "D",
    "explanation": "Cash-flow CLOs service debt from collections and use coverage tests based on cash flow, whereas market-value CLOs rely on asset prices and margin-type tests. The other statements describe features that do not distinguish the two types.",
    "id": 751
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A CDS index such as CDX North America Investment Grade differs from a single-name CDS because the index:",
    "options": {
      "A": "It covers a standard basket of equally weighted names with a fixed coupon",
      "B": "It pays in full if one entity in the basket defaults",
      "C": "It settles in physical bonds and carries no upfront payment at trade date",
      "D": "It references one issuer but trades with a floating coupon reset every quarter"
    },
    "answer": "A",
    "explanation": "Credit indices pool many single-name contracts, typically equally weighted, so a single default triggers a settlement only on that name's share of the notional. Fixed coupons plus an upfront payment make trading standardized.",
    "id": 752
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A CDX index of 125 names with equal weights and 10,000,000 notional experiences one credit event. What is the notional of the contract that is settled on the defaulted name?",
    "options": {
      "A": "8,000",
      "B": "1,250,000",
      "C": "10,000,000",
      "D": "80,000"
    },
    "answer": "D",
    "explanation": "Each name carries 10,000,000 / 125 = 80,000 of notional, and settlement applies to that slice, with the index notional reduced afterwards. Using the whole notional or multiplying by 125 misreads how the index is weighted.",
    "id": 753
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Which factor would most likely make the CDS-bond basis negative (CDS spread below the bond spread)?",
    "options": {
      "A": "Funding constraints and cash-bond cheapness relative to the CDS market",
      "B": "Cheapest-to-deliver option value being higher than market assumptions",
      "C": "Strong demand from investors seeking to buy protection on the issuer",
      "D": "A shortage of bonds available for investors to buy in the secondary market"
    },
    "answer": "A",
    "explanation": "A negative basis often appears when cash bonds cheapen because of forced selling or funding stress, while CDS spreads move less. Strong protection demand or a high delivery option push CDS spreads up and the basis positive.",
    "id": 754
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A rating agency downgrades a bond from BBB- to BB+. Which consequence is most likely for some institutional investors?",
    "options": {
      "A": "A reduction in the bond's default probability because the rating is now lower",
      "B": "An automatic increase in the coupon payments the issuer owes on the bond",
      "C": "Forced selling, since mandates restrict holdings to investment grade",
      "D": "A legal right to require early repayment at par from the issuer"
    },
    "answer": "C",
    "explanation": "Crossing below investment grade makes a bond a fallen angel and often triggers selling by investors whose guidelines are limited to investment grade holdings, widening spreads. Coupons are fixed unless the indenture contains a rating step-up.",
    "id": 755
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A bond indenture includes a rating step-up clause that raises the coupon by 25 basis points on each downgrade. What risk does this clause address for the bondholder?",
    "options": {
      "A": "Currency risk if the coupons are paid in a different currency",
      "B": "Liquidity risk because the bond trades thinly in the market",
      "C": "Reinvestment risk when the bond is called and proceeds earn lower yields",
      "D": "Compensation for rising credit risk, adding to the issuer's cash strain"
    },
    "answer": "D",
    "explanation": "Step-ups pay lenders more when credit quality falls, but they increase the issuer's interest cost just as it weakens, making default more likely in a spiral. They do not address reinvestment or currency issues.",
    "id": 756
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Expected loss for a loan portfolio is 1.2% of exposure and the 99.9% loss quantile is 6.2% of exposure. What is the economic capital under the standard definition (quantile minus expected loss)?",
    "options": {
      "A": "7.4% of exposure",
      "B": "5.0% of exposure",
      "C": "6.2% of exposure",
      "D": "1.2% of exposure"
    },
    "answer": "B",
    "explanation": "Economic capital covers unexpected loss, the gap between a high quantile and expected loss, here 6.2% - 1.2% = 5.0%. Expected loss is normally covered by pricing and provisions, so it is deducted instead of added.",
    "id": 757
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A spread widening occurs because investors demand more compensation for bearing credit risk, while expected default frequencies are unchanged. Which component of the spread changed?",
    "options": {
      "A": "The risk-free rate component",
      "B": "The expected loss component",
      "C": "The credit risk premium",
      "D": "The recovery rate on the senior tranche"
    },
    "answer": "C",
    "explanation": "If expected default frequency and recovery stay the same, the expected loss is unchanged, so the added spread reflects a higher price of bearing credit risk. The risk-free rate is measured separately.",
    "id": 758
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A CLO manager can buy and sell loans during the reinvestment period but not after it ends. What is the main reason investors accept this feature?",
    "options": {
      "A": "It suspends the coverage tests for the rest of the life of the notes",
      "B": "Active management keeps portfolio quality up while principal is recycled",
      "C": "It guarantees that equity holders get full principal back at the end",
      "D": "It fixes the coupon on all tranches at the same rate for the life of the structure"
    },
    "answer": "B",
    "explanation": "During reinvestment, repaid principal can be recycled into new loans, allowing manager skill and constant leverage. After the period ends, principal collections pay down the notes in order of seniority.",
    "id": 759
  },
  {
    "domain": "credit_risk_structuring",
    "question": "What does a recovery rate of 40% on a defaulted bond with a face value of 1,000 mean?",
    "options": {
      "A": "Investors recover about 400 per bond, measured shortly after default",
      "B": "Investors receive 400 in interest over the following years",
      "C": "Investors receive 1,400 including a premium for the event",
      "D": "Investors lose 40 percent of the coupon but receive full principal"
    },
    "answer": "A",
    "explanation": "Recovery is the proportion of face value recovered, commonly measured by the trading price shortly after default or by the final distribution. A 40% rate means a 60% loss given default.",
    "id": 760
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Why are credit default swap spreads often more informative than ratings for short-term changes in credit quality?",
    "options": {
      "A": "They are set by regulators each quarter from audited accounts",
      "B": "They reflect the issuer's historical default rates over the cycle",
      "C": "They update daily with market news, while ratings change slowly",
      "D": "They are fixed at issuance and stay unchanged during the contract"
    },
    "answer": "C",
    "explanation": "CDS trade daily, so spreads respond quickly to news, whereas agencies review ratings periodically and prefer through-the-cycle stability. CDS also carry liquidity and technical effects, so they are not perfect.",
    "id": 761
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A bond has a modified spread duration of 6 and an index of similar bonds has a spread duration of 4. The credit spreads of both widen by 50 basis points. What is the expected relative price performance of the bond versus the index?",
    "options": {
      "A": "The bond matches the index because spreads moved equally",
      "B": "The bond underperforms by about 3.0 percentage points",
      "C": "The bond outperforms by about 1.0 percentage point",
      "D": "The bond underperforms by about 1.0 percentage point"
    },
    "answer": "D",
    "explanation": "Bond change is -6 x 0.50% = -3.0% and the index change is -4 x 0.50% = -2.0%, so the bond lags by 1.0 point. Higher spread duration means more sensitivity to equal spread moves.",
    "id": 762
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A protection seller receives 120 basis points per year on a five-year CDS. The reference entity's market spread later tightens to 80 basis points. What is the likely effect for the seller?",
    "options": {
      "A": "The seller loses because the premium received is below market",
      "B": "The seller gains because the contract pays above the market rate",
      "C": "The seller gives back the premium it already received",
      "D": "The seller sees no change because the contract is fixed"
    },
    "answer": "B",
    "explanation": "Selling protection is like owning a bond, so tighter spreads raise the value of the position because the seller collects an above-market premium. A protection buyer, who pays 120, would lose on the tightening.",
    "id": 763
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Which feature of a high-yield bond covenant package restricts the issuer from paying large dividends when leverage is high?",
    "options": {
      "A": "A sinking fund requirement",
      "B": "A call protection covenant",
      "C": "A restricted payments clause",
      "D": "A make-whole premium clause"
    },
    "answer": "C",
    "explanation": "Restricted payments covenants limit dividends, buybacks and certain investments to protect creditors from value leakage. Call protection and make-whole terms address early redemption, and sinking funds schedule principal retirement.",
    "id": 764
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A lender requires that the ratio of net debt to EBITDA not exceed 4.0x and currently the borrower reports net debt of 360 million and EBITDA of 100 million. What is the position relative to the covenant?",
    "options": {
      "A": "Compliant with 0.4x headroom",
      "B": "At the covenant limit",
      "C": "Compliant with 1.0x of headroom",
      "D": "In breach by 0.4x"
    },
    "answer": "A",
    "explanation": "Leverage is 360 / 100 = 3.6x, which is 0.4x below the 4.0x maximum, so the borrower complies. EBITDA could drop to 90 million before the covenant is hit at the current debt level.",
    "id": 765
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A loan has a loan-to-value ratio of 75% on collateral with market value of 200 million. If collateral value drops by 20%, what is the new loan-to-value ratio, assuming the loan balance is unchanged?",
    "options": {
      "A": "80.0%",
      "B": "93.75%",
      "C": "95.0%",
      "D": "60.0%"
    },
    "answer": "B",
    "explanation": "The loan is 150 million, and collateral falls to 160 million, so LTV = 150 / 160 = 93.75%. Adding 20 points to 75% treats the shock as additive, and the other values apply the percentage change wrongly.",
    "id": 766
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A senior CLO tranche is rated AAA while the underlying loans are rated mostly B. What explains the rating difference?",
    "options": {
      "A": "A sovereign government guarantee on all of the collateral loans in the pool",
      "B": "The agency assumes no correlation between defaults in the pool",
      "C": "Credit enhancement from subordination, excess spread and coverage tests",
      "D": "The senior notes hold the best loans in the pool, chosen by the manager"
    },
    "answer": "C",
    "explanation": "Structuring concentrates the risk in junior tranches, so the senior notes only suffer losses after large pool losses. They do not select the best loans, and agencies do not assume zero correlation.",
    "id": 767
  },
  {
    "domain": "credit_risk_structuring",
    "question": "What does it mean when a debt issuer is described as a fallen angel?",
    "options": {
      "A": "It defaulted and then emerged from bankruptcy with new securities",
      "B": "It is a government-backed issuer with a secondary rating",
      "C": "It was investment grade at issue and is now speculative grade",
      "D": "It was speculative grade at issuance and has been upgraded to investment grade"
    },
    "answer": "C",
    "explanation": "Fallen angels start investment grade and slip below BBB- or Baa3. The reverse is a rising star, and an issuer that emerges from reorganization is a different category.",
    "id": 768
  },
  {
    "domain": "credit_risk_structuring",
    "question": "Which credit model is most naturally calibrated to observed market prices of bonds and CDS, without needing the firm's balance sheet?",
    "options": {
      "A": "A capital asset pricing model for equity beta",
      "B": "A discounted dividend model",
      "C": "A structural Merton model",
      "D": "A reduced-form intensity model"
    },
    "answer": "D",
    "explanation": "Reduced-form models infer default intensities from traded credit instruments and treat default as exogenous. Structural models are anchored in firm assets and liabilities, which are not directly observed.",
    "id": 769
  },
  {
    "domain": "credit_risk_structuring",
    "question": "A bank compares the probability of default, loss given default and exposure at default for a revolving credit line. Which statement about exposure at default is accurate?",
    "options": {
      "A": "It equals the committed limit less the amount drawn",
      "B": "It can exceed the drawn balance, as borrowers draw more before default",
      "C": "It is the same as loss given default in currency",
      "D": "It is determined by the recovery rate on the facility after default, with the drawn balance having no effect"
    },
    "answer": "B",
    "explanation": "Exposure at default includes the drawn amount plus an expected additional draw on undrawn commitments, so it is usually above current usage. It is separate from recovery and from LGD.",
    "id": 770
  },
  {
    "domain": "insurance_linked",
    "question": "What is the key feature of a catastrophe bond from the investor's perspective?",
    "options": {
      "A": "Principal can be reduced or lost if a defined catastrophe event occurs",
      "B": "The coupon is cut after an event but principal is protected by the sponsor",
      "C": "Principal is repaid at par after insured losses, with a higher coupon",
      "D": "Principal is repaid by the sponsor's parent company after a triggering event"
    },
    "answer": "A",
    "explanation": "Cat bond investors earn a coupon for bearing the risk that a specified event triggers a loss of principal. The sponsor does not guarantee repayment after a triggering event.",
    "id": 771
  },
  {
    "domain": "insurance_linked",
    "question": "In a typical catastrophe bond structure, where is the investors' cash held?",
    "options": {
      "A": "In an exchange-traded fund that tracks the stock market",
      "B": "In the sponsor's general account, where it earns the sponsor's own credit spread and risk",
      "C": "In a collateral trust held by a special purpose vehicle, in short-term high-quality securities",
      "D": "In a government-insured account held at the ceding insurer's own bank in the home market"
    },
    "answer": "C",
    "explanation": "The special purpose vehicle issues notes, holds the proceeds in a trust and enters a reinsurance contract with the sponsor, so the collateral is segregated from the sponsor's credit.",
    "id": 772
  },
  {
    "domain": "insurance_linked",
    "question": "A catastrophe bond coupon is typically set as",
    "options": {
      "A": "a fixed rate equal to the sponsor's senior bond yield",
      "B": "the expected insured loss from the covered peril",
      "C": "a floating money-market rate on the collateral plus a risk spread",
      "D": "a share of the sponsor's underwriting profit each year"
    },
    "answer": "C",
    "explanation": "The collateral earns a short-term rate, and the sponsor pays the spread through the reinsurance premium, so total yield is collateral yield plus spread.",
    "id": 773
  },
  {
    "domain": "insurance_linked",
    "question": "In a cat bond with an indemnity trigger, the payout is based on",
    "options": {
      "A": "a physical measure such as wind speed or earthquake magnitude",
      "B": "the sponsor's actual losses from the covered event",
      "C": "a model that uses event parameters to estimate losses",
      "D": "losses of the whole insurance industry reported by a third party"
    },
    "answer": "B",
    "explanation": "An indemnity trigger tracks the sponsor's own claims, which gives the sponsor the least basis risk but adds reporting delays and exposure to the sponsor's underwriting quality.",
    "id": 774
  },
  {
    "domain": "insurance_linked",
    "question": "Which cat bond trigger pays when a measurable physical parameter, such as an earthquake magnitude within a defined region, is met?",
    "options": {
      "A": "Parametric trigger",
      "B": "Aggregate trigger",
      "C": "Industry loss trigger",
      "D": "Indemnity trigger"
    },
    "answer": "A",
    "explanation": "Parametric triggers depend on an objective measurement and settle quickly with little room for dispute, but the payout may not match the sponsor's actual loss.",
    "id": 775
  },
  {
    "domain": "insurance_linked",
    "question": "A cat bond pays based on a published index of total insured losses across the industry from a hurricane. This is a",
    "options": {
      "A": "parametric trigger",
      "B": "modeled loss trigger on the sponsor's portfolio",
      "C": "indemnity trigger",
      "D": "industry loss trigger"
    },
    "answer": "D",
    "explanation": "Industry-loss triggers use aggregate loss estimates from a reporting service, so the sponsor bears basis risk between its own portfolio and the industry total.",
    "id": 776
  },
  {
    "domain": "insurance_linked",
    "question": "Ranking cat bond triggers by basis risk to the sponsor, from lowest to highest, the usual order is",
    "options": {
      "A": "industry loss, then indemnity, then parametric",
      "B": "indemnity, then industry loss, then parametric",
      "C": "indemnity, then parametric, then industry loss",
      "D": "parametric, then industry loss, then indemnity"
    },
    "answer": "B",
    "explanation": "Indemnity triggers match actual losses, so basis risk is low. Industry-loss triggers depend on a market total, and parametric triggers depend on a physical measure, so mismatch is greatest.",
    "id": 777
  },
  {
    "domain": "insurance_linked",
    "question": "Why do investors prefer parametric or index triggers to indemnity triggers in terms of moral hazard?",
    "options": {
      "A": "Index triggers are audited by regulators, which prevents claims disputes",
      "B": "The sponsor has little incentive to underwrite risk well under a parametric trigger",
      "C": "Indemnity triggers cannot be modeled, so investors rely on the sponsor",
      "D": "The sponsor cannot influence an objective measure, but can affect its own claims"
    },
    "answer": "D",
    "explanation": "Indemnity triggers depend on the sponsor's underwriting and claims, which creates moral hazard and information asymmetry. An objective index is outside the sponsor's control.",
    "id": 778
  },
  {
    "domain": "insurance_linked",
    "question": "A $50 million cat bond covers a layer that attaches at $100 million and exhausts at $300 million of qualifying losses. The event produces $175 million of loss. What principal loss do investors suffer?",
    "options": {
      "A": "$18.75 million",
      "B": "$12.5 million",
      "C": "$29.2 million",
      "D": "$43.75 million"
    },
    "answer": "A",
    "explanation": "The layer is $200 million wide, and the loss within it is 75 million, or 37.5% of the layer, so investors lose 37.5% of 50 million, which is $18.75 million. The other figures use the wrong layer width or the total loss.",
    "id": 779
  },
  {
    "domain": "insurance_linked",
    "question": "A cat bond has a 2.0% probability of any loss and, given a loss, an average principal loss of 60%. What is the expected loss?",
    "options": {
      "A": "2.0%",
      "B": "12.0%",
      "C": "1.2%",
      "D": "3.3%"
    },
    "answer": "C",
    "explanation": "Expected loss equals probability of loss times the average severity: 0.02 x 0.60 is 1.2%. Dividing the probabilities gives 3.3%, and the other figures use a single input or the wrong scale.",
    "id": 780
  },
  {
    "domain": "insurance_linked",
    "question": "A cat bond pays a spread of 5.4% and has an expected loss of 1.2%. What is the multiple of spread to expected loss?",
    "options": {
      "A": "6.5x",
      "B": "4.5x",
      "C": "0.22x",
      "D": "4.2x"
    },
    "answer": "B",
    "explanation": "The multiple is 5.4 divided by 1.2, or 4.5x. A multiple below one would mean the spread does not cover expected loss, and 0.22x inverts the ratio.",
    "id": 781
  },
  {
    "domain": "insurance_linked",
    "question": "An event has a 1-in-50-year return period. What is the probability of at least one such event in 10 years, assuming independence?",
    "options": {
      "A": "20.0%",
      "B": "2.0%",
      "C": "81.7%",
      "D": "18.3%"
    },
    "answer": "D",
    "explanation": "The annual probability is 2%, so the chance of no event in 10 years is 0.98^10, or 81.7%, and the chance of at least one is 18.3%. Multiplying by 10 gives 20.0%, which ignores overlap.",
    "id": 782
  },
  {
    "domain": "insurance_linked",
    "question": "Why do catastrophe bond returns have a low correlation with stocks and bonds?",
    "options": {
      "A": "Losses depend on natural events such as storms and quakes, unrelated to market cycles",
      "B": "Cat bond coupons are paid in a currency that has low correlation with equities",
      "C": "Cat bond prices are set by insurance regulators, which removes market influence on them",
      "D": "Investors hedge stock market risk through the special purpose vehicle"
    },
    "answer": "A",
    "explanation": "The main risk driver is natural catastrophe occurrence, which is unrelated to economic conditions, so ILS offer diversification, though a very large event can strain insurers and credit markets.",
    "id": 783
  },
  {
    "domain": "insurance_linked",
    "question": "How does collateralized reinsurance differ from a 144A catastrophe bond?",
    "options": {
      "A": "It is a public security that trades and settles daily on a large exchange",
      "B": "It is unfunded and backed by the investor's own credit rating and balance sheet",
      "C": "It is a bond that pays a fixed coupon unrelated to losses",
      "D": "It is a private contract funded by the investor and not usually tradable"
    },
    "answer": "D",
    "explanation": "Collateralized reinsurance is a bilateral deal with collateral posted, so it is less liquid but more flexible in terms and tenor than a cat bond.",
    "id": 784
  },
  {
    "domain": "insurance_linked",
    "question": "What is trapped collateral in collateralized reinsurance?",
    "options": {
      "A": "Funds withheld as the fee for the insurance broker",
      "B": "Funds held back after an event while claims are settled, delaying their return",
      "C": "Funds that the sponsor uses as working capital during the contract term",
      "D": "Funds held in escrow for the sponsor's equity investors"
    },
    "answer": "B",
    "explanation": "After a loss event, the reinsurer may retain collateral until claims are developed and closed, so investors cannot redeploy the cash and may see losses revised later.",
    "id": 785
  },
  {
    "domain": "insurance_linked",
    "question": "What is a reinsurance sidecar?",
    "options": {
      "A": "A government-run fund that pays reinsurers after major natural disasters in the home market",
      "B": "A bank loan to the reinsurer, secured by its real estate holdings",
      "C": "A special purpose vehicle where investors share a reinsurer's portfolio risk for a set term",
      "D": "A public stock issued by reinsurers on an exchange to raise permanent capital"
    },
    "answer": "C",
    "explanation": "Sidecars let investors take proportional participation in a block of reinsurance business, giving the reinsurer extra capacity and the investor direct access to underwriting results.",
    "id": 786
  },
  {
    "domain": "insurance_linked",
    "question": "An industry loss warranty (ILW) pays",
    "options": {
      "A": "when both the buyer's loss and an industry loss threshold are reached",
      "B": "when a physical measure, such as wind speed, is met",
      "C": "when the buyer suffers a loss, whatever the industry total",
      "D": "when the industry loss falls below a lower threshold"
    },
    "answer": "A",
    "explanation": "An ILW combines the buyer's own loss with an industry-loss trigger, which gives the buyer low-cost protection and sets limits on basis risk for the seller.",
    "id": 787
  },
  {
    "domain": "insurance_linked",
    "question": "After a major catastrophe causes large insured losses, what usually happens in the reinsurance market?",
    "options": {
      "A": "Coverage becomes cheaper because modelers lower the expected loss",
      "B": "Prices and terms harden as capacity falls and demand for cover rises",
      "C": "Prices fall as reinsurers receive premiums from many buyers",
      "D": "Prices stay flat because contracts are set annually by regulators"
    },
    "answer": "B",
    "explanation": "Big losses reduce capital and raise risk awareness, which pushes reinsurance rates and ILS spreads up, a hard market that tends to attract new capital.",
    "id": 788
  },
  {
    "domain": "insurance_linked",
    "question": "What is the usual effect of a long period without large catastrophes on reinsurance pricing?",
    "options": {
      "A": "A soft market, with more capital and lower spreads",
      "B": "Higher trigger levels set by regulators",
      "C": "A hard market, with less capital and higher spreads",
      "D": "Little change since pricing follows interest rates"
    },
    "answer": "A",
    "explanation": "Absence of losses builds capital and attracts new investors, so competition lowers pricing, which is the soft part of the underwriting cycle.",
    "id": 789
  },
  {
    "domain": "insurance_linked",
    "question": "What is the difference between an occurrence trigger and an aggregate trigger?",
    "options": {
      "A": "An occurrence trigger applies to life risks, while an aggregate trigger applies to property risks",
      "B": "An occurrence trigger responds to a single event, while an aggregate trigger accumulates losses over the period",
      "C": "An occurrence trigger needs a physical measure, while an aggregate trigger needs a sponsor's claims",
      "D": "An occurrence trigger accumulates losses over the period, while an aggregate trigger responds to a single event"
    },
    "answer": "B",
    "explanation": "Aggregate structures add up losses from several events during a year, so they respond to frequency as well as severity, while occurrence covers are triggered by one large event.",
    "id": 790
  },
  {
    "domain": "insurance_linked",
    "question": "An investor holds a cat bond paying a collateral yield of 3% plus a spread of 5%. A trigger event causes a 20% loss of principal during the year, and the full coupon was received. What is the approximate return?",
    "options": {
      "A": "-12.0%",
      "B": "-28.0%",
      "C": "8.0%",
      "D": "-20.0%"
    },
    "answer": "A",
    "explanation": "The return is the 8% coupon minus the 20% loss of principal, or -12.0%. Leaving out the loss gives 8.0%, leaving out the coupon gives -20.0%, and subtracting the coupon gives -28.0%.",
    "id": 791
  },
  {
    "domain": "insurance_linked",
    "question": "Which combination of regions and perils is generally viewed as the peak risk in the global cat bond market?",
    "options": {
      "A": "Tornado in Australia, drought in Canada and flood in Brazil",
      "B": "Wildfire in Europe, hail in Japan and heat waves in the US",
      "C": "US hurricane, US and California earthquake, and European windstorm",
      "D": "Volcanic eruption in Iceland, tsunami in Chile and blizzard in Russia"
    },
    "answer": "C",
    "explanation": "Peak perils are the exposures that drive the largest insured losses and the largest share of reinsurance and cat bond issuance. They set the price of risk for the market.",
    "id": 792
  },
  {
    "domain": "insurance_linked",
    "question": "In a modeled loss trigger, how is the payout determined?",
    "options": {
      "A": "A government agency announces an official loss figure",
      "B": "A catastrophe model applies event parameters to exposure data to estimate loss",
      "C": "The sponsor reports its claims in full after the event ends",
      "D": "The investor audits the sponsor's actual claims file after the event"
    },
    "answer": "B",
    "explanation": "The modeled trigger uses a model and the sponsor's exposure data to estimate losses from the event parameters, which gives quicker settlement than claims, with basis risk from model error.",
    "id": 793
  },
  {
    "domain": "insurance_linked",
    "question": "Why can rule 144A cat bonds be traded in secondary markets?",
    "options": {
      "A": "They are backed by the sponsor, so little investor analysis is needed",
      "B": "They are held by the sponsor's regulators, who set the price",
      "C": "They are issued to qualified institutional buyers, who can resell to similar buyers",
      "D": "They are registered with the exchange as common stock"
    },
    "answer": "C",
    "explanation": "Rule 144A allows resale among qualified institutional buyers, which creates a secondary market, but liquidity can fall sharply after events.",
    "id": 794
  },
  {
    "domain": "insurance_linked",
    "question": "Why might an insurer prefer a multi-year cat bond to an annual reinsurance treaty?",
    "options": {
      "A": "It transfers the claims-handling costs to the investor",
      "B": "It offers a larger premium rebate if the year is event-free during the term",
      "C": "It lets the insurer vary the terms each year without notice",
      "D": "It locks in capacity and price for years, and collateral removes credit risk"
    },
    "answer": "D",
    "explanation": "Multi-year terms give price certainty and remove annual renewal risk, while full collateralization avoids counterparty risk that exists with unfunded reinsurance.",
    "id": 795
  },
  {
    "domain": "insurance_linked",
    "question": "What does an extreme mortality bond transfer to investors?",
    "options": {
      "A": "The risk of lower rents on insured commercial properties",
      "B": "The risk of falling interest rates on annuity reserves",
      "C": "The risk of people living longer than the insurer assumed",
      "D": "The risk of a sharp rise in mortality, such as in a pandemic"
    },
    "answer": "D",
    "explanation": "Extreme mortality bonds lose principal when a mortality index exceeds a threshold, which links investor losses to events like pandemics rather than to natural catastrophes.",
    "id": 796
  },
  {
    "domain": "insurance_linked",
    "question": "A pension fund pays fixed payments to a counterparty and receives payments tied to the actual survival of its retirees. This is a",
    "options": {
      "A": "longevity swap",
      "B": "credit default swap",
      "C": "catastrophe swap",
      "D": "interest rate swap"
    },
    "answer": "A",
    "explanation": "A longevity swap transfers the risk that retirees live longer than expected, since the fund receives larger payments when survival rates are higher.",
    "id": 797
  },
  {
    "domain": "insurance_linked",
    "question": "The probability of attachment of a layer is 3.0% and the probability of exhaustion is 1.0%. If losses are spread roughly evenly within the layer, what is the approximate expected loss of the layer?",
    "options": {
      "A": "1.0%",
      "B": "4.0%",
      "C": "2.0%",
      "D": "3.0%"
    },
    "answer": "C",
    "explanation": "With losses spread evenly, the layer's expected loss is close to the average of the attachment and exhaustion probabilities: (3.0 + 1.0) divided by 2 is 2.0%. The end points are not the expected loss.",
    "id": 798
  },
  {
    "domain": "insurance_linked",
    "question": "A $100 million cat bond pays an 8% annual coupon. After an event, 25% of principal is lost, and the coupon is paid on the remaining principal. What is the annual coupon after the loss?",
    "options": {
      "A": "$8.0 million",
      "B": "$6.0 million",
      "C": "$2.0 million",
      "D": "$7.0 million"
    },
    "answer": "B",
    "explanation": "Remaining principal is $75 million and 8% of that is $6.0 million. The original coupon of $8.0 million applies only to the full principal, and $2.0 million is the amount lost.",
    "id": 799
  },
  {
    "domain": "insurance_linked",
    "question": "A catastrophe event has a 1-in-250-year return period. What is its annual probability of occurrence?",
    "options": {
      "A": "4.0%",
      "B": "0.25%",
      "C": "2.5%",
      "D": "0.4%"
    },
    "answer": "D",
    "explanation": "The annual probability is 1 divided by 250, or 0.4%. A return period is an average interval, and it does not mean the event happens on a schedule.",
    "id": 800
  },
  {
    "domain": "private_credit",
    "question": "A direct lender funds a 3-year floating-rate loan at SOFR + 550 basis points with an original issue discount of 2 points. SOFR is 4.00%. Ignoring compounding, what is the approximate annual all-in yield, spreading the discount evenly over three years?",
    "options": {
      "A": "10.17%",
      "B": "9.50%",
      "C": "9.83%",
      "D": "11.50%"
    },
    "answer": "A",
    "explanation": "The coupon is 4.00% + 5.50% = 9.50%, and a 2-point discount over three years adds about 0.67% per year, giving 10.17%. Ignoring the discount gives 9.50%, adding the full 2 points to one year gives 11.50%, and 9.83% spreads the discount over six years.",
    "id": 801
  },
  {
    "domain": "private_credit",
    "question": "A unitranche facility totals 6.0x EBITDA, split into a 3.0x first-out tranche at SOFR + 400 and a 3.0x last-out tranche at SOFR + 900. What is the blended spread over SOFR to the borrower?",
    "options": {
      "A": "400 basis points",
      "B": "900 basis points",
      "C": "500 basis points",
      "D": "650 basis points"
    },
    "answer": "D",
    "explanation": "The blended spread is weighted by size: (3 x 400 + 3 x 900) / 6 = 650 basis points. The borrower sees a single rate, while lenders divide it by seniority through an agreement among lenders.",
    "id": 802
  },
  {
    "domain": "private_credit",
    "question": "A mezzanine loan of 10 million carries a 12% payment-in-kind (PIK) coupon compounded annually, with all interest added to principal and no cash interest paid. What is the balance due after three years?",
    "options": {
      "A": "13.60 million",
      "B": "14.05 million",
      "C": "12.00 million",
      "D": "13.00 million"
    },
    "answer": "B",
    "explanation": "PIK interest compounds, so 10 million x 1.12^3 = 14.05 million. Simple interest would give 13.60 million, and 13.00 million reflects simple interest at 10%.",
    "id": 803
  },
  {
    "domain": "private_credit",
    "question": "A distressed debt fund buys a defaulted loan at 60 cents on the dollar. After one year the loan is restructured and the fund receives value worth 85 cents on the dollar with no interim cash flows. What is the one-year return?",
    "options": {
      "A": "41.7%",
      "B": "85.0%",
      "C": "25.0%",
      "D": "29.4%"
    },
    "answer": "A",
    "explanation": "Return is 85 / 60 - 1 = 41.7%. The 25-point difference is a price gain on par but not a percentage of cost, and 85.0% simply restates the exit price.",
    "id": 804
  },
  {
    "domain": "private_credit",
    "question": "What is the main objective of a loan-to-own strategy in distressed debt?",
    "options": {
      "A": "Lend to healthy companies at fixed rates and hold the loans until they mature",
      "B": "Hold senior notes to maturity to collect the coupon and principal",
      "C": "Buy discounted debt with the aim of converting it into equity ownership",
      "D": "Buy equity at a discount and later sell it back to creditors for cash proceeds"
    },
    "answer": "C",
    "explanation": "Loan-to-own investors acquire the class likely to convert to equity in restructuring, so they can control the reorganized business. Buying healthy loans for coupons is a different strategy.",
    "id": 805
  },
  {
    "domain": "private_credit",
    "question": "In a corporate reorganization, what is the fulcrum security?",
    "options": {
      "A": "The DIP financing that ranks above all other debt before bankruptcy",
      "B": "The secured class that is paid in full at par before any junior class is paid",
      "C": "The most junior equity class, which is paid cash first in a reorganization",
      "D": "The most senior class not repaid in full, expected to receive the new equity"
    },
    "answer": "D",
    "explanation": "The fulcrum security sits at the breakpoint of enterprise value, partly impaired, and its holders typically gain control of the reorganized company. Claims above it are paid in full.",
    "id": 806
  },
  {
    "domain": "private_credit",
    "question": "A venture lender makes a 10 million term loan with warrant coverage of 8%, exercisable at 2.00 per share. At exit the shares are worth 3.50. How many shares do the warrants cover, and what is the intrinsic value at exit?",
    "options": {
      "A": "400,000 shares worth 600,000",
      "B": "200,000 shares worth 300,000",
      "C": "400,000 shares worth 1,400,000",
      "D": "800,000 shares worth 1,200,000"
    },
    "answer": "A",
    "explanation": "Warrant coverage of 8% on 10 million equals 800,000 of exercise value, which at a 2.00 strike covers 400,000 shares. Each is in the money by 1.50, so the intrinsic value is 600,000.",
    "id": 807
  },
  {
    "domain": "private_credit",
    "question": "To avoid corporate-level income tax, a business development company (BDC) elects regulated investment company treatment. What is the minimum share of its taxable income that it must distribute to shareholders each year?",
    "options": {
      "A": "100%",
      "B": "50%",
      "C": "70%",
      "D": "90%"
    },
    "answer": "D",
    "explanation": "A BDC electing RIC status must distribute at least 90% of its investment company taxable income. The 70% figure is the quota for qualifying assets, which is a separate test.",
    "id": 808
  },
  {
    "domain": "private_credit",
    "question": "Under the Small Business Credit Availability Act of 2018, a BDC with sufficient shareholder or board approval may operate with asset coverage of at least 150%. What is the corresponding maximum debt-to-equity ratio?",
    "options": {
      "A": "1.5 to 1",
      "B": "1.0 to 1",
      "C": "2.0 to 1",
      "D": "3.0 to 1"
    },
    "answer": "C",
    "explanation": "Asset coverage of 150% means assets are 1.5 times debt, so equity is 0.5 per unit of debt, giving a debt-to-equity ratio of 2 to 1. The earlier 200% requirement implied a ratio of 1 to 1.",
    "id": 809
  },
  {
    "domain": "private_credit",
    "question": "A BDC charges a quarterly incentive fee of 20% on pre-incentive-fee net investment income (NII) above a hurdle of 1.50% of NAV, with a full catch-up. Pre-incentive-fee NII is 1.70% of NAV for the quarter. What is the incentive fee as a percentage of NAV?",
    "options": {
      "A": "0.34%",
      "B": "0.30%",
      "C": "0.20%",
      "D": "0.04%"
    },
    "answer": "C",
    "explanation": "With a full catch-up, the manager receives 100% of the excess over the hurdle until it holds 20% of total NII. Here the excess is 0.20%, which is below the 0.375% catch-up zone, so the fee is 0.20%. A straight 20% of the excess would give 0.04%, and 20% of total NII would give 0.34%.",
    "id": 810
  },
  {
    "domain": "private_credit",
    "question": "A BDC has a 1.50% quarterly hurdle, a 20% incentive fee and a 100% catch-up. Quarterly pre-incentive-fee NII is 2.25% of NAV. What is the incentive fee as a percentage of NAV?",
    "options": {
      "A": "0.75%",
      "B": "0.15%",
      "C": "0.30%",
      "D": "0.45%"
    },
    "answer": "D",
    "explanation": "The catch-up zone ends where the manager has 20% of total NII, at 1.50% / 0.80 = 1.875%. NII of 2.25% is above that, so the fee is 20% x 2.25% = 0.45%. Taking 20% of the excess over the hurdle gives 0.15%.",
    "id": 811
  },
  {
    "domain": "private_credit",
    "question": "A floating-rate loan pays SOFR + 600 basis points with a SOFR floor of 1.00%. If SOFR is 0.30%, what is the coupon rate?",
    "options": {
      "A": "6.00%",
      "B": "6.30%",
      "C": "7.60%",
      "D": "7.00%"
    },
    "answer": "D",
    "explanation": "The floor sets the reference rate at 1.00% when SOFR is lower, so the coupon is 1.00% + 6.00% = 7.00%. Using the market SOFR gives 6.30%, and ignoring SOFR entirely gives only the spread.",
    "id": 812
  },
  {
    "domain": "private_credit",
    "question": "A private credit fund holds loans yielding 10.5%. A comparable liquid leveraged loan index yields 8.0%, of which 0.8% is expected loss in both pools. What is the implied excess yield that compensates for illiquidity and complexity?",
    "options": {
      "A": "2.5%",
      "B": "0.8%",
      "C": "1.7%",
      "D": "3.3%"
    },
    "answer": "A",
    "explanation": "Because expected loss is the same in both pools, the extra yield is the gap 10.5% - 8.0% = 2.5%. Subtracting loss from one side only gives 1.7% or 3.3%, and 0.8% is the loss itself.",
    "id": 813
  },
  {
    "domain": "private_credit",
    "question": "A unitranche borrower has EBITDA of 40 million and debt of 220 million, and the loan has a maximum total leverage covenant of 5.5x. What is the current leverage and covenant status?",
    "options": {
      "A": "6.0x, in breach of the covenant",
      "B": "5.5x, in breach of the covenant",
      "C": "4.0x, comfortably in compliance",
      "D": "5.5x, at the limit"
    },
    "answer": "D",
    "explanation": "Leverage is 220 / 40 = 5.5x, equal to the maximum, so the borrower is at the limit with no headroom. Equity cure rights often exist to resolve breaches at this point.",
    "id": 814
  },
  {
    "domain": "private_credit",
    "question": "A borrower earns EBITDA of 30 million, spends 4 million on capital expenditures and pays 3 million in taxes. Annual fixed charges are 15 million (interest plus scheduled principal). What is the fixed charge coverage ratio, defined as (EBITDA - capex - taxes) / fixed charges?",
    "options": {
      "A": "2.00x",
      "B": "0.66x",
      "C": "1.73x",
      "D": "1.53x"
    },
    "answer": "D",
    "explanation": "Cash available is 30 - 4 - 3 = 23 million, and 23 / 15 = 1.53x. Using EBITDA only gives 2.00x, subtracting only capex gives 1.73x, and the inverse ratio is 0.66x.",
    "id": 815
  },
  {
    "domain": "private_credit",
    "question": "Which feature most distinguishes private direct lending from broadly syndicated leveraged loans?",
    "options": {
      "A": "Direct loans are unsecured and carry no covenants",
      "B": "Direct loans are sold to hundreds of investors by a bank syndicate",
      "C": "Direct lenders negotiate terms bilaterally and often hold to maturity",
      "D": "Direct loans trade on exchanges with daily price discovery"
    },
    "answer": "C",
    "explanation": "Private direct lending uses a small group of lenders, tailored documentation and buy-and-hold positioning, so liquidity is low. Broadly syndicated loans are widely distributed and traded.",
    "id": 816
  },
  {
    "domain": "private_credit",
    "question": "Why do mezzanine lenders often receive warrants or equity kickers in addition to interest?",
    "options": {
      "A": "Warrants replace the contractual interest payments that the borrower would otherwise owe",
      "B": "The equity stake lets lenders skip intercreditor agreements",
      "C": "The loan is subordinated, and the equity upside compensates for higher loss risk",
      "D": "Warrants secure repayment of principal at maturity through a claim on assets"
    },
    "answer": "C",
    "explanation": "Mezzanine sits between senior debt and equity, so lenders accept subordination and seek a higher total return through coupons plus an equity component. Warrants do not guarantee repayment or replace interest.",
    "id": 817
  },
  {
    "domain": "private_credit",
    "question": "In an agreement among lenders for a unitranche facility, what does the first-out lender typically receive?",
    "options": {
      "A": "An equity stake in the borrower in exchange for a lower spread",
      "B": "A higher spread and the right to be repaid after other lenders",
      "C": "Priority in the payment waterfall after enforcement in exchange for a lower spread",
      "D": "An equal share of recoveries with the last-out lender after enforcement"
    },
    "answer": "C",
    "explanation": "The first-out lender is repaid first after an acceleration and takes a lower yield; the last-out lender is paid after and earns more. The borrower still sees a single blended rate.",
    "id": 818
  },
  {
    "domain": "private_credit",
    "question": "Why is venture debt typically viewed as less dilutive than an equity round for a growth-stage company?",
    "options": {
      "A": "It converts into common stock at a fixed price at maturity",
      "B": "It funds the company with modest warrant coverage, not many new shares",
      "C": "It gives lenders the right to appoint most board members",
      "D": "It carries no obligation to repay principal or interest"
    },
    "answer": "B",
    "explanation": "The lender gets repayment plus a small equity kicker, so founders and existing holders retain more ownership. The loan still carries interest and principal obligations.",
    "id": 819
  },
  {
    "domain": "private_credit",
    "question": "A venture lender uses a minimum cash balance covenant of 6 months of burn. The company burns 2.5 million per month. What is the minimum cash balance required?",
    "options": {
      "A": "6 million",
      "B": "30 million",
      "C": "2.5 million",
      "D": "15 million"
    },
    "answer": "D",
    "explanation": "Six months of burn is 6 x 2.5 = 15 million. The one-month figure is 2.5 million, and 30 million would apply a 12-month period.",
    "id": 820
  },
  {
    "domain": "private_credit",
    "question": "A BDC has net assets of 400 million and 20 million shares outstanding. It issues 2 million new shares at 22.00 per share. Before the issue, its NAV per share was 20.00. What is the NAV per share after the issue?",
    "options": {
      "A": "21.00",
      "B": "20.18",
      "C": "19.50",
      "D": "22.00"
    },
    "answer": "B",
    "explanation": "Net assets become 400 + 44 = 444 million across 22 million shares, which is 20.18 per share. Issuing above NAV increases NAV per share for existing holders, but not up to the issue price.",
    "id": 821
  },
  {
    "domain": "private_credit",
    "question": "A private credit manager places a loan on non-accrual status. What is the usual accounting effect?",
    "options": {
      "A": "Interest keeps accruing at the same rate with a lower valuation",
      "B": "Interest income stops being recognized until cash is received or accrual resumes",
      "C": "The loan is removed from the balance sheet at once and carried at zero value",
      "D": "Unpaid interest is added to the principal balance and recognized in income at the stated rate"
    },
    "answer": "B",
    "explanation": "Non-accrual status prevents income recognition where collection is doubtful, so reported yield falls. The loan stays on the books at fair value, adjusted for expected loss.",
    "id": 822
  },
  {
    "domain": "private_credit",
    "question": "What is a main structural trade-off of an evergreen (open-ended) private credit vehicle compared with a closed-end drawdown fund?",
    "options": {
      "A": "It calls committed capital in lumps over the life of the fund",
      "B": "It has a fixed ten-year life with no redemptions during the whole term",
      "C": "It holds fixed-rate loans because of the redemption cycle of the vehicle",
      "D": "It offers liquidity but redemptions are met from illiquid assets"
    },
    "answer": "D",
    "explanation": "Open-ended vehicles give investors a way in and out, but redemptions can pressure a portfolio of loans that cannot be sold quickly, so gates are common. Drawdown funds work the opposite way.",
    "id": 823
  },
  {
    "domain": "private_credit",
    "question": "A private credit fund charges a 1.25% management fee on invested capital and has 800 million of committed capital, of which 500 million is invested. What is the annual management fee?",
    "options": {
      "A": "10.00 million",
      "B": "6.25 million",
      "C": "8.00 million",
      "D": "4.00 million"
    },
    "answer": "B",
    "explanation": "The fee on invested capital is 1.25% x 500 million = 6.25 million. Applying it to commitments gives 10.00 million, a common difference between fee bases.",
    "id": 824
  },
  {
    "domain": "private_credit",
    "question": "A direct lending fund earns a gross portfolio return of 10.0%, charges a 1.25% management fee, and has other expenses of 0.35%. There is no incentive fee in this scenario. What is the approximate net return?",
    "options": {
      "A": "8.40%",
      "B": "8.75%",
      "C": "8.65%",
      "D": "9.75%"
    },
    "answer": "A",
    "explanation": "Net return is 10.00% - 1.25% - 0.35% = 8.40%. Subtracting only the management fee gives 8.75%, and leaving out the expenses gives 8.65%.",
    "id": 825
  },
  {
    "domain": "private_credit",
    "question": "Which statement about first-lien senior secured loans in private credit is most accurate?",
    "options": {
      "A": "They rank below second-lien loans in the collateral waterfall",
      "B": "They recover less than subordinated notes of the same issuer",
      "C": "They have first claim on collateral and usually recover more",
      "D": "They carry the lowest rate risk because they pay fixed coupons"
    },
    "answer": "C",
    "explanation": "First-lien lenders have the first claim on pledged assets, which supports higher recovery. Most such loans are floating-rate, so rate exposure shows up in coupon variation rather than price.",
    "id": 826
  },
  {
    "domain": "private_credit",
    "question": "Compared with first-lien debt, second-lien loans generally offer:",
    "options": {
      "A": "The same spreads and recovery as first-lien debt but with a longer maturity",
      "B": "Higher recovery because of tighter covenants and shorter maturities",
      "C": "Higher spreads for a junior claim and lower expected recovery",
      "D": "Lower spreads for a senior claim on the collateral and higher expected recovery"
    },
    "answer": "C",
    "explanation": "Second-lien holders are repaid only after first-lien lenders are paid in full, so they require higher yield for higher loss severity.",
    "id": 827
  },
  {
    "domain": "private_credit",
    "question": "A borrower has EBITDA of 50 million and annual cash interest expense of 20 million. What is the interest coverage ratio, and how does it compare with a 2.0x minimum covenant?",
    "options": {
      "A": "2.5x, which meets the covenant",
      "B": "0.4x, which breaches the covenant",
      "C": "2.5x, which breaches the covenant",
      "D": "1.5x, which meets the covenant"
    },
    "answer": "A",
    "explanation": "Coverage is 50 / 20 = 2.5x, above the 2.0x minimum, so the covenant is met. The ratio 0.4x inverts numerator and denominator.",
    "id": 828
  },
  {
    "domain": "private_credit",
    "question": "What does an equity cure provision allow a sponsor to do when a financial maintenance covenant is breached?",
    "options": {
      "A": "Add equity that counts toward EBITDA or cuts debt, curing the breach",
      "B": "Convert the senior debt into preferred equity in the borrower",
      "C": "Waive the covenant for the loan's life without lender consent",
      "D": "Reset the covenant ratios to levels the borrower proposes"
    },
    "answer": "A",
    "explanation": "Equity cures give sponsors a limited way to remedy a breach by contributing cash, usually capped in number and amount so that lenders retain protection.",
    "id": 829
  },
  {
    "domain": "private_credit",
    "question": "A direct lending portfolio of floating-rate loans of 500 million has a weighted average spread of 600 basis points over SOFR. If SOFR rises by 100 basis points and credit conditions are unchanged, what is the approximate change in annual gross interest income?",
    "options": {
      "A": "Increase of 5.0 million",
      "B": "No change because spreads are fixed",
      "C": "Increase of 30.0 million",
      "D": "Decrease of 5.0 million"
    },
    "answer": "A",
    "explanation": "A one-point rise in the reference rate lifts income on 500 million by 1% x 500 = 5.0 million, since the spread stays the same. The spread itself is not what rises.",
    "id": 830
  },
  {
    "domain": "private_credit",
    "question": "A distressed credit manager says a typical position has a long holding period before value is realized. What risk does this create for investors?",
    "options": {
      "A": "Capital is tied up for a long time and cash flow timing is uncertain",
      "B": "Management fees are suspended until the first exit takes place",
      "C": "The investments become liquid after the filing date",
      "D": "Interest rate risk disappears because distressed assets are held at par until exit"
    },
    "answer": "A",
    "explanation": "Restructuring outcomes depend on court and negotiation timelines, so the realization date is uncertain and capital may be locked for years.",
    "id": 831
  },
  {
    "domain": "private_credit",
    "question": "In a Chapter 11 case, debtor-in-possession (DIP) financing generally:",
    "options": {
      "A": "It gets priority over unsecured claims and often over existing liens",
      "B": "It converts into equity when the debtor emerges",
      "C": "It ranks below all pre-petition debt in the recovery waterfall of the reorganized company",
      "D": "It is provided by the government to protect jobs at the debtor company"
    },
    "answer": "A",
    "explanation": "DIP loans are granted super-priority status by the court so lenders will fund operations during bankruptcy, which makes them low-risk relative to pre-petition debt.",
    "id": 832
  },
  {
    "domain": "private_credit",
    "question": "A BDC invests in a mix of assets. To keep BDC status, what share of total assets must generally be invested in qualifying assets such as private U.S. operating companies?",
    "options": {
      "A": "At least 30%",
      "B": "At least 70%",
      "C": "At least 50%",
      "D": "At least 90%"
    },
    "answer": "B",
    "explanation": "The Investment Company Act requires BDCs to hold at least 70% of assets in qualifying assets. The 90% figure refers to the income distribution requirement under RIC tax rules.",
    "id": 833
  },
  {
    "domain": "private_credit",
    "question": "A lender compares a fixed-rate 5-year private loan at 9.0% with a floating-rate loan at SOFR + 500 basis points. SOFR is 4.0% now but is expected to fall to 2.5% over two years. Which statement is correct?",
    "options": {
      "A": "The floating loan earns more if SOFR falls because lenders widen spreads with rate cuts",
      "B": "Both loans have identical sensitivity to changes in SOFR over the term",
      "C": "The fixed loan earns less today but benefits if SOFR rises later",
      "D": "The floating loan earns less if SOFR falls, so the fixed loan protects better"
    },
    "answer": "D",
    "explanation": "Today both pay 9.0%, but the floating loan resets with SOFR, so income falls as SOFR declines. The fixed loan is insulated from that change, with price risk instead.",
    "id": 834
  },
  {
    "domain": "private_credit",
    "question": "Direct lending spreads across the market have compressed from 650 to 500 basis points because many funds compete for deals. What is the likely effect on a lender holding existing loans at 650 basis points?",
    "options": {
      "A": "Borrowers pay a higher default premium on all legacy loans",
      "B": "Borrowers may refinance or reprice, cutting the lender's yield",
      "C": "The lender gains because loan prices fall with spreads",
      "D": "Legacy loans reset to the new lower spread without any refinancing"
    },
    "answer": "B",
    "explanation": "Competition pushes borrowers to refinance or negotiate lower spreads, so the lender risks a yield drop on repayment and reinvests at lower margin.",
    "id": 835
  },
  {
    "domain": "private_credit",
    "question": "A lender funds a loan at 97 (an original issue discount of 3 points) with a coupon of 9% on par and a 4-year expected life with repayment at 100. Ignoring compounding, what is the approximate annual yield contribution of the discount?",
    "options": {
      "A": "About 0.25% per year",
      "B": "About 0.75% per year",
      "C": "About 1.50% per year",
      "D": "About 3.00% per year"
    },
    "answer": "B",
    "explanation": "The 3-point discount spread over four years adds about 0.75 per year, which raises the yield above the 9% coupon. Counting it all in one year gives 3.00% and the other values apply the wrong period.",
    "id": 836
  },
  {
    "domain": "private_credit",
    "question": "A private lender expects default on 4% of its loan book annually, with 70% recovery. What is the annual expected credit loss rate?",
    "options": {
      "A": "2.8%",
      "B": "1.2%",
      "C": "4.0%",
      "D": "0.4%"
    },
    "answer": "B",
    "explanation": "Loss rate is PD x (1 - recovery) = 4% x 30% = 1.2%. Using recovery as the loss rate gives 2.8%, and the other values ignore one input.",
    "id": 837
  },
  {
    "domain": "private_credit",
    "question": "A direct lending portfolio yields 11.0% gross, expects a credit loss rate of 1.2% per year, and bears fees and expenses of 1.6% per year. What is the approximate expected net return?",
    "options": {
      "A": "9.8%",
      "B": "8.2%",
      "C": "12.2%",
      "D": "9.4%"
    },
    "answer": "B",
    "explanation": "Net return is 11.0% - 1.2% - 1.6% = 8.2%. Leaving out the fees gives 9.8%, leaving out losses gives 9.4%, and adding losses gives 12.2%.",
    "id": 838
  },
  {
    "domain": "private_credit",
    "question": "How does asset-based lending differ from cash-flow lending?",
    "options": {
      "A": "Asset-based loans use credit ratings and ignore the value of the collateral",
      "B": "Asset-based loans are unsecured while cash-flow loans are secured on the borrower's assets",
      "C": "Asset-based loans are sized on collateral value, cash-flow loans on earnings",
      "D": "Asset-based loans are offered to investment grade firms with strong ratings"
    },
    "answer": "C",
    "explanation": "Borrowing bases for asset-based loans track eligible collateral, which lowers dependence on earnings. Cash-flow loans depend on EBITDA and leverage multiples.",
    "id": 839
  },
  {
    "domain": "private_credit",
    "question": "A PIK toggle note allows the issuer to pay interest in cash or in additional notes. When is the issuer most likely to elect PIK?",
    "options": {
      "A": "When interest rates have fallen sharply",
      "B": "When the company has excess cash and wants to reduce principal",
      "C": "When liquidity is tight and the company wants to preserve cash",
      "D": "When the notes are about to be redeemed at par"
    },
    "answer": "C",
    "explanation": "PIK elections defer cash costs but increase the debt balance, so lenders watch them as a sign of cash stress. Companies with ample cash usually pay in cash.",
    "id": 840
  },
  {
    "domain": "ethics_principles",
    "question": "An analyst on a fund due diligence team is offered an all-expenses-paid trip to a resort by a hedge fund manager whose fund is under review. What is the most appropriate action?",
    "options": {
      "A": "Accept the trip but recuse from the final vote on whether to invest in the fund",
      "B": "Decline the trip, or get written approval from compliance first",
      "C": "Accept the trip if the analyst pays for part of it with personal funds",
      "D": "Accept the trip and disclose it in the final report after the recommendation is made"
    },
    "answer": "B",
    "explanation": "Lavish hospitality from a party whose fund is being evaluated can compromise independence and objectivity, or appear to. Declining, or clearing it in advance, protects both the analyst and the firm. Disclosure after the fact or partial payment does not remove the conflict.",
    "id": 841
  },
  {
    "domain": "ethics_principles",
    "question": "A portfolio manager learns from a friend at a law firm that a listed company will receive a takeover bid next week. The information is not public. What should the manager do?",
    "options": {
      "A": "Wait three days before trading so that the information becomes stale",
      "B": "Refrain from trading or recommending the stock, and tell compliance",
      "C": "Buy the stock for personal accounts, since client accounts could face conflicts",
      "D": "Trade for clients and personal accounts together to keep the treatment equal"
    },
    "answer": "B",
    "explanation": "The tip is likely material and nonpublic. Acting on it, or letting others act on it, breaches the duty to the market and to clients. The right step is to avoid trading and escalate to compliance. Waiting a few days does not make the information public.",
    "id": 842
  },
  {
    "domain": "ethics_principles",
    "question": "An analyst combines public financial statements, channel checks with several store managers, and non-material details from a supplier call to conclude a retailer will miss its estimates. Is trading on this conclusion permitted?",
    "options": {
      "A": "Yes, because pieces that are public or immaterial can form a permissible mosaic",
      "B": "No, because channel checks require written consent from the retailer before they are used",
      "C": "Yes, but after the analyst has informed the whole client list of the conclusion at once",
      "D": "No, because information that is not publicly released is regarded as inside information"
    },
    "answer": "A",
    "explanation": "Under the mosaic theory, an analyst may assemble public data and immaterial nonpublic fragments into a material conclusion. The test is whether any single piece was material nonpublic information, not whether the final view was previously available.",
    "id": 843
  },
  {
    "domain": "ethics_principles",
    "question": "A manager oversees two client accounts and a limited allocation of an oversubscribed co-investment. One account pays a performance fee and the other pays only a flat fee. Which allocation approach best satisfies fair dealing?",
    "options": {
      "A": "Offer the allocation to whichever client is first to respond to the manager's call",
      "B": "Give the allocation to the account that was most recently profitable to reward good timing",
      "C": "Give the full allocation to the account that pays the performance fee to maximize firm revenue",
      "D": "Allocate pro rata according to a written policy applied consistently to all eligible accounts"
    },
    "answer": "D",
    "explanation": "Fair dealing means clients are treated equitably, so allocations should follow a documented policy rather than fee level, recent results, or speed of response. Favoring higher-fee accounts breaches the duty to the other client.",
    "id": 844
  },
  {
    "domain": "ethics_principles",
    "question": "A portfolio manager places a personal order in a stock a few minutes before submitting a large client order in the same stock. The client order is expected to move the price. What is the issue?",
    "options": {
      "A": "The issue is one of timing, because both orders were placed on the same day",
      "B": "This is allowed provided the manager discloses the trade after the client order fills",
      "C": "This is front-running, which breaches the priority of client interests over personal trades",
      "D": "There is no issue if the personal order is small compared with the client order"
    },
    "answer": "C",
    "explanation": "Trading ahead of a client order for personal gain puts the manager's interest first and exploits information about client trading. Client transactions must take priority, and disclosure afterwards does not cure the breach.",
    "id": 845
  },
  {
    "domain": "ethics_principles",
    "question": "When a professional's personal trade, a client's trade, and the employer's own trade in the same security are all pending, which order of priority is consistent with ethical standards?",
    "options": {
      "A": "Whichever transaction is largest first, followed by the others in order of size",
      "B": "Client transactions first, employer transactions second, and personal transactions last",
      "C": "Employer transactions first, client transactions second, and personal transactions last",
      "D": "Personal transactions first, client transactions second, and employer transactions last"
    },
    "answer": "B",
    "explanation": "Clients rely on the professional to put their interests ahead of the firm's and the individual's. Personal trades must not disadvantage clients or the employer.",
    "id": 846
  },
  {
    "domain": "ethics_principles",
    "question": "An adviser recommends that clients invest in a fund managed by the adviser's own firm, which pays the adviser a higher bonus on sales. What must the adviser do?",
    "options": {
      "A": "Disclose the affiliation if a client asks directly about it during a meeting",
      "B": "Disclose the affiliation and the incentive so clients can judge any bias",
      "C": "Avoid disclosure because the recommendation would still be in the clients' best interests",
      "D": "Disclose the affiliation in the annual report after the clients have invested"
    },
    "answer": "B",
    "explanation": "A conflict of interest must be disclosed clearly and in time for the client to consider it. Believing the recommendation is good does not remove the duty to disclose.",
    "id": 847
  },
  {
    "domain": "ethics_principles",
    "question": "A professional receives a fee from a placement agent for introducing prospective investors. Which action is consistent with ethical standards?",
    "options": {
      "A": "Disclose it if the amount exceeds a set percentage of the professional's annual pay",
      "B": "Disclose it to the employer, since the investors have no interest in the fee",
      "C": "Disclose the arrangement to investors and the employer before referring",
      "D": "Keep it private because the fee is paid by the agent and not by the investors"
    },
    "answer": "C",
    "explanation": "Referral compensation can affect the objectivity of advice, so both the investors and the employer should know about it before the referral is made.",
    "id": 848
  },
  {
    "domain": "ethics_principles",
    "question": "A manager uses client brokerage commissions to pay for research that benefits only the manager's own firm, such as a subscription for the firm's office. How should this be viewed?",
    "options": {
      "A": "It is acceptable if clients have not objected to such practices in previous years",
      "B": "Improper, since client commissions should buy services that benefit clients",
      "C": "It is acceptable if the commissions are lower than those of other available brokers",
      "D": "It is acceptable if the manager discloses the subscription in the annual report"
    },
    "answer": "B",
    "explanation": "Client brokerage is client property. Using it for the firm's own overhead benefits the firm at the clients' expense, and low rates or later disclosure do not fix that.",
    "id": 849
  },
  {
    "domain": "ethics_principles",
    "question": "A hedge fund presents performance by showing only the three accounts that performed best out of ten run under the same strategy. What is the problem?",
    "options": {
      "A": "Showing just the best accounts misleads, because the composite leaves out the others",
      "B": "There is no problem because past performance is not a guarantee of future returns",
      "C": "There is no problem if the best accounts are the largest ones managed by the firm",
      "D": "The main issue is that the results should be rounded to the nearest percentage point"
    },
    "answer": "A",
    "explanation": "Performance presentations must be fair, accurate, and complete. Cherry-picking accounts overstates what a typical client received, and a general past performance disclaimer does not cure that.",
    "id": 850
  },
  {
    "domain": "ethics_principles",
    "question": "A manager shows prospective clients a chart of strategy returns that were produced by applying the strategy rules to historical data, not by actual trading. How should this be presented?",
    "options": {
      "A": "As actual results, because the rules were the same as those used in live trading",
      "B": "As simulated results, but without the method since it is proprietary",
      "C": "As actual results, provided they are shown with a footnote in small print",
      "D": "Label them hypothetical or backtested and explain the method and limitations"
    },
    "answer": "D",
    "explanation": "Backtested results are not actual performance and carry known biases such as hindsight and data mining. They must be labeled and their limitations described so clients are not misled.",
    "id": 851
  },
  {
    "domain": "ethics_principles",
    "question": "An analyst recommends a private fund after reading only the manager's marketing presentation and a short phone call. Which standard has the analyst most likely failed?",
    "options": {
      "A": "The duty to have a reasonable basis, from diligent investigation",
      "B": "The duty to give notice to the regulator whenever a recommendation is made",
      "C": "The duty to follow the client's instructions even if they are unsuitable",
      "D": "The duty to keep client information confidential after the relationship ends"
    },
    "answer": "A",
    "explanation": "A recommendation needs a basis built on independent research, including verification of claims. Marketing materials alone are not enough, especially for illiquid investments.",
    "id": 852
  },
  {
    "domain": "ethics_principles",
    "question": "During a meeting, a client says she plans to hide income from tax authorities using an offshore structure the professional is helping to set up. How should confidentiality be treated?",
    "options": {
      "A": "Confidentiality applies in full, so the professional should continue and keep the plan secret",
      "B": "The professional should publicize the plan to the media to warn other investors",
      "C": "Confidentiality does not cover illegal activity, so consult compliance or legal counsel",
      "D": "The professional should ask the client to sign a new confidentiality agreement"
    },
    "answer": "C",
    "explanation": "Client confidentiality has limits: it does not cover information about illegal activity, and the professional may need to report or withdraw after seeking legal and compliance advice. Public disclosure is not an appropriate response.",
    "id": 853
  },
  {
    "domain": "ethics_principles",
    "question": "A professional shares details of a client's holdings with a friend at another firm who is not involved in the client's affairs, to discuss market views. Which duty is breached?",
    "options": {
      "A": "The duty to communicate regularly with clients about portfolio positions held",
      "B": "The duty to hold client securities in separate accounts at an approved custodian",
      "C": "The duty to provide clients with a statement of fees paid each quarter",
      "D": "The duty of confidentiality, unless the client permits disclosure"
    },
    "answer": "D",
    "explanation": "Information about a client's holdings is confidential and may be shared only with consent or for legitimate reasons such as legal requirements. Casual discussion with an outsider is a breach.",
    "id": 854
  },
  {
    "domain": "ethics_principles",
    "question": "A professional works in a country whose securities laws are less strict than the ethical code that applies to the professional. Which standard should be followed?",
    "options": {
      "A": "The local law, because a code does not override the law of the country concerned",
      "B": "Whichever standard is more convenient for the transaction being considered",
      "C": "The stricter standard, which is the ethical code in this case",
      "D": "The code, for activities that take place outside the country of residence"
    },
    "answer": "C",
    "explanation": "When law and code differ, the professional should comply with the stricter of the two. Following a weaker local rule does not meet the code.",
    "id": 855
  },
  {
    "domain": "ethics_principles",
    "question": "A professional is subject to a local law that is stricter than the professional's ethical code on a point of client disclosure. Which rule applies?",
    "options": {
      "A": "The code, unless a regulator explicitly asks the professional to follow the law",
      "B": "The local law, since it is the stricter requirement and must be obeyed",
      "C": "Neither, because they conflict and no action can be taken until they are aligned",
      "D": "The code, because it is the standard that applies to members worldwide"
    },
    "answer": "B",
    "explanation": "The professional follows the stricter requirement, and here that is the law. Breaking the law is never justified by a less demanding code.",
    "id": 856
  },
  {
    "domain": "ethics_principles",
    "question": "A department head learns that a junior analyst has been sending selective research updates to favored clients before the wider client list. What should the head do?",
    "options": {
      "A": "Warn the junior analyst informally and leave existing procedures untouched",
      "B": "Wait until a client complains before investigating how widespread the practice is",
      "C": "Reassign the analyst without informing compliance, to avoid publicity",
      "D": "Act promptly to stop it and set supervisory procedures to prevent a repeat"
    },
    "answer": "D",
    "explanation": "Supervisors are responsible for reasonable procedures and for acting when they learn of a violation. Waiting for complaints or hiding the issue leaves clients exposed.",
    "id": 857
  },
  {
    "domain": "ethics_principles",
    "question": "A professional discovers that a colleague has been inflating the reported value of illiquid holdings to increase performance fees. The colleague asks for the matter to be kept quiet. What is the best step?",
    "options": {
      "A": "Confront the colleague privately and take no further action if the valuations are corrected",
      "B": "Tell the affected clients directly before informing anyone inside the firm",
      "C": "Report it to compliance or senior management, since clients and markets come first",
      "D": "Keep quiet, since the colleague is a friend and the amounts may be small"
    },
    "answer": "C",
    "explanation": "Knowing of a violation, the professional should use the firm's reporting channels. Loyalty to a colleague does not outweigh duties to clients and the integrity of the profession. Contacting clients directly first bypasses firm procedures.",
    "id": 858
  },
  {
    "domain": "ethics_principles",
    "question": "A candidate in a professional designation program lists the designation after his name on a business card before passing all required exams. How should this be viewed?",
    "options": {
      "A": "It is acceptable, since the candidate is expected to complete the program soon",
      "B": "A misrepresentation, since candidates may cite candidacy, not the designation",
      "C": "It is acceptable if the card also lists the exam date for the final level",
      "D": "It is acceptable in internal documents but not in correspondence with clients"
    },
    "answer": "B",
    "explanation": "Only those who have earned a designation may use it. Candidates may say they are candidates, and anything implying they have already passed misleads clients and employers.",
    "id": 859
  },
  {
    "domain": "ethics_principles",
    "question": "A candidate who has just sat an exam shares memorized questions with a colleague who is sitting the same exam next week. What is the ethical issue?",
    "options": {
      "A": "Disclosing exam content compromises the integrity and security of the exam",
      "B": "There is no issue if the colleague has already passed the same exam in the past",
      "C": "The issue is that the colleague gains an unfair advantage over the other candidates",
      "D": "There is no issue because the questions are not part of the published curriculum"
    },
    "answer": "A",
    "explanation": "Exam content is confidential. Sharing it undermines the credential's integrity and the fairness to other candidates. The problem is wider than one candidate's advantage.",
    "id": 860
  },
  {
    "domain": "ethics_principles",
    "question": "A professional recommends a long-lockup private fund to a retired client who has said she needs to draw cash monthly for living costs. Which principle is most clearly at issue?",
    "options": {
      "A": "Fair dealing, because retired clients should receive the same fund as other clients",
      "B": "Priority of transactions, because the client account should trade before others",
      "C": "Confidentiality, because the client's income needs were discussed with the firm",
      "D": "Suitability, because the recommendation does not fit the client's stated liquidity needs"
    },
    "answer": "D",
    "explanation": "Recommendations should reflect the client's objectives, constraints, and liquidity needs. A multi-year lockup conflicts with the monthly cash needs the client stated.",
    "id": 861
  },
  {
    "domain": "ethics_principles",
    "question": "A manager's newsletter states that a hedge fund strategy will earn 15% next year and describes this as certain. Which standard is not met?",
    "options": {
      "A": "Treating clients who read the newsletter the same way after it is released",
      "B": "Separating facts from opinions and describing the uncertainty involved",
      "C": "Retaining research records for the minimum period set by the firm's policy",
      "D": "Disclosing the manager's holdings of the securities mentioned in the newsletter"
    },
    "answer": "B",
    "explanation": "A forecast is an opinion and carries uncertainty. Presenting it as a certainty misleads readers, so facts and opinions must be separated and risks stated.",
    "id": 862
  },
  {
    "domain": "ethics_principles",
    "question": "A professional makes a recommendation to a client based on an analysis performed with a spreadsheet model. Why should the professional keep the model and supporting records?",
    "options": {
      "A": "To support the basis of the recommendation if a client or regulator questions it",
      "B": "To avoid having to disclose the recommendation to the compliance department",
      "C": "To allow the recommendation to be altered after the outcome is known",
      "D": "To allow the model to be shared with competitors for a fee at a later time"
    },
    "answer": "A",
    "explanation": "Records show that the recommendation had a reasonable and diligent basis. They are evidence for clients, supervisors, and regulators, not material to change later.",
    "id": 863
  },
  {
    "domain": "ethics_principles",
    "question": "An analyst copies several paragraphs and a chart from a competitor's published research report into her own report without a reference, adding only a new title. What is the ethical problem?",
    "options": {
      "A": "There is no problem if the chart is redrawn using the same underlying numbers",
      "B": "The problem is that the title of the original report was changed slightly",
      "C": "There is no problem because published research is available to the general public",
      "D": "Plagiarism, which passes off another's work as her own and breaches integrity"
    },
    "answer": "D",
    "explanation": "Using another author's work without attribution misrepresents its source. Publication does not remove the duty to credit the author, and redrawing the chart does not change the origin.",
    "id": 864
  },
  {
    "domain": "ethics_principles",
    "question": "Which information is most likely to be treated as material nonpublic information?",
    "options": {
      "A": "A pending earnings restatement known to a few finance staff",
      "B": "An analyst's opinion on the company's outlook based on public filings",
      "C": "The general market view on interest rates shared by many economists",
      "D": "A news article about the company's quarterly results published that morning"
    },
    "answer": "A",
    "explanation": "Information is material if a reasonable investor would likely consider it important, and nonpublic if it has not been broadly disseminated. A restatement known to few people fits both tests.",
    "id": 865
  },
  {
    "domain": "ethics_principles",
    "question": "A research team sends an early upgrade of a stock to its three largest clients by phone, then publishes the report to all clients the next morning. What is the main concern?",
    "options": {
      "A": "Sending the report by phone is not permitted for research products",
      "B": "The upgrade is a forecast, so it should not be shared with clients before publication",
      "C": "Large clients are not permitted to receive early information about stocks",
      "D": "Selective disclosure gives some clients an edge and breaches fair dealing"
    },
    "answer": "D",
    "explanation": "Fair dealing means giving all clients a fair opportunity to act on recommendations. Early access for a few favors them at the expense of the rest.",
    "id": 866
  },
  {
    "domain": "ethics_principles",
    "question": "A portfolio manager recommends a small-cap stock to clients while holding a large personal position in the same stock. What is the appropriate action?",
    "options": {
      "A": "Say nothing, because the personal position is separate from the client advice",
      "B": "Disclose the personal holding to clients and the employer to reveal the conflict",
      "C": "Recommend the stock to the clients who have asked for a small-cap holding",
      "D": "Sell the personal holding quickly just before the recommendation reaches clients"
    },
    "answer": "B",
    "explanation": "Personal ownership can bias a recommendation, so it should be disclosed. Selling just before the recommendation reaches clients could itself be front-running.",
    "id": 867
  },
  {
    "domain": "ethics_principles",
    "question": "A fund analyst wishes to take a paid consulting role with a company that could compete with her employer. What should she do?",
    "options": {
      "A": "Accept the role if the work is done outside normal working hours",
      "B": "Disclose the plan to the employer and obtain consent first",
      "C": "Accept the role and tell the employer after the first assignment is completed",
      "D": "Accept the role if the competing company is not a client of the employer"
    },
    "answer": "B",
    "explanation": "Outside work that may conflict with the employer's interests requires disclosure and consent beforehand. Doing it after hours does not remove the conflict.",
    "id": 868
  },
  {
    "domain": "ethics_principles",
    "question": "A manager executes a series of trades through one omnibus account and, after the market closes, assigns the profitable trades to a personal account and the losing trades to client accounts. What is this practice?",
    "options": {
      "A": "Rebalancing, which is acceptable when the firm periodically adjusts weights",
      "B": "Cross-trading, which is acceptable when the trades are done at fair prices",
      "C": "Cherry-picking, which puts the manager ahead of clients",
      "D": "Netting, which is acceptable when the omnibus account is disclosed to clients"
    },
    "answer": "C",
    "explanation": "Allocating trades after seeing results favors the manager over clients. Allocations should be decided before the trade or by a fair, documented rule.",
    "id": 869
  },
  {
    "domain": "ethics_principles",
    "question": "A trader buys a thinly traded stock just before the market closes in order to raise the closing price and improve the reported value of the fund's holdings. Which principle is violated?",
    "options": {
      "A": "The duty to treat the firm's executives and employees equally in trading",
      "B": "The duty to ensure that clients receive a quarterly performance report",
      "C": "The duty to retain client records after a transaction has been completed",
      "D": "The duty to maintain market integrity by avoiding manipulation"
    },
    "answer": "D",
    "explanation": "Marking the close distorts prices and misleads market participants. Professionals should not manipulate prices or trading volume to create a false impression.",
    "id": 870
  },
  {
    "domain": "ethics_principles",
    "question": "A manager responsible for valuing illiquid fund holdings that determine performance fees chooses valuation inputs favorable to the fund. Which approach best protects objectivity?",
    "options": {
      "A": "Use documented valuation policies with independent oversight and disclosure",
      "B": "Let the manager decide each valuation alone, since the manager knows the assets best",
      "C": "Have the lowest-ranking analyst prepare the numbers so they are not influenced by fees",
      "D": "Use the last transaction price whatever its age and however the market has moved"
    },
    "answer": "A",
    "explanation": "When valuations affect fees, there is a conflict. Independent review and clear documented policies reduce bias. A stale last trade price may not reflect fair value.",
    "id": 871
  },
  {
    "domain": "ethics_principles",
    "question": "A professional is asked to manage a client's complex commodity derivatives program but has no experience in the area. What is the most appropriate response?",
    "options": {
      "A": "Accept the mandate and learn on the job, since the client is unlikely to notice",
      "B": "Accept the mandate if the fee is high enough to cover outside consulting",
      "C": "Decline, or bring in qualified experts and training before accepting",
      "D": "Accept the mandate and tell the client that the strategy is the same as equities"
    },
    "answer": "C",
    "explanation": "Professionals should act within their competence and develop it where needed. Claiming expertise they lack, or experimenting with a client's money, puts the client at risk.",
    "id": 872
  },
  {
    "domain": "ethics_principles",
    "question": "A manager is told by a senior executive to place the firm's own trades ahead of a client's order in a thinly traded security. What should the manager do?",
    "options": {
      "A": "Follow the instruction, as long as the client is informed after the trade is done",
      "B": "Follow the instruction, if the client order is smaller than the firm's order",
      "C": "Follow the instruction, because senior executives are responsible for the firm's results",
      "D": "Refuse, since duties to clients come first, and escalate the matter to compliance"
    },
    "answer": "D",
    "explanation": "An instruction from a superior does not justify a breach of duty to clients. The manager should decline and use compliance channels.",
    "id": 873
  },
  {
    "domain": "ethics_principles",
    "question": "A portfolio manager leaves one firm to start his own. Before resigning, he copies the client list and fee schedule from his employer's system. What is the issue?",
    "options": {
      "A": "There is no issue, because the clients know him personally and trust his work",
      "B": "There is no issue if the list holds just client names and not their holdings",
      "C": "It breaches loyalty, because the client records belong to the employer",
      "D": "The issue is that he should have asked his clients for permission first"
    },
    "answer": "C",
    "explanation": "Client lists and records are the employer's property. Copying them before leaving breaches loyalty. Personal relationships can be contacted after leaving, but records cannot be taken.",
    "id": 874
  },
  {
    "domain": "ethics_principles",
    "question": "A fund's marketing deck says the strategy has 'never lost money for investors' while the audited statements show two negative years. Which action is most appropriate for the professional preparing the deck?",
    "options": {
      "A": "Replace the word with 'rarely' without changing the underlying results",
      "B": "Add a footnote that says past results do not guarantee future returns",
      "C": "Leave the statement, since it is a marketing slogan and not a formal claim",
      "D": "Correct the statement to reflect actual results, because it is false and misleading"
    },
    "answer": "D",
    "explanation": "A claim contradicted by the fund's own records is misrepresentation. A generic disclaimer or softening a word does not fix a false claim. The record must be stated accurately.",
    "id": 875
  },
  {
    "domain": "ethics_principles",
    "question": "A professional posts on social media that a particular private credit fund is 'a safe bet with guaranteed double-digit returns.' Which concern is most direct?",
    "options": {
      "A": "The post is acceptable if the fund's published returns have been at least ten percent",
      "B": "The post misleads readers by implying a guarantee and neglects to describe risk fairly",
      "C": "The post is acceptable if followed by a personal disclosure of the professional's holdings",
      "D": "The post is acceptable because social media is separate from professional work"
    },
    "answer": "B",
    "explanation": "No investment return is guaranteed, and describing one as safe without balanced risk disclosure is misleading. Disclosure of holdings does not fix the content, and professional standards apply to public communications.",
    "id": 876
  },
  {
    "domain": "ethics_principles",
    "question": "A manager closes an illiquid fund to redemptions through a gate but does not mention the possibility of gates in the offering materials. What is the main ethical issue?",
    "options": {
      "A": "The manager should inform the investors who previously asked about liquidity",
      "B": "Gates are not permitted in private fund structures by regulators",
      "C": "Failure to disclose a material liquidity risk that investors would want to know",
      "D": "Gates are a normal tool, so they do not need to be described in writing"
    },
    "answer": "C",
    "explanation": "Material features such as lockups and gates affect investor decisions and must be disclosed in advance. Applying a gate itself may be allowed if the documents permit it.",
    "id": 877
  },
  {
    "domain": "ethics_principles",
    "question": "Under ethical standards, what does a professional's duty of loyalty to clients mean when the interests of a client and the interests of the professional's employer conflict?",
    "options": {
      "A": "The client's interests take priority, within the law, and the conflict should be disclosed",
      "B": "The employer's interests take priority because the employer pays the professional's salary",
      "C": "Neither interest takes priority and the professional should choose by considering costs",
      "D": "The professional should withdraw from the client's work without telling anyone"
    },
    "answer": "A",
    "explanation": "Professionals owe duties to clients, employers, and the profession. Where interests conflict, clients' interests generally come first, and conflicts should be disclosed rather than concealed.",
    "id": 878
  },
  {
    "domain": "ethics_principles",
    "question": "A professional accepts a gift of modest value from a long-standing client after a successful year. Which step is appropriate?",
    "options": {
      "A": "No step is needed, because gifts from clients do not create a conflict of interest",
      "B": "Return the gift, because accepting a gift from a client is prohibited by the code",
      "C": "Disclose it to the employer, since even modest gifts can affect perceived objectivity",
      "D": "Share the gift with other staff so that the value is evenly spread across the firm"
    },
    "answer": "C",
    "explanation": "Gifts from clients are generally acceptable in modest amounts but should be disclosed to the employer. Gifts from parties seeking business, like a fund seeking allocation, create greater conflicts.",
    "id": 879
  },
  {
    "domain": "ethics_principles",
    "question": "A manager is asked whether a cross trade between two client accounts, done at the current market price, is acceptable. Which approach is consistent with ethical standards?",
    "options": {
      "A": "Acceptable if fair to both clients, at a fair price, and disclosed and permitted",
      "B": "It is acceptable because the price equals the market price",
      "C": "It is acceptable if the account that benefits the most is informed of the trade",
      "D": "It is unacceptable because a trade between accounts harms one of the clients"
    },
    "answer": "A",
    "explanation": "Cross trades can lower costs but also create conflicts, so they require fairness to both clients, a fair price, and consent or policy approval. A blanket yes or no misses this.",
    "id": 880
  },
  {
    "domain": "ethics_principles",
    "question": "A manager's fund has gradually shifted from its stated low-risk strategy into highly leveraged positions, but the manager has not updated clients. What should the manager do?",
    "options": {
      "A": "Tell clients promptly about material changes so they can reassess their investment",
      "B": "Say nothing unless clients ask for details about the current strategy",
      "C": "Wait until the fund has a negative return in the year before explaining",
      "D": "Describe the change in the next annual audited accounts when they are issued"
    },
    "answer": "A",
    "explanation": "A significant change in risk or strategy is material to clients and should be communicated promptly. Waiting for audited accounts or a complaint leaves clients unaware of the risk they carry.",
    "id": 881
  },
  {
    "domain": "ethics_principles",
    "question": "A professional leaves a firm and is approached by a former client to continue the relationship. Which of these is acceptable?",
    "options": {
      "A": "Using the former employer's client records to send the client a personalized proposal",
      "B": "Sending the former employer's confidential strategy documents to impress the client",
      "C": "Telling the client that the former employer's staff acted unethically without proof",
      "D": "Serving the client, if no confidential records were taken and agreements are kept"
    },
    "answer": "D",
    "explanation": "Clients are not property, and professionals may serve them after leaving as long as they do not misuse the employer's records or breach agreements. Using confidential materials or making unfounded claims would breach their duties.",
    "id": 882
  },
  {
    "domain": "ethics_principles",
    "question": "A professional hires an expert network consultant who is a current employee of a listed company and receives confidential details about unreleased product sales. What is the correct response?",
    "options": {
      "A": "Use the information, if it is combined with other public data in the research note",
      "B": "Use the information, since the consultant was paid through an approved expert network",
      "C": "Use the information in client trades if the clients agree to take the risk",
      "D": "Refrain from using it, since it is likely material nonpublic information"
    },
    "answer": "D",
    "explanation": "Material nonpublic information obtained from a company insider cannot be used just because it came through a network. Mixing it with public data does not cleanse it.",
    "id": 883
  },
  {
    "domain": "ethics_principles",
    "question": "A professional believes an illiquid fund's valuations are inflated but sees that the fund's auditor has signed off. How should she proceed in advising clients?",
    "options": {
      "A": "Ignore the concern, since valuation is not part of the adviser's responsibilities",
      "B": "Tell clients the fund is a fraud, since inflated valuations are intentional",
      "C": "Form an independent view and raise concerns through proper channels",
      "D": "Rely on the audit alone, because auditors are responsible for the fair value of the fund"
    },
    "answer": "C",
    "explanation": "Professionals should use independent professional judgment and not simply defer to others. Concerns should be raised and investigated, without asserting a fraud before the facts are known.",
    "id": 884
  },
  {
    "domain": "ethics_principles",
    "question": "A team uses a broker's trade allocation to send better executions to the firm's affiliated accounts than to outside clients for the same security and day. Which principle is breached?",
    "options": {
      "A": "Fair dealing, since clients are not treated equitably in execution and allocation",
      "B": "Competence, since the team needs a license to place allocations across accounts",
      "C": "Independence, since the broker is unable to accept trades from several accounts",
      "D": "Confidentiality, since the broker learns about account activity from the allocations"
    },
    "answer": "A",
    "explanation": "Favoring affiliated accounts in execution quality shortchanges the other clients. Fairness requires an equitable approach to allocation and execution.",
    "id": 885
  },
  {
    "domain": "ethics_principles",
    "question": "A hedge fund shows prospective investors a track record that includes only funds still operating, excluding closed funds in the same strategy. What is the problem?",
    "options": {
      "A": "Survivorship bias overstates the record, so investors could be misled",
      "B": "The problem is that the track record is not shown for a long enough period",
      "C": "There is no problem since closed funds are not relevant to future performance",
      "D": "There is no problem if the results shown are better than a published benchmark"
    },
    "answer": "A",
    "explanation": "Excluding failed funds biases performance upward. Fair presentation includes the records that give a complete picture of the strategy.",
    "id": 886
  },
  {
    "domain": "ethics_principles",
    "question": "A professional faces an ethical dilemma where two courses of action both seem acceptable but one could harm a client's interest. Which approach is best?",
    "options": {
      "A": "Choose the action that avoids the need to document or disclose the decision",
      "B": "Put client interests first, within the law, and consult compliance when unsure",
      "C": "Choose the action that the majority of colleagues in the team would select",
      "D": "Choose the action that is cheapest for the firm to carry out in the short term"
    },
    "answer": "B",
    "explanation": "The code's guiding principle is that clients' interests come first and that actions be legal, honest, and transparent. When in doubt, professionals should seek guidance from compliance rather than rely on convenience or popularity.",
    "id": 887
  },
  {
    "domain": "ethics_principles",
    "question": "A professional who is a supervisor receives a subordinate's report that a trade may have breached a restriction. Which response is most appropriate?",
    "options": {
      "A": "Resolve the matter verbally with the trader and avoid keeping a written record",
      "B": "Delay action until the end of the quarter so that the matter can be reviewed in bulk",
      "C": "Investigate promptly, document findings, and escalate to compliance if confirmed",
      "D": "Dismiss the report because the subordinate is junior and may lack facts"
    },
    "answer": "C",
    "explanation": "Supervisors must act on reports of possible violations without delay. Documentation protects clients and the firm, and escalation ensures independent review where needed.",
    "id": 888
  },
  {
    "domain": "ethics_principles",
    "question": "A fund of funds manager chooses an underlying fund partly because the underlying manager has promised the fund of funds manager a reduced fee on a personal investment. What is the issue?",
    "options": {
      "A": "There is no issue since the reduced fee does not cost the clients anything extra",
      "B": "A conflict that can compromise independence and should be disclosed or avoided",
      "C": "There is no issue provided the underlying fund has strong returns over a long period",
      "D": "The issue is limited to the fund of funds manager's tax reporting responsibilities"
    },
    "answer": "B",
    "explanation": "Personal benefits tied to selecting an investment cloud the manager's judgment and should be avoided or disclosed. Good performance of the fund does not remove the conflict.",
    "id": 889
  },
  {
    "domain": "ethics_principles",
    "question": "A professional's communication to clients about a private equity fund describes only the top quartile outcomes for the strategy and omits the wide dispersion between managers. What is the best description of this?",
    "options": {
      "A": "A misleading presentation that gives an unbalanced picture of risk and outcomes",
      "B": "A compliant presentation if the presentation is marked as marketing material",
      "C": "A compliant presentation because top quartile outcomes are objectively reported",
      "D": "A data problem that affects the clients who do not read the notes"
    },
    "answer": "A",
    "explanation": "Presenting only the best results while leaving out the dispersion misleads investors about what to expect. Fair communication includes risk and the range of outcomes.",
    "id": 890
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "An adviser managing a pension plan's alternative investments is described as a fiduciary. Which pair of duties is at the core of that status?",
    "options": {
      "A": "Loyalty to the firm's partners and maximization of the fee revenue it earns",
      "B": "Prudence in marketing and loyalty to the custodian",
      "C": "Loyalty to the client's interests and prudence in decision making",
      "D": "Disclosure of returns and avoidance of any risk"
    },
    "answer": "C",
    "explanation": "A fiduciary must put the client's interests ahead of its own and act with the care of a prudent expert. Avoiding all risk is not required, and the firm's interests do not outrank the client's.",
    "id": 891
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A fiduciary invests a client's assets in a fund that later falls sharply. Regulators review the decision. On what basis is the fiduciary's conduct most appropriately judged?",
    "options": {
      "A": "Whether the fund's final return was positive",
      "B": "Whether the decision process was prudent and documented at the time",
      "C": "Whether the fiduciary earned advisory fees on the investment that was selected",
      "D": "Whether the fund beat the highest-returning peer"
    },
    "answer": "B",
    "explanation": "Prudence is assessed by the process and information available when the decision was made, not by hindsight. A poor outcome does not prove a breach, and a good outcome does not prove prudence.",
    "id": 892
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "An adviser recommends a private fund that pays the adviser's firm a placement fee of 1% while a similar fund with a lower fee pays nothing. What should the adviser do?",
    "options": {
      "A": "Recommend the fund without comment because the fund itself pays the placement fee",
      "B": "Recommend the lower-fee fund without giving a reason",
      "C": "Wait until the client asks about compensation arrangements",
      "D": "Disclose the placement fee and explain why the fund suits the client"
    },
    "answer": "D",
    "explanation": "A compensation arrangement that creates a conflict of interest must be disclosed so the client can judge the advice. The adviser should also be able to show the recommendation serves the client.",
    "id": 893
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A client with a stated need to withdraw funds within two years asks an adviser to place 60% of net worth in a closed-end private equity fund with a ten-year term. What is the best response?",
    "options": {
      "A": "Explain that it is unsuitable given the liquidity need and propose a smaller allocation",
      "B": "Follow the instruction as given because the client is the final decision maker",
      "C": "Recommend a secondary market sale after the first year",
      "D": "Place the order and document the warning after closing"
    },
    "answer": "A",
    "explanation": "Suitability requires matching the investment to the client's objectives, liquidity and risk capacity. If the client still insists, the adviser documents the advice and the client's decision, but the first duty is to advise against it.",
    "id": 894
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "When should an adviser review a client's investment objectives and risk tolerance?",
    "options": {
      "A": "Periodically, and when there is a material change in circumstances",
      "B": "At account opening, when the first questionnaire is completed and signed by the client",
      "C": "Whenever the client asks for a review of the account",
      "D": "After a market decline of more than 10% in any year"
    },
    "answer": "A",
    "explanation": "Needs and capacity change over time, so a one-time assessment becomes stale. Regular updating is part of the know-your-client process.",
    "id": 895
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A manager changes the strategy of a fund from market-neutral equity to concentrated long-only positions. What obligation does the manager have to investors?",
    "options": {
      "A": "To wait for the next annual letter and mention the change in its text",
      "B": "To inform investors promptly of the material change",
      "C": "To tell investors who ask about the strategy",
      "D": "To describe the change if returns turn negative"
    },
    "answer": "B",
    "explanation": "A material change in strategy alters the risk of the investment and must be communicated promptly so investors can decide whether to stay. Delaying disclosure undermines informed consent.",
    "id": 896
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A firm shows prospective clients a backtested series of returns for a strategy launched last month, labeled simply 'Strategy Returns'. Which problem does this raise?",
    "options": {
      "A": "It shows too many years of data for a strategy that launched recently",
      "B": "It uses a benchmark that the client chose",
      "C": "It may mislead since hypothetical results are not labeled as such",
      "D": "It reports returns before the effect of inflation"
    },
    "answer": "C",
    "explanation": "Backtested or hypothetical performance should be clearly labeled with its limitations and methods. Presenting it as an actual record is misrepresentation.",
    "id": 897
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "An investor starts the year with $100. By mid-year the account is worth $120, and the investor then adds $100. By year-end the account is $231. What is the time-weighted return for the year?",
    "options": {
      "A": "15.5%",
      "B": "26.0%",
      "C": "25.0%",
      "D": "31.0%"
    },
    "answer": "B",
    "explanation": "The first half return is 120/100 - 1 = 20%. After the deposit the account holds $220 and ends at $231, a 5% second half. Chain-linking gives 1.20 x 1.05 - 1 = 26.0%. Dividing $231 by $200 of total contributions mixes the effect of the deposit with performance.",
    "id": 898
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A portfolio's cumulative return over three years is 33.1%. What annualized (compound) return should be reported?",
    "options": {
      "A": "11.0%",
      "B": "11.4%",
      "C": "10.0%",
      "D": "8.9%"
    },
    "answer": "C",
    "explanation": "The annualized return is 1.331^(1/3) - 1 = 10.0%, since 1.10 cubed equals 1.331. Dividing 33.1% by three gives 11.0%, which ignores compounding.",
    "id": 899
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A fund returned +20% in one year and -20% in the next. What is the geometric average annual return?",
    "options": {
      "A": "0.0%",
      "B": "-2.0%",
      "C": "-4.0%",
      "D": "2.0%"
    },
    "answer": "B",
    "explanation": "The two-year growth factor is 1.20 x 0.80 = 0.96. The geometric mean is 0.96^(1/2) - 1, which is about -2.0%. The arithmetic mean of 0% overstates what an investor actually earned, since $100 falls to $96.",
    "id": 900
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A firm promotes a composite of its five best-performing client accounts as 'our alternative strategy track record' and excludes its other accounts with the same mandate. Which standard does this breach?",
    "options": {
      "A": "Protection of confidential client information in all circumstances",
      "B": "Supervision of employees",
      "C": "Fair and complete performance presentation",
      "D": "Record retention"
    },
    "answer": "C",
    "explanation": "Cherry-picking accounts overstates the record that a typical client would have achieved. Composites should include all accounts managed with the same strategy.",
    "id": 901
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A marketing document for a hedge fund shows only returns before fees. What should the adviser do to present performance fairly?",
    "options": {
      "A": "Show gross returns since investors already know that fees exist in funds",
      "B": "Show net returns, or show gross and net together with fee details",
      "C": "Show returns net of tax with no mention of fees",
      "D": "Remove the fee table to keep the page short"
    },
    "answer": "B",
    "explanation": "Investors receive net returns, so presenting only gross figures can overstate what they earn. If gross figures are shown, net figures and the fee impact should accompany them.",
    "id": 902
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A portfolio manager learns that a client's financial situation is confidential but a family member of the client, who is not a client, asks about the account balance. How should the manager respond?",
    "options": {
      "A": "Decline unless the client consents or the law compels disclosure",
      "B": "Share the balance with the relative because the family tie creates a right to know",
      "C": "Share the balance if the family member promises secrecy",
      "D": "Share the balance if the account is showing a profit"
    },
    "answer": "A",
    "explanation": "Client information is confidential and may be released only with the client's permission or under legal requirement. Family ties do not create a right to the information.",
    "id": 903
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A regulator requests documents about a client's account as part of a formal investigation backed by legal authority. How does this affect the adviser's confidentiality duty?",
    "options": {
      "A": "The duty bars any disclosure to regulators during an investigation",
      "B": "The duty gives way to the legal requirement, and disclosure stays within it",
      "C": "The adviser may share the full client file with the press",
      "D": "The duty allows disclosure to regulators after the client's death"
    },
    "answer": "B",
    "explanation": "Confidentiality is subject to legal compulsion. The adviser should disclose what the law requires and no more, and keep records of what was disclosed.",
    "id": 904
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A firm discovers that it has discarded the written rationale for a series of recommendations made two years ago. What principle was violated?",
    "options": {
      "A": "The duty to keep records that support recommendations and actions",
      "B": "The duty to rotate brokers every year to avoid long-term conflicts",
      "C": "The duty to disclose the firm's own fee schedule",
      "D": "The duty to avoid presenting hypothetical performance"
    },
    "answer": "A",
    "explanation": "Records of analysis and recommendations allow review by clients, supervisors and regulators. Retention periods are set by applicable law and firm policy, and the minimum should be followed.",
    "id": 905
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A senior manager at an asset management firm learns that a junior employee has been sending performance figures to prospects without compliance review. What responsibility does the senior manager hold?",
    "options": {
      "A": "None, since the junior employee is responsible for personal conduct",
      "B": "To take reasonable steps to prevent and detect employee violations",
      "C": "To dismiss the employee immediately without investigation",
      "D": "To delegate the matter to the affected client"
    },
    "answer": "B",
    "explanation": "Supervisors are responsible for establishing and enforcing procedures and for acting when problems arise. Reasonable supervision includes training, monitoring and escalation.",
    "id": 906
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A fiduciary delegates security selection to a sub-adviser. Which statement is correct?",
    "options": {
      "A": "The fiduciary is relieved of responsibility once the contract is signed",
      "B": "The sub-adviser alone owes the client a duty after delegation",
      "C": "The client becomes responsible for monitoring the sub-adviser directly",
      "D": "The fiduciary remains responsible for selecting and monitoring the sub-adviser"
    },
    "answer": "D",
    "explanation": "Delegation does not remove the duty. The fiduciary must conduct due diligence at selection and oversee the sub-adviser continuously.",
    "id": 907
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "An asset manager directs client trades to a broker that provides research used only for the manager's own proprietary account, paying higher commissions from client assets. What is the key problem?",
    "options": {
      "A": "Client commissions benefit the manager rather than the clients",
      "B": "The broker is located in another country and charges fees in foreign currency",
      "C": "The research cannot be paid for in dollars",
      "D": "The manager has not traded enough securities this year"
    },
    "answer": "A",
    "explanation": "Soft-dollar arrangements are acceptable only when the benefit is research or execution that helps the clients paying the commissions. Using client commissions for the manager's proprietary benefit is a conflict.",
    "id": 908
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A manager has an obligation to seek best execution for clients. Which statement best describes best execution?",
    "options": {
      "A": "Using the broker with the lowest posted commission rate for every order placed",
      "B": "Choosing the broker who is a personal friend of the manager",
      "C": "Executing all orders at the end of the trading day",
      "D": "Obtaining the most favorable overall terms, including price and costs"
    },
    "answer": "D",
    "explanation": "Best execution looks at total cost and quality, including market impact and reliability, not only commission rates. Friendship with a broker is not a criterion.",
    "id": 909
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A manager buys a block of a limited-capacity security for several client accounts and assigns the best-priced fills to the account that pays the highest fee. What principle is violated?",
    "options": {
      "A": "Fair allocation of trades among clients",
      "B": "Disclosure of soft dollar arrangements to clients",
      "C": "Retention of client records for later review",
      "D": "Annualization of returns across several years"
    },
    "answer": "A",
    "explanation": "Clients with similar mandates should be treated fairly, so allocation should follow a pre-set and documented policy such as pro rata. Favoring high-fee accounts breaches the duty to all clients.",
    "id": 910
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "An adviser receives an expensive gift from a fund sponsor that is seeking to be recommended to clients. What is the best course of action?",
    "options": {
      "A": "Accept the gift and recommend the fund anyway as a courtesy",
      "B": "Accept it and keep it secret to protect the sponsor",
      "C": "Accept it and divide it among the employees",
      "D": "Decline the gift, or disclose it and follow firm policy"
    },
    "answer": "D",
    "explanation": "Gifts that could affect independence create a conflict. Modest items allowed by policy may be accepted with disclosure, but a lavish gift should be refused.",
    "id": 911
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "An employee believes a colleague is presenting falsified performance data to clients. The employee has raised it with the colleague, who ignored the concern. What is the most appropriate next step?",
    "options": {
      "A": "Wait to see whether the data affects the results of any client",
      "B": "Contact the clients' family members directly about it",
      "C": "Report the concern through compliance or the internal escalation channel",
      "D": "Post the concern on a public social media page"
    },
    "answer": "C",
    "explanation": "Professionals should not take part in misrepresentation and should use appropriate escalation channels. If internal channels do not resolve it, external reporting may be required by law.",
    "id": 912
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A manager operates in a country whose law is less strict on disclosure than the professional code the manager has agreed to follow. Which standard should the manager follow?",
    "options": {
      "A": "The less demanding of the two, since either is sufficient",
      "B": "The local law alone, since the code is voluntary",
      "C": "The code alone, setting the law aside",
      "D": "The stricter of the applicable law and the code"
    },
    "answer": "D",
    "explanation": "Professionals comply with law and also with the higher standard when the code is stricter. Following the more demanding requirement satisfies both.",
    "id": 913
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A manager quotes a long passage from a third-party research report in a client presentation without attribution. What is the main concern?",
    "options": {
      "A": "Violating the confidentiality of client information",
      "B": "Breaching the firm's trade allocation rules",
      "C": "Presenting another party's work as the manager's own",
      "D": "Failing to calculate time-weighted returns correctly"
    },
    "answer": "C",
    "explanation": "Using others' work without credit misleads clients about the source and may violate copyright. Proper attribution and permission are expected.",
    "id": 914
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A consultant plans to recommend a hedge fund to an endowment after reading only the fund's marketing deck. Which step is needed for a prudent recommendation?",
    "options": {
      "A": "Independent due diligence, including checks of documents, providers and track record",
      "B": "Reliance on the manager's own summary of risks and a review of its marketing deck",
      "C": "A check that the fund's name is well known in the industry",
      "D": "A statement from the manager that the fund is suitable"
    },
    "answer": "A",
    "explanation": "A fiduciary investigates beyond promotional material. Marketing documents come from the party being evaluated and do not replace verification.",
    "id": 915
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A fund grants one large investor a side letter allowing quarterly liquidity while others have annual liquidity, and does not disclose this to other investors. What is the main ethical concern?",
    "options": {
      "A": "Side letters are barred in most jurisdictions and signal wrongdoing by managers",
      "B": "Preferential treatment that may harm other investors and was undisclosed",
      "C": "The large investor will pay lower fees than other investors",
      "D": "The fund will have to be audited twice a year"
    },
    "answer": "B",
    "explanation": "Side letters are common, but terms that disadvantage other investors, such as preferential liquidity in a stressed fund, should be disclosed or avoided. Fair dealing applies to all investors.",
    "id": 916
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A manager holds illiquid positions and is valuing them using only internal models that have not been reviewed by anyone else. Which action best protects investors?",
    "options": {
      "A": "Hold the assets at original cost indefinitely, with no review of marks",
      "B": "Adjust marks upward before each performance fee date",
      "C": "Share the valuations with the board of directors alone",
      "D": "Use an independent valuation process or third-party review"
    },
    "answer": "D",
    "explanation": "Independent valuation limits the risk that marks are set to enhance fees or performance. Holding assets at stale cost can also misstate value.",
    "id": 917
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A portfolio manager buys a security for a personal account just before placing a large client order in the same security. Which principle is breached?",
    "options": {
      "A": "Placing client interests ahead of personal interests",
      "B": "The duty to retain records of every client recommendation",
      "C": "The obligation to calculate annualized returns",
      "D": "The requirement to use composites"
    },
    "answer": "A",
    "explanation": "Client trades must have priority over personal trades, and personal trading is typically pre-cleared. Trading ahead of clients exploits the information about their orders.",
    "id": 918
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "An asset manager is paid a fee by a fund sponsor for referring clients to the sponsor's fund, and the clients are not told. What is the problem?",
    "options": {
      "A": "The fund will be unable to pay out distributions to investors on schedule",
      "B": "The referral will raise the clients' tax bills",
      "C": "The sponsor will be required to use soft dollars",
      "D": "Undisclosed compensation that may bias the recommendation"
    },
    "answer": "D",
    "explanation": "Compensation for referrals creates a conflict that clients should know about. Disclosure lets them evaluate whether advice is objective.",
    "id": 919
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A fund of funds manager is asked whether it acts as a fiduciary to each individual investor in the fund. Which statement is generally the best description?",
    "options": {
      "A": "Duties run to the investor with the largest holding in the pooled fund",
      "B": "Duties run to the fund, and all investors must be treated fairly",
      "C": "Duties run to the fund's prime broker",
      "D": "The manager has no fiduciary duty to anyone"
    },
    "answer": "B",
    "explanation": "In a pooled vehicle the manager's duties run to the fund as a whole, which requires fair treatment of all investors. Terms agreed in the documents define the details.",
    "id": 920
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A manager makes a political contribution to an official who helps select managers for a public pension plan, shortly before bidding for a mandate. What is the primary concern?",
    "options": {
      "A": "It creates an appearance of improper influence and a conflict of interest",
      "B": "It lowers the manager's tax bill in the year of the gift",
      "C": "It suggests that the manager lacks the skill to win mandates",
      "D": "It breaches the plan's custodian agreement and the manager's own code of conduct"
    },
    "answer": "A",
    "explanation": "Payments to people who can award mandates can look like attempts to buy business. Many jurisdictions restrict such contributions, so the manager should check rules and avoid the practice.",
    "id": 921
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A brochure for an alternative investment fund says that its returns are 'guaranteed at 10% annually'. What is the main problem?",
    "options": {
      "A": "It shows the return figure in a large headline and leaves the risks to a small footnote",
      "B": "It describes the fund's strategy in too much detail",
      "C": "It lists the fund's fees in a small footnote",
      "D": "It makes a promise about returns that cannot be supported"
    },
    "answer": "D",
    "explanation": "Investment returns are uncertain, so a guarantee misleads unless a legally binding mechanism supports it. Marketing should describe risks as well as potential rewards.",
    "id": 922
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A presentation shows projected returns for a new fund based on assumed market conditions. Which practice makes this presentation more appropriate?",
    "options": {
      "A": "Present them without any explanation, to avoid confusing readers with extra detail",
      "B": "Show them in a larger font than actual returns",
      "C": "Label the figures hypothetical and explain the assumptions and limits",
      "D": "Remove the risk disclosures to focus on the upside"
    },
    "answer": "C",
    "explanation": "Hypothetical figures can be useful if clearly identified as such with assumptions and limits disclosed. Mixing them with actual results without labels misleads clients.",
    "id": 923
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A client instructs an adviser to put all assets in a single volatile fund, contrary to the investment policy statement. What is the most appropriate action?",
    "options": {
      "A": "Carry out the instruction as given, since the client alone owns the assets",
      "B": "Refuse to speak to the client again",
      "C": "Change the investment policy statement without telling the client",
      "D": "Explain the risks, advise against it, and document the discussion and decision"
    },
    "answer": "D",
    "explanation": "Advisers respect client autonomy but must advise on risk and keep records. If the client still chooses to proceed, written confirmation protects both sides.",
    "id": 924
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "An adviser is paid a percentage of assets under management and a client asks to withdraw funds to pay off a mortgage. The adviser wants the account to stay large. What principle applies?",
    "options": {
      "A": "Persuade the client to keep the assets invested",
      "B": "Delay the withdrawal until after quarter-end for fee purposes",
      "C": "Charge a processing fee for the withdrawal above actual cost",
      "D": "Put the client's interest first even if it lowers the adviser's fees"
    },
    "answer": "D",
    "explanation": "Fee arrangements can create incentives that conflict with advice. A fiduciary gives advice based on the client's needs and discloses the conflict.",
    "id": 925
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A custodian reports that $50,000 of client money was moved to an adviser's personal account and later returned. What is the most accurate description of the adviser's conduct?",
    "options": {
      "A": "A permitted short-term loan that the adviser later repaid in full",
      "B": "Misappropriation of client assets, even though the money was returned",
      "C": "A routine rebalancing transaction in the client's account",
      "D": "A fee collection under the advisory agreement"
    },
    "answer": "B",
    "explanation": "Using client assets without authorization is a serious breach of fiduciary duty, and later repayment does not remove the breach. Clients should be informed and regulators notified as required.",
    "id": 926
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A manager was previously sanctioned by a regulator for misleading marketing. A prospective investor asks about regulatory history. What should the manager do?",
    "options": {
      "A": "Answer if the sanction occurred in the last twelve months",
      "B": "Decline to answer because the sanction has already been resolved with the regulator",
      "C": "State that the firm has a clean record, since the sanction has been resolved",
      "D": "Give accurate and complete information about the material history"
    },
    "answer": "D",
    "explanation": "Material regulatory matters are relevant to the investor's decision. Omitting or denying them is misrepresentation.",
    "id": 927
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A portfolio manager's mandate limits illiquid assets to 20% of the portfolio. The manager believes a rise to 35% would help returns. What should be done?",
    "options": {
      "A": "Obtain the client's documented consent before changing the limit",
      "B": "Exceed the limit and tell the client afterward in the next quarterly report",
      "C": "Exceed the limit if the returns turn out well",
      "D": "Treat the limit as a loose guideline"
    },
    "answer": "A",
    "explanation": "The investment policy statement reflects the client's objectives and constraints. Deviations require agreement, not after-the-fact explanation.",
    "id": 928
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A fund investor loses 25% in a year after the manager followed the documented investment process but markets fell sharply. How should the fiduciary's actions be viewed?",
    "options": {
      "A": "As proof of a breach, because the account lost value over the period",
      "B": "As improper, since managers are expected to beat the benchmark each year regardless of the stated process or policy",
      "C": "As potentially prudent if the process was sound and consistent with the client's policy",
      "D": "As acceptable if the client agrees to it afterward"
    },
    "answer": "C",
    "explanation": "The test is the reasonableness of decisions at the time, not the outcome. Sound process and policy compliance support a prudent conduct finding.",
    "id": 929
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A fund administrator discovers that the net asset value reported last quarter was overstated by 2% because of a pricing error. What should the fund manager do?",
    "options": {
      "A": "Leave the error unrevealed because the fund has recovered since and no investor suffered a lasting loss from it",
      "B": "Correct the next report quietly without mentioning it",
      "C": "Correct the error, inform affected investors and adjust fees paid on the overstated value",
      "D": "Ask the administrator to leave the figures unchanged"
    },
    "answer": "C",
    "explanation": "Investors may have subscribed or redeemed at the wrong price and paid excess fees. Prompt correction and disclosure restore fairness and trust.",
    "id": 930
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "An investor receives a fund's offering memorandum describing 3x leverage and quarterly liquidity but the memo lacks a discussion of what happens to leverage when markets fall. What best describes the shortcoming?",
    "options": {
      "A": "Too much detail about the investment strategy and the manager's investment process",
      "B": "Inadequate disclosure of risks tied to leverage and liquidity",
      "C": "An incorrect statement of the fee schedule",
      "D": "Failure to calculate geometric returns for the fund"
    },
    "answer": "B",
    "explanation": "Leverage can force sales in falling markets and compound losses, which is material for an investor. Complete risk disclosure helps investors understand the downside.",
    "id": 931
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A key portfolio manager resigns from a fund the firm markets as 'built around her expertise'. What should the firm do?",
    "options": {
      "A": "Wait to see whether performance falls before telling investors about the departure",
      "B": "Promptly inform investors and update marketing and offering materials",
      "C": "Remove her name from materials without telling investors",
      "D": "Tell the largest investor and leave the others unaware"
    },
    "answer": "B",
    "explanation": "A key person's departure is material because it changes the basis for the investment. Timely and equal communication gives all investors a chance to respond.",
    "id": 932
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A manager reports a time-weighted return of 14% for a fund in which investors made large deposits just before a market fall. The money-weighted return is 3%. Which statement about the two measures is most accurate?",
    "options": {
      "A": "Time-weighted returns remove cash flow timing, and money-weighted returns show investor experience",
      "B": "Money-weighted returns ignore the size and timing of cash flows, so they match the time-weighted figure exactly",
      "C": "Time-weighted returns include the effect of the investors' timing",
      "D": "Both measures give equal results for any account"
    },
    "answer": "A",
    "explanation": "The time-weighted figure isolates the manager's performance from deposits and withdrawals that the manager did not control. The money-weighted figure shows what investors actually earned on their dollars.",
    "id": 933
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A client is charged a 2% management fee and a 20% incentive fee on returns above an 8% hurdle, measured after the management fee. The fund's gross return is 10%. What is the client's net return?",
    "options": {
      "A": "7.6%",
      "B": "6.0%",
      "C": "8.0%",
      "D": "7.2%"
    },
    "answer": "C",
    "explanation": "After the 2% management fee, the return is 8%, which only equals the hurdle, so no incentive fee is due and net return is 8.0%. Charging 20% of the 2% above the hurdle on the gross figure would give 7.6%, and charging 20% of the gross return would give 6.0%.",
    "id": 934
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A firm advertises that its fund was in the 'top quartile' of a peer group containing only four funds selected by the firm itself. Why is this claim potentially misleading?",
    "options": {
      "A": "Quartile rankings are not permitted in marketing materials under any securities rules",
      "B": "Four funds is too many for a valid ranking",
      "C": "The peer group is too small and self-selected to support a meaningful ranking",
      "D": "A peer group should hold passive funds alone"
    },
    "answer": "C",
    "explanation": "A ranking is only informative when the peer group is broad and chosen on objective criteria. A hand-picked group of four can make any result look strong.",
    "id": 935
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A professional serves on the board of a public company and learns of a pending acquisition before it is announced. The professional also manages client money that holds the company's stock. What must the professional avoid?",
    "options": {
      "A": "Holding the stock after the announcement is made public and the information has been fully reflected in the price",
      "B": "Reporting the company's published results to clients",
      "C": "Attending the board meetings of the company",
      "D": "Trading client or personal accounts on the information before the announcement"
    },
    "answer": "D",
    "explanation": "Acting on material nonpublic information is a breach of integrity and likely illegal. The professional may need to restrict trading in the stock until the information becomes public.",
    "id": 936
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "Which practice best supports the principle that an adviser should explain the risk of illiquid investments to a client?",
    "options": {
      "A": "Stating the fund's historical average return and describing its manager's track record",
      "B": "Describing the investment as similar to cash",
      "C": "Describing lockup and gate terms, redemption delays and valuation uncertainty",
      "D": "Emphasizing that other investors have bought it"
    },
    "answer": "C",
    "explanation": "Illiquid funds may not allow withdrawal when the client needs money, and their valuations may lag. Clear explanation helps the client judge whether the investment fits.",
    "id": 937
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A firm learns that one of its pricing models contained a formula error that raised reported returns for several years. Which step most closely follows professional standards?",
    "options": {
      "A": "Fix the model going forward and keep the past figures in place, with a note added to the next annual report",
      "B": "Correct historical figures, inform affected clients and explain the effect",
      "C": "Keep the past numbers if no client has complained",
      "D": "Delete the past reports to avoid confusion"
    },
    "answer": "B",
    "explanation": "Knowingly leaving misstated performance uncorrected can mislead clients who rely on past figures. Restatement and disclosure are part of a fair and complete presentation.",
    "id": 938
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "A manager of a pooled fund gives a favored investor early notice of an upcoming large redemption by another investor. What principle is breached?",
    "options": {
      "A": "Fair dealing among investors, since material information is shared selectively",
      "B": "Best execution, since the favored investor got a better price than other investors on the redemption day",
      "C": "Annualization of reported performance figures",
      "D": "Construction of performance composites"
    },
    "answer": "A",
    "explanation": "Investors in the same fund should have equal access to material information. Selective tips allow the favored investor to act ahead of the others.",
    "id": 939
  },
  {
    "domain": "professionalism_fiduciary",
    "question": "An adviser has a reasonable basis to believe that a hedge fund recommended last year has begun to overstate its assets. What action does professional responsibility suggest?",
    "options": {
      "A": "Investigate, tell clients who hold the fund, and consider reducing the allocation",
      "B": "Continue holding the fund quietly until the next audit is completed",
      "C": "Sell the fund without telling the clients",
      "D": "Increase the allocation to take advantage of low prices"
    },
    "answer": "A",
    "explanation": "A fiduciary monitors investments and acts on new information in the clients' interest. Concerns about asset overstatement may indicate fraud, so clients need to know.",
    "id": 940
  },
  {
    "domain": "crypto_allocation",
    "question": "What is the maximum number of bitcoin that can ever be created under the protocol's issuance schedule?",
    "options": {
      "A": "21 million",
      "B": "18 million",
      "C": "100 million",
      "D": "42 million"
    },
    "answer": "A",
    "explanation": "Bitcoin's protocol limits total issuance to 21 million coins, and this fixed cap is central to the scarcity argument. Supply is released gradually through block rewards that are cut in half at regular intervals.",
    "id": 941
  },
  {
    "domain": "crypto_allocation",
    "question": "Bitcoin's block subsidy is cut in half after every 210,000 blocks. Roughly how often does this halving occur?",
    "options": {
      "A": "Roughly once in two years",
      "B": "Roughly once in eight years",
      "C": "Roughly once a year",
      "D": "Roughly once in four years"
    },
    "answer": "D",
    "explanation": "Blocks are produced about every ten minutes, so 210,000 blocks take roughly four years. The subsidy was reduced to 3.125 bitcoin per block at the April 2024 halving.",
    "id": 942
  },
  {
    "domain": "crypto_allocation",
    "question": "Which statement best describes the main change that Ethereum made in September 2022, known as the Merge?",
    "options": {
      "A": "It moved from proof of stake to proof of work, replacing validators with miners who stake ether",
      "B": "It merged Ethereum with Bitcoin so that both could use a single consensus method",
      "C": "It capped the supply of ether at a fixed total, replacing a variable issuance schedule",
      "D": "It moved from proof of work to proof of stake, replacing miners with validators who stake ether"
    },
    "answer": "D",
    "explanation": "The Merge switched Ethereum's consensus mechanism to proof of stake, which cut its energy use sharply. It did not cap supply or combine the two networks.",
    "id": 943
  },
  {
    "domain": "crypto_allocation",
    "question": "A fiat-collateralized stablecoin lost its peg when users began redeeming and the issuer's reserves proved smaller than reported. Which risk is most directly shown?",
    "options": {
      "A": "Inflation risk, since the coin has a rising issuance schedule over the long run",
      "B": "Reserve and counterparty risk of the issuer, since the coin relies on assets held by a third party",
      "C": "Mining concentration risk, since the coin relies on a small number of block producers",
      "D": "Protocol upgrade risk, since the coin relies on a scheduled halving of rewards"
    },
    "answer": "B",
    "explanation": "A stablecoin backed by fiat assets is only as good as the reserves and the issuer. If reserves are insufficient or unavailable, the peg can fail. Halving schedules and mining belong to proof-of-work networks, not issuer-backed coins.",
    "id": 944
  },
  {
    "domain": "crypto_allocation",
    "question": "In May 2022, an algorithmic stablecoin that relied on a companion token to maintain its peg collapsed and lost nearly all value. What does this episode most clearly show about algorithmic stablecoins?",
    "options": {
      "A": "Peg stability tied to confidence in a linked token can unwind quickly",
      "B": "Peg stability is stronger for coins that have a larger market capitalization",
      "C": "Peg stability depends on reserves of cash and treasury bills held by the issuer",
      "D": "Peg stability is ensured by the protocol when enough miners secure the network"
    },
    "answer": "A",
    "explanation": "Algorithmic designs without full reserves can enter a death spiral when the supporting token falls. The coin's stability depends on market confidence, and a larger market cap does not prevent this.",
    "id": 945
  },
  {
    "domain": "crypto_allocation",
    "question": "An investor holds cryptocurrency on an exchange rather than in a wallet she controls. Which risk is most directly increased?",
    "options": {
      "A": "Inflation risk, since coins on an exchange lose value faster than coins in private wallets",
      "B": "Counterparty risk, since the exchange controls the private keys and can fail or freeze withdrawals",
      "C": "Tax reporting risk, since exchange balances are not reported to the tax authorities",
      "D": "Price manipulation risk, since the exchange sets the market price for other trading venues"
    },
    "answer": "B",
    "explanation": "When an exchange holds the private keys, the investor has a claim on the exchange, not direct control of the coins. Failures of large exchanges, including the 2022 collapse of FTX, left customers unable to withdraw.",
    "id": 946
  },
  {
    "domain": "crypto_allocation",
    "question": "What is the principal advantage of cold storage for digital asset custody?",
    "options": {
      "A": "The keys are shared among the holders, which allows faster verification of transfers",
      "B": "The keys are held by a regulator, which allows the assets to be insured by the state",
      "C": "The keys are held on an exchange server, which allows faster trading around the clock",
      "D": "The private keys are kept offline, which reduces exposure to online hacking"
    },
    "answer": "D",
    "explanation": "Cold storage keeps keys on an offline device, so remote attackers have a much harder time reaching them. The trade-off is slower access, which makes it better suited to long-term holdings than to active trading.",
    "id": 947
  },
  {
    "domain": "crypto_allocation",
    "question": "An institution wants to secure a large bitcoin position so that no single person can move the funds. Which arrangement best fits this aim?",
    "options": {
      "A": "A single hot wallet controlled by the chief investment officer",
      "B": "A paper note with the seed phrase stored in the same office as the trading desk",
      "C": "An exchange account protected by a long password and a security question",
      "D": "A multi-signature wallet that needs approval from several independent key holders"
    },
    "answer": "D",
    "explanation": "Multi-signature arrangements require several keys to approve a transaction, which reduces single-person and single-point-of-failure risk. A single wallet or a password-protected account leaves one point of failure.",
    "id": 948
  },
  {
    "domain": "crypto_allocation",
    "question": "Bitcoin produces no cash flows. Which valuation approach is most consistent with the view that its value reflects its use as a medium of exchange?",
    "options": {
      "A": "A price-to-earnings ratio, linking the value to the profits of the miners",
      "B": "The equation of exchange, tying value to transaction volume and velocity",
      "C": "A capital asset pricing model, linking the value to the beta of listed banks",
      "D": "A dividend discount model, linking the value to expected payments to holders"
    },
    "answer": "B",
    "explanation": "The equation of exchange (MV = PQ) estimates how much value a monetary network must hold given transaction volume and velocity. A dividend model or an earnings multiple does not apply to an asset that pays nothing.",
    "id": 949
  },
  {
    "domain": "crypto_allocation",
    "question": "Which valuation framework treats a network's value as growing with the square of its number of users?",
    "options": {
      "A": "Metcalfe's law, based on the number of possible connections between users",
      "B": "Purchasing power parity, based on the price of goods across countries",
      "C": "The Black-Scholes model, based on the volatility of the underlying asset",
      "D": "Gordon's growth model, based on a constant growth rate of dividends"
    },
    "answer": "A",
    "explanation": "Metcalfe's law holds that the value of a network scales with the number of possible pairs of users, which grows roughly with the square of the user count. It is used as a rough gauge of network effects for digital assets.",
    "id": 950
  },
  {
    "domain": "crypto_allocation",
    "question": "A cryptocurrency has a circulating supply of 19.5 million coins and trades at $60,000 per coin. What is its approximate market capitalization?",
    "options": {
      "A": "About $3.25 billion",
      "B": "About $11.7 trillion",
      "C": "About $1.17 trillion",
      "D": "About $117 billion"
    },
    "answer": "C",
    "explanation": "Market capitalization equals price times circulating supply: 19.5 million x $60,000 = $1.17 trillion. The other values come from moving the decimal point or dividing instead of multiplying.",
    "id": 951
  },
  {
    "domain": "crypto_allocation",
    "question": "A cryptocurrency has a daily return standard deviation of 3.0% and trades 365 days per year. Using the square-root-of-time rule, what is the approximate annualized volatility?",
    "options": {
      "A": "57.3%",
      "B": "47.6%",
      "C": "1095.0%",
      "D": "21.9%"
    },
    "answer": "A",
    "explanation": "Annualized volatility is 3.0% x sqrt(365) = 57.3%, because digital assets trade every day of the year. Using 252 trading days applies to traditional markets, and multiplying by 365 overstates volatility.",
    "id": 952
  },
  {
    "domain": "crypto_allocation",
    "question": "A portfolio has 98% in diversified assets earning 6% and 2% in a cryptocurrency that earns 50%. What is the portfolio return?",
    "options": {
      "A": "6.88%",
      "B": "28.00%",
      "C": "49.12%",
      "D": "6.00%"
    },
    "answer": "A",
    "explanation": "The portfolio return is the weighted average: 0.98 x 6% + 0.02 x 50% = 6.88%. Simple averaging ignores the weights, and swapping the weights gives a figure far too high.",
    "id": 953
  },
  {
    "domain": "crypto_allocation",
    "question": "Which feature of cryptocurrency returns most complicates the use of standard deviation as the only risk measure in an allocation decision?",
    "options": {
      "A": "Perfectly stable correlations, which mean that diversification benefits do not change",
      "B": "A fixed volatility, which means that risk estimates do not need to be updated",
      "C": "Fat tails and skew, so extremes occur more often than a normal curve implies",
      "D": "Low kurtosis, which means that extreme outcomes are rare beyond a few deviations"
    },
    "answer": "C",
    "explanation": "Digital assets have shown large drawdowns and sharp jumps, so standard deviation understates tail risk. Allocation work should include measures such as drawdown, CVaR, and stress scenarios.",
    "id": 954
  },
  {
    "domain": "crypto_allocation",
    "question": "Over several periods, a cryptocurrency's correlation with equities rose sharply during market sell-offs. What does this imply for the diversification argument?",
    "options": {
      "A": "Diversification benefits are strengthened, since correlations rise when equities fall",
      "B": "Diversification benefits are unaffected, since correlation is a fixed property of the asset",
      "C": "Benefits may shrink when needed most, since correlations are unstable in stress",
      "D": "Diversification benefits are irrelevant, since digital assets are not compared with equities"
    },
    "answer": "C",
    "explanation": "Correlations that rise in downturns reduce the protection that the allocation provides. Investors should test the allocation against stress periods, not just average correlations.",
    "id": 955
  },
  {
    "domain": "crypto_allocation",
    "question": "A portfolio has a Sharpe ratio of 0.40. A cryptocurrency candidate has a Sharpe ratio of 0.30 and a correlation of 0.50 with the portfolio. Under the usual rule for improving a portfolio's Sharpe ratio, what is the conclusion?",
    "options": {
      "A": "Adding a small position has no effect, since the correlation is neither perfect nor absent",
      "B": "Adding a small position lowers the Sharpe ratio, since 0.30 is less than the portfolio's 0.40",
      "C": "Adding a small position improves the Sharpe ratio if its Sharpe is above 0.50",
      "D": "Adding a small position improves the Sharpe ratio, since 0.30 exceeds 0.40 x 0.50 = 0.20"
    },
    "answer": "D",
    "explanation": "A new asset raises the portfolio Sharpe ratio if its own Sharpe ratio exceeds the portfolio's Sharpe ratio multiplied by the correlation. Here that threshold is 0.20, and the candidate's 0.30 clears it.",
    "id": 956
  },
  {
    "domain": "crypto_allocation",
    "question": "Which approach to sizing a cryptocurrency allocation best reflects its high volatility?",
    "options": {
      "A": "Set the size by a risk budget that limits its contribution to portfolio risk",
      "B": "Set the position size to match the weight in the most recent best-performing portfolio",
      "C": "Set the position size equal to its share of global market capitalization across assets",
      "D": "Set the position size at a fixed dollar amount that is the same across investors"
    },
    "answer": "A",
    "explanation": "Because the asset is volatile, a small capital weight can still account for a large share of risk. A risk budget links the weight to its contribution to portfolio volatility or drawdown.",
    "id": 957
  },
  {
    "domain": "crypto_allocation",
    "question": "A pension fund invests 1% of assets in a cryptocurrency that rises fivefold while the rest of the portfolio is unchanged. What happens to the weight of the cryptocurrency if no rebalancing occurs?",
    "options": {
      "A": "It rises to about 5.0% of the portfolio",
      "B": "It rises to about 4.8% of the portfolio",
      "C": "It stays at 1% of the portfolio",
      "D": "It rises to about 20% of the portfolio"
    },
    "answer": "B",
    "explanation": "The position becomes 5 and the rest stays at 99, so the weight is 5 / 104 = about 4.8%. Without rebalancing, a rising position grows into a larger share of the portfolio and its risk.",
    "id": 958
  },
  {
    "domain": "crypto_allocation",
    "question": "Which event in January 2024 expanded access to bitcoin for many institutional and retail investors in the United States?",
    "options": {
      "A": "The introduction of a federal ban on exchange-traded products linked to bitcoin",
      "B": "The conversion of bitcoin into a stablecoin pegged to the dollar by the central bank",
      "C": "The approval of spot bitcoin exchange-traded products by the securities regulator",
      "D": "The end of mining rewards after the final bitcoin was issued"
    },
    "answer": "C",
    "explanation": "In January 2024, the U.S. Securities and Exchange Commission allowed several spot bitcoin exchange-traded products to list, which made it easier for investors to gain exposure through brokerage accounts.",
    "id": 959
  },
  {
    "domain": "crypto_allocation",
    "question": "A futures-based bitcoin fund holds the nearest futures contract and rolls it each month. If the futures curve is in contango, what is the likely effect on the fund relative to the spot price?",
    "options": {
      "A": "Negative roll yield, which causes the fund to lag the spot price over time",
      "B": "Positive roll yield, which causes the fund to beat the spot price over time",
      "C": "Higher tracking accuracy, since contango brings futures prices below the spot price",
      "D": "No roll yield, since futures contracts are priced exactly at the spot price"
    },
    "answer": "A",
    "explanation": "In contango, later contracts cost more than the expiring one, so each roll buys a higher-priced contract and drags returns relative to the spot price. This is a known cost of futures-based exposure.",
    "id": 960
  },
  {
    "domain": "crypto_allocation",
    "question": "Which statement about the European Union's Markets in Crypto-Assets Regulation (MiCA) is most accurate?",
    "options": {
      "A": "It applies to bitcoin and exempts stablecoins and other tokens from its rules",
      "B": "A common framework across EU states for issuers and providers of certain crypto-assets",
      "C": "It bans trading of crypto-assets within member states of the Union",
      "D": "It replaces national tax law on crypto-assets with a single tax rate for the Union"
    },
    "answer": "B",
    "explanation": "MiCA sets harmonized rules for issuers of crypto-assets and for service providers across the EU, with specific provisions for stablecoins. It does not ban trading or set a single tax rate.",
    "id": 961
  },
  {
    "domain": "crypto_allocation",
    "question": "What is the main difference between staking rewards on a proof-of-stake network and mining rewards on a proof-of-work network?",
    "options": {
      "A": "Staking rewards are paid at a fixed rate, while mining rewards vary with the network",
      "B": "Staking rewards come from locking tokens to validate blocks, mining from computing work",
      "C": "Staking rewards are paid in dollars by the exchange, while mining rewards are paid in coins",
      "D": "Staking rewards come from computing work to secure blocks, while mining rewards come from locking tokens"
    },
    "answer": "B",
    "explanation": "Validators on proof-of-stake chains commit tokens as collateral and earn rewards for validating, whereas miners spend computing power and energy. Staking yields vary and carry slashing and lockup risk.",
    "id": 962
  },
  {
    "domain": "crypto_allocation",
    "question": "Which risk is most associated with staking ether through a service that places the tokens in a validator on the investor's behalf?",
    "options": {
      "A": "Halving risk, since staked tokens lose half of their value at each halving",
      "B": "Collateral release risk, since staked tokens become unavailable on weekends",
      "C": "Slashing and lockup risk, along with reliance on the operator's technical performance",
      "D": "Mining difficulty risk, since stakers compete with miners for block rewards"
    },
    "answer": "C",
    "explanation": "Staked tokens can be penalized if a validator misbehaves or goes offline, and unstaking may take time. Halving and mining difficulty belong to Bitcoin's proof-of-work design.",
    "id": 963
  },
  {
    "domain": "crypto_allocation",
    "question": "Which feature distinguishes Ether's role on the Ethereum network from Bitcoin's role on its own network?",
    "options": {
      "A": "Ether is a fixed-supply asset whose main purpose is to be held as a store of value",
      "B": "Ether pays for computation on a programmable platform that hosts smart contracts",
      "C": "Ether is a stablecoin whose value is backed by reserves held by the foundation",
      "D": "Ether is a security whose holders are entitled to a dividend from network fees"
    },
    "answer": "B",
    "explanation": "Ether is used to pay for transactions and computation, and it supports applications built on smart contracts. Bitcoin is designed mainly as a store of value and a means of payment. Ether has no fixed supply cap, and it is not a dividend-paying security.",
    "id": 964
  },
  {
    "domain": "crypto_allocation",
    "question": "Under Ethereum's fee design adopted in 2021, part of each transaction's base fee is burned. What is the main effect of this change on ether supply?",
    "options": {
      "A": "It has no effect on supply, since burned fees are reissued to the same user",
      "B": "It increases net issuance, because burned fees are paid out to miners as extra rewards",
      "C": "It fixes total supply at 21 million, matching the cap used by bitcoin",
      "D": "It can reduce net issuance and, when network use is high, can make net supply decline"
    },
    "answer": "D",
    "explanation": "Burning removes part of each fee from circulation. When burns exceed new issuance to validators, the supply shrinks. Ether has no fixed supply cap, unlike Bitcoin.",
    "id": 965
  },
  {
    "domain": "crypto_allocation",
    "question": "An investment committee must decide how to classify a small cryptocurrency allocation within its policy portfolio. Which classification is most defensible given the evidence?",
    "options": {
      "A": "As a currency hedge, because digital assets rise when the dollar falls",
      "B": "As a cash equivalent, because digital assets can be traded at night and on weekends",
      "C": "As a distinct, high-risk growth or speculative sleeve, with explicit limits and monitoring",
      "D": "As a replacement for the fixed income allocation, because both have low volatility"
    },
    "answer": "C",
    "explanation": "Digital assets are volatile and have an uncertain role, so a distinct sleeve with a clear risk limit is easier to govern than a forced fit into an existing class. They are not low volatility, and their link to currencies is not stable.",
    "id": 966
  },
  {
    "domain": "crypto_allocation",
    "question": "Which operational control is most important when an institution holds digital assets through a third-party custodian?",
    "options": {
      "A": "Confirming the custodian segregates assets, is audited, and is regulated",
      "B": "Confirming that the custodian uses a single hot wallet for ease of withdrawal",
      "C": "Confirming that the custodian charges the lowest fee, whatever its method of holding assets",
      "D": "Confirming that the custodian lends the assets out to maximize income on the holdings"
    },
    "answer": "A",
    "explanation": "Segregation, regulation, and independent audits reduce the risk that client assets are lost or mixed with the custodian's own. Low fees do not make up for weak controls, and rehypothecation adds risk.",
    "id": 967
  },
  {
    "domain": "crypto_allocation",
    "question": "A cryptocurrency's price has fallen 70% from its peak over the past year. An investor wants a measure that captures this experience in a risk report. Which measure fits best?",
    "options": {
      "A": "Jensen's alpha, the return above the amount predicted by the market model",
      "B": "Treynor ratio, the excess return divided by the market beta",
      "C": "Information ratio, the active return divided by the tracking error",
      "D": "Maximum drawdown, the largest peak-to-trough decline over the period"
    },
    "answer": "D",
    "explanation": "Maximum drawdown reports the largest fall from a previous peak, which is the 70% decline here. The other measures compare returns to benchmarks or beta and do not describe peak-to-trough losses.",
    "id": 968
  },
  {
    "domain": "crypto_allocation",
    "question": "Which of the following is a reason that trading on crypto exchanges is open at all hours but that this does not eliminate liquidity risk?",
    "options": {
      "A": "Open trading hours mean that prices are set by a central bank at a fixed level",
      "B": "Exchanges are required by law to quote a price for large trades during stress",
      "C": "Order book depth can thin sharply in stress, so large trades can move prices",
      "D": "Liquidity is a concern for assets that trade during traditional business hours"
    },
    "answer": "C",
    "explanation": "Continuous trading does not guarantee deep markets. In stress, spreads widen and depth falls, and large orders can face significant slippage.",
    "id": 969
  },
  {
    "domain": "crypto_allocation",
    "question": "What is a key reason that many institutional investors prefer to hold exposure through regulated products rather than self-custody?",
    "options": {
      "A": "Regulated products allow investors to hold the private keys directly in their own name",
      "B": "Regulated products fit existing custody and governance rules despite added fees",
      "C": "Regulated products are free of fees, since the sponsors are not paid for their services",
      "D": "Regulated products remove price risk, since the issuer backs the value of the assets"
    },
    "answer": "B",
    "explanation": "Regulated vehicles slot into existing systems for custody, valuation, and reporting, which suits institutional governance. They still carry market risk, management fees, and operational dependence on the sponsor and custodian.",
    "id": 970
  },
  {
    "domain": "dlt",
    "question": "In a blockchain, each block contains the cryptographic hash of the previous block. What is the main effect of this design?",
    "options": {
      "A": "Altering an old block changes its hash and breaks all later links",
      "B": "Any participant can delete old blocks from the ledger to save storage space",
      "C": "One node can reverse transactions on its own",
      "D": "The network no longer needs a consensus mechanism"
    },
    "answer": "A",
    "explanation": "Because each block commits to the hash of its predecessor, tampering with an old block requires redoing every block after it. This is what makes the ledger tamper-evident, though consensus is still needed to agree on the chain.",
    "id": 971
  },
  {
    "domain": "dlt",
    "question": "A hash function such as SHA-256 is used in a blockchain. Which property is most important for linking blocks securely?",
    "options": {
      "A": "Different inputs give related outputs that allow the original input to be estimated",
      "B": "A small input change gives a different output, and the input cannot be recovered",
      "C": "Different inputs give related outputs that can be compared",
      "D": "The function can be reversed using a secret key"
    },
    "answer": "B",
    "explanation": "A cryptographic hash is deterministic, avalanche-like and one-way. These properties make tampering detectable and make it computationally hard to find a different input that matches a given output.",
    "id": 972
  },
  {
    "domain": "dlt",
    "question": "A network using proof of work requires miners to find a hash below a target. What does this requirement mainly achieve?",
    "options": {
      "A": "It makes adding a block costly, so rewriting history needs large computing power",
      "B": "It lets miners create blocks without checking the transactions that the blocks contain",
      "C": "It fixes the block interval at exactly ten minutes",
      "D": "It gives all miners the same reward on each block"
    },
    "answer": "A",
    "explanation": "Work is costly to produce but cheap to verify, which ties block creation to real resources. An attacker therefore needs substantial hash power to rewrite the chain.",
    "id": 973
  },
  {
    "domain": "dlt",
    "question": "An attacker controls 30% of a proof-of-work network's total hash rate and wants to reverse a confirmed payment by creating a longer chain. What is the most accurate assessment?",
    "options": {
      "A": "The attack succeeds because 30% is enough to control the ledger",
      "B": "The attack succeeds because nodes reject the honest chain once it falls behind",
      "C": "The attack is unlikely to succeed over time because honest miners produce blocks faster",
      "D": "The attack cannot be attempted at any level of hash rate"
    },
    "answer": "C",
    "explanation": "A majority attack generally requires more than 50% of hash power to outpace the honest chain in the long run, although smaller attackers can sometimes succeed over short stretches. At 30% the odds of overtaking several confirmations are small.",
    "id": 974
  },
  {
    "domain": "dlt",
    "question": "Under proof of stake, validators are chosen to propose blocks in proportion to the cryptocurrency they have locked up. What is the main purpose of slashing?",
    "options": {
      "A": "To pay validators extra rewards for producing blocks faster than other validators",
      "B": "To reduce the total supply for all holders equally",
      "C": "To penalize violations by destroying part of the validator's stake",
      "D": "To move stake from one validator to another"
    },
    "answer": "C",
    "explanation": "Slashing puts the staker's capital at risk if they behave dishonestly, which replaces the cost of electricity in proof of work with a cost of capital. Honest behavior therefore pays more than cheating.",
    "id": 975
  },
  {
    "domain": "dlt",
    "question": "Which statement best compares the energy use of proof of work and proof of stake?",
    "options": {
      "A": "Proof of stake uses far less energy since validators do not race to solve puzzles",
      "B": "Proof of stake uses more energy since validators run far more hardware",
      "C": "Both use the same energy since both rely on mining",
      "D": "Proof of work uses less energy since blocks arrive more slowly"
    },
    "answer": "A",
    "explanation": "Proof of stake replaces computational races with stake-weighted selection. This reduced electricity use by a large margin when Ethereum moved to proof of stake in 2022.",
    "id": 976
  },
  {
    "domain": "dlt",
    "question": "Bitcoin's block reward started at 50 BTC and halves every 210,000 blocks. How many BTC were issued per block after exactly three halvings?",
    "options": {
      "A": "12.5",
      "B": "3.125",
      "C": "7.5",
      "D": "6.25"
    },
    "answer": "D",
    "explanation": "The reward is 50 initially, 25 after the first halving, 12.5 after the second and 6.25 after the third. The figure 3.125 comes after the fourth halving, and 12.5 is the reward between the second and third halvings.",
    "id": 977
  },
  {
    "domain": "dlt",
    "question": "If Bitcoin blocks arrive on average every 10 minutes, about how many blocks are added per day?",
    "options": {
      "A": "24",
      "B": "288",
      "C": "144",
      "D": "1,440"
    },
    "answer": "C",
    "explanation": "A day has 1,440 minutes, and dividing by 10 minutes per block gives 144. The figure 288 corresponds to five-minute blocks, and 24 is the number of hours.",
    "id": 978
  },
  {
    "domain": "dlt",
    "question": "Bitcoin's first 210,000 blocks paid a reward of 50 BTC each. How many BTC were issued during that first period?",
    "options": {
      "A": "21 million",
      "B": "5.25 million",
      "C": "12.5 million",
      "D": "10.5 million"
    },
    "answer": "D",
    "explanation": "210,000 blocks times 50 BTC equals 10.5 million BTC, which is half of the eventual 21 million supply limit. Each later period issues half as much as the previous one.",
    "id": 979
  },
  {
    "domain": "dlt",
    "question": "A smart contract on a blockchain holds funds and releases them when a specified condition is met. Which feature gives the contract its automatic enforcement?",
    "options": {
      "A": "A paper legal agreement is signed by the two parties and filed",
      "B": "A third-party escrow agent approves each payment in turn",
      "C": "The code runs on the network and executes as written without an intermediary",
      "D": "The network's founders review each transaction by hand"
    },
    "answer": "C",
    "explanation": "A smart contract is code stored on a ledger and executed by nodes when conditions are met. This reduces reliance on intermediaries, but bugs in the code can still cause losses.",
    "id": 980
  },
  {
    "domain": "dlt",
    "question": "A smart contract needs the price of an asset from outside the blockchain to settle a loan. What component supplies this data?",
    "options": {
      "A": "An oracle",
      "B": "A validator",
      "C": "A miner",
      "D": "A wallet"
    },
    "answer": "A",
    "explanation": "Blockchains cannot read external data by themselves, so oracles feed off-chain information such as prices to contracts. Oracle failures or manipulation are a known risk for decentralized finance.",
    "id": 981
  },
  {
    "domain": "dlt",
    "question": "An investor holds a token that represents ownership of a unique digital item and cannot be swapped one-for-one with another token of the same contract. What type of token is this?",
    "options": {
      "A": "A non-fungible token",
      "B": "A stablecoin",
      "C": "A governance token",
      "D": "A utility token of identical units"
    },
    "answer": "A",
    "explanation": "Non-fungible tokens carry unique identifiers, so each is distinct. Fungible tokens, by contrast, are interchangeable units such as coins in the same currency.",
    "id": 982
  },
  {
    "domain": "dlt",
    "question": "A fiat-backed stablecoin issuer says each token is supported by reserves held in cash and short-term government securities. Which risk is most closely related to this design?",
    "options": {
      "A": "Mining reward halving risk, from falling issuance of new coins",
      "B": "Slashing risk on staked deposits, since validators may lose part of their stake",
      "C": "Block size limit risk from congestion on the network",
      "D": "Reserve and redemption risk, if reserves fall short or are hard to sell"
    },
    "answer": "D",
    "explanation": "A fiat-backed stablecoin depends on the quality, liquidity and transparency of its reserves, as well as the issuer's ability to honor redemptions. A run can occur if holders doubt the backing.",
    "id": 983
  },
  {
    "domain": "dlt",
    "question": "A user keeps cryptocurrency in a wallet that is never connected to the internet. How is this storage described?",
    "options": {
      "A": "Hot storage",
      "B": "Cold storage",
      "C": "Custodial staking",
      "D": "Off-chain settlement"
    },
    "answer": "B",
    "explanation": "Cold wallets keep private keys offline, which reduces exposure to online attacks but makes spending less convenient. Hot wallets stay connected and are more exposed to hacking.",
    "id": 984
  },
  {
    "domain": "dlt",
    "question": "In public-key cryptography as used on blockchains, what does control of a private key allow its holder to do?",
    "options": {
      "A": "Reverse any transaction recorded on the network",
      "B": "Set the fees that miners charge every user for including a transaction in a block",
      "C": "Sign transactions that spend funds at the matching address",
      "D": "Mint new coins on demand for the holder"
    },
    "answer": "C",
    "explanation": "The private key creates digital signatures that prove ownership to the network. Loss of the key means loss of access, and theft of the key means theft of the funds.",
    "id": 985
  },
  {
    "domain": "dlt",
    "question": "What is the difference between a hard fork and a soft fork?",
    "options": {
      "A": "A hard fork is not backward compatible, while a soft fork is accepted by old nodes",
      "B": "A hard fork reduces the block size, while a soft fork increases it",
      "C": "A hard fork is an accidental event, while a soft fork is planned",
      "D": "A hard fork affects wallets, while a soft fork affects miners"
    },
    "answer": "A",
    "explanation": "A hard fork can split the chain if some participants do not upgrade, as with the creation of Bitcoin Cash. A soft fork is compatible with non-upgraded nodes because it narrows what is valid.",
    "id": 986
  },
  {
    "domain": "dlt",
    "question": "In a permissioned blockchain, which feature differs most from a public permissionless blockchain like Bitcoin?",
    "options": {
      "A": "Transactions cannot be recorded in blocks without every node's approval",
      "B": "Participants are approved before they can validate or write to the ledger",
      "C": "The ledger is stored on a single computer owned by one firm",
      "D": "Anyone can join and mine without approval from the network"
    },
    "answer": "B",
    "explanation": "Permissioned networks restrict participation to known members, which supports privacy and governance but gives up some of the open censorship resistance of public chains.",
    "id": 987
  },
  {
    "domain": "dlt",
    "question": "The scalability trilemma suggests that a blockchain finds it hard to maximize which three properties at once?",
    "options": {
      "A": "Liquidity, volatility and regulation of the underlying cryptocurrency market",
      "B": "Decentralization, security and scalability",
      "C": "Privacy, taxation and supply",
      "D": "Speed, cost and block size"
    },
    "answer": "B",
    "explanation": "Improving throughput often requires larger blocks or fewer validators, which can reduce decentralization or security. Layer 2 and sharding are attempts to ease the trade-off.",
    "id": 988
  },
  {
    "domain": "dlt",
    "question": "A layer 2 network processes many transactions off the main chain and posts compressed results back to it. What is the main goal?",
    "options": {
      "A": "To raise throughput and cut fees while relying on the base chain for security",
      "B": "To replace the base chain's consensus mechanism with a central system",
      "C": "To remove all fees from the base chain for ordinary users",
      "D": "To eliminate the need for private keys by users"
    },
    "answer": "A",
    "explanation": "Layer 2 solutions such as rollups bundle transactions and inherit security from the main chain through the data they post. Throughput rises and fees fall without changing the base layer.",
    "id": 989
  },
  {
    "domain": "dlt",
    "question": "A user pays a variable fee, set by network demand and measured in small units of the native token, for including a transaction in a block on a smart contract platform. What is this fee commonly called?",
    "options": {
      "A": "A slashing penalty",
      "B": "A custody fee",
      "C": "A halving charge",
      "D": "A gas fee"
    },
    "answer": "D",
    "explanation": "Gas measures computational work on platforms such as Ethereum. Fees rise when blocks are crowded because users bid for limited space.",
    "id": 990
  },
  {
    "domain": "dlt",
    "question": "A decentralized exchange uses an automated market maker with a constant product rule x times y equals k. A pool holds 100 ETH and 200,000 USDC. A trader buys 10 ETH, ignoring fees. How much USDC does the trader pay, to the nearest dollar?",
    "options": {
      "A": "20,000 USDC",
      "B": "22,000 USDC",
      "C": "24,444 USDC",
      "D": "22,222 USDC"
    },
    "answer": "D",
    "explanation": "The product k is 100 x 200,000 = 20,000,000. After removing 10 ETH, the pool holds 90 ETH, so USDC must be 20,000,000 / 90 = 222,222. The trader paid 222,222 - 200,000 = 22,222 USDC. A price of 2,000 USDC per ETH would imply only 20,000, which ignores price impact.",
    "id": 991
  },
  {
    "domain": "dlt",
    "question": "In the constant product pool of 100 ETH and 200,000 USDC, what is the quoted spot price of ETH before any trade?",
    "options": {
      "A": "200 USDC per ETH",
      "B": "2,000 USDC per ETH",
      "C": "20,000 USDC per ETH",
      "D": "1,000 USDC per ETH"
    },
    "answer": "B",
    "explanation": "The spot price is the ratio of the reserves, 200,000 / 100 = 2,000 USDC per ETH. The executed price on a trade is worse because the trade moves the ratio.",
    "id": 992
  },
  {
    "domain": "dlt",
    "question": "A lending protocol on a blockchain requires borrowers to post more collateral than the loan amount and liquidates positions if collateral value falls too far. Why is overcollateralization used?",
    "options": {
      "A": "Regulators require borrowers to post collateral equal to a fixed ratio of 200%",
      "B": "Collateral values do not change over time in these protocols",
      "C": "Loans are repaid in fiat currency alone",
      "D": "Borrowers are anonymous and cannot be pursued, so collateral must cover price falls"
    },
    "answer": "D",
    "explanation": "Without credit checks or legal recourse, the protocol relies on excess collateral and automated liquidation to protect lenders. This is a key feature of decentralized finance.",
    "id": 993
  },
  {
    "domain": "dlt",
    "question": "An investor is considering a DeFi protocol whose code has not been audited. Which risk is most directly increased?",
    "options": {
      "A": "Interest rate parity risk, from gaps in currency forward pricing",
      "B": "Reinvestment risk on the coupons paid by bonds",
      "C": "Smart contract risk, such as bugs that allow funds to be drained",
      "D": "Currency conversion risk on salaries paid abroad"
    },
    "answer": "C",
    "explanation": "Unaudited code may contain flaws that attackers exploit, and funds sent to contracts are generally not recoverable. Audits reduce but do not eliminate the risk.",
    "id": 994
  },
  {
    "domain": "dlt",
    "question": "A validator on a proof-of-stake network that requires 32 tokens to run a full validator has only 10 tokens. Which option would let the holder still earn staking rewards?",
    "options": {
      "A": "Mining with a graphics card at home, after joining a proof-of-stake network",
      "B": "Waiting for the next halving to occur",
      "C": "Joining a staking pool or using a liquid staking service",
      "D": "Creating a fork of the chain"
    },
    "answer": "C",
    "explanation": "Pools aggregate smaller stakes to meet the minimum, but they add counterparty and smart contract risk. Mining belongs to proof of work chains.",
    "id": 995
  },
  {
    "domain": "dlt",
    "question": "Which statement best describes finality on a blockchain?",
    "options": {
      "A": "The moment a transaction is first submitted to a wallet for broadcast to nodes",
      "B": "The point when a transaction is treated as irreversible by probability or rule",
      "C": "The time at which the miner receives a reward",
      "D": "The date on which a token is first issued"
    },
    "answer": "B",
    "explanation": "Probabilistic finality in proof of work grows with each additional block, while some proof of stake networks offer explicit finality checkpoints. Settlement risk falls as finality is reached.",
    "id": 996
  },
  {
    "domain": "dlt",
    "question": "A double-spend attack attempts to:",
    "options": {
      "A": "Pay a transaction fee twice for one transfer by resubmitting the same payment",
      "B": "Use two private keys to sign one address",
      "C": "Stake the same tokens on two networks",
      "D": "Spend the same coins twice by reversing a confirmed transaction"
    },
    "answer": "D",
    "explanation": "Blockchains solve the double-spend problem by ordering transactions through consensus, so an attacker needs control of the network to undo a payment after goods have been delivered.",
    "id": 997
  },
  {
    "domain": "dlt",
    "question": "A node on a blockchain network stores a copy of the ledger and verifies new blocks. Why does this matter for the network?",
    "options": {
      "A": "Many independent nodes make it hard to alter the record undetected",
      "B": "Nodes set the market price of the token by voting on trades",
      "C": "Nodes keep the token price stable by buying it back whenever it starts to fall",
      "D": "Nodes make all transactions anonymous by default"
    },
    "answer": "A",
    "explanation": "Independent verification spreads trust across participants, so censorship or tampering by one actor is visible and rejected. The number and diversity of nodes contribute to decentralization.",
    "id": 998
  },
  {
    "domain": "dlt",
    "question": "A cross-chain bridge locks tokens on one blockchain and issues wrapped versions on another. What is a major risk of this arrangement?",
    "options": {
      "A": "Wrapped tokens earn a higher block reward than the original",
      "B": "A failure of the bridge can leave the wrapped tokens unbacked",
      "C": "The original blockchain stops producing new blocks while the bridge is open",
      "D": "Wrapped tokens lose the ability to be traded on exchanges"
    },
    "answer": "B",
    "explanation": "The locked assets become a concentrated target, and several large bridge exploits have occurred. The wrapped token is only as safe as the mechanism securing the reserves.",
    "id": 999
  },
  {
    "domain": "dlt",
    "question": "What best describes a Merkle tree in a blockchain block?",
    "options": {
      "A": "A list of wallet balances on the network sorted by size, updated each time a block is validated and confirmed",
      "B": "A tree of pairwise hashes up to one root, allowing compact inclusion proofs",
      "C": "A schedule of block rewards across the life of the chain",
      "D": "A ranking of the miners on the network by hash rate"
    },
    "answer": "B",
    "explanation": "Each pair of transaction hashes is hashed together repeatedly until one root hash remains, which is stored in the block header. A short proof can then show that a particular transaction belongs to the block.",
    "id": 1000
  }
];
