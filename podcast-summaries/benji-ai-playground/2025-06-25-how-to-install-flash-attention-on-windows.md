---
title: "How To Install Flash Attention On Windows"
date: 2025-06-25
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=soW9DYgt1ak"
youtube: "https://www.youtube.com/watch?v=soW9DYgt1ak"
duration_min: 4
hosts: ["Benji"]
guests: []
description: "Benji installs Flash Attention for ComfyUI on Windows with a prebuilt wheel from Hugging Face, matched to the CUDA, PyTorch and Python versions shown at ComfyUI startup."
tags: ["flash-attention", "comfyui", "windows", "cuda", "pytorch"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-25-how-to-install-flash-attention-on-windows.md"
draft: false
---

## Thesis

Benji argues that installing Flash Attention on Windows, which used to be awkward, is now straightforward because prebuilt wheel files are available on Hugging Face. The only real work is picking the wheel that matches your CUDA, PyTorch and Python versions, then installing it with pip into the ComfyUI environment.

## Key points

- **Not included by default.** Benji notes that Flash Attention, like Sage Attention, does not ship with Windows setups and has to be installed manually. He has tested the method in his own ComfyUI environment.
- **Prebuilt wheels.** The Hugging Face repo flash-attention-windows-wheel (by lldacing) lists wheels for compatible combinations of CUDA, Torch and Python, so users can download one instead of compiling it themselves.
- **Find your versions.** Benji reads the versions from the ComfyUI command prompt window at startup. His setup runs PyTorch 2.7 with CUDA 12.8 and Python 3.10, so he picks the Torch 2.7 / CUDA 12.8 wheel.
- **GPU generation matters.** Because his GPU uses Nvidia's Blackwell architecture, he needs CUDA 12.8 or higher. For older cards he suggests older CUDA versions such as 12.4 or 12.6, which he describes as more stable.
- **Install.** He stores the downloaded wheel in the custom nodes folder of the OmniGen 2 install he is testing, then runs pip install with the wheel's file path from the ComfyUI environment. The install finishes quickly with a success message, and Flash Attention is then available in that environment.

## Quotes

> "Flash Attention doesn't come by default in the Windows operating system." — Benji

> "So, you can download the file that matches your Torch, CUDA, and Python versions for your machine." — Benji
