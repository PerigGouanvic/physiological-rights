---
sid: "nievas-offidani-2024"
title: "Dataset of clinical cases, images, image labels and captions from open access case reports from PubMed Central (1990-2023)"
short: "Nievas Offidani & Delrieux, 2024"
authors:
  - "Mauro Andrés Nievas Offidani"
  - "Claudio Augusto Delrieux"
container: "Data in brief"
year: "2024"
volume: "52"
pages: "110008"
doi: "10.1016/j.dib.2023.110008"
pmid: "38235175"
pmcid: "PMC10792687"
access: "abstract (PubMed)"
status: "no retraction or correction found (Crossref, PubMed, 2026-12-25)"
verified: "2026-12-25"
excerpts:
  - key: "abstract"
    where: "Abstract"
    marks:
      - "The dataset includes 96,428 clinical cases, 135,596 images, and their corresponding labels and captions."
    paras:
      - "This paper details the acquisition, structure and preprocessing of the MultiCaRe Dataset, a multimodal case report dataset which contains data from 75,382 open access PubMed Central articles spanning the period from 1990 to 2023. The dataset includes 96,428 clinical cases, 135,596 images, and their corresponding labels and captions. Data extraction was performed using different APIs and packages such as Biopython, requests, Beautifulsoup, BioC API for PMC and EuropePMC RESTful API. Image labels were created based on the contents of their corresponding captions, by using Spark NLP for Healthcare and manual annotations. Images were preprocessed with OpenCV in order to remove borders and split figures containing multiple images, data were analyzed and described, and a subset was randomly selected for quality assessment. The dataset's structure allows for seamless integration of different types of data, making it a valuable resource for training or fine-tuning medical language, computer vision or multi-modal models."
---
