import React from "react";
import { Tabs, TabList, TabPanels, Tab, TabPanel } from "@chakra-ui/react";

const UpdateGroupTab = () => {
  return (
    <Tabs variant="enclosed">
      <TabList>
        <Tab fontSize="xs">Group Info</Tab>
        <Tab fontSize="xs">Add Members</Tab>
      </TabList>
      <TabPanels>
        <TabPanel>
          <p>Members</p>
        </TabPanel>
        <TabPanel>
          <p>Add Members</p>
        </TabPanel>
      </TabPanels>
    </Tabs>
  );
};

export default UpdateGroupTab;
