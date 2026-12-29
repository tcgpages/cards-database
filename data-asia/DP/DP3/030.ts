import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "コダック" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "ずつうが はげしくなると ふしぎな ちからを つかうようになる。 そのときの ことは おぼえていない。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "もうそう" },
			cost: ["Colorless"],
			effect: { ja: "自分がこんらんなら、自分の山札からカードを2枚引く。" },
		},
		{
			name: { ja: "へんずつう" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。ウラなら、自分をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698798 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698798 },
		},
	],
	rarity: "Common",
	dexId: [54],
}

export default card
