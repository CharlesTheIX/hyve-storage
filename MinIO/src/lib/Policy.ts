import Validation from "./Validation.js";

export type BucketPolicy = {
  Version: string;
  Statement: BucketPolicyStatement[];
};

export type BucketPolicyStatement = {
  Sid?: string;
  Effect: "Allow" | "Deny";
  Action: string | string[];
  Resource: string | string[];
  Condition?: Record<string, any>;
  Principal: { AWS: string | string[] } | "*";
};

export type PolicyItem = {
  sid?: string;
  effect: string;
  condition?: any;
  action: string | string[];
  resource: string | string[];
  principal: string | string[];
};

export default class Policy {
  private _version: string;
  private _items: PolicyItem[];

  private constructor(policies: PolicyItem[], version?: string) {
    this._version = version || "2012-10-17";
    this._items = policies.map((p) => {
      const { action, condition, effect, principal, resource, sid } = p;
      const i: PolicyItem = { action, effect, principal, resource };
      if (sid) i.sid = sid;
      if (condition) i.condition = condition;
      return i;
    });
  }

  public static init = (policies: PolicyItem[], version?: string): Policy => new Policy(policies, version);

  // ------------------------------------------------------------------------------------------------------------------
  public get items() {
    return this._items;
  }

  public get version() {
    return this._version;
  }

  // ------------------------------------------------------------------------------------------------------------------
  public static generateBasePolicy = (bkt_name: string): Policy => {
    const principal = "*";
    const effect = "Allow";
    const version = "2012-10-17";
    const items: PolicyItem[] = [
      {
        effect,
        principal,
        action: ["s3:ListBucket"],
        resource: [`arn:aws:s3:::${bkt_name}`],
      },
      {
        effect,
        principal,
        action: ["s3:PutObject"],
        resource: [`arn:aws:s3:::${bkt_name}/*`],
      },
    ];
    return new Policy(items, version);
  };

  public stringify = (): string | null => {
    const policy: BucketPolicy = { Statement: [], Version: this._version };
    this._items.forEach((i) => {
      const { sid, effect, condition, action, resource, principal } = i;
      const statement: BucketPolicyStatement = {
        Action: action,
        Resource: resource,
        Effect: effect === "Allow" ? "Allow" : "Deny",
        Principal: principal === "*" ? "*" : { AWS: principal },
      };
      if (sid) statement.Sid = sid;
      if (condition) statement.Condition = condition;
      policy.Statement.push(statement);
    });
    const v = Validation.stringifyJSON(policy);
    if (v.err || !v.data) return null;
    return v.data;
  };

  public value = (): { items: PolicyItem[]; version?: string } => ({ version: this._version, items: this._items });
}
