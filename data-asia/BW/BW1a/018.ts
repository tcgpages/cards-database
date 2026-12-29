import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ツンベアー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "吐く 息を 自在に 凍らせる。 泳ぎが 得意で 北の 海を 泳ぎまわり 獲物を 捕まえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "クマシュン" },

	attacks: [
		{
			name: { ja: "ぜったいれいど" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、ワザを使えない。" },
		},
		{
			name: { ja: "つららおとし" },
			damage: 80,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570008,
				tcgplayer: 600790,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 570008,
				tcgplayer: 600790,
			},
		},
	],
	rarity: "Rare",
	dexId: [614],
}

export default card
