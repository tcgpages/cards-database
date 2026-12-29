import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "フローゼル" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "水中の 獲物を 追いかける うちに 浮き袋が 発達した。 ゴムボートのように 人を 乗せる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブイゼル" },

	attacks: [
		{
			name: { ja: "なみのり" },
			damage: 50,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523740,
				tcgplayer: 594264,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [419],
}

export default card
