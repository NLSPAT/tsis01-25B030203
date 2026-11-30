# Reflection (student review required)
This project helped me understand that building a personal website is not only about making it look
attractive. At the beginning, I wanted a cinematic design inspired by the atmosphere of the GTA VI
website. I also needed to present my education, interests, experience and plans in English, Russian and
Kazakh. Before implementation, I described my background and preferred style, and used AI assistance
to organize the information into requirements, user stories, an Agile backlog and design models. The
baseline gave the project a clearer direction than starting with code immediately.

The first implementation used HTML, CSS and JavaScript with separate translation files. I chose a small
sample-score calculator because it is a useful demonstration of basic programming principles and is
simple enough to explain. During development, the calculator was adjusted so that two scores are
required and a third is optional. This aligned the implementation with the acceptance criterion instead of
changing the requirement to suit generated code. The project also avoids storing scores or publishing
personal identifiers on the website. I wanted the visual identity to be original, so the design uses
gradients and shapes rather than copied game assets.

The deployment process was one of the practical challenges. I created a free InfinityFree account and a
GitHub repository. During upload, the file manager returned an error, and the website files ended up
inside an extra folder. Moving the runtime files directly into htdocs helped me understand why file
structure matters. I then opened the website through HTTPS. The first checks covered language
switching, navigation, the photograph, animation, social links, calculator and mobile use. Another person
also tested the site, according to my test record. The mobile screenshots revealed that the navigation
could obscure content. This led to a second development iteration, including a change to the mobile
header and improvements to keyboard focus, input errors and caching.

I reported fifteen successful initial checks and six successful regression checks. These results are useful,
but they do not establish that every acceptance criterion has been tested in every browser and screen
size. In particular, I have not recorded a formal contrast audit, measured network performance, exact
viewport measurements or failure-injection results. I should also confirm the official translations of my
degree programme. Keeping these limitations visible is more useful than claiming that the website is
perfect.

The first release has four commits and a versioned release, v1.2.0. The course guide also requires a separate final v1.0 tag and exact repository structure. I learned that AI is useful for
generating and revising code, but it does not replace checking real behavior or understanding the
decisions. In a future iteration, I would test accessibility more systematically, improve the evidence log,
and add a more substantial programming project to demonstrate my skills. I would also record teacher
checkpoint feedback and independent tester observations more consistently. The main lesson is that a
usable result and an honest record of how it was achieved are both important parts of software
engineering.
