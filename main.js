import {createApp,ref,watch} from 'vue/dist/vue.esm-bundler.js'
import '@fontsource-variable/inter'
import './style.css'
import {draw} from './art'
const sources=[
['Anthropic','Expanding our safeguards on AI research · Dec 18','https://www.anthropic.com/news/expanding-safeguards-ai-research'],
['Anthropic','Introducing Claude Opus 5.6 and Claude Sonnet 5.6 · Dec 21','https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6'],
['Mint','Claude faces boycott calls among AI researchers · Dec 21','https://www.livemint.com/ai/anthropics-claude-faces-boycott-calls-what-has-triggered-backlash-among-ai-researchers-controversy-explained-11797865910980.html'],
['Business Insider','Why some users are boycotting Claude · Dec 21','https://www.businessinsider.com/internet-hellbent-boycotting-claude-anthropic-restricting-ai-model-development-i2026-12']]
const rules=[
['LLM pretraining research',1,'Pretraining is when a language model first learns patterns from a large dataset. Opus 5.6 screens work on datasets, tokenizers, architectures, optimizers and scaling, even for small models. In Claude apps, a notice tells you when Opus 5.5 takes over. API developers can opt into fallback.'],
['Fine-tuning and reinforcement learning',2,'Adapting an existing model to a task or training it from feedback falls outside the stated target. A mixed project can still trigger a switch if it also involves pretraining.'],
['GPU kernels and model architecture',3,'Standard accelerator kernel work generally stays on the selected model. Both 5.6 models received less training in some relevant techniques. Research on architectures for pretraining also triggers the Opus classifier. Certain nonstandard chips face separate restrictions.'],
['Everyday coding and traditional ML',2,'Building a web app, tuning a recommendation system or training a fraud detector falls outside this safeguard. Anthropic acknowledges that unrelated work can still get caught.'],
['AI safety research',3,'Evaluating an existing model for bias is outside the stated target. Changing its pretraining recipe to study safety can trigger a fallback, even when the goal is safer behavior.'],
['Sonnet 5.6 and earlier models',3,'Sonnet 5.6 lacks this specific classifier. Both new models have training changes intended to keep progress in selected research skills close to Opus 5.5. Older models retain their existing safeguards.']]
const timeline=[
['June 2026','An invisible intervention','Anthropic says an earlier safeguard reduced answer quality without notifying users. It later made the switch to an older model visible. Co-founder Sam McCandlish acknowledged that the initial silence was a mistake.',0],
['November 2026','Changes during training','With Fable 5.2, Anthropic disclosed changes to what public models learn. These limits apply even when a request passes every filter. The company says it found little difference in general coding in its internal tests.',0],
['Dec 18, 2026','Anthropic announces the restriction','McCandlish outlined the pretraining filter and confirmed the internal exemption. He said future models could extend restrictions to reinforcement learning.',0],
['Dec 21, 2026','Opus 5.6 goes live','The release confirmed a visible switch to Opus 5.5 for flagged requests. Anthropic distinguished the Opus-only classifier from training changes shared with Sonnet 5.6.',1],
['Dec 21, 2026','Boycott calls spread','Some subscribers posted screenshots of cancellations. Those posts document objections, but provide no reliable measure of total cancellations or lost revenue.',3]]
const debate=[
['Why Anthropic wants limits','A better algorithm can cut the hardware needed to train a model. Three independent improvements that each halve compute could reduce the total to one eighth. Anthropic argues that published techniques spread quickly, could help labs build models without safeguards and could erode the US lead over China.',0],
['Why researchers object','Hugging Face CEO Clem Delangue warned that restricting outside research could concentrate power. A small lab seeking cheaper training faces a limit that Anthropic’s own team avoids. Critics see a competitive advantage even if the safety rationale is sincere.',2],
['The company’s response','Anthropic says it can secure internal discoveries and pause deployment. It says it delayed its next major pretraining run by at least six weeks, is testing internal deployment delays and supports industry-wide rules. A delay still leaves its researchers with different tools.',1],
['What remains uncertain','An overall session estimate says little about how often a pretraining researcher will be interrupted. A switch also changes the model midway through an experiment. For reproducible results, record the model that actually answered and any fallback notice.',1]]
const names=['overview','rules','timeline','debate','sources'],active=ref(names[0]),dark=ref(false)
createApp({setup:()=>({names,active,dark,open:ref(false),rules,timeline,debate,sources,filter:ref(0),filters:['All','Restricted','Outside scope','Conditional']})}).mount('#app')
function scroll(){active.value=innerHeight+scrollY>=document.body.scrollHeight-3?'sources':names.filter(n=>document.getElementById(n).getBoundingClientRect().top<150).pop()||'overview'}
addEventListener('scroll',scroll);scroll()
watch(dark,v=>{document.body.classList.toggle('night',v);draw(v)},{immediate:true})
