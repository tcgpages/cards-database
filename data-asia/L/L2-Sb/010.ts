import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "スカンプー" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "おしりから とばす えきたいの においは 2キロも はなれた ひとが ぐあいを わるくするほど くさい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルひっかき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669093 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669093,
				tcgplayer: 611147,
			},
		},
	],
	rarity: "None",
	dexId: [434],
}

export default card
