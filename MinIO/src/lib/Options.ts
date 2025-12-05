export type Option = { value: string | number; label: string };
export type OptionKey = "value" | "label";

export default class Options {
  private constructor() {}

  public static init = (): Options => new Options();

  // ------------------------------------------------------------------------------------------------------------------
  public static find = (item: string | number, opts: Option[], key: OptionKey): Option | null => {
    switch (key) {
      case "label":
        return opts.find((o) => o.label === item) || null;

      case "value":
        return opts.find((o) => o.value === item) || null;
    }
  };

  public static flatten = (opts: Option[], key: OptionKey): (string | number)[] => {
    switch (key) {
      case "label":
        return opts.map((o) => o.label);

      case "value":
        return opts.map((o) => o.value);
    }
  };

  public static fromString = (strings: string[]): Option[] => strings.map((s) => ({ value: s, label: s }));

  public value = (): {} => ({});
}
