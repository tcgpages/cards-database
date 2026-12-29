import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "サメハダー" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "おしりから かいすいを ふんしゃして じそく 120キロの スピードで およぎまわる うみの あばれんぼう。" },
	stage: "Stage1",
	evolveFrom: { ja: "キバニア" },

	attacks: [
		{
			name: { ja: "みぐるみはがし" },
			damage: 20,
			cost: ["Darkness"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、相手の手札をすべてトラッシュ。" },
		},
		{
			name: { ja: "いかり" },
			damage: "50+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668836,
				tcgplayer: 608427,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668836 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668836,
				tcgplayer: 608508,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668836 },
		},
	],
	rarity: "Rare",
	dexId: [319],
}

export default card
