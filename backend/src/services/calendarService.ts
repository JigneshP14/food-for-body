export const calendarService = {
  createEvent: async (provider: "google" | "outlook", appointmentId: string) => ({
    provider,
    externalEventId: `${provider}-${appointmentId}`
  })
};
