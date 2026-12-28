import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "リングマ" },
	illustrator: "Uta",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "大きな 体の 持ち主だが 木登りが 上手で 木の 上で エサを 食べたり 寝たりする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒメグマ" },

	attacks: [
		{
			name: { ja: "アームハンマー" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
		{
			name: { ja: "ツメできりさく" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568783 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [217],
}

export default card
