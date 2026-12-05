/* ===== EDIT ME: all business details live here ===== */
const CFG = {
  waNumber: "919824865239",          // taken from the studio's own photo watermarks; CONFIRM
  phoneShow: "+91 98248 65239",
  address: "Rajpath Point, 102, 150 Feet Ring Rd, near Kruti Onella, Ambedkar Chowk, Madhav Park, Punit Nagar, Mavdi, Rajkot, Gujarat 360004",
  stats: [ /* add real figures when known, e.g. {n:"10+", l:"years of practice"}, {n:"300+", l:"homes completed"} */ ]
};
const CATS = [["all","All"],["living","Living"],["bedroom","Bedroom"],["kitchen","Kitchen"],["dining","Dining"],["details","Details"]];
const PINS = [
  {x:31,y:65,t:"Sage leather seating",d:"Soft green leather armchairs and sofas set the calm tone of the room."},
  {x:25,y:40,t:"Veneer ceiling band",d:"A warm wood band with concealed lighting hides the AC and frames the room."},
  {x:65,y:49,t:"Gallery wall",d:"Family photographs in matching frames turn a plain wall into a feature."},
  {x:74,y:87,t:"Large-format flooring",d:"Big, veined tiles with fine joints make the space feel wider and brighter."}
];
const GROUPS = [
  {k:"Rooms",d:"Complete design for every room of the home.",s:["Living room design","Bedroom design","Kitchen design","Dining room design","Bathroom design"]},
  {k:"Design & planning",d:"The drawings and details that make a room work.",s:["Interior design","Interior architectural design","Space planning","Room planning","Lighting design","Millwork design","Cabinetry and hardware design","Door design","Window design","Stone, brick and stucco design"]},
  {k:"Selection & styling",d:"We choose, source and style the finishing layers.",s:["Appliance selection","Flooring selection","Home decor selection","Custom art selection","Interior decorating","Home staging","Property staging"]},
  {k:"Finishing",d:"Fresh surfaces and renewed spaces.",s:["Interior painting","Refurbishment"]},
  {k:"Commercial",d:"Workplaces and hospitality that look right and work hard.",s:["Commercial interior design","Office space design","Restaurant design"]},
  {k:"Turnkey",d:"One team from concept to handover.",s:["Turnkey project"]}
];
const SWATCH = [
  {n:"Sage leather",c:"#7FA697",u:"Sofas and headboards"},
  {n:"Warm oak veneer",c:"#C9A271",u:"Frames, niches, ceilings"},
  {n:"Soft grey laminate",c:"#A3ADB3",u:"Wardrobes and panels"},
  {n:"Jute weave",c:"#CDB58F",u:"Wardrobe inserts"},
  {n:"Gloss cream",c:"#EADFC9",u:"Kitchen cabinetry"},
  {n:"Veined stone-look tile",c:"#E8E5DD",u:"Floors across the home"}
];
const IMAGES = [{"id": "living-sage", "cat": "living", "t": "Living room with sage leather seating", "w": 680, "h": 907, "pos": "50% 58%"}, {"id": "living-wall", "cat": "living", "t": "Living room with gallery wall and veneer ceiling", "w": 1360, "h": 826, "pos": "45% 50%"}, {"id": "living-pair", "cat": "living", "t": "Living room, symmetrical seating and cove lighting", "w": 1360, "h": 907, "pos": "50% 55%"}, {"id": "bed-mirror", "cat": "bedroom", "t": "Bedroom with mirror-panelled headboard wall", "w": 1264, "h": 907, "pos": "50% 55%"}, {"id": "bed-tall", "cat": "bedroom", "t": "Bedroom, upholstered headboard and floating side tables", "w": 680, "h": 1020, "pos": "50% 55%"}, {"id": "bed-wardrobe", "cat": "bedroom", "t": "Wardrobe with dressing niche", "w": 680, "h": 1020, "pos": "50% 50%"}, {"id": "bed-close", "cat": "bedroom", "t": "Bedroom, quilted headboard and oak frame", "w": 1360, "h": 753, "pos": "42% 50%"}, {"id": "bed-desk", "cat": "bedroom", "t": "Bedroom with jute-panel wardrobe and study desk", "w": 680, "h": 1020, "pos": "50% 55%"}, {"id": "bed-render", "cat": "bedroom", "t": "Bedroom design render in walnut and teal", "w": 1360, "h": 751, "pos": "62% 50%"}, {"id": "bed-sun", "cat": "bedroom", "t": "Bedroom with sheer curtains and floating bed", "w": 680, "h": 1020, "pos": "50% 58%"}, {"id": "kitchen-l", "cat": "kitchen", "t": "Kitchen in gloss cream with quartz worktop", "w": 1360, "h": 798, "pos": "45% 50%"}, {"id": "kitchen-tall", "cat": "kitchen", "t": "Kitchen, linear lighting and tall refrigerator unit", "w": 680, "h": 1020, "pos": "50% 55%"}, {"id": "dining-wall", "cat": "dining", "t": "Dining area with grey panelled wall", "w": 1360, "h": 726, "pos": "55% 50%"}, {"id": "dining-tall", "cat": "dining", "t": "Dining table with marble top and oak chairs", "w": 680, "h": 1020, "pos": "50% 52%"}, {"id": "detail-mandir", "cat": "details", "t": "Floating mandir in oak with cut-pattern canopy", "w": 680, "h": 897, "pos": "50% 45%"}, {"id": "detail-theatre", "cat": "details", "t": "Home theatre with acoustic arch panels", "w": 1360, "h": 907, "pos": "50% 55%"}, {"id": "detail-study", "cat": "details", "t": "Study nook with warm cork-board backdrop", "w": 680, "h": 1020, "pos": "50% 52%"}];
