import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "フリーザー" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "伝説の とりポケモン。 空気中の 水分を 凍らせ 吹雪を 作り出すことが できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かぜおこし" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ぜったいれいど" },
			damage: 100,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けたポケモンは、ワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598355,
				cardmarket: 469949,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [144],
}

export default card
