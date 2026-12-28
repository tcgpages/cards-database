import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ガバイト" },
	illustrator: "Takeshi Nakamura",
	category: "Pokemon",
	hp: 100,
	types: ["Dragon"],

	description: { ja: "巣穴を 広げるとき 地中から 出てきた 宝石の 原石を 巣に ためる 習性を 持つ。" },
	stage: "Stage1",
	evolveFrom: { ja: "フカマル" },

	attacks: [
		{
			name: { ja: "りゅうのはどう" },
			damage: 90,
			cost: ["Water", "Fighting"],
			effect: { ja: "自分の山札を上から2枚トラッシュする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735231 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [444],
}

export default card
