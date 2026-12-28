import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "グレッグル" },
	illustrator: "otumami",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "頬の 毒袋を 鳴らして 敵を 威嚇。 ひるんだ 隙に 毒突きを おみまいする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふむ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "つきたおし" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568549 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [453],
}

export default card
