import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ハピナス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "ハピナスの 生む タマゴには 幸せが つまっていて ひとくち 食べると だれでも 笑顔になれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラッキー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "タマゴうみ" },
			effect: { ja: "コインを1回投げオモテなら、自分のバトルポケモンのHPを「30」回復する。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "すてみタックル" },
			damage: 90,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569290,
				tcgplayer: 601363,
			},
		},
	],
	rarity: "Rare",
	dexId: [242],
}

export default card
