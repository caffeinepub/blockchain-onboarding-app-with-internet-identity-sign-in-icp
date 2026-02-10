import Iter "mo:core/Iter";
import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

module {
  type OnboardingProgress = {
    currentStep : Nat;
    completed : Bool;
  };

  type QuizResult = {
    score : Nat;
    totalQuestions : Nat;
  };

  type OldGuestbookEntry = {
    user : Principal.Principal;
    message : Text;
    timestamp : Time.Time;
    displayName : Text;
  };

  type NewGuestbookEntry = {
    user : Principal.Principal;
    message : Text;
    timestamp : Time.Time;
    displayName : Text;
    score : Nat;
    totalQuestions : Nat;
  };

  type UserProfile = {
    name : Text;
  };

  type OldActor = {
    onboardingProgress : Map.Map<Principal.Principal, OnboardingProgress>;
    quizResults : Map.Map<Principal.Principal, QuizResult>;
    userProfiles : Map.Map<Principal.Principal, UserProfile>;
    guestbookEntries : List.List<OldGuestbookEntry>;
  };

  type NewActor = {
    onboardingProgress : Map.Map<Principal.Principal, OnboardingProgress>;
    quizResults : Map.Map<Principal.Principal, QuizResult>;
    userProfiles : Map.Map<Principal.Principal, UserProfile>;
    guestbookEntries : List.List<NewGuestbookEntry>;
  };

  // Set default values for old version
  public func run(old : OldActor) : NewActor {
    let migratedEntries = old.guestbookEntries.map<OldGuestbookEntry, NewGuestbookEntry>(
      func(oldEntry) {
        {
          oldEntry with
          score = 0;
          totalQuestions = 0;
        };
      }
    );
    {
      old with
      guestbookEntries = migratedEntries
    };
  };
};
