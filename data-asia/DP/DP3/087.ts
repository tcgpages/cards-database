import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ピジョン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "ひろい なわばりを とびまわりながら えものを さがす。はったつした あしの ツメで えものを しとめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポッポ" },
	level: 21,

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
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
				cardmarket: 698870,
				tcgplayer: 605951,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698870,
				tcgplayer: 605951,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [17],
}

export default card
