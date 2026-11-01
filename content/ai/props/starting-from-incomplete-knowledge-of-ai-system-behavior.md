---
draft: false
toc: true
title: "Starting from Incomplete Knowledge of AI System Behavior"
description: "Work on an AI system starts from conjectures, not knowledge: some are wrong, some are missing, and the team does not know which. This postulate is about our knowledge and does not say that the system is unpredictable. The conjectures concern which behaviors matter, under which conditions, what we want from the system and how we would tell whether we have it. They are corrected by acting and inspecting the result, in delivery as well as discovery, with no last step. Authors who put theory first, such as Popper and Voudouris et al., are set against those who put data first, such as Glaser and Strauss. The author works bottom up, because a structure built in advance on partly wrong conjectures locks the errors in place. A concept note that leaves the resulting practices open."
linkTitle: "Incomplete Knowledge"
---

Before the Wallet team has read one draft, it already holds a good deal. It has a condition it wants to change, a possible solution and a ladder of claims the solution would have to meet. None of this is yet knowledge of the system. Every claim on the [ladder]({{< ref "ai/product/operating-model/solution-utility-ladder" >}}#wallet-example) is still to be established. Suppose the first drafts the team reads show a case the ladder does not mention: a description with two amounts in it.

The notes before this one describe an [ascription]({{< ref "ai/props/ascribing-dispositions-to-ai-systems" >}}), an [occasion]({{< ref "ai/props/describing-one-occasion-of-ai-system-behavior" >}}), a [claim]({{< ref "ai/props/the-life-of-a-claim-about-ai-system-behavior" >}}) and a [target]({{< ref "ai/props/setting-targets-for-ai-system-behavior" >}}) as if the statement were already in hand. This note states what we assume about where such statements come from. It stays with concepts. Which practices follow is something we work out from the work itself, and the note does not set them out in advance.

## The postulate


**At the start we hold conjectures about a system, not knowledge of it. They concern which behaviors matter, under which conditions, what we want from the system and how we would tell. Some of them are wrong and some are missing, and we do not know which. We find out by acting and reflecting on what happens.**

**Incomplete does not mean empty.** We never begin with nothing. Popper put the starting condition in one line: "We do not know: we can only guess." ([Popper 1959](#popper-1959), §85) He also held that an observation is already an interpretation in the light of some theory, so no one reads outputs without expectations. ([Popper 1959](#popper-1959), §30) Charmaz, using Blumer's term, calls what a researcher brings *sensitizing concepts*: tentative ideas that open an inquiry without settling where it goes. ([Charmaz 2014](#charmaz-2014), ch. 2) Our [discovery notes]({{< ref "ai/product/discovery/discovery" >}}#foundations-and-adjacent-approaches) describe the same beginning as an indeterminate situation that we name and frame for the time being. A team that says it has no expectations has only left them unstated.

**Failure is one view of what we do not know.** At the start we may not know where the system will be used, which behaviors deserve a name, what makes a case easy or hard, what we want, how the system fails, or whether our measure tells us what we think it does. These are the [parts of an ascription]({{< ref "ai/props/ascribing-dispositions-to-ai-systems" >}}#the-parts-of-an-ascription) and of a target: the subject, the behavior, the conditions, the force, the reading and the want. Each begins as a conjecture. Voudouris and colleagues say that no one yet knows which features of a task shape a language model's behavior, and that early hypotheses about them are bound to be incomplete or mistaken. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 5.2) Clark and Watson make the point about the concept itself: developers of a measure too often treat their first idea of the construct as correct and revise only the measure. ([Clark and Watson 2019](#clark-2019)) Shankar and Husain make it about the want: a team learns what it requires of an application only by working with real outputs. ([Shankar and Husain 2026](#shankar-2026), ch. 1) Reading failures finds [one kind of missing conjecture]({{< ref "ai/props/setting-targets-for-ai-system-behavior" >}}#targets-found-by-reading-failures). The other kinds are missing too.

**The postulate is about our knowledge.** It does not say that the system is unpredictable or beyond understanding. It says that our present account of the system is partial, and that we cannot tell in advance which part will fail.

## Understanding grows with the work


**Discovery does not end when delivery begins.** In our terms, [discovery and delivery]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}) are two kinds of work, told apart by purpose and not by time. Discovery reduces uncertainty that matters to a decision, and delivery builds and operates behavior that people rely on. Cagan describes the pair as building to learn and building to earn: we build in both, for different purposes. ([Cagan 2026](#cagan-2026)) Both go on at once, and some evidence exists only in real use. The pattern that repeats is to [frame a decision, act within limits the evidence justifies, inspect the result and revise the next commitment]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}#frame-before-acting-learn-after-acting). The frame is a conjecture, and the inspection is where it gets corrected. Box and colleagues describe learning in general the same way: an initial idea is compared with data, the disagreement changes the idea, and the cycle begins again. ([Box et al. 2005](#box-2005), ch. 1)

**The ladders say what is not yet established.** The [solution utility ladder]({{< ref "ai/product/operating-model/solution-utility-ladder" >}}) turns "the system works" into separate claims, from valid output to a change in the condition the solution was meant to affect. Evidence for one claim does not establish the next, and a claim holds only for the situations it names. So understanding arrives one claim and one situation at a time, and most of the ladder is open at the start. The [uncertainty ladder]({{< ref "ai/product/discovery/uncertainty-ladder" >}}) names the kind of unknown that stands in the way of a claim. Its rungs are not stages: closing one can reopen another, and in AI work the early rungs reopen when the model changes. The ladders are conjectures as well. We add, remove or change a level when that gives a clearer claim.

**We commit before we know everything.** Discovery need not remove all uncertainty first. The question our notes ask is [whether the evidence is sufficient for the next commitment]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}#use-evidence-to-choose-the-next-commitment), given its cost, its consequences, how easily it can be reversed and what remains uncertain. A [production commitment]({{< ref "ai/product/operating-model/production-commitment" >}}) therefore says what people can rely on now and keeps it apart from what we are still trying to learn. This is [working position 7]({{< ref "ai/props/working-positions-on-understanding-ai-systems" >}}#7-we-separate-discovery-and-delivery).

**There is no last step.** Clark and Watson write that, put in its strongest form, a measure stays under development until it is retired. ([Clark and Watson 2019](#clark-2019)) The same holds for our account of a system. A new model version, a new kind of user or a new use reopens questions we had closed.

## Top down and bottom up


The authors agree that the starting idea is partial. They disagree about how much of it to fix before looking.

**Theory first.** Popper holds that we put forward a conjecture and then try to overthrow it by tests. ([Popper 1959](#popper-1959), §85) Voudouris and colleagues hold that measuring begins from a theory, and the theory says what to vary and what to keep fixed. ([Voudouris et al. 2026](#voudouris-2026), §2.3) Lambert and Newman treat exploring without a stated model as an admission that the person measuring had no clear idea of the thing measured. ([Lambert and Newman 2023](#lambert-2023), step 3) They accept exploring in two cases: where the researcher truly does not know what is being measured, and after a stated model has failed, when the model that exploring yields must be tested on separate data. ([Lambert and Newman 2023](#lambert-2023), step 3) Huyen asks a team to define its evaluation criteria before it builds the application. ([Huyen 2025](#huyen-2025), ch. 4)

**Data first.** Glaser and Strauss warn against *forcing* data into categories taken from an existing theory, and want categories to *emerge* from the material. ([Glaser and Strauss 1967](#glaser-1967), ch. II) They do not ask for an empty start: a researcher arrives with a perspective and a general question, and may borrow a category as long as the data keep fitting it. ([Glaser and Strauss 1967](#glaser-1967), ch. II) Shankar and Husain take this side in evaluation, where the ways a system fails are found by reading its traces. ([Shankar and Husain 2026](#shankar-2026), ch. 3)

**We work bottom up, and the postulate is the reason.** If the starting conjectures are partly wrong, a structure built on them in advance fixes the errors in place. So we practice first, reflect on what the practice showed, and let structure and procedure follow from that. The objection from the other side still stands. Nahar and colleagues conclude from interviews that product requirements cannot be settled before a model has been prototyped, and that building a model with no regard to product requirements is a problem. ([Nahar et al. 2022](#nahar-2022), §§5.2, 8) Giray reports a way to hold both: state a requirement as a hypothesis and test it. ([Giray 2021](#giray-2021), §5.3.1) That is the sense of the postulate. We begin with statements, and we hold them as conjectures.

## How the other notes read with the postulate


The five parts of an ascription are our best current statement and may be redrawn. A target states a want that we discover in part by seeing what the system does. The life of a claim begins at a phase called [State]({{< ref "ai/props/the-life-of-a-claim-about-ai-system-behavior" >}}#state), and what is stated there is a conjecture that the later phases may send back. One distinction keeps revision honest. The observations that suggested a statement are its origin and cannot also be its evidence, so a revised statement is checked on cases it has not yet met. See [fix in advance]({{< ref "ai/props/the-life-of-a-claim-about-ai-system-behavior" >}}#fix-in-advance).

## Open questions


- How much must be stated before we act? The postulate says the start is not empty. It does not say how full it should be.
- When does reflection turn into fitting the statement to the result?
- What tells us that we have looked enough?

## References


- <span id="box-2005"></span>Box, G. E. P., Hunter, J. S., & Hunter, W. G. (2005). [Statistics for Experimenters: Design, Innovation, and Discovery](/sources/e2f5524265840c990c6c14404f1740dc.bin). Second edition, chapter 1. Wiley.
- <span id="cagan-2026"></span>Cagan, M. (2026). [Build to Learn vs Build to Earn](https://www.svpg.com/build-to-learn-vs-build-to-earn/). Silicon Valley Product Group. Saved article.
- <span id="charmaz-2014"></span>Charmaz, K. (2014). [Constructing Grounded Theory](/sources/13da3beb3d611915751782b45ab1faf8.bin). Second edition, chapter 2. SAGE.
- <span id="clark-2019"></span>Clark, L. A., & Watson, D. (2019). [Constructing Validity: New Developments in Creating Objective Measuring Instruments](https://doi.org/10.1037/pas0000626). Psychological Assessment, 31(12). [doi:10.1037/pas0000626](https://doi.org/10.1037/pas0000626). [PDF](/sources/7fc85943e4bd06680a1aaf4f357404b6.bin).
- <span id="giray-2021"></span>Giray, G. (2021). [A Software Engineering Perspective on Engineering Machine Learning Systems: State of the Art and Challenges](https://arxiv.org/abs/2012.07919). Journal of Systems and Software. [arXiv:2012.07919](https://arxiv.org/abs/2012.07919). [PDF](/sources/0f5f7e0ddc49ede6bd33eed16dd26a26.bin).
- <span id="glaser-1967"></span>Glaser, B. G. and Strauss, A. L. (1967). [The Discovery of Grounded Theory: Strategies for Qualitative Research](/sources/9770487259f3f344ce2a0749d1c5599c.bin), chapter II. Aldine.
- <span id="huyen-2025"></span>Huyen, C. (2025). [AI Engineering: Building Applications with Foundation Models](/sources/faff32abd78cc0963d6a4a913c8c129e.bin), chapter 4. O'Reilly.
- <span id="lambert-2023"></span>Lambert, L. S., & Newman, D. A. (2023). [Construct Development and Validation in Three Practical Steps: Recommendations for Reviewers, Editors, and Authors](https://doi.org/10.1177/10944281221115374). Organizational Research Methods, 26(4). [doi:10.1177/10944281221115374](https://doi.org/10.1177/10944281221115374). [PDF](/sources/49b689d6cd563df789695944f06ff04c.bin).
- <span id="nahar-2022"></span>Nahar, N., Zhou, S., Lewis, G., & Kästner, C. (2022). [Collaboration Challenges in Building ML-Enabled Systems: Communication, Documentation, Engineering, and Process](https://arxiv.org/abs/2110.10234). ICSE 2022. [arXiv:2110.10234](https://arxiv.org/abs/2110.10234). [PDF](/sources/70096718a34b8c2286d814c4f243183f.bin).
- <span id="popper-1959"></span>Popper, K. (1959). [The Logic of Scientific Discovery](/sources/c68fa1c135c0f988c39d2624f0a61097.bin), sections 30 and 85. Routledge Classics edition (2002).
- <span id="shankar-2026"></span>Shankar, S. and Husain, H. (2026). Evals for AI Engineers, chapters 1 and 3. O'Reilly.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
