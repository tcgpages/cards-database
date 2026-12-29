import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "非常に 狂暴な 性格。 口から出す はかいこうせんは  すべてのものを 焼きつくす。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },
	level: 41,

	attacks: [
		{
			name: { ja: "バブルこうせん" },
			damage: 50,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "りゅうのいかり" },
			damage: 180,
			cost: ["Water", "Water", "Water", "Water"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562488,
				tcgplayer: 606109,
			},
		},
	],
	rarity: "Rare",
	dexId: [130],
}

export default card
