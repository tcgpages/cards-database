import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ニドリーノ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "怒りやすい 性格。 発達した 角を ふりまわして ダイヤモンドも 串刺しに する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニドラン♂" },
	level: 25,

	attacks: [
		{
			name: { ja: "つのでつく" },
			damage: 20,
			cost: ["Psychic"],
		},
		{
			name: { ja: "みだれづき" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562498,
				tcgplayer: 606135,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [33],
}

export default card
