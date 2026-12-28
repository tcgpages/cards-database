import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "メレシー" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "生まれてから 数億年の間 地底で 眠っていた。 洞窟を 掘ると たまに 出てくる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "エナジーキーパー" },
			effect: { ja: "このポケモンがいるかぎり、自分のたねポケモンについている基本エネルギーは、相手のワザ・特性・トレーナーズのトラッシュする効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ストーンエッジ" },
			damage: "60+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562981,
				tcgplayer: 602923,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562981 },
		},
	],
	rarity: "Common",
	dexId: [703],
}

export default card
