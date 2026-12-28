import { Card } from "../../../interfaces"
import Set from "../HSP"

const card: Card = {
	set: Set,
	name: { ja: "エンブオー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],

	description: { ja: "アゴの 炎で こぶしを 燃やして 炎の パンチを 繰り出す。 とても 仲間思いの ポケモン。" },
	stage: "Stage2",
	evolveFrom: { ja: "チャオブー" },

	attacks: [
		{
			name: { ja: "ヒートスタンプ" },
			damage: 50,
			cost: ["Fire", "Colorless", "Colorless"],
		},
		{
			name: { ja: "フレアドライブ" },
			damage: 150,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 875502 },
		},
		{ type: "holo" },
	],
	rarity: "None",
	dexId: [500],
}

export default card
