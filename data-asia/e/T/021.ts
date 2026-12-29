import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "バンギラスex" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 150,
	types: ["Darkness"],
	stage: "Stage2",
	evolveFrom: { ja: "サナギラス" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "デスクラッシュ" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }, { type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613966,
				cardmarket: 571151,
			},
		},
	],
	rarity: "Promo",
	dexId: [248],
}

export default card
