import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "バチュル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "体の 大きな ポケモンに 取り付いて 静電気を 吸い取り 蓄電袋に 電気を ためる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しびればり" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569877 },
		},
	],
	rarity: "None",
	dexId: [595],
}

export default card
