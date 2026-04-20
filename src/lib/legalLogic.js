import { laws } from "@/data/laws";
export function searchLaws(q) {
    const query = q.trim().toLowerCase();
    if (!query)
        return [];
    const tokens = query.split(/\s+/);
    const scored = laws.map((law) => {
        const haystack = [
            law.section, law.title, law.category, law.simpleExplanation,
            law.example, ...law.keywords,
        ].join(" ").toLowerCase();
        let score = 0;
        for (const t of tokens) {
            if (!t)
                continue;
            if (law.section.toLowerCase().includes(t))
                score += 10;
            if (law.title.toLowerCase().includes(t))
                score += 5;
            if (law.keywords.some((k) => k.includes(t)))
                score += 4;
            if (haystack.includes(t))
                score += 1;
        }
        return { law, score };
    });
    return scored.filter((s) => s.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((s) => s.law);
}
const SCAM_SIGNALS = [
    { regex: /\b(otp|pin|cvv|password)\b/i, weight: 4, reason: "Asking for OTP/PIN/CVV — banks never do this." },
    { regex: /\b(kyc|verify|deactivat|suspended)\b/i, weight: 3, reason: "Fake 'KYC / account suspended' pretext is a classic scam pattern." },
    { regex: /\b(lottery|prize|won|gift|reward)\b/i, weight: 3, reason: "Unsolicited prize / lottery messages are almost always fraud." },
    { regex: /\b(anydesk|teamviewer|screen ?share|quick ?support)\b/i, weight: 5, reason: "Asking to install screen-sharing apps is a major red flag." },
    { regex: /\b(urgent|immediately|within \d+ (min|hour))\b/i, weight: 2, reason: "Artificial urgency is used to bypass your judgment." },
    { regex: /\b(upi|gpay|phonepe|paytm) (request|collect|link)\b/i, weight: 3, reason: "UPI 'collect requests' debit your account — they don't credit it." },
    { regex: /\b(job|work from home).*(deposit|registration fee|security)/i, weight: 4, reason: "Genuine jobs never ask candidates for money." },
    { regex: /\b(crypto|bitcoin|usdt|forex).*(double|guaranteed|profit)/i, weight: 4, reason: "'Guaranteed' crypto/forex returns are fraud." },
    { regex: /\b(loan).*(advance|processing) fee/i, weight: 4, reason: "Advance-fee loan offers are illegal under RBI rules." },
    { regex: /\b(police|cbi|customs).*(parcel|case|warrant).*(pay|fine|settle)/i, weight: 5, reason: "'Digital arrest' / fake police calls — agencies never demand money over phone." },
];
const LEGAL_SIGNALS = [
    { regex: /\b(written notice|registered post|email)\b/i, weight: 2, reason: "Written / formal communication suggests a legitimate process." },
    { regex: /\b(court|tribunal|magistrate|summons)\b/i, weight: 2, reason: "Reference to court/tribunal indicates a legal process — verify the document." },
    { regex: /\b(invoice|receipt|gst|tax)\b/i, weight: 1, reason: "Documented transaction — keep records safe." },
];
export function analyzeScam(text) {
    const t = text.trim();
    if (!t) {
        return { verdict: "unclear", confidence: 0, reasons: [], relatedLaws: [], recommendedActions: [] };
    }
    let scamScore = 0;
    let legalScore = 0;
    const reasons = [];
    for (const s of SCAM_SIGNALS) {
        if (s.regex.test(t)) {
            scamScore += s.weight;
            reasons.push("⚠️ " + s.reason);
        }
    }
    for (const s of LEGAL_SIGNALS) {
        if (s.regex.test(t)) {
            legalScore += s.weight;
            reasons.push("ℹ️ " + s.reason);
        }
    }
    const net = scamScore - legalScore;
    let verdict;
    if (net >= 6)
        verdict = "likely-scam";
    else if (net >= 3)
        verdict = "suspicious";
    else if (net <= -2 && legalScore > 0)
        verdict = "likely-legal";
    else
        verdict = scamScore > 0 ? "suspicious" : "unclear";
    const confidence = Math.min(100, Math.round((Math.abs(net) / 10) * 100) + (reasons.length ? 20 : 0));
    // related laws via keyword search
    const lawHits = new Set();
    if (/upi|otp|kyc|online|crypto|loan/i.test(t)) {
        laws.filter((l) => /cyber|fraud|cheating/i.test(l.category) || l.section.includes("66D") || l.section.includes("420"))
            .forEach((l) => lawHits.add(l));
    }
    if (/police|arrest|fir|station/i.test(t)) {
        laws.filter((l) => l.section.startsWith("Article 22") || l.section.startsWith("CrPC"))
            .forEach((l) => lawHits.add(l));
    }
    if (/landlord|rent|evict|deposit/i.test(t)) {
        laws.filter((l) => l.category === "Tenancy").forEach((l) => lawHits.add(l));
    }
    if (lawHits.size === 0 && verdict !== "likely-legal") {
        laws.filter((l) => l.section === "IPC 420" || l.section === "IT Act 66D").forEach((l) => lawHits.add(l));
    }
    const recommendedActions = [];
    if (verdict === "likely-scam" || verdict === "suspicious") {
        recommendedActions.push("Do NOT share OTP, PIN, CVV, or passwords with anyone.");
        recommendedActions.push("If money was lost, call cyber helpline 1930 immediately.");
        recommendedActions.push("Report at cybercrime.gov.in with all screenshots.");
        recommendedActions.push("Inform your bank to freeze the transaction.");
        recommendedActions.push("File an FIR at the nearest police station — it is your right.");
    }
    else if (verdict === "likely-legal") {
        recommendedActions.push("Verify the document/notice with an advocate.");
        recommendedActions.push("Respond in writing within the deadline mentioned.");
        recommendedActions.push("Keep all communication records.");
    }
    else {
        recommendedActions.push("Share more details — names, channel (call/SMS/email), exact wording.");
        recommendedActions.push("When in doubt, do nothing and consult a lawyer (free legal aid via DLSA).");
    }
    return {
        verdict,
        confidence,
        reasons,
        relatedLaws: Array.from(lawHits).slice(0, 4),
        recommendedActions,
    };
}
export function explainCase(text) {
    const t = text.toLowerCase();
    const matched = new Set();
    const rights = [];
    const steps = [];
    const add = (filter) => laws.filter(filter).forEach((l) => matched.add(l));
    if (/\b(police|arrest|custody|station|fir)\b/.test(t)) {
        add((l) => ["Article 22", "Article 21", "CrPC 154"].includes(l.section));
        rights.push("Right to know reason of arrest and consult a lawyer.");
        rights.push("Right to file a Zero FIR at any police station.");
        steps.push("Note officer's name, badge, and station.");
        steps.push("Demand a written copy of the FIR (free).");
    }
    if (/\b(landlord|rent|evict|deposit|tenant)\b/.test(t)) {
        add((l) => l.category === "Tenancy");
        rights.push("Right to written notice before eviction.");
        rights.push("Right to refund of security deposit.");
        steps.push("Send a legal notice through a lawyer.");
        steps.push("Approach Rent Control Tribunal or civil court.");
    }
    if (/\b(boss|salary|fire|terminat|workplace|harassment|office)\b/.test(t)) {
        add((l) => /498A|354/.test(l.section));
        rights.push("Right to timely wages and PF.");
        rights.push("Right to safe workplace under PoSH Act 2013.");
        steps.push("Document everything in writing.");
        steps.push("File complaint with HR / Internal Committee or Labour Commissioner.");
    }
    if (/\b(scam|fraud|cheat|upi|otp|online|phishing|loan)\b/.test(t)) {
        add((l) => /66D|420/.test(l.section));
        rights.push("Right to report at cybercrime.gov.in and call 1930.");
        rights.push("Bank must reverse fraudulent transaction if reported in 3 working days.");
        steps.push("Call 1930 within the 'golden hour'.");
        steps.push("File FIR + report at cybercrime.gov.in.");
    }
    if (/\b(refund|product|defective|warranty|amazon|flipkart|ecommerce)\b/.test(t)) {
        add((l) => l.section.startsWith("Consumer"));
        rights.push("Right to refund / replacement under Consumer Protection Act 2019.");
        steps.push("Send a written complaint to seller, then file at edaakhil.nic.in.");
    }
    if (/\b(dowry|husband|in-laws|domestic|abuse|cruelty)\b/.test(t)) {
        add((l) => l.section === "IPC 498A" || l.category === "Crimes against women");
        rights.push("Right to protection under Domestic Violence Act, 2005.");
        rights.push("Right to free legal aid and shelter.");
        steps.push("Call 181 (Women helpline) or 112.");
        steps.push("Approach Mahila Police Station or Protection Officer.");
    }
    if (/\b(challan|traffic|helmet|license|bike|car)\b/.test(t)) {
        add((l) => l.category === "Traffic");
        rights.push("Only ASI or above can issue challans; digital DL/RC are valid.");
        steps.push("Insist on e-challan; pay online via Parivahan portal.");
    }
    if (matched.size === 0) {
        rights.push("Your fundamental rights apply (Articles 14, 19, 21, 22).");
        rights.push("You always have the right to legal representation.");
        steps.push("Document the situation with dates and evidence.");
        steps.push("Consult a lawyer — free legal aid available via DLSA (nalsa.gov.in).");
    }
    return { matchedLaws: Array.from(matched).slice(0, 5), rights, nextSteps: steps };
}
