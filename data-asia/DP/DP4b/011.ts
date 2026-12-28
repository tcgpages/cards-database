import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ブースター" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "たいないに ほのおぶくろを もつ。 たたかいが はじまる ちょくぜんには たいおんが ９００どまで あがる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 43,

	attacks: [
		{
			name: { ja: "ほのおのキバ" },
			damage: 30,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げオモテなら、相手をやけどにする。" },
		},
		{
			name: { ja: "メラメラ" },
			damage: 70,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーを1個トラッシュ。その後、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698601,
				tcgplayer: 606831,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698601 },
		},
	],
	rarity: "Rare",
	dexId: [136],
}

export default card
