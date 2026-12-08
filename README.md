# Lea Bridge Community Wellbeing Hub
**505IT · HCI and Web Development learning portfolio**

[Timekeeping](#timekeeping) · [Weekly work completed](#weekly-progress) · [Website code](#website-code)

## Timekeeping

| Date | Recorded milestone |
| --- | --- |
| 7 December 2026 | Ran the [accessibility check](#six-page-accessibility-check) on all six prototype pages. |
| 8 December 2026 | Verified all eight website source files on `main`. Seven were added that day and the portfolio page was already present. |

The weekly log groups work by study topic. The records give milestone dates but no start times, finish times or hours worked. For the next study session, record the date, task, start and finish times, breaks, minutes spent and a link to the result.

## Weekly progress

| Study week | Work completed | Next learning task |
| --- | --- | --- |
| [1 · Resident needs](week-1/README.md) | Documented Karen’s fictional resident profile and identified the time, place and next step in the booking task. | Observe whether a resident can find a session independently. |
| [2 · Interface design](week-2/README.md) | Compared three layouts and selected visible homepage destinations and a single-page booking form. | Collect dated feedback on the options. |
| [3 · Web development](week-3/README.md) | Connected six pages and carried the selected activity from the listing into the booking form. | Check what the listing shows after the last sample event expires. |
| [4 · Booking feedback](week-4/README.md) | Followed Digital Drop-in to a demo confirmation. Switching to Chair yoga changed the displayed date from 10 to 9 December. | Ask a resident what the confirmation tells them. |
| [5 · Accessibility](week-5/README.md) | Checked a footer link by keyboard. Its focus outline contrast rose from 1.72:1 to 11.72:1. | Repeat checks with images present and test with a screen reader. |
| [6 · Resident testing](week-6/README.md) | Planned the next evaluation. Resident sessions are pending. | Record task completion, prompts and errors, then compare the routes. |

## Website code

| Learning topic | Where to inspect it | What to trace |
| --- | --- | --- |
| Navigation and page structure | [Home](index.html), [Services](services.html), [Portfolio story](portfolio.html) | Follow the shared navigation and the skip link to each page’s main content. |
| Activities and booking | [Activity listing](events.html), [Booking form](confirmation.html), [activity-card code](main.js#L82), [booking code](main.js#L275) | Follow an activity from its card to the form and see how changing the selection updates the date. |
| Form validation and feedback | [Contact form](contact.html), [contact validation](main.js#L357) | Compare the labelled fields with the checks and error messages in the script. |
| Responsive layout | [Stylesheet](styles.css), [media queries](styles.css#L391) | Compare the layout rules at different screen widths and find the reduced-motion setting. |

To try the prototype locally, download the repository, extract it and open `index.html`. Start at Activities, choose an upcoming session if one is listed, then follow it through Booking.

## Persona and task
**Fictional profile · Lea Bridge**

### Karen's story

Karen is a 59-year-old Danish baker. She has called Lea Bridge home since she was 26, when she bought her house in the neighbourhood. Before opening her own bakery, Karen worked as a head baker at Ole & Steen.

Today, she runs a small family bakery with her daughter, Luna, and her husband, Jack. Together, they bring their baking skills and a warm welcome to the local community.

## Three digital wireframes
These diagrams reconstruct the project concepts. Original sketch photographs and dated peer feedback were unavailable.

| A · Card hub | B · Accordion directory | C · Booking wizard |
|---|---|---|
| Home: Services / Activities / Booking / Contact | Directory: expand a category, then inspect the details | Choose an activity → Enter details → Review |
| Named destinations are visible together | Useful for a longer list, but each reveal hides the next choice | Helps with complex transactions, but adds steps to a fixed-date request |

## Implemented refinement
On Contact, tabbing to the first footer link originally gave a green outline on dark green (1.72:1). The revised footer rule sets the outline to white (11.72:1). The same link was focused by keyboard before and after the edit in Chromium 158.0.8127.0. The booking date now has readonly; selecting Digital Drop-in and then Chair yoga updated the displayed date from 10 to 9 December.

## Six-page accessibility check
Lighthouse 13.7.0 ran locally on 7 December 2026. The Accessibility category scored 100/100 on Home, Services, Activities, Booking, Contact and Portfolio. The supplied image directory was missing. The results cover the pages as rendered with those assets unavailable. Participant behaviour and screen-reader usability remain unmeasured.

## Research status
The supplied record contains no completed resident sessions, independent heuristic evaluations or evaluator-led walkthrough. The accompanying evidence package contains the study forms, browser captures and original Lighthouse exports.


<img width="1000" height="1582" alt="clipboard" src="https://github.com/user-attachments/assets/83cad8d8-7f43-4e07-8321-f679e6532b35" />
