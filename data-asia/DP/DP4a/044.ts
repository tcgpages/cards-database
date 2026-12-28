import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "オニドリル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "おおきな つばさで １にちじゅう とびまわる たいりょくの もちぬし。 するどい くちばしで たたかう。" },
	stage: "Stage1",
	evolveFrom: { ja: "オニスズメ" },
	level: 29,

	attacks: [
		{
			name: { ja: "みだれづき" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージ。" },
		},
		{
			name: { ja: "ドリルくちばし" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698704,
				tcgplayer: 606756,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698704,
				tcgplayer: 606756,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [22],
}

export default card
