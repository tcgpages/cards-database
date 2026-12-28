import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "コモルー" },
	level: 66,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "バトルドーパミン" },
			effect: { ja: "相手の場に最大HPが「120」以上のポケモンがいるなら、このポケモンのワザエネルギーのうち、無エネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 50,
			cost: ["Fire", "Colorless"],
		},
		{
			name: { ja: "じょうきのうず" },
			damage: 120,
			cost: ["Fire", "Water", "Colorless", "Colorless"],
			effect: { ja: "自分の炎エネルギーと水エネルギーを、それぞれ1個ずつトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690633,
				tcgplayer: 608212,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690633,
				tcgplayer: 608212,
			},
		},
	],
	rarity: "Rare",
	dexId: [373],
}

export default card
