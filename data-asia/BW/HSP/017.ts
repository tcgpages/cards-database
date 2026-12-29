import { Card } from "../../../interfaces"
import Set from "../HSP"

const card: Card = {
	set: Set,
	name: { ja: "ゼブライカ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "気性が 激しく 怒ると たてがみから 四方八方に 電撃を 撃ちまくるので 危険。" },
	stage: "Stage1",
	evolveFrom: { ja: "シママ" },

	attacks: [
		{
			name: { ja: "ふみつけ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "ワイルドボルト" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 875511 },
		},
	],
	rarity: "None",
	dexId: [523],
}

export default card
