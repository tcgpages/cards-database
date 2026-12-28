import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "バチュル" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "ポケモンの 体に くっついて 静電気を 吸い取る。 自分では 電気を つくることが できない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 20,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571944 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [595],
}

export default card
