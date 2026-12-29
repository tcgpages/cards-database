import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "キングラー" },
	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "硬い ハサミは １万馬力の パワーを もっているが 大きすぎて 動きが 鈍い。" },
	stage: "Stage1",
	evolveFrom: { ja: "クラブ" },

	attacks: [
		{
			name: { ja: "おもたいハサミ" },
			damage: 40,
			cost: ["Water"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
		{
			name: { ja: "ツメでえぐる" },
			damage: "90+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンにダメカンがのっているなら、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568526 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [99],
}

export default card
