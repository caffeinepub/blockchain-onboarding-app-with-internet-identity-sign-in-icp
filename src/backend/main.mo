import Map "mo:core/Map";
import Principal "mo:core/Principal";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Migration "migration";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

// Migration via with clause until next upgrade
(with migration = Migration.run)
actor {
  type OnboardingProgress = {
    currentStep : Nat;
    completed : Bool;
  };

  type QuizResult = {
    score : Nat;
    totalQuestions : Nat;
  };

  public type EnhancedGuestbookEntry = {
    user : Principal;
    message : Text;
    timestamp : Time.Time;
    displayName : Text;
    score : Nat;
    totalQuestions : Nat;
  };

  public type UserProfile = {
    name : Text;
  };

  // Persistent storage for onboarding progress and quiz results
  let onboardingProgress = Map.empty<Principal, OnboardingProgress>();
  let quizResults = Map.empty<Principal, QuizResult>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Guestbook entries stored in a List
  let guestbookEntries = List.empty<EnhancedGuestbookEntry>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func saveOnboardingProgress(progress : OnboardingProgress) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save progress");
    };
    onboardingProgress.add(caller, progress);
  };

  public query ({ caller }) func getOnboardingProgress(user : Principal) : async ?OnboardingProgress {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own progress");
    };
    onboardingProgress.get(user);
  };

  public shared ({ caller }) func saveQuizResult(result : QuizResult) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save quiz results");
    };
    quizResults.add(caller, result);
  };

  public query ({ caller }) func getQuizResult(user : Principal) : async ?QuizResult {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own quiz results");
    };
    quizResults.get(user);
  };

  public shared ({ caller }) func addGuestbookEntry(message : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be signed in to post messages");
    };

    // Retrieve display name from user profile
    let displayName = switch (userProfiles.get(caller)) {
      case (null) { "Anonymous" };
      case (?profile) { profile.name };
    };

    // Retrieve score from quiz results or set default values
    let (score, totalQuestions) = switch (quizResults.get(caller)) {
      case (null) { (0, 0) };
      case (?result) { (result.score, result.totalQuestions) };
    };

    let entry : EnhancedGuestbookEntry = {
      user = caller;
      message;
      timestamp = Time.now();
      displayName;
      score;
      totalQuestions;
    };
    guestbookEntries.add(entry);
  };

  public query ({ caller }) func getGuestbookEntries(limit : Nat) : async [EnhancedGuestbookEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be signed in to view messages");
    };
    let totalEntries = guestbookEntries.size();
    let entriesToTake = if (totalEntries < limit) { totalEntries } else { limit };

    guestbookEntries.toArray().sliceToArray(0, entriesToTake);
  };

  // Fallback query returns entries with embedded scores if sorting/filtering is implemented on the TypeScript frontend side
  public query ({ caller }) func getGuestbookEntriesWithScores() : async [EnhancedGuestbookEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be signed in to view messages");
    };
    guestbookEntries.toArray();
  };

};
