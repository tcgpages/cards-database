import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ギギギアル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],

	description: { ja: "赤い コアは エネルギータンクの 役割。 チャージした エネルギーを トゲから 周囲に 撃ち出す。" },
	stage: "Stage2",
	evolveFrom: { ja: "ギギアル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ヘビーバンパー" },
			effect: { ja: "このポケモンが、相手のポケモンから受けるワザのダメージは、相手のバトルポケモンのにげるために必要なエネルギーの数×10ダメージぶん、小さくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ギアスピナー" },
			damage: 70,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「ギアスピナー」のダメージは「+70」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562656,
				tcgplayer: 603230,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562656 },
		},
	],
	rarity: "Rare",
	dexId: [601],
}

export default card
