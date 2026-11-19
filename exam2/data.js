window.MODULES = [
 {
  "n": 7,
  "label": "7–8",
  "title": "Software Defined Networking (SDN)",
  "questions": [
   {
    "id": "m7q1",
    "n": 1,
    "type": "MCQ",
    "section": "What Led Us to SDN?",
    "stem": "An enterprise network does not use SDN. It carries a wide range of equipment: routers, switches and many middleboxes, such as firewalls, network address translators (NATs) and load balancers. Its operators find the network hard to manage, even when every device works as designed.\nWhich property of this network makes it hard to manage?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Operators configure the devices from one central console, so one mistake spreads across the network."
     },
     {
      "key": "B",
      "text": "Vendors share one configuration language, but each device interprets its commands in its own way."
     },
     {
      "key": "C",
      "text": "Each device runs closed vendor software with its own interface, so operators configure each one alone."
     },
     {
      "key": "D",
      "text": "Each router computes its routes alone, and without a network-wide view the chosen paths are often wrong."
     }
    ],
    "answer": "C",
    "why": "Each device runs closed vendor software with its own interface, so every policy is configured device by device. No central console configures the devices, and vendors have no shared configuration language."
   },
   {
    "id": "m7q2",
    "n": 2,
    "type": "MCQ",
    "section": "Why Separate the Data Plane from the Control Plane?",
    "stem": "An enterprise network uses SDN, and its controller maintains a current view of the whole network. A core link in the network is congested, and the network's operator wants to reroute web traffic around it. The change affects 40 of the network's 200 switches.\nHow does the controller's network-wide view help with this change?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "It turns the change into one script that the operator runs on each of the 40 switches."
     },
     {
      "key": "B",
      "text": "It sends the new paths to the hosts, which put the path into each packet's header."
     },
     {
      "key": "C",
      "text": "It computes new rules for all 40 switches at once and installs them on each switch."
     },
     {
      "key": "D",
      "text": "It reroutes only new web flows, and existing flows stay on the congested link."
     }
    ],
    "answer": "C",
    "why": "The controller sees the whole network, so it computes new rules for every switch on the new paths and installs them itself, all at once."
   },
   {
    "id": "m7q3",
    "n": 3,
    "type": "MCQ",
    "section": "Why Separate the Data Plane from the Control Plane?",
    "stem": "Consider an SDN network of 300 routers from three vendors. A remote controller computes the forwarding table of each router and sends it to that router. The network's operator makes two changes. The first change introduces a new routing algorithm. The second change replaces the routers of one vendor with routers from a fourth vendor. The new routers forward packets faster. They also take their forwarding tables from the controller.\nWhich devices need new software or new hardware for each change?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The controller and the routers for the first, and for the second as well"
     },
     {
      "key": "B",
      "text": "The routers alone for the first, and the routers alone for the second"
     },
     {
      "key": "C",
      "text": "The controller alone for the first, and the controller and routers for the second"
     },
     {
      "key": "D",
      "text": "The controller alone for the first, and the routers alone for the second"
     }
    ],
    "answer": "D",
    "why": "A new routing algorithm is controller software. Faster routers are data plane hardware that the vendor-neutral interface already supports."
   },
   {
    "id": "m7q4",
    "n": 4,
    "type": "MULTI",
    "section": "Why Separate the Data Plane from the Control Plane?",
    "stem": "A campus network is a traditional network, in which each router runs its own control plane. The campus operator plans to replace it with an SDN network, and their planning document lists seven claimed advantages of the move.\nWhich claims are true advantages of the SDN network over the traditional one? Select all that apply.",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "A new routing algorithm can be deployed by updating the controller, with no change to the switches."
     },
     {
      "key": "B",
      "text": "Each switch forwards packets faster, because SDN switches use faster hardware than routers."
     },
     {
      "key": "C",
      "text": "Switches and control software can come from different vendors, since an open interface connects them."
     },
     {
      "key": "D",
      "text": "Routing and firewall applications work from one shared network view, not a separate view on each device."
     },
     {
      "key": "E",
      "text": "Hosts need no IP addresses, since the controller identifies each flow by its switch port instead."
     },
     {
      "key": "F",
      "text": "Control capacity and forwarding capacity can grow separately, by adding servers or adding switches."
     },
     {
      "key": "G",
      "text": "Logical centralization runs the controller on one physical server, with no state replicas to manage."
     }
    ],
    "answer": [
     "A",
     "C",
     "D",
     "F"
    ],
    "why": "New algorithms are controller software, each plane can come from a different vendor, applications share one network view, and the two planes scale separately. A logically centralized controller can run on several servers, and hosts still use IP addresses."
   },
   {
    "id": "m7q5",
    "n": 5,
    "type": "MCQ",
    "section": "Control Plane and Data Plane Separation",
    "stem": "Forwarding and routing are the two functions of the network layer. A traditional router performs both of them inside one box. SDN splits them between the switches and a logically centralized controller.\nWhich statement describes where each function runs in an SDN network?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Forwarding runs on the controller, network-wide; routing runs on each switch, locally."
     },
     {
      "key": "B",
      "text": "Forwarding runs on each switch, locally; routing runs on the controller, network-wide."
     },
     {
      "key": "C",
      "text": "Both run on each switch, locally, using rules and routes that the controller sends to it."
     },
     {
      "key": "D",
      "text": "Both run on the controller, network-wide, and each switch relays packets to the controller."
     }
    ],
    "answer": "B",
    "why": "Forwarding is a per-packet decision made locally in switch hardware. Routing computes paths across the whole network, and SDN moves it into software on the controller."
   },
   {
    "id": "m7q6",
    "n": 6,
    "type": "MULTI",
    "section": "Control Plane and Data Plane Separation",
    "stem": "Consider a router in an ISP network. It runs OSPF inside the ISP and BGP with neighboring ISPs. The eight operations below take place on this router.\nWhich operations belong to the data plane? Select all that apply.",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Running Dijkstra on the OSPF link-state database to compute shortest paths"
     },
     {
      "key": "B",
      "text": "Decrementing the TTL of a packet and updating its header checksum"
     },
     {
      "key": "C",
      "text": "Announcing a new prefix to a neighboring ISP in a BGP update message"
     },
     {
      "key": "D",
      "text": "Finding the longest prefix that matches a packet's destination address"
     },
     {
      "key": "E",
      "text": "Copying one incoming multicast packet to each of three output ports"
     },
     {
      "key": "F",
      "text": "Recomputing routes after an OSPF update reports that a link failed"
     },
     {
      "key": "G",
      "text": "Holding a packet in an output queue until its output link is free"
     },
     {
      "key": "H",
      "text": "Building the forwarding table from the routes that OSPF and BGP chose"
     }
    ],
    "answer": [
     "B",
     "D",
     "E",
     "G"
    ],
    "why": "Lookup, TTL rewriting, replication and queueing act on each packet locally, in hardware. Running Dijkstra, announcing prefixes, recomputing routes and building the forwarding table decide what the table contains."
   },
   {
    "id": "m7q7",
    "n": 7,
    "type": "MCQ",
    "section": "Control Plane and Data Plane Separation",
    "stem": "Router R sits inside an ISP network. Its route processor runs OSPF and BGP and computes R's routes. Its forwarding hardware forwards each packet using the forwarding table. At 10:00, the route processor crashes, and it stays down until 10:02. The forwarding hardware keeps running and maintains the forwarding table as it was at 10:00. At 10:01, the link between two other routers in the ISP, X and Y, fails. Some paths in R's forwarding table cross that link.\nWhich statement describes router R between 10:01 and 10:02?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "R keeps forwarding with its 10:00 table, and paths across the failed link are not rerouted."
     },
     {
      "key": "B",
      "text": "R stops forwarding all packets, since each table lookup needs the route processor."
     },
     {
      "key": "C",
      "text": "R keeps forwarding and reroutes around the failed link, since its hardware computes paths."
     },
     {
      "key": "D",
      "text": "R keeps forwarding but stops decrementing TTLs, since the route processor rewrites headers."
     }
    ],
    "answer": "A",
    "why": "Lookup, TTL rewriting and forwarding run in the forwarding hardware with the 10:00 table, so they continue. Rerouting needs the route processor, so paths across the failed link stay stale until 10:02."
   },
   {
    "id": "m7q8",
    "n": 8,
    "type": "MULTI",
    "section": "Control Plane and Data Plane Separation",
    "stem": "Consider an SDN network with a controller and OpenFlow switches S1 to S8. Each switch maintains a pipeline of flow tables, numbered from table 0. The five operations below take place in this network.\nWhich operations belong to the control plane? Select all that apply.",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Matching a packet from 10.0.0.5 to TCP port 80 against the rules in table 0"
     },
     {
      "key": "B",
      "text": "Computing a path from host H1 to host H2 across the current topology"
     },
     {
      "key": "C",
      "text": "Sending a packet out of port 3, as the action of its matching rule instructs"
     },
     {
      "key": "D",
      "text": "Recomputing paths after S1 reports that its link to S2 is down"
     },
     {
      "key": "E",
      "text": "Discarding a packet from 10.0.0.9 because its matching rule's action is drop"
     }
    ],
    "answer": [
     "B",
     "D"
    ],
    "why": "Computing and recomputing paths are control plane work: network-wide decisions made in software on the controller. Matching, forwarding and discarding act on each packet with the rules already in the table, which is data plane work."
   },
   {
    "id": "m7q9",
    "n": 9,
    "type": "MCQ",
    "section": "Control Plane and Data Plane Separation",
    "stem": "A firewall sits between an enterprise network and the Internet. The split between the data plane and the control plane applies to this middlebox as it does to routers and switches. The firewall maintains a table of rules, and each rule has a pattern, an action and a counter. The firewall performs four operations:\n1. It matches the five-tuple of each arriving packet against the rules. It then drops or forwards the packet as the action of the matching rule specifies.\n2. It adds one to the counter of the rule that each packet matches.\n3. It installs the rules of a new security policy that the firewall's administrator sends.\n4. It deletes the rules of an old policy that the administrator withdraws.\nWhich operations belong to the firewall's data plane?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Operation 1 only"
     },
     {
      "key": "B",
      "text": "Operations 1 and 2"
     },
     {
      "key": "C",
      "text": "Operations 1, 2 and 4"
     },
     {
      "key": "D",
      "text": "Operations 1 and 3"
     }
    ],
    "answer": "B",
    "why": "Matching, dropping or forwarding, and counting act on each packet with the rules already in the table, so they are data plane work. Installing and deleting rules changes the table itself, so it is not data plane work."
   },
   {
    "id": "m7q10",
    "n": 10,
    "type": "MCQ",
    "section": "Control Plane and Data Plane Separation",
    "stem": "Consider a server load balancer in front of a pool of web servers. Clients send their requests to the load balancer's public address, and the load balancer maintains a server table that lists the servers in the pool. Besides rewriting the headers of the packets it handles, the load balancer also sends packets of its own. It performs four operations:\n1. It hashes the five-tuple of each arriving client packet to pick a server from the table. It then rewrites the packet's destination address to that server's address.\n2. It rewrites the source address of each server reply to the public address.\n3. Every few seconds, it sends a test request to each server, and it removes from the table any server that does not reply.\n4. It adds a new server to the table when the load balancer's administrator adds that server to the pool.\nWhich operations belong to the load balancer's data plane?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Operation 2 only"
     },
     {
      "key": "B",
      "text": "Operations 1 and 3"
     },
     {
      "key": "C",
      "text": "Operations 1, 2 and 3"
     },
     {
      "key": "D",
      "text": "Operations 1 and 2"
     }
    ],
    "answer": "D",
    "why": "Rewriting client packets and server replies acts on each packet with the existing table, so it is data plane work. Health checks send packets, but they decide which servers the table lists, so they are not data plane work."
   },
   {
    "id": "m7q11",
    "n": 11,
    "type": "MCQ",
    "section": "Control Plane and Data Plane Separation",
    "stem": "Consider an SDN network of 40 routers and one remote controller. The controller computes the forwarding table of each router and sends it to that router. The routers maintain no backup paths. A router that loses contact with the controller continues to use the table it maintains, and its entries do not expire. Some traffic crosses the link between routers R1 and R2. The controller then goes down, and it stays down for ten minutes. During those ten minutes, the link between R1 and R2 fails.\nWhile the controller is down, what happens to the traffic whose path uses the link between R1 and R2?",
    "figures": [
     {
      "src": "img/3c3f26e7174d.jpeg",
      "caption": "Controller outage and link failure in an SDN network"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "R1 and R2 compute a new path around the failed link and use it at once."
     },
     {
      "key": "B",
      "text": "It is dropped at R1 or R2 until the controller returns and sends new tables."
     },
     {
      "key": "C",
      "text": "Its packets loop among other routers until their TTL expires, as the tables are stale."
     },
     {
      "key": "D",
      "text": "It still gets through, since the table entries that use the link do not expire."
     }
    ],
    "answer": "B",
    "why": "Routers maintain only the tables they were given and cannot compute around the failure, so the traffic is dropped until the controller returns."
   },
   {
    "id": "m7q12",
    "n": 12,
    "type": "MCQ",
    "section": "Control Plane and Data Plane Separation",
    "stem": "Consider an enterprise network that uses SDN. Its functions are divided into a management plane, a control plane and a data plane. The enterprise's operator wants to stop guest devices from reaching the payroll servers. The following four actions take place:\n1. The enterprise's security team defines the policy \"guest devices may not reach the payroll servers\" in a policy application.\n2. The controller turns the policy into drop rules and installs them on the edge switches.\n3. An edge switch drops a packet that a guest laptop sends to a payroll server.\n4. A monitoring service polls the controller every minute for its load and for the number of rules it maintains. Which actions is the management plane responsible for?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Action 1 only"
     },
     {
      "key": "B",
      "text": "Actions 1 and 2"
     },
     {
      "key": "C",
      "text": "Actions 2 and 4"
     },
     {
      "key": "D",
      "text": "Actions 1 and 4"
     }
    ],
    "answer": "D",
    "why": "Defining the policy and monitoring the controller are management plane work. Installing rules is control plane work, and dropping packets is data plane work."
   },
   {
    "id": "m7q13",
    "n": 13,
    "type": "MCQ",
    "section": "The SDN Architecture",
    "stem": "Consider an SDN network with three layers: network-control applications at the top, an SDN controller in the middle, and SDN-controlled switches at the bottom. The switches form the infrastructure layer.\nWhat is the infrastructure layer responsible for?",
    "figures": [
     {
      "src": "img/4e30a90be3ad.jpeg",
      "caption": "Components of the SDN architecture"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "Forwarding packets based only on their destination IP address, by longest prefix match"
     },
     {
      "key": "B",
      "text": "Computing its own forwarding rules from operator policy, on each switch's processor"
     },
     {
      "key": "C",
      "text": "Maintaining the network state, including copies of the flow tables, for the controller"
     },
     {
      "key": "D",
      "text": "Forwarding packets according to rules that the control plane computes and installs"
     }
    ],
    "answer": "D",
    "why": "The infrastructure layer forwards packets according to rules the control plane computes and installs. It computes no rules, and the controller, not the switches, maintains the network state. Its rules can match many header fields."
   },
   {
    "id": "m7q14",
    "n": 14,
    "type": "MCQ",
    "section": "The SDN Controller Architecture",
    "stem": "In a company's SDN network, a traffic-engineering application runs on SDN controller X. The application calls a REST API that controller X offers to applications. The company then replaces controller X with controller Y. Controller Y is developed by a different software project. Controller Y also offers a REST API to applications. After the change, the company's network operator observes three things.\n1. The switches communicate with controller Y and provide it with events and flow statistics.\n2. Controller Y installs rules on the switches for its own routing application.\n3. Every call that the traffic-engineering application makes to controller Y fails.\nWhich cause explains all three observations?",
    "figures": [
     {
      "src": "img/2d3853323d8c.jpeg",
      "caption": "Three observations after controller Y replaces controller X"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "Controller Y sets its own API for applications, and that API differs from the API of X."
     },
     {
      "key": "B",
      "text": "The standard REST interface for SDN applications changed between controllers X and Y."
     },
     {
      "key": "C",
      "text": "The switches run a different OpenFlow version from controller Y and reject its rules."
     },
     {
      "key": "D",
      "text": "Controller Y has not yet learned the network state, so it refuses the application's calls."
     }
    ],
    "answer": "A",
    "why": "The northbound interface, the API a controller offers to applications, has no standard, so an application written for X's API fails on Y's. The southbound side, between switches and controller, still works."
   },
   {
    "id": "m7q15",
    "n": 15,
    "type": "MCQ",
    "section": "SDN Controllers: Centralized vs Distributed",
    "stem": "In an SDN network, the controller runs on a single server. To remove this single point of failure, the network's operator moves the controller to a cluster of three servers. Applications still see one logically centralized controller, and the controller is built to tolerate crash failures.\nWhich statement describes what the cluster gains and what it costs?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The control plane stays available when one server crashes, but the servers must keep the network state consistent."
     },
     {
      "key": "B",
      "text": "The control plane stays available when a server installs wrong rules, but each application must pick one server."
     },
     {
      "key": "C",
      "text": "The control plane stays available when one server crashes, but each switch must now maintain three copies of its flow table."
     },
     {
      "key": "D",
      "text": "The control plane stays available when one server crashes, but the switches stop forwarding packets while the servers recover."
     }
    ],
    "answer": "A",
    "why": "A cluster survives a server crash, at the cost of keeping the network state consistent across servers."
   },
   {
    "id": "m7q16",
    "n": 16,
    "type": "TF",
    "section": "SDN Controllers: Centralized vs Distributed",
    "stem": "Consider a distributed SDN controller of four nodes, N1 to N4. Each node controls its own group of switches. The controller is built to tolerate crash failures only. Node N2 stops and does not restart. Node N3 keeps running, but a software fault makes it install wrong rules on its switches.\nAfter these two faults, a neighboring node controls the switches of N2, and N3 still sends instructions to its own switches.",
    "figures": [
     {
      "src": "img/2a9668afb3c7.jpeg",
      "caption": "Four nodes of a distributed SDN controller and their switches"
     }
    ],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "A crashed node is replaced by a neighbor. A node with an arbitrary failure keeps control of its switches, because the controller tolerates only crash failures."
   },
   {
    "id": "m7q17",
    "n": 17,
    "type": "TF",
    "section": "SDN Controllers: Centralized vs Distributed",
    "stem": "Consider an SDN network of 200 bare-metal switches. The controller runs on three servers. The switches forward the packets of known flows without delay. A known flow is one that the switches have already seen. The first packet of each new flow now waits several seconds at the controller.\nAdding bare-metal switches provides this network with the capacity that it lacks.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "Packets of known flows are forwarded without delay. The slow part is the controller setting up new flows, so the network lacks control plane capacity."
   },
   {
    "id": "m7q18",
    "n": 18,
    "type": "TF",
    "section": "SDN Controllers: Centralized vs Distributed",
    "stem": "An SDN network has 200 switches and a controller cluster of three servers. The switches forward the packets of known flows without delay. A known flow is one that the switches have already seen. The first packet of each new flow waits several seconds at the controller.\nAdding servers to the controller cluster addresses this delay.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "The delay comes from the controller setting up new flows, which is control plane work. Adding servers adds control plane capacity, and the two planes scale separately."
   },
   {
    "id": "m7q19",
    "n": 19,
    "type": "TF",
    "section": "SDN Infrastructure Layer",
    "stem": "An OpenFlow switch has two rules in its flow table:\n1. A rule for flow F forwards the packets of flow F out of port 2. This rule never expires.\n2. A default rule sends every packet that matches no other rule to the controller.\nThe switch loses its connection to the controller, but it retains both rules. A packet of flow F then arrives.\nThe switch forwards this packet out of port 2 without contacting the controller.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "The packet matches an installed rule, so the switch forwards it on its own. Forwarding with installed rules needs no controller, and only packets that reach the default rule depend on it."
   },
   {
    "id": "m7q20",
    "n": 20,
    "type": "TF",
    "section": "SDN Infrastructure Layer",
    "stem": "An OpenFlow switch has two rules in its flow table:\n1. A high-priority rule matches destination address 192.0.2.8 and TCP destination port 22. Its action drops the packet.\n2. A low-priority rule matches destination prefix 192.0.2.0/24. Its action forwards the packet out of port 5.\nTwo packets arrive for 192.0.2.8: one for TCP port 22 and one for TCP port 80.\nThe switch handles the two packets differently, even though they have the same destination address.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "OpenFlow rules can match transport-layer fields as well as addresses. The port 22 packet matches the drop rule, and the port 80 packet matches only the prefix rule, so it leaves through port 5."
   },
   {
    "id": "m7q21",
    "n": 21,
    "type": "MCQ",
    "section": "SDN Infrastructure Layer",
    "stem": "An OpenFlow 1.3 switch has no default rule installed. A packet arrives that matches no rule in any of the switch's flow tables.\nWhat does the switch do with the packet?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The switch applies the rule whose match comes closest to the packet."
     },
     {
      "key": "B",
      "text": "The switch floods the packet on all of its other ports."
     },
     {
      "key": "C",
      "text": "The switch discards the packet at the end of the lookup."
     },
     {
      "key": "D",
      "text": "The switch holds the packet until a matching rule is added."
     }
    ],
    "answer": "C",
    "why": "In OpenFlow 1.3, a packet that matches no rule follows the default rule, and with no default rule the switch discards it. That is why operators install a default rule that sends such packets to the controller."
   },
   {
    "id": "m7q22",
    "n": 22,
    "type": "MCQ",
    "section": "SDN Infrastructure Layer",
    "stem": "Consider an OpenFlow switch with two flow tables in its pipeline. A TCP packet arrives with source address 10.0.0.5, destination address 10.0.1.9 and destination port 80.\nTable 1 contains two rules. The rule in row 1 matches source addresses in 10.0.0.0/24, and its action sends the packet to the next flow table. The rule in row 2 matches TCP destination port 80, and its action forwards the packet out of port 4.\nTable 2 contains two rules. The rule in row 1 matches every packet, and its action sends the packet to the controller. The rule in row 2 matches destination address 10.0.1.9, and its action forwards the packet out of port 7.\nIn each flow table, the rule in row 1 has the higher priority.\nWhat happens to the packet?",
    "figures": [
     {
      "src": "img/0dfa54f5e335.jpeg",
      "caption": "Flow tables 1 and 2 of an OpenFlow switch"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "The packet leaves through port 4 only."
     },
     {
      "key": "B",
      "text": "The packet leaves through port 7 only."
     },
     {
      "key": "C",
      "text": "The packet goes to the controller only."
     },
     {
      "key": "D",
      "text": "The packet goes to the controller and to port 7."
     }
    ],
    "answer": "C",
    "why": "In each table, the rule in row 1 has the higher priority. Table 1 sends the packet to table 2, and table 2 sends it to the controller."
   },
   {
    "id": "m7q23",
    "n": 23,
    "type": "MCQ",
    "section": "SDN Infrastructure Layer",
    "stem": "Consider an enterprise network that replaces its border router and its firewall with one OpenFlow switch. The switch maintains one table of rules, and each rule has a priority. Telnet traffic uses TCP destination port 23. The enterprise's operator wants to block all Telnet traffic into the network, except the Telnet sessions of one administrator's host, 198.51.100.7. The administrator's Telnet sessions are meant to pass through a logging host on switch port 3. The operator installs the following three rules:\n1. A high-priority rule matches TCP destination port 23. Its action drops the packet.\n2. A medium-priority rule matches source address 198.51.100.7 and TCP destination port 23. Its action forwards the packet out of switch port 3.\n3. A low-priority rule matches destination prefix 203.0.113.0/24. Its action forwards the packet out of switch port 2.\nThe administrator's host opens a Telnet session to server 203.0.113.20.\nWhat happens to the first packet of this session?",
    "figures": [
     {
      "src": "img/9f5f326a80e7.jpeg",
      "caption": "Rules of the border OpenFlow switch"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "The packet leaves through switch port 3."
     },
     {
      "key": "B",
      "text": "The packet is dropped at the switch."
     },
     {
      "key": "C",
      "text": "The packet leaves through switch port 2."
     },
     {
      "key": "D",
      "text": "The packet goes to the controller."
     }
    ],
    "answer": "B",
    "why": "The packet matches all three rules, and the highest-priority rule, the drop rule, is the one applied."
   },
   {
    "id": "m7q24",
    "n": 24,
    "type": "MCQ",
    "section": "SDN Southbound Interfaces",
    "stem": "An OpenFlow switch communicates with the controller and provides it with information through three mechanisms: packet-in messages, event-based messages and flow statistics.\nSituation 1: A packet arrives from a new flow that the switch has no rule for, so the default rule sends it to the controller.\nSituation 2: A QoS application needs the traffic volume of each flow on a link, once a minute.\nIn each situation, which mechanism does the switch use to communicate with the controller and provide it with information?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "A packet-in for situation 1, and flow statistics for situation 2"
     },
     {
      "key": "B",
      "text": "An event-based message for situation 1, and flow statistics for situation 2"
     },
     {
      "key": "C",
      "text": "A packet-in for situation 1, and one packet-in per packet for situation 2"
     },
     {
      "key": "D",
      "text": "Flow statistics for situation 1, and event-based messages for situation 2"
     }
    ],
    "answer": "A",
    "why": "A packet whose matching rule sends it to the controller travels as a packet-in. Per-flow volumes come from flow entry counters, reported as flow statistics. Event-based messages report port changes."
   },
   {
    "id": "m7q25",
    "n": 25,
    "type": "MCQ",
    "section": "An Example Controller: ONOS",
    "stem": "Consider an Open Network Operating System (ONOS) cluster of three instances that controls five switches. Each instance is the master for a group of the switches. The network then grows to fifty switches, and the control load exceeds what three instances can handle.\nHow does ONOS handle the higher load?",
    "figures": [
     {
      "src": "img/693f832bc168.jpeg",
      "caption": "An ONOS cluster and its switches"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "The busiest switches get a second master, and the two masters split their work."
     },
     {
      "key": "B",
      "text": "ONOS adds instances to the cluster and spreads the switches over more masters."
     },
     {
      "key": "C",
      "text": "Each instance moves to a larger server and retains the same group of switches."
     },
     {
      "key": "D",
      "text": "ZooKeeper takes over some of the switches and writes their rules on their behalf."
     }
    ],
    "answer": "B",
    "why": "ONOS scales out: new instances join the cluster, and the switches are spread over more masters, with one master per switch. ZooKeeper tracks which instance is the master of each switch, and it writes no rules."
   },
   {
    "id": "m7q26",
    "n": 26,
    "type": "MCQ",
    "section": "An Example Controller: ONOS",
    "stem": "Consider an Open Network Operating System (ONOS) cluster of three instances that controls five switches. Each switch is connected to all three instances, and one of them is its master. One instance fails. It was the master for two of the switches.\nWhat happens to those two switches?",
    "figures": [
     {
      "src": "img/dd54d8b3f289.jpeg",
      "caption": "An ONOS cluster and its switches (Module 8). For simplicity, only one link is drawn for each switch"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "The switches run their own control logic until an operator restarts the instance."
     },
     {
      "key": "B",
      "text": "The switches wait without a master until the failed instance is restarted."
     },
     {
      "key": "C",
      "text": "For each switch, a consensus election picks a new master from the running instances."
     },
     {
      "key": "D",
      "text": "Each switch then accepts rules from both running instances, and no new master is chosen."
     }
    ],
    "answer": "C",
    "why": "A consensus election picks a new master for each orphaned switch from the running instances it is already connected to."
   },
   {
    "id": "m7q27",
    "n": 27,
    "type": "TF",
    "section": "An Example Controller: ONOS",
    "stem": "Consider an Open Network Operating System (ONOS) cluster that controls a network of switches. An application needs a connection between host A and host B. The application requests this connection through the ONOS intent framework.\nThe application computes the path from host A to host B and provides ONOS with the forwarding rules for each switch on that path.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "Under the intent framework, the application states what it wants, and ONOS chooses the path and the rules."
   },
   {
    "id": "m7q28",
    "n": 28,
    "type": "MCQ",
    "section": "Programming the Data Plane: The Motivation",
    "stem": "OpenFlow 1.0 matched packets on 12 header fields. Less than four years later, OpenFlow 1.4 matched on 41 header fields.\nWhich problem with the growing number of header fields led to P4?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Each added field slows the lookup, so the switches can no longer forward at line rate."
     },
     {
      "key": "B",
      "text": "Each vendor added its own fields, so the interface stopped being vendor-agnostic."
     },
     {
      "key": "C",
      "text": "Each version dropped older fields, so rules written for earlier versions broke."
     },
     {
      "key": "D",
      "text": "Each new encapsulation needs more fields, so each one forces a new version."
     }
    ],
    "answer": "D",
    "why": "Each new encapsulation needed new header fields and a new OpenFlow version. P4 replaces this cycle of new versions with programmable parsing and matching."
   },
   {
    "id": "m7q29",
    "n": 29,
    "type": "MCQ",
    "section": "Programming the Data Plane: The Motivation",
    "stem": "In an SDN network, P4 and OpenFlow are both used between the controller and the switches.\nHow are the two related?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "P4 configures the parser and tables; OpenFlow-style APIs populate them with rules."
     },
     {
      "key": "B",
      "text": "P4 replaces OpenFlow as the southbound API, since a P4 program also contains the rules."
     },
     {
      "key": "C",
      "text": "P4 is a routing protocol, like BGP, that runs in the control plane above OpenFlow."
     },
     {
      "key": "D",
      "text": "OpenFlow configures the parser and tables; P4 populates them with rules."
     }
    ],
    "answer": "A",
    "why": "P4 configures the parser and tables. APIs such as OpenFlow then populate those tables with rules."
   },
   {
    "id": "m7q30",
    "n": 30,
    "type": "MCQ",
    "section": "Programming the Data Plane: The Motivation",
    "stem": "A P4 program for an SDN network runs correctly on a software switch in a test lab. The network's operator then wants to run the same program, without rewriting it, on hardware switches from two different vendors. Which property of P4 allows this, and how?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Protocol independence: the program defines its own parser, so it fits any switch."
     },
     {
      "key": "B",
      "text": "Target independence: a compiler maps the program onto each vendor's switch."
     },
     {
      "key": "C",
      "text": "Reconfigurability: the controller changes how each switch parses packets."
     },
     {
      "key": "D",
      "text": "Disaggregation: an open interface lets each vendor supply its own controller."
     }
    ],
    "answer": "B",
    "why": "Target independence: a compiler maps one P4 program onto each device. Protocol independence concerns which headers the program defines."
   },
   {
    "id": "m7q31",
    "n": 31,
    "type": "TF",
    "section": "Programming the Data Plane: P4's Forwarding Model",
    "stem": "The switches of an SDN network must handle a new tunnel header and forward packets based on the tunnel ID inside it. The network's operator writes one P4 program for this.\nThis one program defines both the parser that extracts the tunnel ID and the match+action table that forwards on it.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "A P4 program defines the parser, which extracts header fields, and the match+action tables that act on them. Populate operations then fill the table with entries."
   },
   {
    "id": "m7q32",
    "n": 32,
    "type": "MCQ",
    "section": "Programming the Data Plane: P4's Forwarding Model",
    "stem": "Consider a network of P4 switches controlled by an SDN controller. The network's operator wants the switches to forward packets according to a field in a new protocol header. The switches do not support this protocol yet. Which sequence of operations lets the switches forward packets based on that field?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Populate operations only, which add entries to the tables already set up"
     },
     {
      "key": "B",
      "text": "A configure operation first, then populate operations that add entries"
     },
     {
      "key": "C",
      "text": "A configure operation only, since the parser decides each packet's output port"
     },
     {
      "key": "D",
      "text": "Populate operations first, then a configure operation for the parser"
     }
    ],
    "answer": "B",
    "why": "A configure operation must first set up the parser and a stage for the new field. Populate operations then add the entries that match on it."
   },
   {
    "id": "m7q33",
    "n": 33,
    "type": "TF",
    "section": "Programming the Data Plane: P4's Forwarding Model",
    "stem": "A network replaces its P4 switches with OpenFlow switches. On each P4 switch, two match+action tables run in parallel. One table matches the source IP address, and the other matches the TCP destination port. Neither table depends on the result of the other. OpenFlow supports both match fields, and the controller installs both tables on each OpenFlow switch.\nThe OpenFlow switches still apply the two tables in parallel.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "OpenFlow chains tables only in series, so the lookups run one after the other."
   },
   {
    "id": "m7q34",
    "n": 34,
    "type": "MCQ",
    "section": "SDN Applications: Overview",
    "stem": "A routing application on an SDN controller computes a path from host A to host B.\nHow does the application get the path installed on the switches?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "It instructs the controller, which installs the rules on the switches along the path."
     },
     {
      "key": "B",
      "text": "It connects to each switch on the path and writes the forwarding rules itself."
     },
     {
      "key": "C",
      "text": "It is compiled into the switches' hardware, where it computes the path per packet."
     },
     {
      "key": "D",
      "text": "It sends a packet along the path, and each switch learns the route from that packet."
     }
    ],
    "answer": "A",
    "why": "Applications do not talk to switches. The application instructs the controller, which installs the rules."
   },
   {
    "id": "m7q35",
    "n": 35,
    "type": "MCQ",
    "section": "SDN Application Example: A Software Defined Internet Exchange",
    "stem": "Consider a Software Defined Internet Exchange Point (SDX) at which three ASes, AS A, AS B and AS C, exchange traffic. The SDX provides each participant AS with its own virtual SDN switch. The virtual switch connects the border router of the AS to every other participant.\nWhy is this abstraction useful?",
    "figures": [
     {
      "src": "img/81b70d2b7eef.jpeg",
      "caption": "SDX with virtual switches"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "Each AS runs its own controller, which installs the AS's rules on the fabric directly."
     },
     {
      "key": "B",
      "text": "Each AS writes its own policies as if it were alone, and the SDX combines them."
     },
     {
      "key": "C",
      "text": "Each AS gets a fixed share of the fabric's capacity, which protects it from congestion."
     },
     {
      "key": "D",
      "text": "Each AS can change how the other participants forward traffic on their own switches."
     }
    ],
    "answer": "B",
    "why": "Each AS writes policies as if it were the only participant, and the SDX combines them into one switch policy."
   },
   {
    "id": "m7q36",
    "n": 36,
    "type": "MCQ",
    "section": "SDN Application Example: A Software Defined Internet Exchange",
    "stem": "Consider a Software Defined Internet Exchange Point (SDX) at which AS A, AS B and AS C exchange traffic. AS A writes this outbound policy in Pyretic:\n(match(dstport = 80) >> fwd(B)) + (match(dstport = 443) >> fwd(C))\nA packet from AS A has destination port 22. Consider this policy on its own. Ignore the SDX default that sends unmatched traffic along the BGP-selected route.\nWhat does the policy do with this packet?",
    "figures": [
     {
      "src": "img/8dfe6ad0a6f8.jpeg",
      "caption": "SDX outbound policy of AS A"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "It forwards the packet to B, since the sub-policy for B comes first."
     },
     {
      "key": "B",
      "text": "It sends one copy to B and one to C, since + sends it to both."
     },
     {
      "key": "C",
      "text": "It drops the packet, since neither sub-policy matches port 22."
     },
     {
      "key": "D",
      "text": "It sends the packet to the controller as a packet-in for a decision."
     }
    ],
    "answer": "C",
    "why": "The + operator returns only what each sub-policy matches. Neither matches port 22, so the output is empty and the packet is dropped."
   },
   {
    "id": "m7q37",
    "n": 37,
    "type": "MCQ",
    "section": "SDN Application Example: A Software Defined Internet Exchange",
    "stem": "At a Software Defined Internet Exchange Point (SDX), AS A writes an outbound policy that sends its port 80 traffic to AS B. AS D writes an outbound policy that sends its port 80 traffic to AS E.\nHow does the SDX handle the two policies?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "It drops the port 80 traffic of A and D until the two ASes resolve the conflict through BGP."
     },
     {
      "key": "B",
      "text": "It installs whichever policy arrived first and rejects the other as a conflict."
     },
     {
      "key": "C",
      "text": "It hands the port 80 traffic of A and D to the route server, which picks a path."
     },
     {
      "key": "D",
      "text": "It combines the two into one switch policy, and each covers only the traffic of its AS."
     }
    ],
    "answer": "D",
    "why": "An outbound policy covers only its own AS's traffic, so the two never conflict and the SDX combines them."
   },
   {
    "id": "m7q38",
    "n": 38,
    "type": "TF",
    "section": "SDN Application Example: A Software Defined Internet Exchange",
    "stem": "Consider a Software Defined Internet Exchange Point (SDX). At the SDX, a participant's policy can send traffic to a neighbor AS that never advertised a route for that traffic.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The SDX applies a policy only to traffic for which the chosen next-hop AS has advertised a route."
   },
   {
    "id": "m7q39",
    "n": 39,
    "type": "TF",
    "section": "SDN Application Example: A Software Defined Internet Exchange",
    "stem": "Consider a Software Defined Internet Exchange Point (SDX) at which AS A, AS B and AS C exchange traffic. The following facts hold:\n1. AS C has advertised a BGP route for the prefix 10.1.0.0/16.\n2. AS A writes an outbound policy at the SDX: send its traffic for TCP port 443 to AS C.\n3. A host in AS A sends traffic to TCP port 443 on a server at 10.1.2.3, an address inside 10.1.0.0/16.\nThe SDX forwards this traffic to AS C.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "An SDX applies a policy only to traffic for which the chosen next-hop AS has advertised a route. AS C advertised 10.1.0.0/16, so the policy applies and the traffic goes to AS C."
   },
   {
    "id": "m7q40",
    "n": 40,
    "type": "MCQ",
    "section": "SDN Applications: Wide Area Traffic Delivery",
    "stem": "A large ISP wants its web traffic to pass through a firewall and then a load balancer. Today the ISP steers traffic to a fixed set of middleboxes by manipulating internal BGP. The ISP also connects to a Software Defined Internet Exchange Point (SDX).\nWhat does the SDX offer instead?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "It matches exactly the desired traffic and sends it through the chosen middleboxes in order."
     },
     {
      "key": "B",
      "text": "It adds middleboxes at each of the ISP's edge sites, so traffic is not redirected."
     },
     {
      "key": "C",
      "text": "It sends web traffic through both middleboxes in parallel, so their order no longer matters."
     },
     {
      "key": "D",
      "text": "It redirects the traffic of whole destination prefixes through the chosen middleboxes."
     }
    ],
    "answer": "A",
    "why": "An SDX matches exactly the traffic wanted and steers it through a chosen sequence of middleboxes. Internal BGP moves whole prefixes."
   },
   {
    "id": "m7q41",
    "n": 41,
    "type": "TF",
    "section": "SDN Applications: Wide Area Traffic Delivery",
    "stem": "A web service runs on servers at several locations. Client traffic for the service enters through a Software Defined Internet Exchange Point (SDX). The service wants the SDX to balance the load across its servers.\nTo do this, the SDX relies on the service's DNS server to return a different server address to each client.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The SDX gives the service one anycast address and rewrites each packet's destination to the chosen server at the exchange. DNS caching therefore cannot leave clients on a stale or failed server."
   },
   {
    "id": "m7q42",
    "n": 42,
    "type": "TF",
    "section": "SDN Applications: Wide Area Traffic Delivery",
    "stem": "AS B connects to a Software Defined Internet Exchange Point (SDX) through two ports, B1 and B2. AS B wants to choose which port each flow of incoming traffic uses. It installs forwarding rules at the SDX to do this. These rules can match only the destination IP address of each packet, as BGP does.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "An SDX rule can also match the source IP address and source port, so AS B picks the entry port directly. BGP routes only on the destination address."
   }
  ]
 },
 {
  "n": 9,
  "label": "9",
  "title": "Internet Security",
  "questions": [
   {
    "id": "m9q1",
    "n": 1,
    "type": "MCQ",
    "section": "Properties of Secure Communication",
    "stem": "A bank accepts encrypted money transfer requests and runs no integrity check. A customer sends such a request. An attacker on the path cannot decrypt the request. The attacker changes some bits of the encrypted request and forwards it. The bank decrypts the request and reads a different destination account number. Which statement describes the properties of secure communication in this attack?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Confidentiality fails, and integrity holds, since the request stayed encrypted throughout."
     },
     {
      "key": "B",
      "text": "Integrity fails, and confidentiality holds, since the attacker never read the request."
     },
     {
      "key": "C",
      "text": "Confidentiality and integrity both fail, since the attacker changed the request's bits."
     },
     {
      "key": "D",
      "text": "Authentication fails, since the changed request no longer comes from the customer."
     }
    ],
    "answer": "B",
    "why": "The attacker could not read the request, so confidentiality held. Encryption hides content but does not detect changes, and with no integrity check the altered request went unnoticed, so integrity failed."
   },
   {
    "id": "m9q2",
    "n": 2,
    "type": "MCQ",
    "section": "Properties of Secure Communication",
    "stem": "A company runs a web server for its customers. A botnet floods the server, and the customers' requests go unanswered. The bots send the flood from their own addresses. The company asks its upstream provider to blackhole the server's /32 address. The provider honors the request.\nAfter the blackholing, which statement describes the properties of secure communication for the web server?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Availability returns, since the flood no longer fills the provider's links toward the server."
     },
     {
      "key": "B",
      "text": "Confidentiality fails, since the provider reads the destination address of each packet it discards."
     },
     {
      "key": "C",
      "text": "Integrity fails, since the provider discards packets that the customers sent to the server."
     },
     {
      "key": "D",
      "text": "Availability stays lost, and neither the attack nor the blackholing affected the other properties."
     }
    ],
    "answer": "D",
    "why": "Blackholing drops all traffic to the /32, so customers still cannot reach the server. The flood reads no request, alters none and forges no address."
   },
   {
    "id": "m9q3",
    "n": 3,
    "type": "MCQ",
    "section": "DNS Abuse",
    "stem": "Round robin DNS and Content Distribution Networks (CDNs) return several A records for one name. This makes legitimate services reliable. A spammer runs a scam site and uses the same technique.\nHow does returning several addresses help the spammer?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Each victim reaches the nearest address, so the scam site loads faster than competing sites"
     },
     {
      "key": "B",
      "text": "The scam stays online until every address is removed, since one working address is enough"
     },
     {
      "key": "C",
      "text": "Each address belongs to a different registrar, so no single registrar can suspend the name"
     },
     {
      "key": "D",
      "text": "The spam email leaves from many mail servers, so no single server's sending rate stands out"
     }
    ],
    "answer": "B",
    "why": "With many addresses, the scam survives until every one is taken down."
   },
   {
    "id": "m9q4",
    "n": 4,
    "type": "TF",
    "section": "DNS Abuse",
    "stem": "A scam site uses a fast-flux service network. A victim looks up the site's name and connects to the returned address, which belongs to a compromised home machine. After the TTL of that answer expires, the victim looks up the name again and connects to a different home machine.\nBoth home machines relay the victim's requests to the same server, which hosts the scam's content.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "Flux agents are compromised home machines that relay requests to the mothership, which hosts the content. Rotating the agents changes the address the victim reaches, not where the content is hosted."
   },
   {
    "id": "m9q5",
    "n": 5,
    "type": "MCQ",
    "section": "DNS Abuse",
    "stem": "A scam domain is hosted on a fast-flux service network. Its flux agents are compromised machines that relay requests for the domain. The domain's A records have a low TTL. Each time the TTL expires, a new lookup returns the addresses of a different set of flux agents.\nHow does this change of addresses help the attacker?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Each new set of agents comes with a new domain name, so blocklists of the old name stop matching"
     },
     {
      "key": "B",
      "text": "The new agents come from a bulletproof network, since its operator ignores takedown requests"
     },
     {
      "key": "C",
      "text": "Blocking the agents from earlier lookups leaves the site up, since later lookups return others"
     },
     {
      "key": "D",
      "text": "The agents sit in one autonomous system, so the traffic resembles content distribution network traffic"
     }
    ],
    "answer": "C",
    "why": "Each lookup returns agents from a large pool, so blocking the agents seen in earlier lookups leaves the site reachable."
   },
   {
    "id": "m9q6",
    "n": 6,
    "type": "MCQ",
    "section": "DNS Abuse",
    "stem": "A detection algorithm classifies domains that return several addresses per lookup. Each such domain is either a fast-flux domain or a Content Distribution Network (CDN) domain.\nWhich measurement best tells the two kinds of domain apart?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The number of distinct autonomous systems that the returned addresses belong to"
     },
     {
      "key": "B",
      "text": "The number of name server records returned for the domain across all lookups"
     },
     {
      "key": "C",
      "text": "The time since the domain was first registered with a domain registrar"
     },
     {
      "key": "D",
      "text": "The TTL of the A records returned for the domain across repeated lookups"
     }
    ],
    "answer": "A",
    "why": "Flux agents are compromised hosts scattered across many autonomous systems, while CDNs tend to answer from one. Both use low TTLs."
   },
   {
    "id": "m9q7",
    "n": 7,
    "type": "TF",
    "section": "How to Infer Network Reputation: Evidence of Abuse",
    "stem": "Finding Rogue Networks (FIRE) gives each autonomous system a score from the malicious addresses that its data sources report. Over several months, these sources report phishing pages in two networks, P and Q. P and Q announce the same number of address blocks. Each phishing page has its own IP address.\nIn network P, 50 phishing pages appear on free web space, and P's operators remove each page within two days.\nIn network Q, 50 phishing pages appear, and each page stays online for the whole period.\nFIRE assigns network Q a higher score than network P.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "FIRE drops short-lived entries, since legitimate networks remove abuse within days. Q's long-lived pages count toward Q's score, and P's pages are dropped."
   },
   {
    "id": "m9q8",
    "n": 8,
    "type": "MCQ",
    "section": "How to Infer Network Reputation: Evidence of Abuse",
    "stem": "Finding Rogue Networks (FIRE) gives each autonomous system a score, called its malscore, from the malicious addresses that its data sources report. Over one year, two networks host malicious servers that stay online for the whole year:\n1. Provider L is a large ISP. It announces 2,000 address blocks and hosts 40 of these servers.\n2. Provider S is a small hosting company. It announces 10 address blocks and hosts 10 of these servers.\nWhich provider does FIRE score as more likely to be a rogue network, and why?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Provider L, since it hosts four times as many malicious servers as Provider S hosts."
     },
     {
      "key": "B",
      "text": "Provider S, since FIRE scales the count by network size, so the score reflects concentration."
     },
     {
      "key": "C",
      "text": "Neither, since FIRE scores networks only by how long their malicious servers stay online."
     },
     {
      "key": "D",
      "text": "Provider S, since FIRE flags any network whose malicious servers stay online over ten days."
     }
    ],
    "answer": "B",
    "why": "FIRE scales each network's count by its size, measured in announced address blocks, so the score reflects concentration. S has 10 servers in 10 blocks; L has only 40 in 2,000."
   },
   {
    "id": "m9q9",
    "n": 9,
    "type": "TF",
    "section": "How to Infer Network Reputation: Evidence of Abuse",
    "stem": "Finding Rogue Networks (FIRE) gives each autonomous system a score, called its malscore. A new hosting company starts serving phishing pages and botnet command and control servers this week. None of its addresses has appeared on any blacklist yet.\nFIRE already gives this company a high malscore.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "FIRE works from blacklist reports, so it flags a network only after its addresses appear there, when the abuse has already happened."
   },
   {
    "id": "m9q10",
    "n": 10,
    "type": "MCQ",
    "section": "How to Infer Network Reputation: Interconnection Patterns",
    "stem": "ASwatch is a reputation system that scores each autonomous system from its routing behavior in BGP. An autonomous system changes its upstream providers several times within a few months.\nHow does ASwatch treat this rewiring activity?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "As a sign of a legitimate network, since a provider would refuse a customer known to be bad"
     },
     {
      "key": "B",
      "text": "As a routine administrative change, which ASwatch filters out before computing any features"
     },
     {
      "key": "C",
      "text": "As a sign of a criminal network, since providers repeatedly disconnect such networks"
     },
     {
      "key": "D",
      "text": "As a sign that the network is under attack and is moving away from its current provider"
     }
    ],
    "answer": "C",
    "why": "Providers disconnect abusive customers, so frequent provider changes mark a likely criminal network."
   },
   {
    "id": "m9q11",
    "n": 11,
    "type": "MCQ",
    "section": "How to Infer Network Reputation: Interconnection Patterns",
    "stem": "ASwatch is a reputation system that scores each autonomous system from its routing behavior in BGP. It has finished its training phase. In the operational phase, it computes features for an unknown network and scores them with the trained model.\nWhen does ASwatch identify that network as malicious?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "When the network receives a low reputation score on any single day"
     },
     {
      "key": "B",
      "text": "When enough of the network's addresses have appeared on public blacklists"
     },
     {
      "key": "C",
      "text": "When the network changes its upstream provider at least once in a month"
     },
     {
      "key": "D",
      "text": "When the network receives a low reputation score for several days in a row"
     }
    ],
    "answer": "D",
    "why": "A network is flagged after several consecutive days of low reputation scores, not after one."
   },
   {
    "id": "m9q12",
    "n": 12,
    "type": "TF",
    "section": "How to Infer Network Reputation: Interconnection Patterns",
    "stem": "ASwatch is a reputation system that scores each autonomous system from its routing behavior in BGP. It has finished its training phase. Network X is a bulletproof network. Over recent months, X has changed its upstream providers many times. None of X's addresses has yet appeared on a public blacklist.\nASwatch can identify X as malicious before any of its addresses appear on a blacklist.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "Rewiring shows in BGP before addresses reach blacklists, so ASwatch flags such networks early."
   },
   {
    "id": "m9q13",
    "n": 13,
    "type": "MCQ",
    "section": "How to Infer Network Reputation: Likelihood of Breach",
    "stem": "A machine learning classifier forecasts which organizations will suffer a security incident, using only features observed from outside each organization. It watches two organizations for a year. Both organizations show the same mismanagement symptoms. Organization X had 400 of its addresses listed on blacklists. Each of those addresses was cleaned up within a day, and none was listed again. Organization Y had 20 of its addresses listed on blacklists. Each of those addresses stayed listed for weeks. The same addresses were listed again after each cleanup.\nWhich organization does the classifier rate as more likely to suffer a security incident, and why?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Organization X, since 400 listed addresses show far more malicious activity than 20 do"
     },
     {
      "key": "B",
      "text": "Organization Y, since its long and repeated listings show slow cleanup by its operators"
     },
     {
      "key": "C",
      "text": "Organization Y, since its long and repeated listings show that attackers target it harder"
     },
     {
      "key": "D",
      "text": "Neither, since both show the same mismanagement symptoms, so both receive the same rating"
     }
    ],
    "answer": "B",
    "why": "Long and repeated listings show slow cleanup, a property of the organization that predicts breaches better than volume."
   },
   {
    "id": "m9q14",
    "n": 14,
    "type": "MCQ",
    "section": "How to Infer Network Reputation: Likelihood of Breach",
    "stem": "A machine learning classifier forecasts which organizations will suffer a security incident, using only features observed from outside each organization. The classifier reports 90 percent accuracy. Far fewer than one percent of organizations suffer a reported incident.\nWhy is the accuracy figure on its own not enough to judge the model?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Always predicting no incident would be right for more than 99 percent of organizations"
     },
     {
      "key": "B",
      "text": "The model uses only external features, so nobody can check its accuracy independently"
     },
     {
      "key": "C",
      "text": "The model was trained and tested on data from the same period, so its accuracy reflects hindsight"
     },
     {
      "key": "D",
      "text": "Accuracy counts only the incidents the model predicts, and it ignores the false alarms"
     }
    ],
    "answer": "A",
    "why": "With under 1 percent positives, predicting no incident is over 99 percent accurate, so accuracy must be read with the false positive rate."
   },
   {
    "id": "m9q15",
    "n": 15,
    "type": "TF",
    "section": "How to Infer Network Reputation: Likelihood of Breach",
    "stem": "A machine learning classifier forecasts which organizations will suffer a security incident, using only features observed from outside each organization. Its features fall into three groups:\n1. Mismanagement symptoms, such as open DNS resolvers and untrusted HTTPS certificates.\n2. Malicious activity: daily counts of the organization's addresses on blacklists.\n3. Security incident reports.\nResearchers first test each group on its own. Mismanagement symptoms turn out to be the weakest predictor of the three. The researchers then train one classifier on all three groups and rank each group by importance. In this combined classifier, mismanagement symptoms rank lowest in importance.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "Importance measures what removing a group costs. The other groups overlap with each other, but mismanagement symptoms overlap with nothing, so they rank highest despite being weakest alone."
   },
   {
    "id": "m9q16",
    "n": 16,
    "type": "MCQ",
    "section": "Traffic Attraction Attacks: BGP Hijacking",
    "stem": "Consider two autonomous systems: the owner of the prefix 10.10.0.0/16 and a hijacker. The owner announces 10.10.0.0/16. The hijacker then announces 10.10.0.0/24, a more specific prefix inside it.\nWhy does this sub-prefix hijack capture the traffic for 10.10.0.0/24 from the entire Internet?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Routers prefer the shorter AS path, and the hijacker is closer to most of the Internet"
     },
     {
      "key": "B",
      "text": "Longest prefix match decides forwarding, and this rule beats AS path length everywhere"
     },
     {
      "key": "C",
      "text": "The /24 replaces the /16 in every routing table, so the owner's route is withdrawn"
     },
     {
      "key": "D",
      "text": "Most routers filter prefixes longer than /24, so the owner's /16 is dropped instead"
     }
    ],
    "answer": "B",
    "why": "The /24 and /16 are different prefixes, and longest prefix match picks the /24 wherever it is heard, whatever the path length."
   },
   {
    "id": "m9q17",
    "n": 17,
    "type": "TF",
    "section": "Traffic Attraction Attacks: BGP Hijacking",
    "stem": "Consider three autonomous systems: the owner of the prefix 10.10.0.0/16, a hijacker, and AS7, which receives routes from both. The owner announces 10.10.0.0/16. The hijacker then announces 10.10.0.0/24, a more specific prefix inside it. AS7 accepts both announcements.\nAS7 sends its traffic for 10.10.200.1 toward the hijacker.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "10.10.200.1 lies outside 10.10.0.0/24, so only the owner's /16 matches it, and AS7 sends that traffic to the owner."
   },
   {
    "id": "m9q18",
    "n": 18,
    "type": "MCQ",
    "section": "Traffic Attraction Attacks: BGP Hijacking",
    "stem": "BGP hijacks can be classified by the AS path that the attacker announces. In a Type-N hijack, the path keeps the legitimate owner at its right end but contains a link that does not exist. N is the position of the rightmost fake link, counted from the right of the path.\nConsider four autonomous systems, AS1, AS5, AS6 and AS9. AS1 owns the prefix 10.0.0.0/23. Only two links exist among them: one joins AS1 and AS5, and the other joins AS6 and AS9. An attacker at AS9 tries four announcements, one at a time.\nWhich announcement is a Type-2 hijack of the exact prefix 10.0.0.0/23?",
    "figures": [
     {
      "src": "img/26b307107d86.jpeg",
      "caption": "Four autonomous systems, with the prefix owner at AS1 and an attacker at AS9"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "10.0.0.0/23 with the AS path 9, 5, 6, 1"
     },
     {
      "key": "B",
      "text": "10.0.0.0/24 with the AS path 9, 6, 5, 1"
     },
     {
      "key": "C",
      "text": "10.0.0.0/23 with the AS path 9, 6, 5, 1"
     },
     {
      "key": "D",
      "text": "10.0.0.0/23 with the AS path 9, 6, 1"
     }
    ],
    "answer": "C",
    "why": "In 9, 6, 5, 1 the links between 9 and 6 and between 5 and 1 are real. The rightmost fake link, between 6 and 5, is second from the right, and the prefix is exact, so this is Type-2."
   },
   {
    "id": "m9q19",
    "n": 19,
    "type": "TF",
    "section": "Traffic Attraction Attacks: BGP Hijacking",
    "stem": "Consider a network of five autonomous systems, AS1, AS2, AS3, AS4 and AS9. AS1 is connected to AS2 and AS3. AS2 is connected to AS4. AS4 is connected to AS9. There are no other links. AS1 originates 10.10.0.0/16, and AS4 knows the path 2, 1 to it. Each autonomous system selects the route with the shortest AS path. An attacker at AS9 then announces 10.10.0.0/16 with the AS path 9, 3, 1. This path claims a link between AS9 and AS3 that does not exist.\nAS4 now sends its traffic for 10.10.0.0/16 to AS9.",
    "figures": [
     {
      "src": "img/5c046c694523.jpeg",
      "caption": "Five autonomous systems with an attacker at AS9"
     }
    ],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The fake path 9, 3, 1 is longer than AS4's known path 2, 1, so AS4 stays with the route through AS2."
   },
   {
    "id": "m9q20",
    "n": 20,
    "type": "MCQ",
    "section": "Traffic Attraction Attacks: Motivations",
    "stem": "The owner of a payment service announces the service's prefix in BGP. An attacker wants to read the traffic that is sent to the service. The attacker also wants the attack to stay unnoticed.\nWhich plan fits both of the attacker's goals?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Announce the owner's prefix with a fake link to a neighbor of the owner's AS, then drop the traffic"
     },
     {
      "key": "B",
      "text": "Announce the owner's prefix with the attacker's AS as the origin, then forward the traffic"
     },
     {
      "key": "C",
      "text": "Announce a more specific prefix with the attacker's AS as the origin, then forward the traffic"
     },
     {
      "key": "D",
      "text": "Announce the owner's prefix with a fake link to a neighbor of the owner's AS, then forward the traffic"
     }
    ],
    "answer": "D",
    "why": "A fake link to the owner's neighbor leaves the correct origin in place, and forwarding keeps the service working, so the attack goes unnoticed."
   },
   {
    "id": "m9q21",
    "n": 21,
    "type": "MCQ",
    "section": "Example BGP Hijack Attacks",
    "stem": "Consider a network of five autonomous systems, AS1 to AS5. AS1 is connected only to AS2. AS2 is connected to AS3 and AS4. AS3 is connected to AS4. AS5 is connected only to AS4. AS1 announces a new prefix, 10.10.0.0/16. Each autonomous system selects the route with the shortest AS path and announces only that route to its neighbors. After the routes settle, the link between AS2 and AS4 fails, and AS4 removes the route it learned over that link.\nWhich AS path does AS5 use for 10.10.0.0/16 once the routes settle again?",
    "figures": [
     {
      "src": "img/22adee781e59.jpeg",
      "caption": "AS1 announces a new prefix"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "4, 3, 2, 1"
     },
     {
      "key": "B",
      "text": "5, 4, 3, 2, 1"
     },
     {
      "key": "C",
      "text": "4, 2, 1"
     },
     {
      "key": "D",
      "text": "3, 2, 1"
     }
    ],
    "answer": "A",
    "why": "After losing the route via AS2, AS4 uses 3, 2, 1 and announces 4, 3, 2, 1. AS5 does not list itself."
   },
   {
    "id": "m9q22",
    "n": 22,
    "type": "MCQ",
    "section": "Example BGP Hijack Attacks",
    "stem": "Consider a network of five autonomous systems, AS1 to AS5. AS1 is connected only to AS2. AS2 is connected to AS3 and AS4. AS3 is connected to AS4. AS5 is connected only to AS4. AS1 originates 10.10.0.0/16, and every other autonomous system has a route to it. Each autonomous system selects the route with the shortest AS path. An attacker at AS4 then announces 10.10.0.0/16 with AS4 as the origin. AS2 keeps sending its traffic for the prefix to AS1.\nWhy does AS2 keep sending its traffic for the prefix to AS1?",
    "figures": [
     {
      "src": "img/febf8fc5472c.jpeg",
      "caption": "Prefix hijacking, AS4 announces AS1's prefix"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "AS2 learned its route directly from the origin AS, and BGP prefers a route heard from the origin"
     },
     {
      "key": "B",
      "text": "BGP keeps the first route it learns for a prefix until the neighbor that sent it withdraws it"
     },
     {
      "key": "C",
      "text": "AS2 checks the origin of the new route and rejects it, since AS4 does not own the prefix"
     },
     {
      "key": "D",
      "text": "The path via AS4 is as long as AS2's direct path, and on a tie AS2 stays with its current route"
     }
    ],
    "answer": "D",
    "why": "Both paths list one AS, so the routes tie, and on a tie AS2 stays with its current route."
   },
   {
    "id": "m9q23",
    "n": 23,
    "type": "MCQ",
    "section": "Example BGP Hijack Attacks",
    "stem": "Consider a network of five autonomous systems, AS1 to AS5. AS1 is connected only to AS2. AS2 is connected to AS3 and AS4. AS3 is connected to AS4. AS5 is connected only to AS4. AS1 originates 10.10.0.0/16, and AS2 and AS3 propagate it correctly. An attacker at AS4 announces the path 4, 1 in place of AS4's real path. This path claims a direct link to AS1 that does not exist. A monitoring system checks the origin AS of every announcement for 10.10.0.0/16.\nWhy does this check not detect the hijack?",
    "figures": [
     {
      "src": "img/8348488d0d6c.jpeg",
      "caption": "Hijacking a legitimate path, AS4 claims a link to AS1"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "The path 4, 1 still ends in AS1, so the origin it announces is the correct one"
     },
     {
      "key": "B",
      "text": "The check alerts only on a prefix nobody announced before, and AS1 already announces it"
     },
     {
      "key": "C",
      "text": "The path 4, 1 is no longer than the legitimate paths, so the monitor treats it as plausible"
     },
     {
      "key": "D",
      "text": "The check reads AS4 as the origin, and AS4 has a real route to AS1 through AS2"
     }
    ],
    "answer": "A",
    "why": "The rightmost AS in 4, 1 is still AS1, so an origin check passes. Only the forged link is wrong."
   },
   {
    "id": "m9q24",
    "n": 24,
    "type": "MCQ",
    "section": "Defending against BGP Hijacking: Example Mitigation Techniques",
    "stem": "Consider a network of five autonomous systems, AS1, AS2, AS3, AS4 and AS6. AS1 is connected only to AS2. AS2 is connected to AS3 and AS4. AS6 is connected to AS3 and AS4. AS2 and AS3 accept prefixes of any length. AS4 filters out prefixes longer than /24. Each autonomous system selects the route with the shortest AS path.\nAS1 originates 10.2.5.0/24. An attacker at AS6 announces 10.2.5.0/24 with AS6 as the origin and makes no other announcement. After the routes settle, AS1 also announces 10.2.5.0/25 and 10.2.5.128/25.\nOnce the routes settle again, where do AS3 and AS4 send their traffic for 10.2.5.9?",
    "figures": [
     {
      "src": "img/3c068c962502.jpeg",
      "caption": "A prefix hijack of 10.2.5.0/24 by AS6, with AS4 filtering prefixes longer than /24"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "AS3 sends it toward AS1, and AS4 sends it toward AS6"
     },
     {
      "key": "B",
      "text": "AS3 sends it toward AS1, and AS4 sends it toward AS1"
     },
     {
      "key": "C",
      "text": "AS3 sends it toward AS6, and AS4 sends it toward AS6"
     },
     {
      "key": "D",
      "text": "AS3 sends it toward AS6, and AS4 sends it toward AS1"
     }
    ],
    "answer": "A",
    "why": "AS3 accepts the /25s, and longest match sends the traffic toward AS1. AS4 filters them out and stays with its shorter path to AS6."
   },
   {
    "id": "m9q25",
    "n": 25,
    "type": "MCQ",
    "section": "DDoS: Background and Spoofing",
    "stem": "Consider a DDoS attack in which a master host directs three compromised slaves to flood a victim. Each slave puts a random address in the source field of its flood packets.\nHow does the random source address help the attacker?",
    "figures": [
     {
      "src": "img/e63914cddfbf.jpeg",
      "caption": "Structure of a DDoS attack, with a master, three slaves and a victim"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "The victim's replies go to the master, which uses them to measure the attack's effect"
     },
     {
      "key": "B",
      "text": "The packets pass ingress filtering, since ingress filters check only destination addresses"
     },
     {
      "key": "C",
      "text": "Each reply the victim sends is larger than the flood packet, which amplifies the attack"
     },
     {
      "key": "D",
      "text": "The victim cannot tell which hosts sent the flood, so it cannot identify the slaves"
     }
    ],
    "answer": "D",
    "why": "Spoofed source addresses hide the slaves, so the victim cannot trace the flood to them."
   },
   {
    "id": "m9q26",
    "n": 26,
    "type": "TF",
    "section": "DDoS: Background and Spoofing",
    "stem": "An ISP applies ingress filtering on the links from its customer networks. One customer network is assigned the prefix 192.0.2.0/24. A host in that network is a slave in a DDoS attack. It puts a random address from 192.0.2.0/24 in the source field of each flood packet.\nThese flood packets pass the ISP's ingress filtering.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "Ingress filtering checks that each packet's source address lies in the prefix assigned to that customer link. Every forged address lies inside 192.0.2.0/24, so the packets pass."
   },
   {
    "id": "m9q27",
    "n": 27,
    "type": "TF",
    "section": "DDoS: Background and Spoofing",
    "stem": "An ISP applies ingress filtering on the links from its customer networks. One customer network is assigned the prefix 192.0.2.0/24. A host in that network is a slave in a reflection attack. It sends requests to reflectors, with the victim's address, 198.51.100.7, as the source address. The victim is in another network.\nThese requests pass the ISP's ingress filtering and reach the reflectors.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "Ingress filtering checks that each packet's source address lies in the prefix assigned to that customer link. 198.51.100.7 lies outside 192.0.2.0/24, so the packets are dropped."
   },
   {
    "id": "m9q28",
    "n": 28,
    "type": "MCQ",
    "section": "DDoS: Reflection and Amplification",
    "stem": "Consider a reflection attack. An attacker's master host directs slaves to send spoofed requests to a very large number of reflectors. The reflectors' replies converge on the victim. The victim learns the address of every reflector from the replies it receives.\nWhy does knowing the reflectors' addresses not lead the victim to the attacker?",
    "figures": [
     {
      "src": "img/aeee2a74c0b4.jpeg",
      "caption": "Slaves send spoofed requests to reflectors, which reply to the victim"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "The reflectors' logs name the slaves, but the victim cannot get logs from so many operators"
     },
     {
      "key": "B",
      "text": "The reflectors are hosts the master has compromised, and their operators hide the requests"
     },
     {
      "key": "C",
      "text": "The reflectors are innocent hosts answering requests, and the attacker runs none of them"
     },
     {
      "key": "D",
      "text": "Each reflector amplifies the requests, so no reply can be matched to the request that triggered it"
     }
    ],
    "answer": "C",
    "why": "Reflectors are innocent hosts answering spoofed requests, so knowing them does not reveal the attacker."
   },
   {
    "id": "m9q29",
    "n": 29,
    "type": "MCQ",
    "section": "DDoS: Reflection and Amplification",
    "stem": "Consider a reflection attack. The attacker chooses requests that trigger amplification.\nWhat does amplification add to the attack?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The flood arrives from many more sources, so the victim cannot filter the flood by source address"
     },
     {
      "key": "B",
      "text": "Each reply is larger than its request, so the victim gets more traffic than the slaves send"
     },
     {
      "key": "C",
      "text": "It makes the reflectors usable, since a reflector must amplify to help the attacker"
     },
     {
      "key": "D",
      "text": "The requests carry the victim's address, so the reflectors send their replies to the victim"
     }
    ],
    "answer": "B",
    "why": "Amplification means each reply is larger than its request, multiplying the traffic that reaches the victim."
   },
   {
    "id": "m9q30",
    "n": 30,
    "type": "MCQ",
    "section": "DDoS: Reflection and Amplification",
    "stem": "Consider a reflection attack. The attacker controls 200 slaves. All slaves use the same 500,000 reflectors. Each slave sends 5,000 spoofed requests per second, spread evenly across these reflectors. Each reflector sends one reply packet to the victim for each request it receives. Each reply packet is 30 times the size of the request that triggered it. A rate limiter in front of the victim flags any single host that sends the victim more than 50 packets per second.\nWhat does the rate limiter observe?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Each reflector sends 2 packets per second, and no reflector is flagged"
     },
     {
      "key": "B",
      "text": "Each reflector sends 0.01 packets per second, and no reflector is flagged"
     },
     {
      "key": "C",
      "text": "Each reflector sends 60 packets per second, and each reflector is flagged"
     },
     {
      "key": "D",
      "text": "Each slave sends the victim 5,000 packets per second, and each slave is flagged"
     }
    ],
    "answer": "A",
    "why": "One million requests per second over 500,000 reflectors is 2 replies per reflector per second, far below the limit."
   },
   {
    "id": "m9q31",
    "n": 31,
    "type": "MCQ",
    "section": "Defenses Against DDoS Attacks",
    "stem": "A network is under a DDoS attack on one web server. The attack traffic comes from about 100,000 reflectors, and every attack packet is UDP from source port 11211. The attack enters through all of the network's border routers, which come from several vendors. The links into the network have enough capacity to carry the attack. The network has no contract with any outside mitigation service.\nWeb traffic to the server must keep flowing. The network's operator must apply the filtering from one place, without configuring each border router separately.\nWhich mechanism meets all of these requirements?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Access control list filters on the border routers that drop UDP from source port 11211"
     },
     {
      "key": "B",
      "text": "A blackholing request for the server's /32 sent to the upstream provider"
     },
     {
      "key": "C",
      "text": "A BGP Flowspec rule that discards UDP from source port 11211 to the server"
     },
     {
      "key": "D",
      "text": "A scrubbing service that diverts the traffic and forwards only clean traffic"
     }
    ],
    "answer": "C",
    "why": "Flowspec carries one filter through BGP to all routers, matching UDP from port 11211 and letting web traffic pass."
   },
   {
    "id": "m9q32",
    "n": 32,
    "type": "TF",
    "section": "Defenses Against DDoS Attacks",
    "stem": "A network is under a DDoS attack aimed at one host. The attack traffic fills the link from the network's upstream provider, so traffic to the network's other hosts is lost as well. Access Control List (ACL) filters on the network's border routers drop every attack packet that reaches them, and the link stays full. The network's operator then asks the upstream provider to blackhole the /32 address of the host under attack. The provider honors the request.\nThe link from the upstream provider now carries the traffic for the network's other hosts again.",
    "figures": [
     {
      "src": "img/4ecd86da3ef7.jpeg",
      "caption": "A network and its upstream provider, with ACL filters on the network's border routers"
     }
    ],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "The provider drops the /32's traffic before the link, so the link carries the other hosts' traffic again."
   },
   {
    "id": "m9q33",
    "n": 33,
    "type": "MCQ",
    "section": "DDoS Mitigation Techniques: BGP Blackholing",
    "stem": "Consider a provider network AS1 and its customer AS2. AS1 offers blackholing, and it uses the community AS1:666 to mark blackholing requests. The host 130.149.1.1 in AS2 is under a DDoS attack. AS2 announces 130.149.1.1/32 to AS1, tagged with AS1:666.\nHow does AS1 respond to the announcement?",
    "figures": [
     {
      "src": "img/d03015570dcd.jpeg",
      "caption": "Provider-based blackholing"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "It withdraws its route to AS2's whole prefix, so no traffic toward AS2 is forwarded"
     },
     {
      "key": "B",
      "text": "It sets the next hop for 130.149.1.1/32 to a null interface, so matching packets are discarded"
     },
     {
      "key": "C",
      "text": "It points the next hop for 130.149.1.1/32 at a scrubbing center that removes the attack packets"
     },
     {
      "key": "D",
      "text": "It rate limits the traffic toward 130.149.1.1/32 to the volume the host normally receives"
     }
    ],
    "answer": "B",
    "why": "The AS1:666 community asks AS1 to send traffic for the /32 to a null interface, discarding it."
   },
   {
    "id": "m9q34",
    "n": 34,
    "type": "MCQ",
    "section": "DDoS Mitigation Techniques: BGP Blackholing",
    "stem": "Consider a victim network that uses blackholing at an Internet Exchange Point. The victim sends a blackholing announcement to the exchange point's route server. The route server passes the announcement to all member networks. The announcement is for a /32, the address of a single host.\nWhy does the victim announce a /32 and not its whole prefix?",
    "figures": [
     {
      "src": "img/5ebbd3b5210a.jpeg",
      "caption": "Blackholing at an Internet Exchange Point"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "Only the host under attack loses its traffic, and the rest of the victim's prefix stays reachable"
     },
     {
      "key": "B",
      "text": "A /32 is the most specific prefix, so it overrides any route the attacker announces for the host"
     },
     {
      "key": "C",
      "text": "Members drop traffic for a /32 near the attack sources, and for a shorter prefix only at the victim's edge"
     },
     {
      "key": "D",
      "text": "Members store a /32 as one table entry, while a whole prefix would add one entry for each host"
     }
    ],
    "answer": "A",
    "why": "Blackholing drops all traffic to the announced prefix, so a /32 cuts off only the attacked host."
   },
   {
    "id": "m9q35",
    "n": 35,
    "type": "MCQ",
    "section": "DDoS Mitigation Techniques: BGP Blackholing Limitations and Problems",
    "stem": "Consider an Internet Exchange Point with member networks AS1, AS2 and AS3. AS1 announces 100.10.10.0/24, and a web service on 100.10.10.10 in AS1 is under attack. Before any mitigation, 70 percent of the attack traffic and half of the legitimate traffic toward 100.10.10.10 reach AS1 through AS3. The rest reaches AS1 through AS2. AS1 sends the exchange point's route server a blackholing announcement for 100.10.10.10/32. AS2 accepts the announcement, and AS3 rejects it.\nWhich traffic toward 100.10.10.10 still reaches AS1?",
    "figures": [
     {
      "src": "img/e7130e269223.jpeg",
      "caption": "Blackholing announcement at an exchange point, accepted by AS2 and rejected by AS3"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "70 percent of the attack traffic and all of the legitimate traffic"
     },
     {
      "key": "B",
      "text": "30 percent of the attack traffic and half of the legitimate traffic"
     },
     {
      "key": "C",
      "text": "None of the attack traffic and none of the legitimate traffic"
     },
     {
      "key": "D",
      "text": "70 percent of the attack traffic and half of the legitimate traffic"
     }
    ],
    "answer": "D",
    "why": "AS2 drops its share. AS3 rejected the announcement and still delivers its 70 percent of the attack and half of the legitimate traffic."
   },
   {
    "id": "m9q36",
    "n": 36,
    "type": "TF",
    "section": "DDoS Mitigation Techniques: BGP Blackholing Limitations and Problems",
    "stem": "A company pays a scrubbing service to clean its incoming traffic. The company has two upstream providers, provider A and provider B, and each provider has its own link to the company. All traffic toward the company crosses provider A or provider B before it is diverted to the scrubbing service. One of the company's hosts comes under a DDoS attack, and attack traffic arrives through both providers. The company asks both providers to blackhole the /32 address of the host. Provider A honors the request, and provider B rejects it. The legitimate traffic toward the host that arrives through provider A is discarded before it reaches the scrubbing service.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "Provider A discards everything toward the /32, including legitimate traffic, before it can reach the scrubbing service."
   }
  ]
 },
 {
  "n": 10,
  "label": "10",
  "title": "Internet Surveillance and Censorship",
  "questions": [
   {
    "id": "m10q1",
    "n": 1,
    "type": "MCQ",
    "section": "Example DNS Censorship Techniques (1)",
    "stem": "The Great Firewall of China censors some domains by DNS injection. The firewall watches DNS queries as they leave China. A client in China sends a DNS query for a blocked domain.\nHow does the firewall use DNS injection to stop the client from reaching the blocked domain?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "It sends a forged A record that reaches the client before the genuine reply"
     },
     {
      "key": "B",
      "text": "It alters the address in the genuine reply as the reply crosses the border"
     },
     {
      "key": "C",
      "text": "It withdraws the BGP routes to the domain's authoritative name servers"
     },
     {
      "key": "D",
      "text": "It edits the records held on the domain's authoritative name servers"
     }
    ],
    "answer": "A",
    "why": "The firewall is an on-path system that sits beside the traffic and inspects packets as they pass. It cannot remove or rewrite the genuine reply already in flight, so its only option is to inject a forged A record of its own. The firewall sits closer to the client than the real name server, so the forged answer arrives first. The client caches that first answer and discards the genuine reply as a duplicate. Altering the genuine reply at the border fails, because the firewall is not in the forwarding path."
   },
   {
    "id": "m10q2",
    "n": 2,
    "type": "MCQ",
    "section": "Example DNS Censorship Techniques (1)",
    "stem": "Host H and DNS resolver R are both inside China. The path between H and R does not pass through any of China's border autonomous systems. The name server of the blocked domain is outside China.\nIn this scenario, the Great Firewall of China's forged answers always carry one of 174 known Bad IP addresses. R discards every answer that carries one of these addresses, and then waits for the next answer.\nHost H sends R a DNS query for the blocked domain. R then queries the domain's name server.\nWhich answer does host H finally receive?",
    "figures": [
     {
      "src": "img/0746c248d822.jpeg",
      "caption": "Host H, resolver R and the domain's name server"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "A forged answer, because the firewall also forges a reply to H's query sent to R"
     },
     {
      "key": "B",
      "text": "No answer, because the firewall deletes the genuine reply to R at the border"
     },
     {
      "key": "C",
      "text": "The genuine answer, because the firewall cannot remove the genuine reply to R"
     },
     {
      "key": "D",
      "text": "No answer, because R discards the genuine reply as a late duplicate"
     }
    ],
    "answer": "C",
    "why": "The query from H to R stays inside China and crosses no border autonomous system, where the injectors sit. R's query to the name server does cross the border, and the firewall answers it with a forged reply carrying a Bad IP address. R discards that reply and waits for the next answer. The firewall is on-path and cannot delete the genuine reply, so the genuine reply reaches R. R accepts it and passes the genuine answer to H."
   },
   {
    "id": "m10q3",
    "n": 3,
    "type": "MCQ",
    "section": "Example DNS Censorship Techniques (1)",
    "stem": "The Great Firewall of China blocks the domain example.com by DNS injection, and by no other technique. The firewall's blocklist contains a rule for the keyword example.com. The rule matches any requested name that ends with example.com.\nWebsite P is www.newsportal.org, and its server has the same IP address as example.com.\nWebsite Q is myexample.com, and its server has an IP address of its own.\nNeither website is related to example.com. Both websites and their name servers are outside China. No other rule in the blocklist matches the name of P or Q.\nWhich of the two websites can users in China still reach?",
    "figures": [
     {
      "src": "img/dff165d41e17.jpeg",
      "caption": "Two websites outside China and the firewall's rule for example.com"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "Website Q only"
     },
     {
      "key": "B",
      "text": "Website P only"
     },
     {
      "key": "C",
      "text": "Neither website"
     },
     {
      "key": "D",
      "text": "Both websites"
     }
    ],
    "answer": "B",
    "why": "The rule matches any requested name that ends with example.com. The name myexample.com ends with that string, so the firewall forges answers for Q even though Q is unrelated. This is overblocking caused by suffix matching, the same effect that blocks purefacebook.com along with facebook.com. The name www.newsportal.org matches no rule, so P resolves normally and stays reachable. DNS injection acts on names rather than addresses, so the IP address that P shares with example.com does not matter."
   },
   {
    "id": "m10q4",
    "n": 4,
    "type": "TF",
    "section": "Example DNS Censorship Techniques (1)",
    "stem": "The Great Firewall of China blocks some domains by DNS injection. Researchers send one DNS query for a domain through a resolver in China. The query returns the correct address for the domain. Assume that about 0.5 to 2 percent of queries for a blocked domain return the correct address.\nThis result shows that the domain is not on the firewall's blocklist.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The statement is false. The assumed rate means that about 0.5 to 2 percent of queries for a blocked domain still return the correct address. Packet loss, rate limiting or overloaded injectors cause these misses. One clean result therefore fits a blocked domain as well as an unblocked one. Seeing censorship is strong evidence that it exists, but not seeing it is weak evidence, so the query must be repeated."
   },
   {
    "id": "m10q5",
    "n": 5,
    "type": "TF",
    "section": "Example DNS Censorship Techniques (1)",
    "stem": "Researchers probe many open DNS resolvers in China, each once an hour. In each probe, the researchers query one resolver for three blocked domains and for one popular benign domain as a control. In one probe, the resolver returns no answer for the benign domain. In the same probe, the queries for the three blocked domains return addresses from a pool of 174 Bad IP addresses. The Great Firewall of China uses this pool in its forged answers.\nThe researchers count the answers from this probe when they compute the percentage of resolvers that return polluted answers.",
    "figures": [
     {
      "src": "img/abdf37f69451.jpeg",
      "caption": "The queries and answers in one probe of an open DNS resolver in China"
     }
    ],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The statement is false, because the benign domain is the control for each probe. When the control query gets no answer, the probe shows a connectivity problem, not censorship. The researchers therefore discard the whole probe, including the three answers for the blocked domains. Those answers carry Bad IP addresses, yet they are not counted toward the percentage of resolvers that return polluted answers. This rule keeps ordinary network failures from being confused with the firewall's behavior."
   },
   {
    "id": "m10q6",
    "n": 6,
    "type": "MCQ",
    "section": "Example DNS Censorship Techniques (2)",
    "stem": "The Great Firewall of China inspects web requests with an intrusion detection system that sits beside a router on the path. A client outside China sends a web request to a server inside China. The request contains a keyword that the firewall flags.\nHow does the firewall stop this connection?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "It removes the packets of the request from the outgoing queue of the router"
     },
     {
      "key": "B",
      "text": "It returns a forged A record so that the client connects to the wrong host"
     },
     {
      "key": "C",
      "text": "It rewrites the request so that the server receives it without the keyword"
     },
     {
      "key": "D",
      "text": "It sends forged TCP resets to the endpoints to tear the connection down"
     }
    ],
    "answer": "D",
    "why": "The IDS is out-of-band: the router places each packet in its outgoing queue at once and passes a copy to the IDS. The IDS finds the keyword by deep packet inspection, a signature match on the payload. Because it is a separate device, it cannot pull the request out of the queue or rewrite it. Its only action is to send forged TCP resets to both endpoints to tear the connection down. Removing the packets from the queue fails, because the router may forward them before the IDS reaches a verdict."
   },
   {
    "id": "m10q7",
    "n": 7,
    "type": "TF",
    "section": "Example DNS Censorship Techniques (2)",
    "stem": "The Great Firewall of China sits beside a router on the path of a TCP connection. The firewall flags a web request on this connection. The firewall sends forged TCP resets to both endpoints of the connection. Both endpoints ignore the resets.\nThe transfer of data on this connection fails.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The statement is false. The firewall sits beside the router and injects resets, but it cannot remove the genuine packets, which pass through unharmed. If both endpoints ignore the resets, the connection is never torn down, and the transfer completes. Blocking by reset works only when the endpoints obey a packet that the censor forged. Dropping the packets instead would require moving the filtering into the forwarding path, the expensive design that the out-of-band architecture avoids."
   },
   {
    "id": "m10q8",
    "n": 8,
    "type": "TF",
    "section": "Example DNS Censorship Techniques (2)",
    "stem": "Consider a client outside China, a web server in China, and the Great Firewall of China beside a router on the path between them. The client runs an unmodified TCP stack. The application on the client keeps the connection open.\nThe figure numbers the events in time order:\nSteps 1 to 3: The client opens a TCP connection to the server, and the three-way handshake completes.\nStep 4: The client sends a web request that contains a keyword the firewall flags.\nSteps 5 to 7: Three forged TCP resets from the firewall reach the client. Their sequence numbers are spaced apart.\nStep 8: The server's reply with the start of the page reaches the client.\nStep 9: The TCP stack at the client answers that reply by sending a reset of its own to the server.\nStep 10: More of the page reaches the client.\nThe reset from the client shows that the TCP stack at the client accepted one of the three forged resets.",
    "figures": [
     {
      "src": "img/f9e9e70180d0.jpeg",
      "caption": "A flagged web request through the Great Firewall of China"
     }
    ],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "The statement is true, since modern TCP stacks reject a reset whose sequence number falls outside the expected window. The firewall cannot know the window, so it sends three resets at spaced sequence numbers. A host answers an unexpected TCP packet with a reset. The client's reset in step 9 shows that one forged reset fell inside the window and aborted the connection. Step 10 shows the genuine page still arriving, because the firewall cannot remove packets."
   },
   {
    "id": "m10q9",
    "n": 9,
    "type": "MCQ",
    "section": "Example DNS Censorship Techniques (2)",
    "stem": "The Great Firewall of China inspects web requests for flagged keywords. A client outside China requests a page from a web server in China. The request contains a keyword that the firewall flags, and the firewall tears the connection down. One minute later, the same client opens a new TCP connection to the same server from a new source port. The three-way handshake completes. A reset arrives at the client before the client sends any request on the new connection. Assume that, after a flagged request, the firewall continues to block some traffic for about 20 minutes.\nWhat explains this reset?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The firewall blocks clients outside China from reaching this server for a period"
     },
     {
      "key": "B",
      "text": "The firewall blocks traffic between this client and this server for a period"
     },
     {
      "key": "C",
      "text": "The firewall blocks this client from reaching servers in China for a period"
     },
     {
      "key": "D",
      "text": "The web server refuses new connections from a client that sent the keyword"
     }
    ],
    "answer": "B",
    "why": "After one flagged connection, the firewall blocks further traffic between the same two hosts for a period. The block covers the client and server as a pair, so a new source port does not escape it. The new connection opens one minute later, well inside the assumed block of about 20 minutes. The firewall waits for the SYN-ACK, which shows it sequence values the server will accept, and then forges a reset. The reset comes from the firewall, not the server, so the option blaming the web server fails."
   },
   {
    "id": "m10q10",
    "n": 10,
    "type": "MCQ",
    "section": "Example DNS Censorship Techniques (2)",
    "stem": "A censor controls the gateway between a regional network and the Internet. It wants to block one article on a large news site. The rest of the site, and other sites at the same IP address, must stay reachable. The site serves its pages over plain HTTP.\nWhich technique meets these goals?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Relaying requests through a proxy that refuses the article's URL"
     },
     {
      "key": "B",
      "text": "Returning forged DNS answers to lookups for the article's URL"
     },
     {
      "key": "C",
      "text": "Withdrawing the BGP route that covers the address of the news site"
     },
     {
      "key": "D",
      "text": "Resetting the connections that request pages from the news site"
     }
    ],
    "answer": "A",
    "why": "The site serves plain HTTP, so a proxy that relays each request sees the full URL. The proxy can refuse the one article and pass every other page, since proxy-based inspection reaches the level of a single web page. A DNS lookup carries only the host name, so forged DNS answers block the whole site. Withdrawing the BGP route, or resetting every connection to the site, also blocks the whole site. The route withdrawal also cuts off the other sites at the same IP address."
   },
   {
    "id": "m10q11",
    "n": 11,
    "type": "MCQ",
    "section": "Example DNS Censorship Techniques (2)",
    "stem": "All traffic and DNS queries that leave a country pass through the equipment of a national censor. The users' hosts and mail servers are inside the country. These hosts and mail servers run standard, unmodified software. The website www.example.org serves its pages over plain HTTP. Its web server shares an IP address with 60 other websites, each with its own domain name. Mail for addresses at example.org goes to a mail server at a different IP address. The web server and the mail server for example.org are outside the country.\nThe censor has four goals:\n1. Block www.example.org for the users in the country.\n2. Handle the traffic of the whole country.\n3. Keep the 60 other websites working.\n4. Keep mail to example.org working.\nWhich technique meets all four goals?",
    "figures": [
     {
      "src": "img/d75535f7dc71.jpeg",
      "caption": "A country, its national censor, and the servers for example.org"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "Forging the DNS answers for example.org and for every name under example.org"
     },
     {
      "key": "B",
      "text": "Dropping the packets that are sent to the IP address of the web server"
     },
     {
      "key": "C",
      "text": "Passing the country's web traffic through proxies that refuse the site's pages"
     },
     {
      "key": "D",
      "text": "Resetting web requests for the site from an IDS that sits beside a router"
     }
    ],
    "answer": "D",
    "why": "Forging DNS answers for example.org blocks the whole domain, including the mail server's name, so mail fails goal 4. Dropping packets to the web server's address takes down the 60 other sites, which fails goal 3. A proxy relays every byte and cannot carry a country's traffic, which fails goal 2. An IDS beside the router inspects copies of packets and resets only the connections that request www.example.org. The users' unmodified hosts obey these forged resets, and the IDS scales to national traffic."
   },
   {
    "id": "m10q12",
    "n": 12,
    "type": "MCQ",
    "section": "Why is DNS Manipulation Difficult to Measure?",
    "stem": "A DNS measurement queries several resolvers for one domain. One resolver returns a different address from the others.\nWhy is this inconsistency on its own weak evidence of DNS manipulation?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "DNS replies are encrypted, so their contents cannot be compared"
     },
     {
      "key": "B",
      "text": "Content distribution networks and captive portals also cause this"
     },
     {
      "key": "C",
      "text": "Packet loss can change the address that a DNS reply carries"
     },
     {
      "key": "D",
      "text": "Censors return the correct address and block the connection later"
     }
    ],
    "answer": "B",
    "why": "Detecting an inconsistent answer is easy, but manipulation means an inconsistent answer that reflects an intent to restrict access. Many innocent causes produce inconsistent answers. A content distribution network returns different addresses in different regions by design. A server may host many sites at one address, a captive portal redirects everything, and a resolver may be misconfigured. Each of these looks like manipulation from a single measurement, so one differing address shows an inconsistency but not the intent behind it."
   },
   {
    "id": "m10q13",
    "n": 13,
    "type": "TF",
    "section": "Why is DNS Manipulation Difficult to Measure?",
    "stem": "A censor forges DNS answers. The forged answers carry no known fingerprint that marks them as forged.\nA measurement system needs several independent signals before it can classify a DNS answer as manipulated.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "The statement is true. Without a fingerprint such as a fixed pool of Bad IP addresses, a forged answer and an innocent wrong answer look identical. Content distribution networks, virtual hosting, captive portals and misconfigured resolvers all produce inconsistent answers. No single signal therefore separates censorship from ordinary variation, and several independent indications are needed. Iris follows this design and flags an answer only when it fails every consistency and verifiability check."
   },
   {
    "id": "m10q14",
    "n": 14,
    "type": "MCQ",
    "section": "Why is DNS Manipulation Difficult to Measure?",
    "stem": "Researchers want to measure DNS censorship by sending queries through open resolvers. Most open resolvers are DNS forwarders in home routers. These home routers are open because of a configuration error.\nWhy should the researchers avoid these home routers?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Home routers cannot resolve names for clients outside their own LAN"
     },
     {
      "key": "B",
      "text": "Home routers are too slow to answer queries at measurement rates"
     },
     {
      "key": "C",
      "text": "The owner of a home router would appear to request banned content"
     },
     {
      "key": "D",
      "text": "The cached answers of home routers hide censorship from the researchers"
     }
    ],
    "answer": "C",
    "why": "Most open resolvers are DNS forwarders in home routers, open because of a configuration error. A query for a censored domain sent through one of them appears to come from that home network. A censor watching may conclude that the resident was trying to reach banned material. No one can reliably predict how a country would respond, and the penalties vary by region, by individual and by content. Researchers therefore use only infrastructure resolvers, even though that cuts about 4.2 million resolvers to 6,564."
   },
   {
    "id": "m10q15",
    "n": 15,
    "type": "TF",
    "section": "Why is DNS Manipulation Difficult to Measure?",
    "stem": "Researchers measure censorship in one country from two vantage points. Both vantage points are in the network of the same ISP, in two different cities. Each probe is repeated many times. At both vantage points, connections that carry web requests with a flagged keyword are reset. At both vantage points, packets sent to the IP address of a news site are delivered.\nThe measurements show that the country does not block the news site by its IP address.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The statement is false. Censorship varies inside a country, because different ISPs implement filtering differently, at different layers of the protocol stack. One ISP may block by IP address while another blocks web requests by keyword. Both vantage points sit in the same ISP, so the repeated probes describe only that ISP's filtering. The second city adds no second ISP, and another ISP in the country could still block the news site by its IP address."
   },
   {
    "id": "m10q16",
    "n": 16,
    "type": "MCQ",
    "section": "Example Censorship Detection Systems and Their Limitations",
    "stem": "A news site is hosted outside a censoring country. At the country's border, the censor drops every packet that the site sends into the country. Packets from the country to the site are delivered. DNS lookups for the site's name return the correct address everywhere. Researchers want to detect the block without controlling any machine inside the country. Their own measurement machine is outside the censoring country.\nWhich approach detects this block?",
    "figures": [
     {
      "src": "img/f275c60adb69.jpeg",
      "caption": "A news site outside a censoring country"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "Iris, comparing answers from resolvers in the country with trusted answers"
     },
     {
      "key": "B",
      "text": "Probes from the researchers' machine to hosts in the country, checked for replies"
     },
     {
      "key": "C",
      "text": "Traceroute from the researchers' machine to the site, to find where packets stop"
     },
     {
      "key": "D",
      "text": "Augur, measuring reachability between reflectors in the country and the site"
     }
    ],
    "answer": "D",
    "why": "DNS answers are correct everywhere, so Iris, which detects manipulation of names, finds nothing. The censor drops packets from the site into the country, while packets leaving the country are delivered. Probes and traceroute from the researchers' machine never use the path from the site into the country. Augur sends the site a spoofed SYN, which makes the site send a SYN-ACK to a reflector inside the country. If that SYN-ACK is dropped, the reflector's IP ID increases by one instead of two, which reveals the block."
   },
   {
    "id": "m10q17",
    "n": 17,
    "type": "MCQ",
    "section": "DNS Censorship: A Global Measurement Methodology",
    "stem": "Iris chooses its vantage points among open DNS resolvers, and it aims to avoid resolvers in home networks. Four open resolvers answer Iris's first scan correctly. Iris then decides which of the four resolvers to keep.\nFor which resolver does Iris's decision defeat its aim of avoiding resolvers in home networks?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "A name server in a home network, whose PTR record is ns1.home-example.net"
     },
     {
      "key": "B",
      "text": "A resolver run by a cloud host, whose PTR record is nameserver.cloud-example.com"
     },
     {
      "key": "C",
      "text": "A resolver run by an ISP, whose PTR record is resolver7.isp-example.net"
     },
     {
      "key": "D",
      "text": "A home router that forwards queries, whose PTR record is dsl-17.isp-example.net"
     }
    ],
    "answer": "A",
    "why": "Iris keeps only resolvers whose PTR record begins with ns followed by digits, or with nameserver. Its reasoning is that an authoritative name server is infrastructure and a home router is not, but the filter is lossy in both directions. A home name server whose PTR record is ns1.home-example.net passes the test and is kept, so Iris queries through a home network. The resolver7 and dsl-17 resolvers fail the test, and the kept cloud resolver is infrastructure."
   },
   {
    "id": "m10q18",
    "n": 18,
    "type": "MCQ",
    "section": "DNS Censorship: A Global Measurement Methodology",
    "stem": "Consider Iris measuring DNS manipulation through open resolvers. Iris resolves many domains through these resolvers. It annotates each returned address with data from the Censys dataset. It then makes an extra TLS connection to each address using Server Name Indication (SNI).\nWhy does Iris make this extra connection?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "It confirms that the resolver is located inside the target country"
     },
     {
      "key": "B",
      "text": "It measures how long the server at the address takes to answer"
     },
     {
      "key": "C",
      "text": "It tests whether the censor also resets TLS connections to the address"
     },
     {
      "key": "D",
      "text": "It obtains the certificate that the server presents for the queried domain"
     }
    ],
    "answer": "D",
    "why": "A single address may host many sites through virtual hosting. A certificate fetched by scanning port 443 can therefore differ from the one the server presents when asked for a specific name. With SNI, Iris asks for the queried domain, and the server returns the certificate for that domain. A valid, browser-trusted certificate for the correct domain is independent evidence that the answer is genuine. Adding SNI raised the valid-certificate check from 38 percent to 55 percent, so virtual hosting is not mistaken for manipulation."
   },
   {
    "id": "m10q19",
    "n": 19,
    "type": "MCQ",
    "section": "DNS Censorship: A Global Measurement Methodology",
    "stem": "For a set of news domains, the resolvers of a regional ISP return different answers from resolvers elsewhere. Some observers suspect that the ISP injects forged DNS answers. The ISP says that the differences come from normal Content Distribution Network (CDN) behavior. You can query open infrastructure resolvers inside and outside the region, and trusted resolvers that you operate.\nWhich approach best separates manipulation from normal variation?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Compare each answer with the trusted answers using several checks, and flag it only if every check fails"
     },
     {
      "key": "B",
      "text": "Compare each answer with the answers of other resolvers, and flag it whenever its address differs from theirs"
     },
     {
      "key": "C",
      "text": "Fetch the certificate at each returned address, and flag the answer whenever it is not valid for the domain"
     },
     {
      "key": "D",
      "text": "Query each domain once through a resolver in the region, and flag the domain whenever the answer is empty or late"
     }
    ],
    "answer": "A",
    "why": "A CDN returns different addresses in different regions, so differing answers alone do not show forgery. Each answer is compared with high-confidence answers from trusted resolvers. The checks are consistency metrics, such as IP address and autonomous system, and independent verifiability metrics, such as a valid certificate. Any single check fails innocently, so only an answer that fails every check is flagged. Flagging any differing address fails, because it marks normal CDN behavior as manipulation."
   },
   {
    "id": "m10q20",
    "n": 20,
    "type": "MCQ",
    "section": "Censorship Through Connectivity Disruptions",
    "stem": "A censor configures the routers in its country to drop packets sent to certain networks. This technique is called packet filtering. Another way to cut off the networks is to withdraw their BGP routes.\nWhy is packet filtering harder to detect from outside the country than a BGP route withdrawal?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The routers announce their routing changes only to collectors in the country"
     },
     {
      "key": "B",
      "text": "The routers answer each dropped packet with a forged reply that looks normal"
     },
     {
      "key": "C",
      "text": "The routers announce the same routes, so only the data plane shows the block"
     },
     {
      "key": "D",
      "text": "The routers re-announce the routes often, which hides the filtering"
     }
    ],
    "answer": "C",
    "why": "Packet filtering acts on the forwarding mechanism and changes nothing that is announced. The routers keep announcing the same routes, so the control plane looks healthy to outside observers. A BGP route withdrawal must change previously announced prefixes, and that change is broadcast worldwide by design. Filtering affects only the packets in flight, so it shows only in the data plane. Finding it requires active probing of the forward path or monitoring of traffic from the affected network."
   },
   {
    "id": "m10q21",
    "n": 21,
    "type": "MCQ",
    "section": "Censorship Through Connectivity Disruptions",
    "stem": "During civil unrest in a country, its government is suspected of ordering a nationwide Internet shutdown. You are located outside the country.\nWhich strategy detects the shutdown and also shows whether the government withdrew BGP routes or filtered packets inside the country?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Run traceroute from many vantage points, and infer the mechanism from how many hosts do not respond"
     },
     {
      "key": "B",
      "text": "Collect BGP updates from route collectors, and treat any prefix still announced as reachable"
     },
     {
      "key": "C",
      "text": "Collect BGP updates from route collectors, run probes such as traceroute, and compare the two"
     },
     {
      "key": "D",
      "text": "Track DNS query failures at resolvers in the country, and infer the mechanism from their pattern"
     }
    ],
    "answer": "C",
    "why": "A route withdrawal changes BGP announcements, so it appears in the updates that route collectors gather. Packet filtering leaves the routes in place and shows only in the data plane, through probes such as traceroute. Comparing the two sources shows which method was used. Withdrawn prefixes point to routing disruption, while prefixes that stay announced but stop answering probes point to filtering. Treating every announced prefix as reachable fails, because a filtered prefix stays announced."
   },
   {
    "id": "m10q22",
    "n": 22,
    "type": "MCQ",
    "section": "Connectivity Disruptions: Detection",
    "stem": "Consider Augur measuring the paths between a reflector and a site. The reflector has a single global IP ID counter and sends no other traffic. No filtering exists on either path, and no packets are lost.\nThe figure shows the measurement with one spoofed SYN. In that measurement, the IP ID increases from 6 at the first probe to 8 at the second probe.\nIn a second measurement, the measurement machine sends two spoofed SYNs instead of one:\n1. The measurement machine probes the reflector once.\n2. The measurement machine sends the site two spoofed SYNs, for two separate connections. Each spoofed SYN carries the reflector's address as its source address.\n3. The site answers each SYN.\n4. After the site and the reflector have exchanged all their packets, the measurement machine probes the reflector again.\nHow much higher is the IP ID from the second probe than the IP ID from the first probe?",
    "figures": [
     {
      "src": "img/1223ddb5826c.jpeg",
      "caption": "First probe, spoofed SYN and second probe"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "2"
     },
     {
      "key": "B",
      "text": "3"
     },
     {
      "key": "C",
      "text": "4"
     },
     {
      "key": "D",
      "text": "5"
     }
    ],
    "answer": "B",
    "why": "The reflector's single global counter increases by one for each RST it sends. In the one-SYN measurement, 8 minus 6 = 2: one RST for the site's SYN-ACK and one for the second probe. With two spoofed SYNs, the site sends two SYN-ACKs, and the reflector answers each with a RST: 1 + 1 = 2. The second probe draws one more RST: 2 + 1 = 3. The second IP ID is therefore 3 higher than the first. Choosing 2 forgets that the second probe itself adds one."
   },
   {
    "id": "m10q23",
    "n": 23,
    "type": "MCQ",
    "section": "Connectivity Disruptions: Detection",
    "stem": "Consider Augur measuring the paths between a reflector and a site. The reflector has a single global IP ID counter and sends no other traffic. No packets are lost to congestion or errors, and the site answers every SYN it receives.\n1. The measurement machine probes the reflector, and the probe returns an IP ID of 42.\n2. The measurement machine sends the site a spoofed SYN, whose source address is the reflector's address. The spoofed SYN reaches the site.\n3. The measurement machine waits until the site has had time to reply.\n4. The measurement machine probes the reflector again, and the probe returns an IP ID of 43.\nWhat does the increase from 42 to 43 indicate?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Outbound blocking on the path from the reflector to the site"
     },
     {
      "key": "B",
      "text": "Inbound or bidirectional blocking between the site and the reflector"
     },
     {
      "key": "C",
      "text": "No blocking on either path between the reflector and the site"
     },
     {
      "key": "D",
      "text": "Inbound blocking only, with the path from the reflector to the site open"
     }
    ],
    "answer": "B",
    "why": "With no blocking, the counter would increase by 1 (RST to the site's SYN-ACK) + 1 (RST to the second probe) = 2. The observed increase is 43 minus 42 = 1, which the second probe accounts for alone. The reflector therefore sent nothing to the site. The spoofed SYN reached the site, and the site answers every SYN, so its SYN-ACK was dropped on the way to the reflector. Augur cannot make the reflector send to the site, so it cannot tell inbound-only from bidirectional blocking."
   },
   {
    "id": "m10q24",
    "n": 24,
    "type": "MCQ",
    "section": "Connectivity Disruptions: Detection",
    "stem": "Consider Augur measuring the paths between a reflector and a site. The reflector has a single global IP ID counter and sends no other traffic. No packets are lost to congestion or errors. If the site receives no reply to its SYN-ACK, it retransmits the SYN-ACK.\n1. The measurement machine probes the reflector, and the probe returns an IP ID of 100.\n2. The measurement machine sends the site a spoofed SYN, whose source address is the reflector's address.\n3. A second probe returns an IP ID of 102.\n4. Later, a third probe returns an IP ID of 104.\nWhat do these three readings indicate?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Inbound blocking on the path from the site to the reflector"
     },
     {
      "key": "B",
      "text": "No blocking on either path between the reflector and the site"
     },
     {
      "key": "C",
      "text": "Outbound blocking on the path from the reflector to the site"
     },
     {
      "key": "D",
      "text": "Bidirectional blocking between the reflector and the site"
     }
    ],
    "answer": "C",
    "why": "First, 102 minus 100 = 2, which is 1 RST for the SYN-ACK plus 1 for the second probe. The SYN-ACK therefore reached the reflector, and the inbound path is open. Next, 104 minus 102 = 2, and the third probe accounts for 1, so 2 minus 1 = 1 extra RST. That RST answers a retransmitted SYN-ACK. The site retransmits only when no reply reaches it, so the first RST was dropped on the outbound path. With no blocking, the third probe would read 102 + 1 = 103."
   },
   {
    "id": "m10q25",
    "n": 25,
    "type": "TF",
    "section": "Connectivity Disruptions: Detection",
    "stem": "Consider Augur measuring the paths between a reflector and a site. The reflector has a single global IP ID counter. It also sends packets to other hosts while the measurement runs.\nThe measurement machine probes the reflector. It then sends the site a SYN whose source address is the reflector's address. After the site has had time to reply, the measurement machine probes the reflector again. The second probe returns an IP ID two higher than the first probe.\nAugur needs more trials before it can conclude that packets from the site reach the reflector.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "The statement is true. Without other traffic, an increase of two means 1 (RST to the site's SYN-ACK) + 1 (RST to the second probe) = 2. Here the reflector also sends packets to other hosts, and each one increments the same global counter. One packet to another host plus the second probe also gives 1 + 1 = 2, even if the SYN-ACK was blocked. One observation cannot separate the two cases, so Augur runs many randomized trials and applies sequential hypothesis testing to IP ID acceleration."
   },
   {
    "id": "m10q26",
    "n": 26,
    "type": "TF",
    "section": "Connectivity Disruptions: Detection",
    "stem": "Consider Augur measuring the paths between a reflector and a site. Outbound blocking drops the packets that the reflector sends to the site.\nAugur can detect outbound blocking only if the site retransmits its SYN-ACK when no reset from the reflector reaches it.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "The statement is true. In outbound blocking, the site's SYN-ACK reaches the reflector, which sends a RST and increments its counter. That increase matches the case with no blocking, and the RST is then dropped before it reaches the site. If the site, seeing no reply, retransmits its SYN-ACK, each retransmission draws another RST, and that second round of increments reveals the block. If the site does not retransmit, outbound blocking cannot be detected, though inbound blocking still can."
   },
   {
    "id": "m10q27",
    "n": 27,
    "type": "TF",
    "section": "Connectivity Disruptions: Detection",
    "stem": "Augur can measure blocking through a reflector that assigns a random IP ID to each packet it sends.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The statement is false, because Augur reads the reflector's IP ID to learn how many packets the reflector sent between two probes. That inference needs a single global counter that increments for every packet, whatever its destination. With a random IP ID, the difference between two probes carries no count of packets sent. Augur then cannot tell whether the reflector answered the site's SYN-ACK, so it cannot measure blocking through that reflector."
   },
   {
    "id": "m10q28",
    "n": 28,
    "type": "MCQ",
    "section": "Connectivity Disruptions: Detection",
    "stem": "Researchers run Augur from a measurement machine on many pairs of reflector and site.\nEach reflector has a single global IP ID counter and sends no other traffic during the trials. Each reflector answers an unexpected SYN-ACK with a reset. Each site answers every SYN it receives with a SYN-ACK. No packets are lost to congestion or errors.\nIn each trial, the measurement machine probes the reflector twice. It sends the second probe after the site has had time to reply.\nIn every trial, the second probe returns an IP ID exactly one higher than the IP ID from the first probe. The result is the same for every pair, including pairs in countries with no known censorship.\nWhat explains these results?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The researchers' network drops outgoing packets with spoofed source addresses"
     },
     {
      "key": "B",
      "text": "Censors on the paths drop the SYN-ACKs that the sites send to the reflectors"
     },
     {
      "key": "C",
      "text": "The resets that the reflectors send in reply are dropped before they reach the sites"
     },
     {
      "key": "D",
      "text": "The sites send their SYN-ACKs to the measurement machine, which sent the SYN"
     }
    ],
    "answer": "A",
    "why": "With no filtering, each trial would show 1 (RST to the site's SYN-ACK) + 1 (RST to the second probe) = 2. Every trial shows exactly 1, which the second probe accounts for alone, so no reflector ever answered a site. The result holds even in countries with no known censorship, so the cause lies near the measurement machine. Spoofing requires a network without egress filtering, since most networks discard packets with source addresses they do not own. Censors dropping SYN-ACKs cannot explain the uncensored countries."
   }
  ]
 },
 {
  "n": 11,
  "label": "11",
  "title": "Applications (Video and Multimedia)",
  "questions": [
   {
    "id": "m11q1",
    "n": 1,
    "type": "TF",
    "section": "Types of Multimedia Applications and Characteristics",
    "stem": "A network path delivers audio with an end-to-end delay of about 2 seconds. End-to-end delay is the total time from when a sound is made to when it is played to the listener. A conversational VoIP call over this path breaks down. Assume that viewers of a live broadcast accept a delay of up to about ten seconds behind the action.\nA live stream of a broadcast event over the same path tolerates this delay.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "The assumed tolerance for a live broadcast is about ten seconds, and a delay of 2 seconds lies well within it. No viewer of a broadcast replies in real time, so the delay disrupts nothing the viewer does. A conversation is different: callers notice delay above about 150 ms and talk over each other above about 400 ms. Each type of multimedia application has its own delay budget, and live streaming's budget is far larger than a conversation's."
   },
   {
    "id": "m11q2",
    "n": 2,
    "type": "MCQ",
    "section": "How Does VoIP Work?",
    "stem": "A VoIP call sends speech as a stream of small packets. The sender encodes speech at 64 kbps and places 20 ms of audio in each packet. To send fewer packets per second, an engineer proposes placing 80 ms of audio in each packet. The receiver has no way to recover or conceal a lost packet.\nWhat does this change do to the call?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Each lost packet still leaves a 20 ms gap, since the codec still encodes speech at 64 kbps."
     },
     {
      "key": "B",
      "text": "Each lost packet now leaves an 80 ms gap, and each word waits longer before its packet is sent."
     },
     {
      "key": "C",
      "text": "Each lost packet now leaves an 80 ms gap, but the mouth-to-ear delay stays the same as before."
     },
     {
      "key": "D",
      "text": "Fewer packets cross the network, so fewer packets are lost and the gaps in the audio shrink."
     }
    ],
    "answer": "B",
    "why": "At 20 ms per packet, a lost packet removes 20 ms of speech. At 80 ms per packet, it removes 80 ms, a gap four times longer. The ear is intolerant of gaps, which should ideally stay below 30 ms. The sender must also collect 80 ms of speech before sending each packet, so packetization delay grows by 80 minus 20 = 60 ms. The option that keeps mouth-to-ear delay unchanged misses this, since packetization delay is part of mouth-to-ear delay."
   },
   {
    "id": "m11q3",
    "n": 3,
    "type": "TF",
    "section": "QoS for VoIP: End-to-End Delay",
    "stem": "Measurements on a VoIP call give these times:\n1. Encoding: 10 ms\n2. Packetization: 20 ms\n3. Network delay: 80 ms on average\n4. Time each packet waits in the jitter buffer: 60 ms on average\n5. Decoding: 10 ms\n6. Call setup with SIP: 900 ms\nThe people on this call notice a mouth-to-ear delay above about 150 ms, and they start talking over each other above about 400 ms.\nThe people on this call notice the mouth-to-ear delay, but the delay is not long enough to make them talk over each other.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "Mouth-to-ear delay adds encoding, packetization, network, jitter buffer and decoding delay: 10 + 20 + 80 + 60 + 10 = 180 ms. Since 180 ms is above 150 ms, the callers notice the delay. Since 180 ms is below 400 ms, they do not start talking over each other. SIP call setup is signaling that establishes the session before anyone speaks. Its 900 ms therefore adds nothing to the delay of each spoken word, so it does not count."
   },
   {
    "id": "m11q4",
    "n": 4,
    "type": "MCQ",
    "section": "QoS for VoIP: Delay Jitter",
    "stem": "A VoIP call sends speech as a stream of small packets, and the network delays each packet by a different amount. The receiver discards any packet that arrives after its playout time. The receiver uses a jitter buffer. The receiver then switches to a longer jitter buffer.\nHow does the longer buffer affect the call?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Fewer packets are discarded for arriving late, and the end-to-end delay grows."
     },
     {
      "key": "B",
      "text": "More packets are discarded for arriving late, and the end-to-end delay grows."
     },
     {
      "key": "C",
      "text": "More packets are discarded for arriving late, and the end-to-end delay shrinks."
     },
     {
      "key": "D",
      "text": "Fewer packets are discarded for arriving late, and the end-to-end delay shrinks."
     }
    ],
    "answer": "A",
    "why": "A longer jitter buffer holds each packet longer before playout, so a packet delayed more than usual still arrives in time. Fewer packets are therefore discarded for arriving late. Every millisecond the buffer holds a packet is a millisecond added to end-to-end delay, so that delay grows. The jitter buffer trades one quality of service metric against another, since late discards cannot be reduced without spending delay. The option in which both discards and delay shrink ignores this tradeoff."
   },
   {
    "id": "m11q5",
    "n": 5,
    "type": "MCQ",
    "section": "QoS for VoIP: Packet Loss",
    "stem": "A VoIP call sends speech as a stream of small packets. Most VoIP applications carry their audio over UDP. TCP would recover every lost packet by retransmitting it.\nWhy do VoIP applications generally avoid TCP?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "TCP sets up a new connection for each packet, so each audio packet can wait an extra round trip."
     },
     {
      "key": "B",
      "text": "TCP verifies a checksum on each packet, and the check delays the audio past its playout time."
     },
     {
      "key": "C",
      "text": "TCP delivers packets out of order, and the receiver reorders the audio before playing it."
     },
     {
      "key": "D",
      "text": "Resent audio is too late to play, and TCP's rate after a loss can drop below the playback rate."
     }
    ],
    "answer": "D",
    "why": "TCP recovers a lost packet by retransmitting it, but the resent audio arrives after its playout time. Audio plays out on a clock, so a sample that misses its moment has no slot left to fill. TCP congestion control also cuts the sending rate after each loss. That rate can fall below the rate at which the receiver plays out audio, which starves the playout. VoIP therefore carries audio over UDP and handles loss at the application layer."
   },
   {
    "id": "m11q6",
    "n": 6,
    "type": "MCQ",
    "section": "QoS for VoIP: Packet Loss",
    "stem": "A VoIP call sends speech as a stream of small packets. The receiver plays each packet at a fixed playout delay after the packet was sent. Eleven packets are sent. Ten of them arrive, with network delays of 60, 70, 95, 110, 80, 130, 90, 75, 98 and 85 ms. One packet never arrives. Compare two settings of the playout delay for these packets: 100 ms and 120 ms.\nHow many of the eleven packets does the receiver count as lost with each playout delay?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "1 at 100 ms, and 1 at 120 ms"
     },
     {
      "key": "B",
      "text": "2 at 100 ms, and 1 at 120 ms"
     },
     {
      "key": "C",
      "text": "3 at 100 ms, and 3 at 120 ms"
     },
     {
      "key": "D",
      "text": "3 at 100 ms, and 2 at 120 ms"
     }
    ],
    "answer": "D",
    "why": "VoIP counts a packet as lost if it never arrives or if it arrives after its scheduled playout. With a 100 ms playout delay, the packets delayed 110 ms and 130 ms arrive late, so 2 late + 1 missing = 3 lost. The 98 ms packet arrives in time, since 98 ms is below 100 ms. With a 120 ms playout delay, only the 130 ms packet arrives late, so 1 late + 1 missing = 2 lost. Counting only the late packets, 2 and 1, forgets the packet that never arrives."
   },
   {
    "id": "m11q7",
    "n": 7,
    "type": "MCQ",
    "section": "QoS for VoIP: Packet Loss",
    "stem": "Consider a VoIP call over a network path that drops a packet now and then. The losses are isolated, not in bursts. The sender protects the call with forward error correction (FEC).\nWhat does FEC cost the call?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The sender lowers its rate after each loss, so the audio after a loss has lower quality."
     },
     {
      "key": "B",
      "text": "The sender transmits more bits for each second of speech, so the call uses more bandwidth."
     },
     {
      "key": "C",
      "text": "The receiver plays a lower-quality copy in place of each original, so the call sounds worse."
     },
     {
      "key": "D",
      "text": "The routers on the path process the redundant data, so each router needs new software."
     }
    ],
    "answer": "B",
    "why": "FEC sends redundant data alongside the audio, such as chunks combined by exclusive OR or a lower-quality copy of the stream. When a packet is lost, the receiver replaces the lost audio with the redundant data. Every second of speech therefore carries more bits, so the call consumes more bandwidth. The option about playing a lower-quality copy in place of each original fails, because the receiver uses the redundant data only to replace lost packets."
   },
   {
    "id": "m11q8",
    "n": 8,
    "type": "MCQ",
    "section": "QoS for VoIP: Packet Loss",
    "stem": "An audio sender protects its stream against packet loss with interleaving. Each packet carries several short chunks of audio.\nWhich description of interleaving is correct?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "It sends a low-quality copy of each chunk alongside the original. It uses more bandwidth."
     },
     {
      "key": "B",
      "text": "It reorders chunks before sending, so one lost packet leaves small gaps. It adds latency."
     },
     {
      "key": "C",
      "text": "It fills each lost chunk with a copy of the chunk before it. It adds no bandwidth."
     },
     {
      "key": "D",
      "text": "It raises the bitrate when losses occur, so each packet holds more audio. It adds CPU load."
     }
    ],
    "answer": "B",
    "why": "Interleaving mixes chunks of audio before sending, so each packet carries chunks that are not consecutive in the original audio. When one packet is lost, the listener hears several small gaps instead of one large gap. Small gaps are easier on the ear, since gaps should ideally stay below 30 ms. Interleaving sends no redundant data, so it adds no bandwidth, but the receiver must wait to collect consecutive chunks, which adds latency. A low-quality copy sent alongside the original describes FEC, not interleaving."
   },
   {
    "id": "m11q9",
    "n": 9,
    "type": "TF",
    "section": "Live/On Demand Streaming Introduction",
    "stem": "A streaming player downloads video ahead of playback and stores it in a buffer, measured in seconds of video. The video bitrate is the rate, in bits per second, at which the video is encoded. The player streams a sports event live, about ten seconds behind the action. Its available bandwidth is four times the video bitrate.\nWith this bandwidth, the player can fill its buffer with several minutes of video, as it can when it streams a stored movie on demand.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "Live content is created and delivered at the same time, so the player cannot prefetch video that does not exist yet. A player about ten seconds behind the action can buffer at most about ten seconds of video, whatever its bandwidth. A bandwidth four times the video bitrate fills the buffer quickly, but only up to the point the broadcast has reached. A player streaming a stored movie on demand can prefetch far ahead, because the whole video already sits on the server."
   },
   {
    "id": "m11q10",
    "n": 10,
    "type": "MCQ",
    "section": "UDP vs TCP",
    "stem": "A provider streams stored video to its users. The provider considers carrying the video over UDP instead of TCP.\nWhat is the main argument against using UDP for this video?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "UDP headers are larger than TCP headers, so the video would need more bandwidth over UDP."
     },
     {
      "key": "B",
      "text": "A UDP sender waits for an acknowledgment of each packet, which adds one round trip per packet."
     },
     {
      "key": "C",
      "text": "Over UDP the player maintains a smaller playout buffer, so it fetches less video ahead of playback."
     },
     {
      "key": "D",
      "text": "A lost I-frame makes every P-frame that refers to it undecodable, and UDP does not resend it."
     }
    ],
    "answer": "D",
    "why": "Decoding fails when video data is lost. A P-frame is encoded as a difference from an I-frame, so a lost I-frame makes every P-frame that references it undecodable. UDP does not resend lost packets, so one loss would damage a run of frames. TCP retransmits the lost data, and the player's buffer holds seconds of video, so it can wait for the retransmission. Video tolerates lateness but not loss, which is the opposite of VoIP."
   },
   {
    "id": "m11q11",
    "n": 11,
    "type": "MCQ",
    "section": "Why Do We Use HTTP?",
    "stem": "An early design for video delivery used specialized video servers. Each server maintained the state of every client and controlled the sending rate. Content providers chose ordinary HTTP instead.\nWhy did content providers choose HTTP?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Content distribution networks and web caches serve HTTP, and firewalls let it through."
     },
     {
      "key": "B",
      "text": "An HTTP server multicasts each chunk once, and each client that asks for it gets that copy."
     },
     {
      "key": "C",
      "text": "An HTTP server delivers each chunk with lower delay than a specialized video server."
     },
     {
      "key": "D",
      "text": "HTTP reserves bandwidth along the path for each viewer, so playback does not stall."
     }
    ],
    "answer": "A",
    "why": "With HTTP, the server is stateless and the client carries the intelligence for fetching the video. Each video segment is an ordinary web object, so existing web servers, caches and content distribution networks can serve it with no new hardware. Middleboxes and firewalls already understand HTTP, so the video traverses them easily. The specialized video servers, by contrast, required providers to buy specialized hardware. Moving the intelligence to the client also makes bitrate adaptation possible."
   },
   {
    "id": "m11q12",
    "n": 12,
    "type": "MCQ",
    "section": "Progressive Download vs Streaming",
    "stem": "A viewer starts a 30-minute stored video, encoded at 2 Mbps. At this bitrate, each second of video is 2 megabits of data. The client fetches the video by progressive download, with one HTTP GET for the whole file. The download runs at a steady 8 Mbps, and playback starts as the download begins. The viewer quits after 3 minutes.\nHow many minutes of video has the client downloaded that the viewer never watches?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "12 minutes"
     },
     {
      "key": "B",
      "text": "0 minutes"
     },
     {
      "key": "C",
      "text": "9 minutes"
     },
     {
      "key": "D",
      "text": "27 minutes"
     }
    ],
    "answer": "C",
    "why": "Progressive download fetches the whole file as fast as TCP allows, not at the playback rate. The download runs 8 / 2 = 4 times faster than playback. In 3 minutes, the client downloads 4 × 3 = 12 minutes of video. The viewer watches 3 of those minutes, so 12 minus 3 = 9 minutes go unwatched. Answering 12 minutes counts the 3 minutes the viewer did watch. This waste is one disadvantage of a single GET, since users often leave a video midway."
   },
   {
    "id": "m11q13",
    "n": 13,
    "type": "MCQ",
    "section": "Progressive Download vs Streaming",
    "stem": "A Dynamic Adaptive Streaming over HTTP (DASH) client downloads video in chunks and plays it from a buffer. The client is in steady state: its buffer is full, so it waits for the buffer to drain before requesting more video. Each chunk holds 8 seconds of video, encoded at 2 Mbps. Each chunk downloads at a steady rate of 8 Mbps. The client requests the next chunk as soon as its buffer falls below a threshold. Playback continues while a chunk downloads.\nHow long does the client stay idle between the end of one chunk download and its next request?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "8 seconds"
     },
     {
      "key": "B",
      "text": "4 seconds"
     },
     {
      "key": "C",
      "text": "2 seconds"
     },
     {
      "key": "D",
      "text": "6 seconds"
     }
    ],
    "answer": "D",
    "why": "Each chunk holds 8 s × 2 Mbps = 16 Mb of video. At 8 Mbps, it downloads in 16 / 8 = 2 s. In steady state, each chunk replaces the 8 s of video that playback drained, so the client requests one chunk every 8 s. The client downloads for 2 s of each 8 s cycle and idles for 8 minus 2 = 6 s. This alternation of downloading and idling is the ON-OFF pattern, and answering 2 s gives the download time instead of the idle time."
   },
   {
    "id": "m11q14",
    "n": 14,
    "type": "TF",
    "section": "How to Handle Network and User Device Diversity?",
    "stem": "A Dynamic Adaptive Streaming over HTTP (DASH) server stores a video in three versions: 1, 3 and 6 Mbps. A phone and a television on the same home network both stream this video. Each client picks a version based on two things: its measured throughput and the size of its screen. Both clients measure their throughput at about 8 Mbps. The phone picks the 1 Mbps version. The television picks the 6 Mbps version.\nThe phone picked the 1 Mbps version because its measured throughput was too low for the 6 Mbps version.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The phone's measured throughput of about 8 Mbps is above 6 Mbps, so throughput alone allowed the 6 Mbps version. The television, with the same throughput, did request 6 Mbps. DASH clients weigh device type as well as network conditions, and a low bitrate that looks fine on a phone looks poor on a television. The phone picked 1 Mbps for its small screen, not because its throughput was too low, so the statement is false."
   },
   {
    "id": "m11q15",
    "n": 15,
    "type": "MCQ",
    "section": "What are the Goals of Bitrate Adaptation?",
    "stem": "A streaming player downloads video in chunks and plays it from a buffer. Its bitrate adaptation algorithm chooses the bitrate of each chunk, and higher bitrates give higher video quality. One algorithm picks a new bitrate for almost every chunk, following each change in measured throughput. In a test, its buffer never runs low, and its average bitrate is close to the highest available. The video quality changes about three times per minute. Viewers in the test quit earlier than viewers on a second algorithm with a lower average bitrate. Which goal of bitrate adaptation does the first algorithm sacrifice?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "High video quality"
     },
     {
      "key": "B",
      "text": "Low re-buffering"
     },
     {
      "key": "C",
      "text": "Low quality variation"
     },
     {
      "key": "D",
      "text": "Low bandwidth use"
     }
    ],
    "answer": "C",
    "why": "The buffer never runs low, so the algorithm achieves low re-buffering. Its average bitrate is close to the highest, so it achieves high video quality. It gives up low quality variation, since the quality changes about three times per minute. Switching has no measurable effect on engagement below about 0.5 switches per minute, and viewers start quitting early above that rate. Three switches per minute is 3 / 0.5 = 6 times that threshold, which fits the earlier quitting."
   },
   {
    "id": "m11q16",
    "n": 16,
    "type": "MCQ",
    "section": "Bitrate Adaptation Algorithms",
    "stem": "A streaming player downloads video in chunks, plays it from a buffer, and chooses a bitrate for each chunk. Bitrate adaptation algorithms fall into two families. A rate-based algorithm chooses the next chunk's bitrate from the throughput of recent chunk downloads. A buffer-based algorithm chooses it from the amount of video in the buffer, measured in seconds.\nWhat does each signal tell the player about the next chunk?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Throughput predicts how fast the next chunk downloads; buffer level shows how long playback can continue during it."
     },
     {
      "key": "B",
      "text": "Throughput shows how long playback can continue; buffer level predicts how fast the next chunk downloads."
     },
     {
      "key": "C",
      "text": "Throughput shows how busy the server is; buffer level shows how much memory the player reserves for video."
     },
     {
      "key": "D",
      "text": "Both predict how fast the next chunk downloads, but the buffer level reacts sooner when bandwidth drops."
     }
    ],
    "answer": "A",
    "why": "A rate-based algorithm uses recent throughput as a proxy for future bandwidth, so this signal predicts how fast the next chunk will download. The buffer level, in seconds of video, shows how long playback can continue while that chunk downloads. A nearly full buffer lets the player afford a high-quality chunk. A nearly empty buffer calls for a low-quality chunk that refills it quickly. The option that swaps the two signals inverts these roles."
   },
   {
    "id": "m11q17",
    "n": 17,
    "type": "MCQ",
    "section": "Bitrate Adaptation Algorithms",
    "stem": "A streaming player downloads video in chunks, plays it from a buffer, and chooses a bitrate for each chunk. A video is available at 0.5, 1, 2 and 3 Mbps. Two players stream it, each over its own link of about 1 Mbps. For each player, the last three chunks downloaded at about 1 Mbps, and the buffer holds 25 seconds of video.\nOne player is rate-based and requests the highest bitrate below its throughput estimate. The other is buffer-based and requests 3 Mbps whenever its buffer holds more than 20 seconds.\nPlayer P requests the next chunk at 0.5 Mbps. Player Q requests it at 3 Mbps.\nWhich family does each player use, and what does its choice risk?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "P is buffer-based and is close to a stall; Q is rate-based and has overestimated the bandwidth of its own link."
     },
     {
      "key": "B",
      "text": "P is rate-based and is close to a stall; Q is buffer-based and streams well below what its own link can carry."
     },
     {
      "key": "C",
      "text": "P is rate-based and streams below what its link allows; Q is buffer-based and drains its buffer if the link stays slow."
     },
     {
      "key": "D",
      "text": "P is buffer-based and streams below what its link allows; Q is rate-based and drains its buffer if the link stays slow."
     }
    ],
    "answer": "C",
    "why": "Player P follows its throughput: its last chunks downloaded at about 1 Mbps, and the highest bitrate below 1 Mbps is 0.5 Mbps. That choice is safe, but it streams below what its 1 Mbps link can carry. Player Q follows its buffer: 25 s is above 20 s, so it requests 3 Mbps. Over a 1 Mbps link, a 3 Mbps chunk fills the buffer at 1 / 3 s of video per second. Playback drains 1 s per second, so the buffer keeps shrinking while the link stays slow."
   },
   {
    "id": "m11q18",
    "n": 18,
    "type": "MCQ",
    "section": "Throughput-Based Adaptation and its Limitations",
    "stem": "A streaming player downloads video in chunks and plays it from a buffer. The player downloads a chunk encoded at 3 Mbps. At this bitrate, each second of video in the chunk is 3 megabits of data. The available bandwidth is 1.5 Mbps. Each part of the chunk joins the buffer as soon as it arrives. The player keeps playing video from its buffer while the chunk downloads.\nHow does the amount of video in the buffer change while the chunk downloads?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "It decreases by 0.5 seconds of video each second"
     },
     {
      "key": "B",
      "text": "It increases by 0.5 seconds of video each second"
     },
     {
      "key": "C",
      "text": "It increases by 1 second of video each second"
     },
     {
      "key": "D",
      "text": "It decreases by 1 second of video each second"
     }
    ],
    "answer": "A",
    "why": "The buffer fills at the bandwidth divided by the chunk bitrate: 1.5 / 3 = 0.5 s of video per second. Playback drains the buffer at 1 s of video per second, at any bitrate. The net change is 0.5 minus 1 = minus 0.5 s per second, a decrease of 0.5 s of video each second. Stall-free streaming needs the bandwidth to exceed the bitrate, and 1.5 Mbps is below 3 Mbps. The increase of 0.5 s per second counts the filling rate but forgets the drain."
   },
   {
    "id": "m11q19",
    "n": 19,
    "type": "TF",
    "section": "Throughput-Based Adaptation and its Limitations",
    "stem": "A streaming player downloads video in chunks and plays it from a buffer. Each chunk's bitrate is the rate, in bits per second, at which its video is encoded. Two players stream video. One plays 6 Mbps chunks and the other plays 1 Mbps chunks. Neither player is downloading a chunk at the moment.\nThe two buffers lose video at the same rate, measured in seconds of video per second.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "Playback drains a buffer at 1 s of video per second, because 1 s of video takes 1 s to play. This holds at any bitrate: the 6 Mbps player consumes more bits each second, but the same seconds of video. With no chunk downloading, nothing refills either buffer, so both lose video at 1 s per second. Bitrate affects only the filling rate, which is the bandwidth divided by the chunk bitrate."
   },
   {
    "id": "m11q20",
    "n": 20,
    "type": "TF",
    "section": "Throughput-Based Adaptation and its Limitations",
    "stem": "A rate-based streaming player downloads video in chunks and plays it from a buffer. It chooses each chunk's bitrate from the throughput of its recent chunk downloads. The player has measured a throughput of 4 Mbps for each of its last ten chunks. It now requests the next chunk, encoded at 3 Mbps. Each chunk holds 4 seconds of video. When the player sends the request, its buffer holds 12 seconds of video. While this chunk downloads, the available bandwidth is 2 Mbps.\nWhen this chunk finishes downloading, the buffer holds more than 12 seconds of video.",
    "figures": [
     {
      "src": "img/e0b9b93341ac.jpeg",
      "caption": "Throughput of the player's last ten chunks, and its next chunk"
     }
    ],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The chunk holds 4 s × 3 Mbps = 12 Mb. At the actual 2 Mbps, it downloads in 12 / 2 = 6 s. During those 6 s, playback drains 6 s of video, and the chunk adds 4 s. The buffer ends at 12 minus 6 = 6 s, plus 4 s, so 6 + 4 = 10 s. That is less than 12 s. The player chose 3 Mbps from its past 4 Mbps measurements, and this overestimate drains the buffer when the bandwidth falls below the chosen bitrate."
   },
   {
    "id": "m11q21",
    "n": 21,
    "type": "MCQ",
    "section": "Rate-based Adaptation Mechanisms",
    "stem": "A video is available at 0.5, 1.0, 1.5, 2.5 and 4.0 Mbps, in chunks of 4 seconds. A rate-based player chooses the bitrate of each chunk in three steps:\n1. It estimates the bandwidth as the average throughput of its three most recent chunks.\n2. It multiplies the estimate by a conservative factor of 0.6.\n3. It requests the highest available bitrate below that result.\nIts three most recent chunks downloaded at 4.0, 5.0 and 6.0 Mbps, oldest first. The player now requests its next chunk, and that chunk takes 10 seconds to download.\nWhich bitrate does the player request for the chunk after that?",
    "figures": [
     {
      "src": "img/079f4668bf9e.jpeg",
      "caption": "Throughput of the player's recent chunks and the available bitrates"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "2.5 Mbps"
     },
     {
      "key": "B",
      "text": "1.5 Mbps"
     },
     {
      "key": "C",
      "text": "4.0 Mbps"
     },
     {
      "key": "D",
      "text": "0.5 Mbps"
     }
    ],
    "answer": "B",
    "why": "First, (4.0 + 5.0 + 6.0) / 3 = 5.0 Mbps, and 5.0 × 0.6 = 3.0 Mbps, so the player requests 2.5 Mbps. That chunk holds 2.5 Mbps × 4 s = 10 Mb. It takes 10 s, so its throughput is 10 / 10 = 1.0 Mbps. The three most recent chunks are now 5.0, 6.0 and 1.0 Mbps. Their average is (5.0 + 6.0 + 1.0) / 3 = 4.0 Mbps, and 4.0 × 0.6 = 2.4 Mbps. The highest bitrate below 2.4 Mbps is 1.5 Mbps. Answering 2.5 Mbps ignores the slow chunk."
   },
   {
    "id": "m11q22",
    "n": 22,
    "type": "TF",
    "section": "Issues with Bitrate Adaptation",
    "stem": "A rate-based Dynamic Adaptive Streaming over HTTP (DASH) player downloads video in chunks and plays it from a buffer. It chooses each chunk's bitrate from the throughput of its recent chunk downloads. The player estimates the bandwidth at 1 Mbps and requests 0.5 Mbps chunks. Each chunk holds 8 seconds of video. The viewer skips ahead in the video. After the skip, the buffer holds 2 seconds of video, and the player requests the next chunk. While that chunk downloads, the available bandwidth is 4 Mbps.\nThe video stalls before the next chunk finishes downloading.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The next chunk holds 8 s × 0.5 Mbps = 4 Mb. At the 4 Mbps now available, it downloads in 4 / 4 = 1 s. The buffer holds 2 s of video, so 2 minus 1 = 1 s of video remains when the chunk arrives. A stall needs the download to outlast the buffered video, and here it does not. The player underestimates the bandwidth, which costs video quality but not playback."
   },
   {
    "id": "m11q23",
    "n": 23,
    "type": "MCQ",
    "section": "Problem of Bandwidth OVER-Estimation with Rate-Based Adaptation",
    "stem": "A rate-based streaming player downloads video in chunks and plays it from a buffer. It chooses each chunk's bitrate from the throughput of its recent chunk downloads. The player streams 4-second chunks encoded at 2 Mbps. The player can play a chunk only after the whole chunk has arrived. The available bandwidth drops from 4 Mbps to 0.5 Mbps. The player has not yet noticed the drop, so it requests the next chunk, encoded at 2 Mbps. At that moment its buffer holds 12 seconds of video.\nHow long does playback stall, if at all, before that chunk finishes downloading?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "About 16 seconds"
     },
     {
      "key": "B",
      "text": "About 4 seconds"
     },
     {
      "key": "C",
      "text": "About 28 seconds"
     },
     {
      "key": "D",
      "text": "It does not stall"
     }
    ],
    "answer": "B",
    "why": "The chunk holds 4 s × 2 Mbps = 8 Mb. At 0.5 Mbps, it downloads in 8 / 0.5 = 16 s. The player cannot play the chunk until all of it arrives, so the 12 s buffer runs dry first. Playback stalls for 16 minus 12 = 4 s. The estimate still reflects the old 4 Mbps, so the player overestimates the bandwidth. Answering 16 s treats the whole download as stall time and forgets the buffer."
   },
   {
    "id": "m11q24",
    "n": 24,
    "type": "TF",
    "section": "Problem of Bandwidth OVER-Estimation with Rate-Based Adaptation",
    "stem": "A rate-based streaming player downloads video in chunks. It chooses each chunk's bitrate from an estimate of the bandwidth, built from the throughput of its past chunks. Two rate-based players are identical except for their bandwidth estimators. Player A estimates the bandwidth as the throughput of its most recent chunk. Player B estimates the bandwidth as the average throughput of its last five chunks. Both players choose from 250 kbps, 500 kbps, 1 Mbps, 2 Mbps and 4 Mbps. Each requests the highest of these bitrates below its estimate. Neither player scales its estimate down by a conservative factor first. Each player streams over its own link, which has carried 6 Mbps for several minutes. Both links drop to 500 kbps at the moment each player requests its next chunk.\nCounting the request each player makes at the moment of the drop, player B requests more chunks above 500 kbps than player A does.",
    "figures": [
     {
      "src": "img/cf14f62b439b.jpeg",
      "caption": "Link bandwidth, bandwidth estimators and available bitrates of players A and B"
     }
    ],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "At the drop, both estimates are 6 Mbps, so both players request 4 Mbps. That chunk measures 500 kbps, so player A then requests 250 kbps. Player B averages its last five chunks: (4 × 6 + 0.5) / 5 = 4.9 Mbps after one slow chunk. After two, three and four, the average is 19 / 5 = 3.8, 13.5 / 5 = 2.7 and 8 / 5 = 1.6 Mbps. These give requests of 4, 2, 2 and 1 Mbps, all above 500 kbps. Player B therefore requests 1 + 4 = 5 such chunks, and player A requests 1, because a longer average lags further behind a drop."
   },
   {
    "id": "m11q25",
    "n": 25,
    "type": "MCQ",
    "section": "Problem of Bandwidth UNDER-Estimation with Rate-Based Adaption",
    "stem": "A Dynamic Adaptive Streaming over HTTP (DASH) client downloads video in chunks and plays it from a buffer. In steady state, the buffer is full. The client downloads a chunk and then idles while its buffer drains. It then requests the next chunk over the same TCP connection. The client estimates the available bandwidth from the throughput of each chunk download.\nWhy can the idle period make the estimate lower than the bandwidth available?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The server's send buffer may empty during the idle period, so the next chunk starts slowly."
     },
     {
      "key": "B",
      "text": "The client counts the idle period in its measurement, so the throughput is averaged over more time."
     },
     {
      "key": "C",
      "text": "TCP may shrink its congestion window during the idle period, so the next chunk starts slowly."
     },
     {
      "key": "D",
      "text": "TCP sends faster after an idle period, so the chunk ends before the client measures a stable rate."
     }
    ],
    "answer": "C",
    "why": "In steady state, the client idles while its full buffer drains, and the TCP connection sits idle with it. Many TCP implementations reduce the congestion window after a connection sits idle, a behavior known as slow-start restart. The next chunk download then ramps up from a smaller window instead of resuming at its earlier rate. A short chunk can finish during this ramp-up, so its measured throughput falls below the bandwidth available."
   },
   {
    "id": "m11q26",
    "n": 26,
    "type": "MCQ",
    "section": "Problem of Bandwidth UNDER-Estimation with Rate-Based Adaption",
    "stem": "Consider a Dynamic Adaptive Streaming over HTTP (DASH) client that uses rate-based adaptation. The client downloads video in chunks and chooses each chunk's bitrate from the throughput of its recent chunk downloads. It streams at 2 Mbps over a 6 Mbps link. Its buffer is full, so it idles between chunk downloads. Another host then starts a large file download over the same link. Each flow's fair share of the link is now 3 Mbps. The DASH client lowers its bitrate step by step, down to the lowest bitrate available.\nWhy does the DASH client keep lowering its bitrate?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "TCP gives the long file download priority, so the video flow gets less than its fair share."
     },
     {
      "key": "B",
      "text": "The client estimates the other flow's demand and steps down to leave that flow more bandwidth."
     },
     {
      "key": "C",
      "text": "Each chunk download times out under the extra load, so the client retries it at a lower bitrate."
     },
     {
      "key": "D",
      "text": "Each smaller chunk ends before TCP reaches its fair share, so each estimate comes out lower."
     }
    ],
    "answer": "D",
    "why": "Each flow's fair share is 3 Mbps, above the client's 2 Mbps, so the client should carry on unaffected. After each idle period, many TCP stacks restart from a smaller congestion window, so a short chunk ends before the flow reaches its fair share. The low measurement selects a lower bitrate, and a lower bitrate makes a smaller chunk. A smaller chunk spends less time on the link and measures even lower, so the loop repeats down to the lowest bitrate."
   },
   {
    "id": "m11q27",
    "n": 27,
    "type": "MCQ",
    "section": "Problem of Bandwidth UNDER-Estimation with Rate-Based Adaption",
    "stem": "Two identical rate-based Dynamic Adaptive Streaming over HTTP (DASH) players share a 6 Mbps link. Each player downloads video in chunks and chooses each chunk's bitrate from the throughput of its recent chunk downloads. Both players are in steady state. Player 1 streams at 3 Mbps. The bitrate of player 2 has fallen step by step to 300 kbps, the lowest bitrate available, although the link has spare capacity. An engineer considers four changes, each made to both players.\nWhich change removes the reason that player 2's bitrate fell?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Open a new TCP connection for each chunk, so each download starts on a fresh connection"
     },
     {
      "key": "B",
      "text": "Scale each estimate down by a conservative factor, so the player leaves a margin against stalls"
     },
     {
      "key": "C",
      "text": "Request each chunk as soon as the last one arrives, so the connection never sits idle"
     },
     {
      "key": "D",
      "text": "Request shorter chunks more often, so the estimate follows the network more closely"
     }
    ],
    "answer": "C",
    "why": "Player 2's bitrate fell because of the ON-OFF pattern: after each idle period, TCP may restart from a smaller congestion window. Each short chunk then measures less than its fair share, and each lower estimate selects a smaller chunk that measures lower still. Requesting each chunk as soon as the last one arrives keeps the connection busy. A busy connection converges to its fair share like an ordinary TCP flow. A conservative factor pulls each request even lower, so it deepens the spiral."
   },
   {
    "id": "m11q28",
    "n": 28,
    "type": "MCQ",
    "section": "Rate-Based Adaptation Conclusion",
    "stem": "Two rate-based Dynamic Adaptive Streaming over HTTP (DASH) players each stream video over a separate link.\nThe link of player X carries 5 Mbps for several minutes and then drops to 400 kbps. Player X has been requesting 3 Mbps chunks. Just after the drop, it requests one more 3 Mbps chunk, and its video stalls while that chunk downloads.\nThe link of player Y carries 6 Mbps throughout, and a large file download shares it the whole time. A fair share of the link would give player Y 3 Mbps. The bitrate of player Y falls step by step from 2.5 Mbps to 250 kbps, while its buffer stays full. The throughput of the file download increases as the bitrate of player Y falls.\nBoth players end up choosing the wrong bitrate.\nWhich statement explains the wrong choices of both players?",
    "figures": [
     {
      "src": "img/2276aa031f5c.jpeg",
      "caption": "Bandwidth and requested bitrate of players X and Y, and the file download that shares player Y's link"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "Each player picks its bitrate from the throughput of its own past chunks."
     },
     {
      "key": "B",
      "text": "Each player's estimate lags behind a sudden drop in the bandwidth of its link."
     },
     {
      "key": "C",
      "text": "Each player shares its link with another flow that takes part of the bandwidth."
     },
     {
      "key": "D",
      "text": "Each player averages over too few chunks, so short dips mislead its estimate."
     }
    ],
    "answer": "A",
    "why": "Both players choose from the throughput of their own past chunks, and in both cases that history misleads them. Player X's history reflects 5 Mbps, so after the drop to 400 kbps it overestimates and requests a 3 Mbps chunk that stalls. Player Y's link never changes, but its ON-OFF pattern makes its short chunks measure less than the 3 Mbps fair share. As Y's chunks shrink, it occupies the link for less time, and the file download gains throughput. The lagging-estimate option fits only player X, since Y's bandwidth never drops."
   },
   {
    "id": "m11q29",
    "n": 29,
    "type": "MCQ",
    "section": "Bitrate Adaptation Conclusion",
    "stem": "A buffer-based streaming player downloads video in chunks and plays it from a buffer. The player streams over a link whose available bandwidth stays at 3 Mbps. The video is available at 1, 2 and 4 Mbps, in chunks of 4 seconds. The player chooses the bitrate of each chunk from the video held in its buffer:\n1. Less than 10 seconds: 1 Mbps chunks\n2. From 10 to 20 seconds: 2 Mbps chunks\n3. More than 20 seconds: 4 Mbps chunks\nThe buffer now holds 15 seconds, and the player is requesting 2 Mbps chunks.\nHow does the player behave from now on?",
    "figures": [
     {
      "src": "img/1592bd576ef5.jpeg",
      "caption": "Bitrate rule of the buffer-based player"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "It switches between 2 and 4 Mbps chunks, and it requests no 1 Mbps chunks."
     },
     {
      "key": "B",
      "text": "It cycles through 1, 2 and 4 Mbps, and drops to 1 Mbps whenever its buffer drains."
     },
     {
      "key": "C",
      "text": "It settles at 2 Mbps, and its buffer stays between 10 and 20 seconds."
     },
     {
      "key": "D",
      "text": "It settles at 4 Mbps, and its buffer stays above 20 seconds of video."
     }
    ],
    "answer": "A",
    "why": "At 2 Mbps, the buffer fills at 3 / 2 = 1.5 s of video per second. It drains at 1 s per second, a net gain of 1.5 minus 1 = 0.5 s per second. The buffer grows from 15 s past 20 s, so the player switches to 4 Mbps. At 4 Mbps, it fills at 3 / 4 = 0.75 s per second. That is a net loss of 1 minus 0.75 = 0.25 s per second. The buffer falls back below 20 s, and the player returns to 2 Mbps. Neither bitrate matches the 3 Mbps link, so the player oscillates, and the buffer stays far above 10 s."
   }
  ]
 },
 {
  "n": 12,
  "label": "12",
  "title": "Applications (CDNs and Overlay Networks)",
  "questions": [
   {
    "id": "m12q1",
    "n": 1,
    "type": "MCQ",
    "section": "Content Delivery Challenges",
    "stem": "One challenge of content delivery on the Internet is congestion in the middle mile. The middle mile is the set of peering points where networks meet.\nWhy does the middle mile stay congested?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Tier-1 ISPs throttle peering points on purpose to push content providers onto paid transit."
     },
     {
      "key": "B",
      "text": "Peering links use older physical media than access links, so they run at lower rates."
     },
     {
      "key": "C",
      "text": "Peering points earn no revenue, so networks invest in their first and last miles instead."
     },
     {
      "key": "D",
      "text": "Each network pays the other per byte at a peering point, so both keep the link small."
     }
    ],
    "answer": "C",
    "why": "Peering points earn no revenue, so networks invest in the first and last miles and peering capacity lags demand."
   },
   {
    "id": "m12q2",
    "n": 2,
    "type": "TF",
    "section": "Content Delivery Challenges",
    "stem": "User A downloads a large file from a server over a path with an RTT of 80 ms. User A's access link runs at 100 Mbps, and the download runs at about 0.5 Mbps. User B downloads the same file from a Content Distribution Network (CDN) cluster over a path with an RTT of 2 ms. User B's access link runs at 10 Mbps. Both downloads use the same TCP settings, and neither path is congested. User A's access link is then upgraded to 1 Gbps. Assume that only the TCP window and the access links limit either download.\nAfter the upgrade, user A's download runs faster than user B's download.",
    "figures": [
     {
      "src": "img/537aef1bbb11.jpeg",
      "caption": "Two users downloading the same file over two paths"
     }
    ],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "With no other limit, user A's 0.5 Mbps is set by the TCP window over 80 ms, so the upgrade leaves it there. Over 2 ms, the same window allows 20 Mbps, so user B gets 10 Mbps."
   },
   {
    "id": "m12q3",
    "n": 3,
    "type": "MCQ",
    "section": "CDNs and the Internet Ecosystem",
    "stem": "The Internet's topology has become flatter as Content Distribution Networks (CDNs) have grown.\nHow has CDN deployment contributed to this flattening?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "CDNs merge small access ISPs into larger ones, which removes the lower tiers of the hierarchy."
     },
     {
      "key": "B",
      "text": "CDNs route their traffic through a single tier-1 ISP, which makes the other tiers unneeded."
     },
     {
      "key": "C",
      "text": "CDNs replace BGP with their own routing protocol, which removes the tier-1 backbone."
     },
     {
      "key": "D",
      "text": "CDN servers sit at Internet exchange points and in access ISPs, so more traffic stays local."
     }
    ],
    "answer": "D",
    "why": "CDN servers at Internet exchange points and inside access ISPs keep traffic local, away from tier-1 networks."
   },
   {
    "id": "m12q4",
    "n": 4,
    "type": "MCQ",
    "section": "CDNs Server Placement Approaches",
    "stem": "A new Content Distribution Network (CDN) must serve users across a country with hundreds of access ISPs. Its operations team is small, so it wants to run as few sites as possible. It accepts higher delay for its users in return. Its clusters can sit inside access ISPs or at Internet Exchange Points (IXPs).\nWhich placement approach fits these goals, and what does it give up?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Enter deep: many small clusters in access ISPs, giving up the throughput of larger clusters."
     },
     {
      "key": "B",
      "text": "Bring home: a few large clusters in access ISPs, giving up the reach of clusters at IXPs."
     },
     {
      "key": "C",
      "text": "Bring home: a few large clusters at IXPs, giving up the lower delay of clusters near users."
     },
     {
      "key": "D",
      "text": "Enter deep: a few large clusters at IXPs, giving up the simpler operation of fewer sites."
     }
    ],
    "answer": "C",
    "why": "Bring home uses a few large clusters at IXPs, which is simpler to run but farther from users. Enter deep places clusters inside access ISPs."
   },
   {
    "id": "m12q5",
    "n": 5,
    "type": "TF",
    "section": "CDNs Server Placement Approaches",
    "stem": "Google's Content Distribution Network (CDN) has three tiers. It runs a small number of very large data centers. It runs a set of mid-sized clusters at Internet Exchange Points (IXPs). It also runs many hundreds of small clusters inside access ISPs.\nThis deployment uses only the \"bring home\" approach.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "Clusters inside access ISPs are enter deep, and clusters at IXPs are bring home, so Google combines both."
   },
   {
    "id": "m12q6",
    "n": 6,
    "type": "TF",
    "section": "How a CDN Operates",
    "stem": "A Content Distribution Network (CDN) delivers the content of a content provider. It steers users to edge servers with DNS.\nEach time the CDN picks a different edge server for a user, the content provider must update the links in its web pages.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "The CDN steers users by choosing each DNS answer, so the provider's links never change."
   },
   {
    "id": "m12q7",
    "n": 7,
    "type": "MCQ",
    "section": "CDN Server Selection",
    "stem": "A Content Distribution Network (CDN) chooses a server for each request in two steps:\n1. Cluster selection: it picks a cluster near the user, based on network conditions.\n2. Server selection: within that cluster, it picks a server by consistent hashing of the video.\nThe CDN switches to a one-step design. It skips cluster selection and maps each video, by consistent hashing, to one server among all of its servers worldwide.\nWhat is the main effect of the one-step design?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Each video is fetched from the origin once per cluster, and users reach a nearby cluster as before."
     },
     {
      "key": "B",
      "text": "Users reach the nearest server, and each video is fetched from the origin only once in all."
     },
     {
      "key": "C",
      "text": "Users still reach a nearby server, since consistent hashing places each video near its viewers."
     },
     {
      "key": "D",
      "text": "Each video is fetched from the origin only once, but many of its users reach a distant server."
     }
    ],
    "answer": "D",
    "why": "Hashing over all servers ignores network conditions: each video lives on one server, which may be far from many of its users. Cluster selection keeps users close, and hashing then picks the server within the cluster."
   },
   {
    "id": "m12q8",
    "n": 8,
    "type": "MCQ",
    "section": "CDN Server Selection",
    "stem": "A Content Distribution Network (CDN) with two clusters, K and J, serves users in two regions, R1 and R2. Its mapping system works similarly to Akamai's. A top-level map assigns each region to a cluster, and a low-level map assigns each user to a server inside that cluster. The CDN recomputes its top-level map about once a minute.\nBefore 14:00, the top-level map assigns both regions to cluster K, which has the lowest latency to each of them. At 14:00, packet loss on the paths from R1 to K increases sharply and stays high. The paths from R2 to K are not affected by the loss. Every server in cluster K stays healthy and has spare capacity. Cluster J's paths to both regions are not affected either, and J has spare capacity.\nHow does the mapping system respond over the next few minutes?",
    "figures": [
     {
      "src": "img/b45ba68a0b85.jpeg",
      "caption": "Two user regions and two CDN clusters"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "The top-level map moves both R1 and R2 from cluster K to cluster J."
     },
     {
      "key": "B",
      "text": "The low-level map moves R1's users to other servers inside cluster K."
     },
     {
      "key": "C",
      "text": "The top-level map moves R1 to cluster J and keeps R2 on cluster K."
     },
     {
      "key": "D",
      "text": "The top-level map keeps R1 and R2 on cluster K until K's servers fail."
     }
    ],
    "answer": "C",
    "why": "The top-level map uses real-time loss per region, so within about a minute it moves R1 to J and leaves R2 on K."
   },
   {
    "id": "m12q9",
    "n": 9,
    "type": "MCQ",
    "section": "Cluster Selection Strategies",
    "stem": "A user at Georgia Tech in Atlanta requests a video. The Content Distribution Network (CDN) that serves the video has a cluster of servers at each of three sites: Charlotte, Boston and Los Angeles. Charlotte is much closer to Atlanta than Boston is. Measurements show a lower RTT from Atlanta to Boston than from Atlanta to Charlotte. No link on either path is congested. Neither the Boston cluster nor the Charlotte cluster is heavily loaded.\nWhy is the RTT lower to the Boston cluster, even though Boston is farther from Atlanta?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The user's local DNS server is in Boston, so packets start closer to that cluster."
     },
     {
      "key": "B",
      "text": "BGP chose a network route to Charlotte that is longer than the route to Boston."
     },
     {
      "key": "C",
      "text": "The Boston cluster has more servers, so it answers each packet sooner."
     },
     {
      "key": "D",
      "text": "TCP slow start runs longer on the path to Charlotte than on the path to Boston."
     }
    ],
    "answer": "B",
    "why": "BGP picks paths by AS hops and policy, not distance, so the route to the nearer city can be longer."
   },
   {
    "id": "m12q10",
    "n": 10,
    "type": "MCQ",
    "section": "Cluster Selection Strategies",
    "stem": "A Content Distribution Network (CDN) steers users through DNS. Its name server picks the cluster nearest, in network terms, to the source address of each DNS query.\nWhy can the chosen cluster be far from the user?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The query comes from a root DNS server, which is far from most users."
     },
     {
      "key": "B",
      "text": "The query comes from the user's local DNS server, not from the user's own host."
     },
     {
      "key": "C",
      "text": "The query comes from the content provider's authoritative server at the origin."
     },
     {
      "key": "D",
      "text": "The query comes from the edge server the user reached last, which forwards it."
     }
    ],
    "answer": "B",
    "why": "The CDN sees the local DNS server, not the user, so a distant resolver yields a distant cluster."
   },
   {
    "id": "m12q11",
    "n": 11,
    "type": "MCQ",
    "section": "Cluster Selection Strategies",
    "stem": "Assume a Content Distribution Network (CDN) that selects clusters by active measurement. In active measurement, a system sends its own probe packets to measure a path, instead of observing existing traffic. Here, each local DNS server would ping every candidate cluster to measure the round-trip time (RTT) to it. The CDN would then pick the cluster with the lowest RTT.\nWhy do CDNs avoid this active measurement in practice?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Each ping would pass through the root DNS servers and overload them with probe traffic."
     },
     {
      "key": "B",
      "text": "RTTs to different clusters differ too little for pings to tell the clusters apart."
     },
     {
      "key": "C",
      "text": "Ping replies carry no timing data, so the local DNS server could not compute an RTT."
     },
     {
      "key": "D",
      "text": "Most local DNS servers are not built to probe clusters, and probing adds heavy traffic."
     }
    ],
    "answer": "D",
    "why": "Most local DNS servers are not built to probe, and probing every cluster adds heavy traffic."
   },
   {
    "id": "m12q12",
    "n": 12,
    "type": "MCQ",
    "section": "Cluster Selection Strategies",
    "stem": "Consider a Content Distribution Network (CDN) that chooses clusters from passive measurements. In passive measurement, the CDN sends no probes. Its name server records how well the sessions it already carries perform. It keeps these measurements per subnet, because clients in one subnet usually share similar paths to a cluster.\nFor a year, the CDN has sent every client from subnet S to cluster Y, where sessions perform well. It has sent no client from subnet S to cluster X or cluster Z. Today the path from subnet S to cluster Y becomes congested. The CDN wants to move the clients of subnet S to another cluster. To do so, it needs data on how sessions from S perform on cluster X and on cluster Z.\nWhich earlier practice would have given the CDN that data?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Recording the distance from S to X and to Z, and sending S to the closer one."
     },
     {
      "key": "B",
      "text": "Recording the sessions of other subnets on X and on Z, and applying those results to S."
     },
     {
      "key": "C",
      "text": "Tracking the server load of X and of Z all year, and sending S to the less loaded one."
     },
     {
      "key": "D",
      "text": "Sending a few clients from S to X and to Z all year, although Y served them better."
     }
    ],
    "answer": "D",
    "why": "Passive measurement learns only from sessions it carries, so a CDN must send a few clients to other clusters on purpose."
   },
   {
    "id": "m12q13",
    "n": 13,
    "type": "TF",
    "section": "Cluster Selection Strategies",
    "stem": "Assume a video Content Distribution Network (CDN) that chooses clusters with a split control plane. The CDN's global layer builds a model of video quality from the measurements of all clients. The CDN's per-client layer makes the decision for each client request.\nAt 20:00:00, the global layer rebuilds its model. In this model, cluster X is the best cluster for subnet S.\nAt 20:00:10, the path from subnet S to cluster X becomes congested.\nAt 20:00:40, a new client in subnet S requests a video. This client has no earlier sessions with the CDN. The CDN makes no random cluster choice for this client.\nAt 20:01:00, the global layer rebuilds its model again. This rebuild is the first to include measurements that show the congestion.\nThe per-client layer sends this client to cluster X.",
    "figures": [
     {
      "src": "img/3ddb4ba67e6e.jpeg",
      "caption": "Timeline of events for subnet S between two model rebuilds"
     }
    ],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "The latest model, from 20:00:00, predates the congestion and still rates X best for subnet S."
   },
   {
    "id": "m12q14",
    "n": 14,
    "type": "MCQ",
    "section": "Policy for Server Selection",
    "stem": "Consider one Content Distribution Network (CDN) with three clusters, an origin server that holds the original content, and a client. The clusters place content by pull: a server fetches content only when a client requests it. A request for a video reaches a server in one cluster, and that server does not store the video. That server fetches the video from the origin and serves it to the client.\nWhat does the server then do with the video?",
    "figures": [
     {
      "src": "img/9f7e7d6143d5.jpeg",
      "caption": "A client, one CDN's three clusters and an origin server"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "It stores a copy, so later requests that reach it need no fetch from the origin."
     },
     {
      "key": "B",
      "text": "It pushes the video to the other two clusters, so later requests there need no fetch."
     },
     {
      "key": "C",
      "text": "It copies the video to the other servers in the cluster, so each of them can serve it."
     },
     {
      "key": "D",
      "text": "It stores the copy on the least-loaded server in the cluster, so later requests go there."
     }
    ],
    "answer": "A",
    "why": "Under pull, the server caches what it fetches, so later requests to it skip the origin."
   },
   {
    "id": "m12q15",
    "n": 15,
    "type": "TF",
    "section": "Policy for Server Selection",
    "stem": "A Content Distribution Network (CDN) cluster maps each video to one of its servers by consistent hashing. The cluster places content by pull: a server fetches a video from the origin server only when a client requests it. No server joins or leaves the cluster, no server is overloaded, and a cached video stays on its server for at least an hour.\nAt 09:00, client 1 requests video V, which no server in the cluster stores. The server that hashing chooses for V fetches V from the origin and serves client 1.\nAt 09:05, client 2 requests video V, and the request reaches the same cluster.\nThe cluster serves client 2 from a cached copy of V, with no fetch from the origin.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "Hashing sends every request for V to the same server, which cached V at 09:00, so the cluster fetches V only once."
   },
   {
    "id": "m12q16",
    "n": 16,
    "type": "TF",
    "section": "Policy for Server Selection",
    "stem": "A video provider streams its shows from cache locations. Each cache location is a group of servers near its viewers. A location can get a video in one of two ways:\nBy push: the provider copies the video to the location before viewers ask for it.\nBy pull: the location fetches the video from the provider's origin server the first time a viewer asks for it. Inside each location, content-based hashing maps every request for a given video to the same server.\nThe provider has 100 cache locations, and each location has 20 servers. A new episode of 2 GB is released at 20:00, the start of the provider's busiest hour. The provider forecasts that viewers near 60 of its cache locations will watch the episode.\n1. The night before the release, the provider pushes the episode to those 60 locations. In each one, the episode is stored on the server that content-based hashing chooses for it.\n2. The other 40 locations get the episode by pull.\n3. Viewers near all 100 locations request the episode between 20:00 and 20:30.\nNo server is overloaded, and no request is redirected to another server. Assume that no server deletes its copy of the episode before 21:00.\nBetween 20:00 and 21:00, the origin sends 80 GB of this episode to the cache locations.",
    "figures": [
     {
      "src": "img/34ddc9dd8b3f.jpeg",
      "caption": "An origin and 100 cache locations on release night"
     }
    ],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "Each of the 40 pull locations fetches one 2 GB copy, 80 GB in all, and no copy is deleted before 21:00. Push locations were filled the night before."
   },
   {
    "id": "m12q17",
    "n": 17,
    "type": "MCQ",
    "section": "Consistent Hashing",
    "stem": "Consider one cluster of a Content Distribution Network (CDN). The cluster has 10 servers, numbered 0 to 9. It maps each object to the server numbered hash(object) mod 10. The objects' hash values are evenly distributed. Server 7 fails. Servers 8 and 9 are renumbered 7 and 8. The cluster then maps each object to the server numbered hash(object) mod 9.\nAbout what percentage of all objects move to a different physical server?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "About 10 percent, the objects that were on server 7 before it failed."
     },
     {
      "key": "B",
      "text": "About 30 percent, the objects on server 7 and on the renumbered servers 8 and 9."
     },
     {
      "key": "C",
      "text": "About 90 percent, including most objects on servers that are still running."
     },
     {
      "key": "D",
      "text": "About 100 percent, since the cluster computes a new server number for each object."
     }
    ],
    "answer": "C",
    "why": "Only hash values 0 to 6, 88 and 89 keep their physical server: 9 of every 90, so about 90 percent move."
   },
   {
    "id": "m12q18",
    "n": 18,
    "type": "MCQ",
    "section": "Consistent Hashing",
    "stem": "Consider a consistent hashing ring whose IDs increase clockwise. Servers sit at positions 1, 21, 41 and 61. Objects sit at positions 3, 17, 28, 49 and 68. The server at position 21 fails and leaves the ring.\nWhich objects change servers?",
    "figures": [
     {
      "src": "img/ef59296f6f93.jpeg",
      "caption": "Servers and objects on one consistent hashing ring"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "Objects 3 and 17, which both move to the server at position 1."
     },
     {
      "key": "B",
      "text": "Objects 3, 17 and 28, which each shift one server clockwise."
     },
     {
      "key": "C",
      "text": "Objects 3 and 17, which both move to the server at position 41."
     },
     {
      "key": "D",
      "text": "All five objects, since there are now three servers, not four."
     }
    ],
    "answer": "C",
    "why": "Only the failed server's objects move. Objects 3 and 17 go to the next server clockwise, at 41."
   },
   {
    "id": "m12q19",
    "n": 19,
    "type": "MCQ",
    "section": "Consistent Hashing",
    "stem": "Consider a Content Distribution Network (CDN) cluster that assigns content objects to servers with consistent hashing. The ring's IDs run from 0 to 99 and increase clockwise. Servers sit at positions 10, 30, 50, 70 and 90. Objects sit at positions 22, 38, 44, 57 and 95. First, the server at position 50 fails and leaves the ring. Then a new server joins the ring at position 40.\nAfter both changes, which servers serve objects 38 and 44?",
    "figures": [
     {
      "src": "img/ce9af76cac36.jpeg",
      "caption": "Consistent hashing ring with server and object positions"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "Object 38 is on the server at 40, and object 44 is on the server at 40."
     },
     {
      "key": "B",
      "text": "Object 38 is on the server at 40, and object 44 is on the server at 70."
     },
     {
      "key": "C",
      "text": "Object 38 is on the server at 70, and object 44 is on the server at 70."
     },
     {
      "key": "D",
      "text": "Object 38 is on the server at 30, and object 44 is on the server at 40."
     }
    ],
    "answer": "B",
    "why": "After 50 leaves, both objects go to 70. The new server at 40 then takes object 38, and object 44 stays on 70."
   },
   {
    "id": "m12q20",
    "n": 20,
    "type": "MCQ",
    "section": "Server Selection Strategies: The DNS Protocol",
    "stem": "Consider a host, its local DNS server dns.poly.edu, a root server, a .edu TLD server and the authoritative server dns.umass.edu. Hosts send recursive queries to dns.poly.edu, and dns.poly.edu sends iterative queries to the other servers. At the start, every DNS cache is empty.\n1. The host asks dns.poly.edu for the address of gaia.cs.umass.edu.\n2. A minute later, another host on the same campus asks dns.poly.edu for the address of www.gatech.edu. No cached record has expired.\nWhich server does dns.poly.edu query first for www.gatech.edu?",
    "figures": [
     {
      "src": "img/6bb12ffa03dc.jpeg",
      "caption": "DNS servers taking part in the lookup of gaia.cs.umass.edu"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "A root server, since each lookup for a new domain starts again at the root."
     },
     {
      "key": "B",
      "text": "The .edu TLD server, whose address it cached during the first lookup."
     },
     {
      "key": "C",
      "text": "The server dns.umass.edu, the last authoritative server it asked for a .edu name."
     },
     {
      "key": "D",
      "text": "The authoritative server for gatech.edu, which it can reach without a referral."
     }
    ],
    "answer": "B",
    "why": "The first lookup cached the .edu TLD server's address, so the next .edu lookup skips the root."
   },
   {
    "id": "m12q21",
    "n": 21,
    "type": "MCQ",
    "section": "More on DNS: Making Responses Faster with Caching",
    "stem": "A content provider, ExampleMovies, pays a Content Distribution Network (CDN), ExampleCDN, to distribute its videos. Consider a local DNS server, a root server, a .com TLD server, the examplemovies.com authoritative server and the ExampleCDN name server.\nAt 10:00:00, the local DNS server resolves video.examplemovies.com for a user, starting with an empty cache. It caches every record it receives. The records have these TTLs:\n1. NS and A records that locate the .com TLD server, the examplemovies.com authoritative server and the ExampleCDN name server: 2 days each.\n2. CNAME record mapping video.examplemovies.com to a1130.examplecdn.com: 5 minutes.\n3. A record mapping a1130.examplecdn.com to an edge server: 20 seconds.\nAt 10:10:00, a second user of the same local DNS server asks for video.examplemovies.com.\nWhich servers does the local DNS server query for the second user?",
    "figures": [
     {
      "src": "img/f8f63afdd8cd.jpeg",
      "caption": "A local DNS server's cache after one lookup through a CDN"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "The ExampleCDN name server alone, for the address of a1130.examplecdn.com."
     },
     {
      "key": "B",
      "text": "The examplemovies.com authoritative server alone, for the CNAME record."
     },
     {
      "key": "C",
      "text": "No server, since its cache contains the CNAME and A records it received at 10:00:00."
     },
     {
      "key": "D",
      "text": "The examplemovies.com authoritative server, then the ExampleCDN name server."
     }
    ],
    "answer": "D",
    "why": "The NS records are still cached, so the root and TLD are skipped. The CNAME expired at 10:05 and the A record at 10:00:20, so both remaining servers are asked again."
   },
   {
    "id": "m12q22",
    "n": 22,
    "type": "TF",
    "section": "More on DNS: Making Responses Faster with Caching",
    "stem": "A Content Distribution Network (CDN) steers users through DNS. Its edge servers sit in two clusters, A and B. Its A records that name edge servers carry a TTL of 20 seconds. Cluster A fails, and the CDN's name server starts naming servers in cluster B instead. The users' local DNS servers respect TTLs.\nWithin about 20 seconds, the local DNS servers stop handing out addresses in cluster A.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "Cached A records expire within 20 seconds, after which the local DNS servers fetch a cluster B address."
   },
   {
    "id": "m12q23",
    "n": 23,
    "type": "MCQ",
    "section": "More on DNS: Resource Records and Messages",
    "stem": "A content provider, ExampleMovies, pays a Content Distribution Network (CDN), ExampleCDN, to deliver its videos. DNS hands each viewer's request to the CDN in three steps:\n1. The viewer's local DNS server asks the examplemovies.com authoritative server for video.examplemovies.com.\n2. That server answers with a CNAME record naming a1130.examplecdn.com, a host in ExampleCDN's domain.\n3. The local DNS server then asks ExampleCDN's name server, which answers with an A record naming one of its edge servers.\nA local DNS server caches each record it receives until the record's TTL runs out. The TTLs are:\nCNAME record for video.examplemovies.com: 1 hour\nNS record for examplecdn.com: 2 days\nA records naming ExampleCDN's edge servers: 20 seconds\nAt 12:00, ExampleMovies moves to a second CDN. It changes its CNAME record to name a host in the second CDN's domain. From 12:00 on, users of local DNS server L1 reach the second CDN's servers. Users of local DNS server L2 keep reaching ExampleCDN's servers until 12:40.\nWhy do users of L2 keep reaching ExampleCDN's servers until 12:40?",
    "figures": [
     {
      "src": "img/cc6e59a9b635.jpeg",
      "caption": "Two local DNS servers and a CDN switch at 12:00"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "L2 cached the old CNAME record at 11:40 and answers from that copy until it expires."
     },
     {
      "key": "B",
      "text": "L2 cached an ExampleCDN edge server address at 11:40 and uses it until 12:40."
     },
     {
      "key": "C",
      "text": "L2 cached the NS record for examplecdn.com and keeps asking ExampleCDN until it expires."
     },
     {
      "key": "D",
      "text": "The examplemovies.com server withholds the new CNAME record from L2 until the old TTL ends."
     }
    ],
    "answer": "A",
    "why": "L2 answers from its cached CNAME until the 1-hour TTL ends at 12:40."
   },
   {
    "id": "m12q24",
    "n": 24,
    "type": "MCQ",
    "section": "Server Selection Strategies: IP Anycast",
    "stem": "Two Content Distribution Network (CDN) clusters, C1 and C2, share one anycast IP address. Each cluster advertises that address in BGP.\nA client sits in AS1. AS1 reaches C1 over a direct link, a path of one AS hop. AS1 reaches C2 through transit network T2, a path of two AS hops. AS1 has no other path to C1.\nThe link between AS1 and C1 then fails.\nAfter the BGP routers have updated their routes, where do the client's packets to the anycast address go?",
    "figures": [
     {
      "src": "img/c1d62416a7c4.jpeg",
      "caption": "IP anycast: one address advertised by two clusters"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "To C2 through T2, since that path is now the shortest route to the address."
     },
     {
      "key": "B",
      "text": "Nowhere, since the client stays tied to C1, the cluster its packets reached first."
     },
     {
      "key": "C",
      "text": "Nowhere, since the address belongs to C1 and AS1 has lost its link to C1."
     },
     {
      "key": "D",
      "text": "To C2, but only after the CDN's name server sends the client C2's own address."
     }
    ],
    "answer": "A",
    "why": "Both clusters advertise the address, so after the failure BGP's shortest path is via T2 to C2."
   },
   {
    "id": "m12q25",
    "n": 25,
    "type": "MCQ",
    "section": "Server Selection Strategies: IP Anycast",
    "stem": "A Content Distribution Network (CDN) steers users with IP anycast. Clusters C1 and C2 share one anycast address. A client's packets to that address reach cluster C1. The path from the client to C1 becomes congested. Cluster C2 has spare capacity on an uncongested path.\nWhy does the client keep reaching C1?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Routers choose the path with the highest link capacity, and that path leads to C1."
     },
     {
      "key": "B",
      "text": "BGP chooses paths based on AS hop count and policy and has no view of congestion or load."
     },
     {
      "key": "C",
      "text": "The client's local DNS server has cached C1's address until the TTL expires."
     },
     {
      "key": "D",
      "text": "Routers pick one advertised path at random for each client and keep it fixed."
     }
    ],
    "answer": "B",
    "why": "BGP chooses by AS hops and policy, with no view of congestion or load."
   },
   {
    "id": "m12q26",
    "n": 26,
    "type": "TF",
    "section": "Server Selection Strategies: IP Anycast",
    "stem": "A Content Distribution Network (CDN) serves video downloads over TCP and steers clients to its clusters with IP anycast. A client starts a 20-minute download from cluster C1.\nTen minutes into the download, BGP routes change, and the client's later packets to the anycast address reach cluster C2.\nThe download continues on cluster C2 without a break.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "C2 has no state for the client's TCP connection, so the route change breaks the download."
   },
   {
    "id": "m12q27",
    "n": 27,
    "type": "TF",
    "section": "Server Selection Strategies: IP Anycast",
    "stem": "A DNS provider runs its name servers at several sites, which share one IP anycast address. Every site maintains the same DNS records. Each query is a single UDP request and reply. Between two queries from the same local DNS server, BGP routes change, and the second query reaches a different site.\nBoth queries receive complete answers, even though they reach different sites.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "True",
    "why": "Each query is a complete, stateless exchange, and every site maintains the same records."
   },
   {
    "id": "m12q28",
    "n": 28,
    "type": "MCQ",
    "section": "Server Selection Strategies: HTTP Redirection",
    "stem": "A Content Distribution Network (CDN) server that receives a GET request can send the client to another server with an HTTP 302 response.\nWhat is the main cost of HTTP redirection compared with DNS-based selection?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "The server asks a central controller for a target, which adds load on the controller."
     },
     {
      "key": "B",
      "text": "The first server hands its TCP connection to the second, which stalls the transfer."
     },
     {
      "key": "C",
      "text": "The client sends at least one extra HTTP request, costing a round trip or more."
     },
     {
      "key": "D",
      "text": "The first server sends the whole object before the client can move to the second."
     }
    ],
    "answer": "C",
    "why": "A redirect costs at least one more HTTP request, worth a round trip or more."
   },
   {
    "id": "m12q29",
    "n": 29,
    "type": "TF",
    "section": "Server Selection Strategies: HTTP Redirection",
    "stem": "A Content Distribution Network (CDN) steers users through DNS and sets very short TTLs on its answers. With HTTP redirection, by contrast, a server that receives a client's request can send the client to another server. With these short TTLs, DNS steering reacts to the load on a server as quickly as HTTP redirection does.",
    "figures": [],
    "options": [
     {
      "key": "True",
      "text": "True"
     },
     {
      "key": "False",
      "text": "False"
     }
    ],
    "answer": "False",
    "why": "DNS decides before the client connects. HTTP redirection decides at the server, with its current load."
   },
   {
    "id": "m12q30",
    "n": 30,
    "type": "MCQ",
    "section": "Server Selection Strategies: HTTP Redirection",
    "stem": "Assume a video Content Distribution Network (CDN) that maps requests to servers by consistent hashing inside each cache location. It relieves hot-spots as YouTube does.\nA video suddenly becomes popular in one region, and every request for it reaches server S1 in the local cache location:\nS1 receives 1,000 requests per second for the video and serves 400 of them itself.\nThe other servers in S1's cache location have spare capacity for 250 requests per second in total.\nA bigger, more central cache location has spare capacity for all of S1's excess requests.\nS1 decides separately where to redirect each request it cannot serve. A server accepts a redirected request whenever it has spare capacity.\nHow many requests per second does S1 redirect to the central cache location?",
    "figures": [
     {
      "src": "img/1a996d856329.jpeg",
      "caption": "Server S1, its cache location and a central cache location"
     }
    ],
    "options": [
     {
      "key": "A",
      "text": "600, the whole excess, since hot-spots are sent to the central cache location."
     },
     {
      "key": "B",
      "text": "350, the part of the excess that the other local servers cannot take."
     },
     {
      "key": "C",
      "text": "750, the requests beyond the 250 that the local servers can take."
     },
     {
      "key": "D",
      "text": "0, since S1 redirects its excess within its own cache location."
     }
    ],
    "answer": "B",
    "why": "S1 redirects within its own location first. The other local servers take 250 of the 600 excess, leaving 350 for the central location."
   },
   {
    "id": "m12q31",
    "n": 31,
    "type": "MCQ",
    "section": "Server Selection Strategies: HTTP Redirection",
    "stem": "A Content Distribution Network (CDN) cluster uses consistent hashing to decide which of its servers serves each video. Each video has its own hostname, such as v123.cdn.example.\nBefore: a client's request can reach any server. A server that is not the one consistent hashing chooses sends the client an HTTP 302 response that names the chosen server.\nAfter: the CDN's name server answers each lookup for a video's hostname with the address of the server that consistent hashing chooses.\nWhich statement describes the policy and the protocol, before and after the change?",
    "figures": [],
    "options": [
     {
      "key": "A",
      "text": "Consistent hashing remains the policy; the protocol becomes DNS, and each video still maps to the same server."
     },
     {
      "key": "B",
      "text": "HTTP redirection was the policy, and DNS becomes the new one; consistent hashing is the protocol throughout."
     },
     {
      "key": "C",
      "text": "Consistent hashing remains the policy; the protocol becomes DNS, and each server now decides using its own load."
     },
     {
      "key": "D",
      "text": "Consistent hashing becomes a protocol, since DNS now carries its answer; the CDN has no separate policy."
     }
    ],
    "answer": "A",
    "why": "Consistent hashing decides which server serves each video, so it is the policy and does not change. DNS and HTTP redirection only carry that decision to the client."
   }
  ]
 }
];
