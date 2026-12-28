import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ドサイドン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "岩を 手のひらの 穴に つめて 筋肉の 力で 発射する。 まれに イシツブテを 飛ばす。" },
	stage: "Stage2",
	evolveFrom: { ja: "サイドン" },

	attacks: [
		{
			name: { ja: "がんせきふらし" },
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×20ダメージを、相手のポケモン全員にそれぞれ与える。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ストーンエッジ" },
			damage: "80+",
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563865,
				tcgplayer: 603696,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563865,
				tcgplayer: 603696,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [464],
}

export default card
