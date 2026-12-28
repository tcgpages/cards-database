import { Card } from "../../../interfaces"
import Set from "../web1"

const card: Card = {
	set: Set,
	cameoDexIds: [57],
	name: {
		ja: "ポケモン再転送",
	},

	rarity: "Uncommon",
	category: "Trainer",

	variants: [
		{
			type: "normal",
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
	],
	trainerType: "Item",
};

export default card
