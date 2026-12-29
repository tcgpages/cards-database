import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ポンチョを着たイーブイ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "アンバランス かつ 不安定な 遺伝子を 持っており 様々な 進化の 可能性を 秘めている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ミサイルばり？" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598215,
				cardmarket: 469209,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [133],
}

export default card
