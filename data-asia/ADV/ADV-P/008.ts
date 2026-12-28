import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ジュプトル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "キモリ" },

	attacks: [
		{
			name: { ja: "どくをはく" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
		{
			name: { ja: "スピードスター" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613608,
				cardmarket: 570995,
			},
		},
	],
	rarity: "Promo",
	dexId: [253],
}

export default card
