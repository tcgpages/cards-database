import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "クマシュン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "具合が 悪くなると 鼻水が 水っぽくなり こおり技の 威力が 落ちてしまうのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こなゆき" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ねむる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンをねむりにする。このポケモンのHPを「60」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570007,
				tcgplayer: 600797,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570007,
				tcgplayer: 600797,
			},
		},
	],
	rarity: "Common",
	dexId: [613],
}

export default card
