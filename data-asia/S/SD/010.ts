import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "子どもだが ６本の しっぽが 美しい。 成長すると さらに しっぽが 増える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "こがす" },
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481719,
				tcgplayer: 594917,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [37],
}

export default card
