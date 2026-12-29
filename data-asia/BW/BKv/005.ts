import { Card } from "../../../interfaces"
import Set from "../BKv"

const card: Card = {
	set: Set,
	name: { ja: "ヒヒダルマ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "体内で １４００度の 炎を 燃やすことで ダンプカーを パンチで 破壊するほどの パワーを 作る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダルマッカ" },

	attacks: [
		{
			name: { ja: "いわくだき" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "ほのおのパンチ" },
			damage: 70,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605029,
				cardmarket: 569806,
			},
		},
	],
	rarity: "None",
	dexId: [555],
}

export default card
