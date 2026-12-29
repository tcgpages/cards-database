import { Card } from "../../../interfaces"
import Set from "../KLD"

const card: Card = {
	set: Set,
	name: { ja: "ゴルダック" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "手のひらの 発達した 水かきを 使って ダイナミックに そして 優雅に 泳ぐ 姿を見かける。" },
	stage: "Stage1",
	evolveFrom: { ja: "コダック" },

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604843,
				cardmarket: 568941,
			},
		},
	],
	rarity: "None",
	dexId: [55],
}

export default card
