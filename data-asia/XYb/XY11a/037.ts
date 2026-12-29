import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ギギアル" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "ちびギアと でかギアに わかれた。 攻撃のため 飛ばした ちびギアが 戻ってこないと 死んでしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ギアル" },

	attacks: [
		{
			name: { ja: "はさむ" },
			damage: 30,
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "みだれかいてん" },
			damage: "30×",
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562655,
				tcgplayer: 603227,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562655 },
		},
	],
	rarity: "Common",
	dexId: [600],
}

export default card
