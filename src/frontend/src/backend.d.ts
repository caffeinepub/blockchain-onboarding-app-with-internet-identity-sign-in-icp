import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface OnboardingProgress {
    completed: boolean;
    currentStep: bigint;
}
export interface QuizResult {
    score: bigint;
    totalQuestions: bigint;
}
export type Time = bigint;
export interface EnhancedGuestbookEntry {
    displayName: string;
    user: Principal;
    score: bigint;
    totalQuestions: bigint;
    message: string;
    timestamp: Time;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addGuestbookEntry(message: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getGuestbookEntries(limit: bigint): Promise<Array<EnhancedGuestbookEntry>>;
    getGuestbookEntriesWithScores(): Promise<Array<EnhancedGuestbookEntry>>;
    getOnboardingProgress(user: Principal): Promise<OnboardingProgress | null>;
    getQuizResult(user: Principal): Promise<QuizResult | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveOnboardingProgress(progress: OnboardingProgress): Promise<void>;
    saveQuizResult(result: QuizResult): Promise<void>;
}
