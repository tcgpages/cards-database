import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ガルーラ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "袋から 抜け出して 遊んでいる 子どもには 近付いては いけない。 どこかで 母親が 見守っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "まきかえす" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "前の相手の番に、ワザのダメージで、自分のポケモンがきぜつしていたなら、90ダメージ追加。" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568780 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [115],
}

export default card
