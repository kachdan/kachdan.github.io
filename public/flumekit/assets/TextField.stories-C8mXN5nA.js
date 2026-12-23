import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,n,r}from"./iframe-BvNH8PiN.js";import{n as i,t as a}from"./Button-CrOulqxA.js";import{n as o,t as s}from"./TextField-DU2m0kmf.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),o(),c=t(),l=r.meta({title:`Components/Text field`,component:s,args:{label:`Email`,placeholder:`name@example.com`,hint:`Used for sign in only.`,size:`md`},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]}},decorators:[e=>c.jsx(`div`,{style:{maxWidth:320},children:c.jsx(e,{})})],parameters:{docs:{description:{component:`**Why it exists.** Label, field, hint and error come as one piece, so screen readers always connect them and nobody has to wire it by hand.

**When to use.** Short, single line answers: names, emails, numbers.

**When not to use.** Not for long text, use a text area. Not for picking from a known list, use a select or radio group. Never use the placeholder as the label.

**Rules it follows.** Same 3 heights as Button so they line up in a row. 8 from label to field, 4 from field to hint. 1px edge that passes 3 to 1, 2px only when something changed: focus or error. 16px text at medium size so phones don't zoom in.

**Voice.** Fields are required by default, so only the exceptions say (optional). Errors say what happened and how to fix it, and carry an icon so red is never the only signal.`}}}}),u=l.story({}),d=l.story({args:{defaultValue:`dan@kachdan.com`}}),f=l.story({name:`Error`,args:{defaultValue:`dan@`,hint:void 0,error:`Enter an email address like name@example.com.`}}),p=l.story({args:{label:`Company`,optional:!0,placeholder:`Acme Inc.`,hint:void 0}}),m=l.story({args:{disabled:!0}}),h=l.story({render:e=>c.jsxs(`div`,{style:{display:`grid`,gap:24},children:[c.jsx(s,{...e,size:`sm`,label:`Small`}),c.jsx(s,{...e,size:`md`,label:`Medium`}),c.jsx(s,{...e,size:`lg`,label:`Large`})]})}),g=l.story({name:`Lined up with a button`,decorators:[e=>c.jsx(`div`,{style:{maxWidth:480},children:c.jsx(e,{})})],render:()=>c.jsxs(`form`,{style:{display:`flex`,gap:8,alignItems:`flex-end`},onSubmit:e=>e.preventDefault(),children:[c.jsx(`div`,{style:{flex:1},children:c.jsx(s,{label:`Email`,placeholder:`name@example.com`})}),c.jsx(a,{type:`submit`,children:`Subscribe`})]}),parameters:{docs:{description:{story:`Same heights, so the button and the field line up without extra work.`}}}}),_=[`Default`,`Filled`,`WithError`,`Optional`,`Disabled`,`Sizes`,`WithButton`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({ args: { defaultValue: "dan@kachdan.com" } })`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Error",
  args: { defaultValue: "dan@", hint: undefined, error: "Enter an email address like name@example.com." },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({ args: { label: "Company", optional: true, placeholder: "Acme Inc.", hint: undefined } })`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({ args: { disabled: true } })`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      <TextField {...args} size="sm" label="Small" />
      <TextField {...args} size="md" label="Medium" />
      <TextField {...args} size="lg" label="Large" />
    </div>
  ),
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Lined up with a button",
  decorators: [(Story) => <div style={{ maxWidth: 480 }}><Story /></div>],
  render: () => (
    <form style={{ display: "flex", gap: 8, alignItems: "flex-end" }} onSubmit={(e) => e.preventDefault()}>
      <div style={{ flex: 1 }}><TextField label="Email" placeholder="name@example.com" /></div>
      <Button type="submit">Subscribe</Button>
    </form>
  ),
  parameters: { docs: { description: { story: "Same heights, so the button and the field line up without extra work." } } },
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{u as Default,m as Disabled,d as Filled,p as Optional,h as Sizes,g as WithButton,f as WithError,_ as __namedExportsOrder};