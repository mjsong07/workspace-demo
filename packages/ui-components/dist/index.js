import { openBlock as s, createElementBlock as l, normalizeClass as a, renderSlot as i } from "vue";
const c = (t, n) => {
  const e = t.__vccOpts || t;
  for (const [o, r] of n)
    e[o] = r;
  return e;
}, d = {
  __name: "MyButton",
  props: {
    type: {
      type: String,
      default: "primary",
      validator: (t) => ["primary", "secondary", "danger"].includes(t)
    },
    size: {
      type: String,
      default: "medium",
      validator: (t) => ["small", "medium", "large"].includes(t)
    }
  },
  emits: ["click"],
  setup(t) {
    return (n, e) => (s(), l("button", {
      class: a(["my-button", [t.type, t.size]]),
      onClick: e[0] || (e[0] = (o) => n.$emit("click"))
    }, [
      i(n.$slots, "default", {}, void 0, !0)
    ], 2));
  }
}, u = /* @__PURE__ */ c(d, [["__scopeId", "data-v-7106960d"]]), p = {
  install(t) {
    t.component("MyButton", u);
  }
};
export {
  u as MyButton,
  p as default
};
