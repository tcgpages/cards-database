import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "スカタンク" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "しっぽの さきから くさい においの えきたいを とばして こうげき。 れんしゃすると においは よわまる。" },
	stage: "Stage1",
	evolveFrom: { ja: "スカンプー" },

	attacks: [
		{
			name: { ja: "しびれガス" },
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。ウラならマヒにする。" },
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "30×",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669094 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669094,
				tcgplayer: 611148,
			},
		},
	],
	rarity: "None",
	dexId: [435],
}

export default card
