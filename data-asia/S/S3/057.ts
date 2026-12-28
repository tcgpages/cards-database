import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ズルッグ" },
	illustrator: "miki kudo",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "視線が 合ったら 危険！ 相手を 選ばず 頭突きで 襲ってくる 厄介者だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふむ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568763 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [559],
}

export default card
