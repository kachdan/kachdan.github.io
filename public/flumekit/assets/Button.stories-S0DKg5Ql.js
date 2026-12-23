import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,n,r}from"./iframe-BKS_3tO8.js";import{n as i,t as a}from"./Button-DMVZgoUB.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o=t(),s=r.meta({title:`Components/Button`,component:a,args:{children:`Save changes`,variant:`primary`,size:`md`,disabled:!1},argTypes:{variant:{control:`inline-radio`,options:[`primary`,`danger`,`secondary`,`ghost`]},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]}},parameters:{docs:{description:{component:`**Why it exists.** One button with 4 weights, so every action on a screen has a clear rank.

**When to use.** Primary for the one main action on a screen. Danger for actions that delete or can't be undone. Secondary for the other choices. Ghost for low emphasis actions in toolbars and tables.

**When not to use.** Not for going to another page, use a link. Never 2 primary buttons side by side. Danger is never the default choice in a dialog.

**Rules it follows.** 6px corners, heights 32, 40, 48 shared with the text field, one violet focus ring. The primary button is the only lit surface in FlumeKit, lighter on top, and pressing flips the light. Danger is flat on purpose, so Delete never looks more inviting than the safe choice.

**Labels.** Sentence case, start with a verb: Save changes, Delete project.`}}}}),c=s.story({}),l=s.story({args:{variant:`danger`,children:`Delete project`}}),u=s.story({args:{variant:`secondary`,children:`Cancel`}}),d=s.story({args:{variant:`ghost`,children:`Add filter`}}),f=s.story({render:e=>o.jsxs(`div`,{style:{display:`flex`,gap:16,alignItems:`center`},children:[o.jsx(a,{...e,size:`sm`,children:`Small`}),o.jsx(a,{...e,size:`md`,children:`Medium`}),o.jsx(a,{...e,size:`lg`,children:`Large`})]})}),p=s.story({name:`In a dialog`,render:()=>o.jsxs(`div`,{style:{display:`flex`,gap:8,justifyContent:`flex-end`,maxWidth:400},children:[o.jsx(a,{variant:`secondary`,children:`Cancel`}),o.jsx(a,{variant:`danger`,children:`Delete project`})]}),parameters:{docs:{description:{story:`Cancel comes first and is the safe choice. Delete names exactly what will happen.`}}}}),m=s.story({args:{disabled:!0}}),h=[`Primary`,`Danger`,`Secondary`,`Ghost`,`Sizes`,`DialogActions`,`Disabled`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({ args: { variant: "danger", children: "Delete project" } })`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({ args: { variant: "secondary", children: "Cancel" } })`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({ args: { variant: "ghost", children: "Add filter" } })`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In a dialog",
  render: () => (
    <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", maxWidth: 400 }}>
      <Button variant="secondary">Cancel</Button>
      <Button variant="danger">Delete project</Button>
    </div>
  ),
  parameters: { docs: { description: { story: "Cancel comes first and is the safe choice. Delete names exactly what will happen." } } },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({ args: { disabled: true } })`,...m.input.parameters?.docs?.source}}}})))()}g();export{l as Danger,p as DialogActions,m as Disabled,d as Ghost,c as Primary,u as Secondary,f as Sizes,h as __namedExportsOrder};