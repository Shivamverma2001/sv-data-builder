import React from "react";

const disclaimerText = [
  "This Consolidated Statement has been produced for the recipient by Alpha Capital (DIFC) Limited (\"ACL\") and is provided for Information/ discussion purposes only and does not replace/ supersede the Statement received by you from your respective Banks. This consolidation is based on data feeds received from the respective banks/ custodians and ACL cannot be held liable for any discrepancy in the information contained in this Statement.",
  "Account balances, security holdings, valuations and currency exchange rates in this portfolio statement are dependent on the date and time of its creation. All the stated valuations of the portfolio are based on approximate prices and market values supplied by information sources commonly used by banks. All the stated valuations shall only be regarded as guidelines. They are not binding for ACL or the custodian bank in any way and does not oblige neither ACL nor the custodian bank to buy or sell at these prices/values. The custodian, pending transactions as well as potential pledges and/or assignments of asset values are not specifically designated. This portfolio statement is not signed. It is unaudited and may be subject to alteration or correction. Therefore, we kindly ask you to examine this portfolio statement and inform us in writing within four weeks in the event of any discrepancies. The present portfolio statement supersedes and cancels prior versions (if any).",
  "This document may contain information obtained from third parties, including ratings from rating agencies such as Standard & Poor's, Moody's, Fitch and other similar rating agencies. Reproduction and distribution of third-party content in any form is prohibited except with the prior written permission of the related third-party. Third-party content providers do not guarantee the accuracy, completeness, timeliness, or availability of any information, including ratings, and are not responsible for any errors or omissions (negligent or otherwise), regardless of the cause, or for the results obtained from the use of such content. Third-party content providers give no express or implied warranties, including, but not limited to, any warranties of merchantability or fitness for a particular purpose or use. Third-party content providers shall not be liable for any direct, indirect, incidental, exemplary, compensatory, punitive, special, or consequential damages, costs, expenses, legal fees, or losses (including lost income or profits and opportunity costs) in connection with any use of their content, including ratings. Credit ratings are statements of opinions and are not statements of fact or recommendations to purchase, hold or sell financial instruments. They do not address the market value of financial instruments or the suitability of financial instruments for investment purposes and should not be relied on as investment advice.",
  "Every investment involves risk, especially with regard to fluctuations in value and return. Historical results and financial market scenarios are no guarantee of future performance. Investments in foreign currencies involve the additional risk that the foreign currency might lose value against the investor's reference currency.",
  "Allocation by currency is reported based on the denomination currency of the financial instruments and not of the risk currency of the underlying securities. Differences between the reported denomination currency of the financial instruments and the economic currency exposure may therefore arise (for instance if a financial instrument is invested in various currency underlying's). Consequently, currency exposures may not accurately reflect effective currency risks.",
  "The document is expressly not intended for persons who, due to their nationality or place of residence, are not permitted access to such information under local law. This document is not suitable for tax purposes. It does not constitute an offer or a recommendation to buy or sell financial instruments or banking services."
];

export const DisclaimersHorizontalLayout = ({
  containerSize,
}: {
  containerSize: { width: number; height: number };
}) => {
  const width = containerSize.width;
  let padding = "p-6";
  let fontSize = "text-base";
  let headingSize = "text-2xl";
  let gap = "gap-4";
  let lineHeight = "leading-relaxed";

  if (width < 400) {
    padding = "p-2";
    fontSize = "text-xs";
    headingSize = "text-lg";
    gap = "gap-2";
    lineHeight = "leading-tight";
  } else if (width < 700) {
    padding = "p-4";
    fontSize = "text-xs";
    headingSize = "text-lg";
    gap = "gap-3";
    lineHeight = "leading-normal";
  }

  return (
    <div className={`flex flex-col w-full h-full bg-white text-gray-800 ${padding} ${gap} ${lineHeight}`}
      style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
    >
      <div className={`font-bold mb-2 ${headingSize}`} style={{ borderBottom: "3px solid #1a365d", width: "fit-content" }}>
        Disclaimer
      </div>
      {disclaimerText.map((text, idx) => (
        <p key={idx} style={{ fontSize: '7px' }} className="text-gray-400">
        {text}
      </p>      
      ))}
    </div>
  );
};

export const DisclaimersVerticalLayout = ({
  containerSize,
}: {
  containerSize: { width: number; height: number };
}) => {
  // Use the same style as horizontal for now, but align items to center for vertical
  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <DisclaimersHorizontalLayout containerSize={containerSize} />
    </div>
  );
}; 