export const groups = ["Services", "Industries", "Service areas", "Insights"];
export const pages =
  `Website design|Show visitors what you do, where you work and how to reach you on the first screen.|We map service pages, design phone and desktop layouts, and test the path to a quote. A standalone website starts at $3,500 CAD.
Local SEO|Match the words customers use to the services you actually deliver.|We review your Business Profile, location coverage and internal links. Track calls and inquiries alongside search impressions.
Google Ads|Focus your spend on the jobs you want to quote.|We group searches by intent, exclude irrelevant terms and connect each campaign to a dedicated page. Compare cost per qualified inquiry.
Social media|Turn project photos and customer questions into a repeatable publishing plan.|A month might include a walkthrough, a project detail and answers to booking questions. We track replies and visits to the service page.
Video production|Start with a customer question that works without sound.|We plan vertical shots, readable captions and a closing offer. Confirm footage permissions and production costs before filming.
Branding and creative|Make a truck decal, a search landing page and a social ad feel like one company.|We start with the existing mark and test typography, contrast and image choices at phone size.
Lead automation|Give every inquiry a clear owner.|Record source, send confirmation, assign follow-up and track whether the customer books. Test each handoff with a real device.
#Contractor marketing|Homeowners want to know whether you take on jobs like theirs.|Pair a completed build with its constraints, location and scope. Ask for town and timing before requesting detailed drawings.
Cottage rental marketing|Dates, total cost and sleeping arrangements should be easy to compare.|Build a booking page around the actual calendar, show waterfront access and explain fees before a guest commits.
Landscaping marketing|Attract the right projects before the first site visit.|Separate maintenance from construction. Show access challenges, ask for a slope photo and route seasonal requests to the right crew.
Real estate marketing|A listing page should help a buyer decide whether to visit.|Combine a walkthrough with access notes and viewing windows. Track showing requests separately from valuation inquiries.
Restaurant marketing|Give hungry visitors tonight’s hours and a readable menu.|Use real text for dishes, check reservation links on a phone and send event ads to the relevant date.
Construction web design|Build a project library around decisions a future client will make.|Group custom homes by build type, explain the site conditions and give architects a direct route to submit plans.
Marine marketing|Separate urgent service calls from winter storage requests.|Show launch dates, dock access and service coverage. Ask for boat length and engine details on the appropriate form.
HVAC marketing|A no-heat call and a replacement estimate need different pages.|Show actual dispatch hours, list supported equipment and make emergency calls easy while collecting installations separately.
#Orillia|A mobile business serving Orillia needs a clear coverage boundary.|Show whether calls beyond the city are possible and explain travel charges. See Mobile Mechanic On The Go in our work.
Bracebridge|Property managers often book repairs for owners who are away.|Offer a way to send site photos and identify the local contact who can let a crew in.
Gravenhurst|For a tint shop, location matters as much as finish.|Show booking instructions and where to drop off a vehicle. Our Muskoka Blackout Tinting example pairs both quote and call options.
Huntsville|Visitors comparing places to stay need practical arrival information.|Pair a seasonal stay page with check-in times, parking, pet rules and a date-specific booking button.
Barrie|A homeowner planning a bathroom renovation may have only a photo.|Offer a photo-led first step alongside the estimate form. Our Caliber Glass & Showers project illustrates this choice.
Midland|Boaters looking for service need to know where a technician can meet them.|Use a waterfront service page to separate dockside visits from shop work and ask for marina details.
Collingwood|Seasonal visitors often plan around a specific weekend.|Give winter and summer packages their own availability links, cancellation terms and clear arrival instructions.
Port Carling|Waterfront projects can depend on road and dock access.|Ask whether a property has road access before quoting. Show a comparable installation with the owner’s permission.
Lake of Bays|A cottage address alone may not describe a service route.|Collect the nearest community and access conditions privately. Publish coverage and callout policies rather than client addresses.
Severn|A crew covering a wide township needs enough information to plan a visit.|Ask for a nearby intersection and job type. Group quotes by area and compare travel time with project value.
#What does a website cost in Muskoka in 2027?|Our planning baseline is $3,500 CAD for a website project. That’s our starting price, not a regional average or a fixed future quote.|Count page types rather than pages alone. A gallery with one reusable layout differs from a booking calendar. Ask for a breakdown of content, integrations, launch, hosting and ongoing edits before comparing proposals.
Getting more landscaping leads|Decide which job you want more of before buying traffic.|If you want retaining walls, show a real grade change and explain drainage. Ask for a site photo and the homeowner’s timeline. Review how many inquiries became estimates, not just how many forms arrived.
Google Ads or Facebook Ads?|Search can reach someone who already knows what to ask for. A visual feed can introduce a project they hadn’t considered.|Test one service at a time. Send both audiences to relevant offers, record the source and compare spend per booked visit over the same period.
More direct cottage bookings|Walk through a reservation as a guest choosing between two properties.|Select a weekend, count beds and check the total after cleaning fees. Put the cancellation policy near checkout. Measure completed bookings separately from clicks into the booking engine.
Why am I missing from Google Maps?|First check whether your profile appears when you search for the exact business name.|Verify eligibility, status and category. Compare contact details with the website. Then test a service search from multiple locations. Distance can change results even when nothing is wrong.
A contractor’s marketing budget|Work backwards from what a job contributes after direct costs.|A $5,000 project at 30% gross margin leaves $1,500 before marketing and overhead. If one in five leads closes, $300 per lead would consume that entire margin. Set a lower ceiling that leaves room for profit.
Why visitors leave without calling|Before changing the design, test the actual route to contact.|Open a service page on cellular data, tap the number and send a test form. Check both the confirmation and the recipient inbox. A missing notification needs a different fix from a confusing offer.
Preparing for summer demand|Set the campaign calendar around when people enquire, not when they arrive.|Look back at inquiry dates and mark when your busiest weeks filled. Refresh rates, galleries and capacity before that window. Switch ads to remaining dates when prime weeks sell out.
Local SEO for Orillia businesses|Compare the terms you use internally with the first sentence of recent customer calls.|Build one page around a recurring need. Include a local example, coverage limits and a contact method. Check Search Console for relevant queries and compare them with actual leads.
When to redesign a website|Separate small friction points from structural problems.|If one page underperforms, test a clearer headline and shorter form first. If navigation, mobile layouts and editing are all difficult across the site, price a rebuild and map redirects before launch.`
    .split("\n#")
    .flatMap((chunk, g) =>
      chunk.split("\n").map((row) => {
        const [title = "", intro = "", body = ""] = row.split("|");
        return {
          title,
          intro,
          body,
          g,
          slug:
            (g === 2 ? "marketing-in-" : "") +
            title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/-$/, ""),
        };
      }),
    );
