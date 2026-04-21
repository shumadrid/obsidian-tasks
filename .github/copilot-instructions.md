i want to implement this feature in <https://github.com/obsidian-tasks-group/obsidian-tasks/issues/2920>

Hi all,
First and foremost: Thanks to everyone contributing to this very helpful plugin!
I'd like to add some more inline properties to tasks by default/dropdown somethins like [Task-Name:: first Step][Project:: World Domination]. Is it possible to accomplish that by somehow expanding the Task Modal?

No, it's not possible to change Tasks itself.
someone did recently share their own version of the modal, that offered Tags auto-completion.

<https://github.com/obsidian-tasks-group/obsidian-tasks/discussions/3314>
Modal Form for Creating Tasks WITH tags auto completion

hi, so i followed the relevant discussions about this (but there are so many resources since this plugin is so popular)

and from what i've understood, you mentioned that adding custom properties to the "edit task modal" would be challenging.
but couldn't any new custom properties just be handled the same way the priority property is handled?
im assuming that priority also has additional special handling, but the custom properties that user adds wouldn't need to have that

Basically i'm asking how hard would it be let users define custom properties in the plugin settings.

Example: user defines property "Language" and the available options for that property Python, JavaScript,...

Now the user could also choose the value of this custom property in the edit task modal, the same way they can choose Highest, Normal, Lowest, options for the priority property
I'm not familiar with the codebase, that's why i'm asking
Basically i'm asking how hard would it be let users define custom properties in the plugin settings.

I don't know how to define "hard", but it would be quite a lot of work
setting up the UI for the settings, for the user to define the options
changing how Tasks lines are parsed to read the new info
teaching the Edit Task modal to recognise the new settings and allow editing
error-checking
adding new query instructions for using the new information
teaching the
writing automated tests for all that
writing user docs for it
doing user support for when people ask questions about it
figuring out what happens if we want to add new instructions in future, and the user has already used a name that we wanted to use...
etc etc etc
