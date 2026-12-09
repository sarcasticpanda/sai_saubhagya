/**
 * Transparent hand poses derived from the owner's handoff frames. Each pair
 * shares one fixed scene position; only opacity changes when fingers open or
 * close, so the wrist and sleeve cannot jump between poses.
 */
export function OfferHand({ className = '' }) {
  return (
    <g className={className}>
      <image
        className="ho-give-closed"
        href="/images/handover-giver.webp"
        x="-40" y="-7" width="455" height="146"
        preserveAspectRatio="none"
      />
      <image
        className="ho-give-open"
        href="/images/handover-giver-open.webp"
        x="-40" y="-7" width="455" height="150"
        preserveAspectRatio="none"
        opacity="0"
      />
    </g>
  );
}

export function ReceiveHand({ className = '' }) {
  return (
    <g className={className} opacity="0">
      <image
        className="ho-take-open"
        href="/images/handover-receiver-open.webp"
        x="406" y="-31" width="455" height="194"
        preserveAspectRatio="none"
      />
      <image
        className="ho-take-closed"
        href="/images/handover-receiver.webp"
        x="406" y="-36" width="455" height="207"
        preserveAspectRatio="none"
        opacity="0"
      />
    </g>
  );
}
