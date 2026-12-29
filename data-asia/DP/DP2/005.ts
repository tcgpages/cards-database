import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "チコリータ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "あたまの はっぱで まわりの おんどや しつどを さぐる。 ひざしを あびることが だいすき。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ねむけのかおり" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、相手をねむりにする。" },
		},
		{
			name: { ja: "とびつく" },
			damage: "10+",
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698999,
				tcgplayer: 605775,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698999,
				tcgplayer: 605775,
			},
		},
	],
	rarity: "Common",
	dexId: [152],
}

export default card
