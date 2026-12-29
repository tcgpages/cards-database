import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "エレブー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "停電が 起こる 原因に されることが 多いが 実は 会社の ミスの ほうが多い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げんこつ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "エレキスラッグ" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481839,
				tcgplayer: 594936,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [125],
}

export default card
