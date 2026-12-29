import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "フーディン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "うまれてから たいけんした すべてを おぼえているほどの きおくりょく。 ちのうしすうは ５０００を こえる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ユンゲラー" },
	level: 47,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "パワーキャンセラー" },
			effect: {
				ja: "相手の番に、相手のポケモンがポケパワーを使うとき、1回使える。自分の手札を2枚トラッシュし、そのポケパワーの効果をなくす（そのパワーは使ったことになる）。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "サイコガード" },
			damage: 50,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "次の相手の番、自分が受ける、相手の「2進化ポケモン」のワザによるダメージは、「-30」される。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699055,
				tcgplayer: 605816,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 699055 },
		},
	],
	rarity: "Holo Rare",
	dexId: [65],
}

export default card
