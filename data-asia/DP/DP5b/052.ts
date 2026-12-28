import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ニャース" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "よなかに こうどうする しゅうせい。 きらきら ひかるものを みつけると まけないくらい ひとみが かがやく。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "ねこにこばん" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698407,
				tcgplayer: 606983,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698407 },
		},
	],
	rarity: "Common",
	dexId: [52],
}

export default card
