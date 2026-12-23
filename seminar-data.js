/*
 * ROUTINE SEMINAR UPDATES HAPPEN IN THIS FILE ONLY.
 *
 * - Keep each id unique, lowercase, and hyphenated.
 * - Enter dates as YYYY-MM-DD and times as HH:MM in Beijing time.
 * - String.raw preserves LaTeX such as \(K(n)\) inside titles and abstracts.
 * - Set published to false to hide a record from the rendered pages.
 * - This repository is public: never place confidential drafts in this file.
 * - Do not edit seminar-render.js for ordinary schedule changes.
 */

window.SIYUAN_SEMINAR = {
  academicYear: "2026–2027",
  timeZone: "Asia/Shanghai",
  timeZoneLabel: "Beijing time",
  defaultDurationMinutes: 120,
  yearPath: "years/2026-2027/",

  talks: [
    {
      id: "sven-van-nigtevecht",
      date: "2026-10-18",
      time: "",
      durationMinutes: 120,
      speaker: "Sven van Nigtevecht",
      affiliation: "University of Bonn",
      title: String.raw`Synthetic modular forms`,
      abstract: String.raw`Topological modular forms play an essential role in modern homotopy theory, in particular in computations of the homotopy groups of spheres. This requires an understanding of the homotopy groups of tmf. In this talk, I will explain a longstanding circularity in the literature on this computation, and a resolution of it through the use of a synthetic spectrum called Smf (synthetic modular forms). The construction of Smf is part of a larger result that lifts spectral sequences to synthetic spectra, allowing for comparisons to Adams--Novikov spectral sequences as well as a host of computational techniques to be applied. This is joint work with Christian Carrick and Jack Davies.`,
      location: "",
      resources: [
        { label: "YouTube", url: "https://www.youtube.com/watch?v=qKvSvxU31dU" },
        { label: "Bilibili", url: "https://www.bilibili.com/video/BV1dbnw6XEqW/" },
      ],
      cancelled: false,
      published: true,
    },

    {
      id: "william-balderrama",
      date: "2026-11-02",
      time: "",
      durationMinutes: 120,
      speaker: "William Balderrama",
      affiliation: "University of Bonn",
      title: String.raw`Smooth knots in the metastable range via orthogonal calculus`,
      abstract: String.raw`The homotopy groups of spheres are closely tied to classification problems in differential topology. Seminal work of Haefliger gave a homotopy classification of the smooth knot group \(C_n^q = \pi_0 \mathrm{Emb}(S^n,S^{n+q})\) in codimension \(q\geq 3\) in terms of the fiber of the unstable \(J\)-homomorphism. I will describe how this classification may be combined with the methods of Weiss's orthogonal calculus to identify the groups \(C_n^q\) in the metastable range \(n \leq 3(q-2)\) with the homotopy groups of a certain Thom spectrum over \(BO(2)\).`,
      location: "",
      resources: [
        { label: "YouTube", url: "https://www.youtube.com/watch?v=JGaSEOWIyoA" },
        { label: "Bilibili", url: "https://www.bilibili.com/video/BV1sACMzxEPN/?spm_id_from=333.1387.homepage.video_card.click&vd_source=05f011fcbd50f5e0c19d00b1844a0ae9" },
      ],
      cancelled: false,
      published: true,
    },

    {
      id: "yingxin-li",
      date: "2026-11-16",
      time: "16:00",
      durationMinutes: 120,
      speaker: "Yingxin Li",
      affiliation: "Nankai University",
      title: String.raw`An equivariant Landweber exact functor theorem`,
      abstract: String.raw`Chromatic homotopy theory studies the periodic phenomena in stable homotopy theory through formal groups. For a compact abelian Lie group \(G\), these ideas admit natural \(G\)-equivariant refinements. In this talk, I will give an overview of \(G\)-equivariant formal groups, and then give an equivariant version of the Landweber exact functor theorem, which provides a criterion for when a \(G\)-formal group law over a graded ring \(R\) can be realized by a \(G\)-equivariant complex oriented cohomology theory. As an application, I will discuss the Landweber exactness of \(G\)-formal groups arising from non-equivariant formal group laws and from elliptic curves.`,
      location: "",
      resources: [
        { label: "YouTube", url: "https://www.youtube.com/watch?v=MUw7ROIva8s" },
        { label: "Bilibili", url: "https://www.bilibili.com/video/BV1EUCPzMERu/?spm_id_from=333.1387.homepage.video_card.click&vd_source=05f011fcbd50f5e0c19d00b1844a0ae9" },
      ],
      cancelled: false,
      published: true,
    },

    {
      id: "rin-ray",
      date: "2026-11-30",
      time: "16:00",
      durationMinutes: 120,
      speaker: "Rin Ray",
      affiliation: "University of Münster",
      title: String.raw`\(p^k\) torsion in the Lubin-Tate action`,
      abstract: String.raw`At height \(h = p^{k-1}(p-1)\) the maximal finite subgroup \(G'\) of the Morava stabilizer group contains an element \(\sigma\) of order \(p^k\), and this \(p^k\) torsion is the part of the action on \(\pi_0 E_h\) that has only ever been available as power series. I answer two questions about it.

                Does the Lubin-Tate action of the maximal finite subgroup \(G'\) admit a model by curves, built uniformly for all such \(h\) and \(p\) at once, the way elliptic curves model it at height \(2\)? Yes. From \(G'\) alone one builds an Artin-Schreier-Witt curve whose deformations map \(G'\)-equivariantly and formally smoothly onto Lubin-Tate space, so the formal group sees everything about the action except the fibers of that map.

                Can the Lubin-Tate action of the maximal finite subgroup \(G'\), with its element \(\sigma\) of order \(p^k\), be described the way Lubin would: from the endomorphisms that \(\sigma\) gives the formal group and the ramification of the locus that \(\sigma\) fixes, without any curve? Yes. The fixed locus of \(\sigma\) is \(\operatorname{Spf} W[\zeta_{p^k}]\), totally ramified over \(W\), and from that ramification alone one gets the whole ring with its \(G'\)-action, one orbit of generators and one relation with its \(\sigma\)-translates, which is the input a homotopy fixed point computation for \(E_h^{hG'}\) actually wants.

                The two answers are one identity read twice, \(\operatorname{Frob} = (\sigma - 1)\cdot \mathrm{unit}\), as ramification on a curve and as ramification in a number field. I will end at \(p = 3\), \(k = 2\) and the \(3\)-primary Kervaire invariant problem.`,
      location: "",
      resources: [],
      cancelled: false,
      published: true,
    },

    {
      id: "ben-knudsen",
      date: "2026-12-15",
      time: "10:00",
      durationMinutes: 120,
      speaker: "Ben Knudsen",
      affiliation: "Colorado State University",
      title: String.raw`Lie algebras and the chromatic homology of loop spaces`,
      abstract: "In characteristic zero, the homology of labeled configuration spaces, and hence of iterated loop spaces, can be expressed in terms of Lie algebra homology, a connection that has led to many calculations of rational homology. We begin the computational exploration of this connection away from characteristic zero, exhibiting a spectral sequence converging to the completed Morava E-(co)homology of labeled configuration spaces, and we identify its second page in terms of an algebraic (co)homology theory for Lie algebras equipped with certain power operations. We construct a computationally accessible analogue of the classical Chevalley–Eilenberg complex for these Hecke Lie algebras, and we use it to perform a number of initial computations. This talk is based on joint work with Lukas Brantner and Jeremy Hahn.",
      location: "",
      resources: [
        { label: "YouTube", url: "https://youtu.be/7x1BgAGQNs8" },
        { label: "Bilibili", url: "https://www.bilibili.com/video/BV1UjUhzkEUT/" },
    
      ],
      cancelled: false,
      published: true,
    },

    {
      id: "mayuko-yamashita",
      date: "2026-12-28",
      time: "16:00",
      durationMinutes: 120,
      speaker: "Mayuko Yamashita",
      affiliation: "Perimeter Institute for Theoretical Physics",
      title: String.raw`Category and computation in equivariant TMF`,
      abstract: String.raw`Equivariant TMF carries a natural categorical structure. For \(U(n)\), \(SU(n)\) and \(Sp(n)\), restriction and Euler-class multiplication form fiber sequences that assemble into what Ying-Hsuan Lin and I call “ladders”. Through Segal–Stolz–Teichner, these have a physical meaning in terms of 2d SQFTs with symmetry. With finite models, a ladder becomes a category of CW spectra, which is exactly what Weinan Lin's program SSeqCpp exploits to determine Adams differentials. Unlike in Lin–Wang–Xu's work on the Kervaire invariant problem, where the category is auxiliary, here the category is itself the object of interest. I will explain this structure and report on machine computations.`,
      location: "",
      resources: [],
      cancelled: false,
      published: true,
    },

    // NEW TALK TEMPLATE — copy this block and paste it above this comment.
    /*
    {
      id: "firstname-lastname",
      date: "2027-01-01",
      time: "16:00",
      durationMinutes: 120,
      speaker: "Speaker name",
      affiliation: "University",
      title: String.raw`Title to be announced`,
      abstract: String.raw`Paste the abstract here. LaTeX such as \(K(n)\) works normally.`,
      location: "",
      resources: [
        // { label: "YouTube", url: "https://..." },
      ],
      cancelled: false,
      published: true,
    },
    */
  ],
};
