import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "キノココ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "湿った 場所を 好み 昼間は 森の 木陰で じっと している。 頭から 毒の 粉を 出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564061,
				tcgplayer: 603524,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564061 },
		},
	],
	rarity: "Common",
	dexId: [285],
}

export default card
