import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ニューラ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",
	level: 23,

	attacks: [
		{
			name: { ja: "かすめとる" },
			cost: ["Darkness"],
			effect: { ja: "相手の手札を見る。その中に「ポケモンのどうぐ」または「ワザマシン」があるなら、その「ポケモンのどうぐ」「ワザマシン」をすべて相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698419,
				tcgplayer: 607001,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698419,
				tcgplayer: 607001,
			},
		},
	],
	rarity: "Common",
	dexId: [215],
}

export default card
