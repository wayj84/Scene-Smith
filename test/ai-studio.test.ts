import { describe, expect, it } from "vitest";
import { inspectLayers, propose, studioRequest } from "../src/ai-studio";
import { runAiTask } from "../src/ai";
import type { Hass, LayerCardConfig } from "../src/types";

const id = "media_player.deck";
const allowed = new Set([id]);
const state = { state:"playing", attributes:{supported_features:4, volume_level:0.3} };
const hass = {states:{[id]:state}} as unknown as Hass;
const base: LayerCardConfig = { type:"custom:layer-card", layers:[
  { name:"Phono", folder:{}, id:"g" },
  { name:"Disc", picture:{url:"data:image/png;base64,not-for-provider"}, parent:"g", width:40 },
  { name:"Level", control:{type:"slider",entity:id,vertical:true}, parent:"g" },
] };

describe("AI Studio proposals", () => {
  it("prioritises relevant devices and excludes media from the inventory", () => {
    const many = Object.fromEntries(Array.from({length:160},(_,i)=>["light.light"+i,state]));
    const home = {states:{...many,...hass.states}} as unknown as Hass;
    const req = studioRequest(base,home,"","Change media_player.deck", {width:800,height:600},"Edit",[1],["Move the disc"]);
    expect(req.allowed.has(id)).toBe(true);
    expect(req.instructions).toContain("features 4");
    expect(req.instructions).toContain('"selected":true');
    expect(req.instructions).toContain("Move the disc");
    expect(req.instructions).not.toContain("not-for-provider");
  });

  it("keeps images, folders and unrelated nested properties when refining", () => {
    const animation = {type:"spin",duration:2,when:[{condition:"state",entity:id,state:"playing"}]};
    const result = propose(base,{edits:[{index:1,set:{animation}},{index:2,set:{control:{color:"red"}}}]},"Edit",allowed,hass);
    expect(result.config.layers[0]).toEqual(base.layers[0]);
    expect(result.config.layers[1]).toEqual({...base.layers[1],animation});
    expect(result.config.layers[2].control).toEqual({...base.layers[2].control,color:"red"});
    expect(base.layers[1].animation).toBeUndefined();
  });

  it("appends new controls as a group and leaves prior layers intact", () => {
    const result = propose(base,{layers:[{control:{type:"slider",entity:id}}]},"Create",allowed,hass);
    expect(result.config.layers.slice(0,3)).toEqual(base.layers);
    expect(result.config.layers[3].folder).toBeDefined();
    expect(result.config.layers[4].parent).toBe(result.config.layers[3].id);
  });

  it("rejects bad targets, unsupported layers and partial destructive edits", () => {
    for (const answer of [
      {edits:[{index:99,set:{width:10}}]},
      {edits:[{index:1,set:{width:12}},{index:2,set:{control:{entity:"light.other"}}}]},
      {edits:[{index:1,set:{width:"wide"}}]},
      {layers:[{picture:{url:"file"}}]},
      {layers:[{card:{type:"custom:fancy",entity:id}}]},
    ]) expect(()=>propose(base,answer,"Edit",allowed,hass)).toThrow();
    expect(base.layers[1].width).toBe(40);
  });

  it("diagnoses without editing and finds blocked controls offline", () => {
    const result = propose(base,{summary:"Check volume",edits:[{index:2,set:{hidden:true}}]},"Diagnose",allowed,hass);
    expect(result.config).toBe(base);
    expect(result.changes).toHaveLength(0);
    expect(inspectLayers({...base,layers:[{...base.layers[2],interactive:false}]},hass).join()).toContain("pass through");
  });

  it("sends a reference only when attached", async () => {
    const sent: any[] = [];
    const home = {connection:{sendMessagePromise: async (m:unknown) => {
      sent.push(m);
      return {response:{data:"ok"}};
    }}} as unknown as Hass;
    await runAiTask(home,"prompt");
    await runAiTask(home,"prompt","ai_task.demo","media-source://media_source/local/ref.png");
    expect(sent[0].service_data.attachments).toBeUndefined();
    expect(sent[1].service_data.attachments[0].media_content_id).toContain("ref.png");
  });
});
