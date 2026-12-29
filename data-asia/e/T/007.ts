import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "ベイリーフ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "チコリータ" },

	attacks: [
		{
			name: { ja: "ミラクルパウダー" },
			cost: ["Grass"],
		},
		{
			name: { ja: "ダブルはっぱカッター" },
			damage: "40×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、「おもて」の数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613954,
				cardmarket: 571137,
			},
		},
	],
	rarity: "Promo",
	dexId: [153],
}

export default card
