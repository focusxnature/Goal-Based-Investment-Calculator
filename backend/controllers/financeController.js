export const calculateGoal = async (req, res) => {
  try {
    const { goalName, currentCost, years, inflationRate, expectedReturn } = req.body;

    // STEP 1 – FUTURE GOAL VALUE
    // FutureGoalValue = PresentCost × (1 + InflationRate)^Years
    const inflation = inflationRate / 100;
    const futureGoalValue = currentCost * Math.pow(1 + inflation, years);

    // STEP 2 – REQUIRED MONTHLY SIP
    // Monthly return rate: r = AnnualReturn / 12
    // Total months: n = Years × 12
    // SIP = FV × r / ((1 + r)^n − 1)(1 + r)
    const annualReturn = expectedReturn / 100;
    const r = annualReturn / 12;
    const n = years * 12;

    let requiredSIP = 0;
    if (r > 0) {
      requiredSIP = (futureGoalValue * r) / ((Math.pow(1 + r, n) - 1) * (1 + r));
    } else {
      requiredSIP = futureGoalValue / n;
    }

    // SCENARIO COMPARISON (8%, 10%, 12%)
    const scenarios = [8, 10, 12].map(rate => {
      const scenarioR = rate / 100 / 12;
      let sip = 0;
      if (scenarioR > 0) {
        sip = (futureGoalValue * scenarioR) / ((Math.pow(1 + scenarioR, n) - 1) * (1 + scenarioR));
      } else {
        sip = futureGoalValue / n;
      }
      return { rate, sip: Math.round(sip) };
    });

    res.status(200).json({
      success: true,
      data: {
        goalName,
        futureGoalValue: Math.round(futureGoalValue),
        requiredSIP: Math.round(requiredSIP),
        totalInvestment: Math.round(requiredSIP * n),
        scenarios
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Calculation error',
      error: error.message
    });
  }
};
