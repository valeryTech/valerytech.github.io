---
draft: false
toc: true
title: "Learning Terraform: Collected Advice"
description: "Terraform is best learned by building something specific and useful to you, according to this collection of first-person advice with no recorded source. One route is to pick a narrow goal, such as deploying a VM, do it first in the web console or CLI until every step and component is known, and only then write it as code. Another, for people new to AWS, is to code each AWS topic in Terraform while learning it. One account describes setting up a whole homelab as code, from Proxmox VMs to router settings. The references recommended are HashiCorp's tutorials, the examples in provider repositories, and the official documentation. How Terraform itself works is not explained."
linkTitle: "Terraform"
---
Part of [platform and delivery]({{< ref "engineering/platform" >}}). Tool note for [Infrastructure As Code]({{< ref "engineering/platform/infrastructure-as-code" >}}).

# Advices how to learn Terraform practically


If you are new to aws, i suggest start learning aws and each topic you learn code it in terraform too, so you will learn cloud and IaC at the same time, i do that right now and it's very efficient.

(how to learn)

First, decide something specific you want to do with TF. Narrow your scope. Nobody sits down and just learns everything about TF. There is to much to learn. So, do you want to deploy a VM on a certain cloud provider? That is often a good learning focus.

If that is your focus, then you should first learn how to do it without TF. That could be done via a web console or CLI. Once you know all the steps required and the sub components required, you are ready to dig into doing it with TF. In the case of major public cloud providers, if you use their CLI first, then you will be already set up with credentials for using TF too.

Personally I started learning Terraform by setup my entire homelab as code I created a custom module to provision a Proxmox VM with Cloud-init and SSH keys.

Then I bought a MikroTik that has a Terraform provider and again I configured all my router settings with terraform?

But really depends on you.. I believe best way to learn is with things useful for yourself

I would not recommend Up and Running. But, Hashicorp tutorials are pretty good: [Terraform tutorials (HashiCorp Developer)](https://learn.hashicorp.com/terraform) . And, when learning providers, such as AWS, there is a lot of helpful information in the source repository for them. For example: [hashicorp/terraform-provider-aws (GitHub)](https://github.com/hashicorp/terraform-provider-aws) . There are full examples in those repos and useful information that supplements the documentation. But, routinely, I hit up the documentation, such as:

- [Strings and Templates (Terraform configuration language)](https://www.terraform.io/docs/language/expressions/strings.html)
- [Types and Values (Terraform configuration language)](https://www.terraform.io/docs/language/expressions/types.html)
- [Terraform AWS provider documentation](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
