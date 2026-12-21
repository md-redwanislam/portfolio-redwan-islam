import mongoose, { Schema } from "mongoose";
import { Project } from "../types";

const dataSchema = new Schema<Project>(
  {
    label: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    banner: {
      type: String,
      required: true,
    },
    liveLink: {
      type: String,
      required: true,
    },
    overview: {
      type: String,
      required: true,
    },
    details: {
      type: String,
      required: true,
    },
    coreFeatures: {
      type: [String],
      required: true,
    },
    technologyStack: {
      type: String,
      required: true,
    },
    administrationExperience: {
      type: String,
      required: true,
    },
    projectHighlights: {
      type: [String],
      required: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "admins",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const ProjectModel = mongoose.model<Project>("projects", dataSchema);
