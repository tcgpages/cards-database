import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "バニリッチ" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "きれいな 水を 飲んで 氷の 体を 大きくする。 天気の 良い 日は あまり 見かけない。" },
	stage: "Stage1",
	evolveFrom: { ja: "バニプッチ" },

	attacks: [
		{
			name: { ja: "いてつくずつき" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568727 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [583],
}

export default card
