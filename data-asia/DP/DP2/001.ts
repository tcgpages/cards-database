import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "パラス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "とうちゅうかそうと よばれる キノコを せなかに はやしている。 パラスと ともに おおきく そだつ。" },
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "きのこタックル" },
			damage: 20,
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698995,
				tcgplayer: 605793,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698995,
				tcgplayer: 605793,
			},
		},
	],
	rarity: "Common",
	dexId: [46],
}

export default card
