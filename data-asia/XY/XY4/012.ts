import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "カエンジシ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "群れの 中で 一番 大きな 炎の たてがみを 持つ オスが リーダーとして 仲間を 率いる。" },
	stage: "Stage1",
	evolveFrom: { ja: "シシコ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "フレアコマンド" },
			effect: {
				ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。その後、相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。この特性は、自分の番に1回使える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "もうかのとっしん" },
			damage: 110,
			cost: ["Fire", "Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563970,
				tcgplayer: 603618,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563970 },
		},
	],
	rarity: "Rare",
	dexId: [668],
}

export default card
