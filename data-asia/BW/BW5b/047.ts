import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ウォーグル" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "仲間のため 危険を かえりみず 戦う。 自動車を つかんだまま 大空を 舞う ことが できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワシボン" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "みだれづき" },
			damage: "50×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569121,
				tcgplayer: 601531,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569121 },
		},
	],
	rarity: "Uncommon",
	dexId: [628],
}

export default card
