import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "キノココ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "頭の てっぺんから 毒胞子を 噴き出す。 胞子を 吸いこむと 体の 節々が 痛くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "キノコのほうし" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563841,
				tcgplayer: 603703,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563841,
				tcgplayer: 603703,
			},
		},
	],
	rarity: "Common",
	dexId: [285],
}

export default card
