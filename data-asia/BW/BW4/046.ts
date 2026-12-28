import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ワルビル" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "数匹で 群れを 作る。 眼球を カバーする 膜が 砂あらしから 目を 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "メグロコ" },

	attacks: [
		{
			name: { ja: "どろかけ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "どつく" },
			damage: 70,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569279,
				tcgplayer: 601398,
			},
		},
	],
	rarity: "Common",
	dexId: [552],
}

export default card
