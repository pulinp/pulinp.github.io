---
title: A mask detector that does its hard work before the camera turns on
dek: A 2020 class project: train a model once, then check each face in live video.
category: Computer Vision · Coursework
date: OE2: Robotic Vision, S.P.I.T., 2020
hero: ../assets/images/project-20.png
original_href: https://docs.google.com/presentation/d/1__K-br43_3Mn0PRCr5tQ-NEjdA1yS7Tvcr3ixDBvHTc/edit?usp=sharing
original_label: View the original presentation
---

A camera sees many frames every second. A model that had to learn as it watched would never keep up.

So this detector, a project for a Robotic Vision elective in 2020, splits the work. The slow part, training, happens once. The fast part only has to answer one question for each face: mask or no mask?

## The constraint the project names

The presentation is upfront about the hard part: the data, not the model architecture. At the time, there simply wasn't a large, readily available dataset of "with_mask" images to train against, which made the whole exercise more cumbersome than a typical image-classification task where you can lean on an existing labeled dataset.

## A two-phase pipeline: train once, deploy fast

The system splits cleanly into two phases. Training loads the mask-detection dataset from disk, trains a model using Keras and TensorFlow, and serializes the resulting detector back to disk. Deployment is a separate, lighter-weight step: load the already-trained mask detector, run face detection on incoming video, and classify each detected face as with_mask or without_mask.

<figure class="post-fig">
<canvas class="cover" data-cover="face-mask-detection-2" width="640" height="400" role="img" aria-label="A model trained once, then checking faces as they pass"></canvas>
<figcaption>Train once, then judge every face as it passes.</figcaption>
</figure>

## What the model looks at

Rather than trying to classify "mask or no mask" as an undifferentiated blob of pixels, the detector locates facial landmarks first: eyes, eyebrows, nose, mouth, and jawline, because a mask's presence is really a statement about which of those structures are visible. If the nose and mouth region is covered, that's the signal the classifier is using, not some more abstract texture pattern.

## What happens to every frame

The working pipeline is straightforward to trace: pull a frame from the camera stream, convert it to grayscale, run face detection to locate any faces present, and then for each detected face, crop the region of interest, resize and reshape it into the 4D input shape the trained network expects (the extra dimension is the batch dimension the model was trained to accept). The model then outputs a probability pair (P1 and P2, one for each class) and the frame gets labeled based on whichever probability wins.

## What this project was

There's no accuracy figure or benchmark in the source material, and I'm not going to invent one here. It is a working demonstration of a two-phase computer-vision pipeline (train offline, deploy for real-time inference) applied to a problem that was, for a stretch of 2020 and 2021, everywhere. The mask-detection framing made it concrete; the skill being built was the OpenCV-plus-Keras pattern underneath it.
