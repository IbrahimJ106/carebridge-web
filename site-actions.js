// Registers CareBridge Web's operations with the browser agent runtime.
// Only names listed in agent-manifest.json under "actions.agentTools" become
// model tools (named website_<name>).
import { App } from "./script.js";

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.readDirectoryAction());
    actions.register(SiteActions.addToCarePlanAction());
    actions.register(SiteActions.updateCarePlanAction());
    actions.register(SiteActions.requestDemoAppointmentAction());
  }

  static readDirectoryAction() {
    return {
      name: "get_directory_state",
      description: "Read the full community resource directory (ids, names, cities, categories, cost tiers, walk-in and wheelchair accessibility, languages, hours, services, addresses, notes), the visitor's current Personal Care Plan (with its version and checklist), the latest demo appointment in this tab, today's date, and the site's policies. Call this before answering questions about centers, hours, accessibility, or care plan state.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },
      execute: () => App.page.getState()
    };
  }

  static addToCarePlanAction() {
    return {
      name: "add_to_care_plan",
      description: "Call only when the visitor asks to save or add a community center to their Personal Care Plan. Uses a centerId from website_get_directory_state. Returns the updated carePlan with its new version, or ok false with a reason. Does not submit an appointment.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["centerId"],
        properties: {
          centerId: {
            type: "string",
            enum: App.page.catalogIds(),
            description: "The center id from website_get_directory_state."
          }
        }
      },
      execute: (args) => App.page.addToCarePlan(args.centerId)
    };
  }

  static updateCarePlanAction() {
    return {
      name: "update_care_plan",
      description: "Call only when the visitor asks to remove saved centers from their Personal Care Plan or check/uncheck items on their Visit Preparation Checklist. Returns the updated carePlan with its new version, or ok false with a reason.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          removeCenterIds: {
            type: "array",
            description: "Center ids to remove from the Personal Care Plan.",
            items: {
              type: "string",
              enum: App.page.catalogIds()
            }
          },
          checklistUpdates: {
            type: "array",
            description: "Checklist items to mark done or not done.",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["id", "done"],
              properties: {
                id: {
                  type: "string",
                  enum: App.page.checklistIds(),
                  description: "Checklist item id from website_get_directory_state."
                },
                done: {
                  type: "boolean",
                  description: "Whether the preparation item is completed."
                }
              }
            }
          }
        }
      },
      execute: (args) => App.page.updateCarePlan(args)
    };
  }

  static requestDemoAppointmentAction() {
    return {
      name: "request_demo_appointment",
      description: "Submit a simulated demo appointment request at one community center. First ask the visitor for their name, the center, visit type, preferred date (YYYY-MM-DD, today or later), and preferred time slot. In the same turn before calling this, call website_get_directory_state to read the current carePlan.version for expectedVersion and verify the center's daysOpen and hours. The browser shows a confirmation dialog before anything runs. No real medical record or payment is created.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["centerId", "visitorName", "visitType", "preferredDate", "preferredSlot", "expectedVersion"],
        properties: {
          centerId: {
            type: "string",
            enum: App.page.catalogIds(),
            description: "Center id from website_get_directory_state."
          },
          visitorName: {
            type: "string",
            maxLength: 80,
            description: "The visitor's name."
          },
          visitType: {
            type: "string",
            enum: Object.keys(App.VISIT_TYPES),
            description: "Type of visit requested."
          },
          preferredDate: {
            type: "string",
            maxLength: 10,
            description: "Preferred visit date in YYYY-MM-DD format (today or later)."
          },
          preferredSlot: {
            type: "string",
            enum: App.TIME_SLOTS,
            description: "Preferred time slot."
          },
          notes: {
            type: "string",
            maxLength: 200,
            description: "Optional accessibility or language notes."
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "The latest carePlan.version read in this turn from website_get_directory_state."
          }
        }
      },
      execute: (args) => App.page.requestAppointment(args)
    };
  }
}

export const registerActions = SiteActions.registerActions;
