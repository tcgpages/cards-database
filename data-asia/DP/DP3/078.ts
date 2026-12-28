import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ゴマゾウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "からだは ちいさいが ちからもち。 おとなの ひとを かるがると せなかに のせて あるいてしまう。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージ。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698849,
				tcgplayer: 605949,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698849,
				tcgplayer: 605949,
			},
		},
	],
	rarity: "Common",
	dexId: [231],
}

export default card
