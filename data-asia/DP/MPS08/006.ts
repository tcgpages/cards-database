import { Card } from "../../../interfaces"
import Set from "../MPS08"

const card: Card = {
	set: Set,
	name: { ja: "マンムー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "イノムー" },
	level: "58",

	attacks: [
		{
			name: { ja: "ふぶき" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン全員にも、それぞれ10ダメージ。ウラなら、自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 120,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分にも40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566537,
				tcgplayer: 613771,
			},
		},
	],
	rarity: "None",
	dexId: [473],
}

export default card
