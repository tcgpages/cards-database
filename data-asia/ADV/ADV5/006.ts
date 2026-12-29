import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "カイロス" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ソニックブーム" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このワザは、相手の弱点・抵抗力に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 783914,
				tcgplayer: 612506,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 783914 },
		},
	],
	rarity: "Holo Rare",
	dexId: [127],
}

export default card
