import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ニョロモ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "スベスベした 黒い皮膚は 薄く 湿っている。 内臓の 一部が 透けて 渦巻状に 見える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "うずまきすいりゅう" },
			damage: 20,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564070,
				tcgplayer: 603515,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564070 },
		},
	],
	rarity: "Common",
	dexId: [60],
}

export default card
