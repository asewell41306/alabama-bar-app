window.registerBarPack({
  cards: [
    {
      id: 1001,
      subject: "Evidence",
      q: "Present Sense Impression (FRE 803(1)): What makes a hearsay statement admissible under this exception?",
      a: "A statement describing or explaining an event or condition, made while or immediately after the declarant perceived it—regardless of whether the declarant is available."
    },
    {
      id: 1002,
      subject: "Contracts",
      q: "Firm Offer Rule (UCC § 2-205): When is an offer irrevocable without consideration?",
      a: "When a merchant offers to buy or sell goods in a signed writing that gives assurance it will be held open—irrevocable for the time stated (or a reasonable time), capped at 3 months."
    },
    {
      id: 1003,
      subject: "Torts",
      q: "Res Ipsa Loquitur: What two elements allow a jury to infer negligence without direct proof of breach?",
      a: "1) The accident is of a type that does not normally occur without negligence; AND 2) The instrumentality causing the injury was under the defendant's exclusive control."
    }
  ],

  quizzes: [
    {
      id: 2001,
      subject: "Evidence",
      q: "At a civil fraud trial, the plaintiff calls a witness to testify that the defendant's neighbor has a reputation in the community for dishonesty. Is this testimony admissible to show the defendant committed fraud?",
      options: [
        "Yes, because reputation evidence is always admissible in fraud cases.",
        "No, because character evidence is generally inadmissible in civil cases to prove conduct in conformity.",
        "Yes, if the defendant testifies first.",
        "No, unless the witness gives specific instances of dishonesty."
      ],
      correct: 1,
      exp: "Under FRE 404(a), character evidence is inadmissible to prove that on a particular occasion a person acted in accordance with that trait in a civil case (unless character is an essential element of a claim/defense, such as defamation or negligent entrustment).",
      trap: "Choice C confuses substantive character evidence with impeachment of a testifying witness's character for truthfulness under FRE 608."
    }
  ],

  mee: [
    {
      subject: "Real Property",
      prompt: "Seller signed a valid written contract to sell Greenacre to Buyer for $200,000, closing in 30 days. Ten days before closing, a lightning strike burned down the house on Greenacre without fault by either party. Buyer demands to cancel the contract and recover his $20,000 deposit. Who bears the risk of loss under the majority rule?",
      issues: [
        "Equitable Conversion: Once a valid land sale contract is signed, equitable title passes to Buyer while Seller holds legal title as security.",
        "Risk of Loss (Majority Rule): Under equitable conversion, Buyer bears the risk of casualty loss between contract signing and closing.",
        "Result: Buyer must still pay the $200,000 purchase price (though Seller must credit any insurance proceeds received)."
      ]
    }
  ],

  mpt: []
});
