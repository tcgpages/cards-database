import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

const card: Card = {
	set: Set,
	name: { ja: "ラッタG" },
	illustrator: "Ryota Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",
	level: 57,

	attacks: [
		{
			name: { ja: "みつける" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュの「トレーナー」または「サポーター」を1枚、相手プレイヤーに見せてから、手札に加える。" },
		},
		{
			name: { ja: "するどいまえば" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676460,
				tcgplayer: 608738,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676460,
				tcgplayer: 608738,
			},
		},
	],
	rarity: "None",
	dexId: [20],
	suffix: "SP",
}

export default card
