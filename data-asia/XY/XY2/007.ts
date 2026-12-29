import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ダーテング" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "森の 神様と 恐れられていた ポケモン。 相手の 考えを 読み 先回りする 能力を 持つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "コノハナ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "はっぱドロー" },
			effect: { ja: "自分の手札から草エネルギーを1枚選び、トラッシュする。その後、自分の山札を3枚引く。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "きょうらんのまい" },
			damage: "20×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "おたがいのベンチポケモンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564310,
				tcgplayer: 603401,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564310 },
		},
	],
	rarity: "Rare",
	dexId: [275],
}

export default card
