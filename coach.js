const prompts = {
  anatomy: {
    challenge: 'Why does a change in oxygen delivery often affect both the lungs and the heart at the same time?',
    hint: 'Think about the relationship between gas exchange, blood flow, and tissue demand.',
    next: 'Trace the path of oxygen from alveoli to blood to cells, then explain what happens if one step fails.'
  },
  disease: {
    challenge: 'How could a single case reveal that an outbreak is larger than it first appears?',
    hint: 'Focus on clustering, timing, and exposure patterns rather than only symptoms.',
    next: 'Compare the clues you would look for in a common-source outbreak versus a propagated outbreak.'
  },
  heredity: {
    challenge: 'Why can two organisms with the same phenotype still have different genotypes?',
    hint: 'Consider dominant, recessive, incomplete dominance, and environmental influence.',
    next: 'Explain how genotype, transcription, and phenotype can differ even when the trait looks similar.'
  },
  cell: {
    challenge: 'How do cells decide when to divide, stop dividing, or self-destruct?',
    hint: 'Think about checkpoints, signaling pathways, and damage control.',
    next: 'Connect cell cycle regulation to cancer, repair, and apoptosis.'
  },
  ecology: {
    challenge: 'Why does removing one species sometimes cause a bigger change than expected in an ecosystem?',
    hint: 'Look at food webs, indirect effects, and competition.',
    next: 'Describe one direct effect and one indirect effect of removing that species.'
  },
  forensics: {
    challenge: 'Why is it risky to draw a conclusion from one piece of evidence alone?',
    hint: 'Think about contamination, chain of custody, and alternative explanations.',
    next: 'List two pieces of evidence that would strengthen or weaken your conclusion.'
  },
  microbe: {
    challenge: 'Why do some microbes cause disease while others are helpful or harmless?',
    hint: 'Consider structure, host interaction, and ecological role.',
    next: 'Explain how microbial traits can shift from neutral to harmful depending on context.'
  }
};

const eventSelect = document.getElementById('eventSelect');
const startCoachBtn = document.getElementById('startCoachBtn');
const hintBtn = document.getElementById('hintBtn');
const nextStepBtn = document.getElementById('nextStepBtn');
const checkAnswerBtn = document.getElementById('checkAnswerBtn');
const coachOutput = document.getElementById('coachOutput');
const studentAnswer = document.getElementById('studentAnswer');

function getCurrentPrompt() {
  return prompts[eventSelect.value] || prompts.anatomy;
}

function showPrompt(kind) {
  const prompt = getCurrentPrompt();
  const message = kind === 'hint' ? prompt.hint : kind === 'next' ? prompt.next : prompt.challenge;
  coachOutput.innerHTML = `<strong>Coach:</strong> ${message}`;
}

startCoachBtn.addEventListener('click', () => showPrompt('challenge'));
hintBtn.addEventListener('click', () => showPrompt('hint'));
nextStepBtn.addEventListener('click', () => showPrompt('next'));

checkAnswerBtn.addEventListener('click', () => {
  const answer = studentAnswer.value.trim();
  if (!answer) {
    coachOutput.innerHTML = '<strong>Coach:</strong> Try writing your explanation first, then I can help you refine it.';
    return;
  }

  const prompt = getCurrentPrompt();
  coachOutput.innerHTML = `
    <strong>Coach:</strong> Good start. Try strengthening it by naming one mechanism, one example, and one piece of evidence.<br><br>
    <strong>Prompt:</strong> ${prompt.challenge}
  `;
});
