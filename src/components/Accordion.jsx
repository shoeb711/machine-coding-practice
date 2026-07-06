import { useState } from "react";

const accordionItems = [
  { id: 1, title: "Item 1", content: "Content for item 1." },
  { id: 2, title: "Item 2", content: "Content for item 2." },
  { id: 3, title: "Item 3", content: "Content for item 3." },
  { id: 4, title: "Item 4", content: "Content for item 4." },
  { id: 5, title: "Item 5", content: "Content for item 5." },
];

const AccordionListItem = ({ title, content }) => {
  const [toggleAccordion, setToggleAccordion] = useState(false);

  return (
    <div>
      <div role="button">
        <button onClick={() => setToggleAccordion(!toggleAccordion)}>{title}</button>
        {toggleAccordion && <p>{content}</p>}
      </div>
    </div>
  );
};

const Accordion = () => {
  return (
    <div>
      {accordionItems.map((item) => (
        <AccordionListItem
          key={item.id}
          title={item.title}
          content={item.content}
        />
      ))}
    </div>
  );
};
export default Accordion;
