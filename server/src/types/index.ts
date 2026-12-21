import { Document, Types } from "mongoose";

export interface Admin extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  profilePic: string;
  created_at: Date;
  updated_at: Date;
}

export interface Project extends Document {
  _id: Types.ObjectId;
  label: string;
  title: string;
  banner: string;
  liveLink: string;
  overview: string;
  details: string;
  coreFeatures: string[];
  technologyStack: string;
  administrationExperience: string;
  projectHighlights: string[];
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomError extends Error {
  statusCode: number;
}
