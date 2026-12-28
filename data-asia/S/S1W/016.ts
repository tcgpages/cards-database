import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "マンタイン" },
	illustrator: "Jumpei Akasaka",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "泳いで スピードが のってくると 波の上に 飛びだし そのまま １００メートルも 滑空 する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずため" },
			cost: ["Water"],
			effect: { ja: "自分の山札から水エネルギーを3枚まで選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "スプラッシュ" },
			damage: 60,
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568529 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [226],
}

export default card
