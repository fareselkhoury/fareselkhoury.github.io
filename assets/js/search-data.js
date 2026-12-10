// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "The list of my publications can be found below.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-talks",
          title: "talks",
          description: "Talks, oral presentations, and posters.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-learning-theory-for-kernel-bilevel-optimization-was-accepted-at-neurips-2025",
          title: 'Learning Theory for Kernel Bilevel Optimization was accepted at NeurIPS 2025!',
          description: "",
          section: "News",},{id: "news-on-generalization-in-bilevel-least-squares-with-overparameterized-neural-networks-was-accepted-at-neurips-2026",
          title: 'On Generalization in Bilevel Least Squares with Overparameterized Neural Networks was accepted at...',
          description: "",
          section: "News",},{id: "news-i-was-recognized-as-a-top-reviewer-at-neurips-2026",
          title: 'I was recognized as a Top Reviewer at NeurIPS 2026!',
          description: "",
          section: "News",},{id: "projects-bilevel-optimization-for-data-cleaning",
          title: 'Bilevel Optimization for Data Cleaning',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/data_cleaning/";
            },},{id: "projects-federated-reinforcement-learning",
          title: 'Federated Reinforcement Learning',
          description: "Master&#39;s Thesis at École Polytechnique",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fed_rl/";
            },},{id: "projects-molecule-classification-using-kernel-methods",
          title: 'Molecule Classification using Kernel Methods',
          description: "Kaggle Data Challenge (Rank 2)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/graph_kernels/";
            },},{id: "projects-instrumental-variable-regression-using-bilevel-optimization",
          title: 'Instrumental Variable Regression using Bilevel Optimization',
          description: "NeurIPS 2025",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ivr/";
            },},{id: "projects-liar-s-dice-game-featuring-a-llm-opponent",
          title: 'Liar’s Dice game featuring a LLM opponent',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/liars_dice/";
            },},{id: "projects-bilevel-least-squares-with-overparameterized-neural-networks",
          title: 'Bilevel Least Squares with Overparameterized Neural Networks',
          description: "NeurIPS 2026",
          section: "Projects",handler: () => {
              window.location.href = "/projects/obo/";
            },},{id: "projects-time-series-alignment",
          title: 'Time Series Alignment',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/tsa/";
            },},{id: "projects-unbalanced-optimal-transport",
          title: 'Unbalanced Optimal Transport',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/uot/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%66%61%72%65%73%65%6C%6B%68%6F%75%72%79%39%38@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/fareselkhoury", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/fares-el-khoury-129876149", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=0onN7GYAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/fares_elkhoury", "_blank");
        },
      },{
        id: 'social-bluesky',
        title: 'Bluesky',
        section: 'Socials',
        handler: () => {
          window.open("https://bsky.app/profile/fareselkhoury.bsky.social", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
