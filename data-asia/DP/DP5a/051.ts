import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "グラエナ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "むれで えものを おいつめる。 すぐれた トレーナーの めいれいには ぜったいに さからわない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポチエナ" },
	level: 42,

	attacks: [
		{
			name: { ja: "かみつくす" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "相手が進化していないなら、次の相手の番、このワザを受けた相手は、ワザ・ポケパワーを使えず、にげるもできない。" },
		},
		{
			name: { ja: "いたぶる" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の場のポケモンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698508,
				tcgplayer: 606914,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698508,
				tcgplayer: 606914,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [262],
}

export default card
