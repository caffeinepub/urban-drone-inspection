import Text "mo:core/Text";
import Time "mo:core/Time";
import List "mo:core/List";
import Order "mo:core/Order";
import Int "mo:core/Int";

actor {
  type Submission = {
    name : Text;
    email : Text;
    phone : Text;
    projectType : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module Submission {
    public func compare(a : Submission, b : Submission) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  let submissionsList = List.empty<Submission>();

  public shared ({ caller }) func submitLead(name : Text, email : Text, phone : Text, projectType : Text, message : Text) : async () {
    let newSubmission : Submission = {
      name;
      email;
      phone;
      projectType;
      message;
      timestamp = Time.now();
    };

    submissionsList.add(newSubmission);
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    submissionsList.toArray().sort();
  };
};
