import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ドーミラー" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "古い お墓から ドーミラーに そっくりな 道具が 掘り出されたが 関係は わかっていない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "てっぺき" },
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602146,
				cardmarket: 553923,
			},
		},
	],
	rarity: "Promo",
	dexId: [436],
}

export default card
