import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ベトベター" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "最近は 工場が 流す 廃液が 綺麗で エサが ない。 じき 絶滅すると いわれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふみならす" },
			cost: ["Darkness"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
		{
			name: { ja: "ヘドロのうず" },
			damage: 50,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481994,
				tcgplayer: 594967,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [88],
}

export default card
