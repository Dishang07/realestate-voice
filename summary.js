export function generateSummary(state) {
  return {
    caller_name: state.caller_name,
    caller_phone: state.caller_phone,
    intent: state.intent || "other",
    location: state.location || "",
    budget_min: state.budget_min,
    budget_max: state.budget_max,
    bedrooms: state.bedrooms,
    move_in_date: state.move_in_date,
    preferences: state.preferences,
    shortlisted_listings: state.shortlisted_listings,
    appointment: state.appointment,
    handoff_required: state.handoff_required,
    handoff_reason: state.handoff_reason,
    notes: state.notes
  };
}
