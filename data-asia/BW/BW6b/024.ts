import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ヨマワル" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "子供の 泣き声が 大好きで 分厚い 壁も 通り抜けて 悪い子を 驚かせ 泣かせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568471,
				tcgplayer: 601614,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568471,
				tcgplayer: 601614,
			},
		},
	],
	rarity: "Common",
	dexId: [355],
}

export default card
