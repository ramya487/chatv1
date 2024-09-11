import React from "react";
import { Tabs, TabList, TabPanels, Tab, TabPanel } from "@chakra-ui/react";
import GroupInfo from "./GroupInfo";

const UpdateGroupTab = () => {
  return (
    <Tabs variant="enclosed">
      <TabList>
        <Tab fontSize="xs">Group Info</Tab>
        <Tab fontSize="xs">Add Members</Tab>
      </TabList>
      <TabPanels>
        <TabPanel>
          <GroupInfo />
        </TabPanel>
        <TabPanel>
          <p>Add Members</p>
        </TabPanel>
      </TabPanels>
    </Tabs>
  );
};

export default UpdateGroupTab;
