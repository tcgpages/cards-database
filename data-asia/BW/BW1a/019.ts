import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "シママ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "放電すると たてがみが 光る。 たてがみの 光り方で 仲間と コミュニケーションを とっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふみつけ" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570009,
				tcgplayer: 600791,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570009,
				tcgplayer: 600791,
			},
		},
	],
	rarity: "Common",
	dexId: [522],
}

export default card
