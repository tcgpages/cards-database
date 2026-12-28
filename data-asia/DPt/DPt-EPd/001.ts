import { Card } from "../../../interfaces"
import Set from "../DPt-EPd"

const card: Card = {
	set: Set,
	name: { ja: "コータス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "こうらの なかで せきたんを もやし エネルギーに している。ピンチの ときは くろい ススを ふきだす。" },
	stage: "Basic",
	level: 28,

	attacks: [
		{
			name: { ja: "ほのおでこがす" },
			damage: 10,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げオモテなら、相手をやけどにする。" },
		},
		{
			name: { ja: "かえんだま" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーを1個、自分のベンチポケモンにつけ替える。（自分のベンチポケモンがいないなら、この効果はなくなる。）" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678485 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678485,
				tcgplayer: 609029,
			},
		},
	],
	rarity: "None",
	dexId: [324],
}

export default card
